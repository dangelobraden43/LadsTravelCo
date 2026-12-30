/* THE SITE HAS ONE PUBLIC ORIGIN, AND IT IS THE WWW HOST.
 *
 * ladstravel.com (the apex) answers everything with a 307 to www. Until Dec 28
 * 2026 every canonical, og:url, sitemap <loc> and the robots.txt Sitemap line
 * said the apex, so every URL we handed a search engine redirected instead of
 * answering 200. The constant lives in src/utils/site.js; these tests fail the
 * moment the apex is typed anywhere the site publishes about itself, and
 * check the built sitemap is unique and on the right host. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { SITE_ORIGIN, siteUrl } from '../../src/utils/site.js'

const APEX = 'https://ladstravel.com'
const TEXT = /\.(jsx?|mjs|cjs|css|html|txt|json|xml|svg|webmanifest)$/i

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else if (TEXT.test(e.name)) out.push(p)
  }
  return out
}

test('SITE_ORIGIN is the www host and siteUrl resolves against it', () => {
  assert.equal(SITE_ORIGIN, 'https://www.ladstravel.com')
  assert.equal(siteUrl('/'), 'https://www.ladstravel.com/')
  assert.equal(siteUrl(), 'https://www.ladstravel.com/')
  assert.equal(siteUrl('/dublin'), 'https://www.ladstravel.com/dublin')
  assert.equal(siteUrl('dublin'), 'https://www.ladstravel.com/dublin')
})

test('no file under src/, public/, api/ or index.html names the apex host', () => {
  const files = [...walk('src'), ...walk('public'), ...walk('api'), 'index.html']
  const offenders = []
  for (const f of files) {
    const lines = fs.readFileSync(f, 'utf8').split('\n')
    lines.forEach((line, i) => {
      if (!line.includes(APEX)) return
      /* An email address is not a URL: "brady@ladstravel.com" never contains
         the scheme, so a plain mailto line cannot match. The check below only
         matters if someone writes the apex inside a mailto body. */
      if (/mailto:/i.test(line) && !line.replace(/mailto:[^\s"')]+/gi, '').includes(APEX)) return
      offenders.push(`${f.split(path.sep).join('/')}:${i + 1}`)
    })
  }
  assert.deepEqual(offenders, [], `apex URL still typed at:\n  ${offenders.join('\n  ')}`)
})

test('robots.txt points at the www sitemap', () => {
  const robots = fs.readFileSync('public/robots.txt', 'utf8')
  assert.match(robots, new RegExp(`^Sitemap: ${SITE_ORIGIN.replace(/\./g, '\\.')}/sitemap\\.xml\\s*$`, 'm'))
})

test('vite.config.js builds the sitemap on SITE_ORIGIN and does not list "/" itself', () => {
  const vite = fs.readFileSync('vite.config.js', 'utf8')
  assert.match(vite, /hostname:\s*SITE_ORIGIN/)
  const block = vite.match(/dynamicRoutes:\s*\[([\s\S]*?)\]/)[1]
  const entries = [...block.matchAll(/'([^']+)'/g)].map((m) => m[1])
  assert.ok(!entries.includes('/'), 'the plugin adds "/" itself; listing it ships the homepage twice')
})

test('the built dist/sitemap.xml has unique <loc>s, all on the www origin', (t) => {
  const file = 'dist/sitemap.xml'
  if (!fs.existsSync(file)) {
    t.skip('dist/sitemap.xml is not built; run `npm run build` first')
    return
  }
  const xml = fs.readFileSync(file, 'utf8')
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  assert.ok(locs.length > 10, `expected a real sitemap, found ${locs.length} entries`)
  const dupes = locs.filter((l, i) => locs.indexOf(l) !== i)
  assert.deepEqual(dupes, [], `duplicate sitemap entries: ${dupes.join(', ')}`)
  const wrongHost = locs.filter((l) => !l.startsWith(SITE_ORIGIN + '/'))
  assert.deepEqual(wrongHost, [], `sitemap entries off the www origin: ${wrongHost.join(', ')}`)
})
