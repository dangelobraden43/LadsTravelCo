/* HOLIDAY SALES MUST NOT GO STALE.
 *
 * Same lesson as src/utils/events.js: a status typed by hand is true the day it
 * is written and false a week later. Every state on /deals comes from the dates
 * in src/data/holidayDeals.js. A sale whose book-by date has passed stops
 * rendering as open; a current-year sale nobody has re-checked within a week of
 * sale week hides itself rather than vouch for terms that may have changed; a
 * sale whose brand printed no end date is treated as open only while the
 * season's watch window is open, and after that as "end not published" (the
 * Dec 28 2026 lesson: six such sales kept the page saying "a few sales run
 * into mid-December" two weeks after the window had closed).
 * Tested in tools/tests/deals.test.mjs. Dates are ISO strings (YYYY-MM-DD);
 * string comparison is date comparison. */

export const todayISO = () => new Date().toLocaleDateString('en-CA')

const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000)

export const STALE_AFTER_DAYS = 7

/* The season is over once the watch window has closed. Everything "between
 * seasons" on the page hangs off this one predicate. */
export const seasonOver = (edition, today = todayISO()) => today > edition.watchUntil

/* last-year        — a previous edition's sale, shown only as the pattern to expect
 * expired          — book-by date has passed
 * end-unpublished  — the brand printed no end date and the season's watch window
 *                    has closed; we no longer call it open
 * stale            — inside sale week and not re-checked within STALE_AFTER_DAYS
 * live             — bookable now
 * announced        — published, booking not yet open */
export function saleStatus(sale, edition, today = todayISO()) {
  if (sale.year < edition.year) return 'last-year'
  if (sale.bookBy && today > sale.bookBy) return 'expired'
  if (!sale.bookBy && seasonOver(edition, today)) return 'end-unpublished'
  const inSaleWeek = today >= edition.watchFrom && today <= edition.watchUntil
  if (inSaleWeek && sale.checkedOn && daysBetween(sale.checkedOn, today) > STALE_AFTER_DAYS) {
    return 'stale'
  }
  if (sale.bookStart && today < sale.bookStart) return 'announced'
  return 'live'
}

export const isPastStatus = (status) => ['last-year', 'expired', 'end-unpublished'].includes(status)

export const currentSales = (sales, edition, today = todayISO()) =>
  sales.filter((s) => ['live', 'announced'].includes(saleStatus(s, edition, today)))

export const lastYearSales = (sales, edition) => sales.filter((s) => s.year < edition.year)

/* This edition's sales, once the season is over: the record of what ran. */
export const editionSales = (sales, edition) => sales.filter((s) => s.year === edition.year)

/* The sales the page offers as the pattern for the next round. During and
 * before the season that is last year's list; once the season is over the
 * edition's own sales are the most recent pattern, and last year's sit under
 * them. Each carries the number of years its travel window must be moved to
 * compare it with a trip booked in the coming season. */
export function patternSales(sales, edition, today = todayISO()) {
  const over = seasonOver(edition, today)
  return sales
    .filter((s) => (over ? s.year <= edition.year : s.year < edition.year))
    .map((s) => ({ sale: s, shift: s.year - edition.year }))
}

/* Does this sale's travel window cover the whole trip, with no blackout date
 * inside it? Unknown windows answer null ("check the brand's terms"), never a
 * guessed yes. Blackouts are single ISO dates or [start, end] pairs. */
export function coversTrip(sale, from, to) {
  if (!sale.travelStart || !sale.travelEnd) return null
  if (from < sale.travelStart || to > sale.travelEnd) return false
  return !blackoutHits(sale, from, to).length
}

export function blackoutHits(sale, from, to) {
  return (sale.blackouts || []).filter((b) => {
    const [s, e] = Array.isArray(b) ? b : [b, b]
    return s <= to && e >= from
  })
}

/* A window ending before mid-March misses most US spring breaks (which run
 * from early March into April). Derived, so the card can say it truthfully. */
export function missesSpringBreak(sale) {
  if (!sale.travelEnd) return false
  const y = Number(sale.travelEnd.slice(0, 4))
  const breakStart = `${y}-03-14`
  return sale.travelEnd < breakStart && sale.travelEnd >= `${y}-01-01`
}

/* The latest published book-by date among the sales still open: what "a few
 * sales run on" actually runs to. Null when none of them printed one. */
export function lastOpenDate(sales, edition, today = todayISO()) {
  const ends = currentSales(sales, edition, today)
    .map((s) => s.bookBy)
    .filter(Boolean)
    .sort()
  return ends.length ? ends[ends.length - 1] : null
}

/* The hero's state: before sale week, during it, the tail while any current
 * sale is still bookable, then over (between seasons). A sale with no
 * published end date cannot keep the page in the tail past the watch window:
 * saleStatus has already demoted it. */
export function heroState(edition, sales, today = todayISO()) {
  const { blackFriday, travelTuesday } = edition.dates
  if (today < blackFriday) {
    return { state: 'before', daysToGo: daysBetween(today, blackFriday) }
  }
  if (today <= edition.watchUntil && today >= blackFriday) {
    const lastDay = today <= travelTuesday ? 'week' : 'tail'
    return { state: lastDay, until: lastOpenDate(sales, edition, today) }
  }
  const open = currentSales(sales, edition, today)
  if (open.length) return { state: 'tail', until: lastOpenDate(sales, edition, today) }
  return { state: 'over', year: edition.year }
}

const fmtShort = (d) =>
  new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

/* The hero's words, one set per state, every year and date read from the
 * edition so nothing here is typed per season. Lives here rather than in the
 * page so the test can read Dec 28 and Jan 20 without a browser. */
export function heroCopy(edition, sales, today = todayISO()) {
  /* Between seasons the advice turns with the year: in December the next round is
   * ahead and Christmas is still bookable, in January the round is now, and after
   * that only the list is left to say. */
  const between =
    today.slice(0, 4) === String(edition.year)
      ? 'The next round to watch is early January, when airlines have opened the spring travel sales in past years. Until then, book Christmas and New Year travel now, and use'
      : today.slice(0, 7) === `${Number(edition.year) + 1}-01`
        ? 'In past years airlines have opened spring travel sales in early January, so check the airlines you would fly before you book spring. Use'
        : 'Use'
  const hs = heroState(edition, sales, today)
  const runsTo = hs.until ? `run to ${fmtShort(hs.until)}` : 'are still open'
  return {
    state: hs.state,
    title: {
      before: 'The travel sales are coming.',
      week: 'The travel sales are on.',
      tail: 'The travel sales are winding down.',
      over: `The holiday sales are over for ${edition.year}.`,
    }[hs.state],
    titleEm: {
      before: 'Here’s how to use them.',
      week: 'Here’s how to use them.',
      tail: 'Here’s what’s still open.',
      over: 'Here is how to read next year’s, and what to book now.',
    }[hs.state],
    lede: {
      before:
        'When they run, whether they’ll cover the trip you want, and what to check before you pay.',
      week: 'Whether they cover the trip you want, and what to check before you pay.',
      tail: 'Whether they cover the trip you want, and what to check before you pay.',
      over: `What ran in ${edition.year}, what it covered, and the trips to book before the next round.`,
    }[hs.state],
    now: {
      before: `Nothing worth buying is on sale yet. Use the next ${hs.daysToGo} days to look up what your trip costs today, so you’ll know a real deal when you see one.`,
      week: 'The sales are on. Check the travel dates and blackouts before you look at the percentage.',
      tail: `The big days are over, but a few sales ${runsTo}. The ones still open are at the top of the list below.`,
      over: `The ${edition.year} sales have ended. ${between} the ${edition.year} list below to see what each brand tends to repeat.`,
    }[hs.state],
  }
}

/* Move an ISO date by whole years (Feb 29 falls back to Feb 28). Used to test
 * last year's sale windows against the same trip one year earlier. */
export function shiftYears(iso, n) {
  const [y, m, d] = iso.split('-').map(Number)
  const ny = y + n
  const last = new Date(Date.UTC(ny, m, 0)).getUTCDate()
  return `${ny}-${String(m).padStart(2, '0')}-${String(Math.min(d, last)).padStart(2, '0')}`
}
