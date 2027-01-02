/* Stripe Checkout (Dec 25 2026): the catalogue is read from Stripe, a session
 * sells exactly one price by lookup key, the webhook turns a paid session into an
 * Orders row once and emails once, and a row never moves backwards. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { handleCheckout, listCatalog, sessionSummary } from '../../api/checkout.js'
import { handleWebhook } from '../../api/stripe-webhook.js'
import { money, LOOKUP_KEY } from '../../api/_lib/stripe.js'
import { FOUNDER_EMAILS } from '../../api/_lib/mail.js'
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
    /* The member's newest subscription row, Paid at descending, unpaid rows last:
     * the same order the Airtable query asks for. */
    findLatestClubOrder: async (cus) => {
      const hit = [...rows.values()]
        .filter((r) => r.Customer === cus && r.Mode === 'subscription')
        .sort((a, b) => (b['Paid at'] || '').localeCompare(a['Paid at'] || ''))[0]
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
  assert.deepEqual(mailer.sent[1].to, FOUNDER_EMAILS)
  assert.deepEqual(FOUNDER_EMAILS, ['brady@ladstravel.com'])
  assert.match(mailer.sent[1].text, /https:\/\/www\.ladstravel\.com\/plan-your-trip\?resume=b{32}/)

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

/* ---- The Club's later years (Dec 29 2026) ---- */

/* A paid Club checkout: one subscription row, and the fixtures that follow it. */
async function joinClub({ store, mailer, email = 'sam@example.com', intake = 'c'.repeat(32) }) {
  const stripe = fakeStripe({ prices: PRICES })
  const { json } = await handleCheckout({ method: 'POST', body: { key: 'club-year', email, intake } }, { stripe })
  const s = stripe._pay(json.id)
  await handleWebhook(signEvent(event('checkout.session.completed', s)), { stripe, env, store, mailer })
  return { stripe, session: s, subId: s.subscription }
}

test('a Club checkout records the subscription id in Notes once, on creation', async () => {
  const store = memStore()
  const mailer = spyMailer()
  const { stripe, session, subId } = await joinClub({ store, mailer })
  assert.match(subId, /^sub_/)
  const row = store.rows.get(session.id)
  assert.equal(row.Mode, 'subscription')
  assert.match(row.Notes, new RegExp(`Subscription ${subId}`))
  row.Notes = 'Founder wrote this'
  await handleWebhook(signEvent(event('checkout.session.completed', session)), { stripe, env, store, mailer })
  assert.equal(store.rows.get(session.id).Notes, 'Founder wrote this', 'a retry never rewrites Notes')
})

test('a Club renewal is a new Paid row keyed by the invoice, named from the price, with the period in Notes, and one founder alert', async () => {
  const store = memStore()
  const mailer = spyMailer()
  const { stripe, session, subId } = await joinClub({ store, mailer })
  const before = mailer.sent.length

  const invoice = stripe._renew(subId)
  const ev = event('invoice.paid', invoice)
  const out = await handleWebhook(signEvent(ev), { stripe, env, store, mailer })
  assert.equal(out.status, 200)
  assert.equal(out.json.renewal, true)
  assert.equal(out.json.status, 'Paid')
  assert.equal(out.json.mailed, true)
  assert.equal(store.rows.size, 2)
  const row = store.rows.get(invoice.id)
  assert.ok(row, 'the renewal has its own row, keyed by the invoice id')
  assert.equal(row.Status, 'Paid')
  assert.equal(row.Mode, 'subscription')
  assert.equal(row.Product, 'Lads Travel Club, one year')
  assert.equal(row.Key, 'club-year')
  assert.equal(row.Amount, 199)
  assert.equal(row.Currency, 'USD')
  assert.equal(row.Email, 'sam@example.com')
  assert.equal(row.Name, 'Sam Example')
  assert.equal(row.Customer, session.customer)
  assert.equal(row.Intake, 'c'.repeat(32), 'the intake rides on the subscription metadata')
  assert.match(row['Payment intent'], /^pi_renew/)
  assert.ok(row['Paid at'])
  assert.match(row.Notes, new RegExp(`Renewal of subscription ${subId} for \\d{4}-\\d{2}-\\d{2} to \\d{4}-\\d{2}-\\d{2}\\. Previous order: ${session.id}`))
  assert.equal(store.rows.get(session.id).Status, 'Paid', 'the first-year row is untouched')

  assert.equal(mailer.sent.length, before + 1)
  const alert = mailer.sent.at(-1)
  assert.deepEqual(alert.to, FOUNDER_EMAILS)
  assert.match(alert.subject, /^Renewed: Lads Travel Club, one year/)
  assert.match(alert.text, /\$199\.00/)
  assert.match(alert.text, new RegExp(`Previous order row: ${session.id}`))

  const again = await handleWebhook(signEvent(ev), { stripe, env, store, mailer })
  assert.equal(again.json.duplicate, true)
  assert.equal(again.json.mailed, false)
  assert.equal(mailer.sent.length, before + 1)
  assert.equal(store.rows.size, 2)
  assert.equal(store.rows.get(invoice.id).Notes.split('\n').length, 1, 'a retry writes no second Notes line')

  const first = stripe._renew(subId, { billingReason: 'subscription_create' })
  const ignored = await handleWebhook(signEvent(event('invoice.paid', first)), { stripe, env, store, mailer })
  assert.equal(ignored.json.ignored, 'invoice.paid:subscription_create')
  assert.equal(store.rows.size, 2)
})

test('a failed renewal attempt is a Pending row with a note and an alert; the retry that pays turns the same row Paid', async () => {
  const store = memStore()
  const mailer = spyMailer()
  const { stripe, subId } = await joinClub({ store, mailer })
  const before = mailer.sent.length

  const invoice = stripe._failRenewal(subId, { attempt: 1 })
  const ev1 = event('invoice.payment_failed', invoice)
  const out = await handleWebhook(signEvent(ev1), { stripe, env, store, mailer })
  assert.equal(out.status, 200)
  assert.equal(out.json.status, 'Pending')
  const row = store.rows.get(invoice.id)
  assert.equal(row.Status, 'Pending')
  assert.equal(row.Mode, 'subscription')
  assert.equal(row.Key, 'club-year')
  assert.equal(row.Amount, 199)
  assert.equal(row['Paid at'], undefined)
  assert.match(row.Notes, /Payment failed \d{4}-\d{2}-\d{2}: renewal attempt 1, Stripe retries on \d{4}-\d{2}-\d{2}/)
  assert.equal(mailer.sent.length, before + 1)
  assert.deepEqual(mailer.sent.at(-1).to, FOUNDER_EMAILS)
  assert.match(mailer.sent.at(-1).subject, /^Renewal payment failed/)

  const retry = await handleWebhook(signEvent(ev1), { stripe, env, store, mailer })
  assert.equal(retry.json.duplicate, true)
  assert.equal(mailer.sent.length, before + 1)

  const second = { ...invoice, attempt_count: 2 }
  await handleWebhook(signEvent(event('invoice.payment_failed', second)), { stripe, env, store, mailer })
  assert.equal(store.rows.get(invoice.id).Notes.split('\n').length, 2, 'a second attempt is its own line')
  assert.equal(mailer.sent.length, before + 2, 'and its own alert')

  const paidNow = { ...invoice, status: 'paid', amount_paid: invoice.amount_due, payment_intent: 'pi_renewpaidnow01', payments: { data: [{ payment: { type: 'payment_intent', payment_intent: 'pi_renewpaidnow01' } }] }, status_transitions: { paid_at: invoice.period_start } }
  const paid = await handleWebhook(signEvent(event('invoice.paid', paidNow)), { stripe, env, store, mailer })
  assert.equal(paid.json.status, 'Paid')
  const settled = store.rows.get(invoice.id)
  assert.equal(settled.Status, 'Paid')
  assert.ok(settled['Paid at'])
  assert.equal(settled['Payment intent'], 'pi_renewpaidnow01')
  assert.equal(settled.Notes.split('\n').length, 3, 'the failures stay on the row above the renewal line')
  assert.equal(store.rows.size, 2, 'the same invoice, the same row')
  assert.equal(mailer.sent.length, before + 3)

  const firstInvoice = stripe._failRenewal(subId, { billingReason: 'subscription_create' })
  const skipped = await handleWebhook(signEvent(event('invoice.payment_failed', firstInvoice)), { stripe, env, store, mailer })
  assert.match(skipped.json.ignored, /first invoice/)
})

test('a cancellation leaves Status alone, writes a Cancelled line in the latest Club row, and alerts the founders once', async () => {
  const store = memStore()
  const mailer = spyMailer()
  const { stripe, session, subId } = await joinClub({ store, mailer })
  const renewal = stripe._renew(subId)
  await handleWebhook(signEvent(event('invoice.paid', renewal)), { stripe, env, store, mailer })
  store.rows.get(renewal.id)['Paid at'] = '2028-01-01T00:00:00.000Z'
  const before = mailer.sent.length

  const sub = stripe._cancel(subId)
  const ev = event('customer.subscription.deleted', sub)
  const out = await handleWebhook(signEvent(ev), { stripe, env, store, mailer })
  assert.equal(out.status, 200)
  assert.equal(out.json.cancelled, true)
  assert.equal(out.json.order, renewal.id, 'the newest paid Club row gets the note')
  const row = store.rows.get(renewal.id)
  assert.equal(row.Status, 'Paid', 'no new Status choice is invented')
  assert.match(row.Notes, new RegExp(`Cancelled \\d{4}-\\d{2}-\\d{2} \\(requested by the member\\)\\. Subscription ${subId} ended`))
  assert.equal(store.rows.get(session.id).Notes.includes('Cancelled'), false, 'only the latest row is annotated')
  assert.equal(store.rows.size, 2)
  assert.equal(mailer.sent.length, before + 1)
  assert.deepEqual(mailer.sent.at(-1).to, FOUNDER_EMAILS)
  assert.match(mailer.sent.at(-1).subject, /^Club membership ended: Lads Travel Club, one year/)
  assert.match(mailer.sent.at(-1).text, new RegExp(`Order row: ${renewal.id}`))

  const again = await handleWebhook(signEvent(ev), { stripe, env, store, mailer })
  assert.equal(again.json.duplicate, true)
  assert.equal(mailer.sent.length, before + 1)

  const stranger = { ...sub, id: 'sub_nobodyknows1234', customer: 'cus_nobodyknows' }
  const unknown = await handleWebhook(signEvent(event('customer.subscription.deleted', stranger)), { stripe, env, store, mailer })
  assert.equal(unknown.json.cancelled, true)
  assert.equal(unknown.json.order, null)
  assert.equal(mailer.sent.length, before + 2, 'the founders still hear about it')
  assert.match(mailer.sent.at(-1).text, /none found by customer id/)
})

test('an Airtable failure on a Club event answers 500 so Stripe retries', async () => {
  const good = memStore()
  const mailer = spyMailer()
  const { stripe, subId } = await joinClub({ store: good, mailer })
  const down = { ...good, findLatestClubOrder: async () => ({ stored: false, id: null, error: true }) }
  const before = mailer.sent.length
  for (const ev of [
    event('invoice.paid', stripe._renew(subId)),
    event('invoice.payment_failed', stripe._failRenewal(subId)),
    event('customer.subscription.deleted', stripe._cancel(subId)),
  ]) {
    const out = await handleWebhook(signEvent(ev), { stripe, env, store: down, mailer })
    assert.equal(out.status, 500, ev.type)
  }
  assert.equal(mailer.sent.length, before, 'nothing is announced that was not stored')
  const noSave = { ...good, upsertOrder: async () => ({ stored: false, id: null }) }
  const out = await handleWebhook(signEvent(event('invoice.paid', stripe._renew(subId))), { stripe, env, store: noSave, mailer })
  assert.equal(out.status, 500)
})

/* Jan 2 2027: what the thank-you page may say. No email is sent until a mail key
 * exists, so the page never announces one, and a buyer with no trip request is
 * asked for it. */
test('the session summary says whether a trip request exists and never leaks its token', () => {
  const token = 'a'.repeat(32)
  const s = { status: 'complete', payment_status: 'paid', amount_total: 100, currency: 'usd', metadata: { key: 'plan-week', intake: token } }
  assert.equal(sessionSummary(s).hasRequest, true)
  assert.ok(!JSON.stringify(sessionSummary(s)).includes(token))
  assert.equal(sessionSummary({ ...s, metadata: { key: 'plan-week' } }).hasRequest, false)
})

test('the checkout page promises no email, and links the terms and the refund page', async () => {
  const { readFile } = await import('node:fs/promises')
  const page = await readFile(new URL('../../src/CheckoutPage.jsx', import.meta.url), 'utf8')
  assert.ok(!/confirmation is on its way|has been told|confirmation email/i.test(page))
  for (const to of ['/terms', '/refunds', '/plan-your-trip']) assert.ok(page.includes(`to="${to}"`), to)
})

test('a plan quoted per trip is never sold from a card at its starting price', async () => {
  const { readFile } = await import('node:fs/promises')
  const card = await readFile(new URL('../../src/PlanCards.jsx', import.meta.url), 'utf8')
  assert.match(card, /plan\.from \? \([\s\S]*?to="\/plan-your-trip"[\s\S]*?\) : \(\s*<Link className="pc-buy" to=\{buyPath/)
})

/* Jan 2 2027: Stripe sends the plan receipt itself, and a yearly charge is
 * disclosed before anyone pays it. */
test('a plan purchase asks Stripe to email the receipt; a membership does not send a field Stripe refuses', async () => {
  const calls = []
  const stripeFor = (recurring) => ({
    prices: { list: async () => ({ data: [{ id: 'price_x', active: true, lookup_key: 'plan-week', unit_amount: 1, currency: 'usd', recurring, product: { active: true, name: 'x' } }] }) },
    checkout: { sessions: { create: async (p) => (calls.push(p), { id: 'cs', url: 'https://stripe.test' }) } },
  })
  const post = (stripe, email) => handleCheckout({ method: 'POST', body: { key: 'plan-week', email } }, { stripe })
  await post(stripeFor(null), 'sam@example.com')
  await post(stripeFor(null), undefined)
  await post(stripeFor({ interval: 'year' }), 'sam@example.com')
  assert.equal(calls[0].payment_intent_data.receipt_email, 'sam@example.com')
  assert.ok(!('receipt_email' in calls[1].payment_intent_data))
  assert.equal(calls[2].payment_intent_data, undefined)
})

test('the yearly renewal is stated at checkout, on the pricing page and on the Club page', async () => {
  const { readFile } = await import('node:fs/promises')
  for (const f of ['CheckoutPage', 'PricingPage', 'ClubPage']) {
    assert.match(await readFile(new URL(`../../src/${f}.jsx`, import.meta.url), 'utf8'), /renews/, f)
  }
})
