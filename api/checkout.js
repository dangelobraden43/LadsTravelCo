/* /api/checkout — the one door to Stripe from the site.
 *
 *   GET  /api/checkout                      the catalogue: every price that is for
 *                                           sale, by lookup key, with its amount as
 *                                           Stripe holds it. Pages render a Buy
 *                                           button only for keys that come back here.
 *   GET  /api/checkout?session_id=cs_…      what a finished session bought, for the
 *                                           success page. No card data, no ids a
 *                                           reader does not need.
 *   POST /api/checkout { key, email?, intake?, trip?, cancel? }
 *                                           creates a Checkout Session for one price
 *                                           and answers { url } to send the browser to.
 *
 * `intake` is the Intakes resume token when the buyer arrived from a proposal we
 * emailed (`/checkout?buy=<key>&intake=<token>`), so the paid order lands beside
 * the request it answers. `trip` is the upcoming-trip id when the purchase came
 * from a trip page. Both ride in the session metadata and are read back by the
 * webhook; neither is trusted for anything but linking rows.
 *
 * Nothing here writes to Airtable or sends email: payment is only real when the
 * webhook (`/api/stripe-webhook`) says so. A session that is created and
 * abandoned leaves no trace on our side, which is the correct trace. */
import { createStripe, SITE, LOOKUP_KEY, SESSION_ID, publicPrice, forSale, money } from './_lib/stripe.js'

/* A cancel path is a same-site path and nothing else: no protocol-relative
 * `//host`, no scheme, no fragment. Anything that fails goes to the home page. */
const SAFE_PATH = /^\/(?!\/)[A-Za-z0-9\-_/]*(\?[A-Za-z0-9\-_=&%.]*)?$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TOKEN = /^[0-9a-f]{32}$/
const TRIP = /^[a-z0-9][a-z0-9-]{0,79}$/

const NO_STORE = { 'Cache-Control': 'no-store' }
/* The catalogue changes when a founder edits the dashboard, so it is cached at the
 * edge for five minutes and refreshed in the background: a price change is live
 * within minutes, and a burst of visitors costs one Stripe call. */
const CATALOG_CACHE = { 'Cache-Control': 's-maxage=300, stale-while-revalidate=600' }

export async function listCatalog(stripe) {
  const { data } = await stripe.prices.list({ active: true, limit: 100, expand: ['data.product'] })
  return data
    .filter(forSale)
    .map(publicPrice)
    .sort((a, b) => a.key.localeCompare(b.key))
}

export function sessionSummary(s) {
  const paid = s.payment_status === 'paid'
  return {
    status: s.status,
    paid,
    /* A bank-debit payment can complete the session before the money clears. */
    pending: !paid && s.status === 'complete',
    email: s.customer_details?.email || s.customer_email || null,
    name: s.customer_details?.name || null,
    product: (s.line_items?.data || []).map((i) => i.description).filter(Boolean).join(', ') || null,
    amount: s.amount_total ?? null,
    currency: s.currency || null,
    label: s.amount_total != null ? money(s.amount_total, s.currency) : null,
    key: s.metadata?.key || null,
    /* Whether the order already has a trip request behind it. The token itself is a
     * bearer link and never leaves the server. */
    hasRequest: Boolean(s.metadata?.intake),
    mode: s.mode || null,
  }
}

export async function handleCheckout(req, { stripe }) {
  if (!stripe) return { status: 503, headers: NO_STORE, json: { error: 'checkout is not configured' } }

  if (req.method === 'GET') {
    const sid = req.query?.session_id
    if (sid !== undefined) {
      if (!SESSION_ID.test(sid || '')) return { status: 404, headers: NO_STORE, json: { error: 'not found' } }
      try {
        const s = await stripe.checkout.sessions.retrieve(sid, { expand: ['line_items'] })
        return { status: 200, headers: NO_STORE, json: sessionSummary(s) }
      } catch (e) {
        if (e?.statusCode === 404 || e?.code === 'resource_missing') return { status: 404, headers: NO_STORE, json: { error: 'not found' } }
        throw e
      }
    }
    return { status: 200, headers: CATALOG_CACHE, json: { items: await listCatalog(stripe) } }
  }

  if (req.method !== 'POST') return { status: 405, headers: NO_STORE, json: { error: 'method' } }

  const { key, email, intake, trip, cancel } = req.body || {}
  if (!LOOKUP_KEY.test(key || '')) return { status: 400, headers: NO_STORE, json: { error: 'key' } }

  const { data } = await stripe.prices.list({ lookup_keys: [key], active: true, limit: 1, expand: ['data.product'] })
  const price = data[0]
  if (!price || !forSale(price)) return { status: 404, headers: NO_STORE, json: { error: 'not for sale' } }

  const mode = price.recurring ? 'subscription' : 'payment'
  const metadata = { key }
  if (TOKEN.test(intake || '')) metadata.intake = intake
  if (TRIP.test(trip || '')) metadata.trip = trip

  const params = {
    mode,
    line_items: [{ price: price.id, quantity: 1 }],
    success_url: `${SITE}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${SITE}${SAFE_PATH.test(cancel || '') ? cancel : '/'}`,
    allow_promotion_codes: true,
    billing_address_collection: 'auto',
    metadata,
  }
  if (EMAIL.test(email || '')) params.customer_email = email
  if (mode === 'payment') {
    /* A customer record for every one-time buyer, so a founder can find them in
     * the dashboard and a later purchase or refund has a person attached. */
    params.customer_creation = 'always'
    params.payment_intent_data = { metadata }
    /* Stripe emails its own receipt to this address whatever the dashboard's email
     * settings say. A Club membership bills through invoices, which have no such
     * field: its receipt needs Settings -> Emails in the dashboard. */
    if (EMAIL.test(email || '')) params.payment_intent_data.receipt_email = email
  } else {
    params.subscription_data = { metadata }
  }

  const session = await stripe.checkout.sessions.create(params)
  console.log(`[checkout] session ${session.id} key=${key} mode=${mode}${metadata.intake ? ' intake=yes' : ''}`)
  return { status: 200, headers: NO_STORE, json: { url: session.url, id: session.id } }
}

export default async function handler(req, res) {
  try {
    const out = await handleCheckout({ method: req.method, query: req.query, body: req.body }, { stripe: createStripe(process.env) })
    for (const [k, v] of Object.entries(out.headers || {})) res.setHeader(k, v)
    res.status(out.status).json(out.json)
  } catch (e) {
    console.error(`[checkout] ${e?.type || 'error'}: ${e?.message || e}`)
    res.setHeader('Cache-Control', 'no-store')
    res.status(502).json({ error: 'checkout failed' })
  }
}
