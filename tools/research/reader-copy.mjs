/* A researcher's claim is written for the verifier, so it carries working notes: which file it
 * confirms, what the page did on fetch, where a date was computed. None of that is information
 * for a reader. These helpers turn a claim into reader copy: a sentence about the research
 * process is dropped, a trailing "per the organiser's page" tail is cut, and at most three
 * sentences remain. The source link beside the copy is where the provenance lives.
 *
 * Shared by tools/build-bucket-list.mjs and tools/build-trips.mjs. */
const PROCESS =
  /\b(CONFIRMS|CORRECTS|REFUTES|Oct 12 file|the file said|the file|on fetch|not read|was read|were read|page read|pages read|snippet|could not be read|renders only|is recorded|not recorded|computed|by hand|this run|search result|search snippet|the brief|the verifier|the founder's invocation|WebFetch|aggregator|third-party|the page (carries|prints|shows|lists|gives|says|does not)|the organiser's page (carries|prints|shows|lists|gives|says))\b/i
const TAIL =
  /,?\s+(?:per|according to|as printed on|as listed on)\s+(?:the\s+)?[^.;]*?(?:reporting|announcement|release|page|site|notice|calendar|gazette|list|listing|bulletin)[^.;]*?\.?$/i

export function clean(claim, max = 3) {
  const sentences = String(claim || '').split(/(?<=[.!?])\s+(?=[A-Z("'‘“])/)
  const kept = sentences
    .map((s) => s.replace(TAIL, '.').replace(/\.\.$/, '.').trim())
    .filter((s) => s && !PROCESS.test(s))
    .slice(0, max)
  return (kept.length ? kept : sentences.slice(0, 1))
    .join(' ')
    .replace(/coming soon/gi, 'not yet on sale')
}

export const cleanTicket = (t) =>
  t && !/not read|fetch|not printed|not stated|not shown|not listed/i.test(t)
    ? t.replace(/coming soon/gi, 'not yet on sale') // the site never says "coming soon", even quoting a box office
    : null
