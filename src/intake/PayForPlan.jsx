import { Link } from 'react-router-dom'
import { PLANS, buyPath } from '../utils/catalogue.js'
import { useCatalogue } from '../useCatalogue.js'
import { track } from '../utils/track.js'
import { planFor, needsQuote, isPaid, PLAN_PARTY_MAX } from './planFor.js'

/* The step between "your request is in" and a paid order. Prices are Stripe's own,
 * read at request time; the link carries the request's token so the order lands
 * beside the request. The email travels in router state, never in the URL. */
export default function PayForPlan({ s, resume, ordered }) {
  const { phase, byKey } = useCatalogue()

  if (ordered || isPaid(resume))
    return (
      <div className="pyt-card">
        <b>Your plan is paid for.</b>
        <p className="pyt-hint">
          A founder will email you with any questions, and again on the day the research starts.
        </p>
      </div>
    )

  if (needsQuote(s))
    return (
      <div className="pyt-card">
        <b>This one gets its own quote.</b>
        <p className="pyt-hint">
          Trips of 17 nights and up, and groups of more than {PLAN_PARTY_MAX}, are quoted by a
          founder. Nothing to pay now: we email you the quote with a payment link.
        </p>
      </div>
    )

  const fit = planFor(s)
  const plans = PLANS.filter((p) => !p.from && byKey[p.key]).sort(
    (a, b) => (b.key === fit) - (a.key === fit)
  )
  if (phase === 'loading')
    return (
      <div className="pyt-card" aria-live="polite">
        <b>Book your plan</b>
        <p className="pyt-hint">Loading prices.</p>
      </div>
    )
  if (!plans.length)
    return (
      <div className="pyt-card">
        <b>Book your plan</b>
        <p className="pyt-hint">
          Prices are not showing right now. Nothing to pay yet: a founder will email you a payment
          link.
        </p>
      </div>
    )

  const trip = s.trip ? `&trip=${encodeURIComponent(s.trip)}` : ''
  return (
    <div className="pyt-card">
      <b>Book your plan</b>
      <p className="pyt-hint">
        One price for the whole group. It pays for the researched plan, one round of changes and a
        re-check before you go. Flights, stays and tickets are yours to book.
      </p>
      <div className="pyt-plans">
        {plans.map((p) => (
          <Link
            key={p.key}
            className={`pyt-plan${p.key === fit ? ' is-fit' : ''}`}
            to={`${buyPath(p.key)}${resume ? `&intake=${resume}` : ''}${trip}`}
            state={{ email: s.email }}
            onClick={() => track('plan_buy_click', { key: p.key, source: 'request' })}
          >
            <span>
              {p.name}
              <small>
                {p.nights}
                {p.key === fit ? ' · fits your trip' : ''}
              </small>
            </span>
            <span className="pyt-plan-price">{byKey[p.key].label}</span>
          </Link>
        ))}
      </div>
      <p className="pyt-hint">
        Full refund if you cancel before we start the research, and we email you the day we start.
        Want to talk first? Do nothing: a founder will write to you.
      </p>
    </div>
  )
}
