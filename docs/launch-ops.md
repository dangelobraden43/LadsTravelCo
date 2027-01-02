# Launch operations: the first weeks of selling

Written December 28, 2026 for the January 1, 2027 launch. This is the manual for the two
people who run the company: what the system does on its own, what a founder does by hand,
and in what order. Technical detail lives in `docs/stripe.md` and `docs/funnel.md`; this
file is the day-to-day.

Three rules that shape everything here:

- **Prices live only in Stripe.** Nothing in code creates or changes a product. Every page
  and every email says "the price shown at checkout" and lets Stripe print the number.
- **A payment is real when the webhook says so.** A row in Airtable Orders is the record of
  a sale. If there is no row, there is no sale yet, whatever Stripe's page said.
- **The customer books everything.** We deliver a plan. We never hold their money for a
  hotel, a flight or a ticket.

## What is for sale

Six Stripe products, each with a lookup key. The key is the whole link between Stripe and
the site; a price with no lookup key is invisible on purpose.

| Lookup key | What it is | Billing |
|---|---|---|
| `plan-weekend` | A plan for a weekend trip | One time |
| `plan-week` | A plan for about a week | One time |
| `plan-two-weeks` | A plan for about two weeks | One time |
| `plan-longer` | A plan for a longer trip | One time |
| `club-three-trips` | Lads Travel Club, three plans in a year | Yearly |
| `club-six-trips` | Lads Travel Club, six plans in a year | Yearly |

Every plan, whichever size, comes with the same five things. They are the promise, so they
are what the questions, the research and the re-check are built around:

1. A founder plans it from their answers, with questions by email. A call only if they ask (Jan 2 2027).
2. A researched plan on a private link, with the sources beside every fact.
3. One round of changes.
4. A re-check ten days before departure.
5. A group of up to six people. The customer books everything themselves.

Club terms: the member's year starts at their first trip, not at purchase. We reply within
two business days. A member can cancel any time; a full refund is available for fourteen
days or until the first plan is delivered, whichever comes first.

---

## 1. The two doors

A sale starts one of two ways. Both end at the same Stripe checkout and the same Orders row.

### Door one: a stranger buys on /pricing

1. They read `https://www.ladstravel.com/pricing` and press a Buy button. The button exists
   only for a key the Stripe catalogue returned, and the amount on it is Stripe's.
2. They land on `/checkout?buy=<key>`, which shows the item and a Pay button.
3. Pay creates a Stripe Checkout Session and sends the browser to Stripe's own payment
   page. No card detail touches our code.
4. They pay. Stripe sends them back to `/checkout/success`, which reads the session and
   says a founder will be in touch.
5. Stripe calls `/api/stripe-webhook`. The webhook checks the signature and writes one
   **Orders** row: Status **Paid**, email, name, product, key, amount, currency, mode and
   the payment intent id. Intake and Trip are empty because nobody sent them a link.
6. The Airtable automation on a new Orders row emails brady@ladstravel.com.

### Door two: a founder sends a proposal link

1. A request is in **Intakes** (it came in through `/plan-your-trip`). A founder has read
   it, replied, and had the call or a few emails.
2. The founder sends the proposal email (template: `docs/templates/proposal-email.md`)
   containing

       https://www.ladstravel.com/checkout?buy=<key>&intake=<the row's Resume token>

   The `intake` part is the Intakes row's Resume token (the same 32-character string that is
   in the row's resume link). It ties the payment to the request. Use the `www` host: the
   apex redirects, and a redirect in a payment link is a hop we do not need.
3. The customer opens the link, sees the item and Stripe's price, pays on Stripe's page.
4. The webhook writes the Orders row as above, with the **Intake** column filled, so the
   order and the request sit side by side.

### What goes out by email today, and what does not

| Email | Who sends it | Status today |
|---|---|---|
| Alert to brady@ on a new Orders row | Airtable automation | Works once the automation is switched on in the Airtable UI |
| Alert to brady@ when an Intakes row reaches New | Airtable automation | Works once the automation is switched on in the Airtable UI |
| Stripe's own receipt to the buyer | Stripe | **Off** until turned on in the Stripe dashboard (Settings, Emails, Successful payments) |
| Our "your order is in" note to the buyer | `api/_lib/mail.js` from the brady@ mailbox | Sends once `GMAIL_APP_PASSWORD` is set in Vercel (`docs/funnel.md`, Email) |
| Our "Paid:" alert to the founder address | same | same |
| Our "your request is with us" note after a quiz submit | same | same |

So in the first weeks the buyer hears nothing automatic except the success page. **The
first reply after a payment is a founder's email, and it is the only confirmation they
get.** That is why it goes out within one business day, every time.

---

## 2. The order loop

One pass through the loop, from a new Paid row to Delivered. The Status column of the
**Orders** row carries the order; the matching **Intakes** row (if there is one) carries
the research state.

| Step | Orders Status | Intakes Status | Who |
|---|---|---|---|
| Webhook writes the row | Paid | unchanged | system |
| First reply sent with any questions | Paid | Needs follow-up (waiting on their answers) | founder |
| Delivery date agreed, **"we start today" email sent** | Paid | Run started | founder |
| Research run finished, founder reviewing | Paid | In review | founder |
| Private link sent | Paid | Delivered | founder |
| Round of changes done, re-check done | Delivered | Delivered | founder |

A buyer from door one has no Intakes row. Create one by hand in Airtable with their name,
email and what they tell you, so the research state has somewhere to live, and put
the Orders row's session id in the Intakes Notes so the two can be found from each other.

### Step 1. The new Paid row

- Open Airtable, base `appMZByKEjR93axZb`, table **Orders**. Check Status is **Paid**
  (not Pending; see section 6 for Pending).
- If **Intake** is filled, open the Intakes row with that Resume token and read the request.
- If **Intake** is empty, this is a stranger from `/pricing`. You know their email, their
  name if they gave one, and the product. Nothing else yet.

### Step 2. Reply within one business day

Send `docs/templates/order-reply.md`. It thanks them, says what they bought in plain words,
and asks the one or two things you still need. Nothing about price beyond "as shown at checkout".
Move the Intakes row to **Needs follow-up** while you wait on answers.

### Step 3. Settle the details (by email; a call only if they ask)

⛔ **The day you start the research, send the "we start today" email** (`order-reply.md`, Version C).
The full refund ends at that email (`/refunds`), so no email means the full refund still stands.

If they want a call, use `docs/templates/call-agenda.md`. Either way there are three jobs:

1. **Learn the trip.** Where, when, who (up to six), how they like to travel, what they have
   already booked, what must happen and what must not, budget as a range.
2. **Set expectations.** What they get (the five things above), that they book everything,
   that the plan arrives on a private link with sources, that there is one round of changes.
3. **Agree the delivery date.** Write it down and repeat it back. The date has to leave
   room for the research run, your review, their round of changes, and the re-check ten
   days before departure. If the trip is less than three weeks away, say so and
   agree a tighter plan.

Put the notes in the Intakes row (the Notes field, or the Answers field if
you prefer the quiz shape) and move it to **Run started**.

### Step 4. The research run

Two tools. Pick by the shape of the trip:

| The trip | Use | Why |
|---|---|---|
| One destination (a city, a region, a country) and the customer has not booked stays yet | `/research <destination>` from a fresh Claude Code session | It runs the twelve research agents in waves, then the verifier, then the architect, and produces a founder review packet |
| A trip with booked stays and dates, several bases, or driving between them | The `trip-guide` skill | It pins each stay by provenance, runs one research run per region plus one for the drive, verifies, and builds the phone-first guide |

Both are run from the repo in a fresh session (agents created mid-session are not
dispatchable in that session). Both write to `internal/research/<slug>/<runId>/`, which is
gitignored. The `/research` run ends in `PACKET.md`; the trip-guide run ends in a data file
and a guide built from verdicts only.

Rules that do not bend:

- **Never publish raw research.** Only findings the verifier confirmed or corrected go into
  a plan. A weakened finding uses the verifier's wording. Unverifiable items are dropped or
  shown under a clear "check before booking" flag, never mixed into the confirmed list.
- **Ranges, never point prices**, for anything a third party charges. Official government
  fees may be exact with a source and a check date.
- **No operator is recommended** in a category where we take affiliate revenue. Tiers
  describe what changes as you pay more; who to pay is theirs to choose.
- **Every fact carries its source.** That is what the customer paid for.
- Run `node tools/research/validate.mjs` on every agent file. A subagent's claim that it
  checked its own work is not validation.

### Step 5. Founder review and the private link

Read the packet or guide data yourself before anything reaches the customer. You are
looking for: a place that has closed, a date that has passed, a price written as a point, a
claim with no source, anything that reads as our voice when it is research, and anything
that recommends an operator. Move the Intakes row to **In review** while you do.

How a plan is delivered today: **a private claude.ai artifact**, the same pattern as the
Ryder Cup 2027 guide and the Gorge & Ridge guide. The trip-guide tooling builds it:

    node tools/trip-guide/build-data.mjs <data.json> <runDir...>
    node tools/trip-guide/build-guide.mjs <data.json> <plan.mjs> <guide.html>

then publish the HTML as a private artifact and share the link with the customer (the
Ryder Cup guide was shared as "Can interact" so the group could mark places). The rules
learned on those two guides apply to every customer plan:

- Never gate content behind settings or toggles. Show every option as a complete, readable
  plan; a labelled default is fine.
- Places live under the real town they are in, written once.
- Prices for a foreign trip read in the local currency first with dollars alongside, at a
  stated, dated rate.
- No fact-check chip on every line. Sources live in a drawer per chapter; a line that rests
  on an unconfirmed fact says "check before booking".
- Booking links at the top, ordered by deadline, official sources only.
- No traveller names on the guide.
- Test the page under the artifact viewer before sending the link (the first Ryder Cup
  build never opened because of a script the viewer refuses).

Send the link with a short note: what is in it, what to read first, that one round of
changes is included, and the date of the re-check. Move the Intakes row to **Delivered**.

### Step 6. One round of changes

They reply with changes. Collect them into one list, make them in one pass, republish the
same artifact (same link), and confirm by email what changed. If a change needs new
research (a new town, a new week), it goes through the verifier like anything else.

Further rounds are at your discretion; the product promises one.

### Step 7. The re-check, ten days before departure

Checklist: `docs/templates/recheck-checklist.md`. Put the date in your calendar when the
plan is delivered. Re-read, from the organiser's own page in every case:

- **Travel windows and dates**: every event date, every opening date, every season start.
- **Tickets and permits**: still on sale, release dates that have passed, anything sold out.
- **Closures**: every place on the plan that could have closed for the season, for works,
  or for good. Renames too.
- **Prices**: every range still holds; anything that has moved gets the new range and a new
  check date. Still never a point.
- **Transport**: strikes, timetable changes, a route that stopped running.

Republish the artifact with the changes and email the customer what moved and what did not.
Then set the Orders row to **Delivered**. The row is final from there: a late Stripe event
can never move it back.

---

## 3. The intake loop

Requests arrive through `/plan-your-trip`. The first screen is six fields and writes a row
with Status **New**, Stage **Quick**. The optional detail steps make it Stage **Full**. The
site only ever writes Draft and New; everything after that is yours.

| Status | Meaning | Next move |
|---|---|---|
| Draft | Autosaved before a request was sent | Leave it; it may become New |
| **New** | A request landed, nobody has read it | Read it, reply, move it |
| Needs follow-up | Waiting on them (a question, a proposal) | Chase after three business days |
| Run started | Paid and the research run is going | Review when the packet lands |
| In review | You are reading the packet or guide | Deliver |
| Delivered | The plan is with them | Re-check ten days out |
| Closed | No trip, or they went quiet after two chases | Nothing |
| Spam | Not a person | Nothing |

The Airtable automation emails both founders when a row reaches New (once it is switched
on). Check the table daily regardless; see section 7.

### How an intake becomes a sale

1. **Read the row the day it lands.** Six fields tell you the destination, dates, group size
   and budget. Decide if it is a trip we can plan well. If not, say so kindly and close it.
2. **Reply with a question or two.** Offer a call only if they want one. Keep the thread on brady@ or
   dawson@ so the whole conversation is in one place. Move the row to **Needs follow-up**.
3. **Pick the product.** Weekend, week, two weeks, or longer, by the length of their trip.
   Club if they talk about more than one trip in the year.
4. **Send the proposal** (`docs/templates/proposal-email.md`). It names the destination, the
   dates, the group, the five things they get, the delivery date you are proposing, and the
   checkout link with their Resume token:

       https://www.ladstravel.com/checkout?buy=<key>&intake=<Resume token>

   **No price in the email body.** The line is "the price is shown at checkout". The one
   exception is a Longer trip you have quoted by hand (section 6): then the email names the
   amount you agreed, because the one-off price was made for them.
5. **Wait on the Orders table.** When they pay, a row appears with their Intake token. From
   there it is the order loop, section 2, starting at the first reply (which, if you have
   already talked, can be short: the delivery date confirmed).
6. If they do not pay within a week, one gentle follow-up. After two, **Closed**.

Note on statuses: the proposal stage has no Status of its own. The list today is Draft, New,
Spam, Needs follow-up, Run started, In review, Delivered, Closed. A proposal that is out
sits at **Needs follow-up** with "Proposal sent <date>" in Notes. Section 8 covers adding
Qualified, Proposal sent and Paid by hand.

---

## 4. The Club loop

A Club purchase is a yearly Stripe subscription (`club-three-trips` or `club-six-trips`).

### At purchase

1. The webhook writes an Orders row exactly like a plan: Status **Paid**, Mode
   `subscription`, the amount Stripe charged, and the subscription id (`sub_…`) as the first
   line of Notes, so the membership can be found in Stripe from the row. One row, for the
   first payment.
2. Reply within **two business days** (the Club promise). The reply welcomes them, explains
   that their year starts with their first trip, and asks what that trip is.
3. Record in the Orders row **Notes**: `Club <three|six> trips. Year starts: <date of first
   trip, or "not started">. Plans used: 0 of <3|6>.` There is no dedicated field yet; Notes is
   the record until one exists. Update the line each time a plan is delivered.

### Each trip

Every Club trip runs through the order loop in section 2: questions, run, review, link, one
round of changes, re-check. Create an Intakes row per trip (or ask them to use
`/plan-your-trip` so the row writes itself) and put the Orders session id in its Notes so
the trip is traceable to the membership. When a plan is delivered, update the
"Plans used" count in the Orders Notes. The first delivered plan is the day the year
starts: write that date into Notes.

### The monthly note

Once a month, a short email to every active member: what is coming up in the next two to
three months that fits their trips, one or two things we have re-checked, and a reminder of
how many plans they have left. Plain text, from a founder, no price in it. Keep a list of
who was sent what in the Orders Notes or a view on Orders filtered to Mode `subscription`.

### Extra plans beyond the membership

A member who has used all their plans and wants another buys a one-time plan at the member
rate. Create the member-rate price in the Stripe dashboard (a separate price on the same
plan product with a lookup key such as `plan-week-member`), and send them the checkout link
with that key. Nothing in code changes. If a member rate has not been decided, say so and
send the standard key; never invent one.

### Cancellation and refund

A member can cancel at any time. Two different things have to happen in Stripe, because a
cancellation and a refund are separate events:

1. **Cancel the subscription** so it does not renew: Stripe dashboard, Customers, the
   member, their subscription, Cancel subscription. Stripe fires
   `customer.subscription.deleted`; the webhook finds the member's latest Club row (by
   Stripe customer id) and appends `Cancelled <date> (<reason>). Subscription sub_… ended
   and will not renew.` to its Notes, leaving Status as it is, and emails both founders.
   Nothing to write by hand: the event has been on the endpoint since Dec 30 2026
   (`docs/stripe.md`, the event list at the top).
2. **Refund, if inside the window.** The full refund is available for fourteen days from
   purchase or until their first plan is delivered, whichever comes first. If they qualify,
   refund the payment (section 5). The webhook moves the row to **Refunded** on its own.
   If they are outside the window, the membership runs to the end of its year and does not
   renew; the row stays Paid.

### Renewals, a year later

Stripe raises the renewal invoice itself. When it pays, the webhook writes a **new Orders
row** keyed by the invoice id (Session `in_…`): Status Paid, Mode `subscription`, the product
and key from the subscription's price, and a Notes line `Renewal of subscription sub_… for
<start> to <end>. Previous order: <the first-year row>`. Both founders get a `Renewed:` email.
Treat the new row as the member's record for the new year: reset the plans-used count in its
Notes and send the welcome-back note. No email goes to the member from us; Stripe's receipt
does.

If the card fails, Stripe retries on its schedule and fires `invoice.payment_failed` each
time. The webhook writes a **Pending** row for that invoice with a Notes line per attempt
(`Payment failed <date>: renewal attempt N, Stripe retries on <date>`) and emails both
founders. If a retry pays, the same row turns Paid on its own. If Stripe gives up, it ends the
subscription and the cancellation note above lands on the member's latest row. Stripe's own
"failed payment" emails to the member are on in Settings → Subscriptions and emails.

All three Club events (`invoice.paid`, `invoice.payment_failed`,
`customer.subscription.deleted`) are handled in code and on the Stripe endpoint since Dec 30
2026 (`docs/stripe.md`, top). ⚠️ Before the first anniversary, confirm the Vercel key can read
Subscriptions (a restricted key needs that permission for the renewal handler).

---

## 5. Refund handling in Stripe

1. Open `https://dashboard.stripe.com/payments` and find the payment (search by email or
   the amount and date). The Orders row holds the **Payment intent** id, which pastes
   straight into Stripe's search.
2. Open the payment and press **Refund**. Full refund unless you have agreed a partial one
   in writing. Pick a reason; "Requested by customer" is usual.
3. Stripe fires `charge.refunded`. The webhook finds the Orders row by payment intent and
   sets Status **Refunded**. Check the row within a few minutes. If it did not move, set it
   by hand and look at the Vercel logs for `[stripe]` (section 6).
4. A partial refund also sets **Refunded** on the row, because the webhook does not
   distinguish. Write the partial amount in Notes so the row tells the truth.
5. Email the customer that the refund is issued and that it reaches their card in five to
   ten business days (Stripe's own figure; say "usually").
6. For a Club refund, also cancel the subscription (section 4), or it renews.

Refunded is final: a later Stripe event never moves the row back.

---

## 6. Failure modes and what to do

### A payment went through but there is no Orders row

1. Vercel, the project, **Logs**, filter on `[stripe]`. Look for `rejected` (a bad
   signature: the webhook secret in Vercel does not match the endpoint in Stripe), `save
   failed` or `lookup failed` (Airtable was down or the token is wrong), or nothing at all
   (Stripe never reached us).
2. Stripe dashboard, `https://dashboard.stripe.com/webhooks`, the endpoint for
   `https://www.ladstravel.com/api/stripe-webhook`, the **Events** list. A failed delivery
   shows red with the response code. Stripe retries on its own for up to three days when we
   answered 500.
3. Press **Resend** on the event. The webhook is idempotent: a second delivery of a paid
   session writes the row once and never sends a second email.
4. If the signature is being rejected, compare the signing secret shown on the endpoint
   with `STRIPE_WEBHOOK_SECRET` in Vercel (via the Vercel CLI, `vercel env ls`), fix the
   Vercel value, redeploy, then resend.
5. If nothing works within the hour, create the Orders row by hand from the Stripe payment
   (email, product, amount, payment intent id, Status Paid) so the order loop can start.
   The customer should never wait on our plumbing.

### Status is Pending

A bank-debit payment completed the session before the money cleared. Stripe sends
`async_payment_succeeded` when it clears (hours to a few days) and the row moves to Paid,
or `async_payment_failed` and it moves to **Failed**. Reply to the customer within one
business day anyway, saying the payment is being processed;
start the research run only when the row says Paid.

### Duplicate purchase

The same person bought twice (two rows, two sessions, within minutes). Email them the same
day, confirm which one they meant, refund the other (section 5). The refunded row goes to
Refunded on its own; note "duplicate of <session>" in both rows.

### A buyer with no intake

A `/pricing` sale carries no Resume token. Everything you need comes from the form and your emails. Send them the
`/plan-your-trip` link (their order email carries it too), or create an Intakes row by hand,
and cross-reference the session id in Notes.

### A Longer trip that needs a custom quote

`plan-longer` is the standard price for a longer trip. When the trip is unusual (a month,
several countries, a large group inside the limit of six, very detailed requirements) and
you want to quote it:

1. Agree the scope with them. Decide the amount; that is a founder decision and is made
   by a founder, not by anything in this repo.
2. Stripe dashboard, `https://dashboard.stripe.com/products`, the **plan-longer** product,
   **Add another price**. One-time, the amount you agreed. Under Advanced, lookup key
   `plan-longer-<token>` where `<token>` is their Resume token (or the first eight characters
   of it; it only has to be unique and lower case).
3. Send the proposal email with `?buy=plan-longer-<token>&intake=<token>`. This is the one
   email where the amount may appear in the body, because it was made for them.
4. After they pay, **archive that price** in Stripe so the link stops working. The row is
   already written.

### The checkout page says "Payments are not open yet"

`STRIPE_SECRET_KEY` is missing from Vercel Production or the deploy has not picked it up.
Check `vercel env ls`, then redeploy. Every `/api/checkout` call answers 503 until it is
there.

### A product does not show on /pricing or at /checkout?buy=

The price is archived, the product is archived, or the lookup key is missing or
misspelled. Open the product in Stripe and check the price's lookup key under Advanced.
The catalogue is cached for five minutes at the edge, so a fix takes up to five minutes to
show.

---

## 7. Launch day, and the first two weeks

### The launch-day checklist, January 1, 2027

In order. Each line is a thing to open and look at, not a thing to remember.

1. `https://www.ladstravel.com/` loads, the nav shows **Plan my trip**, and the launch
   wording no longer says "launching".
2. `https://www.ladstravel.com/api/checkout` returns JSON with six items, keys
   `plan-weekend`, `plan-week`, `plan-two-weeks`, `plan-longer`, `club-three-trips`,
   `club-six-trips`, each with an amount. Six, no more, no fewer. If it returns 503,
   section 6.
3. `https://www.ladstravel.com/pricing` shows the six with Buy buttons and the amounts match
   what Stripe holds (open `https://dashboard.stripe.com/products` beside it).
4. `https://www.ladstravel.com/checkout?buy=plan-week` shows the item and a Pay button. Do
   not pay. Check `?buy=nonsense` says not available rather than erroring.
5. `https://www.ladstravel.com/plan-your-trip` submits a quick request. Use a real founder
   email. Then open Airtable `https://airtable.com/appMZByKEjR93axZb`, table Intakes: the row
   is there, Status New, Stage Quick. Check both founder inboxes for the Airtable automation
   email. If no email arrives, the automation is off (section 8).
6. `https://dashboard.stripe.com/webhooks`: the endpoint for
   `https://www.ladstravel.com/api/stripe-webhook` is enabled, listening to the four events
   (`checkout.session.completed`, `checkout.session.async_payment_succeeded`,
   `checkout.session.async_payment_failed`, `charge.refunded`), and shows no failures.
7. One real test purchase of `plan-weekend` by a founder on their own card. Confirm: the
   success page, an Orders row with Status Paid within a minute, the Airtable automation
   email to both founders. Then refund it (section 5) and confirm the row goes to Refunded.
   Write "launch-day test" in its Notes. This is the only end-to-end proof there is.
8. `https://dashboard.stripe.com/settings/emails`: note whether Successful payments is on.
   If it is off, buyers get no receipt from anyone until a founder replies (section 8).
9. Vercel, the project, Logs: the test purchase shows `[checkout] session` and
   `[stripe] checkout.session.completed`, and `[mail] skipped` confirms the no-op is what
   you expect rather than an error.
10. `https://www.ladstravel.com/club` and `https://www.ladstravel.com/2027` load, and the
    homepage trip cards link to `/plan-your-trip?trip=<id>`.
11. Phone pass: open `/`, `/pricing`, `/checkout?buy=plan-week` and `/plan-your-trip` on a
    real phone. Buttons reachable, nothing cut off, nothing scrolling sideways.
12. Umami: `plan_click`, `checkout_view`, `checkout_start` and `checkout_paid` events from
    the test run are visible.

### The daily ten minutes, for the first two weeks

| Minute | Open | Look for |
|---|---|---|
| 1 to 2 | Airtable, Orders | New Paid rows. Each one gets a reply today. Any Pending older than two days, any Failed |
| 3 to 4 | Airtable, Intakes | New rows (reply today), Needs follow-up older than three business days (chase), anything Delivered with a re-check due this week |
| 5 | Stripe, Payments | Any payment with no matching Orders row (section 6). Any dispute |
| 6 | Stripe, Webhooks | Any red event in the last 24 hours. Resend if so |
| 7 | Vercel, Logs | `[stripe] rejected`, `save failed`, `webhook error`, `[airtable] ... HTTP` |
| 8 | Inboxes, brady@ and dawson@ | Replies on open threads. Nothing sits more than one business day |
| 9 | Umami | Visits, `plan_click`, `quiz_quick_sent`, `checkout_view`, `checkout_paid` for yesterday. Where the drop is biggest is the next thing to fix |
| 10 | Calendar | Calls today, re-checks due in the next three days |

End of week one and week two: a thirty-minute read of every Orders row against its
Intakes row. Every order has a delivery date agreed, a run started or a reason it has not,
and a re-check in the calendar.

---

## 8. Still not set up (owned by a founder)

Each of these is a founder action in a dashboard. None of them blocks taking a payment; all
of them make the first weeks easier.

| Item | Where | Effect of leaving it |
|---|---|---|
| **Site email**: a Google app password for brady@, saved as `GMAIL_APP_PASSWORD` in Vercel Production, redeploy (`docs/funnel.md`, Email) | Google, Vercel | No confirmation email to a traveller who sends a request, no order note to a buyer, no `Paid:` alert to the founder address. Everything relies on the Airtable automations and a founder's reply |
| **Stripe receipts**: Settings, Emails, Successful payments on | `https://dashboard.stripe.com/settings/emails` | The buyer gets no receipt from anyone until a founder emails them |
| **Airtable automation, new Orders row**: email brady@ | Airtable, base `appMZByKEjR93axZb`, Automations, switch on | A sale lands silently; it is found only in the daily check |
| **Airtable automation, Intakes row reaches New**: email brady@ | same | A request lands silently; same |
| **Intakes Status choices** Qualified, Proposal sent, Paid | Airtable, Intakes table, Status field header, Edit field, add options | The proposal stage is tracked in Notes at Needs follow-up. The connector cannot add select options, so this is a hand edit |
| **A Club fields pass on Orders**: Year start, Plans used, Cancelled | Airtable, Orders table | Notes carries it until then |
| ~~Renewal and cancellation events in the webhook~~ code done Dec 29 2026, events on the endpoint Dec 30 2026. **Still to do: give the Vercel Stripe key Subscriptions read if it is a restricted key** | Stripe, Developers, API keys, the restricted key, edit permissions | A renewal would 500 at the subscription read and Stripe would keep retrying; check before the first anniversary |
| **Member rate price** for extra Club plans (section 4) | Stripe, Products | Members pay the standard key until a founder decides the rate |

When an item is done, strike it here in the same commit as the change that made it true.

## Related files

- `docs/stripe.md`: the checkout and webhook in detail, and the local run.
- `docs/funnel.md`: the quiz, the Intakes row, the funnel events.
- `docs/templates/proposal-email.md`, `order-reply.md`, `call-agenda.md`,
  `recheck-checklist.md`: ready to paste.
- `.claude/skills/research/SKILL.md` and `.claude/skills/trip-guide/SKILL.md`: how a plan is
  researched and built.
