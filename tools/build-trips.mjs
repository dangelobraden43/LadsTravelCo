/* /trips data builder.
 *
 * Turns the verified research runs behind each upcoming trip into src/data/trips.js, the only
 * thing the trip pages render from. Dates, names and places come from src/data/bucketList.js
 * (the verified 2027 calendar) by eventId, so a trip page can never disagree with /2027.
 *
 *   - a trip is built only when EVERY run behind it has a verifier file; otherwise it is left
 *     out and reported, so an unverified page cannot ship by accident
 *   - refuted findings are dropped; weakened findings use the verifier's proposedClaim
 *   - unverifiable findings never enter a section: they are listed as "not yet confirmed"
 *   - a claim with a point price and no official fixed-price source is dropped; a claim that
 *     trips the research contract's banned list is dropped
 *   - sentences about the research process are stripped (tools/research/reader-copy.mjs)
 *   - rewards-points findings are left out: that research is for Club members (Sept 29 ruling)
 *   - each section is capped, requirements and windows first, traps last, so the page leads
 *     with what a reader should do rather than everything the agents found
 *
 * Usage: node tools/build-trips.mjs
 * The trip list is TRIPS below: slug, eventId, photo key, and the research destinations whose
 * newest run is read. Nothing else about a trip is typed here.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { clean } from './research/reader-copy.mjs'
import { hasPointPrice, scanBanned } from './research/validate.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'src/data/trips.js')

/* The slate (Brady, Dec 14 2026: the best five to eight by timing and location). The photo is a
 * key into src/images-paths.js; it is the only presentation choice made here. */
const TRIPS = [
  {
    slug: 'st-patricks-dublin',
    eventId: 'st-patrick-s-festival-2027',
    photo: 'templeBarDublin',
    research: ['st-patricks-dublin-2027'],
  },
  {
    slug: 'vivid-sydney',
    eventId: 'vivid-sydney-2027',
    photo: 'vividDroneHeart',
    research: ['vivid-sydney-2027'],
  },
  {
    slug: 'galway-races',
    eventId: 'galway-races-summer-festival-2027',
    photo: 'galwayGuinness',
    research: ['galway-races-2027'],
  },
  {
    slug: 'spain-eclipse',
    eventId: 'total-solar-eclipse-over-southern-spain-2027',
    photo: 'montserratSpain',
    research: ['eclipse-2027-spain'],
  },
  {
    slug: 'ryder-cup',
    eventId: 'ryder-cup-2027',
    photo: 'cliffs',
    research: ['ryder-cup-2027', 'ryder-cup-2027-transit'],
  },
  {
    slug: 'oktoberfest',
    eventId: 'oktoberfest-2027',
    photo: 'munichMarienplatz',
    research: ['oktoberfest-2027'],
  },
  {
    slug: 'rugby-world-cup',
    eventId: 'men-s-rugby-world-cup-2027',
    photo: 'opera',
    research: ['rugby-world-cup-2027'],
  },
]

/* Research lanes become page sections. Order is the order on the page. */
const SECTIONS = [
  { key: 'when', title: 'When to be there', agents: ['lads-timing-events'], cap: 7 },
  { key: 'book', title: 'What to book, and when', agents: ['lads-bookings-tickets'], cap: 7 },
  { key: 'stay', title: 'Where to stay', agents: ['lads-stay-neighborhoods'], cap: 7 },
  { key: 'fly', title: 'Getting there', agents: ['lads-flights'], cap: 6 },
  { key: 'move', title: 'Getting around', agents: ['lads-getting-around'], cap: 7 },
  { key: 'cost', title: 'What it costs', agents: ['lads-costs-budget'], cap: 7 },
  { key: 'know', title: 'Before you go', agents: ['lads-entry-essentials'], cap: 6 },
  { key: 'ground', title: 'On the ground', agents: ['lads-destination-scout'], cap: 6 },
]
const TRAP_CAP = 3
const KIND_RANK = {
  requirement: 0,
  window: 1,
  route: 2,
  range: 3,
  product: 4,
  fact: 5,
  place: 6,
  promo: 7,
  trap: 8,
}
const OFFICIAL_RANK = { official: 0, government: 1, press: 2, aggregator: 3, google: 4, forum: 5 }

const { BUCKET_EVENTS } = await import(
  pathToFileURL(path.join(ROOT, 'src/data/bucketList.js')).href
)
const byId = new Map(BUCKET_EVENTS.map((e) => [e.id, e]))
const localToday = () => new Date().toLocaleDateString('en-CA')

function newestRun(destination) {
  const dir = path.join(ROOT, 'internal/research', destination)
  if (!fs.existsSync(dir)) return null
  const runs = fs
    .readdirSync(dir)
    .filter(
      (d) =>
        /^\d{4}-\d{2}-\d{2}T\d{2}-\d{2}$/.test(d) && fs.existsSync(path.join(dir, d, 'RUN.json'))
    )
    .sort()
  return runs.length ? path.join(dir, runs[runs.length - 1]) : null
}

function loadRun(runDir) {
  /* An agent still writing its file leaves it unparseable for a moment: skip that file with a
   * warning rather than kill the build; the next run picks it up. RUN.json must parse. */
  const load = (f, required = false) => {
    try {
      return JSON.parse(fs.readFileSync(path.join(runDir, f), 'utf8'))
    } catch (e) {
      if (required) throw e
      console.warn(`  skip ${path.basename(runDir)}/${f}: ${e.message.slice(0, 60)}`)
      return {}
    }
  }
  const files = fs.readdirSync(runDir)
  const run = load('RUN.json', true)
  const verdicts = new Map()
  let verifiedOn = null
  for (const vf of files.filter((f) => /^lads-verifier(\.[a-z0-9-]+)?\.json$/.test(f)).sort()) {
    const doc = load(vf)
    verifiedOn = doc.generatedOn > (verifiedOn || '') ? doc.generatedOn : verifiedOn
    for (const v of doc.verdicts || []) verdicts.set(v.findingId, v)
  }
  const findings = []
  for (const f of files.filter(
    (f) => f.startsWith('lads-') && f.endsWith('.json') && !f.startsWith('lads-verifier')
  )) {
    const doc = load(f)
    for (const x of doc.findings || []) findings.push({ ...x, agent: doc.agent })
  }
  return { run, findings, verdicts, verified: verdicts.size > 0, verifiedOn }
}

const statusOf = (v) => {
  if (!v) return 'unverifiable'
  if (v.verdict === 'confirmed') return 'confirmed'
  if (v.verdict === 'weakened') return 'corrected'
  if (v.verdict === 'refuted') return 'refuted'
  return 'unverifiable'
}
const sourcesOf = (x) =>
  [...(x.sources || [])]
    .sort((a, b) => (OFFICIAL_RANK[a.kind] ?? 9) - (OFFICIAL_RANK[b.kind] ?? 9))
    .slice(0, 2)
    .map((s) => ({ title: s.title, url: s.url }))

const report = []
const trips = []
const today = localToday()

for (const t of TRIPS) {
  const event = byId.get(t.eventId)
  if (!event) throw new Error(`${t.slug}: no bucketList event ${t.eventId}`)
  const runs = t.research.map((d) => ({ destination: d, dir: newestRun(d) }))
  const missing = runs.filter((r) => !r.dir)
  if (missing.length) {
    report.push(`SKIP ${t.slug}: no run for ${missing.map((r) => r.destination).join(', ')}`)
    continue
  }
  const loaded = runs.map((r) => ({ ...r, ...loadRun(r.dir) }))
  const unverified = loaded.filter((r) => !r.verified)
  if (unverified.length) {
    report.push(
      `SKIP ${t.slug}: no verifier yet for ${unverified.map((r) => r.destination).join(', ')}`
    )
    continue
  }

  const sections = SECTIONS.map((s) => ({ key: s.key, title: s.title, items: [], traps: [] }))
  const unconfirmed = []
  const stats = { findings: 0, shown: 0, corrected: 0, unconfirmed: 0, dropped: 0 }
  let checkedOn = ''

  for (const r of loaded) {
    checkedOn = [checkedOn, r.verifiedOn || '', r.run.today || ''].sort().pop()
    for (const x of r.findings) {
      if (
        x.agent === 'lads-rewards-points' ||
        x.agent === 'lads-provenance' ||
        x.agent === 'lads-deals-savings'
      )
        continue
      const section = sections.find((s) =>
        SECTIONS.find((d) => d.key === s.key).agents.includes(x.agent)
      )
      if (!section) continue
      stats.findings++
      const v = r.verdicts.get(x.id)
      const status = statusOf(v)
      if (status === 'refuted') {
        stats.dropped++
        continue
      }
      if (x.datedUntil && x.datedUntil < today) {
        stats.dropped++
        continue
      }
      const raw = status === 'corrected' && v.proposedClaim ? v.proposedClaim : x.claim
      const claim = clean(raw)
      if (!claim) continue
      if (hasPointPrice(claim) && !x.fixedPrice) {
        report.push(`  drop ${t.slug} ${x.id}: point price`)
        stats.dropped++
        continue
      }
      const banned = scanBanned(claim)
      if (banned.length) {
        report.push(`  drop ${t.slug} ${x.id}: ${banned[0]}`)
        stats.dropped++
        continue
      }
      if (status === 'unverifiable') {
        stats.unconfirmed++
        unconfirmed.push({
          id: `${r.destination}:${x.id}`,
          section: section.key,
          claim,
          fixed: x.fixedPrice === true || undefined,
        })
        continue
      }
      const actionable =
        ['requirement', 'window', 'promo'].includes(x.kind) &&
        x.datedUntil &&
        x.datedUntil < event.start
      const item = {
        id: `${r.destination}:${x.id}`,
        kind: x.kind,
        claim,
        where: x.appliesTo || null,
        by: actionable ? x.datedUntil : null,
        until: x.datedUntil || null,
        corrected: status === 'corrected',
        /* an official fee shown exactly, with its government or official source (Oct 12 ruling) */
        fixed: x.fixedPrice === true || undefined,
        sources: sourcesOf(x),
      }
      if (status === 'corrected') stats.corrected++
      ;(x.kind === 'trap' ? section.traps : section.items).push(item)
    }
  }

  for (const s of sections) {
    const cap = SECTIONS.find((d) => d.key === s.key).cap
    s.items = s.items
      .map((it, i) => ({ it, i }))
      .sort(
        (a, b) =>
          (KIND_RANK[a.it.kind] ?? 9) - (KIND_RANK[b.it.kind] ?? 9) ||
          (a.it.where ? 1 : 0) - (b.it.where ? 1 : 0) ||
          a.i - b.i
      )
      .map(({ it }) => it)
      .slice(0, cap)
    s.traps = s.traps.slice(0, TRAP_CAP)
    stats.shown += s.items.length + s.traps.length
  }

  trips.push({
    slug: t.slug,
    eventId: t.eventId,
    photo: t.photo,
    research: {
      runs: loaded.map((r) => ({
        destination: r.destination,
        runId: r.run.runId,
        today: r.run.today,
        verifiedOn: r.verifiedOn,
      })),
      checkedOn,
    },
    stats,
    sections: sections.filter((s) => s.items.length || s.traps.length),
    unconfirmed: unconfirmed.slice(0, 12),
  })
  report.push(
    `built ${t.slug}: ${stats.shown} shown of ${stats.findings} (${stats.corrected} corrected, ${stats.unconfirmed} not confirmed, ${stats.dropped} dropped)`
  )
}

trips.sort((a, b) => byId.get(a.eventId).start.localeCompare(byId.get(b.eventId).start))

const header = `/* GENERATED by tools/build-trips.mjs on ${today}. Do not edit by hand.
 * Each trip's name, dates and place live in bucketList.js (by eventId); what is here is the
 * verified research behind it: refuted findings dropped, weakened ones in the verifier's words,
 * unconfirmed ones listed apart. No point prices, no Lads voice, no rewards research. */

`
const body =
  `export const TRIPS_META = ${JSON.stringify({ builtOn: today, slate: TRIPS.map((t) => t.slug) }, null, 2)}\n\n` +
  `export const TRIPS = ${JSON.stringify(trips, null, 2)}\n`
fs.writeFileSync(OUT, header + body)
console.log(report.join('\n'))
console.log(`wrote ${path.relative(ROOT, OUT)}: ${trips.length} of ${TRIPS.length} trips`)
