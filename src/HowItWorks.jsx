import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { track } from './utils/track.js'
import { useNavigate } from 'react-router-dom'
import { AGENT_ROSTER } from './utils/siteStats.js'
import './HowItWorks.css'

/* HOW IT WORKS — the homepage explanation of the research pipeline.
 *
 * Designed with Brady on Sept 29 2026 (four plain steps, click an icon to go
 * deeper). Replaces the five bare words "Research / Validate / Rate / Build /
 * Deliver" that sat here before.
 *
 * Every specialist name, lane and description is read from the agent files
 * in .claude/agents/ (lads-label, lads-group, lads-summary) through
 * virtual:lads-stats. So is every count: "Twelve" and "thirteenth" are
 * derived, never typed. Add or remove an agent and this section follows. */

const WORDS = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
  'twenty',
]
const ORDINALS = [
  'zeroth',
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
  'eleventh',
  'twelfth',
  'thirteenth',
  'fourteenth',
  'fifteenth',
  'sixteenth',
  'seventeenth',
  'eighteenth',
  'nineteenth',
  'twentieth',
]
const word = (n) => WORDS[n] || String(n)
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)

const LANES = [
  { id: 'where', name: 'Where' },
  { id: 'when', name: 'When' },
  { id: 'move', name: 'Getting there & around' },
  { id: 'money', name: 'Cost & savings' },
  { id: 'before', name: 'Before you go' },
]

const researchers = AGENT_ROSTER.filter((a) => a.group !== 'verify')
const checkers = AGENT_ROSTER.filter((a) => a.group === 'verify')
const N = researchers.length
const checkerOrdinal = ORDINALS[N + 1] || `${N + 1}th`

function Icon({ id }) {
  const paths = {
    brief: (
      <>
        <path d="M4 5h16v11H8l-4 4z" />
        <path d="M8 9h8M8 12h5" />
      </>
    ),
    research: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4.5-4.5" />
        <path d="M8.5 11h5M11 8.5v5" />
      </>
    ),
    verify: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
    plan: (
      <>
        <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z" />
        <path d="M9 4v14M15 6v14" />
      </>
    ),
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[id]}
    </svg>
  )
}

/* Four steps, rewritten Dec 14 2026 to the visitor's journey: tell us, we
 * research and build, you receive the plan, you book it yourself. The research
 * pipeline is still described, one click down, where a curious visitor can
 * read it; it is no longer the headline. */
const STEPS = [
  {
    icon: 'brief',
    title: 'Tell us about your trip',
    more: 'What we ask',
    text: 'Where you want to go, roughly when, who is going and what you want to spend. About ninety seconds.',
  },
  {
    icon: 'research',
    title: 'We research and build your framework',
    more: 'How the research works',
    text: `${cap(word(N))} research specialists cover flights, places to stay, getting around, costs, timing and deals. An independent fact-check confirms each finding against its source.`,
  },
  {
    icon: 'plan',
    title: 'You receive your plan',
    more: 'What you receive',
    text: 'A day-by-day framework with budget ranges, booking deadlines and the savings we found, reviewed by our founders before it reaches you.',
  },
  {
    icon: 'verify',
    title: 'You book it yourself',
    more: 'Why we work this way',
    text: 'We do not sell flights, hotels or tickets. You book directly with the airlines, hotels and operators, with every link and deadline in hand.',
  },
]

function Detail({ i, onPlan }) {
  const [agent, setAgent] = useState(null)
  if (i === 0) {
    return (
      <div className="hw-detail">
        <span className="hw-k">Step 01 &middot; Tell us about your trip</span>
        <h4>Six things to start. Everything else is optional.</h4>
        <p className="hw-lead">
          The first screen asks for the essentials and sends them to us straight away. If you want
          to add more, you can, and your group can add their own answers from their phones.
        </p>
        <div className="hw-cols">
          {[
            [
              'Where and when',
              "A destination, or a few you're weighing. Your dates, or how flexible they are.",
            ],
            [
              "Who's traveling",
              'How many of you, and anything that shapes the trip: first visit, a celebration, a mix of interests.',
            ],
            [
              'Your budget',
              'A comfortable range for the trip. We plan to it and show you where it goes.',
            ],
            [
              'Your home airport',
              'So flight options and timing start from where you actually leave.',
            ],
            [
              "What you're into",
              'Food, the outdoors, nightlife, culture, sport. The must-dos and the hard passes.',
            ],
            [
              'Points and memberships',
              'Any airline or hotel programs you already use, so we can put them to work.',
            ],
          ].map(([b, s]) => (
            <div className="hw-tile" key={b}>
              <b>{b}</b>
              <span>{s}</span>
            </div>
          ))}
        </div>
        <div className="hw-panel-cta">
          <button className="hw-btn" onClick={onPlan}>
            Start planning &rarr;
          </button>
        </div>
      </div>
    )
  }
  if (i === 1) {
    return (
      <div className="hw-detail">
        <span className="hw-k">Step 02 &middot; We research and build your framework</span>
        <h4>{cap(word(N))} specialists, then a fact-check, then our founders.</h4>
        <p className="hw-lead">
          Each research specialist owns one part of the trip and works from primary sources:
          operators, transit authorities, park services and government sites. Select one to see what
          it covers.
        </p>
        <div className="hw-lanes">
          {LANES.map((lane) => {
            const members = researchers.filter((a) => a.group === lane.id)
            if (!members.length) return null
            return (
              <div className="hw-lane" key={lane.id}>
                <span className="hw-ln">{lane.name}</span>
                {members.map((a) => (
                  <button
                    key={a.label}
                    className="hw-agent"
                    aria-pressed={agent === a}
                    onClick={() => setAgent(a)}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            )
          })}
        </div>
        <div className="hw-agent-desc" aria-live="polite">
          {agent ? (
            <>
              <b>{agent.label}.</b> {agent.summary}
            </>
          ) : (
            <>
              <b>Select a specialist</b> to see what it researches.
            </>
          )}
        </div>
        <p className="hw-srcline">
          {checkers.length === 1
            ? `Then a ${checkerOrdinal} agent, dedicated to fact-checking, opens the original source behind each finding and decides one of three things.`
            : 'Then dedicated fact-checking agents open the original source behind each finding and decide one of three things.'}
        </p>
        <div className="hw-flow">
          <div className="hw-tile">
            <i className="hw-i-ok">{'✓'}</i>
            <b>Confirmed</b>
            <span>
              The source says exactly this. It goes into your plan with the date it was checked.
            </span>
          </div>
          <div className="hw-tile">
            <i className="hw-i-fix">{'✎'}</i>
            <b>Corrected</b>
            <span>
              Close, but not quite. It&apos;s rewritten to match the source before it goes any
              further.
            </span>
          </div>
          <div className="hw-tile">
            <i className="hw-i-out">{'–'}</i>
            <b>Left out</b>
            <span>If it can&apos;t be confirmed, it doesn&apos;t reach your plan.</span>
          </div>
        </div>
      </div>
    )
  }
  if (i === 3) {
    return (
      <div className="hw-detail">
        <span className="hw-k">Step 04 &middot; You book it yourself</span>
        <h4>We plan. You hold the bookings.</h4>
        <p className="hw-lead">
          The Lads Travel Co. is not a travel agency. We do not sell or reserve flights, hotels,
          tickets or tours, and no money for your trip passes through us.
        </p>
        <div className="hw-cols">
          {[
            [
              'You keep control',
              'Every booking is in your name, on your card, with the provider directly. Change it, cancel it or upgrade it without asking us.',
            ],
            [
              'Nothing is marked up',
              'A plan is priced as a plan. The flights and rooms cost what the provider charges, and we show the range we found and the date we found it.',
            ],
            [
              'Deadlines, not pressure',
              'The framework says what sells out and when it is worth booking, so you can take your time with everything else.',
            ],
            [
              'Where we earn a commission',
              'Some activity links go through Viator, which pays us a commission at no extra cost to you. Each one is marked where it appears.',
            ],
          ].map(([b, s]) => (
            <div className="hw-tile" key={b}>
              <b>{b}</b>
              <span>{s}</span>
            </div>
          ))}
        </div>
        <div className="hw-panel-cta">
          <button className="hw-btn" onClick={onPlan}>
            Plan my trip &rarr;
          </button>
        </div>
      </div>
    )
  }
  return (
    <div className="hw-detail">
      <span className="hw-k">Step 03 &middot; You receive your plan</span>
      <h4>A plan you can book with confidence.</h4>
      <p className="hw-lead">
        We turn the verified research into a plan built around your group, your pace and your
        budget.
      </p>
      <ul className="hw-recv">
        {[
          ['A day-by-day itinerary', 'Organized so each day flows'],
          ['A clear budget', 'Honest price ranges, not guesses'],
          ['Every saving we found', 'Deals, passes, points and timing'],
          ['What to book, and when', 'So nothing sells out on you'],
          ['Getting there and around', 'Flights, transfers and transit'],
          ['Where to stay', 'The right neighborhood for your group'],
        ].map(([b, s]) => (
          <li key={b}>
            <Icon id="check" />
            <div>
              {b}
              <span>{s}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="hw-founders">
        <div className="hw-av">
          <span>B</span>
          <span>D</span>
        </div>
        <div>
          <b>Reviewed by Brady and Dawson.</b> Every plan is shaped by our founders before it
          reaches you.
        </div>
      </div>
      <div className="hw-panel-cta">
        <button className="hw-btn" onClick={onPlan}>
          Plan my trip &rarr;
        </button>
      </div>
    </div>
  )
}

export default function HowItWorks() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(-1)
  const [narrow, setNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches
  )
  const [seen, setSeen] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window)
  )
  const rootRef = useRef(null)
  const panelRef = useRef(null)
  const iconRefs = useRef([])
  const [caret, setCaret] = useState(null)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)')
    const on = () => setNarrow(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const el = rootRef.current
    if (!el || seen) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen])

  /* Closing returns keyboard focus to the step's icon, so a keyboard user is
   * not dropped to the top of the page (review, Sept 29). */
  const openRef = useRef(-1)
  useEffect(() => {
    openRef.current = open
  }, [open])
  const close = () => {
    const i = openRef.current
    setOpen(-1)
    if (i > -1) window.requestAnimationFrame(() => iconRefs.current[i]?.focus())
  }
  const closeRef = useRef(close)
  useEffect(() => {
    closeRef.current = close
  })
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && openRef.current > -1) closeRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  /* The caret points from the open panel up to its icon. Measured after
   * layout on the next frame, and re-measured on resize. */
  useLayoutEffect(() => {
    if (narrow || open < 0) return
    const place = () => {
      const icon = iconRefs.current[open]
      const pan = panelRef.current
      if (!icon || !pan) return
      const ic = icon.getBoundingClientRect()
      const pr = pan.getBoundingClientRect()
      setCaret(ic.left + ic.width / 2 - pr.left - 8)
    }
    const raf = window.requestAnimationFrame(place)
    window.addEventListener('resize', place)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', place)
    }
  }, [open, narrow])

  const toggle = (i) => {
    const opening = open !== i
    setOpen((cur) => (cur === i ? -1 : i))
    if (narrow && opening) {
      setTimeout(
        () => iconRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
        60
      )
    }
  }
  const plan = () => {
    track('plan_click', { source: 'how_it_works' })
    navigate('/plan-your-trip')
  }

  const panel = (
    <div
      className={`hw-panel${open > -1 ? ' open' : ''}`}
      id="hw-panel"
      ref={panelRef}
      role="region"
      aria-label="Step details"
      inert={open < 0}
      aria-hidden={open < 0}
    >
      {!narrow && open > -1 && caret != null && (
        <span className="hw-caret" style={{ left: caret }} />
      )}
      <div className="hw-inner">
        <div className="hw-pad">
          {open > -1 && (
            <button className="hw-close" aria-label="Close details" onClick={close}>
              &times;
            </button>
          )}
          {open > -1 && <Detail i={open} onPlan={plan} key={open} />}
        </div>
      </div>
    </div>
  )

  return (
    <section
      className={`hw${seen ? ' hw-seen' : ''}`}
      ref={rootRef}
      aria-labelledby="hw-title"
      id="how-it-works"
    >
      <div className="hw-eyebrow">How it works</div>
      <h2 id="hw-title">Every trip, planned in four steps.</h2>
      <p className="hw-sub">
        You tell us about the trip. We research it, check it and build the framework around your
        group. You book it, directly with the providers, with everything already worked out.
      </p>

      <div className="hw-steps">
        {STEPS.map((s, i) => (
          <div className="hw-step" key={s.title}>
            <button
              className="hw-ico"
              ref={(el) => {
                iconRefs.current[i] = el
              }}
              aria-expanded={open === i}
              aria-controls={!narrow || open === i ? 'hw-panel' : undefined}
              aria-label={`Step ${i + 1}, ${s.title}: more detail`}
              onClick={() => toggle(i)}
            >
              <Icon id={s.icon} />
              <span className="hw-plus" aria-hidden="true">
                +
              </span>
            </button>
            <div className="hw-txt">
              <div className="hw-n">STEP 0{i + 1}</div>
              <h3>{s.title}</h3>
              <p className="hw-d">{s.text}</p>
              <button className="hw-more" onClick={() => toggle(i)} aria-expanded={open === i}>
                {s.more}
              </button>
            </div>
            {narrow && open === i && panel}
          </div>
        ))}
      </div>

      {!narrow && panel}

      <div className="hw-cta">
        <button className="hw-btn" onClick={plan}>
          Plan my trip &rarr;
        </button>
      </div>
    </section>
  )
}
