---
name: ireland-festival-booking-sources
description: St Patrick's Festival Dublin run (Dec 2026) - which organiser, OPW, Storehouse, Trinity, press and holiday pages fetch or block, the Ticketsolve 403, the collapsed Storehouse FAQ, and where the grandstand facts live
metadata:
  type: reference
---

**Organiser (stpatricksfestival.ie) pages that fetch cleanly**
- `/grandstand-tickets/` is the one-call source for the current year's grandstand locations, prices including fee and the hospitality package, with a Ticketsolve link per stand.
- `/st-patricks-day-parade/` carries the parade date, start time and the grandstand on-sale date; `/your-visit/` carries the FAQs (no-ticket viewing, accessible-viewing applications, "some events need sign-up, a few carry a small charge").
- `/events/` shows the previous year's listing until the new programme lands (published in January); check the weekday-date pairs against the calendar to tell which year it is.
- Search also surfaces stale organiser pages (`/practical-info/ticket-sales`, `?p=` ids) with old prices and "TBC": use only the current grandstand page.

**Pages that block**
- `stpatricksfestival.ticketsolve.com/shows/...` returns 403: sold-out status per stand needs a human browser.
- `thedrinksbusiness.com`, `jamesonwhiskey.com`, `citizensinformation.ie` all 403 on fetch.
- `dublintown.ie` event and what's-on pages are JS shells ("loading..."); its stories-guides articles are the readable part.
- `viator.com` still 403; site-scoped search snippets name products without URLs. Record a gap, not a product.

**Attraction pages**
- `guinness-storehouse.com/en/visit/st-patricks-festival` is the Storehouse's festival page (previous year until replaced); `/en/st-patricks-festival` 404s. `/en/faqs` fetches with collapsed answers (headings only); the door-sales answer comes through in search snippets.
- `kilmainhamgaolmuseum.ie/faq/` fetches in full (28-day release, 00:00 Irish time, 09:15-09:30 same-day release); `/book-tickets/` renders only nav. Booking is on `kilmainhamgaol.admit-one.eu`.
- `visittrinity.ie/book-of-kells-experience/` fetches with from-prices, hours and redevelopment state; `/tickets/` under it 404s.
- `dublincastle.ie` fetches with closure dates, hours and the fee table.

**Second-site sources that worked**
- `discoverireland.ie/guides/...` (Fáilte Ireland) guides fetch and carry the previous year's grandstand and hospitality prices: the price-history comparison.
- `jrnl.ie/<id>` short links 301 to `thejournal.ie/?p=<id>&utm_source=shortlink`, which fetches in full (2023 organiser quotes: seats sell out every year, about 1,700 seats).
- `ireland.com/.../public-holidays/` (Tourism Ireland) fetches: public holiday list plus shop and bank behaviour lines.

Related: [[event-booking-sources]], [[booking-sources-and-viator-matching]]
