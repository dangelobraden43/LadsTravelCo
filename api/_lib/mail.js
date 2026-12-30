/* Transactional email for the intake: a confirmation to the traveller and a note
 * to the founders, sent through MailerSend once MAILERSEND_API_KEY is set in
 * Vercel and ladstravel.com is verified there. Without the key every call is a
 * logged no-op, so the quiz works the same before and after the account exists.
 * Nothing here is ever a reason to fail an intake: a lost email is a nuisance, a
 * lost request is a lost customer. */
import { SITE_ORIGIN } from '../../src/utils/site.js'

const ENDPOINT = 'https://api.mailersend.com/v1/email'
/* Every founder alert goes to both founders (Dec 29 2026). The first address is
 * also the default sender and reply-to: it is the mailbox a traveller writes back
 * to, and it must be on the domain MailerSend has verified. */
export const FOUNDER_EMAILS = ['brady@ladstravel.com', 'dawson@ladstravel.com']
export const FOUNDER_EMAIL = FOUNDER_EMAILS[0]
const FROM_NAME = 'The Lads Travel Co.'

const recipients = (to) => (Array.isArray(to) ? to : [to]).filter(Boolean)

export function createMailer(env, fetchImpl = fetch) {
  const key = env.MAILERSEND_API_KEY
  const from = env.MAIL_FROM || FOUNDER_EMAIL
  const live = Boolean(key)

  /* `to` is one address or an array of them; `toName` applies only to a single
   * recipient. */
  async function send({ to, toName, subject, text, replyTo }) {
    const list = recipients(to)
    if (!live) {
      console.log(`[mail] skipped (no MAILERSEND_API_KEY): "${subject}" -> ${list.join(', ')}`)
      return { sent: false, skipped: true }
    }
    try {
      const res = await fetchImpl(ENDPOINT, {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: { email: from, name: FROM_NAME },
          to: list.map((email) => ({ email, name: list.length === 1 ? toName || undefined : undefined })),
          reply_to: { email: replyTo || FOUNDER_EMAIL, name: 'Brady at The Lads Travel Co.' },
          subject,
          text,
        }),
      })
      if (!res.ok) {
        console.error(`[mail] "${subject}" -> HTTP ${res.status}`)
        return { sent: false }
      }
      return { sent: true }
    } catch {
      console.error(`[mail] "${subject}" -> network error`)
      return { sent: false }
    }
  }

  return { live, send }
}

/* What the traveller gets the moment a request lands. Plain text on purpose: it
 * reads as a note from a person, lands in the primary tab, and nothing in it can
 * break. No price, no promised turnaround: a founder replies when a founder has
 * read it. */
export function confirmationText({ name, destination, dates, party, resumeUrl }) {
  const first = (name || '').trim().split(/\s+/)[0] || 'there'
  const lines = [
    `Hi ${first},`,
    '',
    'Your trip request is with us. Here is what we have:',
    '',
    `  Where:  ${destination || 'you asked us to help choose'}`,
    `  When:   ${dates || 'not set yet'}`,
    `  Who:    ${party}`,
    '',
    'A founder reads every request and replies from this address, usually with a',
    'question or two before the research starts.',
    '',
    'If you have ten more minutes, the rest of the quiz tells us how your group',
    'likes to travel: pace, food, where you want the money to go. It makes the plan',
    'noticeably sharper. Pick it up where you left off here:',
    `  ${resumeUrl}`,
    '',
    'Brady and Dawson',
    'The Lads Travel Co.',
    SITE_ORIGIN,
  ]
  return lines.join('\n')
}

export function founderText({ name, email, destination, dates, party, budget, stage, trip, airtableHint }) {
  return [
    `${name} <${email}>`,
    '',
    `Where:   ${destination || '(help choose)'}${trip ? `  [built around: ${trip}]` : ''}`,
    `When:    ${dates}`,
    `Who:     ${party}`,
    `Budget:  ${budget}`,
    `Stage:   ${stage}`,
    '',
    airtableHint || 'Open the Intakes table in Airtable to triage it.',
  ].join('\n')
}

/* After a payment lands (the webhook, Dec 25 2026). Plain text again. The amount
 * is what Stripe charged, printed from Stripe's own figure; Stripe sends its own
 * receipt too when the dashboard has receipts on, so this one is about what
 * happens next, not the money. */
export function orderText({ name, product, label }) {
  const first = (name || '').trim().split(/\s+/)[0] || 'there'
  return [
    `Hi ${first},`,
    '',
    `Thank you. Your payment of ${label} for ${product} has gone through.`,
    '',
    'A founder has been told and will be in touch from this address with what you',
    'bought and anything we need from you to finish it. Reply here with any question.',
    '',
    'Brady and Dawson',
    'The Lads Travel Co.',
    SITE_ORIGIN,
  ].join('\n')
}

export function orderFounderText({ Name, Email, Product, Key, label, Intake, Trip, session }) {
  return [
    `${Name || '(no name)'} <${Email}>`,
    '',
    `Bought:   ${Product || Key}`,
    `Paid:     ${label}`,
    Intake ? `Request:  ${SITE_ORIGIN}/plan-your-trip?resume=${Intake}` : 'Request:  none linked',
    Trip ? `Trip:     ${Trip}` : null,
    `Session:  ${session}`,
    '',
    'The row is in Airtable (Lads Intakes -> Orders). Move it to Delivered when done.',
  ]
    .filter((l) => l !== null)
    .join('\n')
}

/* The Club's second year and after (Dec 29 2026). Three founder-only notes: a
 * renewal that paid, a renewal attempt that failed, and a membership that ended.
 * Stripe emails the member itself about receipts and failed cards when those are
 * switched on in the dashboard; these tell the founders what to do next. */
export function renewalFounderText({ Name, Email, Product, Key, label, period, subscription, invoice, previous }) {
  return [
    `${Name || '(no name)'} <${Email}>`,
    '',
    `Renewed:  ${Product || Key}`,
    `Paid:     ${label}`,
    `Period:   ${period}`,
    `Subscription: ${subscription}`,
    `Invoice:  ${invoice}`,
    previous ? `Previous order row: ${previous}` : 'Previous order row: none found by customer id',
    '',
    'A new Paid row is in Airtable (Lads Intakes -> Orders), Mode subscription. Reset the',
    'plans-used count in its Notes and send the welcome-back note.',
  ].join('\n')
}

export function renewalFailedFounderText({ Name, Email, Product, Key, label, attempt, nextAttempt, subscription, invoice }) {
  return [
    `${Name || '(no name)'} <${Email}>`,
    '',
    `Renewal payment failed: ${Product || Key}`,
    `Amount due: ${label}`,
    `Attempt:  ${attempt}`,
    `Next try: ${nextAttempt || 'none scheduled'}`,
    `Subscription: ${subscription}`,
    `Invoice:  ${invoice}`,
    '',
    'A Pending row for this invoice is in Airtable (Lads Intakes -> Orders). Stripe emails',
    'the member about the card when dashboard emails are on. If the next try pays, the row',
    'moves to Paid on its own; if Stripe gives up, the subscription ends and you get a note.',
  ].join('\n')
}

export function cancellationFounderText({ Name, Email, Product, Key, reason, endedOn, subscription, row }) {
  return [
    `${Name || '(no name)'} <${Email}>`,
    '',
    `Club membership ended: ${Product || Key}`,
    `Ended:    ${endedOn}`,
    `Reason:   ${reason || 'not given'}`,
    `Subscription: ${subscription}`,
    row ? `Order row: ${row} (a Cancelled line is in its Notes; Status unchanged)` : 'Order row: none found by customer id; record it by hand',
    '',
    'If they are inside the refund window, refund in the Stripe dashboard (docs/launch-ops.md,',
    'section 5). Otherwise nothing else to do: the subscription will not renew.',
  ].join('\n')
}
