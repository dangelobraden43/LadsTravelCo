import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { orderText } from '../../api/_lib/mail.js'

/* Jan 2 2027, Brady: the call is optional, and the full refund runs until the research
 * starts. Every page that states the offer has to say the same thing. */
const read = (f) => readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8').replace(/\s+/g, ' ')

test('no page promises a call with every plan or ties the refund to one', () => {
  for (const f of ['PricingPage.jsx', 'RefundPage.jsx', 'TermsPage.jsx', 'CheckoutPage.jsx', 'PlanCards.jsx', 'intake/PayForPlan.jsx', 'utils/catalogue.js'])
    assert.doesNotMatch(read(f), /(founder|planning) call|before your call|after the call|set up the call|on the call/i, f)
})

test('the refund point is the start of the research on every page that states it', () => {
  for (const f of ['PricingPage.jsx', 'TermsPage.jsx', 'intake/PayForPlan.jsx']) assert.match(read(f), /we start the research/, f)
  assert.match(read('RefundPage.jsx'), /Before the research starts/)
})

test('a buyer with no request is sent to the trip form, one with a request is not', () => {
  const base = { name: 'Sam Lee', product: 'Custom trip plan: Week', label: 'the amount' }
  assert.match(orderText({ ...base, hasRequest: false }), /plan-your-trip\?ordered=1/)
  assert.doesNotMatch(orderText({ ...base, hasRequest: true }), /plan-your-trip/)
})
