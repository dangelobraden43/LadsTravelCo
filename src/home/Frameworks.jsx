import React from 'react'
import { Link } from 'react-router-dom'
import { IMAGES } from '../images-paths'
import { SPOTS_BY_FRAMEWORK } from '../utils/siteStats.js'

/* Three real frameworks, so a visitor sees what they would receive.
 * The counts come from the build-time walk (SPOTS_BY_FRAMEWORK), which
 * replaces the old dynamic-import-and-count with a fallback number. */
const FEATURED = [
  {
    slug: 'dublin',
    name: 'Dublin',
    region: 'Ireland · Dublin and Galway',
    lede: 'A week of pubs, cliffs and the west coast. Both founders have been.',
    img: IMAGES.cliffs,
  },
  {
    slug: 'spain',
    name: 'Spain',
    region: 'Barcelona and Madrid',
    lede: 'Two cities, one framework. Brady lived in Barcelona for a semester.',
    img: IMAGES.sagrada,
  },
  {
    slug: 'rome',
    name: 'Rome',
    region: 'Italy · five days',
    lede: 'Five days that reveal themselves slowly, with the queues planned around.',
    img: IMAGES.colosseum,
  },
]

export default function Frameworks() {
  return (
    <section className="hm-sec" aria-labelledby="hm-fw">
      <div className="hm-wrap">
        <div className="hm-sec-head">
          <div>
            <p className="hm-k">Example frameworks</p>
            <h2 className="hm-h2" id="hm-fw">
              What a framework looks like.
            </h2>
            <p className="hm-lede">
              Every place in a framework is either from one of our own trips or found through
              research, and the page says which. These three are from our trips.
            </p>
          </div>
          <Link className="hm-more" to="/global">
            All destinations
          </Link>
        </div>
        <div className="hm-cards">
          {FEATURED.map((c) => (
            <Link className="hm-card" to={`/${c.slug}`} key={c.slug}>
              <img src={c.img} alt={`${c.name}: a photograph from our trip`} loading="lazy" />
              <div className="hm-card-shade" aria-hidden="true" />
              <div className="hm-card-body">
                <div className="hm-card-tier">
                  FROM OUR TRIPS · {SPOTS_BY_FRAMEWORK[c.slug]} PLACES
                </div>
                <h3>{c.name}</h3>
                <div className="hm-card-region">{c.region}</div>
                <p className="hm-card-lede">{c.lede}</p>
                <div className="hm-card-cta">OPEN FRAMEWORK &rarr;</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
