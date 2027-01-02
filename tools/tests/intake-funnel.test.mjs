/* The two-stage funnel (Dec 14 2026): a quick request is a lead the moment it
 * lands, the full quiz lands on the same row, email goes out once, and a stage
 * never moves backwards. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { handleIntake } from '../../api/intake.js'
import { createMailer, confirmationText } from '../../api/_lib/mail.js'
import { emptyIntake, validateIntake } from '../../src/intake/schema.js'

function memStore() {
  const rows = { intake: new Map(), companion: new Map() }
  const s = (k) => ({
    find: async (key) => (rows[k].has(key) ? { stored: true, id: key, fields: rows[k].get(key) } : { stored: false, id: null }),
    upsert: async (key, f) => {
      rows[k].set(key, { ...(rows[k].get(key) || {}), ...f })
      return { stored: true, id: key }
    },
  })
  return { rows, live: true, findIntake: s('intake').find, upsertIntake: s('intake').upsert, findCompanion: s('companion').find, upsertCompanion: s('companion').upsert }
}
function spyMailer() {
  const sent = []
  return { sent, live: true, send: async (m) => (sent.push(m), { sent: true }) }
}
const quick = {
  ...emptyIntake(),
  name: 'Sam',
  email: 'sam@example.com',
  dest: 'Munich, Germany',
  dateMode: 'flex',
  months: ['Sep'],
  adults: 4,
  budget: '$175 to $275',
  trip: 'oktoberfest-2027',
  tripName: 'Oktoberfest 2027',
}
const full = { ...quick, length: '4 to 6 nights', airport: 'DTW', top3: ['Food & drink'] }
const deps = (store, mailer) => ({ store, env: {}, now: 10 ** 9, mailer })
const post = (body) => ({ method: 'POST', body: { meta: { startedAt: 0 }, ...body } })

test('quick validation needs the six things and nothing more', () => {
  assert.ok(validateIntake(quick, { quick: true }).ok)
  assert.ok(!validateIntake(full, { final: true }).ok === false)
  const missing = (patch) => validateIntake({ ...quick, ...patch }, { quick: true }).errors.map((e) => e.split(':')[0])
  assert.deepEqual(missing({ dest: '' }), ['dest'])
  assert.deepEqual(missing({ months: [] }), ['months'])
  assert.deepEqual(missing({ budget: '' }), ['budget'])
  assert.deepEqual(missing({ adults: 0 }), ['adults'])
  assert.deepEqual(missing({ dateMode: 'fixed', start: '2027-09-20', end: '2027-09-18' }), ['dates'])
  /* the full quiz still asks for the rest */
  assert.ok(validateIntake(quick, { final: true }).errors.some((e) => e.startsWith('airport')))
})

test('a quick request is stored as New / Quick with the trip it was built around', async () => {
  const store = memStore()
  const mailer = spyMailer()
  const r = await handleIntake(post({ data: quick, stage: 'quick' }), deps(store, mailer))
  assert.equal(r.status, 200)
  assert.equal(r.json.stage, 'quick')
  const row = store.rows.intake.get(r.json.resume)
  assert.equal(row.Status, 'New')
  assert.equal(row.Stage, 'Quick')
  assert.equal(row.Trip, 'Oktoberfest 2027 (oktoberfest-2027)')
  assert.equal(row.Dates, 'in Sep')
  assert.ok(row['Submitted at'])
})

test('the full quiz lands on the same row, moves Stage to Full and keeps the first Submitted at', async () => {
  const store = memStore()
  const mailer = spyMailer()
  const a = await handleIntake(post({ data: quick, stage: 'quick' }), deps(store, mailer))
  const first = store.rows.intake.get(a.json.resume)['Submitted at']
  /* an autosave between the detail steps must not demote the lead */
  await handleIntake(post({ resume: a.json.resume, data: full, stage: 'draft' }), deps(store, mailer))
  assert.equal(store.rows.intake.get(a.json.resume).Status, 'New')
  const b = await handleIntake(post({ resume: a.json.resume, data: full, stage: 'full' }), { ...deps(store, mailer), now: 10 ** 9 + 5000 })
  assert.equal(b.status, 200)
  assert.equal(store.rows.intake.size, 1)
  const row = store.rows.intake.get(a.json.resume)
  assert.equal(row.Stage, 'Full')
  assert.equal(row.Status, 'New')
  assert.equal(row['Submitted at'], first)
  assert.equal(row.Dates, '4 to 6 nights in Sep')
})

test('a quick save after a full one never moves the stage backwards', async () => {
  const store = memStore()
  const a = await handleIntake(post({ data: full, stage: 'full' }), deps(store, spyMailer()))
  await handleIntake(post({ resume: a.json.resume, data: quick, stage: 'quick' }), deps(store, spyMailer()))
  assert.equal(store.rows.intake.get(a.json.resume).Stage, 'Full')
})

test('email goes out once, to the traveller and to the founders, on the first submit only', async () => {
  const store = memStore()
  const mailer = spyMailer()
  const a = await handleIntake(post({ data: quick, stage: 'quick' }), deps(store, mailer))
  assert.equal(a.json.mailed, true)
  assert.equal(mailer.sent.length, 2)
  const [traveller, founder] = mailer.sent
  assert.equal(traveller.to, 'sam@example.com')
  assert.match(traveller.text, /Munich, Germany/)
  assert.match(traveller.text, new RegExp(`resume=${a.json.resume}`))
  assert.doesNotMatch(traveller.text, /\$\d/, 'no money in the confirmation')
  assert.deepEqual(founder.to, ['brady@ladstravel.com'])
  assert.equal(founder.replyTo, 'sam@example.com')
  assert.match(founder.text, /Oktoberfest 2027/)
  const b = await handleIntake(post({ resume: a.json.resume, data: full, stage: 'full' }), deps(store, mailer))
  assert.equal(b.json.mailed, false)
  assert.equal(mailer.sent.length, 2)
})

test('a founder-set status survives both stages', async () => {
  const store = memStore()
  const a = await handleIntake(post({ data: quick, stage: 'quick' }), deps(store, spyMailer()))
  store.rows.intake.get(a.json.resume).Status = 'Qualified'
  const b = await handleIntake(post({ resume: a.json.resume, data: full, stage: 'full' }), deps(store, spyMailer()))
  assert.equal(b.json.status, 'received')
  assert.equal(store.rows.intake.get(a.json.resume).Status, 'Qualified')
  assert.equal(store.rows.intake.get(a.json.resume).Stage, 'Full')
})

test('the old final:true body still means a full submit', async () => {
  const store = memStore()
  const r = await handleIntake(post({ data: full, final: true }), deps(store, spyMailer()))
  assert.equal(r.json.stage, 'full')
  assert.equal(store.rows.intake.get(r.json.resume).Stage, 'Full')
})

test('a quick request has its own, shorter speed floor', async () => {
  const store = memStore()
  const fast = { method: 'POST', body: { data: quick, stage: 'quick', meta: { startedAt: 10 ** 9 - 13_000 } } }
  const ok = await handleIntake(fast, deps(store, spyMailer()))
  assert.equal(ok.status, 200)
  const tooFast = { method: 'POST', body: { data: quick, stage: 'quick', meta: { startedAt: 10 ** 9 - 5_000 } } }
  const r = await handleIntake(tooFast, deps(memStore(), spyMailer()))
  assert.equal(r.status, 422)
  assert.equal(r.json.reason, 'too-fast')
})

test('without a mailbox password the mailer is a logged no-op and the intake still succeeds', async () => {
  const mailer = createMailer({})
  assert.equal(mailer.live, false)
  const out = await mailer.send({ to: 'x@y.z', subject: 's', text: 't' })
  assert.deepEqual(out, { sent: false, skipped: true })
  const store = memStore()
  const r = await handleIntake(post({ data: quick, stage: 'quick' }), { store, env: {}, now: 10 ** 9 })
  assert.equal(r.status, 200)
  assert.equal(r.json.mailed, false)
  assert.equal(store.rows.intake.get(r.json.resume).Status, 'New')
})

test('a mailbox failure is reported as not sent, never thrown', async () => {
  const down = createMailer({ GMAIL_APP_PASSWORD: 'k' }, () => ({
    sendMail: async () => {
      throw Object.assign(new Error('bad login'), { code: 'EAUTH', responseCode: 535 })
    },
  }))
  assert.deepEqual(await down.send({ to: 'x@y.z', subject: 's', text: 't' }), { sent: false })
})

test('mail goes out from the founder mailbox, and the spaces Google prints are dropped', async () => {
  const sent = []
  let login
  const mailer = createMailer({ GMAIL_APP_PASSWORD: 'abcd efgh ijkl mnop' }, (user, pass) => {
    login = [user, pass]
    return { sendMail: async (m) => sent.push(m) }
  })
  assert.deepEqual(await mailer.send({ to: 'x@y.z', toName: 'X', subject: 's', text: 't', replyTo: 'r@y.z' }), { sent: true })
  assert.deepEqual(login, ['brady@ladstravel.com', 'abcdefghijklmnop'])
  assert.equal(sent[0].from.address, 'brady@ladstravel.com')
  assert.deepEqual(sent[0].to, [{ address: 'x@y.z', name: 'X' }])
  assert.equal(sent[0].replyTo, 'r@y.z')
})

test('the confirmation links the plan that fits, and never for a quoted or unknown length', async () => {
  const body = async (data) => {
    const mailer = spyMailer()
    await handleIntake(post({ data, stage: 'quick' }), deps(memStore(), mailer))
    assert.equal(mailer.sent.length, 2)
    return mailer.sent.find((m) => m.to === data.email).text
  }
  const dated = { ...quick, dateMode: 'fixed', start: '2027-09-18', end: '2027-09-25' }
  assert.match(await body(dated), /checkout\?buy=plan-week&intake=[0-9a-f]{32}/)
  assert.doesNotMatch(await body({ ...dated, end: '2027-10-20' }), /checkout/)
  assert.doesNotMatch(await body({ ...dated, adults: 9 }), /checkout/)
  assert.doesNotMatch(await body(quick), /checkout/)
})

test('the confirmation reads as a note from a person and carries the resume link', () => {
  const t = confirmationText({ name: 'Sam Lee', destination: 'Munich', dates: 'in September', party: '4 adults', resumeUrl: 'https://ladstravel.com/plan-your-trip?resume=abc' })
  assert.match(t, /^Hi Sam,/)
  assert.match(t, /resume=abc/)
  assert.doesNotMatch(t, /free|within 24|guarantee/i)
})
