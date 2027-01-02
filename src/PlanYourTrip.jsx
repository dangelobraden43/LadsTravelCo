/* /plan-your-trip — the intake quiz. Spec: docs/superpowers/specs/2026-10-06-intake-to-guide-design.md
 * Two stages since Dec 14 2026 (the sales-funnel plan): the first screen is a
 * complete request in six things, stored as a New lead the moment it is sent, with
 * a confirmation emailed; the six detail steps after it are optional and land on
 * the same Airtable row. `?trip=<bucketList id>` opens the quiz built around an
 * upcoming trip; `?resume=<token>` reopens a saved one. */
import { useEffect, useReducer, useRef, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { siteUrl } from './utils/site.js'
import './PlanYourTrip.css'
import { emptyIntake, validateIntake } from './intake/schema.js'
import { reduceIntake, serializeDraft, parseDraft } from './intake/draft.js'
import { INTAKE_LIVE, DRAFT_KEY, CAL_URL } from './intake/config.js'
import { MONTHS } from './intake/options.js'
import { eventStatus } from './utils/events.js'
import { track } from './utils/track.js'
import {
  BoardingPass,
  StepStart,
  StepQuickSent,
  StepTrip,
  StepCrew,
  StepBudget,
  StepStyle,
  StepDetails,
  StepWishes,
  StepReview,
  StepSent,
} from './intake/OrganiserSteps.jsx'
import CompanionFlow from './intake/CompanionFlow.jsx'

const STEPS = [
  { label: 'Your request', stamp: 'Hello', View: StepStart },
  { label: 'The trip', stamp: 'Trip', View: StepTrip },
  { label: 'Your crew', stamp: 'Crew', View: StepCrew },
  { label: 'Budget', stamp: 'Budget', View: StepBudget },
  { label: 'Your style', stamp: 'Style', View: StepStyle },
  { label: 'The details', stamp: 'Details', View: StepDetails },
  { label: 'Your wishes', stamp: 'Wishes', View: StepWishes },
]
const REVIEW = 7
const SENT = 8
const QUICK_SENT = 9
const ROT = ['-7deg', '5deg', '-3deg', '8deg', '-6deg', '4deg', '-5deg']

/* Field errors from the shared validator, in plain words, with the step that owns
 * them. On the first screen every error belongs to the first screen. */
const FRIENDLY = [
  [/^name/, 0, 'Add your first name.'],
  [/^email/, 0, 'Check your email address.'],
  [/^dest/, 1, 'Tell us where you want to go, or tell us what it should feel like.'],
  [/^feels/, 1, 'Pick at least one feel so we can suggest places.'],
  [/^dates: both/, 1, 'Add both travel dates.'],
  [/^dates: return/, 1, 'Your return date is before your departure date.'],
  [/^months/, 1, 'Pick at least one month that could work.'],
  [/^length/, 1, 'Pick roughly how long the trip is.'],
  [/^airport/, 1, 'Pick your home airport.'],
  [/^adults/, 2, 'At least one person is travelling.'],
  [/^budget/, 3, 'Pick a budget range.'],
  [/^top3/, 4, 'Pick your top interests (one to three).'],
  [/^phone/, 6, 'Add a phone number so we can text or call you, or choose email.'],
  [/^answers/, 6, 'Some answers are too long. Shorten the longest notes and try again.'],
]
const explain = (errs, quick = false) =>
  errs.map((e) => {
    const hit = FRIENDLY.find(([re]) => re.test(e))
    return hit ? { step: quick ? 0 : hit[1], text: hit[2] } : { step: quick ? 0 : 6, text: e }
  })

function loadDraft() {
  try {
    return parseDraft(window.localStorage.getItem(DRAFT_KEY) || '')
  } catch {
    return null
  }
}

/* An upcoming trip becomes the request's starting point: the destination is its
 * place, and the dates are the event's own when it is short enough to travel
 * around, or its months when it is a season. The traveller adjusts either. */
const fmtDay = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
function tripWhen(e) {
  if (e.start && e.end)
    return e.start === e.end
      ? `${fmtDay(e.start)}, ${e.end.slice(0, 4)}`
      : `${fmtDay(e.start)} to ${fmtDay(e.end)}, ${e.end.slice(0, 4)}`
  if (e.start) return `${fmtDay(e.start)}, ${e.start.slice(0, 4)}`
  return 'Dates to be confirmed'
}
function tripPrefill(e) {
  const place = [e.city, e.country].filter(Boolean).join(', ')
  const days =
    e.start && e.end ? Math.round((Date.parse(e.end) - Date.parse(e.start)) / 86400000) : null
  const state = { trip: e.id, tripName: e.name, destMode: 'know', dest: place || e.name }
  if (days !== null && days <= 10)
    Object.assign(state, { dateMode: 'fixed', start: e.start, end: e.end })
  else {
    const months = new Set()
    for (const iso of [e.start, e.end]) if (iso) months.add(MONTHS[Number(iso.slice(5, 7)) - 1])
    Object.assign(state, { dateMode: 'flex', months: [...months] })
  }
  return { state, info: { name: e.name, when: tripWhen(e), place } }
}

function Organiser() {
  const [params] = useSearchParams()
  const tripId = params.get('trip') || ''
  /* Set by the thank-you page: this traveller bought a plan before telling us the trip. */
  const ordered = params.get('ordered') === '1'
  const [draft] = useState(loadDraft)
  const [s, d] = useReducer(reduceIntake, null, () => ({
    ...emptyIntake(),
    ...(draft?.data || {}),
  }))
  /* A saved draft from before its request was sent reopens on the first screen;
   * one whose request is in reopens where the detail steps were left. */
  const [quick, setQuick] = useState(Boolean(draft?.quick))
  const [step, setStep] = useState(() =>
    draft?.quick ? (draft.step >= 1 && draft.step <= REVIEW ? draft.step : QUICK_SENT) : 0
  )
  const [tripInfo, setTripInfo] = useState(draft?.tripInfo || null)
  const [resume, setResume] = useState(draft?.resume || '')
  const [startedAt] = useState(() => draft?.startedAt || Date.now())
  const [invites, setInvites] = useState(() =>
    Object.fromEntries(
      (draft?.data?.companions || []).filter((c) => c.invite).map((c) => [c.name, c.invite])
    )
  )
  const [maxStep, setMaxStep] = useState(() =>
    draft?.quick ? Math.min(Math.max(draft.step ?? 1, 1), REVIEW) : 0
  )
  const resumeRef = useRef(draft?.resume || '')
  const invitesRef = useRef({})
  const saveChain = useRef(Promise.resolve())
  const [fresh, setFresh] = useState(-1)
  const [saved, setSaved] = useState('')
  const [problems, setProblems] = useState([])
  const [sending, setSending] = useState(false)
  const [stored, setStored] = useState(true)
  const [mailed, setMailed] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [copied, setCopied] = useState('')

  useEffect(() => {
    track('quiz_view', tripId ? { trip: tripId } : {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* ?trip=<id>: build the request around an upcoming trip, read from the same data
   * as /2027 (loaded only when asked for). A trip that has ended prefills nothing. */
  useEffect(() => {
    if (!tripId || s.trip === tripId) return
    let on = true
    import('./data/bucketList.js')
      .then(({ BUCKET_EVENTS }) => {
        if (!on) return
        const e = BUCKET_EVENTS.find((x) => x.id === tripId)
        if (!e || eventStatus(e) === 'past') return
        const { state, info } = tripPrefill(e)
        d({ type: 'load', state })
        setTripInfo(info)
      })
      .catch(() => {})
    return () => {
      on = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tripId])

  /* ?resume=<token>: load the server copy, which wins over this device's. */
  useEffect(() => {
    const r = params.get('resume')
    if (!r || !/^[0-9a-f]{32}$/.test(r)) return
    fetch(`/api/intake?resume=${r}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((j) => {
        if (!j?.data) return
        d({ type: 'load', state: j.data })
        setResume(r)
        resumeRef.current = r
        setInvites(
          Object.fromEntries(
            (j.data.companions || []).filter((c) => c.invite).map((c) => [c.name, c.invite])
          )
        )
        if (j.stage) {
          /* The request is already in: the link lands on the detail steps. */
          setQuick(true)
          setMaxStep((m) => Math.max(m, 1))
          setStep((cur) => (cur === 0 || cur === QUICK_SENT ? 1 : cur))
        }
      })
      .catch(() => {})
  }, [params])

  useEffect(() => {
    if (step === SENT) return
    try {
      window.localStorage.setItem(
        DRAFT_KEY,
        serializeDraft({
          data: { ...s, companions: withInvites(s.companions, invites) },
          step,
          resume,
          startedAt,
          quick,
          tripInfo,
        })
      )
    } catch {
      /* storage blocked: the server draft still saves on each step */
    }
  }, [s, step, resume, startedAt, invites, quick, tripInfo])

  useEffect(() => {
    invitesRef.current = invites
  }, [invites])

  /* Phone back button moves between steps instead of leaving the quiz (review #12). */
  useEffect(() => {
    window.history.replaceState({ ...(window.history.state || {}), pytStep: step }, '')
    const onPop = (e) => {
      const n = e.state?.pytStep
      if (typeof n === 'number' && n !== SENT) {
        setStep(n)
        setProblems([])
      }
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function post(stage, data) {
    const body = {
      resume: resumeRef.current || undefined,
      data: { ...data, companions: withInvites(data.companions, invitesRef.current) },
      stage,
      meta: { honeypot, startedAt },
    }
    const res = await fetch('/api/intake', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const j = await res.json().catch(() => ({}))
    return { res, j }
  }

  function remember(j) {
    if (j.resume) {
      resumeRef.current = j.resume
      setResume(j.resume)
    }
    if (j.invites) {
      const next = {
        ...invitesRef.current,
        ...Object.fromEntries(j.invites.map((x) => [x.name, x.invite])),
      }
      invitesRef.current = next
      setInvites(next)
    }
  }

  /* Saves run one after another, each with the latest resume token, so a double
   * tap on a slow network cannot mint two intakes (review #3). */
  function saveDraft() {
    const snapshot = s
    if (!validateIntake(snapshot, { final: false }).ok) {
      setSaved('')
      return saveChain.current
    }
    saveChain.current = saveChain.current.then(async () => {
      try {
        const { res, j } = await post('draft', snapshot)
        if (!res.ok) {
          setSaved('Saved on this device')
          return
        }
        remember(j)
        setSaved(j.stored ? 'Saved ✓' : 'Saved on this device')
      } catch {
        setSaved('Saved on this device')
      }
    })
    return saveChain.current
  }

  function go(n) {
    if (n > step && step >= 1 && step <= 6) setFresh(step)
    if (n !== step) window.history.pushState({ ...(window.history.state || {}), pytStep: n }, '')
    if (n <= REVIEW) setMaxStep((m) => Math.max(m, n))
    setStep(n)
    setProblems([])
    window.scrollTo({ top: 0 })
  }

  function next() {
    if (step === 0) return submitQuick()
    if (step === REVIEW) return submit()
    saveDraft()
    go(step + 1)
  }

  const failure = (step, res, j) =>
    res.status === 400
      ? explain(j.errors || [], step === 0)
      : res.status === 422
        ? [
            {
              step,
              text:
                j.reason === 'too-fast'
                  ? 'That was quicker than we expected. Please check your answers and send again.'
                  : "We couldn't send this. Your answers are saved on this device; email brady@ladstravel.com and we'll sort it out.",
            },
          ]
        : res.status === 502
          ? [
              {
                step,
                text: "We couldn't save that just now. Your answers are kept on this device; try again in a minute.",
              },
            ]
          : null

  /* The six things. On success the request exists as a lead, whatever happens next. */
  async function submitQuick() {
    const v = validateIntake(s, { quick: true })
    if (!v.ok) {
      setProblems(explain(v.errors, true))
      return
    }
    setSending(true)
    try {
      await saveChain.current
      const { res, j } = await post('quick', s)
      const why = failure(0, res, j)
      if (why) setProblems(why)
      else if (!res.ok) throw new Error(String(res.status))
      else {
        remember(j)
        setStored(Boolean(j.stored))
        setMailed(Boolean(j.mailed))
        setQuick(true)
        setMaxStep((m) => Math.max(m, 1))
        track('quiz_quick_sent', s.trip ? { trip: s.trip } : {})
        go(QUICK_SENT)
      }
    } catch {
      setProblems([
        {
          step: 0,
          text: "Couldn't reach us. Your answers are saved on this device; try again in a moment.",
        },
      ])
    } finally {
      setSending(false)
    }
  }

  async function submit() {
    const v = validateIntake(s, { final: true })
    if (!v.ok) {
      setProblems(explain(v.errors))
      return
    }
    setSending(true)
    try {
      await saveChain.current
      const { res, j } = await post('full', s)
      const why = failure(REVIEW, res, j)
      if (why) setProblems(why)
      else if (!res.ok) throw new Error(String(res.status))
      else {
        remember(j)
        setStored(Boolean(j.stored))
        track('quiz_full_sent', {})
        /* Only forget the local copy once the server has it (review #2). */
        if (j.stored) {
          try {
            window.localStorage.removeItem(DRAFT_KEY)
          } catch {
            /* ignore */
          }
        }
        go(SENT)
      }
    } catch {
      setProblems([
        {
          step: REVIEW,
          text: "Couldn't reach us. Your answers are saved on this device; try again in a moment.",
        },
      ])
    } finally {
      setSending(false)
    }
  }

  async function copy(url) {
    try {
      await window.navigator.clipboard.writeText(url)
      setCopied(url)
    } catch {
      setCopied('select')
    }
  }

  const ink = step >= 1 && step <= 6 ? `var(--pyt-ink-${step})` : 'var(--gold)'
  const View = STEPS[step]?.View
  const label =
    step === 0
      ? 'Your request'
      : step < REVIEW
        ? `Detail ${step} of 6 · ${STEPS[step].label}`
        : step === REVIEW
          ? 'Check your pass'
          : step === QUICK_SENT
            ? 'Received'
            : 'Sent'
  const resumeUrl = resume ? `${window.location.origin}/plan-your-trip?resume=${resume}` : ''

  return (
    <div className="pyt-shell" style={{ '--pyt-ink': ink }}>
      <header className="pyt-bar">
        <div className="pyt-brand">
          <Link to="/">The Lads Travel Co</Link>
          <span>{label}</span>
        </div>
        {step >= 1 && step < SENT && (
          <div className="pyt-stamps">
            {STEPS.slice(1).map((st, j) => {
              const i = j + 1
              const done = i < maxStep && i !== step
              return (
                <button
                  key={st.stamp}
                  type="button"
                  className={`pyt-stamp${done ? ' is-done' : i === step ? ' is-now' : ''}${i === fresh ? ' is-fresh' : ''}`}
                  style={{ '--s': `var(--pyt-ink-${i})`, '--r': ROT[i] }}
                  disabled={!done && i !== step}
                  aria-label={`${st.label}${done ? ', done' : ''}`}
                  onClick={() => done && go(i)}
                >
                  {st.stamp}
                </button>
              )
            })}
          </div>
        )}
        {step >= 1 && step <= 6 && <BoardingPass s={s} mini />}
      </header>

      <main className="pyt-main" key={step}>
        {step === 0 && <StepStart s={s} d={d} trip={tripInfo} />}
        {step >= 1 && step < REVIEW && <View s={s} d={d} invites={invites} onCopy={copy} />}
        {step === REVIEW && <StepReview s={s} onGoto={go} errors={problems.map((p) => p.text)} />}
        {step === SENT && (
          <StepSent s={s} stored={stored} resume={resume} ordered={ordered} calUrl={CAL_URL} />
        )}
        {step === QUICK_SENT && (
          <StepQuickSent
            s={s}
            stored={stored}
            mailed={mailed}
            resume={resume}
            ordered={ordered}
            resumeUrl={resumeUrl}
            onCopy={copy}
            onContinue={() => {
              track('quiz_details', {})
              go(1)
            }}
          />
        )}
        {step !== REVIEW && problems.length > 0 && (
          <div className="pyt-alert" role="alert">
            {problems.map((p) => (
              <p key={p.text}>{p.text}</p>
            ))}
          </div>
        )}
        {step === REVIEW && problems.some((p) => p.step < REVIEW) && (
          <button
            type="button"
            className="pyt-link"
            onClick={() => go(problems.find((p) => p.step < REVIEW).step)}
          >
            Fix the first one
          </button>
        )}
        {copied && copied !== 'select' && (
          <p className="pyt-hint" role="status">
            Link copied.
          </p>
        )}
        {copied === 'select' && (
          <p className="pyt-hint" role="status">
            Press and hold the link to copy it.
          </p>
        )}
        <input
          className="pyt-hp"
          type="text"
          name="lads_hp_x"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </main>

      {step !== SENT && step !== QUICK_SENT && (
        <nav className="pyt-foot" aria-label="Quiz navigation">
          <div className="pyt-foot-in">
            {step > 0 && (
              <button
                type="button"
                className="pyt-back"
                onClick={() => go(step === 1 && quick ? QUICK_SENT : step - 1)}
              >
                Back
              </button>
            )}
            <span className="pyt-saved" aria-live="polite">
              {step > 0 ? saved : ''}
            </span>
            <button type="button" className="pyt-next" disabled={sending} onClick={next}>
              {step === 0
                ? sending
                  ? 'Sending…'
                  : 'Send my request'
                : step === 6
                  ? 'Check my pass'
                  : step === REVIEW
                    ? sending
                      ? 'Sending…'
                      : 'Send to the Lads'
                    : 'Stamp it'}
            </button>
          </div>
        </nav>
      )}
    </div>
  )
}

const withInvites = (companions, invites) =>
  companions.map((c) => ({ ...c, invite: invites[c.name] || c.invite }))

export default function PlanYourTrip({ companion = false }) {
  const { invite } = useParams()
  return (
    <>
      <Helmet>
        <title>Plan your trip · The Lads Travel Co.</title>
        <meta
          name="description"
          content="Tell us about your trip and we research it for you: where to go, when, where to stay and what to book, checked and sourced."
        />
        {!INTAKE_LIVE && <meta name="robots" content="noindex, nofollow" />}
        {!companion && <link rel="canonical" href={siteUrl('/plan-your-trip')} />}
      </Helmet>
      <div className="pyt-page">
        {companion ? <CompanionFlow invite={invite} /> : <Organiser />}
      </div>
    </>
  )
}
