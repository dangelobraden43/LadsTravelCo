import React from 'react'
import { track } from '../utils/track.js'

export default function Closing({ onPlan }) {
  return (
    <section className="hm-sec hm-close" aria-labelledby="hm-closing">
      <div className="hm-wrap">
        <h2 className="hm-h2" id="hm-closing">
          Where are you thinking about going?
        </h2>
        <p className="hm-lede" style={{ marginBottom: 28 }}>
          Tell us who is going, when, and what you want to spend. We come back with what it would
          take to plan it.
        </p>
        <div className="hm-actions">
          <button
            type="button"
            className="hm-btn hm-btn--gold"
            onClick={() => {
              track('plan_click', { source: 'closing' })
              onPlan()
            }}
          >
            Start planning your trip
          </button>
        </div>
        <p className="hm-close-mail">
          Prefer email? <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a>
        </p>
      </div>
    </section>
  )
}
