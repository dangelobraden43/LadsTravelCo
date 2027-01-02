/* THE PRICING PAGE NEVER TYPES A PRICE, AND THE LAUNCH FLIP IS ON THE RIGHT DAY.
 *
 * Dec 28 2026. Prices live in the Stripe dashboard and reach a page only through
 * /api/checkout. These tests fail the moment a dollar amount is typed into the
 * pricing or Club source, the moment the page offers a lookup key the dashboard
 * does not hold, and if isLaunched() ever flips on the wrong day. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { isLaunched, LAUNCH_DATE, LAUNCH_LABEL } from '../../src/utils/launch.js'
import { ALL_KEYS, PLAN_KEYS, CLUB_KEYS, buyPath } from '../../src/utils/catalogue.js'

const EXPECTED_KEYS = [
  'plan-weekend',
  'plan-week',
  'plan-two-weeks',
  'plan-longer',
  'club-three-trips',
  'club-six-trips',
]

const SOURCES = [
  'src/PricingPage.jsx',
  'src/PricingPage.css',
  'src/ClubPage.jsx',
  'src/PlanCards.jsx',
  'src/utils/catalogue.js',
  'src/useCatalogue.js',
  'src/intake/PayForPlan.jsx',
  'src/intake/planFor.js',
]

test('no literal dollar amount in the pricing, Club or card source', () => {
  for (const f of SOURCES) {
    const text = fs.readFileSync(f, 'utf8')
    const m = text.match(/\$\s?\d/)
    assert.equal(m, null, `${f} contains a typed amount near "${m && text.slice(m.index - 20, m.index + 20)}"`)
  }
})

test('isLaunched is false on Dec 31 2026 and true from Jan 1 2027', () => {
  assert.equal(LAUNCH_DATE, '2027-01-01')
  assert.match(LAUNCH_LABEL, /January 1, 2027/)
  assert.equal(isLaunched(new Date(2026, 11, 31, 23, 59, 59)), false)
  assert.equal(isLaunched(new Date(2027, 0, 1, 0, 0, 0)), true)
  assert.equal(isLaunched(new Date(2027, 0, 1, 12, 0, 0)), true)
  assert.equal(isLaunched(new Date(2027, 5, 15)), true)
})

test('the catalogue module offers exactly the six dashboard lookup keys', () => {
  assert.deepEqual([...ALL_KEYS].sort(), [...EXPECTED_KEYS].sort())
  assert.equal(PLAN_KEYS.length + CLUB_KEYS.length, EXPECTED_KEYS.length)
  assert.equal(buyPath('plan-week'), '/checkout?buy=plan-week')
})

test('the pricing and Club pages reach checkout only through the catalogue keys', () => {
  /* Any `plan-…` or `club-…` key literal in the page source must be one of the six,
   * and no page builds a /checkout?buy= link by hand. */
  for (const f of ['src/PricingPage.jsx', 'src/ClubPage.jsx', 'src/PlanCards.jsx']) {
    const text = fs.readFileSync(f, 'utf8')
    for (const m of text.matchAll(/['"`]((?:plan|club)-[a-z-]+)['"`]/g)) {
      assert.ok(EXPECTED_KEYS.includes(m[1]), `${f} names an unknown lookup key ${m[1]}`)
    }
    assert.ok(!/checkout\?buy=/.test(text), `${f} builds a checkout link by hand; use buyPath()`)
  }
})
