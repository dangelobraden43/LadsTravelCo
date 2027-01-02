/* Airtable when credentials exist, a stub that stores nothing otherwise. The stub
 * lets the quiz be built, deployed at a hidden URL and click-tested before Brady
 * creates the token. It never throws: a lost intake is worse than a reported one.
 *
 * Orders (Dec 25 2026): one row per Stripe Checkout session, keyed by the session
 * id, written only by the webhook. The same find/upsert shape, so a Stripe retry
 * lands on the row it already wrote.
 *
 * Club renewals (Dec 29 2026): a renewal has no Checkout session, so its row is
 * keyed by the Stripe invoice id (`in_…`) in the same Session column. A failed
 * renewal attempt writes the same invoice's row as Pending; the retry that
 * succeeds moves it to Paid. `findLatestClubOrder` finds the member's newest
 * subscription row by Stripe customer id, which is how a cancellation finds the
 * row to annotate. */
const TABLES = { intake: 'Intakes', companion: 'Companions', order: 'Orders' }
const KEY = { intake: 'Resume', companion: 'Invite', order: 'Session' }
const SAFE = {
  intake: /^[0-9a-f]{16,64}$/,
  companion: /^[0-9a-f]{16,64}$/,
  order: /^(cs_(test|live)_[A-Za-z0-9]{10,}|in_[A-Za-z0-9]{10,})$/,
}
const INTENT = /^pi_[A-Za-z0-9]{10,}$/
const CUSTOMER = /^cus_[A-Za-z0-9]{8,}$/

export function createStore(env, fetchImpl = fetch) {
  const live = Boolean(env.AIRTABLE_TOKEN && env.AIRTABLE_BASE_ID)
  const none = { stored: false, id: null }
  /* A lookup that errored is not "not found": writing after it would duplicate the row. */
  const failed = { stored: false, id: null, error: true }
  const base = `https://api.airtable.com/v0/${env.AIRTABLE_BASE_ID}`
  const headers = { Authorization: `Bearer ${env.AIRTABLE_TOKEN}`, 'Content-Type': 'application/json' }

  async function query(kind, formula, extra = '') {
    try {
      const url = `${base}/${encodeURIComponent(TABLES[kind])}?maxRecords=1&filterByFormula=${encodeURIComponent(formula)}${extra}`
      const res = await fetchImpl(url, { headers })
      if (!res.ok) {
        console.error(`[airtable] find ${kind} -> HTTP ${res.status}`)
        return failed
      }
      const rec = (await res.json()).records?.[0]
      return rec ? { stored: true, id: rec.id, fields: rec.fields } : none
    } catch {
      return failed
    }
  }

  async function findBy(kind, field, value, re) {
    if (!live || !re.test(value || '')) return none
    return query(kind, `{${field}}='${value}'`)
  }
  const find = (kind, key) => findBy(kind, KEY[kind], key, SAFE[kind])

  /* The member's newest subscription row: Paid at descending, so a Pending renewal
   * row (no Paid at yet) sorts after the paid ones. */
  async function findLatestClubOrder(customer) {
    if (!live || !CUSTOMER.test(customer || '')) return none
    const sort = '&sort%5B0%5D%5Bfield%5D=Paid%20at&sort%5B0%5D%5Bdirection%5D=desc'
    return query('order', `AND({Customer}='${customer}',{Mode}='subscription')`, sort)
  }

  async function upsert(kind, key, fields) {
    if (!live || !SAFE[kind].test(key || '')) return none
    try {
      const found = await find(kind, key)
      if (found.error) return none
      const url = `${base}/${encodeURIComponent(TABLES[kind])}${found.id ? `/${found.id}` : ''}`
      const res = await fetchImpl(url, {
        method: found.id ? 'PATCH' : 'POST',
        headers,
        body: JSON.stringify({ fields: { ...fields, [KEY[kind]]: key }, typecast: true }),
      })
      if (!res.ok) {
        console.error(`[airtable] write ${kind} -> HTTP ${res.status}`)
        return none
      }
      const rec = await res.json()
      return { stored: true, id: rec.id }
    } catch {
      return none
    }
  }

  return {
    live,
    findIntake: (k) => find('intake', k),
    upsertIntake: (k, f) => upsert('intake', k, f),
    findCompanion: (k) => find('companion', k),
    upsertCompanion: (k, f) => upsert('companion', k, f),
    findOrder: (k) => find('order', k),
    upsertOrder: (k, f) => upsert('order', k, f),
    findOrderByIntent: (pi) => findBy('order', 'Payment intent', pi, INTENT),
    findLatestClubOrder,
  }
}
