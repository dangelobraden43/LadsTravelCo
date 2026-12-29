/* COPY THAT MUST NOT COME BACK.
 *
 * Each phrase below was removed on a founder's ruling and had, in every case,
 * been removed before and crept back through a file nobody re-read. The test
 * walks the component source and the HTML shell for the exact phrases, and
 * (since Dec 28 2026) every string literal in src/data/*.js, case-insensitively,
 * for the walked / validated register Brady retired on Dec 25: the framework
 * data files hold most of the rendered prose, and the Dec 28 QA found
 * "Validated Places", "They walked through ...", "(100% validated)" and "Not
 * yet personally validated" all still live on framework pages because this
 * test skipped src/data. Data KEYS (`validated: true`, `validatedBy`) are not
 * string literals and are never flagged: they are data, not copy. */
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

/* The register, matched case-insensitively against RENDERED TEXT: string
 * literals in the data files, and comment-stripped component source. The
 * replacement register is "from our own trips" / "visited" / "researched". */
const REGISTER = [
  'validated places',
  'personally validated',
  'we did this',
  'we were there',
  '100% validated',
  'walked through',
  'checked in person',
]
const REGISTER_WHY = 'the walked / validated register, stripped Dec 25 2026 (Brady)'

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
const dataFiles = fs
  .readdirSync('src/data')
  .filter((f) => f.endsWith('.js'))
  .map((f) => path.join('src/data', f))

/* Comments may name a banned phrase (that is where the ruling is recorded), so
 * they are removed before component source is checked. A line comment counts
 * only when it starts the line, so a URL inside a string is not eaten. */
function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
}

/* Every string literal in a JS source file, with the line it starts on. A
 * small scanner rather than a regex: a comment holding an apostrophe
 * ("Brady's") would otherwise open a phantom string and swallow the comment
 * text, which is exactly where the retired phrases are still written down.
 * Comments are skipped; single, double and template literals are collected
 * (a template is taken whole, `${}` included). Regex literals are not
 * recognised; the data files carry none that hold a quote. */
export function stringLiterals(src) {
  const out = []
  let i = 0
  let line = 1
  const n = src.length
  while (i < n) {
    const c = src[i]
    const d = src[i + 1]
    if (c === '\n') {
      line++
      i++
    } else if (c === '/' && d === '/') {
      while (i < n && src[i] !== '\n') i++
    } else if (c === '/' && d === '*') {
      i += 2
      while (i < n && !(src[i] === '*' && src[i + 1] === '/')) {
        if (src[i] === '\n') line++
        i++
      }
      i += 2
    } else if (c === "'" || c === '"' || c === '`') {
      const q = c
      const start = line
      let j = i + 1
      let text = ''
      while (j < n && src[j] !== q) {
        if (src[j] === '\\') {
          const e = src[j + 1]
          text += e === 'n' ? '\n' : e
          j += 2
          continue
        }
        if (src[j] === '\n') line++
        text += src[j]
        j++
      }
      out.push({ text, line: start })
      i = j + 1
    } else {
      i++
    }
  }
  return out
}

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

test('the walked / validated register appears in no component text, any case', () => {
  const hits = []
  for (const f of files) {
    if (!/\.(jsx|js)$/.test(f)) continue
    const text = stripComments(fs.readFileSync(f, 'utf8'))
    const lower = text.toLowerCase()
    for (const phrase of REGISTER) {
      const i = lower.indexOf(phrase)
      if (i > -1) {
        const line = text.slice(0, i).split('\n').length
        hits.push(`${f}:${line} "${text.slice(i, i + phrase.length)}" (${REGISTER_WHY})`)
      }
    }
  }
  assert.deepEqual(hits, [])
})

test('the walked / validated register appears in no src/data string literal, any case', () => {
  const hits = []
  for (const f of dataFiles) {
    for (const { text, line } of stringLiterals(fs.readFileSync(f, 'utf8'))) {
      const lower = text.toLowerCase()
      for (const phrase of REGISTER) {
        const i = lower.indexOf(phrase)
        if (i > -1) hits.push(`${f}:${line} "${text.slice(i, i + phrase.length)}" (${REGISTER_WHY})`)
      }
    }
  }
  assert.deepEqual(hits, [])
})

test('the literal scanner skips comments and reads escapes', () => {
  const src = [
    "// a 'comment' with We Were There",
    '/* validated places, in a block',
    '   that spans lines */',
    "const a = 'it\\'s fine'",
    'const b = "say \\"hi\\""',
    'const c = `tpl ${x} line',
    'two`',
    '',
  ].join('\n')
  const lits = stringLiterals(src)
  assert.deepEqual(
    lits.map((l) => l.text),
    ["it's fine", 'say "hi"', 'tpl ${x} line\ntwo'],
  )
  assert.deepEqual(
    lits.map((l) => l.line),
    [4, 5, 6],
  )
})
