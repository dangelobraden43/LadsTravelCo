import React, { useState } from 'react'
import { track } from './utils/track.js'
import { Link } from 'react-router-dom'
import { FRAMEWORKS } from './data/canonical.js'
import { LAUNCH_LABEL, isLaunched } from './utils/launch.js'
import './EarlyAccess.css'

/* THE TRAVEL CLUB INTEREST LIST.
 *
 * This component was "Early access" from Sept 17 to Dec 14 2026, with a capped
 * first cohort and an autumn trip-advising track. Brady ruled Dec 14: the
 * Club lives at /club, the cap and the "founding" language go, and trips go
 * through the quiz at /plan-your-trip rather than a second form. The file
 * keeps its name because /local imports it; what it says is new.
 *
 * ⛔ THE COPY RULES, unchanged:
 *   1. No "free", no "no cost". Purged three times before Sept 17; not coming back.
 *   2. No price, ever. Pricing is a founder decision.
 *   3. Nothing is sold, reserved or guaranteed here. Joining a list is joining
 *      a list, and the page says exactly that.
 *   4. The launch date renders from LAUNCH_LABEL.
 *
 * THE SHAPE. Email first, everything after it optional. The email posts on its
 * own submission the moment it is given, so someone who answers nothing else
 * is still on the list. */

const ENDPOINT = 'https://formspree.io/f/xvzvekkk'

/* Derived from the canonical table so the places we ask about can never drift
 * from the places we cover. */
const DESTINATIONS = [...new Set(FRAMEWORKS.flatMap((f) => f.countries))].sort()

const WHEN = ['Next 3 months', 'Within 6 months', 'Sometime in 2027', 'Just dreaming for now']
const WHO = ['Solo', 'Couple', 'Group of friends', 'Family', 'Bigger group']

function Chip({ on, children, ...rest }) {
  return (
    <button type="button" className="ea-chip" aria-pressed={on} {...rest}>
      {children}
    </button>
  )
}

export default function EarlyAccess({ variant = 'full', source = 'unknown' }) {
  /* After launch day the list is how members hear news; before it, how they
   * hear what the Club includes. Same form, two true sentences. */
  const live = isLaunched()
  const [stage, setStage] = useState('email') // email -> details -> done
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [where, setWhere] = useState([])
  const [when, setWhen] = useState('')
  const [who, setWho] = useState('')

  /* Functional update, deliberately: reading `where` from the render closure
   * dropped a selection when two chips were tapped quickly (Sept 17 2026). */
  const toggle = (setList, value) =>
    setList((prev) => (prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]))

  async function post(fields) {
    const fd = new FormData()
    Object.entries(fields).forEach(([k, v]) => {
      if (v !== '' && v != null) fd.set(k, Array.isArray(v) ? v.join(', ') : v)
    })
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      body: fd,
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) throw new Error('rejected')
  }

  async function submitEmail(e) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await post({
        Form: 'Travel Club — interest',
        Email: email,
        Source: source,
        _subject: 'New Travel Club interest',
      })
      setStage('details')
      track('club_interest', { stage: 'email', source })
    } catch {
      setError('That did not send. Check the address and try again, or email brady@ladstravel.com.')
    }
    setBusy(false)
  }

  async function submitDetails(e) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await post({
        Form: 'Travel Club — preferences',
        Email: email,
        Source: source,
        'Wants to go': where,
        Timing: when,
        'Travelling as': who,
        _subject: 'Travel Club preferences',
      })
      setStage('done')
      track('club_interest', { stage: 'preferences', source })
    } catch {
      setError('That did not send. Try again, or email brady@ladstravel.com.')
    }
    setBusy(false)
  }

  const compact = variant === 'compact'

  return (
    <section className={'ea' + (compact ? ' ea-compact' : '')} id="club-interest">
      <div className="ea-inner">
        {stage === 'email' && (
          <>
            <div className="ea-eyebrow">The Lads Travel Club</div>
            {/* /club already opens with the "more than one trip a year" line as
                its h1, so the full variant there takes a different title. */}
            <h2 className="ea-title">
              {compact ? (
                <>
                  For people who take <em>more than one trip a year.</em>
                </>
              ) : (
                <>
                  {live ? 'Hear member news ' : 'Hear what it includes '}
                  <em>{live ? 'as it happens.' : 'before anyone else.'}</em>
                </>
              )}
            </h2>
            <p className="ea-lede">
              {live
                ? 'The Club is open. Leave your email and you hear member news as it happens, with no obligation.'
                : `The Club opens ${LAUNCH_LABEL}. Leave your email and you hear what it includes before anyone else, with no obligation.`}
              {compact && (
                <>
                  {' '}
                  <Link to="/club" className="ea-mail">
                    About the Club
                  </Link>
                </>
              )}
            </p>

            <form className="ea-form" onSubmit={submitEmail}>
              <label className="sr-only" htmlFor="ea-email">
                Email address
              </label>
              <input
                id="ea-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="ea-input"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="ea-btn" type="submit" disabled={busy}>
                {busy ? 'Sending…' : 'Keep me posted'}
              </button>
            </form>

            <p className="ea-fine">
              One email, nothing else required. Nothing is sold here and nothing reserves a place.
              Planning a specific trip? <Link to="/plan-your-trip">Start there instead.</Link>
            </p>
            {error && (
              <p className="ea-error" role="alert">
                {error}
              </p>
            )}
          </>
        )}

        {stage === 'details' && (
          <>
            <div className="ea-eyebrow ea-good">You are on the list</div>
            <h2 className="ea-title">
              Three quick ones, <em>if you have a minute.</em>
            </h2>
            <p className="ea-lede">
              All optional. It tells us what to build first, and it means the first thing we send
              you is something you care about.
            </p>

            <form className="ea-form-block" onSubmit={submitDetails}>
              <fieldset className="ea-set">
                <legend className="ea-legend">Where do you want to go?</legend>
                <div className="ea-chips">
                  {DESTINATIONS.map((d) => (
                    <Chip key={d} on={where.includes(d)} onClick={() => toggle(setWhere, d)}>
                      {d}
                    </Chip>
                  ))}
                  <Chip
                    on={where.includes('Somewhere else')}
                    onClick={() => toggle(setWhere, 'Somewhere else')}
                  >
                    Somewhere else
                  </Chip>
                </div>
              </fieldset>

              <fieldset className="ea-set">
                <legend className="ea-legend">When is your next trip?</legend>
                <div className="ea-chips">
                  {WHEN.map((w) => (
                    <Chip key={w} on={when === w} onClick={() => setWhen(when === w ? '' : w)}>
                      {w}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              <fieldset className="ea-set">
                <legend className="ea-legend">Who do you usually travel with?</legend>
                <div className="ea-chips">
                  {WHO.map((w) => (
                    <Chip key={w} on={who === w} onClick={() => setWho(who === w ? '' : w)}>
                      {w}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              <div className="ea-actions">
                <button className="ea-btn" type="submit" disabled={busy}>
                  {busy ? 'Sending…' : 'Send these'}
                </button>
                <button type="button" className="ea-skip" onClick={() => setStage('done')}>
                  Skip for now
                </button>
              </div>
              {error && (
                <p className="ea-error" role="alert">
                  {error}
                </p>
              )}
            </form>
          </>
        )}

        {stage === 'done' && (
          <div role="status">
            <div className="ea-eyebrow ea-good">Got it</div>
            <h2 className="ea-title">
              We will be <em>in touch.</em>
            </h2>
            <p className="ea-lede">
              {live ? (
                <>
                  You are on the list. The next time you hear from us it will be worth opening. The
                  Club is open now: <Link to="/club">see what a year includes</Link>.
                </>
              ) : (
                `You are on the list. The next time you hear from us it will be worth opening, and the Club opens ${LAUNCH_LABEL}.`
              )}
            </p>
            <p className="ea-fine">
              Anything else, we are at{' '}
              <a className="ea-mail" href="mailto:brady@ladstravel.com">
                brady@ladstravel.com
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
