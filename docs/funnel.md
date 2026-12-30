# The sales funnel: how a request travels, and what a founder does with it

> **Day-to-day operations live in [`docs/launch-ops.md`](launch-ops.md)**: the order loop,
> the Club loop, refunds, the daily checks. This file is the technical reference for the quiz,
> the Intakes row and the funnel events. The checkout and the webhook are in
> [`docs/stripe.md`](stripe.md).

Built December 14, 2026 (Phase 3 of the sales plan); the checkout joined it December 25 and
the Club events December 29. Two people run this, so every step is either automatic or a
single column change in Airtable.

## From the site to Airtable

1. **Every "Plan my trip"** on the site opens `/plan-your-trip`. An upcoming-trip card's
   "Customize this trip" opens it as `/plan-your-trip?trip=<id>`, which prefills the
   destination and the dates (the event's own dates when it is short enough to travel
   around, its months when it is a season) and shows a "Built around" card.
2. **The first screen is the whole request.** Six things: first name, email, where (or what
   it should feel like), when, how many, budget. "Send my request" writes one row in the
   Airtable base **Lads Intakes → Intakes** with **Status = New, Stage = Quick** and a
   `Submitted at` time, and shows the Received screen. That row is the lead. Nothing after
   this is required.
3. **The detail steps are optional.** "Add the details" continues into the six original steps
   (trip, crew, budget, style, details, wishes) and the boarding-pass review. Each step
   autosaves to the same row (Status stays New). "Send to the Lads" marks **Stage = Full**.
   `Submitted at` keeps the first time; the `Answers` column holds the whole quiz as JSON.
4. **The resume link** (`https://www.ladstravel.com/plan-your-trip?resume=<token>`) reopens a
   request on any device, landing on the detail steps when the request is already in. It is
   in the confirmation email and behind "copy your link" on the Received screen. Treat it as
   private. Every link the site or an email builds uses the **www** host (`SITE_ORIGIN` in
   `src/utils/site.js`): the apex 307-redirects.
5. **The marketing opt-in** ("Send me the occasional Lads email") is a checkbox on the first
   screen, **unticked by default** since Dec 29 2026. It lands in the `Opt in` column; the
   server accepts either value and never infers consent.

A row only moves forward: a later quick save never turns a Full row back to Quick, and
nothing the site does overwrites a Status a founder has set.

## Status: the lifecycle a founder drives

The site writes only `Draft` and `New`. Everything after that is set by hand in Airtable:

| Status | Meaning | Who sets it |
|---|---|---|
| Draft | Autosaved before any request was sent (rare since Dec 14) | site |
| **New** | A request landed and nobody has read it yet | site |
| Qualified ⚠️ | A founder read it, replied, and it is a real trip we will plan | founder |
| Proposal sent ⚠️ | Scope and the checkout link went out by email | founder |
| Paid ⚠️ | The checkout was paid (the Orders row is the record; this mirrors it on the request) | founder |
| Run started / In review | The research run is going / the packet is being checked | founder |
| Delivered | The plan is with the traveller | founder |
| Needs follow-up | Waiting on them | founder |
| Closed / Spam | No trip, or not a person | founder |

⚠️ **Qualified, Proposal sent and Paid do not exist in the Intakes Status field yet. They are
to be added by hand in the Airtable UI**: open the Intakes table, click the Status field
header → Edit field → add the three options. Neither the API nor the Airtable connector can
add select options. Until they exist, the proposal stage is tracked in Notes at Needs
follow-up (`docs/launch-ops.md`, section 3).

**Proposal and payment.** A founder writes the proposal and pastes the checkout link
`https://www.ladstravel.com/checkout?buy=<lookup key>&intake=<the row's Resume token>` into
the email; the `intake` part lands the paid order beside the request. The buyer pays on
Stripe's hosted page; the webhook writes the **Orders** row (Status Paid) with the Intake
token filled, and alerts both founders. Strangers can also buy without a request, from
`/pricing`. The amounts live only in the Stripe dashboard. ⛔ Never change a Stripe product,
price or setting from code or an agent; the dashboard (or the Stripe connector, on a
founder's word) is the only place for them. The old per-proposal Payment Link is retired:
every sale goes through the same Checkout and has an Orders row.

## Email

`api/_lib/mail.js` sends two plain-text emails the first time a request lands: a
confirmation to the traveller (what we have, the resume link, "a founder replies") and a
note to **both founders** (`FOUNDER_EMAILS`: brady@ and dawson@ladstravel.com) with the six
things and the resume link, reply-to set to the traveller. The traveller's email never states
a price or a turnaround time. The same file carries the order and Club alerts the webhook
sends (`docs/stripe.md`).

It sends through **MailerSend** and is a logged no-op until the key exists, so the quiz
works either way. To switch it on:

1. Create a MailerSend account (the free tier covers thousands of emails a month).
2. Add the domain `ladstravel.com` and put the DNS records it gives you (SPF, DKIM, return
   path) into Cloudflare. Verification takes minutes to an hour.
3. Create an API token with email-sending permission.
4. In Vercel → lads-travel-co → Settings → Environment Variables add
   `MAILERSEND_API_KEY` (the token) and, optionally, `MAIL_FROM` (defaults to
   brady@ladstravel.com, which must be on the verified domain). Redeploy.
5. Send a test request from the live quiz and check both inboxes. Vercel runtime logs show
   `[mail] … -> HTTP nnn` on a failure and `[intake] quick submit … mailed=true` on success.

**Until then,** the two Airtable automations drafted Dec 28 are the alerts, once they are
switched on in the Airtable UI: "New trip request: email the founders" (an Intakes row
reaches Status New) and "New order: email the founders" (a new Orders row). Both go to brady@
and dawson@.

## Funnel events (Umami)

`src/utils/track.js` sends custom events to the Umami site already loaded on every page.
Vercel Analytics custom events need a paid plan the project does not have, so Umami is the
funnel's source of truth. In Umami → Events:

| Event | Data | Meaning |
|---|---|---|
| `plan_click` | `source`: nav, hero, closing, how_it_works | A "Plan my trip" action |
| `trip_customize` | `trip` | "Customize this trip" on a card |
| `quiz_view` | `trip?` | The quiz opened |
| `quiz_quick_sent` | `trip?` | A request landed (the conversion that matters) |
| `quiz_details` | | The traveller went on to the detail steps |
| `quiz_full_sent` | | The full quiz landed |
| `club_interest` | `stage`: email, preferences; `source` | The Club interest list |
| `checkout_view` / `checkout_start` / `checkout_paid` | `key` | The checkout, by lookup key (`docs/stripe.md`) |

The weekly questions: visits → `plan_click` → `quiz_view` → `quiz_quick_sent` →
`checkout_paid`. Where the drop is biggest is the next thing to fix.

## Testing it without Airtable

```
npm run build && node tools/intake/dev-server.mjs
```

serves the built site at http://localhost:4180 with an in-memory store and a fake Stripe,
logs every row it would write, and logs the emails it would send. `npm test` covers the stage
rules in `tools/tests/intake-funnel.test.mjs` and the checkout in
`tools/tests/checkout.test.mjs`.
