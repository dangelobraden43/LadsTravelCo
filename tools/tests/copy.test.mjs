/* COPY THAT MUST NOT COME BACK.
 *
 * Each phrase below was removed on a founder's ruling and had, in every case,
 * been removed before and crept back through a file nobody re-read. The test
 * walks the component source and the HTML shell; data files are covered by
 * their own build tools. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const BANNED = [
  ['AI guesses', 'the AI-led positioning line, retired Dec 14 2026 (Brady)'],
  ['AI-powered', 'the AI-led positioning line, retired Dec 14 2026 (Brady)'],
  ['travel intelligence', 'the AI-led positioning line, retired Dec 14 2026 (Brady)'],
  ['founding group', 'the Club has no cap and no founding tier (Brady, Dec 14 2026)'],
  ['founding-member', 'the Club has no cap and no founding tier (Brady, Dec 14 2026)'],
  ['founding member', 'the Club has no cap and no founding tier (Brady, Dec 14 2026)'],
  ['group is capped', 'the Club has no cap (Brady, Dec 14 2026)'],
  ['cohort is capped', 'the Club has no cap (Brady, Dec 14 2026)'],
  ['this autumn', 'a season that passed while the copy stayed'],
  ['Poland framework', 'Poland retired Dec 14 2026'],
  ['checked in person', 'the walked / in-person register, stripped Dec 25 2026 (Brady)'],
  ['zero interest', 'the walked / in-person register, stripped Dec 25 2026 (Brady)'],
  ['validated places', 'the walked / in-person register, stripped Dec 25 2026 (Brady)'],
  ['founder walked', 'the walked / in-person register, stripped Dec 25 2026 (Brady)'],
  ['founders walked', 'the walked / in-person register, stripped Dec 25 2026 (Brady)'],
  ['Walked frameworks', 'the walked / in-person register, stripped Dec 25 2026 (Brady)'],
  ['WE DID THIS</span>', 'the walked / in-person register, stripped Dec 25 2026 (Brady)'],
  ['PERSONALLY VALIDATED', 'the walked / in-person register, stripped Dec 25 2026 (Brady)'],
  ['>WALKED', 'the walked / in-person register, stripped Dec 25 2026 (Brady)'],
  ['Two guys', 'the team-page quip register, stripped Dec 25 2026 (Brady)'],
  ['home turf', 'stripped Dec 25 2026 (Brady)'],
]

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name === 'data') continue
      yield* walk(p)
    } else if (/\.(jsx|js|css)$/.test(e.name) && !/^images/.test(e.name)) yield p
  }
}
const files = [...walk('src'), 'index.html']

test('no banned phrase appears in a component or the HTML shell', () => {
  const hits = []
  for (const f of files) {
    const text = fs.readFileSync(f, 'utf8')
    for (const [phrase, why] of BANNED) {
      const i = text.indexOf(phrase)
      if (i > -1) {
        const line = text.slice(0, i).split('\n').length
        hits.push(`${f}:${line} "${phrase}" (${why})`)
      }
    }
  }
  assert.deepEqual(hits, [])
})
