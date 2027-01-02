import { normalizeIntake, validateIntake, nightsBetween, nightsLabel } from '../src/intake/schema.js'
import { hardLimits } from '../src/intake/limits.js'
import { mintToken } from './_lib/token.js'
import { checkSpam } from './_lib/spam.js'
import { createStore } from './_lib/store.js'
import { createMailer, confirmationText, founderText, FOUNDER_EMAILS } from './_lib/mail.js'
import { SITE_ORIGIN } from '../src/utils/site.js'
import { planFor, needsQuote } from '../src/intake/planFor.js'
import { buyPath } from '../src/utils/catalogue.js'

const TOKEN = /^[0-9a-f]{32}$/
/* Statuses the client may set. Anything else in Airtable was set by a founder and
 * is never overwritten from the site (Oct 6 review #6). 'New' is client-owned so
 * the full quiz can land on a row the quick request already opened (Dec 14 2026). */
const CLIENT_STATUSES = ['Draft', 'New']
/* The www host, from the one place the site states its origin (the apex 307s). */
const SITE = SITE_ORIGIN

const datesLine = (d) =>
  d.dateMode === 'fixed'
    ? `${d.start} to ${d.end} (${nightsLabel(nightsBetween(d.start, d.end))})`
    : [d.length, d.months.length ? `in ${d.months.join('/')}` : ''].filter(Boolean).join(' ') || 'flexible'
const partyLine = (d) => `${d.adults} adult${d.adults === 1 ? '' : 's'}${d.kids ? `, ${d.kids} kid${d.kids === 1 ? '' : 's'}` : ''}`
const destinationLine = (d) => (d.destMode === 'help' ? `Help choose: ${d.feels.join(', ')}` : d.dest)

function triage(d) {
  return {
    Name: d.name,
    Email: d.email,
    Phone: d.phone,
    Destination: destinationLine(d),
    Trip: d.tripName ? `${d.tripName} (${d.trip})` : '',
    Dates: datesLine(d),
    Party: d.adults + d.kids,
    Budget: `${d.budget} ${d.budgetMode === 'day' ? 'per day' : 'per trip'} (${d.firm || 'firmness not given'})`,
    Occasion: d.occasion,
    Source: d.heard,
    'Opt in': Boolean(d.optIn),
    'Hard limits': hardLimits(d, [])
      .map((l) => `• ${l.text}`)
      .join('\n'),
    Answers: JSON.stringify(d),
  }
}

/* The body carries `stage`: 'draft' (an autosave between steps), 'quick' (the six
 * things on the first screen: the row becomes a lead the moment it lands) or
 * 'full' (the whole quiz). `final: true` is the pre-Dec-14 spelling of 'full'. */
function stageOf(body) {
  if (body?.stage === 'quick' || body?.stage === 'full') return body.stage
  return body?.final === true ? 'full' : 'draft'
}

export async function handleIntake(req, { store, env, now, fetchImpl, mailer }) {
  const mail = mailer || createMailer(env || {})
  if (req.method === 'GET') {
    const resume = req.query?.resume
    if (!TOKEN.test(resume || '')) return { status: 404, json: { error: 'not found' } }
    const found = await store.findIntake(resume)
    if (found.error) return { status: 502, json: { error: 'lookup failed' } }
    if (!found.stored) return { status: 404, json: { error: 'not found' } }
    return {
      status: 200,
      json: { data: normalizeIntake(JSON.parse(found.fields.Answers || '{}')), status: found.fields.Status, stage: found.fields.Stage || null },
    }
  }
  if (req.method !== 'POST') return { status: 405, json: { error: 'method' } }

  const { resume: given, meta = {} } = req.body || {}
  const stage = stageOf(req.body)
  const submit = stage !== 'draft'
  if (!req.body?.data) return { status: 400, json: { errors: ['data: required'] } }
  const data = normalizeIntake(req.body.data)
  const v = validateIntake(data, { final: stage === 'full', quick: stage === 'quick' })
  if (!v.ok) {
    if (submit) console.warn(`[intake] invalid ${stage} submit: ${v.errors.map((e) => e.split(':')[0]).join(',')}`)
    return { status: 400, json: { errors: v.errors } }
  }
  if (meta.honeypot || submit) {
    const spam = await checkSpam({ ...meta, now, kind: stage === 'quick' ? 'quick' : 'intake', ip: req.ip }, env, fetchImpl)
    if (!spam.ok) {
      console.warn(`[intake] rejected stage=${stage} reason=${spam.reason}`)
      return { status: 422, json: { reason: spam.reason } }
    }
  }

  const resume = TOKEN.test(given || '') ? given : mintToken()
  const existing = TOKEN.test(given || '') ? await store.findIntake(resume) : { stored: false }
  if (existing.error) return { status: 502, json: { error: 'lookup failed' } }
  const current = existing.stored ? existing.fields?.Status : null
  const clientOwned = !current || CLIENT_STATUSES.includes(current)
  const firstSubmit = submit && !existing.fields?.['Submitted at']

  const companions = data.companions.map((c) => ({ name: c.name, invite: c.invite || mintToken() }))
  const fields = triage({ ...data, companions })
  if (submit) {
    /* A quick request never overwrites a Full stage: the row only ever moves forward. */
    if (stage === 'full' || existing.fields?.Stage !== 'Full') fields.Stage = stage === 'full' ? 'Full' : 'Quick'
    if (clientOwned) fields.Status = 'New'
    if (firstSubmit) fields['Submitted at'] = new Date(now).toISOString()
  } else if (!current) {
    /* A draft on a row nobody has submitted yet; a draft save on a submitted row
     * leaves Status alone (review #6, and the quick request depends on it). */
    fields.Status = 'Draft'
  }
  const saved = await store.upsertIntake(resume, fields)
  if (store.live && !saved.stored) return { status: 502, json: { error: 'save failed' } }

  for (const c of companions) {
    const row = await store.findCompanion(c.invite)
    if (!row.stored && !row.error) await store.upsertCompanion(c.invite, { Name: c.name, Intake: resume, Status: 'Waiting' })
  }

  /* Email only on the first submit: the quick request is the moment of contact,
   * and a full submit that follows it is an update to a row already announced. */
  let mailed = false
  if (firstSubmit && saved.stored) {
    const common = { name: data.name, destination: destinationLine(data), dates: datesLine(data), party: partyLine(data) }
    const resumeUrl = `${SITE}/plan-your-trip?resume=${resume}`
    const plan = needsQuote(data) ? null : planFor(data)
    const payUrl = plan ? `${SITE}${buyPath(plan)}&intake=${resume}` : ''
    const [toTraveller] = await Promise.all([
      mail.send({ to: data.email, toName: data.name, subject: 'Your trip request is with us', text: confirmationText({ ...common, resumeUrl, payUrl }) }),
      mail.send({
        to: FOUNDER_EMAILS,
        subject: `New trip request: ${data.name}, ${destinationLine(data) || 'help choose'}`,
        text: founderText({ ...common, email: data.email, budget: fields.Budget, stage: fields.Stage, trip: data.tripName, airtableHint: `Resume: ${resumeUrl}` }),
        replyTo: data.email,
      }),
    ])
    mailed = Boolean(toTraveller.sent)
  }
  if (submit) console.log(`[intake] ${stage} submit stored=${saved.stored} status=${clientOwned ? 'New' : current} first=${firstSubmit} mailed=${mailed}`)
  const status = clientOwned ? (submit ? 'new' : 'draft') : 'received'
  return { status: 200, json: { resume, status, stage, stored: saved.stored, mailed, invites: companions } }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  try {
    const out = await handleIntake(
      { method: req.method, query: req.query, body: req.body, ip: req.headers['x-forwarded-for'] },
      { store: createStore(process.env), env: process.env, now: Date.now() },
    )
    res.status(out.status).json(out.json)
  } catch {
    res.status(500).json({ error: 'unexpected' })
  }
}
