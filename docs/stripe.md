# Stripe: how a payment works on ladstravel.com, and what a founder does

Built December 25, 2026, seven days before the January 1 launch target. Two rules shape
everything below:

- **Prices live in the Stripe dashboard, never in code.** The site sells whatever a founder
  has put on sale there, at the price there. A deploy can never change what is for sale or
  what it costs. This is how the standing rule "never invent or publish a price" survives a
  checkout: the only price a page can print is one Stripe sent it.
- **Stripe hosts the payment form.** No card number touches our code. The browser is sent
  to Stripe's page and comes back when it is done.

## One-time setup (Brady, in the Stripe dashboard and Vercel)

1. **Keys.** In Stripe → Developers → API keys, copy the **secret key** (`sk_live_…`). In
   Vercel → the project → Settings → Environment Variables add it as `STRIPE_SECRET_KEY`
   for Production (and Preview if you want to test on a preview link with live keys; test
   keys `sk_test_…` are safer there). The publishable key (`pk_…`) is **not needed**: the
   site never loads Stripe in the browser. ⛔ Never paste the secret key into chat, a
   commit, or a `VITE_`-prefixed variable (those ship in the bundle).
2. **Webhook.** Stripe → Developers → Webhooks → Add endpoint:
   `https://www.ladstravel.com/api/stripe-webhook`, events
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
   `checkout.session.async_payment_failed`, `charge.refunded`. Copy its **signing secret**
   (`whsec_…`) into Vercel as `STRIPE_WEBHOOK_SECRET`. Redeploy once so the functions see
   both variables.
3. **Receipts.** Stripe → Settings → Emails → turn on "Successful payments". Stripe's own
   receipt then goes out alongside ours (ours needs `MAILERSEND_API_KEY`; without it the
   site logs the skipped email and nothing else is affected).
4. **Products.** Stripe → Product catalogue → Add product. Name and description are what
   the checkout page shows, word for word. On the price, open **Advanced** and set a
   **lookup key**: lower case, digits and hyphens, e.g. `framework-dublin`,
   `trip-plan-group`, `club-year`. The lookup key is the whole link between a product and
   the site. A price with no lookup key is invisible to the site on purpose.
   **Archiving** the product (or the price) takes it off sale everywhere within five
   minutes; nothing needs deploying.

Until step 1 is done every `/api/checkout` call answers 503 and `/checkout` says
"Payments are not open yet." Nothing else on the site changes.

## Selling something (the founder's loop, no code)

1. Read the request in Airtable (Lads Intakes → Intakes), write the proposal.
2. Make sure the product exists in Stripe with a lookup key (step 4 above). Reuse keys:
   one `trip-plan-…` product per tier is enough, the request token says whose it is.
3. Paste into the proposal email:
   `https://ladstravel.com/checkout?buy=<lookup key>&intake=<the row's Resume token>`
   The `intake` part links the payment to the request; it is optional but worth it. A link
   from a trip page can carry `&trip=<bucketList id>` instead.
4. Move the Intakes row to **Proposal sent** (the Status choice still has to be added by
   hand in Airtable, with Qualified and Paid; the API cannot add select options).
5. When they pay, a row appears in **Lads Intakes → Orders** (Status Paid, the buyer, the
   product, the amount, the request link), you get an email with the same, and the buyer
   gets a short note saying a founder will be in touch. Deliver, then set the Orders row
   to **Delivered**.

Refunds are issued in the Stripe dashboard; the webhook marks the Orders row Refunded.

## What the code does

| Piece | Job |
|---|---|
| `api/_lib/stripe.js` | The client, the lookup-key rule, `money()`, what a page may know about a price |
| `api/checkout.js` | `GET` the catalogue (edge-cached 5 min) · `GET ?session_id=` the success summary · `POST { key, email?, intake?, trip?, cancel? }` → a Checkout Session URL |
| `api/stripe-webhook.js` | Signature check, then: paid → Orders row + two emails, once; bank payment pending → Pending then Paid; failed → Failed; refund → Refunded. Airtable down → 500 so Stripe retries |
| `api/_lib/store.js` | `findOrder` / `upsertOrder` / `findOrderByIntent` on the Orders table |
| `api/_lib/mail.js` | `orderText` (buyer), `orderFounderText` (founders) |
| `src/CheckoutPage.jsx` | `/checkout?buy=` shows the item from the catalogue and a Pay button; `/checkout/success` reads the session. Both `noindex` |
| `tools/intake/fake-stripe.mjs` | A Stripe stand-in for tests and the dev server; signs events like Stripe |
| `tools/tests/checkout.test.mjs` | The rules above, each under test |

Rules the handlers keep, each under test: only an active price with a lookup key on an
active product is for sale; a session sells exactly one of them; `intake`, `trip`, `email`
and `cancel` are validated and dropped when wrong, never stored; the webhook refuses a bad
signature; a Stripe retry never writes a second row or a second email; a row a founder set
to Delivered or Refunded is never moved back by a late event.

Funnel events (Umami): `checkout_view`, `checkout_start`, `checkout_paid`, each with the
lookup key.

## Local run

```
npm run build && node tools/intake/dev-server.mjs
```

then open `http://localhost:4180/checkout?buy=test-item`. The dev server holds two made-up
fixtures (`test-item`, `test-plan`) in a fake Stripe and marks a session paid the moment
it is created, so the success page can be seen without a card. The fixtures are test
data, not prices, and exist only in that file.

## Not done, on purpose

- No Buy buttons on framework or trip pages yet. The checkout is reachable from a founder's
  proposal link. Putting a price on a public page is a founder decision for the December
  pricing lock; when it is made, a page renders the button only for a key the catalogue
  returns, and the amount it prints is Stripe's.
- No customer portal, no coupons page (promotion codes typed at Stripe's checkout do work).
- No automatic delivery: a founder sends the framework or the plan by hand after the
  Orders row appears.
