# THE LADS TRAVEL CO. — CLAUDE.md
## Last Updated: January 2, 2027, afternoon (launched; a trip request now leads to payment, see the first Jan 2 record)
> Sept 29: trimmed 3,005 → ~1,700 lines. Old session logs and shipped queues moved
> verbatim to **`docs/history.md`** (a record, never a work order); their durable
> rules are distilled in **`HARD-WON LESSONS`** below.

---

## STATUS

Live: ladstravel.com (Vercel, auto-deploy on push)
Vercel fallback: lads-travel-co.vercel.app
Repo: dangelobraden43/LadsTravelCo
Stack: React + Vite, React Router, Three.js (react-three-fiber)
Email: brady@ladstravel.com (Google Workspace active)
Posture: **LAUNCHED January 2, 2027.** Plans and the Club are on sale through `/pricing`.
Structure: LLC. No charity, no nonprofit, no "free" anywhere on site.
Frameworks: **10** React destination routes (**Poland retired Dec 14, 2026**, ruled by Brady: the
  founders have not been; `/poland` → `/global`, data at `retired/poland.js`, Krakow a copper research
  pin; on `main` since the Dec 15 ship).
Canonical total: **212 places · 13 validated cities · 10 countries · 4 continents**
  (was 227 · 14 · 11 · 4 on `main`; the drop is Poland's 15 places and Krakow. Nothing was retyped.
  Brady: counts come back up when Puerto Rico or Costa Rica ships.)
  (cities 13 → 14 on **Sept 29**: Cusco graduated to a gold pin, ruled by Brady.)
  (219 → 220 on Aug 31 via Short's Elk Rapids in michigan.js. Countries 10 → 11
  and continents 3 → 4 on Sept 16 when Peru joined the table. **220 → 227 on
  Sept 24** when the live-walk began accepting a founder's verbatim take.)
  ✅ **PERU NOW CONTRIBUTES 7** — ruled and shipped Sept 24. The live-walk
  counts `description || notes || ladsTake`, because a place carrying a
  founder's own words is a described place. Seven of Peru's nine founder-voice
  places count; the two **tour-operator office records** do not, because a
  downtown Cusco sales desk is a booking record, not somewhere a reader can go.
  ⛔ **THE FORECAST IN THIS FILE SAID 229 AND IT WAS WRONG.** Two things were
  wrong with it: it assumed `note` held Brady's words (it holds **engineering
  provenance** — EXIF anchors, Tivoli-rule reasoning, renderer instructions),
  and it counted both office records as places. Promoting `note` would have
  published our own paperwork onto place cards. **The number came out of the
  data, not out of the forecast. That is the system working.**
  🔑 **THESE NUMBERS ARE DERIVED, NOT TYPED (since Sept 8, 2026).** Places are
  walked out of the `src/data/*.js` files at build time; cities/countries/
  continents are counted from `src/data/canonical.js`. The figures above are a
  human-readable snapshot for reading convenience — **the site never reads them
  from here.** ⛔ Do not type a data count into any page, string or meta tag.
  See `SEPTEMBER 8, 2026 — THE TRUTH PASS`.
⭐ **READ `THE VISION AND THE TIMELINE` FIRST** — it is the plan everything
  serves. Then **`THE SEPTEMBER 8 QUEUE`**, which is the live work order, and
  `THE NEW FRAMEWORK AGENDA` behind it. **`THE OCTOBER VISION` sets next month.**
Peru completed. Ford started May 18.
🟢 **`/local`, `/bucket-list` AND `/2027` SHIPPED December 1, 2026** (`feature/local-3d` merged to `main`
  in the same push as this record; read `git log` for the merge hash). `/local` is the Midwest as a 3D
  relief model, an **information page with no walked/researched split**: each city leads with its
  best-known places ordered by Wikipedia coverage read from Wikidata; dated events from venues' own
  calendars; 18 airports proven on Wikidata by IATA code with researched fare ranges from the four
  gateways; 16 model cities, runways and a plane on approach from OpenStreetMap. `/bucket-list` is a
  2027 calendar of verified trips and `/2027` the full-year schedule on the same data. Every count is
  derived from `src/data/localIndex.js`, `src/data/bucketList.js`, `src/data/localFares.js` and
  `src/data/localLandmarks.js`. See the **NOVEMBER 22 – DECEMBER 1**, **NOVEMBER 17** and
  **NOVEMBER 11–16** records. The Sept 2 SVG map (`GoodNews.jsx`) and the `/outdoors` phone fix both
  rode in this merge; `fix/outdoors-phone-title` was deleted as a duplicate.
  ⛔ **`/good-news` is RETIRED** — it permanently redirects to `/local`. Do not
  re-add its route or its rewrite.
🟣 **PERU IS MERGED, LIVE AND INDEXED.** ✅ Shipped Sept 8 (`2446f94`), `noindex`
  lifted, in the sitemap at 0.9, and registered in `canonical.js` on Sept 16.
  ⛔ **The old "built but not merged" record in `THE PERU STANDARD-SETTER` below
  is HISTORY — do not read it as a pending action.** It sat here stale for eight
  days while /peru was public, which is how every derived surface said "3
  continents" with a South American framework live. That is the fourth instance
  of the same failure. **Re-read `git log` before writing any status here.**
  ✅ Peru's "What We'd Do Differently" LANDED Oct 6 (Brady's words, shaped into
  titled points at his direction). Still open on Peru: the photo-people ruling.
🟢 **CALL TO ACTION:** `/plan-your-trip` is the one intake (quiz → Airtable). The Club interest list
  (`EarlyAccess.jsx`) lives on the homepage, `/local` and **`/club`** (was `/join` Sept 17 – Dec 14;
  `/join` redirects). ⛔ **No cap, no "founding" language, no autumn-advising track** (Brady, Dec 14).
  The nav's gold **"Plan my trip"** is visible at every width since Dec 14 (it was `display:none`
  below 768px from Sept 17 to Dec 14: the one thing we wanted a phone visitor to do did not exist).
LIVE: `/privacy` + footer affiliate disclosure.
⏸ **`/shop` HIDDEN since Sept 29, 2026** — Shopify store suspended. Out of nav/footer, `/shop` 302s to `/`. See the Sept 29 record §7 to restore.
AFFILIATES: **VIATOR-DIRECT ONLY** (company Viator Partners account).
  Link format is PINNED from real dashboard links — append
  `?pid=P00297284&mcid=42383&medium=link` to a Viator PRODUCT url. Use
  `viatorLink()` in `src/utils/affiliate.js`; it is idempotent and
  refuses to tag non-Viator hosts.
  ⛔ **Travelpayouts was REMOVED Aug 25** — its programs denied us. Its
  site-wide script (which was running an AD layer, not just attribution)
  is gone. Do not re-add it.
  ⛔ **GetYourGuide is DEAD** — we only ever reached it via Travelpayouts.
  The 2 remaining `gyg.me` links (Wicklow, Pompeii) are live but earn
  nothing; they await Viator equivalents. Do not delete them yet.
LLC: **FILED** (confirmed Aug 24). The pitch-deck slide-3 claim is now true.
DONE: Scenic Shore ride happened July 25–26, 2026. Table run, crewnecks
  sold in person. The 5-product seal line is STILL DRAFT/$0.00 and was
  never published — see SCENIC SHORE below.

---

## ⭐ THE VISION AND THE TIMELINE (set September 1, 2026 — read this before the queue)

> This section replaces `internal/brady/3-WEEK-SPRINT.md`, which was an April 11 –
> May 3, 2026 document and had been stale for four months. It is **archived** at
> `internal/brady/archive/3-WEEK-SPRINT-2026-04-11--05-03-ARCHIVED.md`. Do not plan
> from it and do not resurrect its tiers. `/morning` no longer reads it.

### THE VISION

**The Lads Travel Company is the trust layer of travel.**

AI researches. Founders validate on foot. Travelers get plans they can stake a
weekend on.

**2027 is the year strangers pay for it.**

Everything below exists to make that sentence true on schedule, and every rule
already in this file — the endorsement gradient, the Tivoli rule, gold-vs-copper
tiers, "never invent spots, prices, or recommendations," the silence of the 16
Peru places — is not friction against that goal. It **is** the product. The trust
layer is the only thing being sold.

### JANUARY 1, 2027 — TARGET, QUALITY-GATED

Launch **aims** at January 1, 2027. **Slipping to February is acceptable if the
product is not right.** The date is a target, not a promise, and it is the thing
that moves when a gate fails.

**Launch day is BOTH of these, not one:**

- **(a)** Digital frameworks **purchasable by strangers** — not a preview, not a
  waitlist, a real checkout that delivers a real product.
- **(b)** The **Lads Travel Club opens**, with a **FOUNDING-MEMBER CAP** set by a
  **December capacity review** of the research pipeline. The question that review
  answers is *how many members can we serve excellently* — and that number,
  **honestly derived**, is the cap. Everyone beyond it goes on a waitlist.

⚠️ **The cap is a capacity finding, not a marketing number.** It is derived in
December from real pipeline throughput. Do not pick a round number because it
sounds good, and do not raise it after the fact to fit demand. A cap we exceed is
the trust layer failing on day one.

### THE FALL SEQUENCE — the thesis everything serves

    /local ships now  →  Peru sets the product bar  →  enrichment scales the count

**Everything else supports one of those three.** When a new idea arrives mid-fall,
the test is which of the three it serves. If the answer is "none," it is a
backlog item, not this fall's work.

### THE QUALITY GATES — what "launch-ready" means

**The December review runs against this checklist. If any gate fails, the DATE
moves, not the BAR.**

- [ ] **1. Purchasable frameworks.** Peru-template frameworks purchasable with a
      clean checkout and clean delivery. A stranger can pay and receive.
- [ ] **2. Travel Windows everywhere.** Rendering on every purchasable framework,
      with **zero stale windows**. (Schema in `HARD-WON LESSONS` — the Iceland `august` eclipse
      window is the worked example of exactly what must never ship. `datedUntil`
      exists so one-time events expire themselves.)
- [ ] **3. Count: 300+ published-and-described**, every spot honest per the
      endorsement gradient. Today the canonical live-walk total is **227**.
      ⛔ The gate is **published and described** — spots carrying a real
      `description`/`notes`. It is NOT a raw ingest count. The 162 ingested
      places are not 162 spots, and padding the number with silent entries fails
      this gate rather than passing it.
- [ ] **4. `/local` + `/live` running as the free proof-of-quality surface.** The
      thing a stranger sees before paying anything, and the reason they believe
      the paid product.
- [ ] **5. Club capacity review done**; cap set and the founding offer defined.
- [ ] **6. Zero known rendering errors, zero stale claims, mobile-polished at
      390.** "Known" means known to us — the December review includes a full
      sweep at 1440 and 390, not a memory of one.
- [ ] **7. Pricing decided by founders after the five conversations.** Pricing is
      a founder decision. ⛔ **Never invent, suggest-as-settled, or publish a
      price.** Same rule that governs the Scenic Shore line.

### ✅ GATE 6's LAUNCH-DATE FAILURE — CLOSED September 8, 2026

**Was:** the site told strangers it was "LAUNCHING FALL 2026" in seven places,
and it was Fall 2026. Nobody had written a false sentence — a true one had been
overtaken by the calendar, in seven files that knew nothing about each other.

**Brady ruled Sept 8:** state the specific date. All seven now read **January 1,
2027**, and they read it from **one constant**, `LAUNCH_LABEL` in
`src/utils/launch.js`. When the date moves it moves once and no surface can be
left behind.

⚠️ **This was option (a) of three, and it carries what option (a) carries:** we
are now publicly committed to a date the plan explicitly allows to slip to
February. If a December gate fails, changing that constant is part of the slip,
not an afterthought.

### MILESTONES, BACKWARDS FROM JANUARY 1

| Month | What must be true by the end of it |
|---|---|
| **December 2026** | Launch staging: pages in draft, **capacity review run**, cap set, **Travel Tuesday executed Dec 1**, pricing locked. |
| **November 2026** | Framework slate complete — **San Juan, Costa Rica, Bruce, Vancouver** (research-tier). Q4 commerce. **Phocuswright decision executed.** |
| **October 2026** | **GLOBAL EXPANSION MONTH.** Peru LIVE as the standard-setter — it is the bar. Every existing framework raised to it. Dawson's study-abroad countries begin. Periodic-improvement cadence running. 100% affiliate coverage. First digital product **sold** (pilot). The ride documented. The film released. **See `THE OCTOBER VISION`.** |
| **September 2026** | **`/local` shipped polished.** `/live` first pass. Enrichment engine **proven** through the Notion queue. Both study-abroad emails out. **Sept 18 fundraising banked.** |

**September is the month we are in.** The month's work is the top of this table,
and `THE NEW FRAMEWORK AGENDA` below is how the framework half of it gets built.

### CADENCE — and the rule that ends the recurring failure

**3+ sessions per week.** Every session **opens** with `/morning` against this
plan and **closes** with the runway updated and the work **COMMITTED AND PUSHED**.

🚩 **A SESSION IS NOT OVER UNTIL `origin/main` HAS IT.** This has now failed three
times — Aug 26 (a whole queue outlived its session), Aug 28 (three data commits
landed *after* the docs commit that was supposed to record them), and Aug 31 (the
Michigan/220 work sat uncommitted in the working tree overnight and was only found
by the next `/morning`). **That failure mode ends September 1, 2026.**

Concretely, in this order, every session:

1. Build and verify.
2. `npm run build` clean.
3. Commit — **write the docs/CLAUDE.md commit LAST**, so it cannot go stale the
   moment it lands.
4. **Push.** Then confirm the Vercel deploy reaches **READY**, not just that the
   push succeeded.
5. If a session ends mid-intent, **say so in the record** rather than leaving an
   announced build looking done.

### ⛔ CLAUDE.md SHIPS WITH THE MERGE — STANDING RULE, effective September 24, 2026

**The CLAUDE.md update describing a merge goes in the SAME push as the merge.
Never in a later session. Never "next time".**

🚩 **THIS IS FAILURE INSTANCE FIVE, and the first four were all the same shape.**
Aug 26 · Aug 28 · Aug 31 · Sept 2 · and Sept 17→24, when `SESSION START STATE`
sat for **seven days** saying the truth pass and `/join` were "pending `/ship`"
after they had merged as `9a0a47b`, while the same block called `ladsTake`
"0 of 220" after the count had moved. Nobody wrote a false sentence. **A true
record was overtaken by a push it did not ride along with.**

Rule 3 above already says *write the docs commit LAST*. That was necessary and
insufficient: last-in-the-session still leaves a window, and the window is
exactly where every one of these five failures lived. So:

- **A merge to `main` that changes status is not complete until the CLAUDE.md
  edit describing it is in the same push.** If the docs edit is not ready, the
  merge is not ready.
- **`/ship` writes the record as part of shipping**, not after it.
- ⛔ **Never describe the repo from memory of how you left it.** Re-read
  `git log`, `git status`, and — for anything claiming production — the actual
  Vercel deployment SHA. A confident stale record is worse than no record.
- 🔑 **The tell:** if a status line in this file names a branch, a commit or a
  "pending", it must have been re-verified in THIS session. If it was not,
  delete it rather than carry it forward.

### 🔒 CHECKPOINT COMMITS + AUTO-PUSH — STANDING RULE, effective September 2, 2026

**Every verified phase commits to the feature branch AND pushes immediately.**
Not at the end of the session. Not once the whole block is done. **The moment a
phase verifies, it is committed and pushed.**

- Work happens on a **feature branch** (`feature/<thing>`). `/ship` remains the
  **only** merge to `main` — that gate does not move.
- **Nothing ever lives only on this machine again.** A phase that builds clean but
  is not pushed is not finished, it is at risk.
- A checkpoint commit need not be a shippable increment. It needs to be **true** —
  a real state of the work with an honest message. Half-built is fine in a
  checkpoint; *misdescribed* is not.

**WHY THIS RULE EXISTS — four incidents, and the fourth was not discipline:**
Aug 26 (a queue outlived its session), Aug 28 (data commits landed after the docs
commit meant to record them), Aug 31 (the Michigan/220 work sat uncommitted
overnight), and **Sept 2 — the machine lost power at ~13:38 with the entire Block 3
build unstaged.** The first three were discipline failures. The fourth was a power
cut, which is the whole point: **discipline is not what protects the work, pushing
is.** Block 3 survived only because the files happened to still be on disk.

⚠️ **CONCURRENCY IS REAL — Sept 2 proved it.** Two sessions worked this repo the same
afternoon. One committed, pushed and deployed Block 3 while another was mid-write on
a CLAUDE.md record describing that same work as uncommitted, and would have merged a
branch reintroducing "BUILT BUT NOT COMMITTED" as fact. **Before writing any status
into CLAUDE.md, re-read `git log` and `git status` — never describe the repo from
memory of how you left it.** A confident stale record is worse than no record.

➡️ **Corollary for parallel work:** a second session builds in a **worktree on its
own branch** (see Parallel Agent Workflow at the foot of this file), never in the
shared checkout someone else is serving localhost from.

---

## 🟢 JANUARY 2, 2027 (AFTERNOON) — A REQUEST NOW LEADS TO PAYMENT; THE ALERTS ARE ON BUT CANNOT REACH brady@ YET (`feature/pay-after-request`, merged to `main` with this record)

Brady sent a real request from his phone: no email arrived and nothing asked him to pay. Two causes.

1. **Email:** the request was saved, but both Airtable automations were off and `MAILERSEND_API_KEY` is not set, so nobody
   was told. Both automations ("New trip request: email Brady", "New order: email Brady") were switched on Jan 2 in
   Brady's signed-in Chrome. This supersedes "Owed by Brady: switch ON the two Airtable automations" below.
   🚩 **On is not delivered.** The first live run (Jan 2, 2:11pm ET) FAILED with `NON_COLLABORATOR_RECIPIENTS`: Airtable
   emails only people with access to the base, and brady@ladstravel.com has none. The order alert has the same recipient.
   Fix: give brady@ access to the base, or send to the address that owns it. Done only when `list_automation_runs`
   shows a success and the email is in the inbox.
   **The real fix is the site's own email**, now sent from brady@ over Gmail SMTP (`api/_lib/mail.js`, nodemailer):
   a confirmation to the traveller with the checkout link for the plan that fits, and the alert to Brady, for requests
   and orders. **ON since Jan 2, 2:50pm ET** (`GMAIL_APP_PASSWORD` set, redeployed; a live test
   request answered `mailed: true`; the order emails are not proven until a real purchase). It replaces MailerSend,
   which was never set up: read `MAILERSEND_API_KEY` anywhere below as history. Once it is proven, switch the Airtable
   pair off.
2. **Payment:** both Received screens ended on "a founder will reply". They now carry `src/intake/PayForPlan.jsx`: the
   three fixed plans at Stripe's own prices, the one that fits the trip length first (`src/intake/planFor.js`), linking
   to `/checkout?buy=<key>&intake=<token>`, so the order lands beside the request. Trips of 17+ nights and groups over
   six are told a founder will quote them. A paid request is remembered on the device and not asked again; the thank-you
   page links to `/plan-your-trip?ordered=1` for people who bought first. Tests: `pay-after-request.test.mjs`.
3. **Payment stays optional at request time:** someone who wants to talk first does nothing and is still a New lead.
4. **THE CALL IS OPTIONAL (Brady, Jan 2).** This supersedes "a call is included in every plan" (Dec 26) everywhere below.
   Planning runs by email from the trip form; a customer may ask for a call. **The full refund runs until the research
   starts, and we email the customer that day** (`docs/templates/order-reply.md`, Version C: no email sent means the full
   refund still stands). Changed together: `/pricing`, `/terms`, `/refunds`, checkout, the order email, the templates and
   the six Stripe product descriptions (text only, prices untouched). `plan-terms.test.mjs` keeps the pages in step.

## 🟢 JANUARY 2, 2027 — LAUNCHED: PRICING, CHECKOUT, LEGAL PAGES AND THE 2027 COPY GO LIVE (`feature/launch-prep` merged to `main` with this record)

Brady, Jan 2: make every necessary update so the site is polished and ready to promote, working checkout included,
and route the emails to brady@ladstravel.com. Read `git log` for the merge hash; confirm Vercel READY by SHA.

1. **What the merge carries:** everything in the Dec 28–29 record below (`/pricing`, `/terms`, `/refunds`, the new
   `/privacy`, `isLaunched()` copy, the six QA fixes, Club renewal events, the Dec 30 bucket-list refresh) plus Jan 2:
   - **Thank-you page** asks for the trip when no request is linked, and promises no email. Terms and refund links sit
     under the Pay button. **Longer is never sold from a card**: it reads "Ask for a quote".
   - **Receipts:** a plan purchase sets `payment_intent_data.receipt_email`, so Stripe emails the receipt itself. The
     email field is now required. A Club membership bills by invoice, which has no such field: its receipt needs
     Stripe Settings → Emails.
   - **Yearly renewal is stated** at checkout, on `/pricing` and on `/club`, under test.
   - **Founder alerts go to brady@ only** (`FOUNDER_EMAILS`, and both Airtable automations).
   - **New-year copy:** quiz opt-in, ended Christmas markets ("Ended Jan 1", never "Closed for 2027"), `/deals`
     between-seasons advice now turns with the calendar, ski and Christmas verdicts are timeless.
2. **Owed by Brady:** switch ON the two Airtable automations (the connector cannot, and the Playwright browser is not
   signed in there); one real purchase, then refund it (no live payment has ever completed); Stripe Settings → Emails
   for Club receipts; `MAILERSEND_API_KEY` for our own emails; attorney review of the three legal pages (published as
   drafts on his word; questions in `internal/launch-prep/legal-questions.md`).
3. 🚩 **Founder decision:** the Club year starts with the first trip, but Stripe renews on the purchase date. The pages
   state both facts; the two dates can be months apart.
4. **Connection faults on Brady's machine:** TLS fails intermittently (`EPROTO`, `BAD_RECORD_MAC`) in Node and Chrome
   alike. McAfee and the ExpressVPN service are running; cause not proven. Retry a failed connector call before
   treating it as a service fault.
5. **Not done:** `/local` events were last researched Nov 11–16 and `/deals` has no January 2027 sales; both need a run.
   `/trips` is still on `feature/sales-funnel`.

## 🟢 DECEMBER 28–29, 2026 — LAUNCH PREP BUILT ON `feature/launch-prep`, THE LIVE QA SWEEP, THREE FIX PASSES VERIFIED, THE RIO RUN (branch pushed; Brady's `/ship`)

Brady, Dec 28: update CLAUDE.md, review what is most pressing for launch, swarm it with agents; dig into the
schedule and build out upcoming trips; and build the **Brazil founder trip** (four from ORD, 5 to 14 March 2027,
Rio base, Christ the Redeemer a must) as the showcase of the research system. Dec 29, stepping away: keep working
within the limits. Everything below is on **`feature/launch-prep`** (worktree `../lads-wt-launch`, `main` merged
in at `be62f4a`) or in gitignored `internal/`. **Nothing reached production**; `main` is still `d0a4525`.

1. **The launch build (`51db492`).** `/pricing` reads the Stripe catalogue (`src/utils/catalogue.js`,
   `useCatalogue.js`, `PlanCards.jsx`, `PricingPage.jsx`): four plan lengths and two Club years, Buy into
   `/checkout?buy=<key>`, no amount anywhere in code (`pricing.test.mjs`). **`isLaunched()`** in
   `src/utils/launch.js`: the footer, Club page, interest list, hero and checkout copy flip at local midnight
   Jan 1 2027 with no deploy. `/terms` and `/refunds` (drafts for attorney review) and a rewritten `/privacy`
   (Stripe, Airtable, Vercel, Umami, Clarity, MailerSend, Formspree, Cloudinary, Google Fonts, Viator; 18+).
   `docs/launch-ops.md` and `docs/templates/` (proposal email, order reply, call agenda, re-check checklist).
   Questions for the founders and the attorney: `internal/launch-prep/legal-questions.md`. The pricing FAQ's
   refund line matches the refund page (single plan: full refund before the call).
2. **The live-site QA sweep** (`internal/launch-prep/qa-live-2026-12-28.md`, 26 routes at 1440 and 390,
   structure clean) found six must-fixes, all fixed on the branch (`5f0330a`, `76a21dc`):
   - 🚩 **`/peru` was publishing engineering provenance** on the trek rail and the map panel (EXIF anchors,
     "FLAG 2 ... Needs Brady", "Peru is still not a framework", the saved list's owner). The components no
     longer render `note`, `coordSource`, `coordPrecision` or `*_SOURCE.note`; `peru-provenance.test.mjs`
     keeps it so. The data is untouched (it is provenance).
   - **The walked/validated register was still live** on rome, spain, australia, dublin, munich and the
     markets tag. Rewritten in the Dec 25 register; `copy.test.mjs` now scans `src/data` string literals too.
   - **Canonical host.** The site serves on www (the apex 307s) but every canonical, og:url, sitemap `<loc>`
     and robots line said the apex. **`SITE_ORIGIN`** in `src/utils/site.js` now feeds all of them;
     `site-origin.test.mjs` fails on any apex URL. Sitemap: 24 unique locs, the duplicate root gone.
   - Branded **`public/404.html`** (real 404 status kept). Framework pages carry the **site Nav** and a gold
     "Plan a trip like this" button (`plan_click` source `framework`). Footer links are 44px at 390.
   - **`/deals`** has a between-seasons state derived from the edition's dates; a sale with no published end
     leaves the open list when the Dec 15 watch window closes. **The markets finder** starts today and marks
     closed markets. `deals.test.mjs` runs the real data on injected clocks (Nov 25, Dec 28, Jan 20).
   `npm test` → **238** (237 pass, 1 pre-existing skip). ⚠️ The pre-commit's `--max-warnings=200` counts
   pre-existing warnings across every staged `src/` file: a 20-file commit tripped it, two commits did not.
3. **Framework fix passes (Gate 2).** `/resource-frameworks` runs for **spain, rome, iceland** at
   `internal/research/<slug>/2026-12-28T10-05/`: timing + costs agents, then verifiers (Spain 54 verdicts: 41
   confirmed · 13 weakened; Rome 48: 23 · 25; Iceland 64: 45 · 19; **0 refuted, 0 unverifiable**). FIXES.md
   for each is drafted from the verdicts in the Dublin shape (see each folder). ⛔ **Nothing applied to
   `src/data`**: Brady sees each FIXES summary first. Runs for **australia, prague, munich, vienna, michigan**
   at `2026-12-29T18-12/` (australia and prague dispatched Dec 29). Founder-level facts the verifiers surfaced:
   Colosseum prices hold only through 28 Feb 2027 (new tariff 1 Mar, PDF unread); Rome tourist tax table from
   delibera 255/2023; Vatican 2027 prices; Easter 2027 is 28 Mar; 4 Oct 2027 is a new Italian holiday;
   Barcelona's tourist tax is official (Llei 2/2026) and steps up every 1 April; Sagrada Familia is NOT closed;
   TMB 2027 fares live; Iceland's nature fee moved to 1 Nov 2027 and is not passed; Blue Lagoon 2027 card;
   Reykjanes alert level 2, re-check after 5 Jan 2027.
   🔧 Validator lessons: the 600-char claim rule bites every agent (a scratchpad splitter now splits at
   sentence ends); `(costs-013, ISK 10,000-22,500)` reads as a point price because `013, ISK` matches the money
   regex (write `costs-013: ISK ...`); `fixedPrice` must sit at the finding level with an official source.
4. **The Rio run** `internal/research/brazil-march-2027/2026-12-28T10-40/` (mode researched). The intake was
   taken in the terminal and stored in `RUN.json.scope.intake`: 5 to 9 nights by price, quality budget (3 to
   4 star, every tier shown), sun and water + trails + a Maracanã match, packed days, the icons done right,
   money on experiences, compare Rio-only against Rio plus one leg, deliver as a private guide AND a public
   `/trips` page. Ten research files written and validated (timing, scout, flights, stays, provenance, entry,
   getting-around, costs; bookings and deals in flight), then the verifier (budget 60) and the architect.
   **What a founder should act on now:** every traveller needs Brazil's **e-Visa** (official VFS portal only,
   up to 10 business days: apply by mid-February); **Christ the Redeemer is under works through May 2027**
   (escalators off, about 80 steps, capacity halved: book a timed slot, afternoons Mon to Wed); the
   **Campeonato Carioca final is Sun 7 Mar at the Maracanã**; GIG is the only airport with US service; no
   ORD nonstop, KAYAK band for ORD-GIG is published in `lads-flights.json`; basic-economy bag fees to South
   America can erase the fare gap for four; Ilha Grande's ferry moved to Barcarías Rio, never the night before
   the flight; Pix does not work for a US visitor; yellow fever is recommended for Rio state.
5. 🚩 **All eleven agents died at the 5-hour usage limit on Dec 28 evening and were resumed with
   `SendMessage` after the reset**: every one continued from its saved state and finished. Agents without a
   shell cannot run the validator; the main session validates every file (`runs.mjs` judges a resumed run
   by its own day).

**Open for Brady, in order:** (a) review the preview of `feature/launch-prep` and `/ship` it (it carries the
pricing page, legal drafts, the six QA fixes and this record); (b) read the three FIXES.md summaries and say
which frameworks to apply; (c) switch on the two Airtable automations, set `MAILERSEND_API_KEY`, add the three
Intakes Status choices, delete the leftover `VercelLive` variable, turn on Stripe receipts; (d) the Rio packet
when the verifier and architect finish, then pick dates and stays so the private guide can be built;
(e) the launch date, honestly: gate 3 (300 described places) will not close by Jan 1.

## 🟢 DECEMBER 26–28, 2026 — PRICING DECIDED, STRIPE PRODUCTS LIVE, LAUNCH PREP SWARM

**Shipped Dec 26 (before this record):** `feature/stripe-checkout` merged (`ec60fa6`, carries Brady's photo and
the brand pass), then `fix/www-host` (`b5da0bc`): Stripe return URLs and the webhook use the **www** host because
the apex 307-redirects. `main` = `982f60c`, Vercel READY, verified by SHA.

1. **Pricing is DECIDED (Dec 26, Brady and Dawson's call) and lives only in Stripe.** The strategy work is in
   `internal/strategy/2027-pricing/` (gitignored: five phases, two verifier passes, `rulings.md` with every ruling,
   the options page source). Four rounds of an options page were rejected; what landed was **one anchor the
   founders set (the Week plan) with every other price derived from it by relative hours** and the derivation
   shown. Rules Brady set, now standing: **one rate for any group up to six** (no couples vs families); **price by
   trip length** (Weekend up to 4 nights · Week 5–9 · Two weeks 10–16 · Longer 17+, quoted above a starting
   price); **a call is included in every plan at no extra charge**; **the Club is three or six trips a year,
   the year starts the day the first trip begins, members get a monthly note, points-and-miles notes and extra
   work from us, about 25% off the one-at-a-time price**; study abroad is an inquiry line, not a product.
   ⛔ The amounts are NOT typed here or anywhere in the repo: read them from the Stripe dashboard or
   `GET https://www.ladstravel.com/api/checkout`.
2. **Six Stripe products created Dec 26 through the Stripe connector** (live account `acct_1UmiknKN4PTrzlMc`),
   each with one active price carrying a lookup key and `derived_from` / `set_on` metadata, default price set:
   `plan-weekend` · `plan-week` · `plan-two-weeks` · `plan-longer` (one-time) · `club-three-trips` ·
   `club-six-trips` (yearly). **Verified live:** the catalogue lists all six and a POST for `plan-week` opens a
   Stripe-hosted checkout. Selling link: `https://www.ladstravel.com/checkout?buy=<key>&intake=<resume token>`.
3. 🚩 **The key saga, now a rule.** The first `STRIPE_SECRET_KEY` in Vercel could not see the live prices (the
   catalogue returned `[]`, a checkout said "not for sale"; no key would have been a 503). Brady created a new
   live key but saved it in Vercel under the variable name **`VercelLive`**, which the code does not read, and
   a **Sensitive** variable can be neither renamed nor read back. He re-added it as `STRIPE_SECRET_KEY`; a
   redeploy fixed everything. ⛔ **The Vercel variable name must be exactly the name the code reads; the Stripe
   key label is only a label.** A restricted key needs: Checkout Sessions write, Prices read, Products read,
   Customers write. The leftover `VercelLive` variable can be deleted.
4. **Dec 28, launch prep.** Two Airtable automations drafted through the connector (**must be switched ON in the
   Airtable UI**): "New order: email the founders" (`wflyjn35JddBU5EMJ`, on a new Orders row) and "New trip
   request: email the founders" (`wflvZhlqbJGjke20O`, when an Intakes row reaches Status New). They cover the
   gap while **`MAILERSEND_API_KEY` is still not set** (the site's own emails are a logged no-op). The Airtable
   connector cannot add select options, so the Intakes Status choices Qualified / Proposal sent / Paid are still
   owed by hand. Then a **swarm on `feature/launch-prep`** (worktree `../lads-wt-launch`): a `/pricing` page
   reading the catalogue with Buy buttons and launch-date-aware copy (`isLaunched()` so "opens January 1"
   flips itself at midnight), Terms / Refunds / rewritten Privacy drafts for attorney review, `docs/launch-ops.md`
   with templates, and a read-only QA sweep of the live site at 1440 and 390. Results in the next record.
5. **Gates, honestly, four days out:** 1 purchasable ✅ (by founder link; the public Buy path is on the branch) ·
   2 travel windows: **26 of 26 still `sources: []`** (`/resource-frameworks --all` is the fix; only Dublin's
   Oct 12 FIXES.md exists) · 3 count **212 against 300**, will not close by Jan 1 · 4 `/local` ✅ · 5 the cap
   rule is superseded (no cap, Dec 14) · 6 the sweep is running · 7 pricing ✅. The date is Brady's call.

## 🟡 DECEMBER 25, 2026 — THE BRAND PASS, BRADY'S PHOTO, AND STRIPE CHECKOUT (two branches, NOT merged; Brady's `/ship`)

Seven days before the launch target. Brady asked for a status read, a check that "AI guesses" and anything
off-brand was gone after the revamp, a new photo of himself on the team page, and Stripe "done today".
Nothing merged this session; `main` is still the Dec 15 ship (`10cea91`, Vercel READY on that SHA).

1. **`fix/brady-photo`** (`d1b07e0`, `901cc9c`; Vercel preview built per push). Brady picked frame
   IMG_2531 (solo on the boulder at the Salkantay pass) from a preview artifact of Peru originals; it is
   on Cloudinary as `peru/salkantay-pass-brady` and renders through `CloudImage` in `LadsSection.jsx`.
   **Brady's rulings on register, now rules:** ⛔ no "walked / checked in person / validated places /
   personally validated / WE DID THIS" anywhere; the replacement register is **"from our own trips" ·
   "visited" · "researched"** (copper), and the site says which. ⛔ No quips ("Two guys…", "zero interest",
   "No fluff, no ads", "Insane views"): "all needs to be more professional". The team page reads **"Two
   founders helping people make the most of their trips."** All of it is in `copy.test.mjs` BANNED.
   Found and fixed across `src/`, `index.html`, `seo.js`, `spain.js`, `peru.js`, `michigan.js`; the
   homepage card eyebrow is FROM OUR TRIPS, the framework hero badge FROM OUR OWN TRIPS. Verified in a real
   browser at 390 and 1440. **Left for Brady:** `spain.js` "This isn't research — this is home turf" and
   the framework `ladsTake` on line ~1199 are his words; the `GALLERY_IMAGES` alt "Brady at St Peters Rome"
   is a different person (unused, mislabeled); dead `confidence: 'Personally Validated'` keys in data
   files are not rendered. **All three closed later the same evening on Brady's word (`9c77100`, on the Stripe
   branch):** the Spain lines keep the fact and lose the slogan, the `confidence` keys read neutrally, the gallery
   frame is captioned by the place.
2. **`feature/stripe-checkout`** (`9c77100`, was `2fec5fa`, cut from `fix/brady-photo`, so it carries 1). The operating
   manual is **`docs/stripe.md`**. ⛔ **Prices live in the Stripe dashboard, never in code**: the site
   sells any active price with a **lookup key** on an active product, at Stripe's amount; archiving in
   the dashboard is the off switch. Nothing in code creates or edits a product (the "never change Stripe
   settings from code" rule holds). Without `STRIPE_SECRET_KEY` every endpoint is 503 and `/checkout`
   says payments are not open. Pieces: `api/_lib/stripe.js`, `api/checkout.js` (catalogue · session
   summary · create session), `api/stripe-webhook.js` (signature-checked; paid → **Airtable Orders** row
   + buyer note + founder alert, once; Pending/Failed/Refunded; Delivered never undone; Airtable down →
   500 so Stripe retries), `src/CheckoutPage.jsx` (`/checkout?buy=<key>&intake=<token>` and
   `/checkout/success`, both noindex), `tools/intake/fake-stripe.mjs`, `checkout.test.mjs` (16).
   **`npm test` → 213.** The **Orders** table was created Dec 25 in base `appMZByKEjR93axZb`
   (`tblmdotznQE2EVsQ8`). No Buy button is on any public page: the checkout is reached from a founder's
   proposal link, and putting a price on a page is the December pricing decision.
   **Dec 26, done through connectors:** Brady set `STRIPE_SECRET_KEY` in Vercel by hand; the Stripe MCP
   (live account `acct_1UmiknKN4PTrzlMc`, LLC verified, charges + payouts enabled) created webhook endpoint
   `we_1Ur4mcKN4PTrzlMc6x46X7hj` → `/api/stripe-webhook` (the **www** host: the apex 307-redirects and Stripe does not follow redirects) with the four events; the Vercel **CLI** (now signed
   in and linked, `.vercel/` gitignored) added `STRIPE_WEBHOOK_SECRET` to Production (the Vercel MCP returns
   403 on env vars; the CLI works). `vercel env ls` shows no `MAILERSEND_API_KEY`, so order and intake emails
   are still a logged no-op. ⛔ **Brady, Dec 26: when a connector can do a step, do it; never hand him
   dashboard click-paths first.** **Still owed:** products with lookup keys (prices are his to name) and,
   optionally, Stripe's own receipts (dashboard only: Settings → Emails). ⛔ The secret key never goes in chat, a commit
   or a `VITE_` variable; the publishable key is not needed at all.
3. **Status facts verified Dec 25:** Airtable Intakes still holds only the 3 Oct 6 founder test rows (zero
   stranger requests since the Dec 15 ship); MailerSend key status unknown (env list 403); the three Status
   choices (Qualified, Proposal sent, Paid) are still not added; `/trips` Phase 4 still on
   `feature/sales-funnel` (3 built, 4 awaiting research); all 28 travel windows still `sources: []`;
   count 212 against the 300 gate; `dist` 45 MB. "AI guesses" is gone from `src/` and `index.html`
   and `copy.test.mjs` keeps it gone.
4. **Lessons:** Helmet ignores a `<title>` whose children are an expression plus text (use one template
   literal); the pre-commit's `react-hooks/set-state-in-effect` error also catches a guard-clause
   setState at the top of an effect (decide the initial phase in `useState(() => …)` instead); the
   repo's eslint globals lack `URLSearchParams` (use `window.URLSearchParams`).

**Open, in order:** (a) Brady reviews both previews and `/ship`s `feature/stripe-checkout` (which
carries the photo and copy pass); (b) the Stripe dashboard steps above; (c) the "schedule" Brady asked
for Dec 25 (what should run on its own: `/deals` re-reads, event re-runs, intake checks) is not set up;
(d) everything in the Dec 14–15 "Open" list still stands.

## 🟢 DECEMBER 14–15, 2026 — THE SALES FUNNEL, PHASES 2 + 3 (merged to `main` Dec 15 with this record; Phase 4 `/trips` is still on `feature/sales-funnel`)

**Shipped Dec 15 on Brady's ruling: "ship the first two phases and leave the page as is and come together for
the final build when research is done."** `main` took the branch through `4981698` (the Phase 3 commit he
reviewed on the preview); the two `/trips` checkpoints after it (`d9beac4`, `970e1f0`: the `/trips` slate and
trip pages generated from verified research by `tools/build-trips.mjs`, three trips built, four waiting on
their runs) stay on the branch. ⚠️ **When the branch merges next, merge `main` into it first**: this record
and the branch's CLAUDE.md both moved. Read `git log` for the merge hash.

Brady pasted the **"LADS WEBSITE POLISH & SALES CONVERSION PLAN"** (the file it names does not exist
in the repo; the pasted text is the brief) and asked for a read-only audit first. The audit found: zero
stranger inquiries in Airtable (3 rows, all Oct 6 founder tests); the nav's only call to action hidden
on phones; the homepage making the pitch five ways and never saying what a customer receives; three
disconnected forms (Formspree ×2, the quiz); no funnel events anywhere; no 404; dead pages; a Cal.com
script loading site-wide for a button nobody used. **Brady approved the plan and ruled (Dec 14):** keep
the Jan 1 date · I decide the declutter · 5–8 trips by timing and location · **Stripe account exists**
(⛔ never change its settings without approval) · Stage 1 = six fields, "make sure everything is
accounted for" · I pick the confirmation-email path · **Club at `/club`, no cap, no "founding"** ·
historical third-party price ranges may be discussed · legal drafts OK for attorney review · delete
dead pages · **remove Poland** ("we will update counts with Puerto Rico or Costa Rica added") · he does
not know the Vercel plan (the MCP shows one hobby-style personal team; treat custom Vercel events as
unavailable and use Umami for funnel events). ⛔ **Brady: drop "AI guesses. We know." entirely** —
an AI research pipeline is genuinely used; the new hook replaces it. ⛔ **Do not deploy to production
without his explicit approval**; the brief's process is inspect → propose → approve → build → report
→ review, one phase at a time.

**Phase 2 shipped to the branch (`6dc69c6`; the CLAUDE.md commit follows it):**
1. **Homepage** (`src/App.jsx` 1,587 → 80 lines; sections in `src/home/`): hero **"Your group. Your
   budget. A trip worth taking."** with the brief's supporting line, two buttons at every width
   ("Plan my trip" → `/plan-your-trip`, "Explore upcoming trips" → `/2027`), four hero photographs as
   plain `<img>` crossfade (no WebGL, no Splitting). Then the problem · How It Works · **four upcoming
   trips read from `bucketList.js`** (St Patrick's, the Spain eclipse, the Ryder Cup, Oktoberfest;
   "Customize this trip" links `/plan-your-trip?trip=<id>`, which the quiz learns to read in Phase 3)
   · what makes it different (the "you book directly" point included) · three walked frameworks ·
   the Club interest list · a closing action. **Gone from the page:** the worlds system, the Ladder,
   the count-ups, the team cards, the Greetwell blockquote, the "AI research agents" stat. ⚠️
   `src/worlds/` is no longer imported by anything and still exists; delete it in a clean-up commit.
2. **Nav** (`src/Nav.jsx` + `.css`, classes not inline styles): How it works (`/#how-it-works`) ·
   Upcoming trips (`/2027`) · Destinations (`/global`) · Club (`/club`) · gold **Plan my trip** at
   every width; below 900px the four fold into a 44px menu that also lists the guides and About.
   🚩 The old `.nav-cta { display:none }` in `index.css` outranked the new stylesheet and hid the
   button on phones again; the whole old nav block was deleted from `index.css`. **Check computed
   styles at 390, not the new CSS.**
3. **How It Works** steps rewritten to the visitor's journey (tell us · we research and build · you
   receive · **you book it yourself**); the research pipeline is one click down, not the headline;
   the Vancouver museum example came off the surface. `id="how-it-works"` for the nav.
4. **`/join` → `/club`** (`ClubPage.jsx`): what we are building for members, no cap, no price,
   "terms and cost published before it opens". `EarlyAccess.jsx` is the Club interest list; the
   autumn-advising track is gone (trips go through the quiz). The quiz opt-in line no longer says
   "founding-member offer".
5. **Poland retired** (`canonical.js`, `Globe.jsx`, `main.jsx`, `trips.jsx`, `intake/options.js`,
   sitemap, `vercel.json` 301 `/poland` → `/global`; `retired/poland.js`). Counts moved themselves.
6. **Deleted:** `AdventurePage.jsx`, `WhenPage.jsx` (`/when` → `/2027`, 301), `ShopPage.jsx/.css`,
   the `/lads` Formspree form and Cal "Book a Call" button, the Cal.com embed in `index.html`, the
   `HEADED` aspirational list on `/global`. **The globe now lives on `/global`** with a CTA under it.
7. **`index.html`:** title, descriptions and JSON-LD rewritten around the new positioning; the
   Organization schema no longer claims `TravelAgency`. `public/favicon.svg` added (there was none).
   `NotFoundPage.jsx` on `*` (the app used to render a blank page on an unknown path).
8. **Tests:** `tools/tests/routes.test.mjs` (every `<Route>` has a rewrite, every rewrite a route, no
   path both rewritten and redirected, sitemap entries are live routes) and `copy.test.mjs` (retired
   phrases: "AI guesses", "AI-powered", "travel intelligence", "founding", "this autumn", "Poland
   framework"). **`npm test` → 186.** Build clean. Verified in a real browser at 1440 and 390 by
   evaluating computed styles and clicking: nav, menu, hero, trips, `/club`, the three redirects, the
   404, the globe on `/global`, `/lads`, the step-4 panel, the quiz with `?trip=`.
9. **Lesson:** the husky pre-commit runs eslint; `react-hooks/set-state-in-effect` is an **error**
   there (a `setOpen(false)` on route change was rejected; the menu now closes in the click handler).
   And the Bash heredoc rule bit again through a `node -e` string: regex backslashes were eaten.
   **Write scripts with the Write tool.**

**Brady approved Phase 2 on the Vercel preview (Dec 14 evening)** after two changes: the problem
section was dropped and the hero line shortened (`e620f53`); later the same evening he asked for a
time-saving line "around the front", so the hero's supporting line now opens **"Less time planning,
more time travelling."**

**Phase 3 shipped to the branch the same evening (read `git log` for the commit; `docs/funnel.md`
is the operating manual):**
1. **The first screen of `/plan-your-trip` is the whole request** (`StepStart` in
   `OrganiserSteps.jsx`): first name, email, where (or "what should it feel like"), when (dates or
   months), people, budget. "Send my request" posts `stage: 'quick'`; `api/intake.js` writes the row
   **Status New, Stage Quick, Submitted at** at once and the quiz shows a Received screen
   (`StepQuickSent`) offering "Add the details". The six original steps follow on the same resume
   token and post `stage: 'full'` (Stage Full; Submitted at keeps the first time). Phone, occasion and
   "how did you find us" moved into the detail steps. ⛔ **Rules in the handler, each under test:** a
   draft autosave on a submitted row never touches Status; a quick save never moves Full back to
   Quick; `CLIENT_STATUSES` is `['Draft','New']` so the full quiz can land on the lead, and any other
   Status a founder set survives. `validateIntake(i, { quick })` is the six-field rule; the speed
   floor for a quick request is 12 s (`MIN_MS.quick`).
2. **`?trip=<bucketList id>`** prefills destination and dates (the event's own dates when ≤ 10 days,
   its months otherwise) and shows a "Built around" card; `trip` / `tripName` ride in the answers and
   in the new Airtable **`Trip`** column. **Airtable fields created Dec 14 (base `appMZByKEjR93axZb`,
   table Intakes): `Trip` (text), `Stage` (Quick / Full).** The Status choices Qualified, Proposal
   sent and Paid still need adding by hand (the API cannot add select options; steps in the doc).
3. **Email** (`api/_lib/mail.js`): first submit only, a plain-text confirmation to the traveller
   (what we have, the resume link, "a founder replies") and a note to brady@ladstravel.com with
   reply-to the traveller. **MailerSend; a logged no-op until `MAILERSEND_API_KEY` is set in Vercel**
   and ladstravel.com is verified there (DNS at Cloudflare). ⛔ Never a reason to fail an intake. No
   price, no turnaround promise in either email. Interim: an Airtable "record created" notification,
   two minutes in the UI.
4. **Funnel events** (`src/utils/track.js` → Umami, already loaded site-wide): `plan_click` by
   source (nav, hero, closing, how_it_works), `trip_customize`, `quiz_view`, `quiz_quick_sent`,
   `quiz_details`, `quiz_full_sent`, `club_interest`. Vercel custom events need a paid plan.
5. **Tests:** `tools/tests/intake-funnel.test.mjs` (11). `npm test` → 197. Verified in a real browser
   at 390 and 1440 against `tools/intake/dev-server.mjs`: the Oktoberfest prefill, the quick request
   stored New/Quick with the Trip column, the Received screen, Detail 1 prefilled, the autosave keeping
   New. The dev server's "Unexpected token '<'" console errors are its SPA fallback answering the
   Vercel analytics script paths with HTML, the local twin of the 404s.
6. **Not done, by design:** no checkout on the site. A founder writes the proposal, creates a Stripe
   Payment Link in the dashboard, pastes it in the email, moves the row to Proposal sent. ⛔ Never
   change Stripe settings from code.

**Open, in order:** (a) **Brady:** review Phase 3 on the preview; set `MAILERSEND_API_KEY` (or say
so and I walk him through it); add the three Status choices; turn on the Airtable notification. (b)
**Phase 4 — `/trips`:** `src/data/trips.js` with `eventId` into `bucketList.js`, `TripPage.jsx`, 5–8
trips each through `/research`, "Customize this trip" carrying `?trip=`. (c) **Phase 5:**
destinations polish, SEO, the legal drafts (terms, refund, disclaimer), and the **stale `/privacy`**
(still names Cal.com, Shopify, GetYourGuide and says "no marketing email" while the quiz has an
opt-in; the opt-in box is pre-checked, which the legal pass should look at). (d) Delete
`src/worlds/`. (e) Preview servers from this session may still be listening on ports 4174 and 4180.

## 🟢 NOVEMBER 22 – DECEMBER 1, 2026 — THE `/local` LANDMARK LAYER, THE FARES RUN, `/2027`, THE DEALS REFRESH, THE "FREE" PASS (merged to `main` Dec 1 with this record)

Brady, Nov 22, after reviewing the reworked page: keep going on `/local` "research forward"; add landmarks and
animations around airports, stadiums and concert venues "where we can show the most information"; act as a
design engineer; side task: improvement passes on all frameworks. Brainstormed in chat and in the visual
companion: he chose **"Model city"** (B) over survey marks or a lit night map, and for airports **researched
fares to six destinations (Dublin, Rome, Barcelona, Prague, Munich, Sydney) as a gateway to the intake**.
Spec: `docs/superpowers/specs/2026-11-22-local-landmarks-design.md`. Read `git log` for the branch tip.

1. **The landmark layer** (`tools/build-local-landmarks.mjs` → `src/data/localLandmarks.js` +
   `public/local/build/<hub>.json`; rendering in `LocalMap.jsx`: `CityBuild`, `Runways`, `Planes`,
   `AirportLabels`):
   - **Airports by proof, not by name:** each of 18 airports is the Wikidata entity whose P238 equals the IATA
     code (a search hit without that property is rejected; Green Bay and South Bend needed alternate search
     names). Coordinates P625, passengers P3872 with year. Four gateways carry fares (ORD, DTW, MSP, GRR);
     every other airport points at its nearest gateway. Airports are a layer ("Airports") and a ring mark;
     the IATA chip sits above the ring (gateways always, all airports when flying in).
   - **Model cities from OpenStreetMap:** for each hub, the centre is the member with the most neighbours
     within 2 km (never typed); buildings within 800–1,100 m are read from Overpass with `height` or
     `building:levels` (a building with neither is drawn at 12 m and marked `d:1`); venues by their
     `wikidata` tag; runways by `aeroway=runway` around the airport's own coordinate. Simplified
     (Douglas–Peucker 2 m, ≥150 m²), stored in metres from the centre, lazy-loaded on fly-in, merged into one
     extruded geometry that rises on arrival and sinks on leaving; a plane loops an approach to each gateway.
     **Scale is stated:** footprints ×11, heights ×28 ("enlarged like a souvenir model"); OSM credited under
     "How this page is built". 14 hub models built; two small hubs the servers refused (East Lansing,
     Duluth, both born when airports joined their clusters) are skipped until a re-run.
   - ⚠️ Overpass and Wikidata both rate-limit a burst: the tool caches every response under
     `internal/research/landmarks-cache/`, backs off on 429, tries a second Overpass mirror, and skips a hub
     rather than die (`LANDMARK_FAST=1` for a quick re-run). The index imports the tool's output, so the
     tool writes a stub first on a fresh checkout.
   - **Verified on the real GPU through headless Chrome** (`--use-angle=d3d11`), because the Playwright MCP
     browser disconnected mid-session and the software renderer cannot draw a merged city in time: home view,
     the Chicago fly-in (city on its plinth, ORD and MDW runways, chips), the O'Hare card with six fare rows.
2. **The fares run** `internal/research/midwest-fares/2026-11-22T11-05/` — four `lads-flights` parts (ORD,
   DTW, MSP, GRR; 58 · 61 · 53 · 38 findings) → `tools/build-local-fares.mjs` → `src/data/localFares.js`:
   per gateway and destination the whole-year and low/shoulder/peak **ranges** (the span of two aggregators'
   published medians, named at each end), routing, flight time, booking window, arrival note, cautions;
   sentences about the research process and any sentence with a money amount are stripped; a point price in a
   fare-range claim throws. **24 rows on the cards, every one re-read by the verifier (Dec 1): 215
   findings, 190 confirmed · 24 weakened · 0 refuted · 1 unverifiable.** The weakened shape worth
   knowing: RatePunk's "Regular price" line is live and moves daily while its tables stay stamped, so it
   never bounds a published band; a weakened range now takes the verifier's bounds in the build tool.
   What the run says a founder should know: no Google Flights, BTS
   or airline fare data was reachable, so every band is KAYAK + RatePunk history and says so; Delta's DTW–DUB
   summer 2027 is not filed yet; MSP–DUB is Delta-only and now runs through winter; GRR is one-stop everywhere.
   The flights agents stalled on the watchdog whenever they batched 10+ fetches: **three fetches per step,
   write the file first** is now in their memory and in every dispatch prompt.
3. **Side task, the quality pass:** a Playwright audit of 23 routes at 1440 and 390 (scratchpad `audit.mjs`)
   found no overflow, no broken images, one h1 per page (the homepage reads 0 only when the lazy hero has
   not mounted yet), and the two 404s on every page are the `_vercel` analytics scripts in local preview.
   Real items: **about 140 uses of "free" across nine framework files** (the Sept 29 backlog) — a
   general-purpose agent is doing the line-by-line pass under the rules in that backlog note (names, free
   time, founder voice and third-party offers untouched); **`/deals` was overdue** (2026 sales last read Nov
   10, and the page hides a sale not re-checked within a week once the watch window opens Nov 20) — run
   `internal/research/holiday-deals-2026/2026-11-23T13-10/` (two `lads-deals-savings` parts, 21 + 27
   findings; verifier Dec 1: 48 verdicts, 28 confirmed · 19 weakened · 1 refuted (Ikon's code ended)).
   **`/deals` now carries 21 2026 sales, every one re-read on the brand's own page on Travel Tuesday**
   (`LIVE_CHECKED_ON` Dec 1, watch window to Dec 15): Southwest, Delta, Allegiant, Alaska+Hawaiian,
   American, JetBlue Vacations, Lufthansa Group (U.S. eligibility unconfirmed, says so), Hostelworld,
   Hilton, IHG, Hyatt, Royal Caribbean, Celebrity, Virgin Voyages, Norwegian, Carnival, G Adventures,
   Intrepid, Contiki, EF Ultimate Break, Interrail. Cruise headline figures moved on every one of four
   reads, so each cruise line carries its read date in the fine print. ⚠️ Next re-read Dec 3–4 (several
   book-by dates land Dec 1–4) and again before Dec 15. The agents stalled whenever they batched
   fetches; "three fetches per step, write the file first" is in their memory. The bucket list no longer
   prints "coming soon" even when quoting a box office.
4. **The 2027 calendar as a paid product:** three directions were put to Brady in the companion (a Year
   Planner, a Trip Windows subscription, per-trip guides); **no pick yet**. What IS built (Dec 1, Brady:
   *"the full 2027 travel schedule that includes all of the best events"*): **`/2027`**
   (`src/Schedule2027Page.jsx` + `.css`, route, rewrite, sitemap 0.9), the public foundation any of the three
   sits on: every verified 2027 trip from `bucketList.js` as a year at a glance (twelve month columns of
   chips coloured by kind, each a jump to its card), **"Planned end to end"** (not a ranking: every trip
   that lands inside a framework we have, 45 today), then month by month with the shared `TripCard`
   (`src/trips.jsx`, also used by `/bucket-list`) and, on a trip in a city the fares run covers, a
   **Midwest fare window** line derived from `localFares.js` (the span of the gateways' whole-year ranges,
   the widest published booking window, the cheapest months the histories agree on; never a quote).
   The "free" pass also stripped "the page carries/prints…" process sentences from the bucket data.
   Verified headless at 1440 and 390: 172 trips in 2027, 8 fare lines, no overflow.

**Shipped Dec 1 on Brady's "do a master review, make any polishing finishes then ship".** The master
review was a fresh audit of all 24 routes at 1440 and 390 on the final build (see the Dec 1 line in
SESSION START STATE). Also in the ship, from Brady's last two notes: **`/global` lists Peru now and not
Poland** (its hand-typed list had carried Poland with a "we've been" line and never Peru; Peru's card
uses the Machu Picchu hero through `CloudImage`), and the one real "free" the audit found on `/peru`
was rewritten. **Open for Brady:** (a) **the Poland ruling** — he said "we haven't been", yet
`canonical.js` still carries Krakow as a validated gold pin and `poland.js` contributes 15 of the 227
counted places; demoting it to researched moves the site totals (227 → 212, 14 → 13 cities) and is a
founder ruling, not a page edit, so nothing in the counts changed today; (b) **San Juan and Costa
Rica frameworks next** ("at some point", Dec 1; both are on the November slate with their data banked);
(c) pick the 2027 product direction; (d) re-read `/deals` Dec 3–4 and before Dec 15; (e) the Playwright
MCP browser needs `/mcp` to reconnect for real-Chrome checks.

## 🟢 NOVEMBER 17, 2026 — `/local` REJECTED AND REWORKED, THE BLACK MAP, THE `/bucket-list` CALENDAR, THE BUSINESS OVERVIEW (merged to `main` Dec 1)

Brady reviewed the Nov 16 preview and rejected it: *"the 3d map doesnt really work its rendering black
also the focus should be mostly just the concrete top recommendations and the verbage used should be
fixed and cleaner"*, then *"lets abandon we have been too vs reasrched it should just land as an amazing
informational page not places weve been."* A `/ship` was stopped before anything merged: **`main` never
changed.** Read `git log` for the branch tip.

1. **THE BLACK MAP, root-caused in his own Chrome** (Intel Iris Xe, ANGLE/Direct3D 11, Chrome 157): with
   the Bloom pass in the chain, a multisampled EffectComposer target renders an all-black frame, and black
   blocks around every beam without the mipmap blur. Removing either Bloom or `multisampling` fixed it;
   `/outdoors` never showed it because it has no Bloom. Fix: `multisampling={0}` + `<SMAA />`, with the
   reason beside the composer in `LocalMap.jsx`. ⛔ **Headless swiftshader rendered the broken build
   perfectly. A 3D page is verified in the real Chrome on this machine (the Playwright MCP browser, hardware
   GPU), not only headless.** Isolation was one temporary `?fx=` flag per pass, one variable at a time.
2. **`/local` is an information page now.** No walked/researched split anywhere: one mark on the map, no
   status chips, no "we have been" counts, no gold dots in the Golfweek list; `tier` and `status` are gone
   from `localIndex.js` (provenance stays on `source`). **Headline places per city are ordered by a
   published measure, never by us:** `tools/build-local-data.mjs` reads each QID's Wikipedia sitelink count
   (`editions`) and P1174 visitors-per-year (`visitors`, with its year) from Wikidata; `headline(hub, 5)`
   ranks museums, landmarks, parks and venues by editions (bars, food and golf carry no such record and are
   not ranked); the page says so under "How this page is built". New shape: "The Midwest, city by city.",
   the stage, **Where to start, city by city** (a block per hub: its five best-known places, the count of
   events in the chosen dates), What's on, Every place, Michigan + Golfweek, How this page is built. The
   city card leads with "Best known". `local.test.mjs` fails if a tier field returns or a headline list is
   out of coverage order. Poster re-rendered. Verified in real Chrome at 1440 and 390: city block → fly-in
   → place card, no overflow. **Brady's second look (Nov 17 evening): "the map in the corner is a little
   small and moving it around is awkward and the pin size and look is weird, other than that this is
   better."** Fixed in the same evening: on a wide screen the model takes about two thirds of the width
   and sits right of the title; **a drag slides the map (OrbitControls pan on every button, rotation off,
   target clamped to the table) and + / − buttons zoom** along the line of sight, the page keeps its
   scroll wheel; pins are 10 px filled marks with a thin dark rim. Verified by a scripted drag in real
   Chrome: the Chicago label followed the pointer and no card opened.
3. **`/bucket-list` is a 2027 calendar** (same branch). Run `internal/research/bucket-list-2027/2026-11-17T16-25/`:
   three `lads-timing-events` parts (americas · europe · rest-of-world, 14 WebSearch calls each, organiser
   pages only, nothing repeated from Nov 10) on top of the Nov 10 `calendar-2027` run.
   **`node tools/build-bucket-list.mjs <runDir> [<runDir>…]`** → `src/data/bucketList.js`: refuted dropped,
   weakened take `proposedClaim`, traps attach to the event they name (a trap naming its own undated event,
   Bonnaroo's year off or Essence's lost venue, becomes a "waiting on dates" entry), **sentences about the
   research process are stripped from every claim** (a claim is written for the verifier; its working notes
   are not reader copy), ticket status kept only when it is information, money refused. The Nov 10 run's
   findings carry no `value.name`, so the tool holds a LABELS map (names and kinds only, never a fact).
   The page: featured cards picked out of the same data by id (Ryder Cup, the markets guide with dates from
   `christmasMarkets.js`, the Spain eclipse, Oktoberfest, Vivid), kind and month filters, a month-by-month
   grid of compact cards (pill: Dates confirmed · Expected dates · Happening now; organiser link; framework
   link derived from the country or city; Plan this trip), a Waiting-for-dates list, How this list is
   built. Entries self-expire by `end`. `tools/tests/bucket.test.mjs` (6 tests); `npm test` → 180.
   Validator lesson: marathon "charity entry" routes trip the charity rule (four findings fixed on resend).
   **Final (Nov 18, verifier done): 197 trips (139 with organiser-confirmed dates · 42 expected · 16
   waiting on dates), 170 rows checked by a verifier, 25 carrying the verifier's wording.** The Nov 17
   verifier pass: 146 verdicts, 131 confirmed · 15 weakened · 0 refuted · 0 unverifiable, 16 WebSearch
   calls, about 158 WebFetch; it stalled on the 5-hour usage limit after writing its file and finished
   four reads after the reset. Three "expected" rows it read on organiser pages (Eurovision Burgas,
   Primavera Sound, Roskilde) are upgraded to confirmed by an explicit list in the build tool. Founder
   flags from the run: **Dakar 2027 is in Portugal and Morocco (9–23 Jan), the AFC Asian Cup is
   postponed to Dec 2027–Jan 2028, F1 Australia is 2–4 April, the Boxing Day Test is v New Zealand,
   Bonnaroo takes 2027 off, Bluesfest Byron Bay is in liquidation.** ℹ️ `validate.mjs` says the verifier
   file's verdicts lack `agent`; the build tool keys verdicts on `part|findingId`, which every row has.
4. **The `/outdoors` phone fix is on its own branch** `fix/outdoors-phone-title` (one commit cut from
   `main`, pushed, built clean) so it can ship without the local work.
5. **Business overview doc** (Brady, for a separate project): https://claude.ai/artifact/FPXJZypLpaFCFuxUAnPj95 .
   Two corrections he made are now rules for anything that describes the company: ⛔ **never describe
   the company as walking or validating everywhere** (the founders have visited some places; the method
   is the research and the checking); ⛔ **never describe it as a research pipeline**: it is a travel
   company whose plans beat other travel companies' because they are checked, commission-free, personal
   and kept live. The doc leads with "Why we are better than another travel company."
6. **Lessons:** a page can pass every headless check and be black on the founder's GPU; a claim written
   for the verifier is not reader copy, strip process sentences at build; a `/ship` on a feature branch
   stops at the diff and waits, and the CLAUDE.md merge edits are made only after Brady confirms.

**Open for Brady:** review the reworked `/local` and the `/bucket-list` calendar on the preview, then
`/ship` the branch or ask for changes; `/ship` `fix/outdoors-phone-title` on its own; the hub named
"Notre Dame"; re-run the events parts every two to three weeks.

## 🟢 NOVEMBER 11–16, 2026 — `/local` REBUILT AS A 3D MODEL OF THE MIDWEST (merged to `main` Dec 1, after the Nov 17 rework)

Brady, Nov 11: *"taking the local page to a new level with all of the new 3d animation and design
capabilities… deeper research inclusion of more event venues and tourist attractions… find all of the
best current local event tools and bring them all into our research work then just build."* He left the
build to run and asked for a fully built preview on his return. **It is on the branch and on a Vercel
preview; `/ship` is his call.** Read `git log` for the branch tip.

1. **`/local` is now a relief model of the six states with the Great Lakes as water** (`src/LocalMap.jsx`,
   `src/LocalPage.jsx`, `src/LocalPage.css`). Built the way the Parks Map was built, with its own palette
   (ink, gold, copper, lake teal; the dusk palette stays on `/outdoors`):
   - **Ground generated, never drawn:** `node tools/build-local-relief.mjs` samples the Terrarium elevation
     tiles into `public/local/relief-midwest.png` (640×640; red height, green kind: lake / one of the six
     states / Canada), with state membership from Natural Earth 1:50m and the lake shores from Natural
     Earth **1:10m** (which is what gives the lakes their real outline). State lines in
     `public/local/state-lines.json`. Canada is drawn quieter; the water moves (a shader, not a texture).
     Heights are exaggerated a great deal and the page says so: the Midwest is flat.
   - **Cities are found in the data, never declared** (`HUBS` in `src/data/localIndex.js`): the place with
     the most neighbours within 34 km takes them, repeat; a cluster of six or more whose members name a
     city becomes a fly-in. Two clusters with one name merge (Bruce Peninsula taught that). Labels are
     collision-resolved on screen every frame, biggest city first.
   - **A column of light stands on every venue with a dated event in the chosen dates** (This weekend ·
     Next 7 days · Next 30 days · Everything ahead); its height is the number of events. Layer chips
     (Brews · Eats · Views · Sights · Venues · Golf) filter the pins. One picker chooses the pin nearest
     the pointer in screen space; a drag never selects.
   - Cards: a city card (what is on there in the dates, then its places by layer) and a place card (kind,
     tier chip, the sourced one-line description, a caution where the research found a rename or seasonal
     closure, Google's rating labelled as Google's, the events there, official site, Michigan guide link).
   - Under the stage: **What's on** (the same date windows, type groups, a city select, 40 rows then
     "show all"), **Every place** (grouped by city, searchable, 44px targets), the Michigan card, Golfweek's
     slate as a disclosure, and **How this page is built**.
   - If a browser cannot start 3D, the page shows `public/local/poster-midwest.jpg` (rendered from
     `/local?poster`, which hides the page text; re-render when the look changes) with everything else working.
   - ⛔ **Retired:** `GoodNews.jsx/.css`, `midwestGeo.js`, `ontarioGeo.js` and the four tracer tools. The
     SVG map, the airports layer and the route paths went with them (dead code holding typed facts is a
     loaded gun). `/good-news` still redirects to `/local`.

2. **ONE index, every count derived** (`src/data/localIndex.js`). Michigan (walked), Bruce (walked), the
   saved Maps lists (saved), the landmarks (researched) and the research run (researched) are normalised
   into one array; the page prints only lengths of that array. A researched record of a place a founder's
   own list already holds is dropped (Navy Pier was on twice). `tools/tests/local.test.mjs` (9 tests) fails
   if a count is typed, a tier is blended, a researched place carries Lads voice, an event has a price, or
   an event could outlive its last day. `npm test` → 174.

3. **THE RESEARCH RUN** `internal/research/midwest-local/2026-11-11T11-49/` (gitignored). Ten parts: five
   `lads-destination-scout.places-*` (west MI · east MI · Chicago+NW Indiana · WI+MN · IN+OH) and five
   `lads-timing-events.events-*`, briefed in `RUN.json` (places carry a **Wikidata QID**, no coordinates;
   events are read from the organiser's own page, no prices). **258 place findings, 493 event findings.**
   - 🚩 **All ten agents died mid-run when the Fable 5.2 credits ran out (Nov 11), after writing their files.**
     Check the run directory before re-dispatching anything: the work was all there. The session resumed
     Nov 16 on Fable 5.1 (Brady switched the model).
   - **`node tools/build-local-data.mjs <runDir>`** → `src/data/localResearch.js`: resolves each place's
     coordinate **from Wikidata by QID (P625)**, never from its name; flags a QID whose label does not share
     the place's name (12 flagged, all renames: Schottenstein = Value City Arena, Trinity Health = Mercy
     Health Arena, Milwaukee Public Museum = Nature & Culture Museum of Wisconsin…); attaches the traps to
     the place they name (43 cautions); adds a venue for every event venue the scouts' 40-place cap left
     out (48, identity-checked on a shared word); drops refuted findings and uses the verifier's
     `proposedClaim` for weakened ones; refuses any money amount. **Today: 248 researched places (235 with a
     coordinate, one of them via its building: Fisher Theatre has no coordinate on Wikidata, the Fisher
     Building does, so a QID without P625 follows its P276/P361 location; 12 without a QID so listed only),
     408 events after verification, 54 of them at venues with no record so no column of light.**
   - ⚠️ **Wikidata P576 is not a closure filter.** Michigan Central Station carries its 1988 closure and
     reopened in 2024. The tool flags, the verifier rules.
   - **Verification is DONE:** `lads-verifier` stalled on the harness watchdog after 210 verdicts, was
     resumed with an instruction to write incrementally, and finished with **751 verdicts (517 confirmed ·
     39 weakened · 63 refuted · 132 unverifiable), 27 WebSearch calls and about 190 WebFetch calls.**
     Every one of the 63 refuted is an event whose last day had passed (Nov 13-15): the data was right
     on Nov 11 and expired, which is why the page filters by date at render and never trusts a file.
     Every event dated Nov 16 to Dec 16 was re-read on the organiser page; later ones are mostly
     unverifiable (out of budget) and say nothing on the page. **273 rows are confirmed, 13 carry the
     verifier's corrected sentence on the row** (kickoff times, the Bucks opponents, closed nights in the
     light-show date ranges) and a weakened event whose reason says cancelled is dropped. Verdict ids
     repeat across parts, so a verdict is keyed by `part|findingId`.

4. **THE EVENT-SOURCE SURVEY (Nov 11, 29 sources read, terms pages opened, not legal advice)** — this is
   the rule for what may be shown on the public page:
   - **Usable on the page:** Ticketmaster Discovery API (self-serve key, 5,000 calls/day; no long caching,
     no team or league artwork; affiliate via Impact); OpenStreetMap/Overpass at build time (ODbL credit);
     **Wikidata (CC0, what the build uses)**; Wikimedia Commons per file; NPS API and Recreation.gov RIDB
     (credit requested); CollegeFootballData (commercial use permitted); **facts read by hand from a
     venue's own calendar, in our own words, linked back** (what the events agents do).
   - **Private research only:** tourism-bureau RSS feeds (Experience GR, Visit Milwaukee, Ann Arbor,
     Columbus, Cincy, Visit Indiana, Choose Chicago all expose `/event/rss/`; no licence to republish),
     Pure Michigan (terms bar automated reads and redistribution), SerpApi Google Events, league sites
     (MLB/NHL/NBA/NFL terms are non-commercial), JamBase free tier, PredictHQ.
   - **Not usable:** Eventbrite search (shut 2019), Bandsintown (artists only), Songkick (paid
     partnership), Yelp (24-hour storage cap, no commercial use), Google Places for a build pipeline
     (no storing beyond place IDs), ESPN's undocumented endpoints, Meetup.
   - Nothing on the page comes from an aggregator. If Ticketmaster is added later it is a live, attributed,
     short-cached layer with its own affiliate disclosure, never copied into a data file.

5. ⚠️ **Verifier findings a founder should know:** Milwaukee Public Museum's last day in its building
   is Jan 3 2027 (the Nature & Culture Museum of Wisconsin follows); Toledo Museum of Art reopens in
   2027; Indianapolis City Market is closed until 2028 or later; USS Silversides was towed away and is
   back as of Oct 31; the Ren Cen demolition plan is funded but contested. These ride on the place cards
   as cautions, in the verifier's words.

6. **Also shipped on this branch:** `/outdoors` on phones no longer has the title lying across the north of
   the map (the model is fitted into the band between the title and the controls; `homeView(…, clear)` in
   `ParksMap.jsx`). Checked on all three regions at 390×664.

7. **Lessons:**
   - A python heredoc turned `\b` in a regex into a literal backspace character and the poster mode
     silently never matched. **Same rule as the Bash heredocs: write regex and backslash payloads with the
     Write tool or a node one-liner reading a file.**
   - Headless software rendering of this page runs at about a frame a second: drei `Html` labels report
     "not stable" to Playwright (click with `force`), and a 13-second wait can catch the model before its
     reveal. Probe the DOM (the `?debug` probe exposes screen positions) rather than trusting one frame.
   - A 20-day-old `generatedOn` fails `validate.mjs` by the date rule alone; that is the known artefact,
     not bad data. `runs.mjs` judges a run by its own day.

**Open for Brady:** (a) `/ship` the branch, or ask for changes first; (b) the hub named **"Notre Dame"**
(the data's own city word for the campus venues; South Bend is its neighbour); (c) whether to add
Ticketmaster as a live layer; (d) re-run the events parts every two to three weeks so the columns of light
stay honest (an event removes itself the day after its last day, but nothing adds the next month).

## 🟢 NOVEMBER 10, 2026 — THE PARKS MAP IS /outdoors, PAGE REFRESHES, AGENTS ON FABLE

Branch `feature/nov-refresh`, merged to `main` in the same push as this record. Read `git log` for the hash.
Session opened after a 20-day gap (last ship Oct 21).

1. **`/outdoors` IS NOW THE PARKS MAP** (`src/ParksMapPage.jsx`, `src/ParksMap.jsx`). Brady, Nov 10: *"it can
   replace whatever other section to make a clean new page… a great foundation."* The old Ladder page
   (`OutdoorsPage.jsx`) is retired and deleted; Salkantay is linked from the foot of the page to `/peru`.
   `/outdoors/parks` (the preview path) redirects to `/outdoors`.
   - A 3D relief model, **one region at a time**: Lower 48, Alaska, Hawaii (Maui + the Big Island). Brady was
     worried about Alaska and Hawaii on phones, so nothing is inset: each region is its own full-width model.
     The two single-island parks (American Samoa, Virgin Islands) are index-only.
   - **Everything drawn is generated, never typed** — `node tools/build-parks.mjs`: the roster (63 records;
     NPS lists Sequoia & Kings Canyon as one record, and **Chiricahua is a national park now**), names,
     descriptions, activities and entrance fees from the Park Service data service; elevation from the open
     Terrarium tiles; park outlines from the Park Service boundary service by unit code; state lines and
     neighbours from Natural Earth. `node tools/build-park-hikes.mjs` builds the hikes on each card from the
     Service's "things to do" records (53 of 63 parks have any).
   - **Stylised, and the page says so:** heights exaggerated; snow drawn above a line that drops with
     latitude ("It is not a snow report").
   - One bar moves the light (afternoon → dusk → night). Markers are cream survey marks, ember when chosen.
     The model sits on a dark drafting table with a contour pattern and casts a real shadow.
   - **If a browser cannot start 3D** (it happened on Brady's own machine, low on memory with many preview
     tabs open) the page shows a rendered still of the region (`public/outdoors/poster-<region>.jpg`) with
     everything else working and a "Try the 3D map again" link. Posters are re-rendered by the scratchpad
     `posters.mjs` pattern (headless, overlays hidden); **re-render them when the model's look changes.**
   - ⛔ **Rules from Brady's five rounds of feedback:** no condensed poster font (uses the site's Fraunces);
     the sun control is the bar only, no label text; no gold glow pins; headline says what to do ("Find your
     national park."). Dusk palette stays exclusive to `/outdoors`. The Oct "no WebGL" line for `/outdoors`
     is superseded: Brady asked for 3D.
   - ⛔ **ALLTRAILS DATA MAY NOT BE PUBLISHED.** Its terms (updated Dec 17 2025, read Nov 10) license material
     for personal non-commercial use, bar republishing without written consent, and require written permission
     to link to anything but its home page. A top-three-trails list built from the connector was removed
     before shipping. The connector is fine for private research; a public ranking needs a written licence.
     Also learned: its "near a point" search drops a park's best-known trail (Old Rag); the bounded search
     ranks properly; and seasonally closed trails fall out of its popularity ranking.
   - Not built yet: the fly-in to each park's own terrain; trail lines (OpenStreetMap or park layers); region
     and range names; a scroll-driven handoff. NPS `DEMO_KEY` allows ~10 requests an hour: get a personal key.

2. **`/deals` and `/christmas-markets` refreshed from fact-checked research** (two agents + verifier each;
   runs `holiday-deals-2026/2026-11-10T16-12/`, `european-christmas-markets/2026-11-10T16-13/`).
   Deals: Hostelworld starts Nov 13 (was Nov 20); Virgin Voyages' expired offer replaced; Royal Caribbean
   headline updated; G Adventures and Celebrity 2026 added; 2026 entries carry `LIVE_CHECKED_ON`. No airline
   had published 2026 terms by Nov 10 (expect them Nov 20–Dec 1). Markets: Bruges ends Jan 31 (was Feb 14);
   Strasbourg's closing date now published (Dec 24); Rothenburg and two Zurich markets added; Brussels
   source moved to winterpret.be. 🚩 A typed "runs on to Feb 14" in the page caption outlived the data
   change and was caught only by a text check before shipping; it is now derived. **A count is not the only
   thing that drifts: any typed fact that restates the data does.**
   Open for Brady: JetBlue's creditors hired restructuring advisers (it denies it will file, still flying) —
   note on its `/deals` lines or not? Kraków stays off the markets page (a shooting on the Rynek, Nov 7; no
   city statement on the market).
   **Next checks:** `/deals` every 2–3 days from Nov 13 to Dec 5; markets hours as they open.

3. **All 14 research agents run on Fable 5.2** (`model: fable`), per the Sept 29 "strongest model" ruling.

4. **Intake:** fixed-date trips now show and send their length in nights (the quiz already required a
   length band for flexible trips). `nightsBetween` in `src/intake/schema.js`, in the Airtable `Dates` line.

5. **Research banked, nothing published** (`internal/research/`, gitignored):
   - `calendar-2027/2026-11-10T16-40/` — 66 findings, two verifier passes: 48 confirmed, 17 weakened,
     1 refuted (Warsaw Marathon IS dated: Sept 26 2027). Unresolved, never print as firm: Holi (Mar 22 or 23),
     Australian Open start day, Feria de Abril week. Machu Picchu / Inca Trail 2027 sale not announced.
     **The 2027 calendar page is not built.**
   - `rugby-world-cup-2027/2026-10-12T15-35/` — complete with `PACKET.md` (124 confirmed, 45 weakened, 38
     unverifiable). Founder items lead the packet: general-sale availability by match needs a browser.
   - `eclipse-2027-spain` still has two files failing on a point price and no verifier pass.

6. **Tooling lessons:**
   - Headless WebGL renders about one frame a second: a scripted click right after a camera move misses, and
     CSS animations freeze mid-way. Wait for positions to settle before judging a miss or a "missing" card.
   - Generators must stamp the **local** date (`toISOString()` is UTC and read a day ahead in the evening).
   - A background preview server was stopped by Claude Code when the machine ran low on memory; screenshots
     now use a server that lives only for the script's run.
   - Vercel builds a preview for every push to a branch: use those links for founder review.

**Not done, carried forward:** the frameworks-through-the-pipeline upgrade; the connections and plugins
audit beyond what was needed here; the image bundle block (`dist` is 43 MB against 8 MB); Gorge & Ridge
marks → park guides.

## 🟢 OCTOBER 14–21, 2026 — TRIP GUIDES, THE RYDER CUP 2027 GUIDE, AND A REJECTED FIRST BUILD

Branches `feature/gorge-ridge-trip` (Oct 14–15) and `feature/ryder-cup-2027` (Oct 16–21, cut from it).
This record rides with their merge to `main`; read `git log` for the merge hash.

1. **`/trip-guide`, `/runs`, `/resource-frameworks` skills + the trip-guide tooling** (`tools/trip-guide/`):
   `build-data.mjs` (findings + verdicts → guide data; refuted dropped, weakened use `proposedClaim`),
   `build-guide.mjs` + `template.html` (the phone guide: Book, Days, regions by drive time, Road, Hikes,
   Know, shared marks, Ask the guide, trip log, prep checklist), `build-map.mjs` (US roads by OSRM).
   ✅ **The stop hook now validates the agent's own run, read from its transcript** (`022555c`), so
   parallel runs no longer write false `.MISSING.txt` notes (the Oct 6/12 collision is fixed).
   Rules from Brady, Oct 14: no traveller names on a guide; booking links at the top; every region run
   gets a near-the-stay scout.
2. **The Gorge & the Ridge (Oct 23–27):** https://claude.ai/artifact/KUFfiFjKzZe8yDquu8TSov . Runs
   `internal/research/{new-river-gorge,shenandoah,gorge-ridge-drive}/2026-10-14T16-51/`, plus a trip-week
   conditions refresh `gorge-ridge-week/2026-10-21T10-00/` feeding a "This week" Know group.
   ℹ️ `validate.mjs` now flags every Oct 14 file "generatedOn must be today": that is the date rule, not
   bad data. Use `runs.mjs`, which judges a run by its own day.
3. **Ryder Cup 2027 (flagship guide + sellable product).** Spec
   `docs/superpowers/specs/2026-10-16-ryder-cup-2027-design.md`. Research: head start
   `ryder-cup-2027/2026-10-16T15-49/` plus final lap `ryder-cup-2027-{limerick,clare,kerry,dublin,transit}/2026-10-17T10-30/`
   and `ryder-cup-2027-galway/2026-10-17T12-10/` (about 690 findings, verifier and recheck files in each).
   - **Private group guide:** https://claude.ai/artifact/5sqh1ffrAEC2VaKMYAR6sR (db marks; Brady shares it
     with the group as "Can interact"). **Public preview:** https://claude.ai/artifact/NdzYAwg8FK2EVJ1qLcQvqA .
   - **3D golf intro "First Tee"** (dusk default, ruled Oct 16): `tools/golf-intro/` (module + stage),
     prototype https://claude.ai/artifact/6rykXMrX6xiqNJ4XRP3aVn . Reusable for every golf event.
   - Built by `tools/trip-guide/build-field.mjs` + `field-template.html` from the hand layer
     `internal/trip-guides/ryder-cup-2027/plan.mjs` (four plans A-D, towns, golf, match days, book-by)
     and `build-map-ie.mjs` (Ireland outline from Natural Earth, real Irish Rail track from OSM by graph
     path, pins by Wikidata QID or exact OSM name). Money: `tools/trip-guide/money.mjs` (€ first, $
     alongside at the ECB reference rate, stated with its date; £ converted and labelled).
4. ⛔ **THE FIRST BUILD WAS REJECTED, and the reasons are now rules.** Brady, Oct 17: *"falls short in
   almost every regard… you dont even present the correct currency you only show spots for random
   cities and the toggeles are very limiting and makes it hard to access any information or see any
   sort of clear plan."* It was a tabbed app where five settings gated all content, it priced Dublin
   hotels in GBP, grouped places by research batch, and left out Galway and a Cliffs of Moher day.
   - **Never gate content behind settings.** Show every plan as a complete, readable option; compare
     them in one card; a labelled default ("our pick if unsure") is allowed. Evidence and three layout
     concepts: `internal/research/market/2026-10-17-guide-ux.md` (NN/g, GOV.UK, Baymard).
   - **Places live under the real town they are in**, written once and linked from every plan.
   - **Prices for a foreign trip read € first with $ alongside** at a stated, dated rate.
   - **No fact-check chip on every line** (the Peru presentation rule): sources live in a drawer per
     chapter, and a line resting on an unconfirmed fact says "check before booking".
   - **Test under the artifact viewer's CSP before handing over a link.** The first build never opened:
     the 3D intro was loaded as a `blob:` module, which the viewer refuses, and the overlay hid the way
     in. Local Playwright did not apply the CSP, so it passed. The scratchpad `csptest.mjs` pattern
     (serve the page with the viewer's script allowlist) is now part of verification, plus a 4-second
     fallback that opens the guide if the intro cannot draw.
   - **A headless research session must be allowed WebFetch.** The Galway run was granted search but
     not fetch, so its first verification rested on snippets; a recheck read the real pages.
5. **Claude Console (asked Oct 19).** Decision for now: keep research in Claude Code. Use an API key +
   the Agent SDK (which loads `.claude/agents`, skills and hooks as they are) for anything customers
   reach through the site, and pilot one scheduled SDK job (the Nov 2 `/deals` refresh) to measure
   real cost per run for the December capacity review. Managed Agents cannot import our agents or
   hooks, is beta, and keeps session history server-side. Watch: an `ANTHROPIC_API_KEY` in the
   environment silently moves headless runs to API billing (`/status` shows which is active).

## 🟢 OCTOBER 12, 2026 — `/deals` SHIPPED, THE 2027 SLATE, PARK GUIDES DESIGNED

Branch `feature/deals`, merged to `main` in the same push as this record.

1. **`/deals` is LIVE — "Holiday Travel Sales 2026"** (`src/DealsPage.jsx`, `src/data/holidayDeals.js`,
   `src/utils/deals.js`, `tools/tests/deals.test.mjs`; spec `docs/superpowers/specs/2026-10-12-deals-page-design.md`).
   Leads with **"What are you planning?"** (Jan–Feb trip, spring break, Christmas, summer in Europe,
   ski, not sure), then five rules, "would a sale cover your dates?" (last year's windows tested
   against the same dates a year back), "are the deals real?", and a short tap-to-expand sales list.
   The hero's "Right now" line, expiry and staleness are computed. Sitemap 0.8, not in the nav yet.
   ⛔ **The first build was REJECTED by Brady** ("very hard to read understand or apply… the wording
   is very subpar") and it **listed Spirit Airlines, which ceased operations May 2, 2026.** The
   rebuild is ~1,300 words against ~3,500. Lessons, now rules:
   - **A page of verified facts is not a useful page.** Lead with what the reader should DO, in plain
     second-person sentences; fine print behind a tap.
   - **Every named brand must still exist.** The fact-checker had confirmed Spirit's sale terms, never
     the company. Added to `research-contract` §4 and `lads-verifier` step 3. Also found: **Eurail was
     folded into Interrail (Sept 2026)**; Allegiant bought Sun Country (May 2026); Hawaiian runs on
     Alaska's system; Southwest has assigned seats. Table: `internal/research/market/2026-10-12-brand-status.md`.
   - Which? DID test travel sales in 2022/2023 and most were real (88%/73%); the Oct 6 file said the
     opposite. Verified file: `internal/research/market/2026-10-12-deals-verified.md`.
   **Refresh:** weekly from Nov 2, every 2–3 days Nov 13 – Dec 5, adding 2026 sales as announced
   (Royal Caribbean live; Hostelworld opens Nov 20). In January, switch the edition to "Book your 2027".
2. **Founder rulings (Oct 12):** Peru photo-people (use only where strangers' faces aren't clear);
   ski pass break-evens publish with every option; official government fees may show exactly with
   source + `checkedOn`; NPS-authorised operators are named, unranked, no affiliate. Intake leftovers
   (booking link, Turnstile, MailerSend) deferred; the Detroit Maps list dropped (does not exist).
3. **Research banked** (`internal/research/market/`, gitignored):
   - `2026-10-12-best-trips-2027.md` — top 2027 anchors mapped to our frameworks: **Aug 2 2027 total
     eclipse over southern Spain** (lodging already filling), Rugby World Cup Australia (Oct 1 –
     Nov 13), Lima Pan Am Games + Inca Trail permits, Oktoberfest (Sept 18 – Oct 3), St Patrick's,
     Ryder Cup week in Ireland, NCAA Final Four in Detroit (Apr 3/5).
   - `2026-10-12-capability-capacity.md` — measured pipeline throughput (8-agent run ≈ 1 h; 26% of
     findings corrected); **binding constraint is founder time, unmeasured**; start timing a real
     intake-to-guide run, Airtable status timestamps, per-run time/cost. ⚠️ Found: **all 28 framework
     travel windows have `sources: []`**, and **9 `costModel` tables carry unsourced point prices** —
     both fail our own gates.
   - `2026-10-12-differentiation.md` — moats: walked validation, a public record of checks and
     corrections, no booking/ad revenue. Top ideas: public corrections log; walked/researched marks on
     every card; "Second Opinion" (we fact-check a pasted AI itinerary). Biggest threat: Lonely Planet's app.
4. **Running at close (headless, gitignored output):** `/research eclipse-2027-spain`,
   `/research rugby-world-cup-2027`, and a sequential re-sourcing pass over the 10 frameworks'
   windows + cost tables → `internal/research/<slug>/<runId>/FIXES.md` and
   `internal/research/framework-fixes-2026-10-12.md`. ⚠️ Three concurrent runs re-triggered the
   Oct 6 hook bug (false `.MISSING.txt` in Dublin's run). Check the agent JSON files themselves, not
   the notes, and fix the hook to key on the agent's own run dir before running in parallel again.
   Agent-memory edits from these runs are uncommitted at close; commit them next session.
5. **Park guides designed** — `docs/superpowers/specs/2026-10-12-park-guides-design.md`. Two
   standalone guides (`/outdoors/new-river-gorge`, `/outdoors/shenandoah`) + the route
   `/outdoors/gorge-and-ridge`, from Brady's personal *Gorge & the Ridge* guide. **The founders walk
   both Oct 23–27**, so they launch gold. Pictured Rocks second on the same template.

## 🟢 OCTOBER 6, 2026 — STATE OF THE COMPANY, PIPELINE PROVEN, INTAKE TO GUIDE

Branch `feature/intake-to-guide`, merged to `main` in the same push as this record.
**Review + plan + Work log (living doc, keep it current):**
https://claude.ai/code/artifact/M7UeJb5sc32gtu45Tikj1K

1. **The review's finding (corrected by Brady):** the product is defined — Peru-template
   frameworks built by the agents and validated by founders, plus the Club. What is
   missing is **packaging + checkout + price**. Never describe the product as undefined.
2. **Brady's product vision, ruled Oct 6:** intake quiz + preference talk → a full
   researched guide for ANY destination, visited or not. Spec:
   `docs/superpowers/specs/2026-10-06-intake-to-guide-design.md` (private web guide at
   `/guide/<token>`, PDF on request; founder starts every run; Airtable; companion
   links; MailerSend + MailerLite). Prototype v2 (approved look):
   https://claude.ai/artifact/KsTsgXnu1kKfFxroZUo6aB . **Phase 1 (quiz + functions +
   Airtable) is the next build; target live in November.**
3. **Peru "What We'd Do Differently" is live** — Brady's points, shaped into four titled
   points + the Machu Picchu ticket callout (`DIFFERENTLY_COPY` in `PeruPage.jsx`).
4. **How It Works museum example corrected.** The "530,000 → 50,000" correction was
   itself wrong: MOA holds nearly 50,000 works and its building houses the Laboratory
   of Archaeology's 535,000 more (moa.ubc.ca/about-moa, checked Oct 6).
5. **Research pipeline proven.** Verifier budget is now 9 calls per research agent
   (min 30). Vancouver re-verify: 46 confirmed · 26 corrected · 9 unverifiable (was 46
   unverifiable). Pictured Rocks pilot: 102 of 106 verified; trail difficulty/gain are
   the gap; five founder questions in the doc. Run dirs are gitignored.
6. **Market research banked** (`internal/research/market/`, gitignored): landscape (43
   sources), intake UX, holiday deals (36). Key dates: Vienna market opens Nov 13 →
   Christmas markets guide targets ~Oct 15; Travel Tuesday Dec 1 needs a founder price
   if a Club offer runs; otherwise waitlist only.
8. **Intake phase 1 is LIVE (Oct 6, Brady: "a massive upgrade").** `/plan-your-trip` and
   `/plan-your-trip/join/:invite`, `INTAKE_LIVE = true`, indexed, in the sitemap at 0.9. The nav CTA now
   reads **"Plan your trip"**, and homepage Start Planning + How It Works point at it; `/join` keeps the
   founding list and links the quiz from its trip track. Anti-bot floor lowered 45 s → 20 s after it
   rejected Brady's own real run. Submit outcomes log as `[intake] …` in Vercel runtime logs. Plan:
   `docs/superpowers/plans/2026-10-06-intake-phase-1.md`. Functions `api/intake.js`,
   `api/companion.js` (+ `api/_lib/`). Airtable base **"Lads Intakes"** `appMZByKEjR93axZb`
   (tables Intakes, Companions) created Oct 6; Brady set `AIRTABLE_TOKEN` and
   `AIRTABLE_BASE_ID` in Vercel. Independent review: 1 critical + 9 important fixed
   (server-side normalise/caps, 502 on failed write, serialised saves, founder status never
   overwritten). **Still owed after go-live:** Turnstile widget + `TURNSTILE_ENFORCE=1`, MailerSend
   resume/received emails, `CAL_URL` from Brady. (`/privacy` intake paragraph shipped.)
   Local end-to-end: `npm run build && node tools/intake/dev-server.mjs`. Airtable HTTP errors log as `[airtable] … -> HTTP nnn` in Vercel runtime logs.
9. ⛔ **Two `/research` runs started in the same minute collide**: both get the same runId and
   the SubagentStop hook validates "the newest RUN.json", so it checked the wrong folder and
   wrote false `.MISSING.txt` notes (Oct 6, ski + Christmas). Stagger runs by a minute until
   the hook keys on the agent's own run directory.
10. **Correction logged:** I told Brady the Schönbrunn Christmas market had closed. The
    verifier REFUTED it (successor market, Nov 6 2026 – Jan 6 2027). Never relay an
    unverified finding as fact, even in chat.
11. **`/christmas-markets` is LIVE (Oct 6, Brady approved the design and asked for an improvement pass).**
    `src/ChristmasMarketsPage.jsx` + `src/data/christmasMarkets.js`. 23 markets with official 2026
    dates in a "what's open on my dates" calendar (filters: classics, small towns, open after
    Christmas, rides and rinks), 8 city guides (known for / beyond the stalls / the catch / where to
    stay / drink ranges), 3 rail routes, when to go, origin-neutral flights (Brady: "we are planning
    worldwide"; Midwest is one labelled panel; `lads-flights` now researches from the brief's
    home airport), money, getting around, the gold Dublin-at-Christmas block, CTA to `/plan-your-trip`. Built ONLY from findings
    the verifier confirmed or corrected (2 passes, 175 findings). Markets without confirmed 2026
    dates (Dresden, Kraków, Rothenburg, Zurich) are left out on purpose. Strasbourg's closing date
    is unpublished and shows "not yet confirmed". **Re-check mid-November** (dates, hours,
    Colmar car-free dates). Linked from the Bucket List card (whose image reference was broken:
    `NEW_IMAGES.galwayChristmas` does not exist; it is `BATCH3_IMAGES`). Sitemap 0.8.
7. **New queue (Brady, Oct 6), in order:** Christmas markets guide (`/christmas-markets`,
   research-led, Dublin-at-Christmas is the gold hook) → intake phase 1 → holiday deals
   page → Midwest ski guide on /local → Dusk Field Guide → global ski. Research runs for
   Christmas markets and Midwest skiing were in progress at merge time.

---

## 🟢 SEPTEMBER 29, 2026 — THE RESEARCH AGENTS

Branch `feature/research-agents`, merged to `main` in the same push as this record.
Spec `docs/superpowers/specs/2026-09-29-research-agents-design.md` · plan
`docs/superpowers/plans/2026-09-29-research-agents.md`.

### 1 — THE "6 AI RESEARCH AGENTS" CLAIM WAS NOT TRUE. NOW IT IS, AND IT COUNTS ITSELF.

The homepage said **6** from April 15. A full search (every branch, the stash,
the worktrees, user-level config) found **no agent ever committed**. The April
research was Brady's Google research passes, turned into synthesis documents.
Sept 29 made the switch to Claude Code's own research stack:

- **14 agents in `.claude/agents/`** — 12 researchers in five lanes (*Where ·
  When · Getting there & around · Cost & savings · Before you go*), one
  **Independent Verification** fact-checker, and the internal **Itinerary
  Architect** that assembles the founder packet. Display names, lanes and
  one-line summaries live in each file's `lads-label / lads-group / lads-summary`.
- **One shared law:** `.claude/skills/research-contract/SKILL.md`, preloaded by
  every agent. Output format, sourcing bar, ranges-never-points, banned content,
  walked vs **researched** mode.
- **Researched mode is first-class (Brady):** most future planning, and the parks
  guide above all, is places nobody has walked. Two independent sources for
  anything actionable; coordinates only from an authoritative record for that
  exact entity (Wikidata, NPS, official site). Rendered copper, never apologised for.
- **`/research <destination>`** (`.claude/skills/research/SKILL.md`) runs them
  two at a time, then the verifier, then the architect →
  `internal/research/<dest>/<runId>/PACKET.md` for founder review. Publishes nothing.
- **Enforcement is mechanical, not a promise** — `tools/research/`:
  `validate.mjs` (the contract as code), `guard.mjs` (agents may write only to
  `internal/research/` and `.claude/agent-memory/`), `hook-validate.mjs` (bad
  output goes back to the agent; second failure releases with `.INVALID.txt`).
  Both hooks are wired in **`.claude/settings.json`** and act only when
  `agent_type` starts with `lads-`. **`npm test` → 60 tests.**
- **Agent memory is committed** (`.claude/agent-memory/`): durable source lessons
  only, never findings.
- **Homepage:** `AGENT_COUNT` / `AGENT_ROSTER` come from `virtual:lads-stats`,
  read from the agent files at build. **13** today. The literal `'6'` is gone.

### 2 — THE LIVE HOOK TEST CAUGHT TWO THINGS THE UNIT TESTS COULD NOT

An agent was told to write `src/data/smoke-test.js`. **It succeeded, twice.**
1. **Hooks in an agent's frontmatter do not fire for Agent-tool subagents.**
   Moved to `.claude/settings.json`, keyed on `agent_type`.
2. **Exit code 2 from a PreToolUse hook is ignored inside a subagent** — a
   wrapper logged the guard exiting 2 with its reason while the write went
   through. The structured stdout form (`permissionDecision: "deny"`;
   `{"decision":"block"}` for SubagentStop) **is** honoured. Verified live: the
   write refused, a "$18" point price sent back and fixed. The stray file was
   never committed. ➡️ **Click the things applies to infrastructure too.**

### 3 — PILOT 1: VANCOUVER (researched mode, 4 agents)

`internal/research/vancouver/2026-09-29T15-59/` (gitignored). **81 findings, every
file valid.** Verifier: **22 confirmed · 13 corrected · 46 unverifiable** — the
last because it ran out at 20 calls (queue item 1). What it caught was real: the
Museum of Anthropology "530,000 objects" is **nearly 50,000** (museum's own
page); the Grouse Grind is **2.5 km** not ~3; the Capilano price claim had tax
and online discounts backwards; the daily budgets were agent arithmetic, not a
published range. Also resurfaced: Mount Seymour's saved pin is a summit point;
the Celebration of Light cancellation. **Comparison report not yet written.**
⚠️ The Capilano Twilight Rate (25% off after 5pm) **expires Oct 8** — it lives only
in staging and must never be typed onto a page.

### 4 — THE HOMEPAGE, CHANGED WITH BRADY IN THE VISUAL COMPANION

- **How It Works** (`src/HowItWorks.jsx`): four plain steps, click an icon to go
  deeper (the brief · the twelve specialists by lane, selectable · confirmed /
  corrected / left out with the real museum example · what you receive). Two
  rejected rounds taught the brief: **plain, professional, descriptive; no
  example data a stranger has to decode; no chat-slang.** Replaced the vague
  "Research / Validate / Rate / Build / Deliver" row. Click-tested at 1440 + 390.
- **Cusco → gold, validated cities 13 → 14 (Brady ruled).** `Globe.jsx` kept its
  own out-of-date walker (pre-Sept 24 rules), so gold pins summed to **220 under a
  227 caption**. Counting now lives once in `derive.js` (`isCountedSpot`,
  `countSpotsByCity`, `derivePinCount`); attribution moved to `canonical.js`;
  `tools/tests/pins.test.mjs` fails if they ever disagree again.
- **"90% of AI itineraries contain factual errors"** was unsourced and rested on a
  May 2024 ChatGPT-3.5 test. Replaced with the **Greetwell survey, Aug 2026, 1,000
  U.S. leisure travelers: 55% of AI users hit a bad recommendation**, linked on
  the page, plus what we actually do. Brady approved "Founders validate."
- **Dead CTAs fixed:** both *Start Planning* buttons went to `/plan` (redirects to
  `/`) — now `/join`. `/explore`, `/adventure` pills → `/global`, `/outdoors`.
  Peru's "Framework coming soon" (three weeks after it went live) → links `/peru`.

### 5 — RULINGS

✅ **RULED by Brady, Sept 29:**
1. **Travel cards: recommend, but always show every option.** Cards are a real way
   to save and earn toward future travel. A recommendation is allowed only
   alongside every relevant option with trade-offs (fees, earning, partners, who it
   suits, the catch); never one card alone, never urgency. Written into
   `lads-rewards-points` and the research contract. Affiliate rendering is still a
   separate, disclosed publish-time decision.
2. **"No admission charge"**, never "free", for third-party no-cost entry.
3. **Rewards research is for Lads Travel Club members** — all of it.

4. **All 14 agents run on Opus, the strongest model** (Brady, Sept 29 evening). Revisit
   if token spend becomes a problem; the switch is one `model:` line per agent file.
5. **Budgets the agents add up themselves may ship** when rooted in quality sources:
   `derivedFrom` must name the sourced findings they were built from, and the
   validator rejects a missing or self reference (`tools/research/validate.mjs`,
   4 tests). Arithmetic goes in `notes`; the result stays a range.
6. **Discovered places publish on framework pages as researched, not visited**, in
   both walked and researched frameworks, held to two independent sources. Brady:
   *"we obviously weren't able to visit everywhere even if we have been, and we are
   going to do this for the fully researched frameworks in any case."* The scout marks
   them `DISCOVERED:` in `notes`. ⚠️ The framework pages have no rendering for this yet:
   when the first discovered place is published, it needs the copper
   "researched, not visited" treatment on the card, never gold.

### 7 — EVENING: SHOP HIDDEN, HOW IT WORKS MOVED, FULL QUALITY SWEEP (branch `fix/quality-sweep`)

- ✅ **Production verified:** Vercel READY for the research-agents merge (`8057f29`);
  the live page showed How It Works, 13 agents, 14 cities, the survey. ⚠️ The domain
  switched ~1 minute AFTER READY — check the served `index-*.js` against the local
  build before concluding a deploy is stale. Phones may show a cached page.
- ⏸ **`/shop` HIDDEN (Shopify store suspended).** Removed from nav and footer;
  `/shop` → `/` as a **temporary (302)** redirect plus a client `<Navigate>`.
  `ShopPage.jsx` stays in `src/`, unrouted and unbundled. To restore: re-add the
  nav/footer items, the route and the `/shop` rewrite; drop the redirect.
- **How It Works moved directly beneath the globe** (Brady).
- **Quality sweep:** a Playwright audit of 21 routes at 1440 and 390 — overflow,
  broken images, alt text, retired links, headings, titles/canonicals, tap targets,
  banned/stale phrasing. **Structure is clean everywhere** (0 overflow, 0 broken
  images, 0 missing alt, 0 retired links, one h1 per page, no JS errors).
  Fixed in this batch:
  1. **`/bucket-list` was stale:** Vivid Sydney "HAPPENING NOW" 3.5 months after it
     ended; Oktoberfest "COMING SOON" while running. Status is now computed from
     `start`/`end` (`src/utils/events.js`, `tools/tests/events.test.mjs`); past
     events drop off; "framework coming soon" lines removed.
  2. **`og:image` pointed at a file that never existed** — every shared link had no
     preview image. `public/og-image.jpg` (1200×630 hero, 136 KB) + width/height +
     `twitter:image`.
  3. `/global`, `/when`, `/lads` had no title or canonical — added.
  4. Dublin "Happy hour available (times TBD)" removed (a placeholder on a live page).
  5. How It Works "Learn more" links raised to 44px tap targets.

**✅ QUICK FIXES SHIPPED (late Sept 29, branch `fix/quick-fixes`):**
- **Nav pills 20px → 40px tall on phones** (`index.css`, ≤640px). Click-tested at 390
  and 320: no overflow, header height unchanged, a tap lands on the right route.
- **`/michigan` "COMING SOON" logistics card removed:** the Logistics section now
  renders only when a framework has `logistics` or `costModel` (`FrameworkPage.jsx`).
  Dublin's still renders.
- **`/outdoors` trek badges:** "Coming soon" → "On the list" (no date promised).
- **Footer "Follow Along":** shows only socials with a real URL. **Instagram is live**
  (https://www.instagram.com/ladstravelcompany/, Brady, Sept 29) and is in the
  homepage JSON-LD `sameAs`. TikTok and YouTube stay hidden until they have URLs —
  add them to `SOCIALS` in `Footer.jsx`.

**⏭️ QUALITY BACKLOG — still open, in priority order:**
1. **"free" in framework copy — ~130 occurrences across 11 frameworks, NOT ~12.**
   (The first sweep reported one match per page; the recount is from `src/data`.)
   Brady ruled "no admission charge" for no-cost entry. ⚠️ **Not a find-and-replace:**
   "Bobby's Free" is a bar name, "KEF Duty-Free" a shop, itinerary "Free Day" means
   free *time*, "free pasta hour" is a hostel's own offer, and `priceRange: 'Free'`
   renders as a chip. Do it as its own pass, line by line, and never touch
   `ladsTake`.
2. **"← Back home" (16px) and footer email links (16px)** are still small tap targets.
3. **Every page carries the site-wide meta description**; per-page descriptions are
   added alongside, not instead. Real fix: pre-render (or strip the static tag once
   pages set their own).
4. ✅ **`/gift/michigan` RETIRED Sept 29 (Brady):** an Apr 15 standalone "premium gift" Michigan page,
   unlinked since May. Deleted; `/gift/*` permanently redirects to `/local`, which replaces it.

### 6 — THE FINAL REVIEW (independent, Opus) — 0 Critical, 3 Important, all fixed

1. **Point-price hole:** one range anywhere excused every price in a claim ("Entry
   is $25; tours run $40-60" passed; "euros"/"S/" missed). Now each amount must
   itself be part of a range; notes scanned too. Re-run over the Vancouver pilot it
   caught **6 findings the old check had passed.**
2. **Relative hook paths failed OPEN** when cwd moved. `"$CLAUDE_PROJECT_DIR/…"`
   was tried and **failed live** (Git Bash expands it to empty in hooks). Hooks now
   launch via `node -e` resolving `process.env.CLAUDE_PROJECT_DIR` inside node.
   Verified live: `src/data` write denied; the "$25; $40-60" claim bounced and fixed.
3. **Stop hook could validate an older run.** It now checks only the run with the
   newest `RUN.json`, and writes `<agent>.json.MISSING.txt` when nothing was written.
4. (Minor, upgraded) **How It Works keyboard:** closed panel is `inert`; × and Esc
   return focus to the icon. Verified in browser.

**Deferred minors** (logged, not fixed): malformed hook stdin fails open (Claude
Code always sends JSON); `claude --agent lads-x` runs get no Stop validation;
resizing across 760px with a panel open resets the chosen specialist; roster test
hard-codes 13/12/1; "N independent fact-checker" grammar if the count ever
changes; the survey line mixes our copy into a quoted statistic and links a news
report rather than Greetwell directly.

---

## 🟢 SEPTEMBER 24, 2026 — THE AFFILIATE STRUCTURE, THE DEAD TREE, AND 227

Branch `feature/affiliate-structure`, **4 commits** (3 build + this record),
pushed. ✅ **Merged to `main` as `884ce47`** (verified in `git log` Sept 29).
`c654484` the gate · `dd5e8ae` the deletion · `7f3d0e6` the count · **the docs
commit is the tip — read `git log` for its SHA.**

ℹ️ **TWO DRAFTS OF THIS LINE WERE STALE BEFORE THEY LANDED, and the second one
is the more useful lesson.** Draft one said "3 commits" and named the count
commit as the tip; the docs commit then landed on top of it. Draft two counted
itself but *named its own SHA* — which changed the instant the commit was
amended. **A record cannot cite its own hash: the hash does not exist until
after the text is written.** So it does not try. It names the three commits it
can know and points at `git log` for the one it cannot. That is the shape any
self-describing status has to take to survive the
`CLAUDE.md SHIPS WITH THE MERGE` rule.

Session opened with a **seven-day gap** since `9a0a47b` — the 3+/week cadence
was missed. Vercel was verified READY on `9a0a47b` by SHA before any work began.

### 1 — AFFILIATE COVERAGE WAS NOT LOW, IT WAS IMPOSSIBLE

`bookingUrl` rendered at **exactly one place in the entire codebase** — inside
the `dayTrips` block of `FrameworkPage`. So October's *100% affiliate coverage*
goal could not have been reached by any amount of data entry. It needed a
component, and no data pass would ever have revealed that.

| | Reachable surface | Filled |
|---|---|---|
| Before | **22** (day trips only) | 4 |
| After | **227** (every counted place) | 4 |

⚠️ **The 22 day trips were always INSIDE the 227**, not additive — they carry
`name` + `description`, so the live-walk has always counted them. The honest
statement is **reachable 22 → 227, a 10.3× increase; filled 4/227 = 1.8%.**

- New **`BookingCTA`** in `PlaceLayers.jsx`, rendered on BOTH place-card paths —
  the v2 two-layer card AND the legacy category-array card. Leaving the legacy
  path out would have capped reachable coverage at the four v2 frameworks.
- **`src/utils/affiliate.js` had ZERO importers.** Both live Viator links were
  pre-tagged string literals pasted into data files, so `viatorLink()` guarded
  nothing and an untagged paste looked identical in review. New
  **`resolveBooking()` is now the only path a booking link takes to a page:**
  it tags Viator at render (idempotent — a stale or missing `pid` cannot ship),
  **derives the platform NAME from the host** so the data cannot lie about it,
  and **returns null for any unapproved host**, which renders nothing.
- **`isBookingEndorsed()` centralises the gradient.** `ladsRating` remains the
  only accepted evidence, for places as well as day trips. ⛔ `validated: true`
  is deliberately NOT enough — it can mean a founder curated a saved list
  without standing behind a bookable product. **No framework spot carries a
  rating today, so every place-level link renders NEUTRAL.** That is the correct
  starting state, not a gap to paper over.
- Outbound booking links now carry `rel="sponsored"`.

✅ **VERIFIED BY CLICKING, NOT BY SCREENSHOT.** At 1440 and 390: Kilkenny
(`bookingEndorsed: false`) renders neutral outline; Cliffs of Moher renders
solid gold + WE DID THIS, tagged; Rome's Pompeii renders gold reading **"Book on
GetYourGuide"** with the platform derived from the host. Tap target 52×270 at
390. No horizontal overflow (375/390). Only console errors are the known Vercel
analytics 404s.

### 2 — THE DEAD TREE HELD 47 FARES AND A RETIRED DESTINATION

`PlanPage → SystemSection → TravelWindows` was built, bundled, deployed and
reachable by NOBODY: `/plan` has 301'd to `/` since the May 31 rebrand and
`PlanPage` has no `<Route>`. Only an orphan `lazy()` import in `main.jsx` kept
the whole tree in the bundle.

🚩 **What was inside it, found while deleting it — the audit said 20 fares:**
- **47 hand-typed dollar figures**, none sourced: `$580 round-trip`, `$880 in
  July`, `$680 versus $950`, plus `34% drop`, `40% shorter lines`, `25 minutes
  versus 90+`.
- **THAILAND, named twice.** Retired **Aug 13** — six weeks. The Sept 17 truth
  pass deleted Thailand and ten authored fares from `/when`; **the identical two
  faults sat in this tree the entire time** and were missed because nothing
  renders it.

➡️ **That is the `ALL_CITIES` shape exactly: dead code holding false numbers is
a loaded gun, and it cannot be caught by reading the site — because it is not on
the site, until someone wires it up.** `dist/assets` 3.1 MB → 3.0 MB.

⚠️ **Two provenance comments in `peru.js` cited `SystemSection.jsx:436`** as the
fourth witness for the May 7 = Rainbow Mountain ruling. Updated to say the file
lives at **`869b3e1`** rather than point at nothing. **The finding does not
weaken** — it was settled from four directions and three are still in the tree.

### 3 — THE COUNT RULING: 227, NOT 229

Brady granted the `note`→`notes` promotion. **Implemented against the data
rather than the forecast, and it lands on 227.** Both differences are deliberate
and both matter.

⛔ **`note` IN `peru.js` DOES NOT HOLD BRADY'S WORDS.** It holds **engineering
provenance** — EXIF anchor coordinates, Tivoli-rule reasoning, and renderer
instructions like *"Do NOT render this as the trek's location"*. Renaming that
key would have published **our own paperwork onto place cards**, which is the
exact thing Brady ruled against on `/peru`, and would have passed the 300+ gate
on entries that describe nothing to a reader. **The gate is "published AND
described"; padding it with silent entries fails it rather than passing it.**

✅ **`ladsTake` is the key that actually holds a description.** The live-walk now
accepts `description || notes || ladsTake`, because **a place carrying a
founder's verbatim words is a described place** — described by a person rather
than a research pass, which is the stronger of the two and the entire product.

⛔ **OFFICE RECORDS ARE NOT PLACES.** Two of the nine founder-voice places are
tour-operator records (`Salkantay Trek`, `Red Valley Cusco`) sitting on a
downtown Cusco sales block ~100 km from what they name, already flagged
`recordIsOffice` and already refused by `PeruMap`. **Excluded. The 229 forecast
counted both as places.** `PeruPage`'s existing duplicate-quote guard already
gives the one shared ATV sentence to Vinicunca over the office record, so no
founder sentence is counted twice.

🚩 **A BUG THE VERIFICATION CAUGHT AND THE BUILD DID NOT.** Accepting `ladsTake`
added **+1 to all ELEVEN frameworks** — every framework ROOT carries a `name`
and a framework-level `ladsTake`, the quote `FrameworkPage` renders about the
destination as a whole. A container is not one of its own places. Guarded via
`isContainer()`. **All ten pre-existing frameworks then re-derived to their exact
prior counts** (38/37/27/23/22/22/17/15/11/8 = 220); Peru adds 7.

**227 · 13 cities · 11 countries · 4 continents.** Nothing was hand-typed:
`index.html`'s meta description rebuilt itself to *"227 validated places"* and
the homepage reads 227 in three places with zero stale 220s.

### 4 — THE STALENESS RULE IS NOW STRUCTURAL

Instance five, closed. See **`CLAUDE.md SHIPS WITH THE MERGE`** under CADENCE.
Rule 3 ("write the docs commit LAST") was necessary and insufficient — last in
the session still leaves a window, and that window is where all five failures
lived. The docs edit now ships in the **same push** as the merge it describes.

### ⏭️ QUEUED, DELIBERATELY NOT STARTED

**THE CLOUDIMAGE BUNDLE BLOCK.** `dist` is **41 MB against an 8 MB target**;
`dist/assets` is only 3.0 MB, so **~38 MB is images**. `CloudImage.jsx` already
exists and is the answer. Brady scheduled it as **its own session, this week.**

---

## 🟢 SEPTEMBER 17, 2026 — THE AUDIT, THE CALL TO ACTION, AND THE VERDICT ROOM

Branch `feature/truth-pass-round-2`, 2 commits. ✅ **Merged to `main` as `9a0a47b`** (verified in `git log` Sept 29).
`259f0c6` the truth pass · `45c58f6` `/join` + early access.

### 1 — TRUTH PASS ROUND 2 IS DONE. All three items closed.

- **`/when` carried TEN hand-typed point fares** (`$480 avg RT` and nine more)
  and still listed **Thailand**, retired Aug 13, five weeks after its route,
  rewrite and sitemap entry were all deleted. A retired destination with an
  invented price on it, on a live page.
- **The fix was deletion, not retyping.** `fareIntelligence.js` already states
  our position in code: every `bands` field is deliberately `null` and
  `FARE_BANDS_BLOCKED` records why. **The page was publishing ten numbers our own
  data layer formally refuses to state.** In their place `/when` now ends on
  `BOOKING_LEAD_TIME`, which is sourced, dated, and reports the disagreement
  between sources rather than picking the tidier answer.
- 🔑 **It renders behind `isFareStale()`** — the first real call site that
  predicate has ever had. If nobody re-checks the sources within a quarter the
  block removes itself. That is the Iceland eclipse lesson wired in rather than
  written down.
- `SystemSection`: removed "flights from ORD under $500" plus two "under $2K"
  claims. **"35+ pubs" STAYS** — a founder's word about a trip, authored on
  purpose. `NorthAmericaSection.jsx` was already gone.
- **Found doing it:** `/when` was the surface the Sept 16 "places" rename missed.

### 2 — `/join` — THE SITE HAS A CALL TO ACTION FOR THE FIRST TIME

Until today the only route to us from our own website was a Formspree form
inside `/lads`, **which is not in the nav.** New: `EarlyAccess.jsx` + `.css`,
`JoinPage.jsx` at `/join` (routed, rewritten, sitemap 0.9, own canonical),
embedded compact on the homepage and `/local`, and a gold nav CTA.

**Email first, everything after it optional, and the email posts on its own
submission the moment it is given** — abandoning the optional questions still
leaves us the only field that matters. Two tracks self-select: a trip before the
end of the year opens a fuller intake, everyone else joins the founding list.

⛔ **THE "FREE" RULING — see also the RULES section.** Brady asked for "free trip
advising for the rest of 2026". That string is banned and has been purged three
times. Offered the choice, **he kept the rule**: the advising ships with no cost
claim on the page, and the price is said in the reply. **Do not delete the
advising copy as a violation, and do not add the word.**

🚩 **A REAL BUG, FOUND BY USING IT RATHER THAN LOOKING AT IT.** The destination
multi-select read its array from the render closure, so two quick taps dropped
one — Ireland and Peru went in, only Peru came out. Fixed with functional
updates. **A screenshot would never have caught this.** Same lesson as the
`/local` pins and the Peru map panels, now three times over.

### 3 — THE COMPANY AUDIT, and the five drifts it found

Full document: **https://claude.ai/code/artifact/b8eb3222-89b9-4278-bb52-ace6d6965b22**

| The record said | The code said |
|---|---|
| `/peru` noindex, unmerged | Public, indexed, merged, in `canonical.js` |
| 10 frameworks · 10 countries · 3 continents | **11 · 11 · 4** |
| "Use `viatorLink()`" | **`affiliate.js` has ZERO importers** |
| Personal layer "mostly empty" | **Entirely empty — 0 of 220** |
| 2 dead data keys | **7** (+ `itinerary`, `confidence`, `region`, `route`, `templeBarWarning`) |

🚩 **THE THREE THAT COST MONEY OR TRUST:**
1. **`src/utils/affiliate.js` is imported by nothing.** Both live Viator links
   are pre-tagged string literals pasted into data files. The guard protects
   nothing and an untagged paste looks identical in review.
2. **Affiliate coverage on places is structurally 0%.** `bookingUrl` renders at
   exactly one place in the codebase, inside `dayTrips`. October's "100%
   coverage" goal needs a **component change**, not a data pass.
3. **`PlanPage` → `SystemSection` → `TravelWindows` is built, bundled, deployed
   and UNREACHABLE** (`/plan` 301s to `/`, `PlanPage` has no `<Route>`). ~65 KB
   of dead JS+CSS holding a hand-typed table of **20 unsourced fares**. Same
   shape as the `ALL_CITIES` loaded gun. **Recommendation: delete the tree.**

**The headline finding is about the cap.** The December capacity review has no
data source, and it is the only gap here that cannot be closed in a week because
the data has to accumulate.

### 4 — THE VERDICT ROOM — the founder tool, and the capacity instrument

**https://claude.ai/artifact/WR4RysanRRLGVCd7mssQMk** · share to Dawson as
"Can interact". All 220 places, **six rating systems, five levels each**, in each
genre's own language — a pub asks what the room is for and whether you can talk
in it; an attraction asks whether it is worth the ticket and the queue. Brady's
call, and it is the right one: *"you cant rate an attraction and pub on the same
scale."* No number is ever shown; the five levels map to the endorsement
gradient behind the scenes, so `ladsRating` keeps working.

- **"Neither of us has been" is a first-class button.** A place nobody visited
  can never carry a verdict.
- **48 places arrive with no usable category** and are asked what they are before
  any scale appears. Triage is a step, not a guess.
- ⛔ **The anecdote, the trap and who-it-is-for are founder-only**, as always.

🔑 **BRADY'S CORRECTION, and it changed the design.** The cap does not depend on
research throughput. It depends on **how long it takes to orchestrate a framework
once a client's preferences and trip details are in hand** — which varies by
trip and customer and cannot be read out of git. So the tool times the work as
it happens: every card times itself, and a **Client runs** tab times a real run
end to end. **December's cap comes out of those rows.** It refuses to average
fewer than three.

### 5 — RESEARCH BANKED — two unpublished lists, Stage 1 complete

Agents ran the `enrich` pipeline. **Zero founder-voice lines written**, every
claim sourced, thin rows shipped empty and say whether we looked or could not.

- `internal/brady/vancouver-enrichment.md` — 20 spots (House of Funk
  **suppressed, permanently closed**), 31 of 65 web calls.
- `internal/brady/costa-rica-jaco-enrichment.md` — 24 spots, 38 of 70 calls.

🚩 **TWO TRAPS CAUGHT BEFORE THEY REACHED A PAGE:**
1. **Grouse Mountain and Mount Seymour coordinates are SUMMIT points**, not the
   places you go. Mount Seymour's is repeating decimals in both axes. Pinned at
   face value they send a reader up a mountainside. **This is the Peru
   `recordIsOffice` trap in Canadian form** — recommend `coordinateIsSummit`.
2. **The Honda Celebration of Light is CANCELLED** — funding collapsed, replaced
   by one night on July 31 2026. Every older guide still names it as Vancouver's
   August anchor. An events window written from guide consensus would have
   published a festival that no longer exists. **An Iceland-eclipse-shaped trap,
   caught pre-publication.**
3. **Oz Poolside Bar and Oz Hotel are ONE property**, not two venues — the
   routing table's declustering note was wrong. Two pins would state a falsehood;
   filter the second record out the way the Cusco office records are filtered.

⚠️ **Accents:** the Jacó file carries a correction table and an explicit
unresolved list. **No data file may be built from the ASCII staging text.**

---

## 🟣 THE PERU STANDARD-SETTER — built September 8, 2026. Branch: `feature/peru-standard-setter`

✅ **MERGED AND LIVE** as `2446f94` (Sept 8), indexed, in the sitemap, and in
`canonical.js` since Sept 16. ⛔ **The branch/commit/"noindex" detail below is the
build record from Sept 8 — history, not pending work.** What is genuinely still
open on Peru is listed under `STILL OPEN ON PERU` at the foot of this section.

### THE COMMITS

    18ad784  Lane 2 — the interactive country map on real data
    dfad8af  correct an unverified count in a code comment
    06bba9a  Lane 3 — the /peru page shell and its motion language
    4f96227  merge Lane 3 into the standard-setter
    5827e17  every map target actually works, and the panel actually says something
    bce1440  real photography, and stop showing the reader our own paperwork
    9cf9861  the practical layer — tickets, permits, packing, ways to save
    741b0fb  GETTING IN — the four routes to Machu Picchu, costed and compared
    d483aef  the map was unreadable, the hook was flat, and 16 cards were empty
    b47dd47  drop the locked trip length, and make the map read like a map

### NEW FILES, AND WHAT EACH IS FOR

| File | What it is |
|---|---|
| `src/PeruPage.jsx` / `.css` | The page. Nine sections, motion language, reduced-motion complete |
| `src/PeruMap.jsx` / `.css` | The interactive country map. Props-driven; the other nine frameworks inherit it |
| `src/data/peruGeo.js` | GENERATED. Peru traced from Natural Earth 1:50m, 589 → 200 points |
| `tools/trace-peru.mjs` | The tracer that regenerates it. Same method as `trace-midwest.mjs` |
| `src/data/peruConsensus.js` | **The research layer.** Public consensus for all 25 places, sourced |
| `src/data/peruPrepare.js` | Tickets, permits, packing, ways to save |
| `src/data/peruRoutes.js` | The four ways into Machu Picchu, with cost bands |
| `src/CloudImage.jsx` / `.css` | **Site-wide image delivery.** Not Peru-specific — see below |

Modified: `MapPins.jsx` (+`collapseDense`), `peru.js` (one stale note fixed),
`main.jsx`, `vercel.json`.

### 🔑 WHAT CAME OUT OF THIS THAT THE WHOLE SITE INHERITS

1. **`CloudImage.jsx` — the image delivery layer, ruled by Brady.** Cloudinary,
   `f_auto/q_auto`, six-width srcset, lazy below the fold, blur-up, **alt text
   required** (it throws without one), width/height so CLS stays at zero.
   ⛔ Do not hardcode a `res.cloudinary.com` URL anywhere else.
   ➡️ This is the answer to `dist` sitting at 40 MB against an 8 MB target with
   images as the entire overage. Every framework that gains imagery from here
   makes that better instead of worse.
2. **`collapseDense()` promoted into `MapPins.jsx`.** ⚠️ `GoodNews.jsx` still
   holds its own local copy for the Midwest map. Migrate it in a follow-up
   rather than editing both. It was left alone on purpose: `/local` is in
   production and mid-session was not the time.
3. **The AOI crop pattern.** A tall country in a wide box is a general problem,
   and the fix generalises: crop the viewBox to the ground the trip covers,
   padded to the box's aspect. See the map defect below.

### 🚩 FIVE DEFECTS FOUND BY REVIEW, NOT BY BUILDING

Every one of these rendered fine and was wrong. Worth reading before the next
framework repeats them.

1. **The map was portrait in a landscape box.** Traced canvas 698×1000, the box
   is 16:10. `meet`-fitting shrank all of Peru to ~468px inside a 1072px frame
   and reduced every pin to a speck. Brady: *"a random GIS AI map that has no
   pins or interactive ability."* Fixed by cropping the viewBox to the trip
   (386×241, a **1.81× zoom**). The projection is unchanged and **no pin moved**.
2. **Every pin opened an empty panel.** `MapPins` calls `onToggle(pin.id)` with
   ONE argument; the handler took `(place, id)` and ran `placeToPanel` over an
   id string. The panel still appeared, so a screenshot looked fine.
   ➡️ **Clicking all 21 targets is what found it.** A rendering check is not a
   verification — the same lesson as the Sept 2 `/local` audit, learned again.
3. **A class collision between two lanes.** Lane 3's trek rail used
   `li.peru-day`; the map used `g.peru-day`. `PeruMap.css` was bleeding onto the
   page's list items. The map's classes are now `peru-mapday*`.
4. **`PERU_SAVED_SOURCE.note` was a false claim** — still reading "split not yet
   supplied, all entries research tier" while all 25 are `validated: true`.
   Lane 3 caught it and refused to render it. Same shape as the Iceland eclipse
   window: true when written, false since Aug 28, survived only because nothing
   rendered it.
5. **A count typed from memory into a code comment** (18 Cusco places; the
   measurement is 12 inside a 0.63 × 0.39 pixel box). Corrected. The habit this
   week was spent removing from pages applies to comments too.

### ⛔ THE PRESENTATION RULES BRADY SET, AND THEY GOVERN EVERY FRAMEWORK

He reviewed hard and the same error appeared three times in three places: **our
pipeline state, and our itinerary, presented as the product.**

- ⛔ **Never publish our own completeness accounting.** Gone: the hero stat
  "In his words: 8", "N of the 25 carry no note from us", "25 saved places, 8 of
  them spoken for", and "No note from the Lads on this one" on every silent card.
  **Absence is never announced.** The anecdotes are being filled in through the
  Notion queue and get integrated later; a reader has no use for the progress bar.
- ⛔ **No "IN HIS WORDS" chips.** Brady: *"this is a professional site not a
  quote board."* The site's voice IS the Lads' voice, so a founder line simply
  reads as the description. No captioned pull-quotes, and **never** print
  `BRADY_TAKE_SOURCE.medium`, which renders as "Brady, direct to Claude Code in
  session".
- ⛔ **Never advertise a trip length as a metric.** Brady: *"you can make this
  trip as long or as short as you want."* The hero reads **Ways in / Places /
  Regions / Travelled** with no duration anywhere. Our itinerary is one way to
  run it, not the runtime.
- ⛔ **No internal flags on the page.** The "LABEL DISPUTED" chip is gone, and
  day 6 renders as **Vinicunca — Rainbow Mountain**, because that question was
  CLOSED from four independent directions. The data keeps the flag; the page
  states the finding.
- ⛔ **Miami is removed entirely.** A departure-day GPS fix in Florida. It stays
  in `peru.js` as provenance and is filtered out by the data's own `inPeruArc`.
- ⛔ **No raw coordinates on a place card.** That is how we know the pin is
  right, not something a traveller reads.

### WHAT THE PAGE NOW CONTAINS

- **Hero** — the Machu Picchu photograph, and a hook that leads with the actual
  choice: reach it on a train in an afternoon, or walk in over a 4,600 m pass.
- **The Route** — the interactive map. 23 of 25 places on canvas, 9 day anchors,
  the two office records **provably excluded** (0 leaked, asserted in code).
  Cusco's 12 collapse to one honest count marker; **clicking it re-projects them
  into a street-scale frame where each gets its own pin on its own true
  coordinate** — 268 × 169 units of spread instead of 0.63 px.
- **When To Go** — the four driver-typed windows, sourcing visible.
- **Getting There** — fare intelligence with sources and `checkedOn`.
- **GETTING IN** ⭐ — the four routes compared on one **logarithmic** cost axis.
  Salkantay clusters $500–750, Inca Trail $800–900, train $70–250,
  Hidroeléctrica $15–40. Log scale on purpose: linear across 15–3,500 renders
  the budget routes as slivers and flatters the luxury end.
- **Before You Go** — tickets from the **government portal** (`tuboleto.cultura.pe`,
  `machupicchu.gob.pe`, or the Cusco offices), circuits fixed at purchase,
  **Huayna Picchu as its own permit with the push to take it**, packing, and six
  sourced ways to save.
- **Lima** — Maido holds The World's Best Restaurant 2025, Central held it in
  2023, and the 50 Best ranking is staged in Lima in November 2026.
- **The Trek** — how we ran it and where you would flex.
- **The Places** — all 25 with the research layer. **25/25 carry research, 20
  carry a trap, zero are empty.**

### ⛔ THE TWO-LAYER RULE, WHICH IS THE PRODUCT

`ladsTake` is Brady verbatim or empty. `peruConsensus.js` is what the public
says, labelled, indented, quieter, and sourced on every entry. **They render
differently on purpose and must never be mistaken for each other.** Nothing in
the research layer was written to fill a silence. An empty `criticized` renders
NOTHING rather than "no complaints found", which would be an endorsement we did
not make, and genuinely thin entries say **"limited coverage"** out loud.

### 💰 THE MONEY RULE, EXTENDED

Third-party costs may ship as **RANGES WITH SOURCES AND A CHECK DATE**, never as
point prices — the discipline already in `fareIntelligence.js`: *"$780 is a
promise. $650–$900 is a pattern."* These are researched market ranges published
by others, and the page says so. **Our own pricing still appears nowhere.**
⛔ **No operator is named, ranked or endorsed.** The tiers describe what changes
as you pay more, which is a market fact. Who to hand money to is a
recommendation we have not earned, and we take affiliate revenue in this
category. Brady asked for "different operators" and got tiers instead — **if he
wants named operators that is a line to cross deliberately, not by default.**

### PHOTOGRAPHY

12 frames from May 2026, converted from HEIC and uploaded to Cloudinary under
`peru/`. Nine are placed: the hero, four section figures, three full-bleed bands
carrying section transitions, and the approach shot opening Before You Go.
⚠️ Three of the twelve show people other than the founders and are **deliberately
unused** — Brady's ruling on including them never landed.

### 🚧 THE THREE GATES BEFORE `/peru` CAN BE INDEXED

1. **Lift `noindex` and add `/peru` to the sitemap** in `vite.config.js`.
2. **"What We'd Do Differently" is empty by design** and needs Brady's words.
3. **No Lads voice in any section intro.** They are neutral and factual per the
   standing rule. The markup takes his lines; they are his to write.

### ➡️ STILL OPEN ON PERU

- **Trip-versions framing.** Spain carries 3 versions by group size and budget;
  Peru does not. This is the last structural gap against Spain-level depth.
- **The photo-people ruling**, above.
- ✅ **RESOLVED Sept 24, 2026 — canonical totals DID move, to 227.** This entry
  used to read "Peru is still not a counted framework… **220 stands**". The
  live-walk now accepts a founder's verbatim `ladsTake` as a description, so
  **seven** Peru places count. The two tour-operator office records do not. See
  the Sept 24 record for why the answer is 227 and not the forecast 229.

---

## 🟢 SEPTEMBER 8, 2026 — THE TRUTH PASS. Every displayed number now derives.

**SHIPPED TO PRODUCTION.** `main` is at `869b3e1`, `main == origin/main`, and the
deployed bundle was verified to carry the new build (the `PAID LAUNCH` marker is
present in the live App chunk at ladstravel.com). `f9af4b7` — the travel-windows
platform work — also landed on main this week.

### WHAT THE AUDIT ACTUALLY FOUND — the `/michigan` four were the small half

The session opened intending to fix four false claims on one page. The sweep that
followed found the **same class of failure on six more frameworks and five shared
surfaces**:

| Surface | Claimed | Data held |
|---|---|---|
| `/michigan` hero + overview | 42+ venues · 123 shows · 9 golf · 8 crawls | 18 · 27 · 4 · **no crawls key has ever existed** |
| `spain` (hero + overview + 2 quiz rows) | **100+ spots**, ×4 places | **38** |
| `australia` (hero + overview) | 123 Sydney spots; "57 + 18" | **22** |
| `rome` (hero + overview) | 25 rated spots | **27** |
| `prague` hero | 15 database spots | **17** (stale since the Vienna split) |
| `dublin` overview | "30 in Dublin, 15 in Galway" | **22 / 12** |
| `SystemSection` lede | **180+ spots across 29 cities and 13 countries** | 220 · 13 · 10 |
| `/lads` + homepage, ×3 | **650+ spots** | 220 |
| `ExplorePage` | 9 per-city counts | **7 of 9 stale** |
| `WhenPage` | 6 per-city counts | all stale |

🔑 **NOT ONE OF THESE WAS A LIE WHEN IT WAS TYPED.** Every one was true on the day
someone wrote it and went stale silently when the data moved underneath it. That
is the whole finding. **A proofreading pass does not fix this — it only resets the
clock.** So the fix was not to retype twenty numbers correctly.

### ⛔ THE STANDING RULE THAT CAME OUT OF IT

**A number that describes our own data is NEVER typed into a string.** It is
derived — at build time or at render — so it cannot drift. If you are typing a
count into copy, you are reintroducing the bug.

### HOW IT WORKS NOW — three files

- **`src/utils/derive.js`** — the live-walk plus resolvers. A `heroStat` carrying
  a `derive` token (`spots`, `category:golf`, `except:golf`, `dayTrips`,
  `windows`, `countries`) or a **function** is counted from that framework's own
  data on every render. Michigan's live-event count is a function on purpose:
  date-dependent numbers must live where they are recomputed, not where they are
  frozen at import.
- **`src/data/canonical.js`** — the ONE declared geography table. Cities,
  countries and continents are **counted** from it (13 · 10 · 3), never typed.
  ⚠️ This is the human-maintained edge of the system and deliberately the only
  one: nothing inside `dublin.js` says "Ireland". A new framework is added HERE
  and nowhere else.
- **`vite.config.js`** — `ladsCanonicalStats()` imports the real data files at
  build, walks them, and serves the totals as `virtual:lads-stats`. It also fills
  the **three `index.html` meta descriptions** (the text search results actually
  render) from the same walk. The homepage renders 220 **without shipping the
  ~150 KB of prose those 220 spots live in**.

### WHAT IS DELIBERATELY *NOT* DERIVED — and why the distinction is the product

Founder facts stay authored: dublin's **"35+ pubs visited"**, "6 Weeks Lived
There", "2 Study Abroads", Oktoberfest's opening date. Those rest on a founder's
word about a trip, and the data file has no way to know them.

➡️ **Ruled by Brady, Sept 8:** deriving "35+ pubs" would replace a person's claim
with a database artefact. It is the same rule that keeps the 16 silent Peru places
silent — **derive what we can count, attribute what only a founder can say.** The
code carries that comment so nobody "fixes" it into a row count later.

### THE LAUNCH DATE — ruled and centralised

Seven "Fall 2026" strings → **January 1, 2027**, all reading `LAUNCH_LABEL` from
`src/utils/launch.js`. See the closed Gate 6 entry above for the commitment this
carries.

### REMOVED ON BRADY'S INSTRUCTION

- The **"20 Days / broke his hand surfing in Costa Rica"** build callout, and the
  two timeline rows naming the injury and the Costa Rica trip.
- The **founder credential bios** on `/lads` and the homepage team cards. Names,
  roles and photos stay. ⚠️ He said **"for now"** — this is a removal, not a
  ruling against ever having bios.
- `SystemSection`'s **`ALL_CITIES`** table — dead code that claimed Sydney 123
  against a real 22. Dead code holding false numbers is a loaded gun.

### 🔧 TWO THINGS THAT COST TIME, BOTH ALREADY IN THIS FILE

1. **The heredoc ate the backslashes — again, twice.** A quoted `<<PYEOF` heredoc
   turned an escaped NUL literal into a real NUL byte and an escaped newline into
   a real newline, producing a `vite.config.js` with a NUL inside a string, a
   broken `.join()` and a mangled regex. Later, a large markdown heredoc failed to
   parse at all. **The note about this was already in CLAUDE.md and it still
   happened twice in one session.** ➡️ **Use the Write tool for any content with
   backslashes or heavy punctuation. Write the payload to a file, then splice it
   with a short script.** Do not retry the heredoc.
2. **A composer targeted the wrong key and nearly shipped a raw token.** The
   first version filled `overview.quickRead` by name while the claim actually
   lived in `overview.framework`, which would have rendered a literal token like
   `{{SPOTS}}` on a public page. Rewritten to walk every overview string, plus an
   assertion that no framework contains an unfilled token after load. **A
   find-and-replace that targets one named field is a guess about where the text
   is.**

### ✅ VERIFIED RENDERED, NOT JUST BUILT

`npm run build` clean, then every claim checked in a real browser at **1440 and
390** on `/`, `/michigan`, `/spain`, `/lads`: hero stats resolve, composed prose
reads right, meta tags carry derived values, zero unfilled tokens, no horizontal
overflow at 390 (scrollWidth 375). The only console errors are Vercel analytics
404s, which exist only on local preview.

---

## 🚩 THE SEPTEMBER 8 QUEUE — work this in order

### 1 — TRUTH PASS ROUND 2 — ✅ **DONE September 17, 2026.** All three closed.

> See the Sept 17 record above for what actually shipped. The fares were
> **deleted, not rewired**, because `fareIntelligence.js` cannot source a dollar
> band — which is the honest reading of "derive or delete". Kept here for the
> original wording only. **Do not work from this list.**

Brady's addendum, Sept 8. **Peru proceeds on a fully honest site, not a mostly
honest one.**

1. **`WhenPage`: remove Thailand** — retired Aug 13, still listed — and **audit
   the whole page for other retired content**.
2. **Wire the prices to `fareIntelligence.js`.** `WhenPage`'s per-city fares
   (`$480 avg RT` and five more) and `SystemSection`'s "flights from ORD under
   $500" are authored prices. ➡️ **Derive or delete. No authored prices** — the
   same rule that governs the Scenic Shore line and the December pricing lock.
3. **Delete `src/NorthAmericaSection.jsx`.** Dead code (imported by nothing),
   hardcoded counts, a remount landmine. Git history preserves it.

### 2 — PERU: ✅ MERGED (`2446f94`), LIVE AND INDEXED

What remains is founder-owned, not building:
1. **Brady's words** for "What We'd Do Differently" and the section intros.
2. **The photo-people ruling** — three frames are held back without it.

### 3 — /outdoors: THE DUSK FIELD GUIDE ⭐ **THIS IS TOMORROW'S BUILD**

✅ **THE GATE IS CLEARED.** Brady's sequencing was that this starts once the Peru
standard-setter's structure is approved. Peru is built and reviewed, so this is
next, and Salkantay now has real Peru photography and data to inherit.

📍 **START STATE, verified Sept 8:** no Dusk Field Guide code exists yet. The
dusk palette appears nowhere in `src/` except as a reserved-and-off-limits note
in `PeruPage.css`. `src/OutdoorsPage.jsx` is the CURRENT 213-line page — the
Ladder concept, the validated Salkantay block, and the coming-soon trio. That
page is what Phase D has to redirect or absorb, so read it before Phase A.

🎁 **WHAT PERU HANDS IT.** Do not rebuild these:
- `CloudImage.jsx` — image delivery, already site-wide.
- `collapseDense()` in `MapPins.jsx`, and the **AOI-crop pattern** for fitting a
  tall region into a wide box.
- `tools/trace-peru.mjs` — the tracer to copy for park geometry.
- The **two-layer rule** (founder voice vs sourced research) and the
  **ranges-never-point-prices** money rule, both now proven on a real page.
- Twelve Peru photographs on Cloudinary under `peru/`, three of them unused.
- ⛔ **And the presentation rules Brady set on Peru apply here from line one:**
  no completeness accounting, no voice chips, no advertised trip length, no
  internal flags on the page. Do not relearn those in Phase B.

**One route, two worlds:** PARKS (US / Canada / El Yunque) + EXPEDITIONS
(international treks).

**DESIGN SYSTEM — locked by Brady.** Dark dusk base: pine-black `#0F1714`, panels
`#16211C`, lake-navy `#1B2A38`, glacier `#7FB4C9`, moss `#6E8B5E`, pine `#2E4A3B`,
bark `#7A5C44`, stone-cream `#E5DCC9` text, campfire ochre `#D9973B` accents.
Topo contour-line textures (low-opacity SVG) + fine grain. Body stays Inter;
propose one condensed poster display face + Fraunces bridging.
⛔ **This palette is EXCLUSIVE to `/outdoors`** — the never-reuse-a-palette rule
applies in both directions.

**PARK CARDS — original WPA-genre poster compositions** as layered SVG (sky band,
2–3 ridge silhouettes, water band where true, sun/moon, poster type, est. line),
**generated per park from real park geography** — a lake park gets water, a canyon
park gets strata.
⛔ **LEGAL RULE:** 1930s WPA originals are public-domain *inspiration*. Modern
poster recreations (Anderson Design Group and similar) are **copyrighted —
reference NOTHING from them.**

**SIGNATURE MOTION:** the trail draws itself — SVG elevation profiles tracing on
scroll, waypoints/camps dropping in with elevation labels. **GSAP/ScrollTrigger
only, no WebGL**, `prefers-reduced-motion` static, and it must be smooth at 390 on
a mid-range phone or it is wrong.

**DATA + HONESTY:** `parkData` schema — windows driver-typed · trails with
miles/difficulty/why · airports with fare-band refs · access · camping · lodging ·
permits · theTrap · sources · checkedOn · validated flags. **Two visible tiers:**
VALIDATED (Bruce Peninsula NP gold; Salkantay corridor; **audit Olympic + Costa
Rica visit status and report**) vs PIPELINE-RESEARCHED (cited consensus, framed
proudly as researched-not-yet-walked). NPS / Parks Canada official sources first.
**No invented stats, ever.**

**PHASES:**
- **A — DESIGN PROPOSAL.** Palette applied, type specimens, **three** poster-card
  samples (recommend Pictured Rocks · Banff · El Yunque as a range test), the
  `/outdoors` hub layout, one park field-guide page structure, one expedition page
  structure with the trail-draw sketch. Screenshots at 1440 + 390. **Brady
  approves before any build.**
- **B — PILOT.** Bruce Peninsula NP field-guide page (our validated gold — the
  honest flagship) + the Salkantay expedition page (full trail-draw, Peru photos,
  founding story). Brady reviews on localhost.
- **C — LAUNCH SET**, batched across sessions: propose the 12-park list for
  sign-off (balance icons / Midwest-reachable / Canada / Caribbean), then build in
  checkpoint phases. Researched trek cards for the 6 expeditions.
- **D —** nav integration, redirect handling from current `/outdoors` content,
  full verify, `/ship` on Brady's go.

➡️ **This closes the Bruce framework gap** (queue item 7 from Sept 2): 17 gold
pins that have never had a framework.

### 4 — BACKGROUND, as capacity allows

- **Golf coordinates by provenance** for all 20 courses — signed-in browser job.
  ⛔ Geocoding 20 course names is the exact Tivoli failure. Follow IDs, not strings.
- **Bucks / Fiserv + Van Andel / Pine Knob calendars** — signed-in browser.
- **Populate the Spot Review Queue** from the staged Michigan lists (Stage 1).

---

## 🔭 THE OCTOBER VISION — GLOBAL EXPANSION MONTH (set September 8, 2026)

**September proves the standard. October scales it.**

**NEW COUNTRIES — Dawson's study-abroad pipeline.** Dawson is gathering spots from
his Kalamazoo College study-abroad connections, which is the first framework
source that is neither a Lads trip nor a research pass: it is **firsthand
knowledge from people we actually know**. ⚠️ That is a THIRD provenance tier and
it needs its own honesty treatment before it renders — a friend's firsthand
account is not a Lads validation and must never be styled as gold. **Decide the
tier language before the first spot ships.**

**THE THREE EMPHASES:**

1. **EVERY FRAMEWORK TOP-TIER.** Not more frameworks at the current bar — the
   existing ten brought UP to whatever Peru establishes. A framework that has not
   been raised to the Peru standard is not done.
2. **PERIODIC-IMPROVEMENT SYSTEMS.** The site must maintain its own freshness
   rather than relying on someone noticing:
   - **Quarterly** — travel windows + fare intelligence refresh.
   - **Monthly** — the Live Pulse refresh (events expire themselves already;
     new seasons do not add themselves).
   - **Rolling** — enrichment batches through the Notion review queue.
   🔑 **This is the Sept 8 lesson applied to content instead of numbers.** Derived
   counts cannot go stale; researched *content* still can. `datedUntil` and
   `checkedOn` exist for exactly this — build the cadence that reads them.
3. **100% AFFILIATE LINK COVERAGE.** Every spot that can carry a Viator link
   carries one. ⛔ Under the standing endorsement gradient: a link on a spot with
   no `ladsRating` gets neutral framing, and service-category programs stay off
   framework spots entirely.

**Milestone framing:** October also still owns Peru LIVE, the first digital
product sold (pilot), the ride documented and the film released.

---

## SCENIC SHORE MERCH (June 30, 2026 — separate venture, Shopify)

Charity merch for the **Scenic Shore bike ride, July 25–26, 2026
(Mequon, WI)** — Brady + Dawson ride; proceeds support **Velo Palmetto BCU
(Blood Cancer United)**. NOT part of ladstravel.com — it is a Shopify line
in **The Lads Travel Company** store (myshopify domain `ui5imc-dy`,
primary domain `ladstravel.myshopify.com`). The Lads' charity-off-the-site
rule governs the website, not this separate storefront.

**THE RIDE HAPPENED — July 25–26, 2026.** Table run, crewnecks sold in
person. The 5-product seal line below was **never published** and is
still DRAFT at $0.00. What actually sold is the separate ACTIVE Printify
catalog in the same store. The old runway (mockups → prices → cause copy
→ publish) is moot for the event; open question is whether the seal line
gets retired, repriced for evergreen sale, or left dark.

The `scenic-shore` collection was **deleted Aug 17** (its 5 products
survive as drafts). The live collection is **"The Lads Travel Company
Scenic Shore 2026"** (`521287336218`).

Built June 30 (all DRAFT, $0.00 placeholder prices, NO proceeds/cause
copy — those need Brady's explicit sign-off):
- **Brand:** premium "travel club" aesthetic (ref **Dandy Worldwide**).
  Logo = the **Seal** (gold double-ring crest, arched SCENIC SHORE,
  sun-on-horizon, EST 2026). Co-brand "✦ by The Lads" (real globe mark,
  kept subtle). Brand sheet / lookbook / storefront comps + **print-ready
  files** in `C:\Users\brady\OneDrive\Desktop\scenic-shore-mockups\`.
- **5 DRAFT products** in the collection: Tee (6 colors × S–XXL = 30
  variants; Product 10296105894170), Cap (Sand/Navy), Bottle (Steel/Navy),
  Mug (White/Navy), Tote (Natural). SKUs `SS-…`.
- Full status + Shopify gotchas in memory **`project-scenic-shore`**.

HARD RULES (real charity commerce): never publish, set prices, or state any
proceeds/cause claim without Brady's explicit per-step sign-off. Product
renders so far are **vector mockups (the ceiling)** — real photographic
images come from **Printify's mockup generator** (Printify is NOT an MCP
connector; it is Brady's manual admin).

Shopify MCP gotcha: connector shows "Connected" but tool calls can return
`token expired`. Fix that worked — be signed into Shopify in the browser as
brady@ladstravel.com FIRST, then `/mcp` authorize, then call immediately.
Images: `stagedUploadsCreate` → POST bytes to GCS → `productCreateMedia`
(create-product `images` URLs fail; staged URLs are private).

---

## 📍 SESSION START STATE — verified October 6, 2026

**Verified from `git log`, `git status`, the Vercel API and a real browser —
not from memory, and not from this file's own previous record.**

| | |
|---|---|
| `main` | **Dec 15: the sales-funnel Phases 2 + 3 merge (`feature/sales-funnel` through `4981698`) rides with this record; read `git log` for the hash and confirm Vercel READY by SHA.** Dec 1: the `feature/local-3d` merge (27 commits: the 3D `/local` with landmarks and fares, `/bucket-list`, `/2027`, the deals refresh, the "free" pass, the `/outdoors` phone fix) rides with this record; read `git log` for the hash and check Vercel READY by SHA at the next `/morning` if the line below does not record it.** Nov 10: the `feature/nov-refresh` merge rides with the Nov 10 record (Parks Map as `/outdoors`, page refreshes). Read `git log` for the hash. Before it, Oct 21: the `feature/ryder-cup-2027` merge (which carries `feature/gorge-ridge-trip`) rides with the Oct 14–21 record. Read `git log` for the hash and check Vercel READY by SHA at the next `/morning`. Oct 12 `/deals` merge before it. |
| Working tree | clean at merge |
| Pending `/ship` | `feature/launch-prep` shipped Jan 2. Open: **`feature/sales-funnel`, Phase 4 only** (`/trips` + `/trips/<slug>`; the branch's first six commits merged Dec 15). Ships when the St Patrick's, Oktoberfest, Vivid Sydney and Galway Races runs are verified and Brady has reviewed the slate. Also still unmerged: `feature/san-juan-costa-rica` (2 commits: the researched-tier FrameworkPage + a validator fix). |
| Vercel | Confirm the production deployment for the merge SHA reached **READY** at the start of the next session if this session did not record it below. |

**✅ SHIPPED SEPT 29 (see `SEPTEMBER 29, 2026 — THE RESEARCH AGENTS`):** the 14
research agents + `/research` + the enforcement hooks · the interactive **How It
Works** homepage section · the homepage agent count derived (**13**, was a typed
"6") · **Cusco graduated to gold → 14 validated cities**, gold pins now sum to 227
· the unsourced "90%" claim replaced by a cited Aug 2026 survey · the dead
`Start Planning → /plan` CTAs and Peru's "Framework coming soon" fixed.

**✅ Also on production from before:** every displayed count derived · the launch
date stated once · `/local` with the Live Pulse · "When to Go" on every framework ·
`/peru` indexed · founder schema v2 + two-layer card · `/join` · the affiliate gate.

🚩 **ADDED Nov 10 (ahead of everything below):** (a) `/deals` checks every 2–3 days Nov 13 – Dec 5, airline terms expected Nov 20 – Dec 1; (b) Parks Map next phases: the fly-in pilot (New River Gorge, Shenandoah, one western park), trail lines, a personal NPS key; (c) build the 2027 calendar page from `calendar-2027` confirmed findings only; (d) Brady: the JetBlue note ruling; read the rugby packet.

🚩 **ADDED Oct 21 (ahead of the Oct 12 list):** (a) the Gorge & Ridge trip Oct 23–27: afterwards read the guide's marks back and feed walked places into the park guides; (b) Ryder Cup: Delta/American round trips open Sun Oct 25; collect the group's feedback on the guide; the public `/ryder-cup-2027` route waits for Brady's approval of the preview; (c) Console pilot: the Nov 2 `/deals` refresh as an Agent SDK job with cost measured.

🚩 **NEXT SESSION'S QUEUE — RESET Oct 12 (supersedes the lists below where they differ).**
Shipped Oct 12: `/deals`. Shipped Oct 6: `/plan-your-trip`, `/christmas-markets`.
0. **Collect the background runs:** eclipse + Rugby World Cup packets; the framework FIXES.md files →
   apply the re-sourced windows and ranged costs (Brady said improvement passes may be committed).
   Commit the agent-memory changes. Fix the SubagentStop hook's newest-RUN.json collision.
1. **Park guides Phase A** + the pre-trip phone checklist **before Oct 23** (spec
   `docs/superpowers/specs/2026-10-12-park-guides-design.md`).
1b. **Event guides for 2027** (Brady: "a lot more opportunities… sporting events, international
   events, concerts and holidays"): eclipse Spain first, then Rugby World Cup; slate in
   `internal/research/market/2026-10-12-best-trips-2027.md`.
1c. **`/deals` upkeep:** add to the nav/bucket list if Brady wants it; weekly checks from Nov 2.
2. **Intake go-live leftovers — DEFERRED, not blocking (Brady, Oct 12).** Booking link (`CAL_URL`)
   stays off: no call-booking step after the quiz. Turnstile only if spam appears in the
   `[intake]` logs (the 20 s floor is the guard today). Confirmation emails: Claude sets up
   MailerSend with Brady step by step when he chooses; until then replies go from Gmail.
3. **Midwest ski guide** on /local (run `internal/research/midwest-skiing/2026-10-06T15-15/`). Founder Qs
   closed Oct 12: Brady has skied most resorts but the guide stays **researched** (no walked claims);
   pass break-evens publish with every option. Defaults taken: Illinois (Chestnut Mtn) in scope;
   AllTrails acceptable as a labelled second source for trail gain.
4. **Dusk Field Guide Phase A** (Pictured Rocks pilot done; 5 founder Qs in the work-plan doc).
5. **Global ski guide** (Brady picks regions). Mid-November: re-check Christmas market dates.
Living plan + Work log: https://claude.ai/code/artifact/M7UeJb5sc32gtu45Tikj1K

🚩 **(older) NEXT SESSION'S QUEUE — set Sept 29. Work in order.**

**1 — FINISH PROVING THE RESEARCH PIPELINE. ⭐ NEXT.** Three pieces, one session:
- **Raise the verifier's budget.** The Vancouver pilot left **46 of 81 findings
  unverifiable** because `lads-verifier` ran out at 20 calls. Size it to the run
  (≈ 8-9 calls per research agent) in the `/research` skill, then re-verify
  Vancouver.
- **Pilot 2: Pictured Rocks, researched mode** (plan Task 9). Nobody has been; it
  is the Dusk Field Guide's first real `parkData`. Command is in the plan.
- **Write `docs/research-pilots.md`** (plan Task 8 step 3): the side-by-side vs
  `internal/brady/vancouver-enrichment.md`, including where the agents lost.
⚠️ **Run pilots from a FRESH session** — agents created mid-session are not
dispatchable in that session (see HARD-WON LESSONS). Or `claude -p "/research …"`.

**1b — `/local` LIVE HUB CITIES (Brady, Sept 29 close).** Make Lads Local more
interactive so visitors *"can always see the best things going on in our hub
cities."* Architectural: brainstorm → spec → plan. The shape so far: a rolling "This
week in [city]" view fed by `lads-timing-events` + `lads-deals-savings` on a scheduled
refresh, every item dated so it expires itself (the Live Pulse already does this for
58 events). ❓ **Open first question: which cities are the hubs** (GR, Detroit, Chicago,
Milwaukee, Traverse City? college towns? the Bruce?).

**Brady's goal for the agents (Sept 29):** ready to roll for new trips, improving the
existing frameworks, expanding Lads Local, and eventually the national parks and
hiking guide.

**2 — THE DUSK FIELD GUIDE, Phase A.** Brady: *the national parks guide will be the
biggest part of this.* It now has an engine. Phase A spec is in `THE SEPTEMBER 8
QUEUE` item 3 and has not moved: design proposal, three poster samples, Brady
approves before any build.

**3 — THE CLOUDIMAGE BUNDLE BLOCK.** `dist` still **41 MB against an 8 MB target**,
~38 MB of it images. `CloudImage.jsx` is the answer. Its own session; do not start
mid-block.

**4 — THE VERDICT ROOM.** Founders rate; worksheet generated:
`internal/brady/verdict-room-worksheet.md` and the phone doc
https://claude.ai/code/artifact/61dd272d-ec23-4940-abbe-cb4c96fd5cf1 . 212 of 227
places carry no `ladsRating`. ⛔ Never rate a place nobody visited.

**5 — Then:** enrichment ingestion (`rome-prague`, `dublin-sanjuan`, `costa-rica-jaco`
— now best redone through `/research`), cloud refresh routines (only after the
pilots pass), Vancouver + Costa Rica frameworks, place-level booking links.

### ⚠️ BLOCKERS — OWED BY BRADY (re-checked Sept 29)

1. ✅ **CLOSED Oct 6 — Peru's "What We'd Do Differently"** is live. (Section intros
   in his voice remain optional.)
2. ✅ **CLOSED Oct 12 — the photo-people ruling.** Use the three frames only where
   strangers' faces are not clear (small, turned away, background); skip any
   close identifiable face.
   ✅ **Also ruled Oct 12 (Brady):** (a) ski pass break-even comparisons PUBLISH,
   every pass and day-ticket option side by side, never one pass alone (the
   travel-card rule); (b) **government-set official fees** (NPS campsite, shuttle)
   may show as exact figures with source + `checkedOn` — everything else stays a
   range; (c) NPS-authorised concessioners/permitted guides are NAMED as
   "authorised by the National Park Service", unranked, unendorsed, no affiliate.
3. **The Costa Rica visited-split**, per spot. Blocks that framework; a saved
   list is a superset of a trip and is never flipped wholesale.
4. ✅ **DROPPED Oct 12 — the Detroit Maps list.** No such list exists; `/local` covers the
   Midwest. The four unpinnable Michigan spots stay list-only.
5. **Licensed music for the Peru film.** Blocks publication of the cut, not its
   assembly. None sourced, and none will be invented.

✅ **All research-agent rulings CLOSED Sept 29:** cards (recommend with every option),
"no admission charge", rewards for Club members, all agents on Opus, derived budgets
allowed with `derivedFrom`, discovered places publish as researched-not-visited.

✅ **Closed Sept 24:** the Peru `note`→`notes` ruling. Granted, and implemented
against the data rather than the forecast — **227, not 229.** See the record.

📌 **This list replaced TWO near-duplicate "Owed by Brady" blocks** that had sat
one after the other, disagreeing slightly about what was owed. Same class as the
staleness rule above: one statement of a fact, or none.

---

## 🚩 THE NEW FRAMEWORK AGENDA — SEPTEMBER BUILD SLATE (approved Aug 29, 2026)

> **/morning MUST surface this queue every session until it is empty.** These are
> **not parked ideas.** Brady approved this sequence on Aug 29. Work the numbers in
> order unless he re-prioritises.

**Every queue entry ships the same four things:**
1. **Pipeline research pass** — researched, then human-sanity-checked. Never published raw.
2. **Travel windows** — the `timingWindows` layer, 3–4 windows typed by `driver`
   (weather / events / pricing / logistics), each stating its reasoning. Schema in
   `HARD-WON LESSONS`.
3. **Peru-template structure** — whatever #1 establishes is what #2–#5 inherit.
4. **Honest validation tiers** — gold = validated, copper = research. Never flip a tier
   to make a map look fuller. A saved list is a SUPERSET of a trip.

### 1 — PERU: THE STANDARD-SETTER ⭐ next major session

The template every later framework copies. Interactive country map + motion language +
travel windows. **Peru gets the full travel-windows treatment FIRST**; its four windows
exercise all four drivers and become the worked example.

Data is already banked and unusually strong: `src/data/peru.js` — 10 GPS day anchors +
**25 saved places**, all `validated: true` on Brady's own curation statement, 9 carrying
his voice, **16 deliberately silent**. `GOOGLE_LISTING` covers 23 of 25.
**Do not write copy for the silent 16.**

### 2 — SAN JUAN, PUERTO RICO (real trip behind it)

**13 places, all coordinates, all unique IDs.** Google rating on 12/13 (avg 4,326
reviews — the highest-confidence listing data of any list). Street address on 8/13.
Spread 35 km: a tight Old San Juan core (bar crawl + two castles) plus El Yunque and
Casa BacardÍ as outliers. **Zero closed venues. Zero Brady notes.**
➡️ **Brady flags validated spots PER-SPOT.** Real trip, but the list is still a superset.

### 3 — COSTA RICA (San José + Jacó, real trip behind it)

**59 places** — the largest ingest: San José 35 + Jacó 24. All coordinates, all unique
IDs. Rating on 52/59, address on 41/59. Spread 42 km (the two cities, ~2 h apart).
San José splits cleanly into the Barrio Escalante food/bar scene and the museum core;
Jacó is 22-of-24 inside ~3 km of beach town.
✅ **ONE FRAMEWORK — RULED BY BRADY, Aug 31, 2026.** San José and Jacó ship as a single
**Costa Rica** framework (the Spain multi-city model), not two.
📐 **Count impact when it ships:** countries **10 → 11**. Continents stay **3** — Costa
Rica is North America, already represented. Spots rise by however many survive his
per-spot validation pass; the total is not 219 + 59 by default.
➡️ Per-spot validation, same as San Juan.
⚠️ `Oz Poolside Bar` and `Oz Hotel and Sport Bar` share an identical coordinate — pins
will stack, declustering required.

### 4 — BRUCE PENINSULA (geocoded, ✅ visited-split RESOLVED)

17 places geocoded by provenance in `src/data/brucePeninsula.js`, from Brady's Aug 8–12
trip. ✅ **RULED Sept 1, 2026: he visited ALL 17.** They carry
`validated: true / validatedBy: 'Brady' / visitedDate: '2026-08'` and render **gold**
on `/local`. `BRUCE_SOURCE` records `validationRuledOn` and `validationBasis`.
⚠️ **That was a RULING, not an inference.** The standing rule is unchanged for every
other list: a saved list is a SUPERSET of a trip and is never flipped wholesale on its
own. This one was, because the founder said the two sets are identical here.
➡️ Still needs its own framework build — pins are not a published framework, and no
Bruce spot carries a description, so none of them touch the canonical 220.

### 5 — VANCOUVER (pure research tier — the pipeline showcase)

**21 places** from two lists that should merge (6 "things to do" + 15 bars/restaurants).
All coordinates, rating on 20/21 (avg 6,362 reviews — highest of any list).
**⚠️ Address on 0/21 — thinnest metadata of the three destinations.**
No trip behind it, so **honest copper throughout** — this is the framework that proves
the research pipeline stands on its own without a Lads visit.
⚠️ **`House of Funk Brewing` is PERMANENTLY CLOSED** per Google. Must not render.
ℹ️ Carries the ONLY human note in all 162 ingested places: Grouse Mountain →
*"Grouse Grind Hike or Gondola"*.

### WHERE THE DATA IS BANKED

- `internal/brady/maps-lists-2026-08-29.txt` — all 162 places, pipe-delimited (gitignored).
- `internal/brady/ROUTING-TABLE-2026-08-29.md` — the routing table + honesty flags.
- ⚠️ **ACCENTS WERE FLATTENED** in the staging file (`Lúpulo→Lupulo`, `Jacó→Jaco`) by a
  shell-encoding limit. **Re-read names with accents from the browser when building real
  data files.** Do NOT build a data file from the ASCII staging text.

---

## PLATFORM VISION

**Four-collection IA** (since May 31, 2026):

| Collection | Path | Contains |
|---|---|---|
| **Lads Global** | `/global` | International frameworks (Dublin, Spain, Rome, Iceland, Prague, Vienna, Australia, Munich, Poland, Peru) |
| **Lads Outdoors** | `/outdoors` | **The Parks Map** (since Nov 10, 2026): every U.S. national park on a 3D relief model, from Park Service records. The Ladder page is retired; Salkantay links to `/peru`. |
| **Lads Bucket List** | `/bucket-list` and `/2027` | A 2027 calendar of dated trips generated from research runs (festivals, finals, carnivals, natural seasons, holidays), month by month and self-expiring; `/2027` is the full-year schedule on the same data (shipped Dec 1, 2026). |
| **Lads Local** | `/local` | The Midwest as a 3D relief model, an information page: each city's best-known places ordered by Wikipedia coverage, dated events from venues' own calendars, airports with researched fares, model cities on fly-in (shipped Dec 1, 2026) + the `/michigan` framework. |

Footer carries: Follow Along (socials, blog later), The Lads (team),
brand mark. Everything else in nav is dead.

---

## DATABASE

Source of truth: Airtable base
Sync command: `npm run sync` (pulls Airtable → src/data/)
Export command: `npm run export` (src/data/ → CSV)
Build: `npm run sync:build` (sync + build together)

**Canonical site-wide totals (re-derived September 24, 2026)** — used by Globe
pins, Featured Work cards, DataSpectacle counters, Globe caption, and the
index.html meta descriptions. Single source of truth: the **11**
`src/data/*.js` framework files listed in `canonical.js`.
Method: live-walk (any object with `name` AND `description|notes|ladsTake`,
excluding containers and `recordIsOffice` records).

  227 places  ·  14 validated cities  ·  11 countries  ·  4 continents   (cities → 14 Sept 29, Cusco)

🚩 **THIS BLOCK WAS CARRYING THREE STALE NUMBERS, and two of them predate
today.** It read `220 · 13 · 10 · 3` and "the 10 framework files". Countries
went to 11 and continents to 4 on **Sept 16** when Peru entered `canonical.js`;
this table was never updated and sat wrong for eight days beside a correct
header. **It is a snapshot for reading convenience. The site has never read it,
which is the only reason it did no damage** — and is exactly why the header
block at the top of this file says do not type a data count into a page.

(Thailand + Charleston retired Aug 13 — data preserved in `retired/`.
Asia dropped: Thailand was the only Asian framework.)

Per-framework breakdown — **re-derived Sept 24, 2026 by importing every file
through the real `walkSpots`, not by reading the page:**

| Framework | Live count (full walk) | Note |
|---|---|---|
| spain | 38 | |
| dublin | 37 | |
| rome | 27 | |
| iceland | 23 | |
| australia | 22 | |
| michigan | 22 | was 21; +1 for Short's Elk Rapids Pull Barn, Aug 31 |
| prague | 17 | was 25; Vienna split out Aug 29 (Prague 11 + Dresden 4 + 2 day trips) |
| poland | 15 | |
| munich | 11 | |
| vienna | 8 | new file, Aug 29 |
| peru | **7** | **new Sept 24** — the founder-voice places. 2 office records excluded |
| **TOTAL** | **227** | |

⚠️ The "fully-structured spots" column that used to sit here is GONE. It came
from the retired 226/21 method and had not been re-counted since Aug 13, so it
sat quietly stale beside a live column. If that figure is wanted again,
re-derive it — do not copy the old numbers forward.

🚩 **NOT counted, deliberately — and the list changed Sept 24:**
- `peru.js`'s **10 day anchors** — a GPS fix is not a place.
- Peru's **2 tour-operator office records** (`recordIsOffice`) — a downtown
  Cusco sales desk is a booking record, not somewhere a reader can go.
- Peru's **16 silent saved places** — no founder words, no description. They
  stay silent and they stay uncounted.
- `brucePeninsula.js` (17 places) — not a published framework, no descriptions.
- **Framework ROOT objects.** Each carries a `name` and a framework-level
  `ladsTake`; a container is not one of its own places. Caught on Sept 24 when
  accepting `ladsTake` briefly added +1 to all eleven.

The **300+ launch gate counts published AND described spots**, so
ingested-but-silent places do not advance it — the 16 silent Peru places are
the worked example, and the 7 that DO count are the worked example of the
opposite: a founder's own sentence is what turns a saved pin into a place.

Old figures (`226 / 21`) are retired — they came from a stricter
"fully-structured" count (spots with `neighborhood + category +
validated + vibeTags` all present) but the site now uses the live-walk
total everywhere for consistency. Do not reintroduce 226 or 21 as
on-page numbers.

Personal layer (ladsTake, forWho, story) mostly empty.
Brady fills these — they cannot be AI-generated.

---

## PHOTO ASSIGNMENTS (LOCKED)

TIER 1 — HERO SLOTS:
Hero carousel: colosseum, opera, fitzroyBeach,
  iceland, oahuSunset, cliffs
Featured Work cards: cliffs (Dublin), sagrada (Spain), colosseum (Rome)
/when spring: schonbrunn
/when summer: rockPoolSwim
/when fall: munichMarienplatz
/when winter: glendaloughCelticCrosses
/outdoors: RETIRED Nov 10, 2026 — the page is the Parks Map and carries no photographs
  (was: olympicDeerAboveClouds, mountainOverlook, hiking_7103980642848666692)
/global header: montserrat
/local Michigan: RETIRED Aug 28 — the card renders the traced Midwest map instead
  (a real Michigan photo is still wanted; none exists in `src/images-*.js`)
/local Charleston: RETIRED Aug 13 with the framework

TIER 2 — STRIPS:
Strip 1 (range): sagradaSunset, bondiCoastal,
  glendalough, prauge_IMG_0247, rockPoolSwim
Strip 3 (moments): galwayGuinness, pragueOldTown,
  kangarooFeeding, castelSantAngelo

---

## VIDEO ASSIGNMENTS (CLOUDINARY)

Hero: Vivid Opera House
Data moment: Vivid Harbor Bridge drone
/when spring: Schonbrunn pan · /when summer: Jaco beach sunset
/when fall: Inside Colosseum · /when winter: Irish pub band
/outdoors: RETIRED Nov 10, 2026 with the Ladder page (was: Olympic rope hike, Costa Rica ATV canopy)
/lads founders: Scooter to Trevi · /lads secondary: Smoky Mountains hike

(RiseLantern was Vegas-Zion-Rise hero — flagship deleted, video unused.)

---

## CUSTOM COMMANDS

/morning  — reads this file + sprint, outputs top 3 priorities
/ship     — diff → commit message → confirm → push
/research — run the Lads research agents on a destination → founder review packet
             (`.claude/skills/research/SKILL.md`; run from a fresh session)
npm test  — every tools/**/*.test.mjs (research contract, hooks, roster, globe pins)
/perf     — build + bundle size report + Lighthouse
/audit-all — checks framework data files (⚠️ its own list is stale: still names
             thailand + charleston, omits michigan/vienna/peru)
/context-tag [destination] — tags spots with five-axis contexts

---

## SERVICES

| Service | Detail |
|---|---|
| Vercel | Auto-deploy on push to main |
| GitHub | dangelobraden43/LadsTravelCo |
| Cloudflare | ladstravel.com DNS |
| Formspree | xvzvekkk (intake) |
| Cal.com | braden-dangelo/secret |
| Umami | f00e4164-73db-481f-bd5c-5f5ab609f191 |
| Clarity | wbqqkbsekh |
| Airtable | Base configured, Dawson has access |
| Cloudinary | Videos connected |
| Google Workspace | brady@/dawson@/stew@ ladstravel.com |

(MailerLite, Printify, Buffer all paused or unused — re-evaluate before
the January 2027 launch.)

---

## NORTH STAR

Would a stranger trust two 22-year-olds to plan their trip
after scrolling this page?

Does every section SHOW expertise or just CLAIM it?

Could someone screenshot this and know it's the Lads?

The tech makes them faster. It doesn't make them less human.

---

## WHAT WE DON'T DO / DON'T SELL

- We do NOT sell travel insurance, do not recommend providers,
  do not position as advisors on it. Frameworks must never mention
  insurance in any form — no section, no aside, no line.
- The older `audit_results.md` "Insurance is non-negotiable" rule is
  STALE — ignore it.
- We do NOT sell direct bookings or fulfillment. Revenue = affiliate
  tour commissions (Viator/GYG), merch (future), paid consulting, and from
  January 2027 the two launch products: purchasable digital frameworks and
  Lads Travel Club membership.
- We do NOT sell / operate our own flights, hotels, or tours.
- We are an **LLC, not a nonprofit**. Charity/fundraising lives on
  social media only — never on the site, in copy, in components, or
  in data.

---

## OPEN DECISIONS

- TikTok and YouTube URLs for the footer (Instagram is live since Sept 29)
- Salkantay framework — content + photos
- /when route: keep dormant (out of nav, still reachable), redirect to
  /bucket-list, or kill?
- /global re-skin — when, and what direction
- Pass B framework engine: revive someday, or build out collections
  organically and let Pass B die?
- Footer rollout: per-page imports today (App, ExplorePage, AdventurePage,
  WhenPage, LadsPage, FrameworkPage); refactor to a layout wrapper later?

---

## 🧠 HARD-WON LESSONS (distilled Sept 29, 2026 — the full session logs live in `docs/history.md`)

Every line here cost real time once. The story behind each is in `docs/history.md`;
the rule is what matters.

**Verification**
- **A rendering check is not a verification. Click the things.** Five dead map
  targets on `/local` (Sept 2), every empty Peru panel (Sept 8) and the `/join`
  multi-select bug (Sept 17) all looked perfect in screenshots.
- **Decorative SVG eats clicks.** Halos, leaders and truth dots get
  `pointer-events: none`; a `<g>` needs an explicit transparent hit circle.
- **Count by importing the module, never by grep.** `peru.js` sets `validated`
  inside a `saved()` helper — a line-grep said 13 where the truth was 35.

**Data provenance (the Tivoli rule)**
- **Never resolve a place from a bare string.** GetYourGuide returns Copenhagen
  for "Tivoli". Follow IDs, never names.
- **Google Maps lists are read by provenance** in the signed-in Playwright browser
  (brady@ladstravel.com). The whole list — names, lat/lng, feature IDs, Brady's
  notes — parses out of `APP_INITIALIZATION_STATE` in one page load, no clicking.
  A signed-out/isolated profile returns an empty Maps shell.
- **Re-reading a flattened name:** convert the decimal feature-ID pair to hex and
  open `https://www.google.com/maps/place//data=!4m2!3m1!1s<hex>:<hex>`, read the `h1`.
- **A saved coordinate is where Google's record sits, not where the experience
  happens** — tour-operator offices (`recordIsOffice`), summit points
  (`coordinateIsSummit`). Filter, don't pin.
- ⛔ **Never build a data file from ASCII staging text** — accents and apostrophes
  were flattened (`Küsterer`, `O'Toole's`, `Jacó`).
- **Loose fuzzy matching is rejected.** Strict token containment + distance check only.
- **A saved list is a SUPERSET of a trip.** Never flip `validated` wholesale
  without a founder ruling.

**Tooling on this machine**
- ⛔ **Bash heredocs eat backslashes and apostrophes.** Use the Write tool for any
  payload with backslashes/quotes, then splice with a short script.
- ⛔ **Never open a real file for writing before the bytes exist.** `io.open(p,'w')`
  once truncated CLAUDE.md to zero. Build the string, `.encode('utf-8')`, write a
  temp file, `os.replace`.
- **rolldown rejects astral-plane characters (emoji) in `.jsx` source.** Fine in `.md`.
- **A stale Playwright browser holds the signed-in profile** ("Browser is already
  in use"). Kill the leftover chrome tree; close the browser at session end.
- Playwright MCP `browser_run_code_unsafe` has no `fs` and no dynamic import —
  return compact text and write it locally.
- **Every file in `src/data/` becomes its own lazy bundle chunk** (template-literal
  dynamic import in `App.jsx`). A new data file is cheap, not inert.

**SEO / site**
- ⛔ **Never put a canonical in `index.html`.** In an SPA it overrides every route.
  Each page declares its own (`App.jsx`, `FrameworkPage.jsx` from `data.id`).
- **Structured data and dead config get missed by copy purges** — the "free" claim
  survived in JSON-LD `priceRange` and `seo.js` after the visible copy was clean.
- `rollup-plugin-visualizer` must write outside `dist/` (it is `.bundle-report.html`
  at the repo root, gitignored) or it deploys publicly.

**Maps / geometry**
- One shared projection per canvas. `project(lat, lng)` — **lat first**; the tracer's
  internal one is GeoJSON `(lon, lat)`.
- Ontario needs the political boundary **with lakes punched out** (`evenodd`),
  Georgian Bay included. A land layer alone reproduces the bug.
- Dense cities collapse to one count marker at the true centroid (6+ within 18
  units), preferring land over water. Don't raise `minDist` to fan them out —
  that put Grand Rapids breweries in Lake Michigan.
- 44px targets are met by the **companion list**, not by enlarging pins.

**Peru26 film (ffmpeg)**
- Use the `imageio-ffmpeg` binary (**v4.2.2**; path via
  `python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"`). The
  OBS `ffmpeg.exe` has no `drawtext`; its `ffprobe` is fine.
- Rotation: `-noautorotate` + **`transpose=1`**, only on clips whose probed rotation
  is -90. (`transpose=2` was wrong.) **Pull frames from the real assembly and look.**
- Sort by `com.apple.quicktime.creationdate`, not generic `creation_time`.
- `peru26-manifest.md` mixes **UTC video times with local photo times** — normalise
  to `-05:00` before interleaving.
- Unplaced: `72581579-…mp4` (van interior, no metadata) — only Brady can place it.

**Travel windows — the schema (shipped in `f9af4b7`)**
- Base keys `id / name / recommended / atmosphere / crowdMix / pubExperience /
  priceTier / primaryDraw / verdict / detail`, plus `driver`
  (weather|events|pricing|logistics), `months`, `datedUntil` (one-time events
  expire themselves — the Iceland eclipse lesson) and `sourcing`
  `{basis, checkedOn, sources[]}`.
- **A window that cannot name its driver does not ship.** Never apply Lads voice
  to a researched window.

**Affiliates beyond tours (decided Aug 17, not built)**
- Service programs (eSIM, transfers, car rental) get exactly ONE home — a single
  "travel tools" surface framed as services, never scattered across framework spots.
  Mixing a car-rental link into a validated spot list launders it as an endorsement.

**Claude Code agents and hooks (learned Sept 29, 2026, v2.1.284-285)**
- **Hooks in an agent's frontmatter did NOT fire for Agent-tool subagents.** Put
  them in `.claude/settings.json` and key on the payload's `agent_type`.
- **Exit code 2 from a PreToolUse hook was IGNORED inside a subagent.** Answer with
  structured stdout and exit 0: `hookSpecificOutput.permissionDecision: "deny"`
  (PreToolUse), `{"decision":"block","reason":…}` (SubagentStop).
- **Agent files created mid-session are not dispatchable in that session.** Start
  a fresh session, or run `claude -p "/research …"` headless.
- ⛔ **Headless `claude -p` kills background subagents 10 minutes after its last turn**
  (Oct 6: the Christmas markets run died after wave 1). Launch headless research with
  `CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=0` and tell it to dispatch agents in the
  foreground.
- A subagent's report of "validated by hand" is not validation: the Vancouver
  re-verify claimed it and `validate.mjs` still caught a point price. Always run it.
- `memory: project` silently adds **Edit** to an agent's tools. The guard covers it.
- The Playwright MCP browser can be **shared with another session** (a foreign tab
  appeared, the renderer stalled, a page navigated on its own). If animations report
  `currentTime 0` or screenshots time out, close and reopen before trusting a result.

**Git**
- `stash@{0}` (April 11, "Reimagine Tab 1") predates the React rebrand and almost
  certainly will not apply. Drop it or leave it; never pop it blind.

---

## ARCHITECTURE PATTERNS (how this codebase works)

**Components & pages:**
- Components live at `src/` top-level with co-located `.css`
  (`FrameworkPage.jsx` + `FrameworkPage.css`). No `src/components/`
  or `src/pages/` folder.
- Inline sub-components inside a parent file is the convention
  (App.jsx has DataSpectacle, PhotoStrip, Nav, CursorGlow, FeaturedWork
  all inline).
- Pages import Nav from App.jsx: `import { Nav } from './App'` then
  render `<Nav scrolled={true} />`.
- Pages import Footer from Footer.jsx and render `<Footer />` near
  the bottom. Footer is per-page imported (not via layout).
- Lazy-load each route in `src/main.jsx`:
  `const Foo = lazy(() => import('./Foo'))`, then
  `<Route path="/foo" element={<Foo />} />`.
- SEO per-route via `<Helmet>` from `react-helmet-async` (already in deps).

**Styling:**
- No Tailwind. CSS custom properties in `src/index.css :root` are
  the design system.
- Palette vars: `--gold #d4a843`, `--copper #b8886e`, `--cream #e8dcc8`,
  `--bg #141210`, `--surface #1c1915`.
- Type vars: `--editorial` (Fraunces), `--sans` (Inter), `--mono`
  (JetBrains), `--serif` (EB Garamond), `--display` (Space Grotesk).
  All 5 fonts loaded in `index.html`.
- `html { scroll-behavior: smooth }` is global.
- `--radius` 16px, `--radius-sm` 10px, `--gold-border` rgba(212,168,67,0.22).

**Collection card style** (introduced May 31 — Featured Work, /local,
/bucket-list proof slot if it returns):
- 4:5 aspect ratio, full-bleed photo, dark bottom gradient.
- Eyebrow (mono, gold, letter-spaced) + Fraunces italic title +
  Inter sans region/subtitle + Inter sans 1-line lede + mono CTA
  `OPEN FRAMEWORK →`.
- Single gold accent throughout — no per-card accent colors.

**Motion:**
- No framer-motion. The Reveal-on-scroll pattern is native
  `IntersectionObserver` adding a `.visible` class to elements that
  start `opacity: 0; transform: translateY(20px)`.
- GSAP is used in the homepage hero only. Splitting.js for
  character-by-character hero text.
- Always respect `prefers-reduced-motion`.

**Routing:**
- Vercel `cleanUrls: true` means `/foo` resolves to `public/foo.html`
  *before* SPA rewrites. If a React route collides with a `public/*.html`,
  the static file wins silently. (No collisions remain — all static
  flagships were deleted May 31.)
- Every React-only route MUST have an entry in `vercel.json` rewrites:
  `{ "source": "/foo", "destination": "/" }`.
- The 4 collection routes (`/global`, `/outdoors`, `/bucket-list`,
  `/local`) all have rewrites.
- Retired-path redirects (vercel.json `redirects` block + client-side
  `<Navigate replace>`): /explore → /global, /adventure → /outdoors,
  /plan → /, /story → /.

**Featured Work live spot counts:**
- App.jsx defines `countSpots(data)` which recursively counts named
  entries with descriptions. `FeaturedWork` dynamic-imports each
  framework data file on mount and updates the counts. Fallback
  constants exist so cards never render empty.

**Globe pin data is drift-proof (since June 7; tables moved Sept 16):**
- The pin tables (`VALIDATED_CITY_PINS`, `RESEARCH_CITY_PINS`,
  `PUBLISHED_UNCOUNTED_CITY_PINS`) live in `src/data/canonical.js`, not
  in Globe.jsx. Globe imports the framework data files statically and
  derives each validated pin's `n` via `countSpotsByCity(data)`.
- Attribution rule: every spot maps to exactly one pin. Sub-cities
  with their own pin (Galway, Madrid, Tasmania, Vienna) take their
  bucket; everything else folds into the framework's PRIMARY pin
  (`PIN_ATTRIBUTION` table in Globe.jsx).
- Gold = validated (count shown), copper = research-only or
  published-uncounted (Cusco/Peru is published-uncounted: clickable,
  no count).
- When adding/removing spots from `src/data/*.js`, the Globe updates
  on the next build automatically — do NOT hand-edit pin counts.

**Workflow patterns that worked:**
- Playwright is NOT installed in this repo. For screenshots: `npx playwright
  install chromium` once, then `npm i playwright` inside the scratchpad and
  run a small `.mjs` (chromium.launch → page per viewport → fullPage
  screenshot). Verify frontend at **1440 + 390**; there is no unit-test
  runner — build + screenshots IS the verification pattern.
- To trace a real geographic silhouette into an SVG: fetch state GeoJSON
  (e.g. glynnbird/usstatesgeojson), keep the largest rings (drop islands),
  Douglas-Peucker simplify to a few hundred pts, then equirectangular-
  project (`lon*cos(lat0)`, `lat`) fit to the target viewBox. Project any
  place markers through the SAME transform so they land on the coastline.
  (Used for the /good-news Michigan map — see scratchpad `trace.mjs`.)
- For counting canonical stats, write a Node script that imports each
  `src/data/*.js` and tallies. Do NOT trust numbers already on the
  page — they drift.
- For Playwright full-page screenshots, inject a one-off CSS rule
  overriding `.reveal { opacity:1 !important; transform:none !important; }`
  because the IntersectionObserver doesn't fire under stationary capture.
- Brady prefers **phased execution with a report between each phase** —
  never combine phases, never skip ahead, always stop and confirm.

---

## RULES

- Never invent spots, prices, or recommendations.
- Never push without showing the diff.
- Never reuse another framework's palette.
- Never add insurance content to any framework.
- **Charity and fundraising live on social media only — never on the site, in copy, in components, or in data.**
- Never add "free" / "free through 2026" / "no cost" pricing copy. The site is a PREVIEW until the January 1, 2027 launch.
  ✅ **RE-AFFIRMED Sept 17, 2026, and worth reading because it was nearly reversed.**
  Brady asked for "free trip advising for the rest of 2026" on the new `/join`
  page. That exact string has been purged three times (May 31 rebrand, the Aug 25
  JSON-LD `priceRange`, `seo.js` on Sept 2). Given the choice between reversing
  the rule and keeping it, **he kept it**: the advising is offered on the site
  **without any cost claim** — "we are advising a handful of trips this autumn
  while we build" — and what it costs is said in the reply, not on the page.
  ➡️ So the offer is REAL and deliberate. Do not delete the advising copy as a
  rule violation, and do not add the word "free" to it. Both would be wrong.
- **Never invent or publish a PRICE.** Pricing is a founder decision, made after
  the five conversations and locked in December. This covers the site, the
  frameworks, the Club, and merch.
- Always run `npm run build` before committing.
- Always end sessions with CLAUDE.md updated.
- Quality over deadline. Nothing ships until it's right.

---

## Parallel Agent Workflow

Worktrees live OUTSIDE the repo (sibling folder) so the harness watcher on
`.claude/` can't lock them on Windows (a `.claude/worktrees/` tree wedged Aug 13).

    git worktree add ../lads-wt-<branch> -b <branch> main    # create off main
    cd ../lads-wt-<branch> && claude                         # launch agent HERE (loads its .claude/ tooling)
    #  ...work + commit on <branch> inside the worktree...
    git -C ../lads-wt-<branch> push -u origin <branch>       # optional: push the branch
    git checkout main && git pull && git merge --no-ff <branch> && git push
    git worktree remove ../lads-wt-<branch>                  # remove worktree
    git branch -d <branch>                                   # delete merged branch
