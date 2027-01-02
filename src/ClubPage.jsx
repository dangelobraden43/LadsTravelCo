import React, { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { siteUrl } from './utils/site.js'
import { Link } from 'react-router-dom'
import { Nav } from './App'
import Footer from './Footer'
import EarlyAccess from './EarlyAccess'
import { LAUNCH_LABEL, isLaunched } from './utils/launch.js'
import { CLUB } from './utils/catalogue.js'
import { useCatalogue } from './useCatalogue.js'
import { PlanCard, CatalogueNote } from './PlanCards'

/* /club — the Lads Travel Club.
 *
 * Was /join (Sept 17 – Dec 14 2026). Brady, Dec 14: the Club has no cap and no
 * founding tier.
 *
 * Dec 28 2026: the page reads isLaunched(). Before launch day it says what we
 * are building and collects interest, promising and pricing nothing. From
 * launch day it shows the two Club years with their prices from the catalogue
 * (never typed here) and a Buy button, and the interest list stays as the way
 * to hear member news. No deploy is needed on the day.
 *
 * ⛔ Copy rules at the top of EarlyAccess.jsx apply here word for word. */

const BUILDING = [
  [
    'Plans for every trip you take',
    'Members tell us about each trip as it comes up and get a framework built for that group and that budget, rather than starting from zero each time.',
  ],
  [
    'The deals and timing research we already do',
    'We track sales, travel windows and booking deadlines all year. Members hear about the ones that fit the trips they have told us about.',
  ],
  [
    'Points and miles, worked out for your trips',
    'Which programmes serve where you are going and how to use what you already hold. Facts and options, never a recommendation to open anything.',
  ],
  [
    'A person who knows your group',
    'The same two founders read every plan. Over a few trips we learn what your group likes and what it skips, and the plans get sharper.',
  ],
]

const WRAP = { maxWidth: 1100, margin: '0 auto', padding: '20px clamp(16px, 4vw, 32px) 0' }
const H2 = {
  fontFamily: "'Fraunces', serif",
  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
  fontWeight: 400,
  color: '#e8dcc8',
  margin: '0 0 24px',
}
const NOTE = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 14,
  lineHeight: 1.65,
  color: '#8a8070',
  maxWidth: '64ch',
  margin: '24px 0 0',
}

function ClubOffer() {
  const { phase, byKey } = useCatalogue()
  return (
    <section style={WRAP} aria-labelledby="clubJoinHeading">
      <h2 id="clubJoinHeading" style={H2}>
        Join the Club
      </h2>
      <CatalogueNote phase={phase} />
      <div className="pc-grid pc-grid--two">
        {CLUB.map((plan) => (
          <PlanCard
            key={plan.key}
            plan={plan}
            item={byKey[plan.key]}
            source="club"
            eyebrow="Club, one year"
          />
        ))}
      </div>
      <p style={NOTE}>
        Your year starts the day your first trip begins. Cancel any time, with a full refund in the
        first 14 days or until your first plan is delivered. Membership renews each year on the date
        you joined until you cancel, and we write to you first. Every plan, and what else a year
        includes, is on the{' '}
        <Link to="/pricing" style={{ color: '#d4a843' }}>
          pricing page
        </Link>
        .
      </p>
    </section>
  )
}

export default function ClubPage() {
  const live = isLaunched()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const description = live
    ? 'A membership for people who take more than one trip a year: a plan for each trip, the deals and timing research we already do, and founders who know your group. Open now.'
    : `A membership for people who take more than one trip a year: a plan for each trip, the deals and timing research we already do, and founders who know your group. Opens ${LAUNCH_LABEL}.`
  const ogDescription = live
    ? 'Open now. Three or six trips a year, planned and re-checked by the founders.'
    : `Opens ${LAUNCH_LABEL}. Leave your email and hear what it includes first.`

  return (
    <>
      <Helmet>
        <title>The Lads Travel Club | The Lads Travel Co.</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={siteUrl('/club')} />
        <meta property="og:title" content="The Lads Travel Club" />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:url" content={siteUrl('/club')} />
        <meta property="og:type" content="website" />
      </Helmet>

      <Nav scrolled={true} />

      <div style={{ background: '#141210', minHeight: '100vh', paddingTop: 80 }}>
        <section
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            padding: 'clamp(48px, 7vw, 88px) clamp(16px, 4vw, 32px) 20px',
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              color: '#b8886e',
              margin: '0 0 14px',
            }}
          >
            {live ? 'The Lads Travel Club is open' : `The Lads Travel Club opens ${LAUNCH_LABEL}`}
          </p>
          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(2.3rem, 5.5vw, 3.9rem)',
              fontWeight: 400,
              color: '#e8dcc8',
              lineHeight: 1.08,
              margin: '0 0 18px',
              maxWidth: '18ch',
              textWrap: 'balance',
            }}
          >
            For people who take <em>more than one trip a year.</em>
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 17,
              lineHeight: 1.7,
              color: '#b8ad9a',
              maxWidth: '60ch',
              margin: 0,
            }}
          >
            One trip is a project. Three a year is a habit, and a habit deserves someone who already
            knows your group. The Club is the membership version of what we do: the research, the
            checking and the planning, for every trip you take, from people who remember the last
            one.
          </p>
        </section>

        {live && <ClubOffer />}

        <section style={WRAP}>
          <h2 style={H2}>{live ? 'What members get' : 'What we are building for members'}</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 20,
            }}
          >
            {BUILDING.map(([h, b]) => (
              <div
                key={h}
                style={{
                  background: '#1c1915',
                  border: '1px solid rgba(232,220,200,0.10)',
                  borderRadius: 16,
                  padding: '22px 24px',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Fraunces', serif",
                    fontSize: 20,
                    fontWeight: 500,
                    color: '#e8dcc8',
                    marginBottom: 10,
                    lineHeight: 1.2,
                  }}
                >
                  {h}
                </div>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: '#b8ad9a',
                    margin: 0,
                  }}
                >
                  {b}
                </p>
              </div>
            ))}
          </div>
          {live ? (
            <p style={NOTE}>
              Single trips are sold by length on the{' '}
              <Link to="/pricing" style={{ color: '#d4a843' }}>
                pricing page
              </Link>
              . If you have one trip to plan now,{' '}
              <Link to="/plan-your-trip" style={{ color: '#d4a843' }}>
                start with that
              </Link>
              .
            </p>
          ) : (
            <p style={NOTE}>
              Membership terms and what it costs are being finalised and will be published before it
              opens. Nothing on this page is a sale or a reservation. If you have one trip to plan
              now,{' '}
              <Link to="/plan-your-trip" style={{ color: '#d4a843' }}>
                start with that
              </Link>
              .
            </p>
          )}
        </section>

        <section
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            padding: '48px clamp(16px, 4vw, 32px) clamp(56px, 8vw, 96px)',
          }}
        >
          <EarlyAccess variant="full" source="/club" />
        </section>
      </div>

      <Footer />
    </>
  )
}
