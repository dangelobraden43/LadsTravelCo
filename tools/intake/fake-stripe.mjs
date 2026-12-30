/* A stand-in for the Stripe client, for tests and the local dev server. It holds a
 * catalogue the test (or the dev server) gives it, creates sessions in memory,
 * and signs webhook events the way Stripe does, so the real signature check in
 * api/stripe-webhook.js runs against it unchanged. Nothing here talks to Stripe.
 *
 * Subscriptions (Dec 29 2026): paying a subscription-mode session creates an
 * in-memory subscription; `_renew`, `_failRenewal` and `_cancel` build the
 * invoice and subscription objects Stripe would send for a Club's later years,
 * in the shape of the current API version (invoice.parent.subscription_details,
 * invoice.payments) with the older top-level fields alongside, so the handler is
 * exercised on both. */
import { createHmac } from 'node:crypto'

export const SECRET = 'whsec_test_fake_secret_for_local_runs'
const YEAR = 365 * 24 * 3600

export function fakeStripe({ prices = [] } = {}) {
  const sessions = new Map()
  const subscriptions = new Map()
  let n = 0
  let inv = 0
  const price = (p) => ({
    id: p.id || `price_${p.lookup_key}`,
    active: p.active !== false,
    lookup_key: p.lookup_key,
    unit_amount: p.unit_amount,
    currency: p.currency || 'usd',
    recurring: p.recurring || null,
    product: { id: `prod_${p.lookup_key}`, active: p.productActive !== false, name: p.name, description: p.description || null },
  })
  const catalogue = () => prices.map(price)

  const missing = (what) => {
    const e = new Error(`No such ${what}`)
    e.statusCode = 404
    e.code = 'resource_missing'
    return e
  }
  function session(id) {
    const s = sessions.get(id)
    if (!s) throw missing('checkout.session')
    return s
  }
  function subscription(id) {
    const sub = subscriptions.get(id)
    if (!sub) throw missing('subscription')
    return sub
  }

  const stripe = {
    _sessions: sessions,
    _subscriptions: subscriptions,
    prices: {
      list: async ({ lookup_keys } = {}) => ({
        data: catalogue().filter((p) => (lookup_keys ? lookup_keys.includes(p.lookup_key) : true)),
      }),
    },
    checkout: {
      sessions: {
        create: async (params) => {
          const id = `cs_test_${String(++n).padStart(14, '0')}`
          const p = catalogue().find((x) => x.id === params.line_items[0].price)
          const s = {
            id,
            object: 'checkout.session',
            url: `https://checkout.stripe.test/${id}`,
            status: 'open',
            payment_status: 'unpaid',
            mode: params.mode,
            amount_total: p.unit_amount,
            currency: p.currency,
            metadata: params.metadata || {},
            customer_email: params.customer_email || null,
            customer_details: null,
            customer: null,
            payment_intent: null,
            subscription: null,
            line_items: { data: [{ description: p.product.name, quantity: 1 }] },
            _price: p,
            _params: params,
          }
          sessions.set(id, s)
          return s
        },
        retrieve: async (id) => session(id),
        listLineItems: async (id) => session(id).line_items,
      },
    },
    subscriptions: {
      retrieve: async (id) => subscription(id),
    },
    webhooks: {
      constructEvent: (raw, header, secret) => {
        const [t, v1] = String(header)
          .split(',')
          .map((kv) => kv.split('=')[1])
        const expected = createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex')
        if (!v1 || v1 !== expected) throw new Error('No signatures found matching the expected signature for payload')
        return JSON.parse(raw)
      },
    },
    /* Test helpers: what Stripe would do when the buyer pays. A subscription-mode
     * session also gets its subscription, the way Checkout creates one. */
    _pay: (id, { name = 'Sam Example', email, now = Math.floor(Date.now() / 1000) } = {}) => {
      const s = session(id)
      s.status = 'complete'
      s.payment_status = 'paid'
      s.customer = s.customer || `cus_fake${id.slice(-10)}`
      s.payment_intent = `pi_fake${id.slice(-10)}`
      s.customer_details = { name, email: email || s.customer_email }
      if (s.mode === 'subscription' && !s.subscription) {
        const sub = {
          id: `sub_fake${id.slice(-10)}`,
          object: 'subscription',
          status: 'active',
          customer: s.customer,
          metadata: s._params.subscription_data?.metadata || {},
          items: { data: [{ id: `si_fake${id.slice(-10)}`, price: s._price, current_period_start: now, current_period_end: now + YEAR }] },
          current_period_start: now,
          current_period_end: now + YEAR,
          canceled_at: null,
          ended_at: null,
          cancellation_details: null,
          _session: s,
        }
        subscriptions.set(sub.id, sub)
        s.subscription = sub.id
      }
      return s
    },
    /* The invoice Stripe raises a year on. `paid: false` is an attempt that failed
     * (Stripe keeps the same invoice open and retries it). */
    _renew: (subId, { paid = true, attempt = 1, now = Math.floor(Date.now() / 1000), billingReason = 'subscription_cycle' } = {}) => {
      const sub = subscription(subId)
      const s = sub._session
      const p = sub.items.data[0].price
      const id = `in_fake${String(++inv).padStart(12, '0')}`
      const start = sub.current_period_end
      const end = start + YEAR
      const pi = `pi_renew${id.slice(-10)}`
      return {
        id,
        object: 'invoice',
        billing_reason: billingReason,
        status: paid ? 'paid' : 'open',
        customer: sub.customer,
        customer_email: s.customer_details?.email || null,
        customer_name: s.customer_details?.name || null,
        currency: p.currency,
        amount_due: p.unit_amount,
        amount_paid: paid ? p.unit_amount : 0,
        attempt_count: attempt,
        next_payment_attempt: paid ? null : now + 3 * 24 * 3600,
        status_transitions: { paid_at: paid ? now : null },
        period_start: start,
        period_end: end,
        /* current API shape */
        parent: { type: 'subscription_details', subscription_details: { subscription: sub.id, metadata: sub.metadata } },
        payments: paid ? { data: [{ payment: { type: 'payment_intent', payment_intent: pi } }] } : { data: [] },
        /* older API shape, which some accounts still receive */
        subscription: sub.id,
        payment_intent: paid ? pi : null,
        lines: { data: [{ period: { start, end }, pricing: { price_details: { price: p.id, product: p.product.id } }, price: p }] },
      }
    },
    _failRenewal: (subId, opts = {}) => stripe._renew(subId, { ...opts, paid: false }),
    /* The subscription object as `customer.subscription.deleted` carries it. */
    _cancel: (subId, { reason = 'cancellation_requested', now = Math.floor(Date.now() / 1000) } = {}) => {
      const sub = subscription(subId)
      sub.status = 'canceled'
      sub.canceled_at = now
      sub.ended_at = now
      sub.cancellation_details = { reason, comment: null, feedback: null }
      /* the event payload has the price's product as an id, not expanded */
      const { _session, ...payload } = sub
      void _session
      return { ...payload, items: { data: [{ ...sub.items.data[0], price: { ...sub.items.data[0].price, product: sub.items.data[0].price.product.id } }] } }
    },
  }
  return stripe
}

export function signEvent(event, secret = SECRET) {
  const raw = JSON.stringify(event)
  const t = Math.floor(Date.now() / 1000)
  const v1 = createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex')
  return { rawBody: raw, signature: `t=${t},v1=${v1}` }
}

/* Every call is a distinct Stripe event (its own id), even in the same second;
 * re-sign the same returned object to simulate a Stripe retry. */
let seq = 0
export function event(type, object, created = Math.floor(Date.now() / 1000)) {
  return { id: `evt_${type.replace(/\./g, '_')}_${created}_${++seq}`, type, created, data: { object } }
}
