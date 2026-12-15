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

- **Two-month-old researched run re-verified (eclipse-2027-spain, 2026-12-14/15): 126 confirmed, 36 weakened, 0 refuted,
  4 unverifiable.** Nothing on the eclipse geometry or official dates moved; the weakenings were currency and overstatement.
  Shapes: (1) **Numbeo crowdsourced ranges drift within two months** (meal, beer, transit components all narrowed), so every
  daily budget summed from them (shoestring/mid/comfort) has to be re-summed from the live components and the new bounds put
  in proposedClaim; (2) **INE provisional months get revised** when the next release lands (ADR by tourist point), so a hotel
  price finding read in October is wrong by a few euros in December: re-read with `?nult=6` and restate; (3) a press
  "definitive approval" headline for a city STR rule was the council's "initial approval" on its own page: read the municipal
  notice, not the headline; (4) **a government launch target carried as a date** (ETIAS "late 2026") after the Commission
  dropped it: for any EU/UK border system, run a dated news search before confirming the start; (5) a transport closure
  that lengthened between research and verify (Algeciras rail line, now to autumn 2027): re-read the infrastructure
  operator's latest corridor notice; (6) a route list extended past the airport's own schedule (Gibraltar "flights from
  Morocco and Birmingham" when the airport lists UK routes only); (7) a precedent figure attributed to the wrong article and
  "seven regions" where the DGT note says three: re-read the press note for every number in a trap; (8) a cited page that
  does not list the place the finding is about (a city guide cited for a quarter it names only in passing); (9) tourist
  advice stated as official when only travel blogs carry it (the rosemary-sprig ruse) and an office/phone line absent from the
  service's current official page (SATE Seville): say "guides report" and "not confirmed on a current official page";
  (10) tipping norms overstated against a dated guide ("5-10%" where the guide says a few euros and over 10% is absurd);
  (11) an eclipse "unprecedented" paraphrase and a percentage spread written as one figure (time-022): a range of
  percentages is still a range and satisfies the point-price rule. A cited reference source can be retired outright (CIA
  World Factbook, Feb 2026): check that the source still exists before judging the claim.

Related: [[source-access-notes]]
