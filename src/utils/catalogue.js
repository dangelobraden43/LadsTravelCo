/* THE CATALOGUE, AS THE SITE KNOWS IT.
 *
 * Six lookup keys, created in the Stripe dashboard on Dec 26 2026. This file
 * names the keys and what each plan is (its length in nights, which is a
 * product definition, not a price). ⛔ No amount lives here or anywhere in
 * src/: every price a page prints comes from GET /api/checkout, which reads it
 * from Stripe at request time. A key that is missing from the catalogue (the
 * founder archived it, or the key is not configured) renders no price and no
 * Buy button, never a guess.
 *
 * Plain JS with no React so tools/tests/pricing.test.mjs can import it. */

export const PLANS = [
  { key: 'plan-weekend', name: 'Weekend', nights: 'Up to 4 nights' },
  { key: 'plan-week', name: 'Week', nights: '5 to 9 nights' },
  { key: 'plan-two-weeks', name: 'Two weeks', nights: '10 to 16 nights' },
  {
    key: 'plan-longer',
    name: 'Longer',
    nights: '17 nights and up',
    /* A longer trip is quoted per trip; the catalogue amount is where quotes start. */
    from: true,
  },
]

export const CLUB = [
  {
    key: 'club-three-trips',
    name: 'Three trips',
    summary: 'A year of three plans, each up to two weeks.',
  },
  {
    key: 'club-six-trips',
    name: 'Six trips',
    summary: 'A year of six plans, each up to two weeks, with a planning session at the start.',
  },
]

export const PLAN_KEYS = PLANS.map((p) => p.key)
export const CLUB_KEYS = CLUB.map((c) => c.key)
export const ALL_KEYS = [...PLAN_KEYS, ...CLUB_KEYS]

export const CHECKOUT_PATH = '/checkout'
export const buyPath = (key) => `${CHECKOUT_PATH}?buy=${encodeURIComponent(key)}`

/* Reads the catalogue once. The result's phase is one of:
 *   ready   at least one item is for sale; byKey maps lookup key to item
 *   empty   Stripe answered and nothing is for sale
 *   off     the server has no Stripe key (503)
 *   error   anything else
 * Pages treat everything but `ready` the same way: plans are sold by proposal,
 * link /plan-your-trip, print no number. */
export async function fetchCatalogue(fetchImpl = globalThis.fetch) {
  const res = await fetchImpl('/api/checkout')
  if (res.status === 503) return { phase: 'off', byKey: {} }
  if (!res.ok) return { phase: 'error', byKey: {} }
  const json = await res.json().catch(() => ({}))
  const items = Array.isArray(json.items) ? json.items : []
  const byKey = {}
  for (const item of items) if (item && item.key) byKey[item.key] = item
  return { phase: items.length ? 'ready' : 'empty', byKey }
}
