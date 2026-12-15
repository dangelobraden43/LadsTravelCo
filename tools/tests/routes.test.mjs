/* THE ROUTES MUST AGREE WITH VERCEL.
 *
 * vercel.json has cleanUrls on and no SPA fallback, so a React route with no
 * rewrite is a 404 on a direct hit, and a rewrite with no route renders the
 * in-app "Page not found". The sitemap once pointed search engines at two
 * retired frameworks for three weeks. These tests read all three files and
 * fail the moment they disagree. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const main = fs.readFileSync('src/main.jsx', 'utf8')
const vercel = JSON.parse(fs.readFileSync('vercel.json', 'utf8'))
const vite = fs.readFileSync('vite.config.js', 'utf8')

/* Static page routes: <Route path="/x" element={<Something />} /> where the
 * element is not a redirect, plus the DESTINATIONS slugs. */
const pageRoutes = new Set()
for (const m of main.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<(\w+)/g)) {
  const [, p, el] = m
  if (el === 'Navigate' || p === '/' || p === '*' || p.includes(':')) continue
  pageRoutes.add(p)
}
const destBlock = main.match(/const DESTINATIONS = \[([\s\S]*?)\]/)[1]
for (const m of destBlock.matchAll(/'([a-z-]+)'/g)) pageRoutes.add('/' + m[1])

const rewrites = new Set(vercel.rewrites.map((r) => r.source).filter((s) => !s.includes(':')))
const redirects = new Set(vercel.redirects.map((r) => r.source))

test('every page route has a Vercel rewrite', () => {
  for (const p of pageRoutes) assert.ok(rewrites.has(p), `${p} has no rewrite in vercel.json`)
})
test('every Vercel rewrite is a page route', () => {
  for (const r of rewrites) assert.ok(pageRoutes.has(r), `${r} is rewritten but has no <Route>`)
})
test('no path is both rewritten and redirected', () => {
  for (const r of rewrites) assert.ok(!redirects.has(r), `${r} is both a rewrite and a redirect`)
})
test('every sitemap entry is a live page route', () => {
  const block = vite.match(/dynamicRoutes:\s*\[([\s\S]*?)\]/)[1]
  const entries = [...block.matchAll(/'([^']+)'/g)].map((m) => m[1])
  for (const e of entries) {
    if (e === '/') continue
    assert.ok(pageRoutes.has(e), `${e} is in the sitemap but is not a page route`)
    assert.ok(!redirects.has(e), `${e} is in the sitemap and redirects away`)
  }
})
