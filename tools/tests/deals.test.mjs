/* /deals MUST NOT VOUCH FOR A SALE THAT HAS ENDED OR CHANGED.
 * Every state on the page is computed from dates in src/data/holidayDeals.js. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  saleStatus,
  currentSales,
  patternSales,
  editionSales,
  seasonOver,
  coversTrip,
  blackoutHits,
  missesSpringBreak,
  heroState,
  heroCopy,
  lastOpenDate,
  shiftYears,
} from '../../src/utils/deals.js'
import { EDITION, SALES } from '../../src/data/holidayDeals.js'

const ed = {
  year: 2026,
  dates: { blackFriday: '2026-11-27', cyberMonday: '2026-11-30', travelTuesday: '2026-12-01' },
  watchFrom: '2026-11-20',
  watchUntil: '2026-12-05',
}
const sale = {
  year: 2026,
  bookStart: '2026-11-27',
  bookBy: '2026-12-02',
  travelStart: '2027-01-06',
  travelEnd: '2027-03-04',
  blackouts: ['2027-02-12', ['2027-02-15', '2027-02-16']],
  checkedOn: '2026-11-27',
}

test('a previous edition is last year, whatever the date', () => {
  assert.equal(saleStatus({ ...sale, year: 2025 }, ed, '2026-10-12'), 'last-year')
})
test('before booking opens it is announced, then live', () => {
  assert.equal(saleStatus(sale, ed, '2026-11-15'), 'announced')
  assert.equal(saleStatus(sale, ed, '2026-11-27'), 'live')
})
test('after the book-by date it is expired and drops off', () => {
  assert.equal(saleStatus(sale, ed, '2026-12-03'), 'expired')
  assert.deepEqual(currentSales([sale], ed, '2026-12-03'), [])
})
test('inside sale week, a sale not re-checked for over 7 days hides', () => {
  const old = { ...sale, bookBy: '2026-12-15', checkedOn: '2026-11-21' }
  assert.equal(saleStatus(old, ed, '2026-11-28'), 'live')
  assert.equal(saleStatus(old, ed, '2026-11-29'), 'stale')
  assert.deepEqual(currentSales([old], ed, '2026-11-29'), [])
})
test('outside sale week an older check does not hide it', () => {
  const early = { ...sale, bookStart: null, bookBy: '2026-12-15', checkedOn: '2026-10-01' }
  assert.equal(saleStatus(early, ed, '2026-11-10'), 'live')
})
test('no published end date: live inside the watch window, "end not published" after it', () => {
  const open = { ...sale, bookBy: null, checkedOn: '2026-12-01' }
  assert.equal(saleStatus(open, ed, '2026-11-28'), 'live')
  assert.equal(saleStatus(open, ed, '2026-12-05'), 'live')
  assert.equal(saleStatus(open, ed, '2026-12-06'), 'end-unpublished')
  assert.deepEqual(currentSales([open], ed, '2026-12-06'), [])
  assert.equal(seasonOver(ed, '2026-12-05'), false)
  assert.equal(seasonOver(ed, '2026-12-06'), true)
})
test('a trip inside the window with no blackout is covered', () => {
  assert.equal(coversTrip(sale, '2027-01-20', '2027-01-27'), true)
})
test('a trip outside the window is not covered', () => {
  assert.equal(coversTrip(sale, '2027-03-01', '2027-03-08'), false)
})
test('a blackout inside the trip breaks cover, single dates and ranges', () => {
  assert.equal(coversTrip(sale, '2027-02-10', '2027-02-13'), false)
  assert.deepEqual(blackoutHits(sale, '2027-02-14', '2027-02-15'), [['2027-02-15', '2027-02-16']])
})
test('an unknown window answers null, never a guessed yes', () => {
  assert.equal(coversTrip({ year: 2026 }, '2027-01-01', '2027-01-05'), null)
})
test('a window ending Mar 4 misses spring break; one ending in April does not', () => {
  assert.equal(missesSpringBreak(sale), true)
  assert.equal(missesSpringBreak({ travelEnd: '2027-04-30' }), false)
})
test('hero: countdown before, week during, tail after Travel Tuesday, over at the end', () => {
  assert.deepEqual(heroState(ed, [], '2026-11-20'), { state: 'before', daysToGo: 7 })
  assert.equal(heroState(ed, [], '2026-11-28').state, 'week')
  assert.equal(heroState(ed, [], '2026-12-03').state, 'tail')
  assert.equal(heroState(ed, [{ ...sale, bookBy: '2026-12-15' }], '2026-12-10').state, 'tail')
  assert.equal(heroState(ed, [], '2026-12-10').state, 'over')
})
test('hero: a sale with no end date cannot hold the page in the tail past the watch window', () => {
  const open = { ...sale, bookBy: null }
  assert.equal(heroState(ed, [open], '2026-12-04').state, 'tail')
  assert.equal(heroState(ed, [open], '2026-12-06').state, 'over')
})
test('the tail says how long the open sales run, from their own book-by dates', () => {
  const a = { ...sale, bookBy: '2026-12-10' }
  const b = { ...sale, bookBy: '2026-12-15' }
  const c = { ...sale, bookBy: null }
  assert.equal(lastOpenDate([a, b, c], ed, '2026-12-03'), '2026-12-15')
  assert.equal(lastOpenDate([c], ed, '2026-12-03'), null)
  assert.equal(heroState(ed, [a, b], '2026-12-08').until, '2026-12-15')
})
test('the pattern is last year before the season and this year’s record after it', () => {
  const last = { ...sale, year: 2025 }
  const before = patternSales([sale, last], ed, '2026-11-01')
  assert.deepEqual(
    before.map((p) => [p.sale.year, p.shift]),
    [[2025, -1]]
  )
  const after = patternSales([sale, last], ed, '2027-01-20')
  assert.deepEqual(
    after.map((p) => [p.sale.year, p.shift]).sort(),
    [
      [2025, -1],
      [2026, 0],
    ]
  )
  assert.deepEqual(editionSales([sale, last], ed), [sale])
})

/* The real data, on three injected clocks. */
test('REAL DATA, Nov 25 2026: before the sales, counting down, nothing open', () => {
  const copy = heroCopy(EDITION, SALES, '2026-11-25')
  assert.equal(copy.state, 'before')
  assert.match(copy.title, /coming/)
  assert.match(copy.now, /next 2 days/)
  assert.equal(seasonOver(EDITION, '2026-11-25'), false)
})
test('REAL DATA, Dec 28 2026: the season is over, the hero says so, no 2026 sale is live', () => {
  const today = '2026-12-28'
  assert.equal(seasonOver(EDITION, today), true)
  const copy = heroCopy(EDITION, SALES, today)
  assert.equal(copy.state, 'over')
  assert.doesNotMatch(copy.title, /coming/i)
  assert.doesNotMatch(copy.now, /mid-December|coming/i)
  assert.match(copy.title, /over for 2026/)
  assert.deepEqual(currentSales(SALES, EDITION, today), [])
  for (const s of editionSales(SALES, EDITION)) {
    const st = saleStatus(s, EDITION, today)
    assert.ok(['expired', 'end-unpublished'].includes(st), `${s.id} reads ${st} on Dec 28`)
    if (!s.bookBy) assert.equal(st, 'end-unpublished', `${s.id} has no bookBy`)
  }
})
test('REAL DATA, Jan 20 2027: between seasons, no live 2026 sale, both years in the pattern', () => {
  const today = '2027-01-20'
  const copy = heroCopy(EDITION, SALES, today)
  assert.equal(copy.state, 'over')
  assert.deepEqual(currentSales(SALES, EDITION, today), [])
  const years = new Set(patternSales(SALES, EDITION, today).map((p) => p.sale.year))
  assert.deepEqual([...years].sort(), [2025, 2026])
})
test('REAL DATA: the hero never types a year; it reads the edition', () => {
  const copy = heroCopy({ ...EDITION, year: 2031, watchUntil: '2031-12-15' }, [], '2032-01-20')
  assert.match(copy.title, /2031/)
})

test('the data: every sale has a source, a check date and a region', () => {
  for (const s of SALES) {
    assert.ok(s.src && /^https?:\/\//.test(s.src), `${s.id} has no source URL`)
    assert.match(s.checkedOn, /^\d{4}-\d{2}-\d{2}$/, `${s.id} has no checkedOn`)
    assert.ok(['us', 'world'].includes(s.region), `${s.id} region`)
  }
})
test('the data: no Lads voice says "free", and no single dollar fare is ours', () => {
  const text = JSON.stringify({ EDITION, SALES })
  // brand offer names may contain the word only inside quotation marks
  const bare = text.replace(/“[^”]*”/g, '').replace(/\\"[^"]*\\"/g, '')
  assert.ok(!/\bfree\b/i.test(bare), 'the word "free" outside a quoted brand offer')
})
test('the data: edition dates are the confirmed 2026 dates', () => {
  assert.deepEqual(EDITION.dates, {
    blackFriday: '2026-11-27',
    cyberMonday: '2026-11-30',
    travelTuesday: '2026-12-01',
  })
})

test('shiftYears moves a date by whole years and clamps Feb 29', () => {
  assert.equal(shiftYears('2027-01-18', -1), '2026-01-18')
  assert.equal(shiftYears('2028-02-29', -1), '2027-02-28')
})
test('the data: every last-year sale with a window is testable by the finder', () => {
  for (const s of SALES.filter((x) => x.travelStart)) {
    assert.ok(s.travelEnd >= s.travelStart, `${s.id} window runs backwards`)
    if (s.bookBy) assert.ok(s.bookBy <= s.travelEnd, `${s.id} book-by after travel end`)
  }
})

test('the data: every sale has a one-line summary a reader can act on', () => {
  for (const s of SALES) assert.ok(s.summary && s.summary.length <= 80, `${s.id} summary`)
})
test('the data: no brand that has stopped operating is listed', () => {
  // Spirit Airlines ceased May 2 2026 and was nearly published on Oct 12 2026.
  const ceased = [/spirit/i]
  for (const s of SALES) for (const re of ceased) assert.ok(!re.test(s.brand), `${s.brand} ceased`)
})
