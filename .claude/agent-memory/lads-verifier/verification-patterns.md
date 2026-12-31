---
name: verification-patterns
description: Recurring ways research-agent findings go wrong (derived ranges, carried-forward dates, kind recoding, tax-included claims) and what to check first
metadata:
  type: feedback
---

Failure shapes seen in agent output (first seen Vancouver pilot 2026-09-29). Check these before anything else.

- **Derived money presented as published.** Costs agents sum component prices into a daily
  range, then cite a guide that publishes a different, lodging-inclusive total. The fix is
  weakened, with a proposedClaim that says the range is derived.
  **Why:** a traveller reads it as a market figure. **How to apply:** for every `range`, find the
  number in the source itself.
- **Carried-forward sources with a fresh finding date.** A finding's `checkedOn` can be today
  while every source's `checkedOn` is from an earlier run. Judge freshness by the source dates.
- **Promo recoded as `fact`** to get around the researched-mode two-source rule. One official
  source is fine substantively, but flag the kind in the reason.
- **"Tax included" / "same price online and at gate"** claims about attractions. Capilano's
  official page says "subject to GST" and online saves money. Re-read the official wording.
- **Rules stated more strongly than the source says** ("requires" when the source says "may be
  required"; a release time the page never gives). Common on park and access rules.
- **The word "free"** slips into claims and notes. The contract says "no admission charge".
- **Trail and length figures.** Agents round up (for example 3 km where the operator says 2.5 km).
  Operator FAQ pages settle these in one fetch.

- **A correction can be wrong too.** Before replacing a figure with an official one, check whether
  another official source gives the first figure and whether the two count different things (MOA:
  the museum's visit page says "nearly 50,000 objects", Destination Vancouver says "530,000
  ethnographic and archeological objects"). Then the fix is "reported two ways", not a swap.
- **Agents' own second sources can contradict them.** Read the snippet-only second source before
  confirming: a "product" (Vancouver attractions passport) turned out to be off the market per its
  own cited page.
- **Venue hours carried forward from an older enrichment go stale fast.** Re-read the venue's own
  page; hours were wrong for one of three venues checked a week later.
- **Re-verification is a new date.** The validator requires generatedOn = the actual local date,
  not RUN.json `today`. Note time-sensitive items (promo end dates, listed event dates) that have
  moved closer or passed since the research run.

- **Trail difficulty and time attributed to a park page that does not carry them** (Pictured Rocks
  2026-10-06). Parks agent wrote "the park rates it strenuous, 5-7 hours" for 11 trails, citing
  nps.gov/piro hikes.htm as read; three reads found no difficulty words and no hour estimates there.
  NPS Hikes Over a Mile even called one "moderate" trail "an easy walk". **How to apply:** for
  park trail findings, ask the fetch a yes/no question ("does the word strenuous appear?") rather
  than trusting a summary, and weaken to distance-only when ratings are not on the page.
- **Price sourced from an operator not authorized to operate there.** Kayak price came from an
  outfitter absent from the NPS Commercial Use Authorization list. Cross-check any guided-activity
  price against the official permit list before confirming; derived budgets built on it fall too.
- **Source date makes the claim impossible.** An August 14 article cited for "every month July to
  October set a record". Check the source's publication date against the period claimed.
- **"Postponed", "only", "never"** added to a closure claim from a snippet that only announces a date.

- **My own proposedClaim text is validated for point prices** and has no `fixedPrice` escape hatch.
  When rewriting a claim that carries an official fixed fee (camp fee, shuttle fare), refer to "the
  fee on the NPS fees page" instead of typing the amount; ranges ("USD 5-15") pass.

- **"Drop it, the operator closed" traps can be operator changes** (Christmas markets 2026-10-06,
  Schönbrunn). A farewell page from the old organiser is not proof the event ended: search for the
  event name plus the year and look for a new organiser domain before accepting a closure.
- **One sub-venue's span reported as the city range.** Vienna punch "EUR 4.80-8.80" was Spittelberg's
  own row; the survey's real span was wider. Re-read the table, then recompute every derived budget
  that used the component.
- **Aggregator route listings reflect the summer schedule.** "Daily nonstop" from flightsfrom/idealo
  can be a summer-only route (DTW-MUC), and a "winter cut" from last year can be reversed in the new
  filing (KLM MSP returned for NW26). AeroRoutes NWxx filings settle winter frequency in one fetch.
- **"The one / the only" in transit claims.** Check the official disruption page for other services
  (ÖBB listed REX 7 alongside the Railjets).
- **Second sources often differ by minutes.** Tourism-board rail times differed from seat61 by 3-10
  minutes on three legs; propose bands, not points.

- **Quoted fee/tax wording that is not on the page** (Midwest skiing 2026-10-06). Agent quoted Blue
  Mountain as "before the 1% fee plus 13% HST"; two reads found only "products are subject to a 1% fee;
  this fee is also subject to HST". Ask a yes/no fetch question ("does 'before' appear?").
- **Aggregator deadline labels vs operator press releases.** OnTheSnow showed an Epic "price expires
  Oct 31"; Vail's own release said "after October 7". The operator's release wins. Ski aggregators
  (OnTheSnow, Skiinfo) put a new-season heading over last season's dated samples.
- **Drive times from merged snippets disagree with the resort's own page** by 30-60 minutes (Boyne,
  Wilmot, Crystal). Fetch the resort's getting-here page first; it usually settles several findings.
- **Pass partner vs "allied"/discount tier.** Indy lists Mont Ripley as Indy Allied (discount only),
  not a partner. Check the pass's How It Works page before confirming a coverage list.
- **Promo recoded as fact plus `fixedPrice: true`** to carry a dated season-pass price on one official
  site. Confirm the substance, flag the kind and the fixedPrice misuse.
- **Superlatives that contradict the agent's own source** (a "largest by acreage" claim where the same
  guide lists a bigger resort). Read the whole source table, not just the row cited.

- **Scout praise lines inflate a listicle rank into "consensus"** (markets pass 2): "the town consensus
  calls most atmospheric" from a #15 rank; "the major market closest to London" from "one of the
  nearest". Rewrite as "Time Out ranked it N and says X".
- **Trap magnitudes grow between source and claim**: "two or three times the amount" where the source
  says "a little more than you asked for". Re-read the trap's own wording.
- **A cited page that does not carry the sentence.** Stay agents blend search summaries and attribute
  lines (sell-out order, tram stops, "car parks fill") to a page that says none of it. One fetch with
  yes/no questions per line exposes it; a later press piece may even contradict (parking expanded).
- **Second-pass edits:** a confirmed pass-1 verdict can still be overstated in a part pass 1 did not
  read (Aachen). Change it, and say in the reason that pass 2 changed it.

- **A guide's single-day budget widened to a whole window** (Dublin fix pass 2026-10-12): Go-to-Ireland's
  tiers were for 17 March itself, and the claim said "a day around St Patrick's". Ask what day or period
  the published band covers.
- **A range whose top is a floor.** A rail band topped with a shorter leg's walk-up fare, while the
  agent's own note says the real walk-up fare is higher. Weaken it, and weaken every derived total that uses it.
- **One event's price data stretched across "festival weeks".** Race-week hotel prices (2022) were applied
  to the Arts Festival as well. Check which event and which year the price comes from.
- **Framework fix passes:** check the founder-voice copy elsewhere on the site against UNVERIFIABLE window
  fields (Dublin's "70% local" is quoted on /christmas-markets). Flag it to the founders; never rewrite it.

- **Road-trip runs (gorge-ridge-drive 2026-10-15):** the toll/route core held up; the errors sat in stop
  details. Seen: names an official page uses only as landmarks listed as its merchants (North Market's
  Omega/Satori); "cannot reach it without the turnpike" inferred from the one exit a venue's site names;
  a "sources conflict" trap that dissolved because the second page had since been updated (Seneca Rocks
  office page, Apr 2026); "calls itself America's oldest" where the site says "oldest continually
  operating"; a state-ranking stat mixing two study years (State Farm deer odds). Re-read both pages of
  any claimed conflict before confirming the trap.
- **Road-name equations and hours from one aggregator.** "County 23 (Paint Creek Road)" where AARoads names
  Paint Creek Road CR 15; a chain's "6 am to 8 pm daily" from Franki while the brand locator lists two shops and
  other listings say 5:30 am. Scout rankings ("earliest", "safest") ride along with these; strip them.
- **Venue-list claims from Wikivoyage** read as current fact but carry 2022-2024 listing dates. Weaken to
  "listed (updated YEAR)" unless a 2026 source shows the business trading.

- **Shared place-name closures (Shenandoah 2026-10-15).** A "Patocka's Gastropub closes in Greene" report was
  Greene, New York, cited as Greene County, Virginia. For any closure claim, confirm the street address or town in
  the article itself before accepting it. Syndicated Yahoo local news is where this hides.
- **Trip-day schedules beat venue praise.** Check whether a venue serves at all on the trip weekdays before
  verifying its description: Three Blacksmiths (Wed-Sat only), Triple Crown BBQ (Fri-Sun only), Montpelier (Mon
  closed), Monticello (Tuesdays closed on its calendar). Operator sites and current listings settle these in one call.
- **Official pages contradict themselves.** NPS Shenandoah's hours table had Opening/Closing cells that read swapped
  for the two visitor centers and a "closed for the season" note beside open dates. Report the contradiction rather
  than pick a side; a "status" page last updated a year ago is not evidence a road is open.
- **Seasons get extended.** An agent's "official site says polo ends mid-October" was now "through October" on the
  same official page. Re-read season-end claims; they move.

- **Agents in one run contradict each other on venue status** (New River Gorge 2026-10-15). Provenance
  flagged a restaurant "currently closed" from Trip.com while the eat scout had read its own live site with
  hours; nearbase then said "no weekend hours anywhere". **How to apply:** for every Open/Closed conflict,
  fetch the venue's own site first; one fetch settled four findings. Also check later-wave files for news
  (a fire) that refutes an earlier agent's "lunch stop".
- **Closure detail attributed to the closures page but taken from a place record** ("Polls Plateau closed").
  Ask a yes/no word-search fetch ("does 'Polls' appear?").
- **`fixedPrice: true` on an operator's "starting at" price** (BridgeWalk, ACE zipline). Not an official fee;
  weaken and drop the amount from proposedClaim.
- **"No source after year X" claims fall to CVB event systems.** A brewery whose domain failed had 2026
  event pages on the town's visitor-bureau calendar. A different business listed at the same street address in
  the current directory is the tell that a venue moved or closed.
- **Season-end claims for outfitters** often rest on an unread snippet; the cited blog index had no dates.
  An operator's own director quoted in press ("Gauley marks the close of the season") outranks it.

- **Same-name venue in the next town** (Shenandoah recheck): an official directory "Sal's Pizza" was the Crozet restaurant,
  not the Stanardsville one in the claim. Check the address on the page before counting it as a second source.
- **Lodging/press citations that name none of the venues.** A 2017 state-tourism article was cited for a Madison County
  winery list. Re-sourcing the venues one by one is cheaper than leaving the finding unverifiable.
- **"No schedule found" gaps go stale.** An operator site later showed a 2026 season (Endless Caverns, Mar 27-Nov 15).
  Re-read the operator's home page before confirming an absence.

- **Gap-fill passes (gorge-ridge-drive gaps, 2026-10-15):** scouts on a spent budget lean on undated TV pieces
  and state-tourism listings. Two failure shapes: a WV Tourism restaurant listing still "open except winter" for a
  place an OnlyInYourState editor's note says closed (Front Porch, Seneca Rocks); a "local TV report" that was
  from 2016. Fetch the TV page once for its posted date. Also: "the only X found" claims (only fuel on US-33)
  fall to one aggregator search; and the official site often settles listing conflicts in one fetch (Tony
  Packo's, Secret Sandwich Society, Pies & Pints locations page). An agent's "likely closed" can be understated:
  the NPS compendium said outright "closed on Mondays, Tuesdays".

- **Event-transport capacity pinned to the wrong service (Ryder Cup 2027, 2026-10-16).** A tender's
  "train-and-ride ~2,000/day" was attached to the Irish Rail shuttle train when it belonged to the Colbert
  service, which inverted the fallback advice. For any capacity figure, ask the fetch which station/mode it
  belongs to, and read two press reports of the same tender: they can disagree on mode (train vs bus).
- **"Official sources disagree" traps** often turn out to be press vs press; re-read each official page.
- **Old press dressed as current:** a 2024 radio piece (Ryanair capacity) and a Feb 2024 developer update
  ("under construction in 2026") cited without dates. Always get the article date before confirming.
- **Fare product renames:** Delta Basic Economy is now "Delta Main Basic"; agent seat-purchase rules
  ("from 30 days out") were not on any page. Check product names like brand names.
- **Booking-window findings are time-critical:** recompute the day arithmetic and flag any opening date
  within a week of the run in the reason.

- **Top-up pass lessons (Ryder Cup, 2026-10-17).** "Book early" traps miss the sale horizon: Irish Rail's own
  page says online tickets open only 90 days ahead, which changes the advice. For any advance-booking claim, look
  for a maximum booking window too. Golf "value" labels go stale as fees rise: directories (1golf, where2golf
  updated 2023) lag a dated 2026 magazine fee by 2-3x (Dooks). "Page showed no date" can be wrong; a re-read found
  2022 on the Clare Champion piece. Area claims ("Eyre Square is the nightlife hub") get flipped by the same guide,
  which put nightlife on Quay Street. A "from" fare band can sit below the route page's typical range; prefer the
  typical range.

- **Clare scout pass (Ryder Cup Clare, 2026-10-17).** Scouts skip the venue's own site and cite Michelin/aggregator
  hours: Homestead Cottage's own page dropped the Wednesday that Michelin listed. Fetch the venue's site first for
  hours. Official pages contradict themselves on season ends (Burren NP shuttle "end of August" and "end of
  September" on one page), which flips a "not running in September" trap. Old press read as current: a Feb 2022
  Clare Champion plan written in the present tense; a 2022 ferry sale dated "2023" by a blog. A "famous for" line
  can be history: the venue's own site now calls the Kilfenora barn a wedding venue. Policies the scout quotes ("No
  Wave, No Pay") may be absent from both the home and product pages.

- **Kerry leg (Ryder Cup, 2026-10-17).** Brand status for small restaurants: fetch the venue's own domain
  first. Two "guide favourites" had lapsed domains (one parked for sale, one 301 to an unrelated US shop) while
  aggregator lists still carried them; a venue site with a 2023 copyright and 2016-18 news is "unconfirmed", not
  "trading". "Named rail feed" claims: the official page can name a town in its intro but leave it out of the
  timetable table (Tralee). "Nearest Kerry town to Ballybunion" type claims can be wrong on their face (Ballybunion
  is itself a town). Award-winner lists: re-read the article; one name (Mulcahy's) came from a different snippet.
  Guide quotes soften on re-read ("worth it if you have a designated driver" became "only works with one").

- **Dated hotel-blog listicles carry closed venues (Dublin bookend, 2026-10-17).** A Clayton Hotels guide "posted
  22.1.26" listed The Living Room, which had closed on 6 Jan 2025. A guide's date is not proof that each venue is trading.
  Run a news-feed check for "<venue> closure" on every venue where that guide is the only recent source.
- **"Reported for sale" can be years old.** The Copper Face Jacks sale was March 2019 and was withdrawn in Nov 2019. Get the
  date of the sale report and look for later trading news before refuting.
- **Quotes attributed to the paper instead of the person quoted.** "The Irish Times reported it was effectively shelved"
  was actually a councillor quoted in the piece. Check who says it.
- **"Last warm-up" and "one of the few" superlatives** appear when the sources only say "a warm-up" or list the venue once.
- **"Closed, treat any guide that lists it as open with suspicion"** can miss a relocated exhibit (the Dead Zoo Lab at Collins
  Barracks). Look for a temporary home before confirming.

- **City-base pass (Ryder Cup Limerick, 2026-10-17).** Cross-check one part against another in the same run: the
  eat part listed Sean Collins & Sons as a pub-food option while the drink part had it closed since 2024 (a Jan 2026
  guide still listed it). Grep every venue named in a closure trap across all files. Other shapes: a council
  listing whose opening hours cover only Fri-Sun read as "drinks only midweek" (it may be shut); a press quote
  ("details coming soon") attached to a topic the article never mentions; a museum's official hours changed since
  the snippet (Foynes 10-17, not 09:30-18:00); "the one venue with trad every night" when a rival's own page also
  says every night; a concession price presented as the low end of an adult range; a derived per-bedroom figure
  written as "reported".

- **Transit/entry pass (Ryder Cup transit, 2026-10-17).** Government fees move between the press release and the live
  page: GOV.UK's Nov 2025 news said ETA GBP 16, the live gov.uk/eta page said GBP 20. Always read the live service page
  for a fee, not the launch release. Quoted guidance lines ("cannot transit airside to Ireland") were not in the PDF
  cited; read the PDF via the saved-path fallback and search it. Off-peak rail notes on Irish Rail fare charts list the
  routes they cover (Portlaoise, Cork-Tralee), not every route on the chart. Agents re-carry wording an earlier
  verifier already corrected (Delta "Basic Economy" 30-day seat rule): grep the head-start lads-verifier.json first.
  Travel-card comparisons: check the agent's own sources for issuers it left out (DealsPoints named Wells Fargo).
  Event products sell out between runs (The Green, Ticket+): re-read the product page for "sold out".

- **Galway pass (Ryder Cup Galway, 2026-10-17).** "Closed" traps can be stale the other way: a scout listed Electric
  nightclub as closed (2021) while it had reopened in March 2024 and was listing 2026 nights. Search "<venue> reopen" too.
  Undated receivership/sale snippets are often a decade old (Crane Bar sale was 2013). Seasonal bus products presented as
  standing services (Expressway X51 is a summer service). Retired brands carried as trading (GoBus folded into Citylink
  2024; FreeNow now "Freenow by Lyft"). Official opening-times pages beat the scout's own "official" snippet, which can be
  the winter or old homepage line (Kylemore). Galway Bay FM article ids date stories: ~101-102k is 2021, ~158k March 2024,
  ~220k May 2026; use them when a snippet has no date. A 2014 press release cited as current booking terms (Aniar tickets).

- **Snippet-only verdicts need a read pass (Galway recheck, 2026-10-17).** Reading the pages flipped ~40% of the
  snippet verdicts. Shapes: timetable times off by minutes (08:52 vs 08:40) and an "evening example" train no longer
  in the data; guide journey times wrong against the data (923 "2 h" is 1h30; Cliffs "1h30-2h" is 1h47-2h21); counts
  differ between operator route page and dated data (12 vs 14); a range top called "not found" was on the official
  chart in text (Irish Rail band tables). A sports-bar page an earlier verifier cited did not name the venue at all
  (McGettigan's). Operator product pages lag the landing page: the Galway City ferry page announced the 2027 season
  while the product page still showed 2026. Restaurant domains lapse to unrelated content (oscarsbistro.ie).
  **How to apply:** in a recheck, read dated timetable data (bustimes shows the NTA data date and range) before
  trusting any time, and read the venue's own domain for every brand-status line.

- **Trip-week conditions pass (2026-10-21).** Forecast data was exact; errors sat in what agents derived from it:
  a "4 to 6 degrees cooler" gap that the two grids show as 3 to 4 (recompute every derived difference), a short-range
  AFD aviation fog remark stretched to the week, and "plan says X" discrepancies already fixed in the plan file (grep
  the plan before confirming). Burn rules: an agency's "burning prohibited 7 am to 5 pm" became "a fire pit is legal
  only 5 pm to 7 am", but state code (WV 20-3-5(b)(1)) exempts small attended warmth/cooking fires; read the statute
  for exemptions. Hunting summaries: "firearm seasons don't start until X" can be wrong when selected-county gun
  seasons run earlier on the same page; a deer-only page cannot carry "only bowhunters this week".

- **Dated re-check of a live page (markets, 2026-11-10).** "MATCHES" findings read from official pages held almost
  without exception; the faults sat at the edges. Shapes: an inference added to a true date ("the only option open
  after X"); an official page giving two first-day times (text vs calendar row), so ask the fetch for both; a site
  footer copyright company read as the operator when the city permit names another firm (report both, name neither
  on a page); a claim bundling a read official page with unread press details (confirm only the read half via
  proposedClaim). Also diff the live data file's OTHER lines against each confirmed change: a newly confirmed closed
  day broke a route line ("all four open Nov 20 to Dec 24") and a city-guide line that no finding mentioned.
- **Security incidents and breaking news.** Read two independent outlets plus the city's own portal before any
  verdict. Casualty counts differ by hour and by whether the suspect is counted, and a headline can change while the
  URL slug keeps the early wording: quote each figure with outlet, date and who is cited, and carry no motive beyond
  what an official is quoted saying. Then look for the city's dated notice on what changes for visitors (barriers,
  closures, mourning dates); that, not the incident, is the traveller-facing fact.

- **Sale and promo refreshes (holiday deals, 2026-11-10).** A sale's headline ceiling moves between the launch
  release and the live page (trade press and the brand page disagreed; the page's own promo link carried a dated
  variant code). Treat it as "reported two ways" with each figure tied to its source and read date, never a swap.
  "Black Friday 2026 will kick off on <date>" on a brand page is the calendar date, not proof of when sale fares
  open; agents read it as a booking start. A UK agency's book-by date was carried as the end date of the US offer:
  check the market of every second source. Brand pages for live sales often print NO dated terms at all (only a
  title year and an unrelated card offer's end date): say so rather than borrow a date. A parent's package arm
  can have a live sale while the flight page says "coming" (airline vs holidays brand). Agents' brand-status
  lines rest on one search ("merger?") and miss distress news: run a dated news-feed query per at-risk brand
  for restructuring, creditors, bankruptcy and takeover, and report "operating, under watch" with the dates.
  Agents' notes can understate their own source ("stay dates not given" when the article gives them).
- **proposedClaim cannot carry "up to $X".** The range check needs a digit before "to", so a single headline
  amount fails; write "the ceiling printed on the page" or a true two-figure range ("$A to $B").

- **Dated-event calendars (calendar-2027, 2026-11-10).** Findings read on an organiser's page held every time (15 of 15
  sampled); the faults sat in press-sourced rows and in what the claim left out. Shapes: a cited "second source" that
  prints no date at all (Golf.com for the Masters: only the application window), so ask every cited page "does it print
  the event date?" before counting it; an article published on opening day cited for something "that happened" the day
  after (an airline's first arrival: it was a schedule); an organiser and its venue operator giving different first days
  (ausopen.com banner vs Melbourne Park), and an official page with two statuses for one ballot (LTA): report both,
  never pick; a multi-day opening whose first day is in other towns (Liepaja's Friday events are in Kuldiga), which only
  the event detail page shows; a "play starts in <city>" line inferred from the venue list when the release names the
  phase but not the ground; "week of <date>" labels with no weekdays on an NPS timeline (propose "late April", not a day).
  Recompute every weekday from 1 January and Easter by formula first: it costs no calls and all 66 were right.
- **A fetch can garble a Wikipedia stage table** (dates returned as 1 to 9 Aug, equal to the stage numbers, against the
  infobox's 30 Jul to 7 Aug). Ask for the infobox dates too and treat a date column that mirrors the row numbers as an artefact.
- **Budget on a "read it yourself" brief:** 45 of 60 calls went on ten press-only rows and five conflicts, leaving 26 of 66
  findings unopened. Before fetching a second press page, check its search snippet shows the date; three reads returned
  no date (WRDW, Golf.com, a truncated Cycling Weekly). Venue and host-committee pages (SoFi Stadium for the Super Bowl)
  carry dates when the league page will not render.
- **Second pass on a dated calendar (calendar-2027 pass 2, 2026-11-10).** "Not yet announced" and "no ticket
  information" findings are the ones that were wrong, not the dated ones. Shapes: the researcher read last year's
  date notice and never opened the organiser's homepage, which carried "registration for next year is open" with
  the date in the linked news item (a marathon); the researcher read a years-old dates announcement and reported
  "no ticket information", while the organiser's newest news item had opened ticket sales two months earlier (an
  art exhibition). **How to apply:** for every "not yet announced" or "no tickets yet" finding, fetch the
  organiser's homepage and its newest news item, not the page the researcher cited. Other shapes: an article dated
  the day before an event cited for the event having ended; a "styled as the official site" trap where the agency
  page was describing the government site as official; an inference sentence riding on true dates ("the Pope is
  expected to attend", "a trip has to sit in that span"); "tickets are on sale" where the page shows Buy links plus
  a waitlist. Organisers often give an opening date only as a countdown ("365 days to the opening" in a dated news
  item): compute it and say it is computed. A tourism board's event overview can lift a whole "secondary only"
  list in one fetch.
- **Refuted vs weakened when the verifier finds the real date.** If a "not yet announced" finding is wrong, mark it
  refuted (its value field has null dates that must not render) and put the correct row, with where it was read,
  in the reason and in the handback so the orchestrator can add a finding.

- **Event-ticket runs re-verified a month later (Rugby World Cup, 2026-11-10).** An official page's "every match
  is available" line can belong to the hospitality block, not the standard sale: ask the fetch which block or
  heading each sentence sits under. New official seller classes appear between waves (a second list of
  "official hospitality agents" was announced six days before the verify): fetch the organiser's newest news
  ids before confirming any "sold only by" or "only official if on list X" claim. Infrastructure opens between
  research and verify (a second city airport broke "one airport per host city"). A hotel-data release's
  year-on-year percentages were pinned to the wrong city; ask which market each figure belongs to. A same-day
  agent read of a seller landing page missed a third product tier. "Guides disagree on which venue" was one
  site at two dates (old tenant closed, new one moved in): search "<venue> closed" before keeping the trap.
  Route tables list a city without saying nonstop (a JFK flight ran via Auckland). Card "lowest fee with a
  route to X" lines miss a no-fee card in the agent's own list. Award ranges: the low end came from an undated
  chart aggregator and the "conflicting" figure was another cabin's price; the airline's own chart settled both.
- **proposedClaim cannot carry "under AUD 100" or a set fare** either; write the pair as a range or point to
  "the rate printed on the page".

- **Dated venue-event runs re-verified days later (midwest-local, 2026-11-16).** Events read from venue/team pages held
  almost without exception (about 300 re-read, none wrong on date or venue); the work is in what moved. Shapes: (1) a run
  verified five days late has a block of expired rows (Nov 13-15 here, ~60 findings): mark them refuted "expired" without
  spending calls; (2) "opponent not printed" rows (Bucks) resolve on the league team page, so weaken with the opponent;
  (3) a snapshot of sold-out nights or cancelled listings widens or shrinks between runs (Holiday Nights added Dec 4; a
  cancelled Turner Hall show was removed from the calendar), so re-read and restate "as of <date>"; (4) light-show claims
  written as a date range hide closed nights that the FAQ lists (ZooLights, Arboretum, Cincinnati Zoo, Carmel market): ask
  the fetch for closed dates every time; (5) a cited "holidays" curation page can print no dates at all (CSO), so ask
  "does this page print the date?" before confirming. Wikidata identity checks via one SPARQL call per part catch:
  QIDs for the convention centre not the hall (DeVos Place vs Performance Hall), a company not a venue (Second City,
  Quincy Mine), an island not the gardens, a submarine not its museum, and entities with no P625 at all (Fisher Theatre,
  GR Downtown Market, DeVos Place Performance Hall), which a QID-driven pin will silently drop. Two parts of one run can
  pin the same venue to different QIDs; grep venueWikidata against the places part.

- **Organiser-page 2027 calendars (bucket-list-2027, 2026-11-17).** 131 of 146 held; all 15 weakened were at the edges, none
  on a date. Shapes: (1) "ticket status not shown" where the page prints ON SALE (NHL Winter Classic, NBA All-Star fan events):
  always ask the fetch for sale text, not just dates; (2) a comparative line not in the source ("a week later than 2026" for
  the TT; "two days for the first time" where the page says "first and only time"); (3) an organiser headline vs its own
  embedded social post (Balloon Fiesta 2-10 vs 2-11 Oct): the FAQ future-dates list settles it; (4) a timetable detail
  misread (Palio tratta "midday" where the page prints ore 9,00 ca.); (5) superlatives against the same calendar ("only Asian
  round in the second half" with Azerbaijan and Turkiye on the list); (6) snippet-only secondaries riding on a confirmed date
  (Daytona Speedweeks start, on-sale date); (7) a venue's own schedule page outranking the governing body's (MCG names the
  150th Test opponent and says the ballot has closed; Cricket Australia's page names neither); (8) postponement/relocation
  rows carry "pending FIFA / FIA approval" that press summaries drop: look for the approval line before confirming new dates.
  Fixed-rule and Easter-cycle dates computed by the agents were right in every case (Rosenmontag, Mardi Gras, Orthodox Easter,
  Up Helly Aa, Guelaguetza, Palio, Naadam, Gion, Nebuta): check the arithmetic first, it costs nothing.

- **Aggregator fare histories (midwest-fares, 2026-11-23 to 12-01).** Every KAYAK typical range, monthly median, booking
  window and hub share held on re-read (about 160 figures, none wrong), and every RatePunk monthly-table figure held even after
  the table's data stamp advanced. What moved: RatePunk's 'Regular price: $a - $b' line is LIVE and changed on 20 of 20 pages
  within a day while the table stayed stamped; any band whose bound is that line is weakened (fare-grr-010, -040). KAYAK
  'shortest listed itinerary' durations are rotating deal listings (changed on 3 of 3), so strip them and keep hub averages.
  A 'about 26% below' saving attributed to a press report that printed a dollar figure; a 'Wizz Air base' where Wikipedia says
  focus city; '2 weekly' read as '4 weekly' on an aeroroutes post. **How to apply:** for fare runs, ask the fetch for the
  typical range, the 12-month average and the full month table in one call per page; treat RatePunk's regular range as a
  dated reading, never a bound; recompute every 'X to Y weeks' summary from the per-route pages.

- **Travel Tuesday re-verify of a Black Friday run (holiday deals, 2026-12-01, eight days after the research).** Of 48
  findings, 19 weakened and 1 refuted, and almost none of the weakenings were research errors: the facts moved. Shapes:
  (1) cruise headline figures changed on every read (Royal Caribbean $950/$100 -> $900/$100 -> $1,000/$250; Celebrity
  $1,000 -> $900 -> $1,200), so a cruise sale entry needs the read date beside every amount; (2) "no 2026 sale announced"
  findings for airlines are only true for the day; six of ten brands launched between Nov 27 and Dec 1 (Delta Nov 30,
  Allegiant Nov 30, Alaska Nov 27, American Nov 27, Frontier Nov 27 and Dec 1, Southwest's Cyber Sale) and must be
  re-checked on the day the page renders; (3) the sale lives on a sub-page the agent did not open (Southwest
  /special-offers/flight-deals/, not /deals/; Alaska's post under /company/, not the 'sale' tag listing; Allegiant's
  newsroom, while its preview page still showed last year's terms): for any "no sale" finding, open the brand's
  newsroom and its offers sub-pages, not only the page the researcher cited; (4) relaunched sales rename their codes and
  terms (JetBlue Vacations BLACKFRIDAY tiers became CYBERDEALS tiers, book-by moved 11/29 -> 12/7, deposit $99 -> $49);
  (5) a brand's page can carry two book-by dates by region (Hilton: Dec 1 everywhere except Asia Pacific Jan 12, 2027);
  (6) a trade-press window carried as bookBy gets overtaken when the brand page later prints its own (Contiki 'Ends
  December 1' vs TMR's Dec 4); (7) a 'next check' date in a finding's notes (Interrail, Nov 25) is a flag to re-read
  first. Verdict rule used: terms changed = weakened with today's wording; offer past its own end = refuted "ended".

- **Framework fix pass (Rome, 2026-12-28/29, 17 searches + 25 fetches for 48 findings, every one a real verdict).**
  Official fare and hours pages held without exception (ATAC, Trenitalia, Vatican Museums, STR quarterly ADR, fixed taxi
  fares, Irish Rugby, organiser pages); the faults sat in third-party tables, derived arithmetic and date-bound prices.
  Shapes: (1) **a per-type fee table copied from a third-party blog was wrong on 3 of 8 rows** (tourist tax 2-star, 4-star,
  agriturismi); always read the delibera itself, the PDF reads via the saved-file fallback; (2) **halving-then-multiplying
  slips**: half of 163 times five was written as 457 (is 407.50), so recompute every tier floor and ceiling by hand, it costs
  nothing; (3) **a derived floor "set a notch higher" by judgment** is not a derivation, weaken it back to the arithmetic;
  (4) **an attraction price with an announced change date**: the Colosseum publishes a visitor regulation "in force from
  1 March 2027" with new prices, so a confirmed 2026 price needs "through <date>" beside it; search for "regolamento in
  vigore dal" / press on "nuove tariffe" for any state site before confirming a ticket price for a next-year framework;
  (5) **two domain-restricted search summaries of the same PDF extracted different figures**: a search summary of an unread
  PDF is never a price source, only a flag; (6) "not yet published" timetables publish between research and verify (the
  2027 Colosseum calendar appeared within a day), so re-search before carrying the gap forward; (7) a "two of three sources
  say X" line where the two pages read say nothing of the kind (aperitivo buffet "is the exception"); (8) statutory holiday
  lists: check for newly created holidays (Italy's 4 October, Law 151/2025); (9) RatePunk's live band had moved again
  ($512-1,315 -> $614-1,664) and KAYAK's own page contradicts itself on nonstop carriers, so name carriers from the FAQ
  only with "the page says". Easter and every weekday recomputed from 1 January: all 60-odd dates in the two files held.

- **Framework fix pass, Iceland (2026-12-28/29, 64 findings, 21 searches + ~41 fetches, every one a real verdict).**
  Official-page RECHECKs (USNO, Vegagerdin, Visit Iceland, organiser pages) held every time; the 19 weakenings sat
  at the edges. Shapes: (1) **a bill's start date moves in committee**: the researcher carried the consultation
  draft's 1 May 2027; thingskjol 633 and 661 moved it to 1 Sept then 1 Nov 2027. For any "proposed from <date>"
  trap, search the parliament's nefndaralit/breytingartillaga before confirming the date. (2) **My own correction
  was wrong**: 2025 press said the cruise infrastructure fee was ISK 2,500; the 2026 law cut it to 1,600 and PwC
  (reviewed Jun 2026) had it right. Before overruling a tax figure with press, check the figure's year against the
  law's year (Skattabreytingar a arinu <year> pages). (3) **Tourist Board provisional occupancy figures get revised**
  between monthly PDFs (Dec 2025 45.1 -> 45.3, Jan 2026 42.4 -> 43.0): cite the latest table and its edition.
  (4) **"Not yet published" dates**: the marathon's 2027 date was on the organiser's race site (rmi.is), not the
  umbrella site the researcher read (reykjaviksport.is); the same organiser can have two domains. (5) **A split
  claim can be a fragment** ("8% nationally in June 2025) so rooms...") after the orchestrator's 600-char split:
  read every "b" part for a sentence that cannot render. (6) **An alert dated in the future** (Safetravel heading
  30 Dec read on 28 Dec) is the forecast day, not an issued date; reword as "a warning for <date>". (7) **Group-only
  rates read as the floor** (Blue Lagoon ISK 10,500 is an 11+ adult summer-slot rate); and the next year's rate card
  often exists at the same path pattern: read it when datedUntil is days away. (8) A per-km fee "took effect at the
  turn of 2025" (PwC) meant 1 Jan 2026; read the ministry release for the actual date. (9) "Five-day shutdown" for
  Easter overstated the law (shops must close Good Friday and Easter Sunday only; Holy Saturday trades). (10) A
  "unserviced road" claim with no official source was "closed in winter" in guides; do not upgrade one to the other.
  (11) Lines like "service charge included", "tip jars", "drivers do not sell tickets" rode on pages that only say
  "tipping not expected" / "drivers do not carry change (Reykjanesbaer)"; ask the fetch for each sentence.
- **The 5-hour cap mid-run (again):** writing the file at the cap with every unopened finding marked
  "not checked: usage limit" and then re-opening them after the reset worked; the coordinator resumed me with the
  partial file on disk. Keep writing the partial file the moment the cap hits.

- **Framework fix pass with a dated-step trap (Spain, 2026-12-28/29, 54 findings: 41 confirmed, 13 weakened).** Agent
  readings of official pages held throughout (AEMET normals, BOE holiday annex, INE, Numbeo, KAYAK, Ara, Sagrada Familia
  prices, Park Guell); the faults were omitted dated steps and stale lists. Shapes: (1) a tax or fare true today but
  already superseded for the trip year: Barcelona's tourist-tax surcharge steps up every 1 April (ordinance table) and TMB
  fares change every 1 January (the 2027 page is live in December), so ask "when does the next step land?" for every fee;
  (2) an official page carrying a stale template line ("temporarily closed to the public" on the Sagrada Familia tickets
  page; the dated notice was October 2020): check the home page's dated news before any closure wording; (3) a
  next-year fares page with a typo'd year ("its price for 2026 is 6.15" on the 2027 page): publish the pair as a span;
  (4) a closure-protocol park list carried from press after the council reformed it (Retiro, June 2026): search
  "<protocol> cambia/relaja" for the year; (5) "wettest month by rain days" read off one column when another month is
  higher (Madrid May 7.3 vs October 6.9): recompute superlatives from the full table; (6) a climatology summary inverted
  ("favours the Alboran coast" where the page calls it the cloudiest); (7) an organiser's on-sale date confused with a
  sibling product's (Primavera Pro accreditations vs festival tickets); (8) an aggregator's stated cheapest dorm figure
  that is really a private-room price (Hostelworld). Write proposedClaims as "EUR a to b (2026-27 to 2027-28 rates)"
  pairs to carry two dated fixed fees past the point-price check.

- **Framework fix pass, Australia (2026-12-30, 71 findings: 45 confirmed, 26 weakened, 17 searches + ~44 fetches, every
  one a real verdict).** Official pages held throughout; the errors were stale third-party tables and misread climate
  superlatives. Shapes: (1) **an operator's annual rate card expires on a fixed date** (BridgeClimb 1 April to 31 March):
  the agent's band mixed two climb types off the expired card; read the current card PDF via the saved-file fallback and
  note the next card's start date beside any derived total. (2) **A government fare freeze does not cover a privately set
  fee**: Opal fares froze (July 2026) but the Airport Link station access fee rose, and Transport NSW prints the old figure
  in its 2026 brochure and the new one on its live airport page; carry both, name the setter. (3) **Climate superlatives
  misread off the agent's own table** ("September the driest" where October is lower; "February the wettest" where June is
  higher; "cloudiest" pinned to the wettest months): recompute every "driest/wettest/cloudiest" from the full table, it
  costs nothing. (4) **A sports body can print an impossible weekday** (AFL "Sunday 30 August 2027", a Monday): when the
  computus/weekday check fails against an official page, weaken to the weekend rather than pick a day. (5) **"Not published"
  claims about a sibling page** (Australian Open main-draw start was on the ticket FAQ, not the venue page; the Sydney
  Festival span was in the launch press, not the homepage): search once before confirming an absence. (6) **An event
  homepage updates between research and verify** (Vivid's "first look at the 2027 lineup" appeared within a day): re-read
  before carrying "programme not yet published". (7) **Press "pencilled in" dates** (NRL Grand Final) ride into findings as
  fixtures; ask whether a venue is secured. (8) **Holiday-rule misapplications across years**: NSW adds an Anzac Day
  substitute only for a Sunday (2027), not a Saturday (2026); check the rule's weekday condition for each year named.
  (9) Hostelworld's first page shows half the listings; the "lowest private" on page one is not the city floor.

- **Framework fix pass, Prague and Dresden (2026-12-30, 65 findings: 51 confirmed, 14 weakened, 14 searches + 38 fetches).**
  Official fare, price and organiser pages held every time (DPP, DVB 2027, SKD, Praha 1 stay fee, Taiko markets,
  festival.cz, RunCzech, CZSO, Dampfschifffahrt, Numbeo rows, KAYAK, ECB); the faults sat in dates and details.
  Shapes: (1) **a researcher's "day numbers repeat last year's, maybe a placeholder" flag was itself wrong**: the
  prior year ran 15-18 Oct, and 14-17 Oct in the new year is the same Thu-Sun slot. Before confirming a "repeat
  dates" suspicion, compute the weekday of both years; a festival keeps its weekday, not its day number. (2) **An
  official site's language versions disagree** (hrad.cz: the English hours page garbles winter hours to 17:00; the
  rules PDF and the JP/CN pages give 16:00 and a 1 November garden closure). A domain-restricted search surfaces
  the other language versions; report the disagreement. (3) Guide-sourced cut-off dates (13 Nov garden closure)
  masquerade as official when the official page could not be fetched; weaken to the official page's date.
  (4) Opening-day details drift (26 Nov 16:00 vs the city tender's 25 Nov 16:30): read the organiser's tender or
  press text for the first day, not a rail-company listing. (5) A luxury-segment ADR figure appeared in a claim
  that cited three pages none of which carried it: ask each hotel-market page for the segment figure by name.
  (6) A consumer-law claim bundled three sources' clauses under the central bank's page (opening-hours clock,
  machine window); ask the official page for each clause. (7) Partner/sponsored press (expats.cz + an exchange
  office) is fine for general advice; strip its promotional lines and do not upgrade "investigators linked
  incidents near X" to "police-reported losses cluster at X". (8) A decree's scope can be widened by a later
  amendment (Prague pyrotechnics 12/2026 -> 20/2026): quote both dates.

- **Bucket-list refresh pass (bucket-list-2027 refresh, 2026-12-30/31, 34 findings: 21 confirmed, 12 weakened, 1 refuted,
  21 searches + 30 fetches).** Every date held (weekday arithmetic first, all 30-odd right). **Nine of 34 findings said
  "the organiser prints no 2027 dates" and were wrong**: the researcher read the organiser's HOME page, which carried a
  poster image or a sign-up prompt, while the date sat on the organiser's own blog post, event listing, plan/FAQ page,
  ticketing company or dated news item (Sundance blog, Festkomitee event listing, Visit Valencia programme page,
  Stagecoach /plan/, usopen.org news article, essence.com 2027 page, Daytona event page, AfrikaBurn ticket site,
  amsterdam.nl). **How to apply:** for every "expected (organiser prints none)" or "not-announced" row, run ONE
  WebSearch restricted with `allowed_domains` to the organiser's domain(s) plus its promoter or ticketing arm
  (goldenvoice.com for Stagecoach, ticketmaster.com.mx for OCESA festivals) and the host city's .gov; it flipped the
  status on nine rows for nine calls. A "not-announced" row that is actually announced is **refuted**, not weakened
  (its null dates must not render); put the full corrected row in the reason. Other shapes: a ticket-sale schedule
  copied with the wrong times and periods (Machu Picchu: citadel at noon, trail at 9:00, Aug-Dec on 25 not 24 Dec),
  so re-read every row of a schedule table; a computed end date (Harbin 28 Feb) where the previous season closed
  early in a thaw, so search "<event> closes" for last season before accepting a season-length estimate; a city
  tourism site printing weekdays without the year ("Tuesday 13th to Sunday 18th April"), which the weekday check
  pins to the year; two pages of one organiser disagreeing on ticket status (Cologne grandstands), report both.

- **Framework fix pass, Munich (2026-12-30/31, 64 findings: 46 confirmed, 18 weakened, 6 searches + 52 fetches, every one a
  real verdict).** Organiser and official pages (oktoberfest.de barometer, reservations, opening times; muenchen.de highlights,
  holidays, MVV portal; city beer-price PDF; DWD normals; Open Data CSV; DFB/Bundesliga; palace fee pages; bahn.de) held
  throughout; every weakening was an edge or a count. Shapes: (1) **"X of N fall on weekends" counts** were wrong (5, not 3):
  recount every tally from the list the agent itself printed. (2) **Month rankings** ("fourth-highest", "lowest outside
  Jan-Feb") were off by one against the CSV the agent read; re-sort the series. (3) **"No charge" claims hide small fees**: the
  reservation page adds postage and a per-person lump sum; the Nockherberg "admission while seats last" is a paid ticket.
  (4) **A location attached to an event from general knowledge** (stand concert "at the Bavaria") that neither cited page
  states. (5) **A 2025 table inside a 2026 article** (IN Muenchen's Hendl list) carried as 2026 figures. (6) **A span whose
  top excludes the outlier tent** (alcohol-free beer 16.80 vs Kufflers 18.40): read the whole PDF column. (7) **"Same product,
  same price for one or a group"** was wrong; MVV day tickets come in single and group versions, and the official fare PDF
  (read via the saved-file fallback) settles a "gap" the agent could not render. (8) **Crowdsourced taxi rates vs the city
  ordinance**: Numbeo's low matched the regulated km rate exactly; its high needs waiting time. Fetch the municipal tariff
  ordinance once. (9) **Cheapflights figures move daily and the page prints two averages**; KAYAK held exactly, so label the
  Cheapflights half as a dated reading. (10) **A derived ceiling nudged up "to leave room"** (1,783 published as 1,810) is
  the Rome judgment-notch shape again; recompute and publish the arithmetic. (11) A costs agent's `fixedPrice: true` on an
  exchange-rate band is harmless but wrong; note it. The 5-hour cap hit again after ~50 fetches; the skeleton-first file let
  the coordinator resume me with one message.

- **Ten-agent destination run, researched mode (brazil-march-2027, 2026-12-29 to 12-31, 293 findings; 36 searches + ~75
  fetches gave about 190 a real verdict).** Official pages and Wikidata held throughout (every one of 60-odd QID coordinates
  exact; every official price); the faults were cross-file contradictions, dates off by one, and stale venue lists. Shapes:
  (1) **two findings in one file contradict each other** (SDU cap "6.5 million" in fly-002, "5 million" in fly-003): grep a
  figure across the file before confirming either. (2) **A notes field can carry a wrong fact the claim does not** ("two hours
  ahead" for Rio vs Chicago; it is three until the US clock change): read notes, not only claims, and weaken with the
  correct line. (3) **Fare-rise dates off by one day** (ferry "8 February" for a Monday 9 February rise): the article's own
  date settles it. (4) **"The only bairro with a no-change ride"** when the shared track gives four others the same ride:
  check "only" claims against the network page. (5) **Wikivoyage club and bar lists** carried as current: in one city three
  of eight named clubs were closed, renamed or moved (prov file had already found it); weaken the scout line to drop names
  and point at the closures findings. (6) **A venue "operating" because it has a Wikidata record**: AquaRio had Dec 2026
  news, the Ferris wheel had none in a year of headlines; say "status unconfirmed" for the silent one. (7) **Works notices
  change a place's shape** (Feira de Sao Cristovao requalification from Sept 2026): a news-feed check per headline venue finds
  them. (8) **A toll amount from April press** when the operator's tariff has been re-set by court order since; weaken to
  "read the operator's page" for any litigated fee. (9) **Mode-of-transport claims riding on a 2026 schedule** for a March
  2027 trip (UA 844 timing): confirm the pattern, say the 2027 schedule is unpublished. (10) **A provenance trap that the
  verifier can resolve** (Quitandinha: Sesc centre is live, Wikivoyage's "condominiums only" is stale) should be confirmed
  with the resolution in the reason so the architect can print one version. Calendar arithmetic (Carnival 2026 and 2027,
  Ash Wednesday, the 7 March final, the 14 March clock change) was right in every finding; check it first, it is free.
  Founder flags found in verification but missing from every finding: Angra dos Reis's Ilha Grande visitor fee (2026),
  Priscilla at Circo Voador on 12 March 2027 inside the window, the city's beach "Tolerancia Zero" operation from 13 Dec 2026.

Related: [[source-access-notes]]
