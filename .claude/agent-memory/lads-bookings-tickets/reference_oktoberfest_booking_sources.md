---
name: oktoberfest-booking-sources
description: Oktoberfest / Munich festival runs (Dec 2026) - which organiser, City and tent-host pages fetch or 404, where per-tent euro minimums actually live, portals that 403, and the validator money-regex traps hit on this run
metadata:
  type: reference
---

**Organiser and City pages (fetch cleanly, one call each)**
- oktoberfest.de English slugs cannot be guessed (three guesses 404'd). Search `oktoberfest.de` + topic first; the real reservation page is `/en/tents/reservations-oktoberfest/booking-oktoberfest-book-table-oktoberfest` and carries the City seat-quota percentages, voucher averages, the 1.50 surcharge rule and the resale portal name in one read.
- muenchen.de: `/en/events/oktoberfest/visitor-service/faq` (bag rule, no admission, Oide Wiesn fee, Mass price band), `/visitor-service/oktoberfest-munich-opening-hours` (hours; body may still carry last year's dates under next year's title), `/en/events/oktoberfest/oide-wiesn-historic-oktoberfest` (dated "As of" line, München Ticket as online seller), `/veranstaltungen/zentral-landwirtschaftsfest` (ZLF year, so whether the Oide Wiesn runs).
- oktoberfest.de per-tent pages (`/en/beer-tents/big-tents/<slug>`) give the host's reservation URL, phone and capacity, nothing on dates or minimums. Schottenhamel's slug 404'd there.

**Tent hosts**
- Only `festhalle-schottenhamel.de` publishes euro minimums on readable pages: `/reservierung/preisinfo/`, `/reservierung/haeufig-gestellte-fragen/` (15-minute hold, 15 May cancellation cutoff, January requests, late-June invoice), `/reservierung/verzehrmarken/`. Use the bare hostname: `www.` fails the TLS certificate.
- `festhalle-augustiner.com/reservierung/` states the three-stage timeline with months (regulars mid-Feb, City approval mid/late May, open allocation mid-June). `hb-festzelt.de/en/reservations.html` only says new-customer portal "beginning of March". `paulanerfestzelt.de/oktoberfestzelt/reservierung/` has the slot-time tables; its `/en/reservation/` page is a shell. `hacker-festzelt.de/agb/` is four PDFs (unreadable here) and its `/en/reservation/` 404s.

**Portals that block**
- `oktoberfest-booking.com` 403. `munich.travel` 403 (package and tour pages); the organiser's `/en/information/package-for-the-Oktoberfest` restates the package, price and sold-out status.
- viator.com still 403; a `viator.com`-scoped search returns nine Munich table-bundle listings; record as a trap, never as products, because the organiser bans resale via agencies.

**Press that fetched**
- sonntagsblatt.de (epd) Verbraucherzentrale warnings; oktoberfest.de magazine grey-market article (name checks at the tent).

**Validator traps hit on this run**
- `hasPointPrice` matches `NUM euro(s)`, `NUM EUR`, `EUR NUM`, `€NUM` in claim AND notes; a number with no adjacent currency word ("1.50 per person", "674 per table") does not match. Any official fixed fee quoted as a single amount needs `fixedPrice: true` plus an official/government source, including inside `range` and `requirement` findings. Keep arithmetic in notes currency-free.

Related: [[event-booking-sources]], [[booking-sources-and-viator-matching]]
