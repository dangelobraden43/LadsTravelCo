/* /2027 — the full 2027 travel schedule.
 *
 * Every dated trip the research runs verified (src/data/bucketList.js, GENERATED), laid out as a
 * year at a glance and then month by month, with the Midwest fare windows from /local's fares
 * run (src/data/localFares.js, GENERATED) on the trips that land in a destination we have fares
 * for. The headline strip is not a ranking: it is every trip that sits inside a framework we
 * can plan end to end. A trip leaves the page the day after it ends.
 *
 * ⛔ No ticket prices, no fare quotes (ranges with a check date only), no ranking of ours.
 */
import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { siteUrl } from './utils/site.js'
import { Nav } from './App'
import Footer from './Footer'
import { visibleEvents, todayISO } from './utils/events'
import { BUCKET_EVENTS, BUCKET_META } from './data/bucketList'
import { FARES, FARES_META } from './data/localFares'
import {
  KIND_LABELS,
  KIND_ORDER,
  MONTHS,
  SHORT,
  TripCard,
  frameworkFor,
  FARE_CITY,
  longDate,
  monthLabel,
} from './trips'
import './BucketListPage.css'
import './Schedule2027Page.css'

const YEAR = 2027
const money = (n) => `$${Math.round(n).toLocaleString()}`
const monthsText = (ms) => (ms && ms.length ? ms.map((m) => SHORT[m - 1]).join(', ') : null)

/* One fare window per destination city, drawn from every gateway's rows: the cheapest months the
 * histories agree on and the widest booking window published. Never a single number. */
function fareWindow(city) {
  const rows = FARES.filter((f) => f.destination === city)
  if (!rows.length) return null
  const months = [...new Set(rows.flatMap((r) => r.cheapestMonths || []))].sort((a, b) => a - b)
  const leads = rows.flatMap((r) => r.leadDays || [])
  const lows = rows.filter((r) => r.year).map((r) => r.year)
  return {
    city,
    gateways: rows.map((r) => r.origin),
    cheapestMonths: months,
    leadDays: leads.length ? [Math.min(...leads), Math.max(...leads)] : null,
    yearLow: lows.length ? Math.min(...lows.map((r) => r.low)) : null,
    yearHigh: lows.length ? Math.max(...lows.map((r) => r.high)) : null,
  }
}

function FareNote({ e }) {
  const city = FARE_CITY[e.city] || FARE_CITY[(e.city || '').split(',')[0].trim()]
  const w = city ? fareWindow(city) : null
  if (!w) return null
  return (
    <p className="sc-fare">
      From the Midwest ({w.gateways.join(', ')}): typical round trips {money(w.yearLow)}&ndash;
      {money(w.yearHigh)} across the year
      {w.leadDays ? `, lowest when booked ${w.leadDays[0]} to ${w.leadDays[1]} days out` : ''}
      {w.cheapestMonths.length ? `; cheapest months to fly ${monthsText(w.cheapestMonths)}` : ''}.
      Fare history, not a quote
      {FARES_META.checkedOn ? `, read ${longDate(FARES_META.checkedOn)}` : ''}.
    </p>
  )
}

export default function Schedule2027Page() {
  const [kind, setKind] = useState('all')
  const today = todayISO()
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [])

  const live = useMemo(() => visibleEvents(BUCKET_EVENTS, today), [today])
  const dated = live.filter(
    (e) =>
      e.start && (e.start.startsWith(String(YEAR)) || (e.end && e.end.startsWith(String(YEAR))))
  )
  const waiting = live.filter((e) => !e.start)
  const shown = dated.filter((e) => kind === 'all' || e.kind === kind)
  const kinds = KIND_ORDER.filter((k) => dated.some((e) => e.kind === k))

  /* the month a trip belongs to on the schedule: its start month in 2027, or January if it began earlier */
  const monthOf = (e) => (e.start.startsWith(String(YEAR)) ? Number(e.start.slice(5, 7)) : 1)
  const byMonth = MONTHS.map((name, i) => ({
    m: i + 1,
    name,
    trips: shown.filter((e) => monthOf(e) === i + 1),
  }))
  const headline = dated.filter((e) => frameworkFor(e))
  const checked = BUCKET_META.runs
    .map((r) => r.today)
    .sort()
    .pop()
  const description = `The full 2027 travel schedule: ${dated.length} dated trips across the year, every date read from the organiser's own page and checked, with the fare windows from the Midwest's gateway airports.`

  return (
    <>
      <Helmet>
        <title>The 2027 travel schedule | The Lads Travel Co.</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={siteUrl('/2027')} />
      </Helmet>
      <Nav scrolled={true} />
      <main className="bucket-page sc-page">
        <header className="bucket-hero">
          <div className="bucket-eyebrow">THE YEAR AHEAD</div>
          <h1 className="bucket-h1">Your 2027, in one schedule.</h1>
          <p className="bucket-lede">
            Every dated trip worth building a week around, from the first week of January to the
            last week of December. Each date was read from the organiser&rsquo;s own page and
            checked again. Where the trip lands in a place we fly to from the Midwest, the fare
            window is on the card.
          </p>
        </header>

        <section className="sc-glance" aria-labelledby="glance-h">
          <div className="bucket-section-head">
            <div className="bucket-section-eyebrow">AT A GLANCE</div>
            <h2 id="glance-h" className="bucket-section-h">
              {dated.length} trips, twelve months.
            </h2>
          </div>
          <div className="bl-chips sc-chips" role="group" aria-label="Kind of trip">
            <button
              type="button"
              className={kind === 'all' ? 'is-on' : undefined}
              aria-pressed={kind === 'all'}
              onClick={() => setKind('all')}
            >
              Everything
            </button>
            {kinds.map((k) => (
              <button
                key={k}
                type="button"
                className={kind === k ? 'is-on' : undefined}
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
              >
                {KIND_LABELS[k]}
              </button>
            ))}
          </div>
          <ol className="sc-year">
            {byMonth.map(({ m, name, trips }) => (
              <li key={m} className="sc-month">
                <h3>
                  <a href={`#month-${m}`}>{SHORT[m - 1]}</a>
                  <span>{trips.length}</span>
                </h3>
                <ul>
                  {trips.map((e) => (
                    <li key={e.id} className={`sc-chip sc-chip--${e.kind}`}>
                      <a href={`#${e.id}`}>
                        {e.name}
                        {e.end && e.end.slice(0, 7) !== e.start.slice(0, 7) ? (
                          <span className="sc-to"> to {SHORT[Number(e.end.slice(5, 7)) - 1]}</span>
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="sc-headline" aria-labelledby="headline-h">
          <div className="bucket-section-head">
            <div className="bucket-section-eyebrow">PLANNED END TO END</div>
            <h2 id="headline-h" className="bucket-section-h">
              The {headline.length} we can build the whole trip around.
            </h2>
            <p className="bucket-lede sc-note">
              Not a ranking: these are the trips that land inside a destination we already have a
              framework for, so the event, the city and the week around it come as one plan.
            </p>
          </div>
          <ul className="sc-headline-list">
            {headline.map((e) => {
              const fw = frameworkFor(e)
              return (
                <li key={e.id}>
                  <a href={`#${e.id}`} className="sc-headline-name">
                    {e.name}
                  </a>
                  <span className="sc-headline-when">
                    {
                      SHORT[
                        Number(
                          (e.start.startsWith(String(YEAR)) ? e.start : `${YEAR}-01-01`).slice(5, 7)
                        ) - 1
                      ]
                    }
                    {' · '}
                    {e.city}
                  </span>
                  <Link to={fw[0]} className="sc-headline-fw">
                    {fw[1]} &rarr;
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="bl-calendar" aria-labelledby="months-h">
          <div className="bucket-section-head">
            <div className="bucket-section-eyebrow">MONTH BY MONTH</div>
            <h2 id="months-h" className="bucket-section-h">
              The schedule.
            </h2>
          </div>
          {byMonth
            .filter(({ trips }) => trips.length)
            .map(({ m, trips }) => (
              <div key={m} className="bl-month" id={`month-${m}`}>
                <h3 className="bl-month-h">
                  {monthLabel(`${YEAR}-${String(m).padStart(2, '0')}`)}
                  <span>{trips.length}</span>
                </h3>
                <div className="bl-grid">
                  {trips.map((e) => (
                    <TripCard key={e.id} e={e} today={today} extra={<FareNote e={e} />} />
                  ))}
                </div>
              </div>
            ))}
        </section>

        {waiting.length > 0 && (
          <section className="bl-waiting" aria-labelledby="waiting-h">
            <div className="bucket-section-head">
              <div className="bucket-section-eyebrow">WATCHING FOR DATES</div>
              <h2 id="waiting-h" className="bucket-section-h">
                Worth a trip, dates not out yet.
              </h2>
            </div>
            <ul className="bl-waiting-list">
              {waiting.map((e) => (
                <li key={e.id}>
                  <div className="bl-card-top">
                    <span className="bl-kind">{KIND_LABELS[e.kind]}</span>
                  </div>
                  <h3 className="bl-name">{e.name}</h3>
                  <p className="bl-where">
                    {e.city}
                    {e.country && e.country !== e.city ? `, ${e.country}` : ''}
                  </p>
                  <p className="bl-what">{e.what}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="bl-how" aria-labelledby="how-h">
          <h2 id="how-h">How this schedule is built</h2>
          <div className="bl-how-grid">
            <div>
              <h3>Read from the organiser</h3>
              <p>
                Each trip&rsquo;s dates and ticket situation were read on the organiser&rsquo;s,
                venue&rsquo;s or governing body&rsquo;s own page, which is the first link on every
                card. A date we could not confirm is marked expected, and one that is not out is
                listed as waiting.
              </p>
            </div>
            <div>
              <h3>Fare windows, not fares</h3>
              <p>
                The Midwest fare lines are the span of published fare history from O&rsquo;Hare,
                Detroit, Minneapolis and Grand Rapids, with the day we read it. Your dates decide
                the real number; the intake is where that happens.
              </p>
            </div>
            <div>
              <h3>Kept honest by the calendar</h3>
              <p>
                A trip leaves the schedule the day after it ends, and the research is re-run as
                organisers publish. {checked ? `Last read ${longDate(checked)}.` : ''}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
