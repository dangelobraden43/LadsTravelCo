import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { IMAGES, NEW_IMAGES, BATCH3_IMAGES, BATCH4_IMAGES, HEIC_HERO_IMAGES } from './images-paths'
import './LadsSection.css'
import CloudImage from './CloudImage'

/* THE TEAM PAGE BODY (/lads).
 *
 * Dec 14 2026: the Formspree inquiry form and the Cal.com "Book a Call" button
 * came off. Both were a second, disconnected way to reach us that bypassed the
 * quiz and its Airtable record; the Cal embed also loaded a third-party script
 * on every page of the site for that one button. Trips now go through
 * /plan-your-trip, and the page ends on that. The Poland row left the timeline
 * on the same day (the trip did not happen). */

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
    type === 'fade'
      ? 'reveal-fade'
      : type === 'scale'
        ? 'reveal-scale'
        : type === 'left'
          ? 'reveal-left'
          : 'reveal'
  const s = delay ? { ...style, transitionDelay: `${delay}ms` } : style
  return (
    <div ref={ref} className={cls} style={s}>
      {children}
    </div>
  )
}

/* A founder card takes either a bundled image (`img`) or a Cloudinary asset
 * (`cloud`, served through CloudImage so it adds nothing to `dist`). Brady's
 * card moved to the Salkantay pass frame on Dec 25 2026 at his request: the
 * surf-camp photo it replaced had eight people in it. */
const FOUNDERS = [
  {
    name: 'Brady',
    role: 'Builder / Data Science',
    cloud: {
      id: 'peru/salkantay-pass-brady',
      alt: 'Brady standing on a boulder at the Salkantay pass, arms out, cloud moving through the peaks behind him',
      width: 3024,
      height: 4032,
    },
  },
  { name: 'Dawson', role: 'Analytics / Firsthand Knowledge', img: IMAGES.stoutie },
]

const TIMELINE = [
  { year: '2024', event: 'Sydney study abroad (6 weeks)', milestone: true },
  { year: '2024', event: 'Europe summer — Rome, Barcelona, Prague, Vienna', milestone: false },
  { year: '2024', event: 'Iceland Ring Road (Dawson)', milestone: false },
  { year: '2025', event: 'Barcelona study abroad (Brady)', milestone: true },
  { year: '2026', event: 'Site launches. Peru trip (May). Ford starts.', milestone: true },
  { year: '2027', event: 'M.S. graduation. Paid planning launches.', milestone: true },
]

const GALLERY_IMAGES = [
  { src: NEW_IMAGES.pragueOldTown, alt: 'Lads in Prague Old Town' },
  { src: BATCH3_IMAGES.bradyStPeters, alt: "St Peter's Basilica, Rome" },
  { src: NEW_IMAGES.galwayGuinness, alt: 'Lads with Guinness Galway' },
  { src: BATCH3_IMAGES.kangarooFeeding, alt: 'Feeding a kangaroo' },
  { src: NEW_IMAGES.surfGroup, alt: 'Surf group Australia' },
  { src: BATCH3_IMAGES.munichMarienplatz, alt: 'Brady at Marienplatz Munich' },
  { src: NEW_IMAGES.schonbrunnWalk, alt: 'Walking into Schonbrunn' },
  { src: NEW_IMAGES.mountainOverlook, alt: 'Mountain overlook Costa Rica' },
  { src: BATCH3_IMAGES.hohRainforest, alt: 'Hoh Rainforest Olympic' },
  { src: NEW_IMAGES.pilsnerUrquell, alt: 'Pilsner Urquell brewery' },
  { src: BATCH3_IMAGES.rockPoolSwim, alt: 'Rock pool swim Australia' },
  { src: NEW_IMAGES.glendalough, alt: 'Glendalough Ireland' },
  { src: BATCH4_IMAGES.barcelona_IMG_0393, alt: 'Barcelona street life' },
  { src: HEIC_HERO_IMAGES.heicHiking_IMG_4327, alt: 'Mountain summit trail' },
]

export default function LadsSection() {
  return (
    <div className="lads-root">
      <section className="lads-founders-section">
        <div className="lads-inner">
          <div className="lads-founders-grid">
            {FOUNDERS.map((f, fi) => (
              <Reveal key={f.name} delay={fi * 150} type="scale">
                <div className="lads-founder">
                  <div className="lads-founder-photo">
                    {f.cloud ? (
                      <CloudImage
                        id={f.cloud.id}
                        alt={f.cloud.alt}
                        width={f.cloud.width}
                        height={f.cloud.height}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    ) : (
                      <img src={f.img} alt={f.name} />
                    )}
                    <div className="lads-founder-photo-overlay" />
                    <div className="lads-founder-photo-info">
                      <div className="lads-founder-name">{f.name}</div>
                      <div className="lads-founder-role">{f.role}</div>
                    </div>
                  </div>
                  {/* Founder credential lists removed Sept 8 2026 on Brady's
                      instruction ("the bios dont need to be on there for now"). */}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="lads-partners-section">
        <div className="lads-inner">
          <Reveal type="fade">
            <div className="lads-partners-block">
              <div className="lads-partners-eyebrow">PARTNERS</div>
              <div className="lads-partners-name">
                Jordi <span className="lads-partners-role">&middot; Barcelona Tour Guide</span>
              </div>
              <p className="lads-partners-body">
                Jordi runs tours in Barcelona. He&rsquo;s the Lads&rsquo; first international
                partner &mdash; when our clients head to Spain, he&rsquo;s who we point them to.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="lads-gallery">
        {GALLERY_IMAGES.map((img, i) => (
          <div key={i} className="lads-gallery-item">
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}
      </div>

      <section className="lads-timeline-section">
        <div className="lads-inner">
          <Reveal>
            <h3 className="lads-section-heading">How We Got Here</h3>
          </Reveal>
          <div className="lads-timeline">
            {TIMELINE.map((t, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="lads-timeline-item">
                  <div className={`lads-timeline-dot ${t.milestone ? 'milestone' : ''}`} />
                  <div className="lads-timeline-year">{t.year}</div>
                  <div className="lads-timeline-event">{t.event}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className="lads-study-abroad">
              Brady spent two years as a peer advisor at GVSU&rsquo;s Padnos International Center.
              If you&rsquo;re heading overseas through a university program, we&rsquo;ve done this
              job before.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="lads-call-section">
        <div className="lads-inner" style={{ textAlign: 'center' }}>
          <Reveal type="fade">
            <h3 className="lads-call-heading">Planning a trip?</h3>
            <p className="lads-call-sub">
              Tell us who is going, when and what you want to spend. It takes about ninety seconds
              and one of us reads every answer.
            </p>
            <Link className="lads-call-btn" to="/plan-your-trip">
              Plan my trip
            </Link>
            <p className="lads-form-fallback" style={{ marginTop: 20 }}>
              Or email us directly &mdash;{' '}
              <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a>
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
