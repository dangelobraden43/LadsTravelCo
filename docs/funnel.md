# The sales funnel: how a request travels, and what a founder does with it

Built December 14, 2026 (Phase 3 of the sales plan). Two people run this, so every
step is either automatic or a single column change in Airtable.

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
4. **The resume link** (`/plan-your-trip?resume=<token>`) reopens a request on any device,
   landing on the detail steps when the request is already in. It is in the confirmation
   email and behind "copy your link" on the Received screen. Treat it as private.

A row only moves forward: a later quick save never turns a Full row back to Quick, and
nothing the site does overwrites a Status a founder has set.

## Status: the lifecycle a founder drives

The site writes only `Draft` and `New`. Everything after that is set by hand in Airtable:

| Status | Meaning | Who sets it |
|---|---|---|
| Draft | Autosaved before any request was sent (rare since Dec 14) | site |
| **New** | A request landed and nobody has read it yet | site |
| Qualified | A founder read it, replied, and it is a real trip we will plan | founder |
| Proposal sent | Scope, price and a Stripe Payment Link went out by email | founder |
| Paid | The payment link was paid | founder |
| Run started / In review | The research run is going / the packet is being checked | founder |
| Delivered | The framework or guide is with the traveller | founder |
| Needs follow-up | Waiting on them | founder |
| Closed / Spam | No trip, or not a person | founder |

**To add Qualified, Proposal sent and Paid:** open the Intakes table, click the Status
field header → Edit field → add the three options. (The API cannot add select options.)

**Proposal and payment are offline on purpose.** There is no checkout on the site yet:
a founder writes the proposal, creates a Stripe Payment Link in the Stripe dashboard for
that amount, pastes it into the email, and moves the row to Proposal sent. Never change
Stripe account settings from code or an agent; the dashboard is the only place for them.

## Email

`api/_lib/mail.js` sends two plain-text emails the first time a request lands: a
confirmation to the traveller (what we have, the resume link, "a founder replies") and a
note to brady@ladstravel.com with the six things and the resume link, reply-to set to the
traveller. The traveller's email never states a price or a turnaround time.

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

**Until then,** turn on an Airtable notification so a lead is never missed: Intakes table →
Automations → "When record created" → "Send email" to brady@ladstravel.com. Two minutes,
no code.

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

The weekly questions: visits → `plan_click` → `quiz_view` → `quiz_quick_sent`. Where the
drop is biggest is the next thing to fix.

## Testing it without Airtable

```
npm run build && node tools/intake/dev-server.mjs
```

serves the built site at http://localhost:4180 with an in-memory store, logs every row it
would write, and logs the emails it would send. `npm test` covers the stage rules in
`tools/tests/intake-funnel.test.mjs`.
