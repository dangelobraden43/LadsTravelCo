import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { track } from '../utils/track.js'
import { LAUNCH_LABEL, isLaunched } from '../utils/launch.js'

/* The hero. One headline, one plain description, two actions.
 *
 * The photographs are the four the old three.js DepthHero cycled through,
 * now as plain <img> elements with a CSS crossfade: no WebGL, no mouse
 * parallax, no character-by-character text animation. The crossfade stops
 * under prefers-reduced-motion. */
const PHOTOS = [
  {
    src: '/images/hero-enhanced/cliffs.webp',
    alt: 'The Cliffs of Moher at the edge of the Atlantic',
  },
  { src: '/images/hero-enhanced/colosseum.webp', alt: 'The Colosseum in Rome at golden hour' },
  { src: '/images/hero-enhanced/iceland.webp', alt: 'A black-sand coast in Iceland' },
  { src: '/images/hero-enhanced/opera.webp', alt: 'The Sydney Opera House at sunset' },
]
const CYCLE_MS = 7000

export default function Hero({ onPlan }) {
  const [on, setOn] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setOn((i) => (i + 1) % PHOTOS.length), CYCLE_MS)
    return () => window.clearInterval(t)
  }, [])

  return (
    <header className="hm-hero">
      {PHOTOS.map((p, i) => (
        <img
          key={p.src}
          className={`hm-hero-photo${i === on ? ' is-on' : ''}`}
          src={p.src}
          alt={i === on ? p.alt : ''}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority={i === 0 ? 'high' : 'auto'}
          decoding="async"
        />
      ))}
      <div className="hm-hero-shade" aria-hidden="true" />

      <div className="hm-hero-body hm-wrap">
        <h1 className="hm-h1">
          Your group. Your budget. <em>A trip worth taking.</em>
        </h1>
        <p className="hm-hero-sub">
          Less time planning, more time travelling. We research the flights, stays, food, things to
          do and logistics, and hand you one plan built around your group.
        </p>
        <div className="hm-actions">
          <button
            type="button"
            className="hm-btn hm-btn--gold"
            onClick={() => {
              track('plan_click', { source: 'hero' })
              onPlan()
            }}
          >
            Plan my trip
          </button>
          <Link className="hm-btn hm-btn--line" to="/2027">
            Explore upcoming trips
          </Link>
        </div>
        <p className="hm-hero-fine">
          {isLaunched() ? (
            <>
              Trip inquiries are open. <Link to="/pricing">See plans and pricing.</Link>
            </>
          ) : (
            `Trip inquiries are open now. Frameworks go on sale ${LAUNCH_LABEL}.`
          )}
        </p>
      </div>

      <div className="hm-hero-dots" role="tablist" aria-label="Hero photographs">
        {PHOTOS.map((p, i) => (
          <button
            key={p.src}
            type="button"
            role="tab"
            aria-current={i === on}
            aria-label={`Photo ${i + 1} of ${PHOTOS.length}`}
            onClick={() => setOn(i)}
          />
        ))}
      </div>
    </header>
  )
}
