---
name: brazil-rio-booking-sources
description: Rio de Janeiro run (Dec 2026) - which official ticket sites fetch or block, the Brazilian football ticket pattern (socio tiers, biometrics, passport for CPF), Viator 403 and the AAA TripCanvas white-label workaround
metadata:
  type: reference
---

**Corcovado / Christ the Redeemer**
- `parquenacionaldatijuca.rio` (the ICMBio park's own site) fetches and is the one-call official source: `/como-visitar-o-corcovado/` lists all four permitted access modes with official fares (train, van by boarding point, hikers' monument-only entry at the top), guide contacts and the works notice; `/novas-regras-de-visitacao-.../` has sector hours, last trail starts (Pedra da Gavea 14:00, Pedra Bonita 16:00) and the Redentor road closure. `icmbio.gov.br/parnatijuca` itself returns 403.
- `tremdocorcovado.rio` returns 403 on every path, including `/institutional/10` (rescheduling policy). `ingressos.paineirascorcovado.com.br` serves an error page. `paineirascorcovado.com.br` and `blog.paineirascorcovado.com.br` fetch; the cancellation policy is a PDF (unreadable here).
- No official cloud-day refund exists on any readable page; Reclame Aqui complaint snippets carry the operator's "valid while open, reschedule, no refund" line. reclameaqui.com.br returns 403 on fetch.
- `bondinho.com.br/ingresso-bondinho` fetches and carries the full 24-hour cancellation ladder for Sugarloaf.

**Brazilian football tickets (Maracana)**
- Pattern: socio-torcedor tiers first, ex-socios, then general public last at the highest price; for a final the public window was about 48 hours before kick-off. Facial biometrics mandatory in every sector (2026). Foreigners give a passport where the form asks for a CPF; only the buyer collects paper tickets, with the original passport.
- Club notices are best read through fan press: `netvasco.com.br`, `lance.com.br`, `folhadoleste.com.br` fetch; `netflu.com.br` returns 403. Official domains seen: `vasco.futebolcard.com`, `sociogigante.com`, `flamengo.superingresso.com.br` (2024 article; re-verify).
- `tourmaracana.com.br` returned 404; tour hours and prices came from `catracalivre.com.br` (fetches) and grupodicas snippets.

**Nightlife and samba**
- Rio Scenarium's current sale channel is `site.bileto.sympla.com.br/rioscenarium` (fetches, with the venue's non-official-purchase disclaimer); the old domain rioscenarium.art.br is repurposed. Sympla bileto pages fetch. `riotimesonline.com` nightlife guides and `riotur.rio/evento/...` listings fetch and carry doors, prices and Sympla links.

**Hang-gliding (Pedra Bonita)**
- `folhape.com.br` (Agencia O Globo syndication) fetches: ANAC bars commercial panoramic flights, tandems are sold as instruction flights, only FAI-affiliated-card pilots may use the ramp. `abvl.com.br` renders empty; CBVL documents are PDFs. No public accredited-pilot registry was found: record the rule, name no operator.

**Viator matching**
- `viator.com` returns 403 on every product URL and site-scoped searches return no viator.com results. The AAA TripCanvas white-label (`aaa.com/tripcanvas/thing-to-do/<slug>-<code>`) exposes Viator product codes (`viatorid=` in the booking link) and some product pages fetch with inclusions, duration and cancellation terms, but not the operator name. Enough to reject an identity, rarely enough to confirm one; founder browser check is the close.

**Boat days**
- `guia.melhoresdestinos.com.br/passeios-na-ilha-grande-...` fetches: routes, departure window, price pattern, "confirm with the agency the evening before" weather practice; buy on arrival at the Abraao pier agencies.

Related: [[booking-sources-and-viator-matching]], [[event-booking-sources]]
