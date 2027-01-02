import React, { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { siteUrl } from './utils/site.js'
import { Link } from 'react-router-dom'
import { Nav } from './App'
import Footer from './Footer'
import { PLANS, CLUB } from './utils/catalogue.js'
import { useCatalogue } from './useCatalogue.js'
import { PlanCard, CatalogueNote } from './PlanCards'
import './PricingPage.css'

/* /pricing: what a plan costs and what is in it.
 *
 * Built Dec 28 2026 for the Jan 1 2027 launch. The four plan lengths and the
 * two Club years are sold through Stripe Checkout; this page reads their prices
 * from /api/checkout and never types one. What each plan includes is the
 * founders' decision of Dec 26 and is written here in plain sentences.
 *
 * ⛔ Copy rules: no cost claim, no price in code, no count typed from the data, no
 * promise of a turnaround we have not set. We never hold travel money. */

const INCLUDED = [
  [
    'Any group up to six people, one rate',
    'A plan is priced by trip length, not by head. Six friends pay the same as two.',
  ],
  [
    'A founder plans it with you',
    'You tell us who is going, the budget and what the group wants out of it. A founder reads it all and emails you any questions before the research starts. Rather talk? Ask for a call.',
  ],
  [
    'A researched plan built for that group and budget',
    'Where to stay, what to book ahead, what to do each day and what to skip, with the source shown beside every fact so you can check it yourself.',
  ],
  ['One round of changes', 'Read it, tell us what to move, and we revise it once.'],
  [
    'A re-check ten days before departure',
    'Opening hours, closures, events and anything else that can move. You leave with the plan as it stands that week.',
  ],
  [
    'You book everything yourself',
    'The plan tells you what to book and where. We never hold travel money and we never take a booking.',
  ],
]

const CLUB_YEAR = [
  [
    'A year of plans',
    'Three or six trips, each up to two weeks, built the same way as a single plan and re-checked before departure.',
  ],
  [
    'A monthly note on what to book now',
    'The deadlines and sales that matter for the trips you have told us about, once a month.',
  ],
  [
    'Points and miles notes',
    'Which programmes serve where you are going and how to use what you already hold. Facts and options, never a recommendation to open a card.',
  ],
  [
    'Replies within two business days',
    'A question about any of your trips gets a founder reply inside two business days.',
  ],
  [
    'The six-trip year starts with a planning session',
    'At the start of the year we lay out the trips ahead with you, by email or on a call, so the research can start early.',
  ],
  [
    'Your year starts with your first trip',
    'Membership runs from the day your first trip begins. Cancel any time: a full refund in the first 14 days, or until your first plan is delivered.',
  ],
  [
    'It renews until you cancel',
    'The card is charged when you join and again each year on that date. We write to you before it renews, and one email cancels it.',
  ],
]

const FAQ = [
  [
    'Do you book for us?',
    'No. The plan tells you exactly what to book and where, and you book it directly with the hotel, airline or operator. We never hold travel money.',
  ],
  [
    'Who is a plan for?',
    'Groups of up to six people travelling together: friends, couples, families. One plan covers the whole group at one rate.',
  ],
  [
    'What if our trip is longer than two weeks?',
    'Choose Longer. Trips of seventeen nights and up are quoted per trip once a founder has your details, starting from the Longer price above.',
  ],
  [
    'What if we take more trips than our Club year covers?',
    'Extra plans beyond your Club count are sold at the member rate.',
  ],
  [
    'What is the refund policy?',
    'A single plan is refunded in full if you cancel before we start the research, and we email you the day we start. Club membership can be cancelled at any time, with a full refund in the first 14 days or until your first plan is delivered. The refund page has the full policy, and brady@ladstravel.com answers anything it does not cover.',
  ],
]

function Rows({ rows }) {
  return (
    <dl className="pr-rows">
      {rows.map(([h, b]) => (
        <div className="pr-row" key={h}>
          <dt>{h}</dt>
          <dd>{b}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function PricingPage() {
  const { phase, byKey } = useCatalogue()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Pricing | The Lads Travel Co.</title>
        <meta
          name="description"
          content="What a researched trip plan costs, by trip length, and what the Lads Travel Club includes. Any group up to six people, one rate. You book everything yourself."
        />
        <link rel="canonical" href={siteUrl('/pricing')} />
        <meta property="og:title" content="Pricing | The Lads Travel Co." />
        <meta
          property="og:description"
          content="Trip plans by length and two Travel Club years. Any group up to six people, one rate."
        />
        <meta property="og:url" content={siteUrl('/pricing')} />
        <meta property="og:type" content="website" />
      </Helmet>

      <Nav scrolled={true} />

      <main className="pr">
        <section className="pr-hero">
          <p className="pr-eyebrow">Pricing</p>
          <h1 className="pr-title">
            One rate for the group, <em>priced by the length of the trip.</em>
          </h1>
          <p className="pr-lede">
            Pick the plan that fits how long you are away. Every plan includes a founder working
            from your answers, the researched plan, one round of changes and a re-check before you
            go.
          </p>
        </section>

        <section className="pr-section" aria-labelledby="pr-plans-h">
          <h2 id="pr-plans-h" className="pr-h2">
            Trip plans
          </h2>
          <CatalogueNote phase={phase} />
          <div className="pc-grid">
            {PLANS.map((plan) => (
              <PlanCard key={plan.key} plan={plan} item={byKey[plan.key]} source="pricing" />
            ))}
          </div>
        </section>

        <section className="pr-section" aria-labelledby="pr-club-h">
          <h2 id="pr-club-h" className="pr-h2">
            The Lads Travel Club
          </h2>
          <p className="pr-sub">
            For people who take more than one trip a year. A year of plans from founders who know
            your group. <Link to="/club">About the Club</Link>
          </p>
          <div className="pc-grid pc-grid--two">
            {CLUB.map((plan) => (
              <PlanCard
                key={plan.key}
                plan={plan}
                item={byKey[plan.key]}
                source="pricing"
                eyebrow="Club, one year"
              />
            ))}
          </div>
        </section>

        <section className="pr-section" aria-labelledby="pr-included-h">
          <h2 id="pr-included-h" className="pr-h2">
            What is in every plan
          </h2>
          <Rows rows={INCLUDED} />
        </section>

        <section className="pr-section" aria-labelledby="pr-year-h">
          <h2 id="pr-year-h" className="pr-h2">
            How a Club year runs
          </h2>
          <Rows rows={CLUB_YEAR} />
        </section>

        <section className="pr-section" aria-labelledby="pr-faq-h">
          <h2 id="pr-faq-h" className="pr-h2">
            Questions
          </h2>
          <div className="pr-faq">
            {FAQ.map(([q, a]) => (
              <details className="pr-q" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="pr-section pr-close">
          <p className="pr-close-text">
            Not sure which fits? <Link to="/plan-your-trip">Tell us about the trip</Link> and a
            founder will say which plan it needs.
          </p>
        </section>
      </main>

      <Footer />
    </>
  )
}
