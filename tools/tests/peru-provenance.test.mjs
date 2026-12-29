/* /peru MUST NOT PUBLISH ITS OWN PAPERWORK.
 *
 * The day anchors in src/data/peru.js carry engineering provenance: `coordSource`
 * ("EXIF GPS"), `coordPrecision` ("2dp, day-cluster (~)"), `manifestLabel` (the
 * media manifest's own heading), `labelSource`, and a `note` that holds working
 * notes such as "FLAG 2 ... Needs Brady. Do not render trek-day-1 copy against
 * this point" and "Globe.jsx already carries a Cusco comingSoon pin ... Peru is
 * still not a framework". The *_SOURCE records carry the list owner, the read
 * date and a note about how the visited split was ruled.
 *
 * All of that is how WE know a pin is right. None of it is reader copy. The
 * Dec 28 2026 live QA found every bit of it printed on the Trek day rail and
 * under the map, so this test pins the fix: the data keeps every field, the
 * components never render them. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const COMPONENTS = ['src/PeruPage.jsx', 'src/PeruMap.jsx']

/* Comments are allowed to name the forbidden keys (that is where the reasons
 * live), so they are removed before the source is checked. Block comments and
 * JSX comments share the same delimiters; a line comment only counts when it
 * starts the line, so a URL inside a string is not eaten. */
function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
}

const FORBIDDEN = [
  [/\b(?:anchor|a|d|p|panel|place)\.note\b/, 'a day anchor or panel `note` (engineering working notes)'],
  [/\bcoordSource\b/, '`coordSource` ("EXIF GPS")'],
  [/\bcoordPrecision\b/, '`coordPrecision` ("2dp, day-cluster")'],
  [/\bmanifestLabel\b/, '`manifestLabel` (the manifest’s own heading)'],
  [/\blabelSource\b/, '`labelSource` (ingest provenance)'],
  [/_SOURCE\.(?:note|owner|capturedAt|manifest|media|medium|url)\b/, 'a *_SOURCE provenance field'],
  [/MANIFEST HEADING/, 'the "MANIFEST HEADING" label'],
  [/Coordinate from/, 'the "Coordinate from ..." provenance line'],
  [/\bprovenance:/, 'a `provenance` panel field'],
]

for (const file of COMPONENTS) {
  test(`${file} renders no engineering provenance`, () => {
    const code = stripComments(fs.readFileSync(file, 'utf8'))
    const hits = []
    for (const [re, what] of FORBIDDEN) {
      const m = re.exec(code)
      if (m) {
        const line = code.slice(0, m.index).split('\n').length
        hits.push(`${file}:${line} renders ${what}: "${m[0]}"`)
      }
    }
    assert.deepEqual(hits, [])
  })
}

test('the Trek day rail still renders the day number, the name and the date', () => {
  const code = stripComments(fs.readFileSync('src/PeruPage.jsx', 'utf8'))
  assert.match(code, /Day \{anchor\.day\}/, 'the day number')
  assert.match(code, /\{anchorName\(anchor\)\}/, 'the display name (never the raw ingest label)')
  assert.match(code, /\{anchor\.date\}/, 'the date')
})

test('the map day panel uses the display name, not the ingest label', () => {
  const code = stripComments(fs.readFileSync('src/PeruMap.jsx', 'utf8'))
  assert.match(code, /title: anchorName\(a\)/)
  assert.doesNotMatch(code, /title: a\.name\b/)
})

/* The built bundle. Component literals vanish from dist/ when they are removed
 * from the source, so the labels and class names that only the provenance
 * rendering used are the fingerprint. (The DATA strings — "EXIF GPS", "Needs
 * Brady", "comingSoon pin" — are still in the bundle on purpose: peru.js ships
 * as data, and the rule is that the components never print them. Whether the
 * rendered page text is clean is checked in a real browser, not here.) */
test('the built bundle carries none of the provenance rendering', (t) => {
  const assets = path.join('dist', 'assets')
  if (!fs.existsSync(assets)) {
    t.skip('dist/ is not built; run `npm run build` first')
    return
  }
  const fingerprints = ['MANIFEST HEADING', 'Coordinate from ', 'peru-day-coord-src', 'peru-panel-prov"']
  const hits = []
  for (const f of fs.readdirSync(assets)) {
    if (!f.endsWith('.js')) continue
    const text = fs.readFileSync(path.join(assets, f), 'utf8')
    for (const s of fingerprints) if (text.includes(s)) hits.push(`${f}: "${s}"`)
  }
  assert.deepEqual(hits, [])
})
