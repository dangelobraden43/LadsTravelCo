---
name: source-access-notes
description: Which sites fetch cleanly, block, or redirect for verification; how to classify common travel sources
metadata:
  type: reference
---

- **403 on WebFetch:** cbc.ca news articles AND cbc.ca/lite, all of vancouver.ca (parks pages too,
  not just news-calendar), plus the contract's known Reddit, Yelp and Tripadvisor blocks. Don't
  spend a verification call on them; use Wikipedia or a press mirror, or mark unverifiable.
- **Dead ends seen:** grousemountain.com/getting-here (404), siegelsbagels.com/visit-us/ (404),
  thetempleton.ca (expired TLS cert). Venue home pages usually give address and hours in one fetch.
- **guide.michelin.com restaurant pages fetch cleanly** and give distinction, edition year, address.
- **theworlds50best.com redirects (301) to the50.com.** Fetch the50.com directly to save a call.
- **vancouvertourism.org is an independent site, NOT Destination Vancouver.** It says so itself.
  Classify it as `aggregator`. The official board is destinationvancouver.com.
- **Fetch cleanly and are authoritative:** translink.ca fares, grousemountain.com (admission,
  Grind FAQ, download ticket), capbridge.com tickets-and-hours (hours and promos, but no prices;
  the shop portal 403s), vanartgallery.bc.ca/visit, moa.ubc.ca/visit, www2.gov.bc.ca PST pages,
  mtseymour.ca, bcparks.ca, dailyhive.com, en.wikipedia.org (gives decimal coordinates).
- **US parks (Pictured Rocks run, 2026-10-06):** nps.gov park pages and news releases fetch cleanly
  and settle most findings (directions, fees, camping, backcountry, hikes, winter-road-closures,
  au-sable, kayak-tours, boat-tour, shuttle-service). Wikidata `wbgetentities` takes up to ~50
  pipe-separated IDs in one call and returns P625 coordinates. Recreation.gov HTML is a JS shell,
  but `recreation.gov/api/ticket/facility/<id>` and `/api/camps/campgrounds/<id>` return data.
  legislature.mi.gov MCL pages, numbeo.com, livingcost.org, bankrate.com press releases,
  mackinacbridge.org, sawyerairport.com, altranbus.com, munising.org, michigan.org events all fetch.
- **travelthemitten.com: expired TLS certificate** (fetch fails). Use the NPS stats page instead.
- **WebFetch refuses long verbatim quotes.** Ask targeted yes/no or "quote the X field" questions;
  a "reproduce the full entry" prompt wastes a call.
- **One official page often settles several findings.** Group findings by the page that settles
  them before spending calls.

- **European markets run (2026-10-06):** dresden.de returned 503 on every path all day (whole host);
  prague.eu timed out (504) but kudyznudy.cz (CzechTourism) fetches and lists Prague market dates.
  404s: int.bahn.de/en/faq/deutschlandticket-cost-new, munich-airport.com/by-s-bahn-263075,
  wienmuseum.at/en/visit. aviacionline.com/?p= short links land on the home page, not the article.
- **Fetch cleanly and settle a lot:** aeroroutes.com schedule-filing articles (frequency and date
  ranges per route), salzburg.info ÖBB page (Railjet times), oebb.at Baustelleninformation pages,
  official market sites (christkindlmarkt.at, .co.at, christkindlesmarkt.de/en, koelnerweihnachtsmarkt.com,
  bs.ch, noel-colmar.com practical, plaisirsdhiver.be/en, adventbazilika.hu), oesterreich.gv.at,
  wien.gv.at, praha1.cz, numbeo.com, vienna.at, novinky.cz, travelbook.de, nau.ch, riga.lv, govilnius.lt.
- **Budget planning:** about 175 findings for 72 calls means checking roughly a third. Spend first on
  official date pages (one fetch confirms several findings) and money; scout praise lines are last.

- **Markets pass 2 (2026-10-06):** striezelmarkt.dresden.de is 503 too (whole dresden.de family down).
  403: travel.state.gov country pages, lechotouristique.com. lonelyplanet.com articles return nav only.
  404: mvv-muenchen.de/en/tickets-and-fares/... day-ticket path (search summaries of mvv pages work).
- **PDFs: WebFetch often says "binary, cannot read" but saves the file under tool-results.** Read that
  saved path with the Read tool: it parses the PDF for free (Nuremberg press release, Bund der
  Steuerzahler Bettensteuer table). Saves a call and beats the fetch summary.
- **One listicle read settles many scout lines.** timeout.com/europe/.../best-christmas-markets-in-europe
  fetched in full with ranks and per-entry details; ask for every entry's rank plus specific words.
- **Wikidata P31 settles "which of these duplicates is the square"** (metro station vs tram stop vs
  square) and exposes disambiguation pages posing as place items. Add P31 to every bulk SPARQL.

- **Wikidata coordinates in bulk:** `query.wikidata.org/sparql?format=json&query=` with a
  `VALUES ?item { wd:Q.. }` block and `wdt:P625` returns ~21 exact points per call. Wikipedia API
  `prop=coordinates&titles=A|B|C` gives summit/community points to test whether a pin is a summit.
- **Ski sources (2026-10-06):** epicpass.com and Vail resort ticket pages redirect to
  waitingroom.snow.com (queue). Vail press releases fetch cleanly via the placera.se Cision mirror.
  ikonpass.com/en/shop-passes and /en/reservations fetch (prices, deadline text). indyskipass.com
  home, our-resorts, how-it-works fetch; some resort slugs 404. shop.nubsnob.com fails TLS (home page
  works). snowindustrynews.com 301s to snowsportsnews.com. ontario.ca e-Laws returns an empty shell.
  OnTheSnow resort pages sometimes time out. Resort getting-here and season-pass pages (Boyne,
  Crystal, Wilmot, Highlands, Lutsen, Cascade, bluemountain.ca) fetch cleanly.

- **Ireland (Dublin fix pass 2026-10-12), fetch cleanly:** stpatricksfestival.ie, giaf.ie, galwayraces.com,
  transportforireland.ie (christmas-services, fares pages), thisisgalway.ie, dublintown.ie, travelextra.ie,
  met.ie climate pages (rainfall gives 1991-2020 normals; the sunshine page has no period), enterprise.gov.ie,
  kpmg.com/ie, seat61.com, racingpost.com, ie.irishnews.com, ECB eurofxref graph pages (min/max/latest).
  irishrail.ie fares-info pages list letter fares as text, but the station-to-letter grid is an image
  (only some pairs are in the text). guinness-storehouse.com shows no prices outside its booking calendar.
  A search for Ireland's current Christmas Day alcohol rule finds nothing later than 2018; try the Irish
  Statute Book directly.

- **US road trips (WV/VA/OH, 2026-10-15):** router.project-osrm.org with `steps=false` returns small JSON and
  reproduces agent drive figures in one call (with `steps=true` the page is 250k chars; ask only for step
  names containing a word). `alternatives=3` may come back as a single route. api.sunrise-sunset.org fetches.
  turnpike.wv.gov/toll-rates gives the class rate but not the exit 48 amount; Wikipedia's WV Turnpike page
  has plaza positions and ramp-toll directions. nps.gov neri/blri/shen/hocu hours, closures and fees pages
  fetch cleanly (neri hours page last updated Oct 2024). ohiodnr.gov Hocking Hills page 404s at the obvious
  URL. Fetch cleanly: wvstateparks.com (address, 24/7, phone; little history), dcr.virginia.gov state parks,
  fs.usda.gov r09 pages, greenbankobservatory.org/visit (its fall Thu-Mon schedule is in the 2023 brochure
  PDF, not the visit page), grandcaverns.com, trans-alleghenylunaticasylum.com (weekly schedule is an image),
  casanueva.com, schmidthaus.com, northmarket.org, jackieos.com (today's hours only), piesandpints.net/
  store-locations, capitolmarket.net, tamarackwv.com, oglebay.com, en.wikivoyage.org town pages.

- **Virginia / Shenandoah (2026-10-15).** Fetch cleanly: nps.gov/shen hours, fees, faqs-oldrag, driving-skyline-drive,
  know-before-you-go, skyline-drive-status, thingstodo pages (trail stats with difficulty); nps.gov/blri roadclosures;
  recreation.gov/api/ticket/facility/<id> (description only, NOT the alert banners, which hold lot/closure notices);
  goshenandoah.com dining, service-updates, events; luraycaverns.com and /faqs; grandcaverns.com/visit; montpelier.org
  visit pages; chilesfamilyorchards.com calendar; gravesmountain.com; virginia.org and visitcharlottesville.org blog
  guides; nelsoncounty.com; monticellowinetrail.com; dwr.virginia.gov WMA pages; USNO aa.usno.navy.mil API; Census
  geocoder; OSRM table (one call, many destinations). Blocked: monticello.org 403 (search snippets of its calendar
  work), rotunda.virginia.edu 403, nationalparkstraveler.org 403, cbs19news 429, highland.org/events/today 404,
  NPS whiteoak-canyon-upper-falls thingstodo slug 404. OpenTable restaurant pages can time out; a search returns
  their hours from mirror domains.
- **PDF fallback confirmed:** the saved PDF path from a failed WebFetch reads fully with Read (no `pages` param);
  the `pages` param needs poppler, which is not installed.
- **Wikidata VALUES with ~75 QIDs** returned every row in one fetch; ask for "every row, one line each".

- **US park + road trip (New River Gorge, 2026-10-15):** developer.nps.gov places API for a park is ~550k
  chars; a fetch reads only the first 100k. Fetch the single nps.gov/places/<slug>.htm page instead.
  Fetch cleanly: nps.gov/neri planyourvisit pages (closures, hours, finding-your-way, fayette-station-road,
  hiking, hunting), home.nps.gov/articles, home.nps.gov/gari whitewater, wvstateparks.com/parks/<park>/trails/
  (one page settles 5-10 trail findings), transportation.wv.gov articles, turnpike.wv.gov/toll-rates,
  aa.usno.navy.mil/api/rstt, waterservices.usgs.gov/nwis/iv, router.project-osrm.org route?steps=true,
  greenbrierwv.com/events/events-all, allevents.in, visitfayettevillewv.com (directory, nightlife, event pages),
  tastingtable.com, wvliving.com, woay.com, wvva.com, digital-release.wvnstv.com, bridgewalk.com, aceraft.com.
  Blocked: herald-dispatch.com (429), outdoorhub.com (307 then 402 tollbit). Budget: 274 findings for 90
  calls meant about 60% checked; group by page (NPS closures page alone settled ~20).

- **Recheck pass (gorge-ridge-drive, 2026-10-15):** mycoffeeexplorer.com fails DNS (EAI_AGAIN) on every path.
  locations.7brew.com pages give address and phone but an EMPTY Hours section (chain hours live in the app).
  roadtrippers.com 301s to maps.roadtrippers.com (fetch that directly). Fetch cleanly: dailycoffeenews.com,
  thepostathens.com (/r/ short links resolve to the article), atmosfy.io, millenniumhwy.net and aaroads.com
  (both carry 2007 page dates; read the date before trusting a road-condition line).

- **Shenandoah recheck (2026-10-15).** iexitapp.com returns 403 (search Yellow Pages/Restaurantji/MenuPix snippets
  instead); spelunkers-custard.com fails TLS; earlymountain.com/visit/ 404s. Fetch cleanly: shenandoahcaverns.com,
  skylinecaverns.com, endlesscaverns.com (season dates), magpiediner.com, monticellowinetrail.com/<x>-info (hours, food,
  dogs) and /members, hallowedground.org site pages, americanweekender.substack.com, warrennolan.com schedules,
  en.wikipedia.org town pages. Toast (toasttab.com/local/...) ordering pages give small-restaurant weekly hours via search.
  Budget: 43 findings for 45 searches was enough to give every one a real verdict.

- **Gaps pass (2026-10-15):** onlyinyourstate.com returns 403 on fetch (search snippets still show its editor's
  notes). bunsrestaurant.com fails TLS (cert for another domain). tonypackos.com/locations is 404; the home page
  lists every location's hours. ellensicecream.com 301s to ellenshomemadeicecream.com. Fetch cleanly:
  digital-release.wboy.com (shows posted date), woay.com, wtap.com, visitdelohio.com, wvtourism.com/company/<slug>,
  secretsandwichsociety.com, piesandpints.net/store-locations, glenferrisinn.com. NPS compendium PDFs read fully
  via the saved-PDF Read fallback.

- **Ryder Cup / Ireland events (2026-10-16).** Fetch cleanly: rydercup.com attend pages (transport, ticket-information,
  accommodation, authorised-packages, schedule-of-the-week, 2027-experiences) and news-media articles;
  officialrydercupcampsite.com (+/faqs); rydercuptravelservices.com/en/faq-ryder-cup-hotels; limerick.ie/node/<id>;
  irishtimes.com, irishexaminer.com, limerickpost.ie, balls.ie, farmersjournal.ie, irishgolfdesk.com, golfmagic.com;
  club pages (ballybuniongolfclub.com/visitors, lahinchgolf.com green-fees); aeroroutes.com; snnairportgroup.ie; cbp.gov
  preclearance; buseireann.ie routes; about.leapcard.ie; enterprise.gov.ie; heritageireland.ie; met.ie tables;
  Wikidata wbgetentities API; USNO API. Old Head policy PDF reads via the saved-PDF fallback.
  Fail: dublinairport.com national-bus-routes (404), irishrail.ie tourist-tickets accordion (empty), eflow.ie (503;
  use tii.ie toll notices), ndls.ie (403; rsa.ie via search), travelextra.ie article timed out once, limerickleader 403.
  Budget: 168 findings for 90 calls let ~80% get a real verdict by grouping on the official pages.

- **Top-up pass (Ryder Cup, 2026-10-17).** WebSearch has a SESSION-WIDE cap (200, shared by every agent in the
  session); a top-up run right after a big run hit it at call ~37. WebFetch kept working. Do fetches of cited pages
  first and save searches for replacements. Blocked: fodors.com and cdn.fodors.com 403, tipperarylive.ie 403,
  viator.com tour pages 403, expedia.com 429, united.com route page timed out, travelextra.ie timed out twice,
  rydercup.com 2016 news page 404, hostelworld.com/blog/?p= short links 404 (slug pages such as
  /blog/best-hostels-in-galway/ work), golfmonthly.com /all/ pages return a membership shell. Fetch cleanly:
  kayak.com/flight-routes/... (typical range, 12-month average, cheapest month), corkairport.com news releases,
  irishrail.ie how-to pages, dublinairport.com preclearance and security FAQs, bustimes.org rail and bus pages,
  nationaltransport.ie news, clarechampion.ie (shows date), golfbreaks.com tours, greatblasketisland.net.

- **Co. Clare (2026-10-17).** Fetch cleanly: cliffsofmoher.ie book-online (2027 rates, hours, time bands), coastal-walk
  and getting-here pages; doolinferry.com and /aran-islands-ferry-sailing-times/ (doolinferry.getanchor.io returns
  530); doolincave.ie home (hours not readable; /opening-times/ 404); aillweeburrenexperience.ie; lahinchsurfschool.com
  and /surf-lessons/; nationalparks.ie/burren/ (burrennationalpark.ie 301s there); bunrattycastle.ie; loveloophead.com
  (loophead.ie 301s); matchmakerireland.com/info/faq; discoverireland.ie; clare.fm news; clarechampion.ie (dates shown);
  vaughans.ie (Liscannor), vaughanspub.ie (Kilfenora), gusoconnorsdoolin.com, mcdermott-s-pub.com, homesteadcottage.com;
  guide.michelin.com; theirishroadtrip.com guides (show "Last Updated"); en.wikivoyage.org Clare towns. Fail: burren.ie
  403, afloat.ie 403, comhaltas.ie event pages 410, mcgannspubdoolin.com refused, roadsidetavern.ie empty,
  burrenbrewery.com no DNS. With WebSearch exhausted, 49 fetches gave all 52 findings a real verdict.

- **Kerry (2026-10-17, WebSearch pool exhausted, fetch only).** Fetch cleanly: heritageireland.ie (Ross Castle, Sceilg
  Mhichil with permit-holder list, Blasket Centre), nationalparks.ie/killarney (killarneynationalpark.ie 301s here; posts
  closure notices), muckross-house.ie/plan-your-visit (fee table), derostours.com, gapofdunloetours.com, paddywagontours.com,
  kerrymuseum.ie, discoverireland.ie listing and car-free guide pages, ireland.com guides (show update date),
  dingle-peninsula.ie, listowel.ie bar listings, theirishroadtrip.com (shows updated date), roseoftralee.ie, air.ie,
  balls.ie, bustimes.org 14/272, skelligislands.com (2026 page despite "-old" slug), sportcal.com, advanced-television.com,
  irishexaminer.com, killarneyadvertiser.ie (its ?s= search works, relative dates only), roadtrips.com, mcmunns.com,
  arbutuskillarney.com, traleebaywetlands.org, outoftheblue.ie, killarneybikerental.rezgo.com.
  Fail: dishcult.com 403, canbe.tourdesk.ie 403, citizensinformation.ie 403, kerrycliffs.ie and .com DNS, kirbysbrogueinn.com
  DNS, discoverireland.ie/kerry/sean-og-s 404. Budget: 81 findings for 49 fetches gave 72 a real verdict.

- **When WebSearch is exhausted, Google News RSS works through WebFetch** (Dublin bookend, 2026-10-17):
  `https://news.google.com/rss/search?q=<terms>&hl=en-IE&gl=IE&ceid=IE:en` (add `when:1y` to the query to limit by date)
  returns about 40-50 dated headlines per call. It settled brand status (a closure, an old sale, current trading) in one call each.
  403s: museum.ie (all paths), citizensinformation.ie (licensing pages). brazenhead.com news page carries no session
  times. Fetch cleanly: tcd.ie old-library FAQ, visittrinity.ie blog, culturenight.ie, avivastadium.ie/events (first page),
  TFI event pages, hoganstand.com, rugby.com.au news, copperfacejacks.ie (hours), bustimes.org stops, theislandgolfclub.com,
  theroyaldublingolfclub.com, portmarnockgolfclub.ie, hotelscombined.co.uk, bisnow.com, sdcc.ie, enterprise.gov.ie, ogier.com.

- **Limerick city pass (2026-10-17, fetch only).** Fetch cleanly: kingjohnscastle.ie, thomondpark.ie/museum-tours,
  heritageireland.ie place pages, flyingboatmuseum.com/plan-your-visit, loughgur.com/faq, cliffsofmoher.ie opening-hours
  and book-online (slot prices, peak hours), bunrattycastle.ie/plan-your-visit, paddywagontours.com tour pages,
  milkmarketlimerick.ie, dolans.ie, courts.ie licence guide, irishtimes.com (non-paywalled), ul.ie, clare.fm,
  adarevillage.com (Limerick Leader mirrors), limerick.ie listing and node pages, discoverireland.ie, wanderlog.com,
  guide.michelin.com/en/limerick/adare/restaurant/the-oak-room. Fail: huntmuseum.com 403 (theirishroadtrip.com has
  hours and fees), travelextra.ie timed out again (third run), limerick.ie/greenway news 403, limerickraces.ie fixtures
  are an image only, a guessed Michelin slug 404s. limerick.ie listings are undated (footer copyright only).

- **Transit pass (Ryder Cup, 2026-10-17, WebSearch pool exhausted, fetch only).** 403: citizensinformation.ie (all
  paths), gov.ie publications pages, irishstatutebook.ie. irishimmigration.ie travel-path page returns title only.
  404: about.leapcard.ie/tfi-young-adult-card. Fetch cleanly: bustimes.org (bus pages pair times; rail pages flatten),
  irishrail.ie fares-info and students pages, rydercup.com attend pages, TFI event/news/fares/taxi pages, NTA
  consultations, irishexaminer arid- articles (show date), irishtimes business, numbeo city pages, ECB graph, revenue.ie
  customs and VAT-rate pages, gov.uk/eta and news, home-affairs.ec.europa.eu news, CDC traveler pages, comreg.ie news,
  esbnetworks.ie, garda.ie Crimecall pages, Chase and Capital One card pages, dealspoints.com, awardtravelfinder.com,
  aircanada.com Aeroplan news, hilton.com/en/locations, snnairportgroup.ie, interrail.com, timeout.com, dublinexpress.ie.
  Budget: 109 findings for 70 fetches gave ~85% a real verdict by grouping on bustimes, Numbeo and issuer pages.

- **WebFetch can be refused for the whole run (Galway, 2026-10-17).** The permission system denied WebFetch for every
  agent in the session, verifier included. Then verify from search summaries: ask one targeted query per official page
  (domain-restricted with allowed_domains works, e.g. kylemoreabbey.com), batch three in parallel, and say in the file
  notes that no page was read. The shared 200-search session cap was hit at my 78th call; plan for it by checking the
  money, ferry, bus and brand-status findings first. ~60% of 125 findings got a real verdict.

- **Galway recheck (2026-10-17, fetch only, 80 calls).** Fail: citylink.ie 403 (gobus.ie 301s to it), kylemoreabbey.com 403
  (search snippets worked earlier), gov.ie news 403, galwaybaybrewery.com 403, galwayoysterfest.com fails, thecranebar.com
  self-signed cert, quaysgalway.ie cert mismatch, mcgettigans.com/galway 404, travelextra.ie timeout (fourth run), retired
  bustimes slugs (X51) land on the operator route list. Fetch cleanly: bustimes service pages (show NTA data date and date
  range; rail pages do not pair rows, bus pages often do), irishrail fares-info (band tables in text, station grid is an
  image) and offer/webfares, aranislandferries.com rossaveel-ferry / rates / galwaycity / shuttle_bus.php / day-tours,
  heritageireland.ie, paddywagontours.com, galwaytourcompany.com, nationalparks.ie/connemara, galwaycitymuseum.ie,
  galwaycity.ie, nationalaquarium.ie, galwaycathedral.ie/visitors, aerarannislands.ie/faqs, enterprise.gov.ie, racingpost.com
  (dated), galwaybayfm.ie (dated), catuireland.org, stay.universityofgalway.ie, hostelworld city and hostel pages,
  galwaytourism.ie, gulliverstravel.co.uk, clifdenartsfestival.ie, thisisgalway.ie (dated), irishcentral.com, uber.com city
  pages, aniarrestaurant.ie, USNO API. Google News RSS with OR'd venue names settles brand status for 5-6 venues per call;
  unnamed "Galway restaurant closing" headlines cannot be tied to a venue without the article.

- **Trip-week conditions (gorge-ridge-week, 2026-10-21, fetch only, 29 calls for 29 findings).** Recreation.gov alert
  banners DO read: `recreation.gov/api/communication/external/alert?location_id=<facilityId>&location_type=Ticket%20Facility`
  returns alert text with its date window. Fetch cleanly: api.weather.gov gridpoint forecasts (generatedAt, elevation),
  forecast.weather.gov AFD product.php, USNO rstt/oneday and moon/phases, waterservices.usgs.gov iv and stat (rdb),
  transportation.wv.gov news and articles, wvdnr.gov/hunting/hunting-seasons (no county lists), dwr.virginia.gov deer
  regs, wvforestry.com home, code.wvlegislature.gov/<chapter-article-section>/, morethanjustparks.com foliage trackers.

- **Markets re-check (2026-11-10, 40 calls for 33 findings, all but one read).** dresden.de is STILL 503 on every
  path (PDF, press releases, striezelmarkt subdomain): three runs in five weeks, so do not spend more than one call
  there. visit-dresden-elbland.de (Dresden Marketing GmbH) fetches but prints the season with no year.
  plaisirsdhiver.be/en/practical-info is 404; Brussels Winter Wonders now lives on winterpret.be/en (same organiser).
  Fetch cleanly: visitbruges.be, noel.strasbourg.eu/foire-aux-questions (French FAQ carries the current year first),
  muenchen.de/christkindlmarkt, aachenweihnachtsmarkt.de, rothenburg-tourismus.de, polarzauber.ch, bellevuenoel.ch,
  zuerich.com, nau.ch (dated), wien.info markets overview (one fetch settles four Vienna markets with hours),
  wien.orf.at stories (dated to the minute), tivoli.dk/en/jul (dates, no hours), montreuxnoel.com/en,
  adventzagreb.hr, prague.eu/cs event pages. Breaking news in Poland: notesfrompoland.com, tvn24.pl and krakow.pl
  (home page plus `komunikat` notices, which show published and updated dates) all fetch cleanly.

- **Travel sale pages (holiday deals, 2026-11-10, 40 calls for 32 findings).** Fetch cleanly: royalcaribbean.com and
  celebritycruises.com /cruise-deals/black-friday (headline only; dated terms sit behind a separate link),
  virginvoyages.com/cruise-deals, hostelworld.com/deals/black-friday (the add-to-calendar link encodes dates the
  text does not print), gadventures.com travel-deals pages (full terms), contiki.com/en-us, intrepidtravel.com/us,
  greyhound.com sale pages (full terms with year), interrail.com promo-terms-conditions (every promotion, dated),
  amtrak.com deals-discounts and /promotions/deals, hilton.com/en/offers, booking.com/deals pages,
  aircanada.com special-offers, allegiantair.com, jetbluevacations.com, finnair.com market pages, southwest.com/deals
  (fare listings only), news.flyfrontier.com, news.delta.com releases, travelmarketreport.com (dated round-ups),
  rolcruise.co.uk, shopback.com.au blog. marriott.com/offers.mi truncates. 403: easyjet.com (all paths; a
  domain-restricted WebSearch returns usable summaries of its pages), cruise.blog, hostelz.com.
- **Google News RSS for brand status:** always add `when:30d` (without it the feed returns headlines back to 2015).
  One brand with a big story (a takeover) fills the whole feed and hides the others: split OR'd brand lists into
  small groups, and give an at-risk brand its own `when:10d` query.

- **Event organisers (calendar-2027, 2026-11-10, 60 calls for 66 findings).** Refused outright ("unable to fetch"):
  letour.fr, liesa.globo.com. Empty render: ncaa.com, wsiairport.com.au (wimbledon.com and fifa.com schedule pages too,
  per the researcher). 403: business.vic.gov.au, golfdigest.com, help.ticketmaster.com.au. Timeout:
  agencyconnect.qantas.com (masters.com for the researcher, three times). cyclingweekly.com returns the headline only.
  Fetch cleanly: icc-cricket.com media releases, world.rugby news, rydercup.com, panamsports.org, inside.fifa.com/en/news,
  glastonburyfestivals.co.uk, labiennale.org, oktoberfest.de/en, stpatricksfestival.ie, nsw.gov.au event listings,
  opernball.at, festival.cz/en/news (dated items), icelandairwaves.is, formula1.com/en/racing/<year>, lta.org.uk,
  ausopen.com (banner only), melbournepark.com.au, liepaja2027.lv event pages, sofistadium.com news, nps.gov/grsm,
  elperuano.pe, edinburgh.gov.uk news, en.thairath.co.th, diariodorio.com, sevillasecreta.co, andaluciainforma.es,
  staffnews.in, ajc.com, wrdw.com, golf.com, clickondetroit.com (AP and WDIV), wxyz.com (no date shown),
  thestar.com.my (Reuters with dateline), justwomenssports.com, airwaysmag.com, aerocorner.com.
  Workarounds: Wikipedia race pages cite the ASO route article and press kit when letour.fr refuses; a WebSearch
  restricted to business.vic.gov.au and fairwork.gov.au returns a usable summary of the holiday lists (snippet level).
- **Event organisers, pass 2 (calendar-2027, 2026-11-10, 55 calls for 34 findings, every one a real verdict).**
  Timeouts on every try: masters.com (five across two passes) and fairwork.gov.au public-holiday pages (three, two
  URLs). 403: classic.austlii.edu.au, mercadoeeventos.com.br. No date on the page: documentasixteen.com (countdown
  only), drivechipandputt.com, melbcuptravelexperiences.com, expobelgrade2027.org/en home (its dated news items
  do fetch). Fetch cleanly: astronomia.ign.es, documenta.de/en and its /en/news items (dated), skulptur-projekte.de/en,
  evora2027.com/en/news, carnevale.venezia.it/en, keukenhof.nl/en, kentuckyderby.com, edfringe.com, laityfamilylife.va,
  usccb.org news, orangewarsawfestival.pl (dated news), eska.pl, wienerphilharmoniker.at, htu.at, wien.info
  /de/.../ball-uebersicht-340222 (prints the season's ball dates), visiticeland.com, visitvalencia.com, latomatina.info,
  emufec.gob.pe, infobae.com, vozpopuli.com, n-kishou.com, jewishfestival.pl, maratonwarszawski.com (news slugs are
  the lowercased headline), nps.gov, USNO rstt API, tupi.fm, thegolfnewsnet.com (future Masters dates, dated),
  en.le360.ma, vrc.com.au (season pages only). One fetch per organiser in batches of six to nine was the right shape.

- **Australia / Rugby World Cup (2026-11-10, 99 calls for 207 findings, 169 real verdicts).** Official airline
  award charts that fail on fetch (alaskaair.com chart page truncates, qantas.com tables time out) DO answer a
  WebSearch restricted with `allowed_domains` to the airline's own domain: the summary quotes the chart rows
  and units. Same trick for health.gov.au and acma.gov.au (fetch timeouts), immi.homeaffairs.gov.au,
  travel.state.gov, au.usembassy.gov, agriculture.gov.au and transportnsw.info concession pages. aa.com 403.
  Fetch cleanly: rugbyworldcup.com tickets and news pages, world.rugby news, experiences.rugbyworldcup.com
  (hospitality-packages prints every 'from' price; travel-packages loads prices after a date picker; FAQ pages
  fine), scottishrugby.org, stadiums.qld.gov.au, rugby.com.au, transportnsw.info adult-opal-fares,
  translink.com.au fares-and-zones, transperth.wa.gov.au fares, sydneyoperahouse.com tour pages, gocity.com,
  ngv.vic.gov.au, australian.museum, mona.net.au/visit, planning.nsw.gov.au STRA page, sro.vic.gov.au,
  wa.gov.au STRA FAQ, rba.gov.au, australia.com key facts, nsw.gov.au daylight-saving, climatestotravel.com,
  numbeo, nomadicmatt, pointhacks.com.au, upgradedpoints, awardwallet, frequentmiler (?p= links work),
  thepointsguy, awardfares, thriftytraveler, chase/capitalone/citi/bilt card pages (Chase's partner list is not
  in the fetched text), ihgplc.com, ewn.co.za, airwaysmag.com. Fail: the ticketing site rwc2027.rugbyworldcup.com
  (401), str.com (403), optusstadium.com.au (403), inqld.com.au (403), world.rugby/media-zone article ids
  (land on a generic page). Old transportnsw.info/events/<year>/<month>/<slug> pages redirect to the current
  events listing, which at least shows the venue names in use today. Long Wikipedia airport pages need
  `offset` (the airline tables start around character 60,000 to 100,000); a Wikipedia fixture read disagreed
  with a state stadium operator by a day on two matches, so prefer the operator. Wikidata SPARQL with P625,
  P31 and P576 for 11 QIDs returned every row in one fetch.

- **Midwest venues and events (midwest-local, 2026-11-16, 27 searches + ~190 fetches for 751 findings).** One Wikidata SPARQL
  call per part (VALUES of 45-55 QIDs, label + description + P625) settled every place QID; query.wikidata.org returned one
  502, a retry worked. JS-only calendars that return "no events" on fetch: vanandelarena.com/events and devosperformancehall.com/events
  (their per-event pages fetch fine), fightingirish.com (domain refused; smumustangs.com and a domain search carry the times),
  mgoblue/msuspartans (use bigten.org/schedule.aspx?schedule=<id>). NBA team pages nba.com/team/<id>/schedule print a season header
  and home games with ET times; api-web.nhle.com club-schedule-season feeds give venue and startTimeUTC and can be read up to
  100k chars. 403: downtownholland.com (all paths; its listings still appear in a domain search), jbzoo.org, artic.edu/visit,
  nps.gov/indu mount-baldy slug (404; the news release mountbaldyreopens2026.htm works), toledomuseum.org, ums.org and
  meadowbrookhall.org intermittently ("unable to verify domain": retry once). Redirects to note: events.bellsbeer.com ->
  bellsbeer.com/visit/events, oldnationalcentre.com -> an empty Live Nation venue shell, broadwayindetroit.com -> us.atgtickets.com
  (its What's On is paginated; page 2 holds the postponed labels), msichicago.org refused connection, armorymn.com loops 307.
  Fetch cleanly: 313presents.com venue and event pages, rosemont.com/allstate/event-calendar and /theatre, fiservforum.com,
  gainbridgefieldhouse.com, rocketarena.com, targetcenter.com, grandcasinoarena.com, nationwidearena.com (all show 'Load More',
  so ask for the date range you need), pabsttheatergroup.com venue pages, marcuscenter.org/shows, playhousesquare.org events and
  detail pages, heritagebankcenter.com/events?month=&year=, huntingtoncentertoledo.com, first-avenue.com/shows, hennepinarts.org,
  jamusa.com venue pages (carry Cancelled labels), metrochicago.com/events (carries RESCHEDULED labels), auditoriumtheatre.org,
  msg.com/the-chicago-theatre, broadwayinchicago.com/shows, cso.org performance pages (the chicagosymphony.org curation page prints
  no dates), all NFL team /schedule/ pages (flag neutral-site 'VS' games with the venue column), zoo and garden light-show pages
  (lpzoo, brookfieldzoo, chicagobotanic FAQ, detroitzoo, milwaukeezoo, columbuszoo, cincinnatizoo, toledozoo/lights, arb.umn.edu),
  thehenryford.org calendar and visit pages, motownmuseum.org, mackinacparks.com/venue/<slug> (prints next opening day),
  shipwreckmuseum.com, mchistorical.org, washingtonparkzoo.com, marbleheadlighthouseohio.org, nps.gov/pevi conditions page,
  childrensmuseum.org/visit/plan-your-visit, mpm.edu, valleyfair.enchantedparks.com.

- **World event organisers (bucket-list-2027, 2026-11-17/18, 16 searches + ~158 fetches for 146 findings, every one a
  real verdict).** Blocked on fetch: eurovision.tv and eurovision.com (403), roskilde-festival.dk (403), dakar.com (refused),
  the-afc.com (403), tiff.net (403), usopen.org (ECONNRESET), mlb.com/all-star (406), ausleisure.com.au (403), afrikaburn.org
  (403; tickets.afrikaburn.org works), adelaidefringe.com.au (403; avr. subdomain works), nyrr.org (queue redirect).
  Empty render: primaverasound.com (all paths), grandprix.com.au (title and ticket categories only, no dates), ncctt.org
  10-year calendar (an image). giroditalia.it failed DNS once and read on retry. **A WebSearch restricted with
  `allowed_domains` to the blocked organiser's own domain returns its date, venue and ticket text** (eurovision.com + ebu.ch,
  primaverasound.com, roskilde-festival.dk, mlb.com, balloonfiesta.com FAQ): one search per blocked organiser settles it.
  Fetch cleanly: formula1.com/en/racing/<year> (whole calendar with round numbers; settles every F1 finding in one call),
  mom.gov.sg public-holidays (Singapore list settles LNY, Eid, Deepavali), employment.govt.nz (NZ table; the next-year
  table under 'More dates' has no year label), service-public.gouv.fr F2405 (French holidays), cricket.com.au and
  mcg.org.au schedules (MCG names opponents and ballot status), sumo.pia.jp/en, snowfes.com (Japanese home page has next
  year; /en/ lags), yasaka-jinja.or.jp, nebuta.jp, irishrugby.ie fixtures, uefa.com news, 24h-lemans.com/en, arena.it/en,
  ascot.com, thejockeyclub.co.uk, londonmarathonevents.co.uk, rolandgarros.com, iomttraces.com (iomtt.com 403),
  alexandrapalace.com (pdc.tv empty), vierschanzentournee.com news, edwinterfest.com, hahnenkamm.com, nicecarnaval.com,
  fasnachts-comite.ch, giaf.ie, galwayraces.com, edintattoo.co.uk, szigetfestival.com, electricpicnic.ie, nhcarnival.org,
  bmw-berlin-marathon.com, fleadhcheoil.ie, cannstatter-volksfest.de, salzburgerfestspiele.at, montreuxjazzfestival.com,
  theopen.com, hellfest.fr, wacken.com (ticket tiers, no dates), visitnorway.com, aa.usno.navy.mil rstt API, USA/Americas:
  nhl.com/winterclassic, nba.com/allstar, tournamentofroses.com, allegiantstadium.com, canada.ca Winterlude, carnaval.qc.ca,
  carnavaldebarranquilla.org, iditarod.com, lollapalooza cl/ar/br, sxsw.com, ultramusicfestival.com, merriemonarch.com,
  coachella.com, stagecoachfestival.com (no day numbers), baa.org, lasvegas.edc.com, pgachampionship.com,
  indianapolismotorspeedway.com, cmafest.com, montrealjazzfest.com, calgarystampede.com, comic-con.org, torontocarnival.ca,
  sturgismotorcyclerally.com/dates, burningman.org/event, chicagomarathon.com, travelmanitoba.com, mexicocity.cdmx.gob.mx,
  bonnaroo.com, greatamericanbeerfestival.com, feriadecali.com.co, bahamas.com, neworleans.com, guelaguetza.oaxaca.gob.mx,
  eclipse.gsfc.nasa.gov; ROW: wonderfruit.co, visitdubai.com, rolexsydneyhobart.com, beyondthevalley.com.au,
  rhythmandvines.co.nz, dubaimarathon.org, kilimanjaromarathon.com, mardigras.org.au (+/parade), womadelaide.com.au,
  marathon.tokyo, capetowncycletour.com, fespaco.bf, epic-series.com, hksevens.com, comrades.com, festival-gnaoua.net,
  sydneynewyearseve.com/vantage-points, hollywoodbetsdurbanjuly.co.za, discovertasmania.com.au, bluesfest.com.au,
  en.people.cn, theprint.in, officeholidays.com.
- **Greek government holiday pages do not print a dated 2027 list** (two searches, one restricted to gov.gr/gov.cy):
  compute Orthodox Easter by the Julian formula and cite the Cyprus MoE school calendar as the consistent official trace.
- **A 5-hour tool limit (WebFetch and WebSearch together) hit after ~150 fetches + 15 searches in one sitting.** Write the
  verdict file before the big final batch; verdicts decided without the stopped reads can be topped up after the reset.

- **Fare-history runs (midwest-fares, 2026-11-23 to 12-01, 2 searches + ~150 fetches for 215 findings, 214 real verdicts).**
  Fetch cleanly and settle 5-8 findings each: kayak.com/flight-routes/<origin>/<dest> (typical range, 12-month average,
  cheapest/dearest month medians, % gap, booking-window weeks and % saving, nonstop duration and weekly count, one-stop hub
  averages and shares, 'last updated'); ratepunk.com/flights-from-to/<o>/<d>/... (typical range with median, full monthly
  'from' table, booking bands, direct/typical journey, 'data last updated'); cheapflights.com route pages; aeroroutes.com
  schedule posts; info.flightmapper.net/flight/<Airline>_<no> (every schedule period with block time); pro.delta.com
  basic-economy page; going.com guides; blog.google; money.com; euronews; click2houston; aviationweek; kstp (?p= id);
  wxyz; thepointsguy; aviationa2z; upgradedpoints; prg.aero releases; cbp.gov/travel/preclearance; dublinexpress.ie;
  pid.cz/en/airport; airportlink.com.au price page; airnewzealand.com flights-from pages; aerobusbarcelona.es; transitchicago;
  rome2rio.com/s/ pages; flychicago.com parking; metroairport.com parking; grr.org; mspairport.com node pages; united.mediaroom.com;
  news.delta.com releases and /tags/ pages. Wikipedia airport pages are 180-225k chars: the airlines table reads in the first
  100k but ground transport needs `offset: 100000`. Fail: expedia.com newsroom (429 every time), united.com (timeout),
  trenitalia.com/en/services/leonardo-express.html (404; moved to /en/connections/leonardo-express.html; a domain-restricted
  WebSearch to trenitalia.com + adr.it returns fare and times). A whole batch of six WebFetch calls can fail on a classifier
  outage; retry later, the pages were fine.

- **Airline and travel-sale pages (holiday deals re-verify, 2026-12-01, 14 searches + ~40 fetches for 48 findings).** Fetch
  cleanly: news.delta.com (hub and article slugs), news.flyfrontier.com (hub and release slugs), news.aa.com release URLs
  (/news/news-details/<year>/<slug>/default.aspx; the /news/ hub renders only filters), newsroom.allegiantair.com release
  pages, news.alaskaair.com/company/<slug> (the /tag/sale/ listing is stale and undated), southwest.com/special-offers/
  flight-deals/ (where the sale actually is; /deals/ is fares only), suncountry.com/flights/en/deals, allegiantair.com
  /preview-cyber-monday (still last year's terms), aerlingus.com/en-us pages, interrail.com promo-terms (lists every sale
  with dates), ihgplc.com releases, epicpass.com home, ikonpass.com home (prices and off-sale date), jetbluevacations.com,
  hostelworld, hilton sale page, royalcaribbean / celebrity / virginvoyages / ncl / carnival Black Friday pages,
  gadventures, intrepidtravel, contiki, efultimatebreak, marriott.com/offers.mi (truncates), media.hopper.com research
  index and report pages, blog.google. Still 403: flybreeze.com (all paths), lufthansa.com/us (and every LH Group page),
  hyatt.com, aa.com, ihg.com, icelandair.com. Domain-restricted WebSearch (`allowed_domains`) returns usable summaries of
  the 403 brands' own pages (hyatt.com promo terms, lufthansa.com regional Black Friday pages, aa.com, alaskaair.com
  sale page end date) and of newsroom hubs that render empty (news.aa.com, newsroom.allegiantair.com): one search per
  blocked brand settles its sale status. Cruise pages render CMS placeholders ('Previewing: Promo Dashboard Campaigns',
  blank countdowns, {dynamicYear}); the figures still change day to day, so the placeholder is not a reason to distrust them.

- **Rome (framework fix pass, 2026-12-28/29).** The Italian culture-ministry block **2.42.229.x times out on every fetch**:
  colosseo.it (all paths and its wp-content PDFs), parcocolosseo.it, cultura.gov.it (nine attempts over two days); do not
  spend more than one fetch there per run. ticketing.colosseo.it is a Midaticket/sicuranext browser check. **A WebSearch
  restricted to colosseo.it + ticketing.colosseo.it + cultura.gov.it returns the official hours table, closure dates, ticket
  prices, the 30-day sale window and the no-charge dates** (one search settles 4-6 findings), but two summaries of one PDF
  disagreed on figures, so treat PDF summaries as flags only. comune.roma.it: the scheda-servizi page prints no rates, but
  its linked delibera PDF (web-resources/cms/documents/...) fetches as binary and **reads fully via the saved-PDF Read
  fallback** (tourist-tax table); the taxi tariff PDF TariffarioTaxi_giugno2026.pdf is the official fixed-fare source.
  adr.it taxi pages are script-rendered (domain search works). Fetch cleanly: turismoroma.it /en/node/<id> and /it/ pages
  (events, first-Sunday list, Christmas plan), atac.roma.it/en/tickets-and-passes/tickets, trenitalia.com
  /it/regionale/collegamenti-regionale/leonardo-express.html, museivaticani.va tariffs and orari pages (full 2027 closure
  list), irishrugby.ie fixture releases, runromethemarathon.com/en/ (mixes last year's blocks in), climatestotravel.com
  (1991-2020 tables), numbeo.com, nomadicmatt.com guides (show Last Updated), qualitytravel.it (Federalberghi/STR quarterly
  ADR), sicurauto.it (dated), hostelworld.com/st/hostels/... (109 listings with 'from' prices, undated), ECB USD graph page
  (four-month daily table; summary cells show "Loading"), romeing.it, wantedinrome.com, vaticannews.va .print.html pages,
  monito.com wiki, kayak.com flight-routes (ORD-FCO and United-States-US0 pages). normattiva.it law pages surface in search
  for statutory questions. **The 5-hour usage limit hit again at about 20 fetches + 12 searches in one sitting**; the
  skeleton-first, write-early pattern meant nothing was lost and the pass finished after the reset.

- **Iceland (fix pass, 2026-12-28/29).** Refuse fetch: skatturinn.is (ETIMEDOUT, four tries across two agents),
  althingi.is altext and lagas pages (403), island.is manuals (403). All three answer a WebSearch in Icelandic with
  the statute or page name (gistinattaskattur, kilometragjald, natturu- og innvidagjald, thingskjal numbers), which
  returns the amounts and committee dates. Fetch cleanly: en.vedur.is news (dated updates, hazard-map validity),
  safetravel.is home (alerts headed by the day they apply to), vegagerdin.is/en opening-of-mountain-roads (2021-2025
  table) and winter-services, visiticeland.com articles, visitvatnajokull.is FAQ, south.is newsblog, reykjavik.is
  event pages (menningarnott, vetrarhatid print next year's date), icelandairwaves.is, secretsolstice.is, dalurinn.is,
  rmi.is/en/the-race (marathon; reykjaviksport.is lags), kefairport.com/news monthly releases, statice.is news
  releases, straeto.is/en/fares pricing and capping, thingvellir.is parking-service, bluelagoon.com
  travel-professionals/BL-ratecard<year> (2027 exists; seismic-activity page has no status line), northsailing.is,
  numbeo, guidetoiceland.is travel-info articles (show 'Last updated'), isnet.is, hostelworld city page (from-prices
  in EUR), kayak.com route page, visitreykjavik.is, wise.com blog (dated 2024), taxsummaries.pwc.com, ECB ISK graph
  (gives min/max over the recent months), USNO API, stjornarradid.is news. **Ferdamalastofa "Ferdathjonusta i tolum"
  PDFs**: WebFetch calls them image-only, but the saved file reads with the Read tool and the text layer carries the
  monthly departures bar labels and the full hotel-occupancy table (national and capital, 12 months). The Guide to
  Iceland "ring-road-hotel-prices" URL returns a listing page with no article.

- **Spain (2026-12-28/29, 21 searches + 34 fetches for 54 findings).** Fetch cleanly: aemet.es valoresclimatologicos?l=<station>
  (full 1981-2010 table with legend; 0076 Barcelona Aeropuerto, 3195 Madrid Retiro), boe.es/diario_boe/txt.php?id=BOE-A-...
  (holiday annex renders as plain text; column assignment is inferred, cross-check two reads), ine.es/dyngs/Prensa/en/CTH<mm><yy>.htm,
  idescat.cat/novetats/?id=<n>&lang=en (monthly ADR by brand), tmb.cat fares pages (the next-year page is live in December),
  sagradafamilia.org (prices, tickets, home, dated news slugs), parkguell.barcelona prices-and-times and buy-tickets,
  tibidabo.cat/en/plan-the-visit/schedules (prints the current year's calendar), kayak.com route pages, numbeo.com,
  hostelworld.com city pages, en.ara.cat, eclipse.gsfc.nasa.gov SEpath tables, ecb.europa.eu eurofxref-graph-usd (daily
  calendar values by date), cushmanwakefield.com/en/spain/news, hospitalitynet.org, lamoncloa.gob.es notas de prensa
  (mirror DGT when dgt.es is in maintenance), beteve.cat, barcelona.cat/santjordi, wise.com/gb/blog, madridtourism.org.
  PDFs that read via the saved-file fallback: boe.es/ccaa/dogc/<year>/<num>/f00001-00009.pdf (DOGC law text with tariff
  tables), ajuntament.barcelona.cat/transparencia ordinance PDFs, portal-cec.consumo.gob.es releases. 404: atc.gencat.cat
  /en/tributs/ieet/ (use the DOGC law instead). Organiser-domain-restricted WebSearch returned usable text for
  primaverasound.com, sonar.es, uefa.com, gsma.com (MWC dates), barcelona.cat (La Merce, beach season), esmadrid.com
  (resolves again; many pages titled next year still carry this year's programme), idescat.cat, eclipsophile.com,
  climatestotravel.com, lamoncloa.gob.es. Madrid's Observatorio Economico 2026 tourism notes live at
  observatorioeconomico.madrid.es/wp-content/uploads/2026/<MM>/NOTA-TURISMO-<MES>-2026.pdf, not under madrid.es.
- **The 5-hour tool limit can hit mid-run when other agents share the window** (Spain: after 15 fetches + 9 searches). The
  skeleton-first habit worked: the partial file on disk let the coordinator restart me cleanly after the reset.

- **Australia (fix pass, 2026-12-30).** 404 on fetch: airportlink.com.au/tickets-and-fares/ and transportnsw.info
  /tickets-fares/fares/sydney-airport-station-access-fee (the live fee is on transportnsw.info/travel-info/airport-travel/
  getting-to-from-sydney-airport, which fetches and prints every access-fee amount, the weekly cap and the Mascot/Green
  Square flat fees). transportnsw.info/tickets-fares/fares/adult-opal-fares fetches but its band tables are collapsed
  (caps and the off-peak rule read fine); IPART's "Fact-sheet-Opal-fares-from-14-July-2025.PDF" and a transport.nsw.gov.au
  domain search give the bands and the fare-freeze release. BridgeClimb rate cards: connect.bridgeclimb.com/getmedia/...
  eFactsheet PDFs come back "binary" but read fully via the saved-file Read fallback (the 2025-26 and 2026-27 cards both
  live there; bridgeclimb.com itself 403s, a domain-restricted search quotes its prices page). Fetch cleanly:
  rba.gov.au exchange-rates table and the 2026-03 conclusions-paper FAQ, ECB eurofxref-graph-aud, sydneyoperahouse.com
  tour pages (full price grid including the next year's step), mona.net.au/visit, nsw.gov.au/about-nsw/public-holidays
  (full table with additional days), education.nsw.gov.au/schooling/calendars/<year>, decyp.tas.gov.au/about-us/term-dates,
  discovertasmania.com.au event pages (print next year's dates on a this-year slug), vividsydney.com, eastershow.com.au,
  mardigras.org.au (festival span only), afl.com.au news ids, sen.com.au, metrotas.com.au blog, parks.tas.gov.au news and
  cradle-mountain shuttle pages, islandconnections.com.au/bruny-island, rolexsydneyhobart.com, sydneynewyearseve.com,
  destinationnsw.com.au/newsroom (2015 article still live), australian.museum/visit, sydneyfestival.org.au (no span
  printed), climatestotravel.com Sydney and Hobart (1991-2020 tables), kayak.com route pages (US0 and ORD to SYD),
  numbeo Sydney and Hobart, nomadicmatt Sydney and Australia guides (show Last Updated), hostelworld.com/st/hostels/
  oceania/australia/sydney/ (EUR, 30 of 60 shown), hospitalitynet.org and hotel-online.com CoStar reproductions (every
  figure), cbre.com insights figures pages, business.gov.au display-prices, australia.com key facts. Domain-restricted
  searches that worked where fetch is blocked: tas.gov.au + fairwork.gov.au (Tasmanian holidays, Anzac substitute rule,
  Royal Hobart Show date), premier.tas.gov.au + transport.tas.gov.au + derwentferries.com.au (no-fare scheme scope and
  end date), ausopen.com + melbournepark.com.au (ticket FAQ with main-draw dates), bridgeclimb.com. Google-indexed
  parliament.tas.gov.au bill pages and pulsetasmania.com.au settle Tasmanian legislation status in one search.

- **Prague and Dresden (fix pass, 2026-12-30).** 403 on every path: hrad.cz (tickets, opening-hours, PDFs); a
  WebSearch restricted to hrad.cz returns the hours, the rules-and-regulations PDF text and old price lists, and the
  JP/CN language pages carry what the English page garbles. prague.eu https 301s to http (fetch the http URL; it
  carries every castle price and the hours). dresden.de and striezelmarkt.dresden.de still 503 on fetch (fourth run)
  but their PDFs (STM tender text, Amtsblatt) and press releases appear in search summaries. msmt.cz 302s to
  msmt.gov.cz, whose PDF renders as the site title only; an msmt.gov.cz-restricted search returns the dated calendar
  page. steuerzahler.de Bettensteuer PDF reads fully via the saved-PDF fallback (one table, every city). Fetch
  cleanly: dpp.cz/en fare pricelist (no effective date printed), dvb.de Ticketubersicht (prints next year's prices
  from December with a 'gultig ab' line), skd.museum/en/visit (full table; validity only in the PDF filename),
  praha1.cz (stay fee, school year), trhypraha.cz/en (http; Taiko market dates and holiday hours), festival.cz/en/news
  (dated items), runczech.com/en (race list with Sold Out labels), signalfestival.com/en (dates printed as
  '14 -> 17 10' with no year beside them), kudyznudy.cz articles (dated, with next-year sidebar teasers),
  csu.gov.cz/pha quarterly releases, climatestotravel.com (full monthly table), zakonyprolidi.cz (law text with
  version date), kalenderpedia.de, letenskyzamecek.cz, saechsische-dampfschifffahrt.de/en/prices-schedule (period
  tables), cnb.cz desatero and payment-statistics commentary, bundesbank.de press releases, expats.cz articles
  (some paywalled past the lede), tasteofprague.com, berlin.de tourism pages, loudavymkrokem.cz, hospitalitynet.org,
  cushmanwakefield.com news and marketbeat pages, hostelworld city list (30 per page with dorm/private from-prices),
  kayak.com and cheapflights.com route pages, ECB graph pages, numbeo.com. chmi.cz-restricted search returns only
  national normals (the 2024 yearbook PDF row), never a Prague station table.

- **World event organisers, refresh (bucket-list-2027, 2026-12-30/31).** 403 on fetch: essence.com (all paths),
  citycouncil.atlantaga.gov, discoveratlanta.com, tickets.afrikaburn.org and afrikaburn.org (read cleanly in Nov, 403 now),
  daytonainternationalspeedway.com (all paths incl. dated releases), nascar.com, tiff.net. ECONNRESET: usopen.org (every
  run). Empty render: stagecoachfestival.com/plan/ (home page reads). All of these answer a domain-restricted WebSearch
  with the date, venue and ticket text. Fetch cleanly: setneg.go.id (Indonesian holiday decree, full list), andina.pe
  English articles (dated, with tables), n-kishou.com sakura page, lta.org.uk fan-zone articles, thegrio.com,
  en.people.cn (dated), uphellyaa.org, vivelatino.com.mx/boletos (dates only in ticket URLs), visittrinidad.tt,
  artbasel.com/miami-beach, nojazzfest.com, governorsballmusicfestival.com, summersonic.com, aclfestival.com,
  sundance.org/blogs/<slug>, sevilla.org news items (dated to the minute) and visitasevilla.es, visitvalencia.com
  programme pages, koelnerkarneval.de and its event pages, bonnaroo.com, bluesfest.com.au (truncates), nps.gov
  yose horsetailfall and grsm fireflies (print Last updated), mexicocity.cdmx.gob.mx/?p= pages, neworleans.com.
  Finance ministry SEIP PDFs (finance.gov.tt) settle whether a tourism company is state-owned via a domain search.

- **Munich (fix pass, 2026-12-30/31).** Fetch cleanly: oktoberfest.de/en (home, information/events, information/barometer
  with the full day-by-time table, beer-tents/beer-tent-opening-times, the reservations page with quotas and the average
  voucher value, the family-day page), muenchen.de (veranstaltungen/top-events-highlights-<year>-muenchen settles 30+ dated
  events in one fetch incl. Allianz Arena concerts; /christkindlmarkt; oktoberfest/oktoberfest-zahlen; feiertage-bayern page
  with the stille-Tage rule; tollwood-winterfestival-<year>; fruehlingsfest-<year>-theresienwiese with its FAQ caveat;
  verkehr/aktuell/mvv-fahrkarten-preise.html; sehenswuerdigkeiten/museen/deutsches-museum-muenchen), km.bayern.de Ferientermine,
  opendata.muenchen.de tourismus.csv (113k chars; ask for the Uebernachtungen/insgesamt rows by year), DWD multi_annual
  mean_91-20 files (Temperatur: station 3379 sits past offset 100000; Niederschlag is 994k chars, station 3379 at offset
  ~480000), dfb.de and bundesliga.com Rahmenterminkalender news, zugspitze.at opening-hours (full revision calendar),
  paulaner-nockherberg.com/strong-beer-festival, ab-in-den-urlaub.de press releases, tageskarte.io, hogapage.de, sonntagsblatt.de,
  in-muenchen.de/?p= ids, mvv-muenchen.de press releases (prices in text) and ticket pages (validity and child rules; every
  price cell renders 0,00), bahn.de Bayern-Ticket (Stand date printed), neuschwanstein.de and residenz-muenchen.de
  /englisch/tourist/admiss.htm (next year's table from December), deutsches-museum.de admission page, stadt.muenchen.de
  /rathaus/stadtrecht/vorschrift/410/version<n>/0.html (taxi tariff ordinance with amendment dates and the airport fixed fare),
  hospitalitynet.org reports, amadeus.com press releases, hostelworld.com/st/hostels/europe/germany/munich/, kayak.com and
  cheapflights.com route pages, sparkasse.de Ratgeber (Stand date), bundesbank.de press releases, wise.com/gb/blog,
  beck-aktuell.de, ECB USD graph (daily table for four months). **PDFs that read via the saved-file fallback:** the city's
  Bierpreis_Oktoberfest<year>.pdf (every tent, every drink, 2025 comparison, averages) and MVV's
  fileadmin/mediapool/downloads/tickets/preislisten/<year>_A4_quer_MVVtarife_Web.pdf (full zone grid: columns are M, one outer
  zone, two outer zones, then M-1 to M-12; the Single Tageskarte M-5 is the eighth column). 404: zugspitze.de Revision_EN and
  the _bba_ news slugs (a domain search quotes the operating-hours page and season-pass terms). tollwood.de 403 on fetch but a
  search returns its event pages. Google-indexed lmg.bayern.de holds the Munich taxi ordinance amendment PDFs.

- **Rio de Janeiro / Brazil (brazil-march-2027, 2026-12-29 to 12-31, 36 searches + ~75 fetches for 293 findings).** Captcha or
  block: every gov.br consulate page (a WebSearch with `allowed_domains: ["gov.br"]` returns the e-Visa, Receita and museum text),
  tremdocorcovado.rio (403; domain-restricted search works), br.usembassy.gov (403), aa.com baggage pages (403; news.aa.com
  releases and the optional-service-fees search summary carry the fee table), marinha.mil.br (403), museunacional.ufrj.br
  (TLS error), lamsa.com.br (522), culturaniteroi.com.br (500), sescrio.org.br unit page (serves a JPEG), tourmaracana.com.br
  and museuimperial.museus.gov.br/visite (404; the museum's /organize-sua-visita/ page surfaces in a gov.br search),
  timeout.com churrascarias list (404), unicafacil.com.br (no DNS). **Fetch cleanly and settle a lot:** parquenacionaldatijuca.rio
  (como-visitar-o-corcovado: every official Corcovado price, hours, works notice; novas-regras-de-visitacao: sector hours,
  trail cut-offs, car caps), santuariocristoredentor.com.br, paineirascorcovado.com.br, bondinho.com.br/ingresso-bondinho,
  museudoamanha.org.br/visite/programe-sua-visita, museudeartedorio.org.br/visite/horarios-e-ingresso, normasbrasil.com.br
  (SMTR taxi resolutions; the URL needs the `-rio-de-janeiro_<id>` suffix), planalto.gov.br decrees and laws, febreamarela.rj.gov.br,
  gov.br/receitafederal guia-do-viajante pages, wwwnc.cdc.gov traveler pages (the yellow-book Brazil page is
  cdc.gov/yellow-book/hcp/americas-caribbean/brazil.html; the by-country index is a dropdown), gov.uk FCDO safety page,
  en.wikipedia.org Rio de Janeiro Metro (lines, termini, fare), Mains electricity by country, kayak.com route pages, ecb.europa.eu
  BRL graph, numbeo.com, diariodorio.com (dated to the minute; crime tables, fares, Linha Amarela), diariodotransporte.com.br,
  folhadoleste.com.br, gazetaesportiva.com, lance.com.br, netvasco.com.br, revistaoeste.com, correiodamanha.com.br, brasildefato,
  timeout.com/pt/rio-de-janeiro venue pages (dated), site.bileto.sympla.com.br venue pages, info.flightmapper.net flight pages,
  flightsfrom.com route pages, Wikipedia API `prop=coordinates|pageprops&redirects=1` (settles name-collision traps).
  **Google News RSS in Portuguese** (`hl=pt-BR&gl=BR&ceid=BR:pt-419`) settles brand status for Brazilian venues, bus companies
  and trams in one fetch each; OR three venue names at most. **Wikidata:** `wbgetentities` with 17 QIDs truncated after 5
  entities (the JSON is wide); the SPARQL endpoint with a VALUES block of 55 QIDs returned every row in one fetch, so use
  SPARQL for bulk and wbgetentities only for one or two items. Grep's `-A` shows "[Omitted long context line]" for claims
  over ~500 chars: Read the single line by number instead.

Related: [[verification-patterns]]
