/* Shared by /bucket-list and /2027: the trip card, its labels and date helpers.
 * Every trip comes from src/data/bucketList.js (GENERATED). Nothing here is typed from memory. */
import React from 'react'
import { Link } from 'react-router-dom'
import { eventStatus } from './utils/events'
import { FARES, FARES_META } from './data/localFares'

export const KIND_LABELS = {
  festival: 'Festival',
  music: 'Music',
  sport: 'Sport',
  culture: 'Culture',
  nature: 'Nature',
  holiday: 'Holiday',
  food: 'Food & drink',
  winter: 'Winter',
}
export const KIND_ORDER = [
  'festival',
  'music',
  'sport',
  'culture',
  'nature',
  'holiday',
  'food',
  'winter',
]
export const STATUS_LABELS = {
  confirmed: 'Dates confirmed',
  expected: 'Expected dates',
  'not-announced': 'Dates not out yet',
}

export const MONTHS =
  'January February March April May June July August September October November December'.split(' ')
export const SHORT = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
const DAYS = 'Sun Mon Tue Wed Thu Fri Sat'.split(' ')
export const parse = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}
const day = (iso, year) => {
  const d = parse(iso)
  return `${DAYS[d.getDay()]} ${SHORT[d.getMonth()]} ${d.getDate()}${year ? `, ${d.getFullYear()}` : ''}`
}
export const when = (e) => {
  if (!e.start) return null
  if (!e.end || e.end === e.start) return day(e.start, true)
  const sameYear = e.start.slice(0, 4) === e.end.slice(0, 4)
  return `${day(e.start, !sameYear)} to ${day(e.end, true)}`
}
export const monthKey = (iso) => iso.slice(0, 7)
export const monthLabel = (key) => {
  const [y, m] = key.split('-').map(Number)
  return `${MONTHS[m - 1]} ${y}`
}
export const longDate = (iso) => {
  const d = parse(iso)
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`
}

/* A trip that lands inside one of our frameworks links to it; derived from the place, never typed. */
const MIDWEST =
  /^(detroit|chicago|indianapolis|milwaukee|minneapolis|cleveland|columbus|cincinnati|grand rapids|ann arbor|madison|speedway)\b/i
const COUNTRY_ROUTE = {
  Ireland: ['/dublin', 'Ireland framework'],
  Spain: ['/spain', 'Spain framework'],
  Italy: ['/rome', 'Rome framework'],
  Iceland: ['/iceland', 'Iceland framework'],
  Czechia: ['/prague', 'Prague framework'],
  'Czech Republic': ['/prague', 'Prague framework'],
  Austria: ['/vienna', 'Vienna framework'],
  Australia: ['/australia', 'Australia framework'],
  /* Poland retired Dec 14 2026 (not visited); its trips carry no framework link. */
  Peru: ['/peru', 'Peru framework'],
}
export function frameworkFor(e) {
  if (e.guide) return e.guide
  if (e.kind === 'winter' && /christmas market/i.test(e.name))
    return ['/christmas-markets', 'Christmas markets guide']
  if (e.country === 'Germany' && /munich/i.test(e.city || ''))
    return ['/munich', 'Munich framework']
  if (e.country === 'United States' && MIDWEST.test(e.city || '')) return ['/local', 'Lads Local']
  return COUNTRY_ROUTE[e.country] || null
}
/* The fare rows on /local are keyed by destination city; a trip in that city can show its window. */
export const FARE_CITY = {
  Dublin: 'Dublin',
  Rome: 'Rome',
  'Vatican City': 'Rome',
  Barcelona: 'Barcelona',
  Prague: 'Prague',
  Munich: 'Munich',
  Sydney: 'Sydney',
}

export function StatusPill({ e, today }) {
  const s = eventStatus(e, today)
  if (s === 'now') return <span className="bl-pill bl-pill--now">Happening now</span>
  return <span className={`bl-pill bl-pill--${e.status}`}>{STATUS_LABELS[e.status]}</span>
}

export function TripCard({ e, today, extra }) {
  const fw = frameworkFor(e)
  const src = e.sources && e.sources[0]
  return (
    <article className="bl-card" id={e.id}>
      <div className="bl-card-top">
        <span className="bl-kind">{KIND_LABELS[e.kind]}</span>
        <StatusPill e={e} today={today} />
      </div>
      <h3 className="bl-name">{e.name}</h3>
      {when(e) && <p className="bl-when">{when(e)}</p>}
      <p className="bl-where">
        {e.city}
        {e.country && e.country !== e.city ? `, ${e.country}` : ''}
      </p>
      <p className="bl-what">{e.what}</p>
      {e.ticket && <p className="bl-ticket">Tickets: {e.ticket}</p>}
      {e.caution && <p className="bl-caution">{e.caution}</p>}
      {extra}
      <div className="bl-links">
        {src && (
          <a href={src.url} target="_blank" rel="noopener noreferrer">
            Organiser&rsquo;s page
          </a>
        )}
        {fw && <Link to={fw[0]}>{fw[1]} &rarr;</Link>}
        <Link to={`/plan-your-trip?trip=${e.id}`} className="bl-plan">
          Plan this trip
        </Link>
      </div>
    </article>
  )
}

/* The Midwest fare window on a trip card (/2027) and a trip page (/trips/<slug>). */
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

export function FareNote({ e, className = 'sc-fare' }) {
  const city = FARE_CITY[e.city] || FARE_CITY[(e.city || '').split(',')[0].trim()]
  const w = city ? fareWindow(city) : null
  if (!w) return null
  return (
    <p className={className}>
      From the Midwest ({w.gateways.join(', ')}): typical round trips {money(w.yearLow)}&ndash;
      {money(w.yearHigh)} across the year
      {w.leadDays ? `, lowest when booked ${w.leadDays[0]} to ${w.leadDays[1]} days out` : ''}
      {w.cheapestMonths.length ? `; cheapest months to fly ${monthsText(w.cheapestMonths)}` : ''}.
      Fare history, not a quote
      {FARES_META.checkedOn ? `, read ${longDate(FARES_META.checkedOn)}` : ''}.
    </p>
  )
}
