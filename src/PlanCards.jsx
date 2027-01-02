import React from 'react'
import { Link } from 'react-router-dom'
import { track } from './utils/track.js'
import { buyPath } from './utils/catalogue.js'
import './PlanCards.css'

/* THE CARDS THAT SELL A PLAN.
 *
 * Shared by /pricing and, after launch, /club. A card knows its plan (name,
 * length) from utils/catalogue.js and its price from the catalogue the page
 * fetched from /api/checkout. ⛔ No amount is typed here: `item.label` is what
 * Stripe holds, formatted by the server. When the catalogue has no item for a
 * key, the card prints no price and no Buy button and says plans are sold by
 * proposal. */

export function PlanCard({ plan, item, source, eyebrow }) {
  const buy = () => track('plan_buy_click', { key: plan.key, source })
  return (
    <article className="pc-card">
      {eyebrow && <div className="pc-eyebrow">{eyebrow}</div>}
      <h3 className="pc-name">{plan.name}</h3>
      {plan.nights && <p className="pc-nights">{plan.nights}</p>}
      {plan.summary && <p className="pc-summary">{plan.summary}</p>}
      {item ? (
        <>
          <div className="pc-price">
            {plan.from && <span className="pc-price-from">from</span>}
            <span className="pc-price-amount">{item.label}</span>
            {item.interval && <span className="pc-price-interval">per {item.interval}</span>}
          </div>
          {plan.from && <p className="pc-fine">Quoted per trip once we have your details.</p>}
          {plan.from ? (
            /* Quoted per trip, so nobody is charged the starting price before the
             * quote. A founder sends the /checkout link with the proposal. */
            <Link
              className="pc-buy"
              to="/plan-your-trip"
              onClick={() => track('plan_click', { source: `${source}_quote` })}
            >
              Ask for a quote
            </Link>
          ) : (
            <Link className="pc-buy" to={buyPath(plan.key)} onClick={buy}>
              Buy
            </Link>
          )}
        </>
      ) : (
        <>
          <p className="pc-fine pc-fine--empty">Sold by proposal.</p>
          <Link className="pc-buy pc-buy--line" to="/plan-your-trip">
            Request a plan
          </Link>
        </>
      )}
    </article>
  )
}

/* The sentence every card grid falls back to when the catalogue is not ready. */
export function CatalogueNote({ phase }) {
  if (phase === 'ready') return null
  if (phase === 'loading') {
    return (
      <p className="pc-note pc-note--quiet" aria-live="polite">
        Loading prices.
      </p>
    )
  }
  return (
    <p className="pc-note" aria-live="polite">
      Prices are not showing right now. Plans are sold by proposal:{' '}
      <Link to="/plan-your-trip">tell us about your trip</Link> and a founder replies with one.
    </p>
  )
}
