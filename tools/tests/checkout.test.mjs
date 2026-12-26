/* Stripe Checkout (Dec 25 2026): the catalogue is read from Stripe, a session
 * sells exactly one price by lookup key, the webhook turns a paid session into an
 * Orders row once and emails once, and a row never moves backwards. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { handleCheckout, listCatalog } from '../../api/checkout.js'
import { handleWebhook } from '../../api/stripe-webhook.js'
import { money, LOOKUP_KEY } from '../../api/_lib/stripe.js'
import { fakeStripe, signEvent, event, SECRET } from '../intake/fake-stripe.mjs'

const PRICES = [
  { lookup_key: 'framework-dublin', unit_amount: 4900, name: 'Dublin framework', description: 'A week of pubs, cliffs and the west coast.' },
  { lookup_key: 'club-year', unit_amount: 19900, name: 'Lads Travel Club, one year', recurring: { interval: 'year' } },
  { lookup_key: 'old-thing', unit_amount: 100, name: 'Archived', productActive: false },
  { lookup_key: 'off-price', unit_amount: 100, name: 'Inactive price', active: false },
]

function memStore() {
  const rows = new Map()
  return {
    rows,
    live: true,
    findOrder: async (k) => (rows.has(k) ? { stored: true, id: k, fields: rows.get(k) } : { stored: false, id: null }),
    upsertOrder: async (k, f) => (rows.set(k, { ...(rows.get(k) || {}), ...f, Session: k }), { stored: true, id: k }),
    findOrderByIntent: async (pi) => {
      const hit = [...rows.values()].find((r) => r['Payment intent'] === pi)
      return hit ? { stored: true, id: hit.Session, fields: hit } : { stored: false, id: null }
    },
  }
}
const spyMailer = () => {
  const sent = []
  return { sent, live: true, send: async (m) => (sent.push(m), { sent: true }) }
}
const env = { STRIPE_SECRET_KEY: 'sk_test_fake', STRIPE_WEBHOOK_SECRET: SECRET }

test('money prints Stripe minor units as currency', () => {
  assert.equal(money(4900, 'usd'), '$49.00')
  assert.equal(money(19900, 'eur'), '€199.00')
  assert.equal(money(0, 'usd'), '$0.00')
})

test('lookup keys are dashboard-shaped only', () => {
  assert.ok(LOOKUP_KEY.test('framework-dublin'))
  assert.ok(!LOOKUP_KEY.test('Framework Dublin'))
  assert.ok(!LOOKUP_KEY.test('../x'))
  assert.ok(!LOOKUP_KEY.test(''))
})

test('the catalogue is only what is active and has a key, in key order', async () => {
  const items = await listCatalog(fakeStripe({ prices: PRICES }))
  assert.deepEqual(
    items.map((i) => i.key),
    ['club-year', 'framework-dublin'],
  )
  const dublin = items.find((i) => i.key === 'framework-dublin')
  assert.equal(dublin.label, '$49.00')
  assert.equal(dublin.name, 'Dublin framework')
  assert.equal(dublin.interval, null)
  assert.equal(items.find((i) => i.key === 'club-year').interval, 'year')
})

test('without a secret key every call is a 503, nothing else', async () => {
  const out = await handleCheckout({ method: 'GET' }, { stripe: null })
  assert.equal(out.status, 503)
  const post = await handleCheckout({ method: 'POST', body: { key: 'framework-dublin' } }, { stripe: null })
  assert.equal(post.status, 503)
})

test('GET /api/checkout serves the catalogue with an edge cache header', async () => {
  const out = await handleCheckout({ method: 'GET', query: {} }, { stripe: fakeStripe({ prices: PRICES }) })
  assert.equal(out.status, 200)
  assert.equal(out.json.items.length, 2)
  assert.match(out.headers['Cache-Control'], /s-maxage/)
})

test('POST creates a session for one key and sends the browser to Stripe', async () => {
  const stripe = fakeStripe({ prices: PRICES })
  const out = await handleCheckout(
    { method: 'POST', body: { key: 'framework-dublin', email: 'sam@example.com', intake: 'a'.repeat(32), trip: 'oktoberfest-2027', cancel: '/checkout?buy=framework-dublin' } },
    { stripe },
  )
  assert.equal(out.status, 200)
  assert.match(out.json.url, /^https:\/\/checkout\.stripe\.test\/cs_test_/)
  assert.equal(out.headers['Cache-Control'], 'no-store')
  const s = stripe._sessions.get(out.json.id)
  assert.equal(s.mode, 'payment')
  assert.equal(s.metadata.key, 'framework-dublin')
  assert.equal(s.metadata.intake, 'a'.repeat(32))
  assert.equal(s.metadata.trip, 'oktoberfest-2027')
  assert.equal(s.customer_email, 'sam@example.com')
})

test('a recurring price makes a subscription session', async () => {
  const stripe = fakeStripe({ prices: PRICES })
  const out = await handleCheckout({ method: 'POST', body: { key: 'club-year' } }, { stripe })
  assert.equal(stripe._sessions.get(out.json.id).mode, 'subscription')
})

test('a bad, archived or inactive key never reaches a session', async () => {
  const stripe = fakeStripe({ prices: PRICES })
  for (const [key, status] of [
    ['Framework Dublin', 400],
    ['', 400],
    ['not-a-product', 404],
    ['old-thing', 404],
    ['off-price', 404],
  ]) {
    const out = await handleCheckout({ method: 'POST', body: { key } }, { stripe })
    assert.equal(out.status, status, key)
  }
  assert.equal(stripe._sessions.size, 0)
})

test('bad intake, trip, email and cancel values are dropped, not stored', async () => {
  const stripe = fakeStripe({ prices: PRICES })
  const out = await handleCheckout(
    { method: 'POST', body: { key: 'framework-dublin', email: 'nope', intake: 'DROP TABLE', trip: '../x', cancel: '//evil.example/path' } },
    { stripe },
  )
  const s = stripe._sessions.get(out.json.id)
  assert.deepEqual(s.metadata, { key: 'framework-dublin' })
  assert.equal(s.customer_email, null)
})

test('the success page reads a session summary and no card data', async () => {
  const stripe = fakeStripe({ prices: PRICES })
  const { json } = await handleCheckout({ method: 'POST', body: { key: 'framework-dublin' } }, { stripe })
  stripe._pay(json.id, { email: 'sam@example.com' })
  const out = await handleCheckout({ method: 'GET', query: { session_id: json.id } }, { stripe })
  assert.equal(out.status, 200)
  assert.equal(out.json.paid, true)
  assert.equal(out.json.label, '$49.00')
  assert.equal(out.json.product, 'Dublin framework')
  assert.equal(out.json.email, 'sam@example.com')
  assert.ok(!('customer' in out.json))
  const missing = await handleCheckout({ method: 'GET', query: { session_id: 'cs_test_doesnotexist00' } }, { stripe })
  assert.equal(missing.status, 404)
  const junk = await handleCheckout({ method: 'GET', query: { session_id: 'x' } }, { stripe })
  assert.equal(junk.status, 404)
})

test('the webhook refuses a bad signature and an unconfigured secret', async () => {
  const stripe = fakeStripe({ prices: PRICES })
  const { rawBody } = signEvent(event('checkout.session.completed', { id: 'cs_test_x' }))
  const bad = await handleWebhook({ rawBody, signature: 't=1,v1=deadbeef' }, { stripe, env, store: memStore(), mailer: spyMailer() })
  assert.equal(bad.status, 400)
  const off = await handleWebhook({ rawBody, signature: 'x' }, { stripe, env: { STRIPE_SECRET_KEY: 'sk' }, store: memStore(), mailer: spyMailer() })
  assert.equal(off.status, 503)
})

test('a paid session becomes one Orders row and two emails, once, even when Stripe retries', async () => {
  const stripe = fakeStripe({ prices: PRICES })
  const store = memStore()
  const mailer = spyMailer()
  const { json } = await handleCheckout(
    { method: 'POST', body: { key: 'framework-dublin', email: 'sam@example.com', intake: 'b'.repeat(32) } },
    { stripe },
  )
  const s = stripe._pay(json.id)
  const ev = event('checkout.session.completed', s)
  const first = await handleWebhook(signEvent(ev), { stripe, env, store, mailer })
  assert.equal(first.status, 200)
  assert.equal(first.json.status, 'Paid')
  assert.equal(first.json.mailed, true)
  const row = store.rows.get(s.id)
  assert.equal(row.Status, 'Paid')
  assert.equal(row.Email, 'sam@example.com')
  assert.equal(row.Name, 'Sam Example')
  assert.equal(row.Product, 'Dublin framework')
  assert.equal(row.Key, 'framework-dublin')
  assert.equal(row.Amount, 49)
  assert.equal(row.Currency, 'USD')
  assert.equal(row.Intake, 'b'.repeat(32))
  assert.equal(row['Payment intent'], s.payment_intent)
  assert.ok(row['Paid at'])
  assert.equal(row['Receipt sent'], true)
  assert.equal(mailer.sent.length, 2)
  assert.equal(mailer.sent[0].to, 'sam@example.com')
  assert.match(mailer.sent[0].text, /\$49\.00/)
  assert.equal(mailer.sent[1].to, 'brady@ladstravel.com')
  assert.match(mailer.sent[1].text, /plan-your-trip\?resume=b{32}/)

  const again = await handleWebhook(signEvent(ev), { stripe, env, store, mailer })
  assert.equal(again.status, 200)
  assert.equal(again.json.mailed, false)
  assert.equal(mailer.sent.length, 2)
  assert.equal(store.rows.size, 1)
})

test('a bank payment is Pending first, Paid when it clears, and emails only then', async () => {
  const stripe = fakeStripe({ prices: PRICES })
  const store = memStore()
  const mailer = spyMailer()
  const { json } = await handleCheckout({ method: 'POST', body: { key: 'framework-dublin', email: 'sam@example.com' } }, { stripe })
  const s = stripe._sessions.get(json.id)
  s.status = 'complete'
  s.payment_status = 'unpaid'
  s.customer_details = { name: 'Sam', email: 'sam@example.com' }
  const pending = await handleWebhook(signEvent(event('checkout.session.completed', s)), { stripe, env, store, mailer })
  assert.equal(pending.json.status, 'Pending')
  assert.equal(mailer.sent.length, 0)
  assert.equal(store.rows.get(s.id)['Paid at'], undefined)

  stripe._pay(s.id, { name: 'Sam' })
  const paid = await handleWebhook(signEvent(event('checkout.session.async_payment_succeeded', s)), { stripe, env, store, mailer })
  assert.equal(paid.json.status, 'Paid')
  assert.equal(mailer.sent.length, 2)

  const failed = memStore()
  await handleWebhook(signEvent(event('checkout.session.async_payment_failed', { id: s.id })), { stripe, env, store: failed, mailer })
  assert.equal(failed.rows.get(s.id).Status, 'Failed')
})

test('a refund marks the row Refunded, and a founder-set Delivered or Refunded is never undone', async () => {
  const stripe = fakeStripe({ prices: PRICES })
  const store = memStore()
  const mailer = spyMailer()
  const { json } = await handleCheckout({ method: 'POST', body: { key: 'framework-dublin', email: 'sam@example.com' } }, { stripe })
  const s = stripe._pay(json.id)
  await handleWebhook(signEvent(event('checkout.session.completed', s)), { stripe, env, store, mailer })
  store.rows.get(s.id).Status = 'Delivered'
  const late = await handleWebhook(signEvent(event('checkout.session.completed', s)), { stripe, env, store, mailer })
  assert.equal(late.status, 200)
  assert.equal(store.rows.get(s.id).Status, 'Delivered')

  const refund = await handleWebhook(signEvent(event('charge.refunded', { id: 'ch_1', payment_intent: s.payment_intent })), { stripe, env, store, mailer })
  assert.equal(refund.json.refunded, true)
  assert.equal(store.rows.get(s.id).Status, 'Refunded')
  const unknown = await handleWebhook(signEvent(event('charge.refunded', { id: 'ch_2', payment_intent: 'pi_nobodyknows12345' })), { stripe, env, store, mailer })
  assert.equal(unknown.json.refunded, false)
})

test('an Airtable failure answers 500 so Stripe retries', async () => {
  const stripe = fakeStripe({ prices: PRICES })
  const { json } = await handleCheckout({ method: 'POST', body: { key: 'framework-dublin', email: 'sam@example.com' } }, { stripe })
  const s = stripe._pay(json.id)
  const broken = { live: true, findOrder: async () => ({ stored: false, id: null, error: true }), upsertOrder: async () => ({ stored: false, id: null }) }
  const out = await handleWebhook(signEvent(event('checkout.session.completed', s)), { stripe, env, store: broken, mailer: spyMailer() })
  assert.equal(out.status, 500)
})

test('unknown events are acknowledged and ignored', async () => {
  const out = await handleWebhook(signEvent(event('customer.created', { id: 'cus_1' })), { stripe: fakeStripe(), env, store: memStore(), mailer: spyMailer() })
  assert.equal(out.status, 200)
  assert.equal(out.json.ignored, 'customer.created')
})
