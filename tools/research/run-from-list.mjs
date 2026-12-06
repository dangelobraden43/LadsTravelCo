/* tools/research/run-from-list.mjs — writes a /research RUN.json whose scope.places come from the
 * Aug 29 Maps lists BY PROVENANCE (Google's stored coordinate per saved place, never a name lookup).
 *
 *   node tools/research/run-from-list.mjs <slug> "<Display name>" "<List name>[,<List name>]" <runId> [extra scope JSON file]
 *
 * ASCII names in the staging file are flagged: the provenance agent must record each place's
 * official spelling (accents) from its own site or Wikidata, and the data file is built from that.
 */
/* eslint-env node */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const [slug, displayName, listNames, runId, extraFile] = process.argv.slice(2)
if (!slug || !displayName || !listNames || !runId) throw new Error('usage: slug "Display" "List[,List]" runId [extra.json]')
const wanted = new Set(listNames.split(',').map((s) => s.trim()))
const lines = fs.readFileSync(path.join(ROOT, 'internal/brady/maps-lists-2026-08-29.txt'), 'utf8').split(/\r?\n/)
const places = []
let current = null
for (const line of lines) {
  if (line.startsWith('##LIST|')) {
    current = line.split('|')[1]
    continue
  }
  if (!current || !wanted.has(current) || !line.trim() || line.startsWith('#')) continue
  const [name, lat, lng, featureId, kgMid, category, rating, reviews, price, address, note] = line.split('|')
  places.push({
    name,
    list: current,
    lat: Number(lat),
    lng: Number(lng),
    coordSource: `Google Maps saved place by provenance (feature id ${featureId}${kgMid ? `, kg ${kgMid}` : ''}), read 2026-08-29`,
    googleCategory: category || null,
    googleRating: rating ? Number(rating) : null,
    googleReviews: reviews ? Number(reviews) : null,
    googlePrice: price && price !== ';' ? price : null,
    address: address || null,
    bradyNote: note || null,
    nameIsAscii: true,
  })
}
const extra = extraFile ? JSON.parse(fs.readFileSync(path.resolve(ROOT, extraFile), 'utf8')) : {}
const runDir = `internal/research/${slug}/${runId}/`
const run = {
  destination: slug,
  displayName,
  mode: 'researched',
  runId,
  runDir,
  today: new Date().toLocaleDateString('en-CA'),
  roster: extra.roster || [
    'lads-provenance',
    'lads-timing-events',
    'lads-destination-scout',
    'lads-stay-neighborhoods',
    'lads-flights',
    'lads-getting-around',
    'lads-costs-budget',
    'lads-entry-essentials',
    'lads-bookings-tickets',
    'lads-verifier',
    'lads-trip-architect',
  ],
  callBudgets: { default: 12, 'lads-verifier': Math.max(30, 9 * 9), 'lads-trip-architect': 0 },
  inputs: [
    { path: 'internal/brady/maps-lists-2026-08-29.txt', what: `Brady's saved Maps lists (${listNames}): the places in scope, with Google's own coordinate, category, rating and review count. Names are ASCII-flattened; record the official spelling.` },
    { path: 'internal/brady/ROUTING-TABLE-2026-08-29.md', what: 'The routing table and its honesty flags for these lists.' },
    ...(extra.inputs || []),
  ],
  scope: {
    modeReason: 'A saved list is a superset of a trip. Every place is researched tier until Brady rules per spot; nothing here is walked.',
    places,
    ...(extra.scope || {}),
  },
}
fs.mkdirSync(path.join(ROOT, runDir), { recursive: true })
fs.writeFileSync(path.join(ROOT, runDir, 'RUN.json'), JSON.stringify(run, null, 2))
console.log(`${runDir}RUN.json: ${places.length} places from ${listNames}`)
