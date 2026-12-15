/* /trips — upcoming trips with the research already done.
 *
 * A short slate (tools/build-trips.mjs decides which trips; src/data/trips.js is GENERATED from
 * the verified research behind each one). Names, dates and places come from bucketList.js by
 * eventId, so this page can never disagree with /2027. A trip drops off the day after it ends.
 *
 * ⛔ No prices of ours, no ticket prices, no typed counts. ⛔ Never word the slate as the limit of
 * what we plan (Brady, Dec 14): any trip goes through the quiz; these are the ones researched ahead. */
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Nav } from './App'
import Footer from './Footer'
import { TRIPS } from './data/trips'
import { BUCKET_EVENTS } from './data/bucketList'
import { eventStatus, todayISO } from './utils/events'
import { KIND_LABELS, when, frameworkFor } from './trips'
import { PHOTOS } from './tripPhotos'
import { track } from './utils/track.js'
import './TripsPage.css'

/* Every trip on the slate that has verified research and has not ended, in date order. */
export function liveTrips(today = todayISO()) {
  return TRIPS.map((t) => ({ ...t, event: BUCKET_EVENTS.find((e) => e.id === t.eventId) }))
    .filter((t) => t.event && eventStatus(t.event, today) !== 'past')
    .sort((a, b) => a.event.start.localeCompare(b.event.start))
}

const firstSentence = (s) => (s || '').split(/(?<=[.!?])\s+/)[0]

export default function TripsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const today = todayISO()
  const trips = liveTrips(today)

  return (
    <>
      <Helmet>
        <title>Upcoming trips | The Lads Travel Co.</title>
        <meta
          name="description"
          content="The 2027 trips we have already researched: the event week checked, where to stay, how to get there and what to book. Pick one, or tell us about any trip, and we build your version."
        />
        <link rel="canonical" href="https://ladstravel.com/trips" />
        <meta property="og:title" content="Upcoming trips | The Lads Travel Co." />
        <meta
          property="og:description"
          content="The 2027 trips we have already researched. Pick one, or tell us about any trip."
        />
        <meta property="og:url" content="https://ladstravel.com/trips" />
        <meta property="og:type" content="website" />
      </Helmet>

      <Nav scrolled={true} />

      <main className="tp-page">
        <header className="tp-wrap tp-head">
          <p className="tp-k">Upcoming trips</p>
          <h1 className="tp-h1">
            Trips worth taking in 2027, <em>researched and ready.</em>
          </h1>
          <p className="tp-lede">
            We plan any trip. These are the ones we have researched ahead of time: the event week,
            where to stay, how to get there, what to book and when, all checked. Pick one, tell us
            who is going and what you want to spend, and we build the version for your group.{' '}
            <Link to="/2027">Every dated 2027 trip is on the full schedule.</Link>
          </p>
        </header>

        <section className="tp-wrap" aria-label="Trips">
          <ul className="tp-grid">
            {trips.map(({ slug, photo, event: e }) => {
              const fw = frameworkFor(e)
              return (
                <li className="tp-card" key={slug}>
                  <Link className="tp-card-photo" to={`/trips/${slug}`} aria-label={e.name}>
                    <img src={PHOTOS[photo]} alt="" loading="lazy" />
                  </Link>
                  <div className="tp-card-body">
                    <p className="tp-card-when">
                      {KIND_LABELS[e.kind]}
                      {when(e) ? ` · ${when(e)}` : ''}
                    </p>
                    <h2 className="tp-card-name">
                      <Link to={`/trips/${slug}`}>{e.name}</Link>
                    </h2>
                    <p className="tp-card-where">
                      {e.city}
                      {e.country && e.country !== e.city ? `, ${e.country}` : ''}
                      {fw ? ` · ${fw[1]}` : ''}
                    </p>
                    <p className="tp-card-what">{firstSentence(e.what)}</p>
                    <div className="tp-card-links">
                      <Link to={`/trips/${slug}`}>The trip</Link>
                      <Link
                        className="tp-card-go"
                        to={`/plan-your-trip?trip=${e.id}`}
                        onClick={() => track('trip_customize', { trip: e.id, source: 'trips' })}
                      >
                        Customize this trip
                      </Link>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="tp-wrap tp-close">
          <h2 className="tp-h2">Going somewhere else? Same process.</h2>
          <p className="tp-lede">
            These trips have a head start, nothing more. Any trip, anywhere, is planned the same
            way: tell us where, when, how many and the budget, and a founder replies by email.
          </p>
          <Link
            className="tp-btn tp-btn--gold"
            to="/plan-your-trip"
            onClick={() => track('plan_click', { source: 'trips' })}
          >
            Plan my trip
          </Link>
        </section>
      </main>

      <Footer />
    </>
  )
}
