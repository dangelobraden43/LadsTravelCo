/* /api/stripe-webhook — where a payment becomes an order.
 *
 * Stripe calls this with a signed event. The signature is checked against
 * `STRIPE_WEBHOOK_SECRET` (the endpoint's signing secret from the dashboard);
 * an event that fails the check is answered 400 and never read. Then:
 *
 *   checkout.session.completed            → an Orders row (Paid, or Pending when a
 *   checkout.session.async_payment_succeeded  bank payment has not cleared yet),
 *                                           a plain-text receipt note to the buyer
 *                                           and an alert to the founders, once.
 *   checkout.session.async_payment_failed → the row goes to Failed.
 *   charge.refunded                       → the row goes to Refunded.
 *
 * Idempotent on purpose: Stripe retries, and the same event can arrive twice.
 * The row is keyed by session id, the receipt is sent only while `Receipt sent`
 * is unticked, and a row a founder moved to Delivered or Refunded is never
 * moved backwards by a late event. An Airtable failure answers 500 so Stripe
 * retries later rather than losing the order. */
import { createStripe, money, PAYMENT_INTENT_ID } from './_lib/stripe.js'
import { createStore } from './_lib/store.js'
import { createMailer, FOUNDER_EMAIL, orderText, orderFounderText } from './_lib/mail.js'

/* Vercel must hand us the raw bytes: a parsed body cannot be signature-checked. */
export const config = { api: { bodyParser: false } }

const FINAL = new Set(['Delivered', 'Refunded'])
const ok = (extra = {}) => ({ status: 200, json: { received: true, ...extra } })

function orderFields(session, event, product) {
  const paid = session.payment_status === 'paid'
  const pi = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id || ''
  const fields = {
    Status: paid ? 'Paid' : 'Pending',
    Email: session.customer_details?.email || session.customer_email || '',
    Name: session.customer_details?.name || '',
    Product: product || '',
    Key: session.metadata?.key || '',
    Amount: (session.amount_total || 0) / 100,
    Currency: (session.currency || '').toUpperCase(),
    Intake: session.metadata?.intake || '',
    Trip: session.metadata?.trip || '',
    'Payment intent': pi,
    Customer: typeof session.customer === 'string' ? session.customer : '',
    Mode: session.mode || '',
  }
  if (paid) fields['Paid at'] = new Date(event.created * 1000).toISOString()
  return fields
}

export async function handleWebhook({ rawBody, signature }, { stripe, env, store, mailer }) {
  if (!stripe || !env?.STRIPE_WEBHOOK_SECRET) return { status: 503, json: { error: 'webhook is not configured' } }

  let event
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature || '', env.STRIPE_WEBHOOK_SECRET)
  } catch (e) {
    console.warn(`[stripe] rejected: ${e?.message || e}`)
    return { status: 400, json: { error: 'signature' } }
  }

  const mail = mailer || createMailer(env)
  const o = event.data.object

  switch (event.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded': {
      const existing = await store.findOrder(o.id)
      if (existing.error) return { status: 500, json: { error: 'lookup failed' } }

      const items = await stripe.checkout.sessions.listLineItems(o.id, { limit: 10 })
      const product = (items?.data || []).map((i) => i.description).filter(Boolean).join(', ')
      const fields = orderFields(o, event, product)
      const prior = existing.fields?.Status
      if (FINAL.has(prior)) delete fields.Status

      const saved = await store.upsertOrder(o.id, fields)
      if (store.live && !saved.stored) return { status: 500, json: { error: 'save failed' } }

      let mailed = false
      const paid = o.payment_status === 'paid'
      if (paid && saved.stored && !existing.fields?.['Receipt sent'] && fields.Email) {
        const label = money(o.amount_total, o.currency)
        const [toBuyer] = await Promise.all([
          mail.send({
            to: fields.Email,
            toName: fields.Name,
            subject: 'Your order with The Lads Travel Co.',
            text: orderText({ name: fields.Name, product: product || fields.Key, label }),
          }),
          mail.send({
            to: FOUNDER_EMAIL,
            subject: `Paid: ${product || fields.Key} — ${fields.Name || fields.Email}`,
            text: orderFounderText({ ...fields, label, session: o.id }),
            replyTo: fields.Email,
          }),
        ])
        if (toBuyer.sent) {
          await store.upsertOrder(o.id, { 'Receipt sent': true })
          mailed = true
        }
      }
      console.log(`[stripe] ${event.type} ${o.id} status=${fields.Status || prior} stored=${saved.stored} mailed=${mailed}`)
      return ok({ order: o.id, status: fields.Status || prior || null, mailed })
    }

    case 'checkout.session.async_payment_failed': {
      const existing = await store.findOrder(o.id)
      if (existing.error) return { status: 500, json: { error: 'lookup failed' } }
      if (!FINAL.has(existing.fields?.Status)) await store.upsertOrder(o.id, { Status: 'Failed' })
      console.log(`[stripe] payment failed ${o.id}`)
      return ok({ order: o.id, status: 'Failed' })
    }

    case 'charge.refunded': {
      const pi = typeof o.payment_intent === 'string' ? o.payment_intent : o.payment_intent?.id
      if (!PAYMENT_INTENT_ID.test(pi || '')) return ok({ ignored: 'no payment intent' })
      const found = await store.findOrderByIntent(pi)
      if (found.error) return { status: 500, json: { error: 'lookup failed' } }
      if (found.stored) await store.upsertOrder(found.fields.Session, { Status: 'Refunded' })
      console.log(`[stripe] refund ${pi} order=${found.stored ? found.fields.Session : 'none'}`)
      return ok({ refunded: found.stored })
    }

    default:
      return ok({ ignored: event.type })
  }
}

async function rawBody(req) {
  const chunks = []
  for await (const c of req) chunks.push(typeof c === 'string' ? Buffer.from(c) : c)
  return Buffer.concat(chunks)
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' })
  try {
    const out = await handleWebhook(
      { rawBody: await rawBody(req), signature: req.headers['stripe-signature'] },
      { stripe: createStripe(process.env), env: process.env, store: createStore(process.env) },
    )
    res.status(out.status).json(out.json)
  } catch (e) {
    console.error(`[stripe] webhook error: ${e?.message || e}`)
    res.status(500).json({ error: 'webhook failed' })
  }
}
