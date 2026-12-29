/* THE ONE PUBLIC ORIGIN.
 *
 * The site is served on the www host. The apex (ladstravel.com) answers every
 * request with a 307 to www, which is why Stripe's return URLs and webhook
 * already use www (Dec 26 2026). Until Dec 28 every canonical, og:url, all
 * sitemap <loc> entries and robots.txt still said the apex, so every URL we
 * handed a search engine answered 307 instead of 200.
 *
 * Every absolute URL the site publishes about itself is built from this
 * constant. tools/tests/site-origin.test.mjs fails the moment a file under
 * src/, public/ or index.html types the apex again. */
export const SITE_ORIGIN = 'https://www.ladstravel.com'

/* An absolute URL for a site path. `siteUrl('/dublin')`, `siteUrl('/')`,
 * `siteUrl()` all resolve against SITE_ORIGIN; a path without a leading slash
 * gets one. */
export function siteUrl(path = '/') {
  const p = String(path || '/')
  return SITE_ORIGIN + (p.startsWith('/') ? p : `/${p}`)
}
