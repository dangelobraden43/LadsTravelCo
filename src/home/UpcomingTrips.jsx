import React from 'react'
import { Link } from 'react-router-dom'
import { track } from '../utils/track.js'
import { BUCKET_EVENTS } from '../data/bucketList'
import { TRIPS } from '../data/trips'
import { eventStatus, todayISO } from '../utils/events'
import { KIND_LABELS, when } from '../trips'
import { IMAGES, NEW_IMAGES, BATCH3_IMAGES } from '../images-paths'

/* Four dated trips from the verified 2027 calendar (src/data/bucketList.js,
 * GENERATED from the research runs). Only the ids and the photographs are
 * chosen here; every name, date and place is read from the data, and a trip
 * drops off this strip the day after it ends.
 *
 * "Customize this trip" carries the trip id to the quiz. The quiz learns to
 * read it in the funnel phase; until then the parameter is harmless. */
const PICKS = [
  ['st-patrick-s-festival-2027', BATCH3_IMAGES.templeBarDublin],
  ['total-solar-eclipse-over-southern-spain-2027', NEW_IMAGES.montserratSpain],
  ['ryder-cup-2027', NEW_IMAGES.glendalough],
  ['oktoberfest-2027', BATCH3_IMAGES.munichMarienplatz],
]
const FALLBACK = IMAGES.montserrat

export default function UpcomingTrips() {
  const today = todayISO()
  const trips = PICKS.map(([id, img]) => {
    const e = BUCKET_EVENTS.find((x) => x.id === id)
    const built = TRIPS.find((t) => t.eventId === id)
    return e && eventStatus(e, today) !== 'past'
      ? { ...e, img: img || FALLBACK, href: built ? `/trips/${built.slug}` : `/2027#${e.id}` }
      : null
  }).filter(Boolean)
  if (!trips.length) return null

  return (
    <section className="hm-sec" aria-labelledby="hm-trips">
      <div className="hm-wrap">
        <div className="hm-sec-head">
          <div>
            <p className="hm-k">Upcoming trips</p>
            <h2 className="hm-h2" id="hm-trips">
              Find a trip worth taking. We build the version that works for your group.
            </h2>
            <p className="hm-lede">
              Dates read from the organiser&rsquo;s own page and checked. Pick one and tell us who
              is going.
            </p>
          </div>
          <Link className="hm-more" to="/trips">
            See the upcoming trips
          </Link>
        </div>

        <div className="hm-trips">
          {trips.map((e) => (
            <article className="hm-trip" key={e.id}>
              <img className="hm-trip-photo" src={e.img} alt="" loading="lazy" />
              <div className="hm-trip-body">
                <div className="hm-trip-when">
                  {KIND_LABELS[e.kind]}
                  {when(e) ? ` · ${when(e)}` : ''}
                </div>
                <h3 className="hm-trip-name">{e.name}</h3>
                <p className="hm-trip-where">
                  {e.city}
                  {e.country && e.country !== e.city ? `, ${e.country}` : ''}
                </p>
                <div className="hm-trip-links">
                  <Link to={e.href}>Details</Link>
                  <Link
                    className="hm-trip-go"
                    to={`/plan-your-trip?trip=${e.id}`}
                    onClick={() => track('trip_customize', { trip: e.id })}
                  >
                    Customize this trip
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
