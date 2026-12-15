---
name: entry-source-lessons
description: Which government entry/essentials sources fetch, which block, and how to spend a 12-call budget on entry research
metadata:
  type: reference
---

**Fetch behaviour (learned 2026-10-12):**
- travel.state.gov returns HTTP 403 to WebFetch on BOTH URL shapes (`/content/travel/en/international-travel/International-Travel-Country-Information-Pages/<Country>.html` and the newer `/en/international-travel/travel-advisories/<country>.html`). Do not spend calls fetching it. Use WebSearch with `allowed_domains: ["travel.state.gov", "<cc>.usembassy.gov"]` and mark `access: "snippet"`.
- travel-europe.europa.eu (ETIAS/EES portal) is JavaScript-rendered: fetch returns only a title. Use home-affairs.ec.europa.eu (fetchable, server-rendered) or search snippets.
- gibraltar.gov.gi press releases / technical notices fetch cleanly.
- Australia (learned 2026-10-12): immi.homeaffairs.gov.au AND au.usembassy.gov return 403 to fetch; agriculture.gov.au (biosecurity) times out at 60 s. Embassy subdomains (`<cc>.usembassy.gov`) likely block too: do not fetch, search with allowed_domains and use snippets. Search snippets from homeaffairs.gov.au PDFs (visitor visa reports, ETA app industry guidance) and abf.gov.au manuals carry the ETA rules. Snippets often show stale fee amounts: record fees as a gap unless a current page is read.
- Pattern trap worth checking in any country that shut 3G: handsets that cannot reach the emergency number get refused service on local SIMs (Australia, ACMA rules). Regulator site (acma.gov.au equivalent) is the source.
- CIA World Factbook "travel facts" PDFs surface in search and give plug type, voltage, currency and emergency number per territory in one hit: cheap way to cover the basics.

**Ireland / UK (learned 2026-10-17):**
- irishimmigration.ie `/coming-to-visit-ireland/visit-or-holiday-in-ireland/` is 404 and its FAQ page truncates on fetch. Live path: `/coming-to-visit-ireland/visit-ireland-travel-path/`. Citizens Information (citizensinformation.ie) is the reliable state fallback.
- revenue.ie old `/customs/travel/arriving-in-ireland/...` is 404. Current: `/en/customs/individuals/info-travelling-duty-free/from-outside-eu/allowances.aspx` (fetches cleanly). CDC `wwwnc.cdc.gov/travel/destinations/traveler/none/<country>` fetches cleanly.
- Plugs/voltage: esbnetworks.ie + citizensinformation product-safety page. comreg.ie covers eSIM, roaming and 3G retirement.
- Recurring UK traps for any Ireland run: UK ETA airside-transit exemption does NOT cover connections to Ireland/CTA, and Northern Ireland day trips need an ETA despite no border checks.
- Every web call (search AND fetch) counts toward the budget. Guessed URLs that 404 waste it: search with allowed_domains first to get the live URL.
- This agent may have no shell: if `node validate.mjs` cannot run, check by hand against tools/research/validate.mjs (money regex, distinct hosts, banned words) and say so.

**US territories / domestic runs (learned 2026-12-07, San Juan):**
- discoverpuertorico.com (official DMO) returns 403 to fetch; one `allowed_domains` search surfaces its FAQ + facts pages with passport, currency, voltage, language and 911 in snippets. Mark `access: "snippet"`.
- dhs.gov/real-id 301-redirects to tsa.gov/real-id (fetches cleanly; carries the enforcement date, the $45 ConfirmID fee and the territory map). Do not spend a call on DHS for a second source.
- aphis.usda.gov: a search scoped to the domain returns the "traveling-with-ag-products/puerto-rico-usvi" page and the bag-inspection PDF with the allowed/prohibited lists in snippets. The departure-side USDA bag inspection is the customs trap for PR and USVI.
- CIA Factbook: the current `/travel-facts/` page exists but its values do not surface in search snippets; the `/about/archives/2023/...travel-facts` page does (plug, voltage, 911, area codes, UTC offset).
- verizon.com roaming article fetches cleanly and names PR + USVI as domestic. elnuevodia.com articles fetch (archived pieces return date + lede only). primerahora.com snippets are usable for incident reporting.
- cbp.gov WHTI FAQ + types-exemptions pages cover the USVI side-trip customs trap in snippets.

**Costa Rica (learned 2026-12-07/08):**
- migracion.go.cr and hacienda.go.cr do NOT surface in search for the 180-day rule or the exit tax; the usable second source for the entry regime is La Nación (nacion.com fetches cleanly and reports DGME directives by number: AJ-484-11-2025, La Gaceta Alcance 148, 17 Nov 2025). ticotimes.net and qcostarica.com snippets carry the history (180 days since Oct 2023; exit tax in tickets since Dec 2015).
- Exit tax: Ley 8316 text surfaces only on a law-firm host; the ICT (ict.go.cr) regulation PDFs are the official hits, and they cover the separate US$15 inbound tax. costa-rica-guide.com departure-tax page fetches and reads but its airline list is dated 2019.
- CDC Costa Rica destination page fetches cleanly and carries the live notices (chikungunya, hepatitis A in San José province) and the malaria provinces. It says nothing about tap water; the tap-water facts live in Contraloría/Aresep audits reported by elfinancierocr.com, delfino.cr and nacion.com.
- Uber status: elfinancierocr.com, delfino.cr, teletica.com, crhoy.com snippets give the bill number (expediente 23.736) and the airport-pickup trap; the Assembly's own record did not surface.
- SIM/eSIM searches return only vendor blogs (saily, holafly, esim.net): one call is wasted unless scoped to a carrier domain (kolbi.cr, claro.cr, libertycr.com) or sutel.go.cr. Scope the search next time.
- osac.gov Country Security Report + cr.usembassy.gov "threat-from-crime" + the Nov 2025 security alert surface together in one allowed_domains search and give the district list (Pavas, Hospital, Desamparados), the key-fob jammer and tyre-puncture scams, and the Airbnb break-in pattern.

**Budget lesson:** with 12 calls, a big regime change (a border treaty, ETIAS state) can eat the budget and leave plugs/112/CDC/customs as gaps. Spend the first 2-3 calls on one batched search for the basics (Factbook travel facts + CDC destination page) before chasing the headline change.

**Recurring traps:** State Department pages disagree on Schengen passport validity (3 months beyond departure vs 6 months at entry) — record both, advise 6. ETIAS dates slip; always give a re-check `datedUntil`, never forecast mandatory status. See [[gibraltar-border-regime]].
