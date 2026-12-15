/* Shared by /bucket-list and /2027: the trip card, its labels and date helpers.
 * Every trip comes from src/data/bucketList.js (GENERATED). Nothing here is typed from memory. */
import React from 'react'
import { Link } from 'react-router-dom'
import { eventStatus } from './utils/events'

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
        <Link to="/plan-your-trip" className="bl-plan">
          Plan this trip
        </Link>
      </div>
    </article>
  )
}
