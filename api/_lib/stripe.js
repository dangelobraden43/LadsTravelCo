/* Stripe, the way the site uses it.
 *
 * Built Dec 25 2026 (Brady: "let's get Stripe done today"). The rules this file
 * exists to keep:
 *
 *   - PRICES LIVE IN THE STRIPE DASHBOARD, NEVER IN CODE. A founder creates a
 *     product, gives its price a lookup key (e.g. `plan-week`), and the site
 *     sells it. Nothing here creates, edits or deletes a product or price, so a
 *     deploy can never change what is for sale or what it costs. The site-wide
 *     rule "never invent or publish a price" is satisfied because the only
 *     prices a page can show are read from Stripe at request time.
 *   - THE SECRET KEY IS AN ENVIRONMENT VARIABLE (`STRIPE_SECRET_KEY`, set in
 *     Vercel). Without it every endpoint answers 503 and the site behaves as it
 *     did before: no checkout, nothing broken.
 *   - STRIPE HOSTS THE PAYMENT FORM. Checkout Sessions redirect to Stripe's own
 *     page, so no card number ever touches this code, and the publishable key is
 *     not needed anywhere in the bundle.
 */
import Stripe from 'stripe'
import { SITE_ORIGIN } from '../../src/utils/site.js'

/* The www host: the apex 307-redirects to it, and Stripe does not follow redirects
 * (the webhook endpoint points at www for the same reason). A success URL that
 * redirects would still work in a browser, but one hop with a session id in it is
 * one hop too many. The constant itself lives in src/utils/site.js with every
 * other absolute URL the site publishes about itself. */
export const SITE = SITE_ORIGIN

/* A lookup key as a founder would type it in the dashboard: lower case, digits,
 * hyphens. Anything else is refused before it reaches Stripe. */
export const LOOKUP_KEY = /^[a-z0-9][a-z0-9-]{1,60}$/
export const SESSION_ID = /^cs_(test|live)_[A-Za-z0-9]{10,}$/
export const PAYMENT_INTENT_ID = /^pi_[A-Za-z0-9]{10,}$/
export const INVOICE_ID = /^in_[A-Za-z0-9]{10,}$/
export const SUBSCRIPTION_ID = /^sub_[A-Za-z0-9]{10,}$/
export const CUSTOMER_ID = /^cus_[A-Za-z0-9]{8,}$/

export function createStripe(env) {
  const key = env?.STRIPE_SECRET_KEY
  if (!key) return null
  return new Stripe(key, {
    appInfo: { name: 'ladstravel.com', url: SITE },
    maxNetworkRetries: 2,
  })
}

/* Stripe amounts are integer minor units (cents). One formatter for every surface
 * that prints one, so a $ never appears without its cents handled the same way. */
export function money(amount, currency) {
  const cur = (currency || 'usd').toUpperCase()
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: cur }).format((amount || 0) / 100)
  } catch {
    return `${((amount || 0) / 100).toFixed(2)} ${cur}`
  }
}

/* Stripe hands back a related object either as its id or, when expanded, as the
 * object itself. One reader for both shapes. */
export function idOf(ref) {
  if (typeof ref === 'string') return ref
  return ref && typeof ref === 'object' && typeof ref.id === 'string' ? ref.id : ''
}

/* A Stripe unix timestamp as a calendar day, for a Notes line a founder reads. */
export function dayOf(seconds) {
  return Number.isFinite(seconds) && seconds > 0 ? new Date(seconds * 1000).toISOString().slice(0, 10) : ''
}

/* What a page is allowed to know about a price: the public shape, nothing from
 * the Stripe object that a reader has no use for. */
export function publicPrice(p) {
  const product = p.product && typeof p.product === 'object' ? p.product : {}
  return {
    key: p.lookup_key,
    name: product.name || null,
    description: product.description || null,
    amount: p.unit_amount,
    currency: p.currency,
    label: money(p.unit_amount, p.currency),
    interval: p.recurring?.interval || null,
  }
}

/* A price is for sale when it is active, carries a lookup key, and belongs to a
 * product that is itself active. The founder's "archive" button in the dashboard
 * is therefore the off switch for every surface at once. */
export function forSale(p) {
  const product = p.product && typeof p.product === 'object' ? p.product : null
  return Boolean(p.active && p.lookup_key && product && product.active && !product.deleted)
}
