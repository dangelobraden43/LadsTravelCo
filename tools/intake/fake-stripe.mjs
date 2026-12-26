/* A stand-in for the Stripe client, for tests and the local dev server. It holds a
 * catalogue the test (or the dev server) gives it, creates sessions in memory,
 * and signs webhook events the way Stripe does, so the real signature check in
 * api/stripe-webhook.js runs against it unchanged. Nothing here talks to Stripe. */
import { createHmac } from 'node:crypto'

export const SECRET = 'whsec_test_fake_secret_for_local_runs'

export function fakeStripe({ prices = [] } = {}) {
  const sessions = new Map()
  let n = 0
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

  function session(id) {
    const s = sessions.get(id)
    if (!s) {
      const e = new Error('No such checkout.session')
      e.statusCode = 404
      e.code = 'resource_missing'
      throw e
    }
    return s
  }

  const stripe = {
    _sessions: sessions,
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
            line_items: { data: [{ description: p.product.name, quantity: 1 }] },
          }
          sessions.set(id, s)
          return s
        },
        retrieve: async (id) => session(id),
        listLineItems: async (id) => session(id).line_items,
      },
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
    /* Test helpers: what Stripe would do when the buyer pays. */
    _pay: (id, { name = 'Sam Example', email } = {}) => {
      const s = session(id)
      s.status = 'complete'
      s.payment_status = 'paid'
      s.customer = 'cus_fake1234567890'
      s.payment_intent = `pi_fake${id.slice(-10)}`
      s.customer_details = { name, email: email || s.customer_email }
      return s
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

export function event(type, object, created = Math.floor(Date.now() / 1000)) {
  return { id: `evt_${type.replace(/\./g, '_')}_${created}`, type, created, data: { object } }
}
