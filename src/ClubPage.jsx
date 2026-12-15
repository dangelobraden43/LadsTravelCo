import React, { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Nav } from './App'
import Footer from './Footer'
import EarlyAccess from './EarlyAccess'
import { LAUNCH_LABEL } from './utils/launch.js'

/* /club — the Lads Travel Club.
 *
 * Was /join (Sept 17 – Dec 14 2026). Brady, Dec 14: the Club has no cap and no
 * founding tier. What the Club includes and what it costs are founder
 * decisions still being made, so this page says what we are building and
 * collects interest; it promises nothing and prices nothing.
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

export default function ClubPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>The Lads Travel Club | The Lads Travel Co.</title>
        <meta
          name="description"
          content={`A membership for people who take more than one trip a year: a plan for each trip, the deals and timing research we already do, and founders who know your group. Opens ${LAUNCH_LABEL}.`}
        />
        <link rel="canonical" href="https://ladstravel.com/club" />
        <meta property="og:title" content="The Lads Travel Club" />
        <meta
          property="og:description"
          content={`Opens ${LAUNCH_LABEL}. Leave your email and hear what it includes first.`}
        />
        <meta property="og:url" content="https://ladstravel.com/club" />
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
            The Lads Travel Club opens {LAUNCH_LABEL}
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

        <section
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            padding: '20px clamp(16px, 4vw, 32px) 0',
          }}
        >
          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              fontWeight: 400,
              color: '#e8dcc8',
              margin: '0 0 24px',
            }}
          >
            What we are building for members
          </h2>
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
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              lineHeight: 1.65,
              color: '#8a8070',
              maxWidth: '64ch',
              margin: '24px 0 0',
            }}
          >
            Membership terms and what it costs are being finalised and will be published before it
            opens. Nothing on this page is a sale or a reservation. If you have one trip to plan
            now,{' '}
            <Link to="/plan-your-trip" style={{ color: '#d4a843' }}>
              start with that
            </Link>
            .
          </p>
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
