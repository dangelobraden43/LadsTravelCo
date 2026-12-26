/* Funnel events. Umami is loaded in index.html (data-website-id there) and exposes
 * window.umami; its free plan takes custom events, which is why the funnel reads
 * from it and not from Vercel Analytics (custom events there need a paid plan the
 * project does not have, Dec 14 2026). Pageviews are automatic; these are the
 * steps between a visit and a request. Every call is safe when the script is
 * blocked or has not loaded: the site never depends on analytics.
 *
 *   plan_click        { source }         a "Plan my trip" action anywhere on the site
 *   trip_customize    { trip }           "Customize this trip" on an upcoming-trip card
 *   quiz_view         { trip? }          the quiz opened
 *   quiz_quick_sent   { trip? }          the six-field request landed (the lead)
 *   quiz_details      {}                 the traveller chose to go on to the full quiz
 *   quiz_full_sent    {}                 the full quiz landed
 *   club_interest     { stage, source }  the Club interest list (email, then preferences)
 *   checkout_view     { key }            /checkout opened on an item that is for sale
 *   checkout_start    { key }            Pay pressed; the browser is leaving for Stripe
 *   checkout_paid     { key }            the success page confirmed a paid session
 */
export function track(name, data) {
  try {
    const u = typeof window !== 'undefined' ? window.umami : null
    if (u && typeof u.track === 'function') u.track(name, data)
  } catch {
    /* analytics never breaks the page */
  }
}
