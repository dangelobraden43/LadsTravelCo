import React from 'react'
import { TOTAL_SPOTS, VALIDATED_CITIES } from '../utils/siteStats.js'

const POINTS = [
  [
    'Research tailored to your group',
    'Your budget, your dates, your mix of interests. Not a generic itinerary with your name on it.',
  ],
  [
    'Organised, end to end',
    'Flights, where to stay, what to do, where to eat and how to get between them, in one plan.',
  ],
  [
    'Options, not one answer',
    'Where it matters you get the choice, with the trade-offs written down, so the group decides.',
  ],
  [
    'Checked by a person',
    'Every finding is traced to its source and reviewed by our founders before it reaches you.',
  ],
  [
    'You book directly',
    'We do not sell flights, hotels or tickets. You book with the providers yourself and keep control.',
  ],
]

export default function Different() {
  return (
    <section className="hm-sec" aria-labelledby="hm-diff">
      <div className="hm-wrap">
        <p className="hm-k">What makes it different</p>
        <h2 className="hm-h2" id="hm-diff">
          Planning done properly, and handed back to you.
        </h2>
        <ul className="hm-points">
          {POINTS.map(([b, s]) => (
            <li key={b}>
              <b>{b}</b>
              <span>{s}</span>
            </li>
          ))}
        </ul>
        {/* Derived at build from the data files; never typed. */}
        <p className="hm-quiet">
          {TOTAL_SPOTS} places across {VALIDATED_CITIES} cities have been checked in person by a
          founder. Everything else we recommend is researched, and the page says which is which.
        </p>
      </div>
    </section>
  )
}
