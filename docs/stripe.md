# Stripe: how a payment works on ladstravel.com, and what the code does

> **Day-to-day operations live in [`docs/launch-ops.md`](launch-ops.md)**: the order loop,
> the Club loop, refunds, failure modes, the daily checks. This file is the technical
> reference for the checkout and the webhook. The quiz and the Intakes row are in
> [`docs/funnel.md`](funnel.md).

## Webhook events the Stripe endpoint listens for

The endpoint `we_1Ur4mcKN4PTrzlMc6x46X7hj` → `https://www.ladstravel.com/api/stripe-webhook`
was created Dec 26 2026 with the first four events; the last three were added to the code on
Dec 29 2026 and **to the endpoint on Dec 30 2026 through the Stripe connector, on Brady's go**.
⚠️ If `STRIPE_SECRET_KEY` is a restricted key it also needs **Subscriptions read** for the
renewal handler (it retrieves the subscription to name the product); the first renewal cannot
arrive before the first Club year ends, so this is owed before then, not before launch.

| Event | Added to the endpoint | What the code does with it |
|---|---|---|
| `checkout.session.completed` | Dec 26 2026 | Orders row (Paid, or Pending for a bank payment), buyer note, founder alert |
| `checkout.session.async_payment_succeeded` | Dec 26 2026 | Pending → Paid, then the two emails |
| `checkout.session.async_payment_failed` | Dec 26 2026 | row → Failed |
| `charge.refunded` | Dec 26 2026 | row → Refunded (found by payment intent) |
| `invoice.paid` | Dec 30 2026 | a Club renewal: a new Paid row keyed by the invoice, founder alert |
| `invoice.payment_failed` | Dec 30 2026 | a failed renewal attempt: a Pending row for the invoice, founder alert |
| `customer.subscription.deleted` | Dec 30 2026 | a membership ended: "Cancelled" line in the member's latest Club row, founder alert |

Exactly these seven. ⛔ Never change the endpoint, a product or a price from code; the webhook
only reads what arrives.

## The rules

- **Prices live in the Stripe dashboard, never in code.** The site sells whatever a founder has
  put on sale there, at the price there. A deploy can never change what is for sale or what it
  costs. This is how the standing rule "never invent or publish a price" survives a checkout:
  the only price a page can print is one Stripe sent it. The amounts are not written in this
  repo anywhere; read them from the dashboard or `GET https://www.ladstravel.com/api/checkout`.
- **Stripe hosts the payment form.** No card number touches our code. The browser is sent to
  Stripe's page and comes back when it is done.
- **The www host.** The apex `ladstravel.com` answers everything with a 307 to
  `www.ladstravel.com`, and Stripe does not follow redirects. The webhook endpoint, the
  success and cancel URLs and every link in an email use the www host, all read from
  `SITE_ORIGIN` in `src/utils/site.js` (`tools/tests/site-origin.test.mjs` fails if the apex is
  typed under `src/`, `public/` or `api/`).
- **A payment is real when the webhook says so.** The Orders row is the record of a sale.

## Setup (done, Dec 26 2026; kept for the next time a key rotates)

1. **Keys.** `STRIPE_SECRET_KEY` in Vercel (Production) is the live secret key. ⛔ The Vercel
   variable name must be exactly `STRIPE_SECRET_KEY`: a key saved under any other name is not
   read, and a Sensitive variable cannot be renamed or read back (the Dec 26 saga). A
   restricted key needs Checkout Sessions write, Prices read, Products read, Customers write,
   and, for the Club events, Subscriptions read. The publishable key is **not needed**: the
   site never loads Stripe in the browser. ⛔ Never paste the secret key into chat, a commit,
   or a `VITE_`-prefixed variable (those ship in the bundle).
2. **Webhook.** The endpoint above, with the seven events; its signing secret is
   `STRIPE_WEBHOOK_SECRET` in Vercel. Redeploy once after either variable changes.
3. **Receipts.** Stripe → Settings → Emails → "Successful payments" on, so the buyer gets
   Stripe's receipt. Our own note to the buyer and the founder alerts need
   `MAILERSEND_API_KEY`; without it the site logs the skipped email and nothing else is
   affected (`docs/funnel.md`, Email).
4. **Products.** Six, created Dec 26 2026, each with one active price carrying a **lookup key**:
   `plan-weekend`, `plan-week`, `plan-two-weeks`, `plan-longer` (one-time) and
   `club-three-trips`, `club-six-trips` (yearly subscriptions). The lookup key is the whole link
   between a product and the site; a price with no lookup key is invisible to the site on
   purpose. **Archiving** the product (or the price) in the dashboard takes it off sale
   everywhere within five minutes; nothing needs deploying. To add a product: Product
   catalogue → Add product → on the price, Advanced → lookup key (lower case, digits, hyphens).

Without `STRIPE_SECRET_KEY` every `/api/checkout` call answers 503, `/pricing` shows no Buy
buttons and `/checkout` says "Payments are not open yet." Nothing else on the site changes.

## How a sale reaches the code

Two doors, one checkout (the founder's side of each is in `docs/launch-ops.md`, section 1):

1. **`/pricing`.** The page reads the catalogue (`GET /api/checkout`) and renders a Buy button
   for every key that comes back, at Stripe's amount. Before launch day the page says the
   products open January 1 (`isLaunched()` in `src/utils/launch.js` flips it at midnight).
   A button opens `/checkout?buy=<key>`.
2. **A proposal link.** A founder who has read a request in Airtable Intakes writes the
   proposal and pastes `https://www.ladstravel.com/checkout?buy=<key>&intake=<Resume token>`
   into the email. The `intake` part lands the paid order beside the request it answers
   (Orders → Intake). A link from a trip page can carry `&trip=<bucketList id>` instead.

`/checkout?buy=<key>` shows the item from the catalogue and a Pay button, which `POST`s to
`/api/checkout` and sends the browser to Stripe's hosted page. Stripe returns the buyer to
`/checkout/success?session_id=…`, which reads a summary of the session (no card data) and
says a founder will be in touch. Then the webhook writes the Orders row.

The old Payment Link flow (a founder creating a Payment Link in the dashboard per proposal) is
retired: every sale, from either door, goes through the same Checkout Session and the same
webhook, so every sale has an Orders row.

## What the webhook writes

**Airtable base `appMZByKEjR93axZb` (Lads Intakes), table Orders** (`tblmdotznQE2EVsQ8`).
Fields: `Session` (the key: a Checkout session id `cs_…`, or an invoice id `in_…` for a Club
renewal) · `Status` (single select: **Paid / Pending / Failed / Refunded / Delivered**, no
other choice; `Delivered` is set by a founder) · `Email` · `Name` · `Product` (the line item
as Stripe names it) · `Key` (the lookup key) · `Amount` · `Currency` · `Paid at` · `Intake`
(the Intakes Resume token) · `Trip` · `Payment intent` · `Customer` (Stripe customer id) ·
`Mode` (`payment` or `subscription`) · `Receipt sent` (checkbox) · `Notes` (multiline; the
founders' column, which the webhook only ever appends to).

| Event | Row |
|---|---|
| `checkout.session.completed` / `async_payment_succeeded` | Upsert by session id. Paid, or Pending until a bank payment clears. On a paid row with `Receipt sent` unticked: a plain-text note to the buyer and an alert to both founders, then the box is ticked. For a subscription checkout the row's Notes starts with the subscription id, written once on creation |
| `checkout.session.async_payment_failed` | Status → Failed, unless the row is Delivered or Refunded |
| `charge.refunded` | The row is found by payment intent; Status → Refunded. Partial refunds also read Refunded: write the partial amount in Notes |
| `invoice.paid`, `billing_reason = subscription_cycle` | **A new row keyed by the invoice id**: Paid, the member's email and name from the invoice, `Product` and `Key` from the subscription's price (the subscription is retrieved with its price's product expanded), `Mode` subscription, `Customer`, the `Intake` from the subscription's metadata, `Paid at`. Notes: `Renewal of subscription sub_… for <start> to <end>. Previous order: <the member's latest Club row>.` One founder alert. No email to the member (Stripe's receipt). Other `billing_reason`s (the first invoice, a proration) are acknowledged and ignored |
| `invoice.payment_failed` | A row keyed by the same invoice id, Status **Pending** (unless the row is already Paid, Delivered or Refunded), with a Notes line per attempt: `Payment failed <date>: renewal attempt N, Stripe retries on <date>`. One founder alert per attempt. When a retry pays, `invoice.paid` moves the same row to Paid. The first invoice of a subscription is ignored (the checkout events carry it) |
| `customer.subscription.deleted` | The member's **latest Club row** is found by Stripe customer id (`Mode = subscription`, newest `Paid at`). Its Notes gets `Cancelled <date> (<reason>). Subscription sub_… ended and will not renew. Status left as <Status>.` **Status is not changed**, because the Orders choices are Paid / Pending / Failed / Refunded / Delivered and a cancellation is none of them; the refund, if due, is a separate dashboard action that fires `charge.refunded`. One founder alert, sent even when no row is found |

Idempotency: a row is keyed by session or invoice id, the buyer note by `Receipt sent`, and
each of the three Club events stamps its Stripe event id into the Notes line it writes and does
nothing when that id is already on the row. A row a founder moved to Delivered or Refunded is
never moved backwards. An Airtable failure (lookup or write) answers **500** so Stripe retries
later rather than losing the order; a Stripe API failure during a Club event propagates to the
same 500.

Founder alerts go to **both** `brady@ladstravel.com` and `dawson@ladstravel.com`
(`FOUNDER_EMAILS` in `api/_lib/mail.js`); reply-to is the buyer. Until `MAILERSEND_API_KEY` is
set every email is a logged no-op (`[mail] skipped …` in Vercel runtime logs) and the two
Airtable automations are the alerts (`docs/launch-ops.md`, "Not done").

## The files

| Piece | Job |
|---|---|
| `src/utils/site.js` | `SITE_ORIGIN`, the www host every absolute URL is built from (the api folder imports it directly) |
| `api/_lib/stripe.js` | The client, the lookup-key and id rules, `money()`, `idOf()`, `dayOf()`, what a page may know about a price |
| `api/checkout.js` | `GET` the catalogue (edge-cached 5 min) · `GET ?session_id=` the success summary · `POST { key, email?, intake?, trip?, cancel? }` → a Checkout Session URL |
| `api/stripe-webhook.js` | Signature check, then the table above |
| `api/_lib/store.js` | `findOrder` / `upsertOrder` (by session or invoice id) / `findOrderByIntent` / `findLatestClubOrder` (by customer) on the Orders table |
| `api/_lib/mail.js` | `FOUNDER_EMAILS`; `orderText` (buyer), `orderFounderText`, `renewalFounderText`, `renewalFailedFounderText`, `cancellationFounderText` (founders) |
| `src/PricingPage.jsx` | `/pricing`: the catalogue with Buy buttons, launch-date-aware copy |
| `src/CheckoutPage.jsx` | `/checkout?buy=` shows the item and a Pay button; `/checkout/success` reads the session. Both `noindex` |
| `tools/intake/fake-stripe.mjs` | A Stripe stand-in for tests and the dev server: sessions, subscriptions, `_pay`, `_renew`, `_failRenewal`, `_cancel`; signs events like Stripe |
| `tools/tests/checkout.test.mjs` | Every rule above under test, the Club events included |

Rules the handlers keep, each under test: only an active price with a lookup key on an active
product is for sale; a session sells exactly one of them; `intake`, `trip`, `email` and
`cancel` are validated and dropped when wrong, never stored; the webhook refuses a bad
signature; a Stripe retry never writes a second row, a second Notes line or a second email; a
row a founder set to Delivered or Refunded is never moved back by a late event; a cancellation
never changes Status.

Funnel events (Umami): `checkout_view`, `checkout_start`, `checkout_paid`, each with the
lookup key.

## Local run

```
npm run build && node tools/intake/dev-server.mjs
```

then open `http://localhost:4180/pricing` or `/checkout?buy=test-item`. The dev server holds
made-up fixtures (`test-item`, `test-plan`, and the six real lookup keys with fixture amounts)
in a fake Stripe and marks a session paid the moment it is created, so the success page can be
seen without a card. The fixture amounts are test data, not prices, and exist only in that
file.

## Not done, on purpose

- No customer portal: a member cancels by replying to us, and a founder cancels the
  subscription in the dashboard (`docs/launch-ops.md`, section 4).
- No coupons page (promotion codes typed at Stripe's checkout do work).
- No automatic delivery: a founder sends the plan by hand after the Orders row appears.
- No member-rate price for extra Club plans until a founder decides one in the dashboard.
