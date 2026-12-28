/* THE LAUNCH DATE — stated once, rendered everywhere.
 *
 * Until Sept 8 2026 the site told strangers it was "LAUNCHING FALL 2026" in
 * seven separate places. It was Fall 2026 when that was found. Nobody had
 * written a false sentence; a true one had simply been overtaken by the
 * calendar, in seven files that had no idea about each other.
 *
 * The date is now a constant. When it moves, it moves in one place, and no
 * surface can be left behind — which is the same reason the spot counts are
 * derived rather than typed.
 *
 * ⚠️ WHAT THIS DATE MEANS. January 1 2027 is when frameworks become
 * PURCHASABLE and the Club opens. The site is a preview until then, and the
 * plan explicitly allows the date to slip to February if a quality gate fails.
 * Brady ruled on Sept 8 2026 to state the specific date publicly rather than a
 * season. If it slips, this constant changes and every surface follows.
 *
 * Dec 28 2026: the sentences that say "opens {LAUNCH_LABEL}" now flip
 * themselves on launch day through isLaunched(), so no deploy has to land at
 * midnight for the site to stop announcing a date that has passed. LAUNCH_DATE
 * and LAUNCH_LABEL describe the same day; change both together.
 */
export const LAUNCH_LABEL = 'January 1, 2027'
export const LAUNCH_LABEL_UPPER = 'JANUARY 1, 2027'
export const LAUNCH_DATE = '2027-01-01'

/* True from local midnight on launch day. The visitor's clock, on purpose: the
 * sentence "opens January 1" should stop reading as a future tense the moment
 * it is January 1 where they are. */
export function isLaunched(now = new Date()) {
  const [y, m, d] = LAUNCH_DATE.split('-').map(Number)
  return now.getTime() >= new Date(y, m - 1, d).getTime()
}
