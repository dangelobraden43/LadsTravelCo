/* Transactional email, sent from Brady's own Google Workspace mailbox over SMTP
 * once GMAIL_APP_PASSWORD is set in Vercel (Jan 2 2027; it replaced a MailerSend
 * route that was never switched on). Mail from the real mailbox needs no DNS work
 * and a reply lands where a founder reads it. Without the password every call is a
 * logged no-op, so the quiz works either way. Nothing here is ever a reason to
 * fail an intake: a lost email is a nuisance, a lost request is a lost customer. */
import nodemailer from 'nodemailer'
import { SITE_ORIGIN } from '../../src/utils/site.js'

/* Every founder alert goes to Brady's mailbox (his call, Jan 2 2027). The first
 * address is also the mailbox we send from and the default reply-to. */
export const FOUNDER_EMAILS = ['brady@ladstravel.com']
export const FOUNDER_EMAIL = FOUNDER_EMAILS[0]
const FROM_NAME = 'The Lads Travel Co.'

const recipients = (to) => (Array.isArray(to) ? to : [to]).filter(Boolean)

/* Short timeouts: the traveller is waiting on the request that sends this. */
const gmail = (user, pass) =>
  nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 8000,
  })

export function createMailer(env, makeTransport = gmail) {
  /* Google shows the password in four groups; the spaces are not part of it. */
  const pass = (env.GMAIL_APP_PASSWORD || '').replace(/\s/g, '')
  const live = Boolean(pass)
  const transport = live ? makeTransport(FOUNDER_EMAIL, pass) : null

  /* `to` is one address or an array of them; `toName` applies only to a single
   * recipient. */
  async function send({ to, toName, subject, text, replyTo }) {
    const list = recipients(to)
    if (!live) {
      console.log(`[mail] skipped (no GMAIL_APP_PASSWORD): "${subject}"`)
      return { sent: false, skipped: true }
    }
    try {
      await transport.sendMail({
        from: { address: FOUNDER_EMAIL, name: FROM_NAME },
        to: list.map((address) => ({ address, name: (list.length === 1 && toName) || '' })),
        replyTo: replyTo || FOUNDER_EMAIL,
        subject,
        text,
      })
      return { sent: true }
    } catch (e) {
      console.error(`[mail] "${subject}" -> ${e?.code || 'error'} ${e?.responseCode || ''}`)
      return { sent: false }
    }
  }

  return { live, send }
}

/* What the traveller gets the moment a request lands. Plain text on purpose: it
 * reads as a note from a person, lands in the primary tab, and nothing in it can
 * break. No price, no promised turnaround. `payUrl` is the checkout for the plan that
 * fits the trip; it is absent when the trip is quoted or its length is not known. */
export function confirmationText({ name, destination, dates, party, resumeUrl, payUrl }) {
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
    'A founder reads every request and writes to you from this address.',
    '',
    ...(payUrl
      ? ['Ready to book? This is the plan that fits your trip (skip this if you have already paid):', `  ${payUrl}`, '']
      : []),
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
export function orderText({ name, product, label, hasRequest }) {
  const first = (name || '').trim().split(/\s+/)[0] || 'there'
  return [
    `Hi ${first},`,
    '',
    `Thank you. Your payment of ${label} for ${product} has gone through.`,
    '',
    ...(hasRequest
      ? ['We have your trip request. If you have not finished the detailed questions, the', 'link in your first email from us picks up where you left off.']
      : ['Next, tell us about the trip. It takes a couple of minutes:', `  ${SITE_ORIGIN}/plan-your-trip?ordered=1`]),
    '',
    'A founder will email you with any questions, and again on the day the research',
    'starts. Would you rather talk it through? Reply and ask for a call.',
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
