/* /trips: the generated slate. These fail if a trip names an event the calendar does not have,
 * carries a point price or a banned phrase, keeps an expired line, or ships without verification. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const { TRIPS, TRIPS_META } = await import('../../src/data/trips.js')
const { BUCKET_EVENTS } = await import('../../src/data/bucketList.js')
const { hasPointPrice, scanBanned } = await import('../research/validate.mjs')

const byId = new Map(BUCKET_EVENTS.map((e) => [e.id, e]))
const every = (t) => [...t.sections.flatMap((s) => [...s.items, ...s.traps]), ...t.unconfirmed]

test('every trip is a dated calendar event with a unique kebab-case slug', () => {
  const slugs = new Set()
  for (const t of TRIPS) {
    assert.match(t.slug, /^[a-z0-9-]+$/, t.slug)
    assert.ok(!slugs.has(t.slug), `duplicate ${t.slug}`)
    slugs.add(t.slug)
    const e = byId.get(t.eventId)
    assert.ok(e, `${t.slug}: ${t.eventId} is not in bucketList.js`)
    assert.ok(e.start && e.end, `${t.slug}: event has no dates`)
    assert.ok(TRIPS_META.slate.includes(t.slug), `${t.slug} is not on the slate`)
  }
})

test('every trip rests on verified research and has something to say', () => {
  for (const t of TRIPS) {
    assert.ok(t.research.runs.length > 0, t.slug)
    for (const r of t.research.runs)
      assert.ok(r.verifiedOn, `${t.slug}: ${r.destination} unverified`)
    assert.ok(t.sections.length >= 3, `${t.slug}: only ${t.sections.length} sections`)
    for (const s of t.sections)
      assert.ok(s.items.length + s.traps.length > 0, `${t.slug}/${s.key} empty`)
  }
})

test('no line carries a point price, a banned phrase, or has already expired', () => {
  for (const t of TRIPS) {
    for (const it of every(t)) {
      assert.ok(it.fixed || !hasPointPrice(it.claim), `${t.slug} ${it.id}: point price\n${it.claim}`)
      assert.deepEqual(scanBanned(it.claim), [], `${t.slug} ${it.id}: banned`)
      if (it.until)
        assert.ok(it.until >= TRIPS_META.builtOn, `${t.slug} ${it.id}: expired at build`)
      assert.ok(
        !/\b(the verifier|this run|WebFetch|on fetch)\b/i.test(it.claim),
        `${t.slug} ${it.id}: process sentence`
      )
    }
  }
})

test('every line has at most two sources and every shown line has at least one', () => {
  for (const t of TRIPS)
    for (const s of t.sections)
      for (const it of [...s.items, ...s.traps]) {
        assert.ok(it.sources.length >= 1 && it.sources.length <= 2, `${t.slug} ${it.id}`)
        for (const src of it.sources) assert.match(src.url, /^https?:\/\//, `${t.slug} ${it.id}`)
      }
})

test('the sitemap reads the trip slugs from the data, and the slate route exists', () => {
  const vite = fs.readFileSync('vite.config.js', 'utf8')
  assert.ok(
    /src\/data\/trips\.js/.test(vite),
    'vite.config.js does not read trips.js for the sitemap'
  )
  const main = fs.readFileSync('src/main.jsx', 'utf8')
  assert.ok(/path="\/trips\/:slug"/.test(main), 'no /trips/:slug route')
  const vercel = JSON.parse(fs.readFileSync('vercel.json', 'utf8'))
  assert.ok(
    vercel.rewrites.some((r) => r.source === '/trips/:slug'),
    'no /trips/:slug rewrite'
  )
})
