import React, { useState, useEffect, useRef, Suspense, lazy } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Nav } from './App'
import PhotoStrip from './PhotoStrip'
import Footer from './Footer'
import { Helmet } from 'react-helmet-async'
import { siteUrl } from './utils/site.js'
import { IMAGES, NEW_IMAGES, BATCH3_IMAGES, HERO_IMAGES, HEIC_HERO_IMAGES } from './images-paths'
import { gsap } from './utils/animations'
import CloudImage from './CloudImage'
import Splitting from 'splitting'
import 'splitting/dist/splitting.css'
import {
  TOTAL_SPOTS,
  SPOTS_BY_FRAMEWORK,
  VALIDATED_CITIES,
  COUNTRIES,
  CONTINENTS,
} from './utils/siteStats.js'

/* The globe lived on the homepage until Dec 14 2026. It belongs with the
   destinations: pins are the frameworks, and a click goes to one. */
const Globe = lazy(() => import('./Globe'))

/* No `spots` field here on purpose. Each of these nine carried a hardcoded
 * count and seven of the nine had gone stale - Rome read 25 against 27, Spain
 * 30 against 38, Poland 12 against 15. The count is now read from
 * SPOTS_BY_FRAMEWORK, which the build walks out of the data files. */
const DESTINATIONS = [
  {
    name: 'Dublin',
    slug: 'dublin',
    line: 'Every pub worth going to and the ones worth skipping.',
    photo: IMAGES.cliffs,
  },
  {
    name: 'Rome',
    slug: 'rome',
    line: 'The aperitivo strategy that saves you $40 a night.',
    photo: IMAGES.colosseum,
  },
  {
    name: 'Spain',
    slug: 'spain',
    line: 'Two cities, one framework. Barcelona meets Madrid.',
    photo: NEW_IMAGES.sagradaSunset,
  },
  {
    name: 'Australia',
    slug: 'australia',
    line: 'Sydney, Tasmania, the coast. Where we studied abroad.',
    photo: IMAGES.opera,
  },
  {
    name: 'Iceland',
    slug: 'iceland',
    line: 'Ring Road logistics nobody else will tell you.',
    photo: IMAGES.iceland,
  },
  {
    name: 'Prague',
    slug: 'prague',
    line: 'The cheapest great city in Europe.',
    photo: IMAGES.stvitus,
  },
  {
    name: 'Vienna',
    slug: 'vienna',
    line: 'Coffee houses, palaces, and Klimt. The grand one.',
    photo: HERO_IMAGES.schonbrunnPalaceGardensVienna,
  },
  {
    name: 'Munich',
    slug: 'munich',
    line: 'Oktoberfest done right.',
    photo: BATCH3_IMAGES.munichMarienplatz,
  },
  /* Poland left this list Dec 1 2026 (Brady: "we haven't been"); /poland stays reachable as a
   * researched framework. Peru joined the same day: it had been live since Sept 8 and never listed. */
  {
    name: 'Peru',
    slug: 'peru',
    line: 'Lima to the Salkantay to Machu Picchu. Four ways in, compared.',
    cloud: 'peru/machu-picchu-huayna-mist',
    cloudAlt: 'Machu Picchu on its ridge with Huayna Picchu rising behind it',
  },
]

const strip2 = [
  BATCH3_IMAGES.dresdenFrauenkirche,
  BATCH3_IMAGES.galwayChristmas,
  IMAGES.pragueAerial,
  BATCH3_IMAGES.templeBarDublin,
  NEW_IMAGES.sistineChapel,
]

function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('visible')
          obs.unobserve(el)
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}
function Reveal({ children, style = {}, delay = 0, type = 'up' }) {
  const ref = useReveal()
  const cls =
    type === 'up'
      ? 'reveal'
      : type === 'fade'
        ? 'reveal-fade'
        : type === 'scale'
          ? 'reveal-scale'
          : 'reveal'
  const s = delay ? { ...style, transitionDelay: `${delay}ms` } : style
  return (
    <div ref={ref} className={cls} style={s}>
      {children}
    </div>
  )
}

/* ===== SPLIT-SCREEN THEATER ===== */
function DestinationTheater() {
  const navigate = useNavigate()
  const [active, setActive] = useState(0)
  const [photoOpacity, setPhotoOpacity] = useState(1)
  const nameRefs = useRef([])

  // Splitting.js on destination names
  useEffect(() => {
    nameRefs.current.forEach((el) => {
      if (el && !el.dataset.split) {
        Splitting({ target: el, by: 'chars' })
        el.dataset.split = 'true'
        const chars = el.querySelectorAll('.char')
        gsap.fromTo(
          chars,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
            stagger: 0.02,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }
        )
      }
    })
  }, [])

  const handleHover = (i) => {
    if (i === active) return
    setPhotoOpacity(0)
    setTimeout(() => {
      setActive(i)
      setPhotoOpacity(1)
    }, 200)
  }

  return (
    <div className="explore-theater">
      {/* Left: editorial list */}
      <div className="explore-list">
        {DESTINATIONS.map((d, i) => (
          <div
            key={d.slug}
            className={`explore-row${active === i ? ' active' : ''}`}
            onMouseEnter={() => handleHover(i)}
            onClick={() => navigate('/' + d.slug)}
          >
            <div className="explore-row-num">{String(i + 1).padStart(2, '0')}</div>
            <div className="explore-row-content">
              <div
                className="explore-row-name"
                ref={(el) => (nameRefs.current[i] = el)}
                data-splitting=""
              >
                {d.name}
              </div>
              <div className="explore-row-line">{d.line}</div>
              <div className="explore-row-meta">
                <span className="explore-row-spots">{SPOTS_BY_FRAMEWORK[d.slug]} spots</span>
                <span className="explore-row-arrow">&rarr;</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Right: photo panel */}
      <div className="explore-photo-panel">
        <div className="explore-photo-inner" style={{ opacity: photoOpacity }}>
          {DESTINATIONS[active].cloud ? (
            <CloudImage
              id={DESTINATIONS[active].cloud}
              alt={DESTINATIONS[active].cloudAlt}
              width={1920}
              height={2560}
              sizes="50vw"
              objectPosition="center 42%"
            />
          ) : (
            <img src={DESTINATIONS[active].photo} alt={DESTINATIONS[active].name} loading="eager" />
          )}
        </div>
        <div className="explore-photo-overlay" />
        <div className="explore-photo-label">
          <span className="explore-photo-count">
            {SPOTS_BY_FRAMEWORK[DESTINATIONS[active].slug]}
          </span>
          <span className="explore-photo-word">places</span>
        </div>
      </div>
    </div>
  )
}

export default function ExplorePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Destinations | The Lads Travel Co.</title>
        <meta
          name="description"
          content="Every destination we have a framework for, on one globe and one list. Places we have been are marked; so are researched ones. Pick a place and tell us about your group."
        />
        <link rel="canonical" href={siteUrl('/global')} />
        <meta property="og:url" content={siteUrl('/global')} />
      </Helmet>
      <Nav scrolled={true} />
      <div style={{ background: '#141210', minHeight: '100vh' }}>
        {/* ===== HERO HEADER ===== */}
        <div
          style={{
            position: 'relative',
            height: '50vh',
            minHeight: 360,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <img
            src={IMAGES.montserrat}
            alt="The serrated peaks of Montserrat above Catalonia"
            loading="eager"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,18,16,0.6)' }} />
          <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 32px' }}>
            <Reveal>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 4,
                  color: '#b8886e',
                  marginBottom: 16,
                }}
              >
                Destinations
              </div>
              <h1
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: 'clamp(36px, 6vw, 64px)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: '#e8dcc8',
                  lineHeight: 1.1,
                  marginBottom: 12,
                }}
              >
                Where do you want to go?
              </h1>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#8a8070' }}>
                {TOTAL_SPOTS} places &middot; {VALIDATED_CITIES} cities &middot; {COUNTRIES}{' '}
                countries &middot; {CONTINENTS} continents
              </p>
            </Reveal>
          </div>
        </div>

        {/* ===== SPLIT-SCREEN DESTINATIONS ===== */}
        <DestinationTheater />

        {/* ===== PHOTO STRIP 2 ===== */}
        <PhotoStrip images={strip2} height={200} />

        {/* ===== THE GLOBE (moved here from the homepage Dec 14 2026) ===== */}
        <section style={{ padding: '72px 0 24px', textAlign: 'center' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
            <h2
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)',
                fontWeight: 400,
                color: '#e8dcc8',
                margin: '0 0 10px',
              }}
            >
              Everywhere we cover, on one globe.
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                color: '#8a8070',
                margin: '0 0 24px',
              }}
            >
              Gold pins are places we have been. Copper pins are researched. Click one to open it.
            </p>
            <Suspense
              fallback={
                <div
                  style={{
                    height: '50vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    color: '#8a8070',
                  }}
                >
                  Loading the globe
                </div>
              }
            >
              <Globe />
            </Suspense>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding: '48px 32px 72px',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)',
              fontWeight: 400,
              color: '#e8dcc8',
              margin: '0 0 14px',
            }}
          >
            Somewhere not on the list?
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 16,
              lineHeight: 1.65,
              color: '#b8ad9a',
              margin: '0 0 28px',
            }}
          >
            We plan trips to places we have not published a framework for. Tell us where, who is
            going and what you want to spend, and we come back with what it would take.
          </p>
          <Link
            to="/plan-your-trip"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: 48,
              padding: '0 26px',
              borderRadius: 999,
              background: '#d4a843',
              color: '#141210',
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Plan my trip
          </Link>
        </section>

        <div
          style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px 60px', textAlign: 'center' }}
        >
          <Link
            to="/"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              color: '#b8ad9a',
              textDecoration: 'none',
              letterSpacing: 1,
            }}
          >
            &larr; Back home
          </Link>
        </div>
      </div>

      <style>{`
        .explore-theater {
          display: flex;
          min-height: 80vh;
          position: relative;
        }
        .explore-list {
          flex: 0 0 55%;
          padding: 40px 0 40px 40px;
          position: relative;
          z-index: 2;
        }
        .explore-photo-panel {
          flex: 0 0 45%;
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
        }
        .explore-photo-inner {
          width: 100%;
          height: 100%;
          transition: opacity 0.3s ease;
        }
        .explore-photo-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .explore-photo-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, #141210 0%, transparent 30%);
          pointer-events: none;
        }
        .explore-photo-label {
          position: absolute;
          bottom: 48px;
          right: 48px;
          text-align: right;
          pointer-events: none;
        }
        .explore-photo-count {
          display: block;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 64px;
          font-weight: 700;
          color: #d4a843;
          line-height: 1;
        }
        .explore-photo-word {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: 3px;
          color: #8a8070;
          text-transform: uppercase;
        }

        .explore-row {
          display: flex;
          gap: 20px;
          padding: 24px 32px 24px 0;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }
        .explore-row::before {
          content: '';
          position: absolute;
          left: -40px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: transparent;
          transition: background 0.3s;
        }
        .explore-row.active::before {
          background: #d4a843;
        }
        .explore-row:hover {
          background: rgba(255,255,255,0.02);
        }
        .explore-row-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: #5a5550;
          padding-top: 8px;
          min-width: 28px;
          transition: color 0.3s;
        }
        .explore-row.active .explore-row-num {
          color: #d4a843;
        }
        .explore-row-content { flex: 1; }
        .explore-row-name {
          font-family: 'Fraunces', serif;
          font-size: clamp(28px, 4vw, 42px);
          font-style: italic;
          font-weight: 400;
          color: #5a5550;
          line-height: 1.1;
          margin-bottom: 6px;
          transition: color 0.3s;
        }
        .explore-row.active .explore-row-name {
          color: #e8dcc8;
        }
        .explore-row-line {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #5a5550;
          line-height: 1.5;
          max-width: 400px;
          transition: color 0.3s;
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, color 0.3s, opacity 0.3s;
          opacity: 0;
        }
        .explore-row.active .explore-row-line {
          color: #b8ad9a;
          max-height: 60px;
          opacity: 1;
        }
        .explore-row-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 8px;
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.4s ease, opacity 0.3s;
        }
        .explore-row.active .explore-row-meta {
          max-height: 40px;
          opacity: 1;
        }
        .explore-row-spots {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: 1px;
          color: #d4a843;
          padding: 3px 10px;
          border: 1px solid rgba(212,168,67,0.3);
          border-radius: 12px;
        }
        .explore-row-arrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 14px;
          color: #d4a843;
          transition: transform 0.2s;
        }
        .explore-row:hover .explore-row-arrow {
          transform: translateX(4px);
        }

        /* Splitting.js character styling */
        .explore-row-name .char {
          display: inline-block;
        }

        @media(max-width: 768px) {
          .explore-theater {
            flex-direction: column;
          }
          .explore-list {
            flex: none;
            padding: 24px 24px;
          }
          .explore-photo-panel {
            display: none;
          }
          .explore-row-name {
            font-size: 28px;
          }
          .explore-row-line {
            max-height: 60px !important;
            opacity: 1 !important;
            color: #b8ad9a !important;
          }
          .explore-row-meta {
            max-height: 40px !important;
            opacity: 1 !important;
          }
        }
      `}</style>
      <Footer />
    </>
  )
}
