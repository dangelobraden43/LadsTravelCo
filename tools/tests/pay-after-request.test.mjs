/* A finished request offers the plan that fits it (Jan 2 2027: Brady sent a real
 * request from his phone and was never asked to pay). */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { planFor, needsQuote, notePaying, confirmPaid, isPaid } from '../../src/intake/planFor.js'
import { emptyIntake } from '../../src/intake/schema.js'
import { LENGTHS } from '../../src/intake/options.js'
import { PLAN_KEYS } from '../../src/utils/catalogue.js'

const fixed = (end) => ({ ...emptyIntake(), dateMode: 'fixed', start: '2027-03-01', end, adults: 2 })
const flex = (length) => ({ ...emptyIntake(), dateMode: 'flex', length, adults: 2 })

test('dates pick the plan at every boundary the pricing page states', () => {
  assert.equal(planFor(fixed('2027-03-05')), 'plan-weekend') // 4 nights
  assert.equal(planFor(fixed('2027-03-06')), 'plan-week') // 5
  assert.equal(planFor(fixed('2027-03-10')), 'plan-week') // 9
  assert.equal(planFor(fixed('2027-03-11')), 'plan-two-weeks') // 10
  assert.equal(planFor(fixed('2027-03-17')), 'plan-two-weeks') // 16
  assert.equal(planFor(fixed('2027-03-18')), 'plan-longer') // 17
})

test('a flexible request is matched only when its length settles it', () => {
  for (const l of LENGTHS.filter((x) => x !== '2 weeks+')) assert.ok(PLAN_KEYS.includes(planFor(flex(l))), l)
  assert.equal(planFor(flex('2 weeks+')), null)
  assert.equal(planFor(flex('')), null)
})

test('long trips and groups over six are quoted, never charged from the screen', () => {
  assert.equal(needsQuote(fixed('2027-03-18')), true)
  assert.equal(needsQuote({ ...flex('7 to 9 nights'), adults: 5, kids: 2 }), true)
  assert.equal(needsQuote({ ...flex('7 to 9 nights'), adults: 6 }), false)
})

test('only a confirmed payment marks a request paid', () => {
  const m = new Map()
  globalThis.window = {
    localStorage: {
      getItem: (k) => m.get(k) ?? null,
      setItem: (k, v) => m.set(k, v),
      removeItem: (k) => m.delete(k),
    },
  }
  notePaying('abc')
  assert.equal(isPaid('abc'), false)
  confirmPaid()
  assert.equal(isPaid('abc'), true)
  assert.equal(isPaid('other'), false)
  /* a later purchase with no request behind it changes nothing */
  notePaying('')
  confirmPaid()
  assert.equal(isPaid('abc'), true)
  delete globalThis.window
})

test('both Received screens offer the plans', () => {
  const src = fs.readFileSync('src/intake/OrganiserSteps.jsx', 'utf8')
  assert.equal(src.match(/<PayForPlan /g)?.length, 2)
})
