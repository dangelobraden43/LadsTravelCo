/* WHICH PLAN A REQUEST NEEDS, AND WHETHER IT IS ALREADY PAID.
 *
 * Jan 2 2027: a finished request ended on "a founder will reply" with no way to
 * pay. The Received screens now offer the plans, with the one that fits the trip
 * first. The fit comes from the length the traveller gave us; when they have not
 * said, nothing is marked and they choose. Plain JS so the tests can import it.
 * No amount lives here: prices come from Stripe through useCatalogue. */
import { nightsBetween } from './schema.js'

/* The plans are sold for groups up to this size (the Stripe product text). */
export const PLAN_PARTY_MAX = 6

/* Quiz lengths that fall inside one plan. '2 weeks+' can be either of two plans
 * and '4 to 6 nights' takes the plan that covers all of it. */
const BY_LENGTH = {
  'A long weekend': 'plan-weekend',
  '4 to 6 nights': 'plan-week',
  '7 to 9 nights': 'plan-week',
  '10 to 14 nights': 'plan-two-weeks',
}

export function planFor(s) {
  if (s.dateMode !== 'fixed') return BY_LENGTH[s.length] || null
  const n = nightsBetween(s.start, s.end)
  if (n === null) return null
  if (n <= 4) return 'plan-weekend'
  if (n <= 9) return 'plan-week'
  if (n <= 16) return 'plan-two-weeks'
  return 'plan-longer'
}

/* Groups over the limit and trips of 17 nights and up are quoted by a founder. */
export function needsQuote(s) {
  return s.adults + (s.kids || 0) > PLAN_PARTY_MAX || planFor(s) === 'plan-longer'
}

/* This device remembers which request it paid for, so nobody is asked to pay
 * twice. The checkout notes the request before leaving for Stripe; the success
 * page confirms it only once Stripe says the session is paid or clearing. */
const PAYING = 'lads-paying-request'
const PAID = 'lads-paid-request'
const storage = () => globalThis.window?.localStorage

export function notePaying(resume) {
  try {
    if (resume) storage().setItem(PAYING, resume)
    else storage().removeItem(PAYING)
  } catch {
    /* storage blocked: the offer may show again, and checkout still works */
  }
}
export function confirmPaid() {
  try {
    const r = storage().getItem(PAYING)
    if (!r) return
    storage().setItem(PAID, r)
    storage().removeItem(PAYING)
  } catch {
    /* ignore */
  }
}
export function isPaid(resume) {
  try {
    return Boolean(resume) && storage().getItem(PAID) === resume
  } catch {
    return false
  }
}
