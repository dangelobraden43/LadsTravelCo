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
- ⛔ The CIA World Factbook was DISCONTINUED on 4 Feb 2026 (learned 2026-12-28): cia.gov travel-facts URLs now land on a sunset notice. Do not spend calls on it. For plug type and voltage, worldstandards.eu/electricity/plug-voltage-by-country/<country> fetches cleanly (aggregator, label it); iec.ch/world-plugs returns 403.

**Brazil (learned 2026-12-28):**
- brazil.vfsevisa.com (the e-Visa portal) returns 403 to fetch; every gov.br/mre consulate page sits behind a captcha challenge. E-visa facts come only from search snippets with `allowed_domains: ["gov.br","brazil.vfsevisa.com"]`; mark `snippet`. Consulate pages and the portal disagree on validity (10 vs 5 years): always flag for the verifier.
- gov.br/receitafederal (customs "guia do viajante"), gov.br/saude (febre amarela "viajantes", dengue), gov.br/inmetro FAQ and febreamarela.rj.gov.br all fetch cleanly and server-rendered. Receita pages are >100k chars: the cash-declaration answer sits past the first read window.
- br.usembassy.gov confirmed 403 like other embassy subdomains; its security-alert titles in snippets carry 190/192 and the consulate phone numbers.
- riotimesonline.com (English-language local press) fetches cleanly.

**Ireland / UK (learned 2026-10-17):**
- irishimmigration.ie `/coming-to-visit-ireland/visit-or-holiday-in-ireland/` is 404 and its FAQ page truncates on fetch. Live path: `/coming-to-visit-ireland/visit-ireland-travel-path/`. Citizens Information (citizensinformation.ie) is the reliable state fallback.
- revenue.ie old `/customs/travel/arriving-in-ireland/...` is 404. Current: `/en/customs/individuals/info-travelling-duty-free/from-outside-eu/allowances.aspx` (fetches cleanly). CDC `wwwnc.cdc.gov/travel/destinations/traveler/none/<country>` fetches cleanly.
- Plugs/voltage: esbnetworks.ie + citizensinformation product-safety page. comreg.ie covers eSIM, roaming and 3G retirement.
- Recurring UK traps for any Ireland run: UK ETA airside-transit exemption does NOT cover connections to Ireland/CTA, and Northern Ireland day trips need an ETA despite no border checks.
- Every web call (search AND fetch) counts toward the budget. Guessed URLs that 404 waste it: search with allowed_domains first to get the live URL.
- This agent may have no shell: if `node validate.mjs` cannot run, check by hand against tools/research/validate.mjs (money regex, distinct hosts, banned words) and say so.

**Budget lesson:** with 12 calls, a big regime change (a border treaty, ETIAS state) can eat the budget and leave plugs/112/CDC/customs as gaps. Spend the first 2-3 calls on one batched search for the basics (Factbook travel facts + CDC destination page) before chasing the headline change.

**Recurring traps:** State Department pages disagree on Schengen passport validity (3 months beyond departure vs 6 months at entry) — record both, advise 6. ETIAS dates slip; always give a re-check `datedUntil`, never forecast mandatory status. See [[gibraltar-border-regime]].
