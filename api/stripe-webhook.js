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
 * The Club's later years (Dec 29 2026). A Club membership is a yearly Stripe
 * subscription sold through Checkout; its first payment is the session above.
 * Everything after that arrives as invoice and subscription events, none of
 * which carry a Checkout session, so their rows are keyed by the INVOICE id in
 * the same Session column:
 *
 *   invoice.paid (billing_reason subscription_cycle)
 *                                         → a NEW Orders row (Paid) for the renewal,
 *                                           product and key from the subscription's
 *                                           price, the period dates in Notes, and a
 *                                           founder alert. No email to the member:
 *                                           Stripe's own receipt covers that.
 *   invoice.payment_failed                → a Pending row for that invoice with the
 *                                           attempt and Stripe's next try in Notes,
 *                                           and a founder alert. When the retry pays,
 *                                           invoice.paid moves the same row to Paid.
 *   customer.subscription.deleted         → a "Cancelled <date>" line in the Notes of
 *                                           the member's latest Club row (found by
 *                                           Stripe customer id). Status is NOT
 *                                           changed: the Orders choices are Paid /
 *                                           Pending / Failed / Refunded / Delivered
 *                                           and a cancellation is none of them. Plus
 *                                           a founder alert.
 *
 * Idempotent on purpose: Stripe retries, and the same event can arrive twice.
 * A row is keyed by session or invoice id; the buyer receipt is sent only while
 * `Receipt sent` is unticked; the three Club events stamp their event id into the
 * Notes line they write and do nothing when that id is already there; and a row
 * a founder moved to Delivered or Refunded is never moved backwards by a late
 * event. An Airtable failure answers 500 so Stripe retries later rather than
 * losing the order.
 *
 * ⛔ Nothing here changes anything in Stripe. The events the endpoint listens for
 * are set in the Stripe dashboard (docs/stripe.md lists them); this file only
 * reads what arrives. */
import { createStripe, money, idOf, dayOf, PAYMENT_INTENT_ID, INVOICE_ID, SUBSCRIPTION_ID } from './_lib/stripe.js'
import { createStore } from './_lib/store.js'
import {
  createMailer,
  FOUNDER_EMAILS,
  orderText,
  orderFounderText,
  renewalFounderText,
  renewalFailedFounderText,
  cancellationFounderText,
} from './_lib/mail.js'

/* Vercel must hand us the raw bytes: a parsed body cannot be signature-checked. */
export const config = { api: { bodyParser: false } }

const FINAL = new Set(['Delivered', 'Refunded'])
/* A row in one of these never goes back to Pending because a later renewal
 * attempt failed: the money for it already moved. */
const SETTLED = new Set(['Paid', 'Delivered', 'Refunded'])
const ok = (extra = {}) => ({ status: 200, json: { received: true, ...extra } })
const fail = (error) => ({ status: 500, json: { error } })

const appendNote = (notes, line) => [notes, line].filter(Boolean).join('\n')
const hasEvent = (fields, event) => (fields?.Notes || '').includes(event.id)

/* Stripe's own words for why a subscription ended, in a founder's. */
const CANCEL_REASON = {
  cancellation_requested: 'requested by the member',
  payment_failed: 'payment failed after Stripe retried',
  payment_disputed: 'payment disputed',
}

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

/* The subscription an invoice bills: `subscription` on older API versions, under
 * `parent.subscription_details` since the 2025-03 (basil) version. The payment
 * intent moved the same way, into `payments`. Both shapes are read. */
const invoiceSubscription = (inv) => idOf(inv.subscription) || idOf(inv.parent?.subscription_details?.subscription)
const invoiceIntent = (inv) => {
  const pi = idOf(inv.payment_intent) || idOf(inv.payments?.data?.[0]?.payment?.payment_intent)
  return PAYMENT_INTENT_ID.test(pi) ? pi : ''
}
const invoicePeriod = (inv) => {
  const line = inv.lines?.data?.[0]
  return { start: line?.period?.start ?? inv.period_start, end: line?.period?.end ?? inv.period_end }
}

/* The price a subscription bills, with its product expanded so the row can carry
 * the product's name as Stripe holds it. A Stripe error here propagates to the
 * outer 500, so Stripe retries the event rather than a row landing nameless. */
async function subscriptionOf(stripe, id) {
  if (!SUBSCRIPTION_ID.test(id || '')) return null
  return stripe.subscriptions.retrieve(id, { expand: ['items.data.price.product'] })
}
function subscriptionProduct(sub) {
  const price = sub?.items?.data?.[0]?.price
  const product = price?.product && typeof price.product === 'object' ? price.product : null
  return { key: price?.lookup_key || sub?.metadata?.key || '', name: product?.name || '' }
}

/* What a renewal or a failed attempt knows about the member: the invoice first,
 * the member's latest Club row second. */
function memberFields(inv, sub, latest, product) {
  return {
    Email: inv.customer_email || latest.fields?.Email || '',
    Name: inv.customer_name || latest.fields?.Name || '',
    Product: product.name || latest.fields?.Product || product.key,
    Key: product.key || latest.fields?.Key || '',
    Currency: (inv.currency || '').toUpperCase(),
    Intake: sub?.metadata?.intake || latest.fields?.Intake || '',
    Trip: sub?.metadata?.trip || '',
    'Payment intent': invoiceIntent(inv),
    Customer: idOf(inv.customer),
    Mode: 'subscription',
  }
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
      if (existing.error) return fail('lookup failed')

      const items = await stripe.checkout.sessions.listLineItems(o.id, { limit: 10 })
      const product = (items?.data || []).map((i) => i.description).filter(Boolean).join(', ')
      const fields = orderFields(o, event, product)
      const prior = existing.fields?.Status
      if (FINAL.has(prior)) delete fields.Status
      /* A Club purchase: the subscription id goes into Notes once, on creation, so a
       * founder can find the membership in Stripe from the row. Never rewritten:
       * Notes is the founders' column after that. */
      const subId = idOf(o.subscription)
      if (!existing.stored && o.mode === 'subscription' && SUBSCRIPTION_ID.test(subId)) {
        fields.Notes = `Club membership, first year. Subscription ${subId}.`
      }

      const saved = await store.upsertOrder(o.id, fields)
      if (store.live && !saved.stored) return fail('save failed')

      let mailed = false
      const paid = o.payment_status === 'paid'
      if (paid && saved.stored && !existing.fields?.['Receipt sent'] && fields.Email) {
        const label = money(o.amount_total, o.currency)
        const [toBuyer] = await Promise.all([
          mail.send({
            to: fields.Email,
            toName: fields.Name,
            subject: 'Your order with The Lads Travel Co.',
            text: orderText({ name: fields.Name, product: product || fields.Key, label, hasRequest: Boolean(fields.Intake) }),
          }),
          mail.send({
            to: FOUNDER_EMAILS,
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
      if (existing.error) return fail('lookup failed')
      if (!FINAL.has(existing.fields?.Status)) await store.upsertOrder(o.id, { Status: 'Failed' })
      console.log(`[stripe] payment failed ${o.id}`)
      return ok({ order: o.id, status: 'Failed' })
    }

    case 'charge.refunded': {
      const pi = typeof o.payment_intent === 'string' ? o.payment_intent : o.payment_intent?.id
      if (!PAYMENT_INTENT_ID.test(pi || '')) return ok({ ignored: 'no payment intent' })
      const found = await store.findOrderByIntent(pi)
      if (found.error) return fail('lookup failed')
      if (found.stored) await store.upsertOrder(found.fields.Session, { Status: 'Refunded' })
      console.log(`[stripe] refund ${pi} order=${found.stored ? found.fields.Session : 'none'}`)
      return ok({ refunded: found.stored })
    }

    /* A Club renewal. The first invoice of a subscription (`subscription_create`)
     * is the Checkout session above and is ignored here; so is a mid-cycle
     * proration (`subscription_update`), which the founders would have caused by
     * hand in the dashboard and can see there. */
    case 'invoice.paid': {
      if (o.billing_reason !== 'subscription_cycle') return ok({ ignored: `invoice.paid:${o.billing_reason || 'unknown'}` })
      if (!INVOICE_ID.test(o.id || '')) return ok({ ignored: 'no invoice id' })
      const subId = invoiceSubscription(o)
      const existing = await store.findOrder(o.id)
      if (existing.error) return fail('lookup failed')
      const latest = await store.findLatestClubOrder(idOf(o.customer))
      if (latest.error) return fail('lookup failed')
      const duplicate = hasEvent(existing.fields, event)

      const sub = await subscriptionOf(stripe, subId)
      const product = subscriptionProduct(sub)
      const period = invoicePeriod(o)
      const periodLabel = `${dayOf(period.start)} to ${dayOf(period.end)}`
      const previous = latest.stored && latest.fields.Session !== o.id ? latest.fields.Session : ''
      const fields = {
        ...memberFields(o, sub, latest, product),
        Status: 'Paid',
        Amount: (o.amount_paid || 0) / 100,
        'Paid at': new Date((o.status_transitions?.paid_at || event.created) * 1000).toISOString(),
      }
      if (FINAL.has(existing.fields?.Status)) delete fields.Status
      if (!duplicate) {
        const line = `Renewal of subscription ${subId} for ${periodLabel}. Previous order: ${previous || 'none found'}. [${event.id}]`
        fields.Notes = appendNote(existing.fields?.Notes, line)
      }

      const saved = await store.upsertOrder(o.id, fields)
      if (store.live && !saved.stored) return fail('save failed')

      let mailed = false
      if (!duplicate && saved.stored) {
        const sent = await mail.send({
          to: FOUNDER_EMAILS,
          subject: `Renewed: ${fields.Product || fields.Key} — ${fields.Name || fields.Email}`,
          text: renewalFounderText({ ...fields, label: money(o.amount_paid, o.currency), period: periodLabel, subscription: subId, invoice: o.id, previous }),
          replyTo: fields.Email || undefined,
        })
        mailed = Boolean(sent.sent)
      }
      console.log(`[stripe] renewal ${o.id} sub=${subId} stored=${saved.stored} duplicate=${duplicate} mailed=${mailed}`)
      return ok({ order: o.id, status: fields.Status || existing.fields?.Status || null, renewal: true, duplicate, mailed })
    }

    /* A renewal attempt that did not go through. Stripe retries on its own
     * schedule (Settings → Subscriptions and emails); every attempt is its own
     * event, so every attempt gets its own Notes line and alert, and a retried
     * delivery of the same event gets nothing. */
    case 'invoice.payment_failed': {
      const subId = invoiceSubscription(o)
      if (!INVOICE_ID.test(o.id || '') || !SUBSCRIPTION_ID.test(subId)) return ok({ ignored: 'not a subscription invoice' })
      if (o.billing_reason === 'subscription_create') return ok({ ignored: 'first invoice: the checkout events carry it' })
      const existing = await store.findOrder(o.id)
      if (existing.error) return fail('lookup failed')
      if (hasEvent(existing.fields, event)) return ok({ order: o.id, duplicate: true })
      const latest = await store.findLatestClubOrder(idOf(o.customer))
      if (latest.error) return fail('lookup failed')

      const sub = await subscriptionOf(stripe, subId)
      const product = subscriptionProduct(sub)
      const attempt = o.attempt_count || 1
      const next = dayOf(o.next_payment_attempt)
      const line = `Payment failed ${dayOf(event.created)}: renewal attempt ${attempt}${next ? `, Stripe retries on ${next}` : ', no further retry scheduled'}. Subscription ${subId}. [${event.id}]`
      const fields = {
        ...memberFields(o, sub, latest, product),
        Amount: (o.amount_due || 0) / 100,
        Notes: appendNote(existing.fields?.Notes, line),
      }
      if (!SETTLED.has(existing.fields?.Status)) fields.Status = 'Pending'

      const saved = await store.upsertOrder(o.id, fields)
      if (store.live && !saved.stored) return fail('save failed')

      const sent = await mail.send({
        to: FOUNDER_EMAILS,
        subject: `Renewal payment failed: ${fields.Product || fields.Key} — ${fields.Name || fields.Email}`,
        text: renewalFailedFounderText({ ...fields, label: money(o.amount_due, o.currency), attempt, nextAttempt: next, subscription: subId, invoice: o.id }),
        replyTo: fields.Email || undefined,
      })
      console.log(`[stripe] renewal failed ${o.id} sub=${subId} attempt=${attempt} stored=${saved.stored} mailed=${sent.sent}`)
      return ok({ order: o.id, status: fields.Status || existing.fields?.Status || null, mailed: Boolean(sent.sent) })
    }

    /* The membership ended: cancelled by the member, by a founder in the
     * dashboard, or by Stripe after the retries ran out. */
    case 'customer.subscription.deleted': {
      if (!SUBSCRIPTION_ID.test(o.id || '')) return ok({ ignored: 'no subscription id' })
      const latest = await store.findLatestClubOrder(idOf(o.customer))
      if (latest.error) return fail('lookup failed')
      if (latest.stored && hasEvent(latest.fields, event)) return ok({ order: latest.fields.Session, duplicate: true })

      const product = subscriptionProduct(o)
      const endedOn = dayOf(o.ended_at || o.canceled_at || event.created)
      const reason = CANCEL_REASON[o.cancellation_details?.reason] || o.cancellation_details?.reason || ''
      let row = ''
      if (latest.stored) {
        const line = `Cancelled ${endedOn}${reason ? ` (${reason})` : ''}. Subscription ${o.id} ended and will not renew. Status left as ${latest.fields.Status || 'unset'}. [${event.id}]`
        const saved = await store.upsertOrder(latest.fields.Session, { Notes: appendNote(latest.fields.Notes, line) })
        if (store.live && !saved.stored) return fail('save failed')
        row = latest.fields.Session
      }

      const Email = latest.fields?.Email || ''
      const Name = latest.fields?.Name || ''
      const Product = latest.fields?.Product || product.name || product.key
      const sent = await mail.send({
        to: FOUNDER_EMAILS,
        subject: `Club membership ended: ${Product || product.key} — ${Name || Email || idOf(o.customer)}`,
        text: cancellationFounderText({ Name, Email, Product, Key: product.key || latest.fields?.Key, reason, endedOn, subscription: o.id, row }),
        replyTo: Email || undefined,
      })
      console.log(`[stripe] subscription ended ${o.id} order=${row || 'none'} mailed=${sent.sent}`)
      return ok({ cancelled: true, order: row || null, mailed: Boolean(sent.sent) })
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
