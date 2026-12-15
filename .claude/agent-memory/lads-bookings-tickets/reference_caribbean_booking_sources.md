---
name: caribbean-booking-sources
description: San Juan / Puerto Rico run (Dec 2026) - which operator, NPS, ferry and reseller pages fetch or block, Viator 403 on every page, the IVU tax arithmetic that explains reseller prices, and the stall-proof one-call-then-write cadence
metadata:
  type: reference
---

**Pages that fetch cleanly (one call, high yield)**
- `bacardi.com/casa-bacardi/` (casabacardi.com 301s here): every experience with duration, price plus tax, 18+ rule, 24-hour change/cancel cutoff, ferry add-on, hours. The FAQ is on the same page.
- `scryerrum.com/rum-tour-puerto-rico`: tour days/time, cap, "no walk-ins", Acuity link, 24-hour rule, bar hours. The home page holds only the nav link.
- `nps.gov/saju/planyourvisit/fees.htm`: fee, no-cash rule, pass acceptance; dated May 2023, names no advance channel.
- `puertoricoferry.com/en/buy-tickets/san-juan-catano`: first-come first-served, 30-minute arrival, no refunds; fare is on a separate tariffs page.
- `fs.usda.gov/r08/elyunque/alerts`: closures with posted dates; stale 2019-2023 items stay listed, so read dates.
- `palacioprovincial.com/Atelier-Rooftop`: hotel-bar hours and the OpenTable button.

**Pages that block or stall**
- `viator.com`: 403 on the destination page, product pages and attraction pages. Product identity must come from search snippets (site-scoped WebSearch works); record only where a snippet states the meeting point or venue, and say the supplier was not read.
- `opentable.com/r/...`: timed out twice (30 s). Use the venue's own page for the booking route.
- `app.acuityscheduling.com` calendars fetch as a JS shell with only the business name: enough to confirm the system exists, nothing more.
- `scryer-rum.bookthatapp.com` 404s: a stale second booking system still indexed by search. Check which link the operator's page carries today.

**Patterns**
- Puerto Rico IVU is 11.5 percent: a reseller "from" price that equals the brand price x 1.115 is the tax-inclusive brand price, not a markup. Do the arithmetic before calling a resale a trap.
- Viator slugs lie: "Rum-Trip-Old-San-Juan" carried an El Yunque hike, "Free-Product-1" a party bus. Record the title-URL mismatch as a trap and never trust the slug for identity.
- For a forest or park with closures, no Viator product should be recorded from snippets: the trail it walks is the identity, and that needs the listing read against the agency's alerts page.

**Cadence that survived the watchdog**
- The first attempt stalled when four calls were batched before any write. What worked: write the file with the first finding, then at most two or three independent calls per step with an edit immediately after each batch.

Related: [[booking-sources-and-viator-matching]], [[event-booking-sources]]
