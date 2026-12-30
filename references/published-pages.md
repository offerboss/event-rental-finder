# ERF Published Page Inventory

Last audited: 2026-12-30 (Mountain & Resort Corridor II: Dillon, Silverthorne, Eagle, Gypsum, Snowmass Village; national forest wedding and event permit guide; mountain town booking season guide)

Base URL: https://www.eventrentalfinder.com (the apex domain 308-redirects to www). Deploys: push to `main`, then Vercel auto-deploys.

---

## Run Log

### 2026-12-16: ERF Weld Towns and Mountain Gateways (Wednesday run)

- **Cluster choice:** continued the Next Candidate Clusters rows. Fort Lupton and Eaton extend the Weld County towns
  beside the shipped Platteville, Hudson, Brighton, Dacono, Greeley, Severance, Windsor and Kersey pages. Lyons and
  Nederland extend the Northern Colorado / Estes Park row as Boulder County mountain gateways beside Longmont, Boulder and
  Estes Park. Basalt extends the Western Slope row beside Carbondale and Glenwood Springs. All five had current official
  park, shelter and special event rules. Swapped or deferred: Lochbuie (only an event/block party application, no park
  rules), Gilcrest (2022 form only; site returned 403 to fetches), Milliken (still no event guidance), New Castle (bot
  check again), Keenesburg (no parks page), Ault (thin; permit application not fetchable), Bennett (outdoor and
  pavilion rules not fetchable), Morrison (only the special event application and Town Hall form). Delta and Sheridan
  weren't re-checked.
- **New rich city pages:** Fort Lupton (`/locations/fort-lupton-co`); Eaton (`/locations/eaton-co`); Lyons
  (`/locations/lyons-co`); Nederland (`/locations/nederland-co`); Basalt (`/locations/basalt-co`).
  Similarity gate (rendered `<main>` editorial, 03_guardrail.py, block at cosine 0.85 / 5-gram Jaccard 0.50): all PASS.
  Fort Lupton 1,519 words, nearest cosine 0.439 (Boulder), Jaccard 0.015; Eaton 1,355, 0.364 (Timnath), 0.016; Lyons
  1,382, 0.388 (Westminster), 0.019; Nederland 1,262, 0.401 (Firestone), 0.021; Basalt 1,345, 0.396 (Firestone), 0.018.
  Highest 5-grams repeated against all older pages: 16.3% (Fort Lupton), mostly the shared hero copy, category intro and
  provider delivery-area bullet. Max sibling cosine 0.135 (city-normalized TF-IDF).
- **New resource guides** (publishedAt 2026-12-16, heroes shipped same day): Delivery, Setup and Pickup Rules for Event Rentals at
  Colorado Parks and Halls (`/resources/colorado-event-rental-setup-teardown-rules`); Fire Restrictions and Open Flames at
  Colorado Events (`/resources/colorado-event-fire-restrictions-guide`).
- **Heroes:** not generated this run (no image generation tool was available to the unattended run). Pages render
  without a photo; the seven heroes are on the Friday QA list (see hero-image-style.md).
- **Links:** nearby lists updated reciprocally on Platteville, Hudson, Brighton, Dacono (Fort Lupton); Greeley,
  Severance, Windsor, Kersey (Eaton); Longmont (Lyons); Boulder and Estes Park (Lyons, Nederland); Carbondale and Glenwood
  Springs (Basalt). The Lyons page links the fire restrictions guide and the Nederland page links the delivery and setup
  guide.
- **Source conflicts (flagged on page disclaimers, not resolved):** Fort Lupton shelter hours (9 a.m.-8 p.m. in the
  February 2025 agreement vs 10 a.m. to dusk in the 2023 packet) and alcohol (none in the 2025 agreement vs allowed with a
  special event liquor permit in 2023; 2025 used). Eaton's separate Park Use Rules form for shelters couldn't be reviewed
  (fetch blocked); Town Square rules used. Lyons partial cancellation refunds (7 to 30 days) differ between the
  reservations page and the FAQ; left out of copy. Nederland alcohol (posted park rules say none at any time; the
  application allows it with prior Town Clerk approval). Basalt registration form (first come, first served; a different
  staking deposit) vs the 2026 ordinance and fee schedule; attendee trigger stated as both "over 50" and "50 or larger"
  (50 or more used).
- **Not used:** shelter and room fees and deposits beyond rule mechanics; Basalt's garbled staking deposit figure.
- **Sources:** see used-keywords.md "Sources logged 2026-12-16".
- **Sitemap URLs:** 197, now 204. **Location pages:** 61, now 66. **Resource pages:** 22, now 24.

### 2026-12-10: ERF Weld County Towns and Federal Heights (make-up for the Wednesday 2026-12-09 run)

- **Cluster choice:** re-audited the Next Candidate Clusters rows. Mead and Platteville are named Northern Colorado
  candidates; Federal Heights is a named Denver infill candidate (Hyland Hills district pages now verifiable through the
  district's own WebTrac listing and park policies). Kersey and Hudson were added as in-cluster Weld County expansions
  next to the shipped Greeley, Evans, Brighton and Commerce City pages because their Town park rules, reservation forms,
  special event code and fire district pages were verifiable. Swapped or deferred: Milliken (still no special event,
  block party, street closure or tent guidance on the Town site; only a fee line), New Castle (official site still
  returns a bot check to fetches on 2026-12-10), Delta (only recreation center room rentals verified; no park or event
  permit rules), Sheridan (parks are South Suburban; City pages only give an in-person block party form, a business special
  event license and fees), LaSalle (parks page lists only basic rules such as no glass or dogs). Loveland, Fort Collins and Greeley upgrades stay on the list.
- **New rich city pages:** Mead (`/locations/mead-co`); Platteville (`/locations/platteville-co`); Kersey
  (`/locations/kersey-co`); Hudson (`/locations/hudson-co`); Federal Heights (`/locations/federal-heights-co`).
  Similarity gate: all five PASS against 56 existing pages (max cosine / closest / 5-gram Jaccard): Mead 0.439 windsor 0.028; Platteville 0.381 windsor 0.017; Kersey 0.418 timnath 0.018; Hudson 0.430 timnath 0.021; Federal Heights 0.370 wheat-ridge 0.020. Repeated text vs closest/all: 3.4-5.5% / 9.0-13.2%, mostly the shared category intro, hero supporting line and the standard provider delivery-area bullet. Max sibling cosine 0.39 (Mead vs Platteville).
- **New resource guides** (publishedAt 2026-12-10, heroes shipped): When Does a Colorado Event Need a Special Event Permit?
  (`/resources/colorado-special-event-permit-guide`); Renting a Colorado Community Center Room for an Event
  (`/resources/colorado-community-center-rental-guide`).
- **Heroes:** five city heroes + two resource heroes, 1080x720 WebP, QA passed unattended (see hero-image-style.md).
- **Links:** nearby lists updated reciprocally on Longmont, Firestone, Frederick, Berthoud, Johnstown (Mead); Firestone,
  Evans, Greeley (Platteville); Evans, Greeley (Kersey); Brighton, Commerce City, Thornton (Hudson); Westminster,
  Thornton, Northglenn, Broomfield (Federal Heights).
- **Source conflicts (left out of copy or flagged on page disclaimers, not resolved):** Mead refund cutoff (five business
  days in the shelter rules vs 10 days / 10 business days in the community event packet; left out of copy, flagged), Mead
  park-reservation ceiling (0-99 on the shelter rules vs "100 or more" on the Facilities page; 100 or more used, which
  both support) and alcohol lead times (14 business days for the shelter alcohol request vs 30 days for the special
  event liquor application; both stated as separate steps). Platteville community room capacity (about 150 dining on
  the Community Center page vs 250 people on the application; flagged). Kersey alcohol exception (Alcohol Permit vs
  Special Use Permit vs Special Event Liquor License across three Town pages) and damage deposit (none collected at
  booking vs a deposit kept for cleaning on the same form); both flagged. Federal Heights / Hyland Hills Carstens
  pavilion capacity (up to 50 vs fewer than 50 on the booking eligibility line; flagged). Hudson tent and stage
  thresholds come from draft 2024 IFC amendments posted by the Town (flagged as draft).
- **Not used:** shelter and room fees and rental rates; a Platteville ball field date claim from the earlier draft that
  no fetched source supported; Mead's older packet figures (Town Hall Community Room, superseded fee table).
- **Sources:** see used-keywords.md "Sources logged 2026-12-10".
- **Sitemap URLs:** 190, now 197. **Location pages:** 56, now 61. **Resource pages:** 20, now 22.

### 2026-12-02: ERF Northern Colorado II (Carbon Valley, Poudre Valley and Greeley Area)

- **Cluster choice:** named candidates from the Northern Colorado row of Next Candidate Clusters: Firestone, Dacono,
  Timnath and Wellington. Milliken was scoped and swapped out because the Town site has shelter rules but no special event,
  block party, street closure or tent guidance to verify (only a development Special Use Permit). Evans was added as an
  in-cluster expansion next to the shipped Greeley and Johnstown pages because its pavilion, party trailer, liquor and fire
  district sources were verifiable.
- **New rich city pages:** Firestone (`/locations/firestone-co`); Dacono (`/locations/dacono-co`); Timnath
  (`/locations/timnath-co`); Wellington (`/locations/wellington-co`); Evans (`/locations/evans-co`). Written to search
  intent and sourced facts, not padded. Similarity gate (03_guardrail.py, rendered main text vs the 51 existing ERF city pages from this build): all PASS, max cosine 0.455 (Firestone vs Frederick), max 5-gram Jaccard 0.038; Dacono 0.410 (Castle Pines), Timnath 0.424 (Windsor), Wellington 0.449 (Berthoud), Evans 0.414 (Montrose).
- **New resource guides** (publishedAt 2026-12-02, heroes shipped): Event Fencing, Barricades and Emergency Lanes in Colorado (`/resources/colorado-event-fencing-barricade-guide`); Event Trash, Recycling and Cleanup Plans in Colorado
  (`/resources/colorado-event-trash-recycling-guide`).
- **Heroes:** five city heroes + two resource heroes, 1080x720 WebP, QA passed unattended (see hero-image-style.md).
- **Links:** nearby lists updated reciprocally on Frederick, Longmont, Erie (Firestone); Frederick, Erie (Dacono); Fort
  Collins, Windsor, Severance (Timnath, Wellington); Greeley, Johnstown, Windsor (Evans).
- **Source conflicts (left out of copy or flagged on page disclaimers, not resolved):** Firestone shelter lead time (seven days on Parks & Trails vs seven business days on Parks & Facilities Reservations; flagged in the disclaimer) and the special event line (50 or more in the definition vs more than 50 for weddings on the reservations page; definition used). Timnath Special Use Application deadline (60 days vs 30 days inside the 2026 packet), earliest pavilion booking (90 vs 180 days), non-resident fee timing (at booking vs within 10 days) and parkland acreage (1,200+ vs 197 acres) on the same pages; all flagged in the disclaimer, acreage and timing left out of copy. Dacono's Fire Department page names both Frederick-Firestone Fire Protection District and Mountain View Fire Rescue; page tells readers to ask the City which district covers the address. Evans alcohol at Riverside Park ball fields (allowed with a special permit on the pavilion page vs strictly prohibited on the parks page); flagged in the disclaimer. Milliken's posted facility rental PDF fees differ from its online fees (not used).
- **Not used:** most fees and rental rates; Milliken; Poudre Fire Authority tent thresholds on the Timnath page (PFA page
  blocked to fetches; Timnath links to the Fort Collins page, whose thresholds come from the City of Fort Collins FAQ).
- **Sources:** see used-keywords.md "Sources logged 2026-12-02".
- **Sitemap URLs:** 183, now 190. **Location pages:** 51, now 56. **Resource pages:** 18, now 20.

### 2026-11-18: ERF Colorado Growth Towns (Glendale, NoCo, Carbon Valley, Roaring Fork)

- **Cluster choice:** named candidates from the Next Candidate Clusters table: Glendale (Denver infill row), Johnstown and
  Severance (Northern Colorado row), Carbondale (Western Slope row). New Castle was scoped and swapped out because the
  Town site (newcastlecolorado.org) returned a Cloudflare block from every fetch path, so its rules couldn't be verified.
  Frederick was added as an in-cluster expansion next to the shipped Erie and Longmont pages because its permit, block
  party and fire district sources were verifiable. Delta is still unverifiable (no official forms found).
- **New rich city pages:** Glendale (`/locations/glendale-co`); Johnstown (`/locations/johnstown-co`); Severance
  (`/locations/severance-co`); Carbondale (`/locations/carbondale-co`); Frederick (`/locations/frederick-co`). Written to
  search intent and sourced facts, not padded. Similarity gate (03_guardrail.py, rendered main text vs 46 ERF city
  pages): all PASS, max cosine 0.432 (Johnstown vs Windsor), max 5-gram Jaccard 0.027.
- **New resource guides** (publishedAt 2026-11-18, heroes shipped): Heating a Rented Event Tent in Colorado: Heaters, Propane and Fire Code Rules
  (`/resources/colorado-event-tent-heater-guide`); How Far Ahead to Book Event Rentals and Permits in Colorado
  (`/resources/colorado-event-rental-booking-timeline`).
- **Heroes:** five city heroes + two resource heroes, 1080x720 WebP, QA passed unattended (see hero-image-style.md).
- **Links:** nearby lists updated reciprocally on Denver, Aurora, Englewood, Cherry Hills Village (Glendale); Loveland,
  Windsor, Berthoud, Greeley (Johnstown); Windsor, Greeley, Fort Collins (Severance); Glenwood Springs, Rifle
  (Carbondale); Erie, Longmont, Broomfield (Frederick).
- **Source conflicts (left out of copy or flagged on page disclaimers, not resolved):** Windsor Severance Fire Rescue tent
  threshold (policy FP003, effective 2026-01-01: tents over 700 sq ft and temporary special event structures over
  400 sq ft, vs the live Windsor page's Town-guideline figures of tents over 600 / canopies over 900; Severance page
  omits the number). Severance lead time (Special Events page 14 business days vs online form and PDF 10), barricades
  (applicant-obtained/Public Works for a fee online vs Town-provided in the PDF) and alcohol (allowed with a Special
  Event Permit and liquor license online vs no alcohol in any park in the PDF); online rules used. Frederick private-event
  threshold ("over 100" on the permit page vs "100 or more" on the application) and block party fees (fee schedule vs
  form). Denver Fire guideline canopy thresholds differ inside its own documents (not used in the heater guide).
  Glendale's guidelines PDF still calls Glendale Park "Mir Park" (noted in the disclaimer).
- **Not used:** fees and rental rates (all cities); New Castle; Delta.
- **Sources:** see used-keywords.md "Sources logged 2026-11-18".
- **Sitemap URLs:** 176, now 183. **Location pages:** 46, now 51. **Resource pages:** 16, now 18.

### 2026-11-11: ERF Denver Infill III (South Metro, Superior and Edgewater)

- **Cluster choice:** Denver infill row named candidates Castle Pines, Superior and Edgewater. Sheridan was scoped and
  dropped: its parks run through South Suburban (already covered on Littleton and Lone Tree), and the City's own event
  sources online were too thin for a distinct page. Greenwood Village and Cherry Hills Village were added as in-cluster
  expansions next to the shipped Englewood, Centennial and Lone Tree pages, because park, permit and insurance rules were
  verifiable on official City documents. Rationale in content-strategy.md.
- **New rich city pages:** Castle Pines (`/locations/castle-pines-co`); Superior (`/locations/superior-co`); Edgewater
  (`/locations/edgewater-co`); Greenwood Village (`/locations/greenwood-village-co`); Cherry Hills Village
  (`/locations/cherry-hills-village-co`). Written to search intent and sourced facts, not padded.
- **New resource guides** (publishedAt 2026-11-11, heroes shipped): How to Make an Event Site Plan for a Colorado Permit
  (`/resources/colorado-event-site-plan-guide`); Accessible Event Rentals: Routes, Ramps, Flooring and Seating
  (`/resources/accessible-event-rental-guide`). Cross-linked to each other; Greenwood Village links both guides.
- **Heroes:** five city heroes + two resource heroes, 1080x720 WebP, 105–198 KB, QA passed unattended.
- **Links:** nearby lists updated reciprocally on Lone Tree, Castle Rock, Parker (Castle Pines); Louisville, Broomfield,
  Boulder, Lafayette (Superior); Lakewood, Wheat Ridge, Denver (Edgewater); Centennial, Englewood, Denver, Lone Tree
  (Greenwood Village); Englewood, Denver (Cherry Hills Village).
- **Source conflicts (flagged on page disclaimers, not resolved in copy):** Castle Pines alcohol and park hours (2011
  Ordinance 11-06 bans alcohol in parks except under a special events liquor license, while the 2022 pavilion policy
  allows beer and wine at Elk Ridge Park for adults 21+ during normal hours; park hours also differ). Superior event
  permit threshold and deadline (events page: 100 people / 45 days vs fee schedule: 150+ or food, alcohol or amplified
  music / Special Use Permit 30–90 days) and alcohol-permit deadline (events and block party pages: 30 days vs
  application and Code: 45 days). Greenwood Village cancellation terms differ between two City park pages. Edgewater's
  2027 special event application is listed as coming soon.
- **Not used:** fees and rental rates (all cities); Sheridan.
- **Sources:** see used-keywords.md "Sources logged 2026-11-11".
- **Sitemap URLs:** 169, now 176. **Location pages:** 41, now 46. **Resource pages:** 14, now 16.

### 2026-11-04: ERF West Metro, Lone Tree and East Boulder County Run

- **Cluster choice:** Denver infill row named candidates Wheat Ridge, Golden and Lone Tree; Federal Heights was scoped and
  dropped (official park and event pages too thin; only a fee schedule and a third-party code mirror found). Louisville
  and Lafayette added as in-cluster expansions next to the shipped Broomfield, Erie and Boulder pages because every
  required park/permit/fire source was verifiable on official City and fire district sites. Rationale in content-strategy.md.
- **New rich city pages** (rendered words in `<main>`): Wheat Ridge (`/locations/wheat-ridge-co`) ~1,410; Golden
  (`/locations/golden-co`) ~1,380; Lone Tree (`/locations/lone-tree-co`) ~1,340; Louisville (`/locations/louisville-co`)
  ~1,350; Lafayette (`/locations/lafayette-co`) ~1,410. Written to search intent and sourced facts, not padded.
- **New resource guides** (publishedAt 2026-11-04, heroes shipped): Colorado Block Party Permits
  (`/resources/colorado-block-party-permit-guide`); Event Insurance for Colorado Rentals
  (`/resources/colorado-event-insurance-guide`). Cross-linked to each other, the new city pages, the pavilion guide
  (block party guide added to its related list) and the inflatable guide (insurance guide added to its related list).
- **Heroes:** five city heroes + two resource heroes, 1080x720 WebP, 101–150 KB, QA passed unattended.
- **Links:** nearby lists updated reciprocally on Lakewood, Arvada, Denver (Wheat Ridge/Golden); Centennial, Parker,
  Littleton, Castle Rock (Lone Tree); Broomfield, Boulder, Erie (Louisville/Lafayette).
- **Source conflicts (flagged on page disclaimers, not resolved in copy):** Wheat Ridge inflatables (City Code Sec. 17-49
  allows tents, canopies and inflatables by director permit; the general park rules page says inflatables are prohibited
  in all parks) and group threshold (Code Sec. 17-24 "more than 25"; permit form "25 or more"). Golden pavilion season
  and weekend rates differ between the Park Rules page (May 18–Sept 20; $250 weekend) and the WebTrac listing (mid-May–
  September; Lions Park $220 Fri–Sun). Fees omitted. Louisville fire district tent-permit size threshold not stated on
  the pages reviewed (a search snippet said 10x10; unverified, omitted).
- **Not used:** fees and rental rates (all cities), Federal Heights, Lone Tree Golf Club pavilion rates.
- **Sources:** see used-keywords.md "Sources logged 2026-11-04".
- **Sitemap URLs:** 162 (live, includes provider pages from a4467da), now 169. **Location pages:** 36, now 41. **Resource pages:** 12, now 14.

### 2026-10-28: ERF Denver Metro Infill II Run

- **Cluster choice:** Denver infill row (Englewood, Northglenn, Broomfield named candidates) plus Commerce City and
  Brighton as in-cluster expansions; all official permit/park/fire sources verified. Rationale in content-strategy.md.
- **New rich city pages:** Englewood (`/locations/englewood-co`), Northglenn (`/locations/northglenn-co`), Broomfield
  (`/locations/broomfield-co`), Commerce City (`/locations/commerce-city-co`), Brighton (`/locations/brighton-co`).
  Written to search intent and sourced facts, not padded to a word count.
- **New resource guides** (publishedAt 2026-10-28, heroes shipped): Generators and Power for Colorado Events
  (`/resources/colorado-event-generator-power-guide`); Reserving a Colorado Park Pavilion for a Party
  (`/resources/colorado-park-pavilion-reservation-guide`). Cross-linked to each other and the new city pages.
- **Heroes:** five city heroes + two resource heroes, 1080x720 WebP, 86–179 KB, QA passed unattended.
- **Links:** nearby lists updated reciprocally on Denver, Littleton, Centennial, Thornton, Westminster, Erie, Boulder.
- **Source conflicts (facts omitted from copy):** Brighton shelter season (Facility Rentals: May–Oct 31; FAQ: mid-May
  to mid-September; Benedict page: May–Labor Day for some shelters) and shelter fees ($85/$105 vs FAQ $65/$75) — season
  and fees omitted. Brighton Fire tent permit threshold (Tent Permit Application: tents over 400 sq ft, exception for
  open-sided up to 700; event requirements form: canopies over 400 / tents over 700) — threshold omitted, readers told
  to confirm. Northglenn pavilion hours not used (only on search snippet). Broomfield Street Closure/Special Events
  permit lead time not used (document fetch timed out; unverified).
- **Sources:** see used-keywords.md "Sources logged 2026-10-28".
- **Sitemap URLs:** 57, now 64. **Location pages:** 31, now 36. **Resource pages:** 10, now 12.

### 2026-10-21: ERF Western Slope Run

- **New rich city pages** (`content/locations.ts`), rendered words in `<main>`: Fruita (`/locations/fruita-co`) ~1,470;
  Palisade (`/locations/palisade-co`) ~1,380; Montrose (`/locations/montrose-co`) ~1,470; Rifle (`/locations/rifle-co`)
  ~1,390; Glenwood Springs (`/locations/glenwood-springs-co`) ~1,430.
- **New resource guides** (`content/resources.ts`, publishedAt 2026-10-21, no heroImage yet): Special Event Liquor
  Permits in Colorado (`/resources/colorado-special-event-liquor-permit-guide`) ~1,150; Food Trucks and Food Vendors at
  Colorado Events (`/resources/colorado-event-food-vendor-guide`) ~1,000.
- **Links:** Grand Junction nearby list now fruita, palisade, montrose, rifle (reciprocal). Liquor guide added to wedding
  checklist related list.
- **Heroes:** not generated; pages render without `locationImages` / `heroImage` entries.
- **Source conflicts (facts omitted):** Montrose Events Use Permit threshold (Parks page: more than 75 people; City FAQ:
  over 100). Glenwood Springs permit attendance threshold (Facility Use Permit Policy: 50+; Resolution 2022-10 park rules:
  76+). Glenwood Springs tent permit size (Fire Dept form, 2015 IFC: tents over 200 sq ft / canopies over 400; Parks policy
  Sept 2024: 400 sq ft). Rifle event insurance (packet/terms: $2M aggregate, $5,000 medical; web FAQ: $1M combined
  single, terms $500 medical). Rifle liquor-event application lead time (packet: 90 days; Host a Special Event page: 60
  days, 90 only for Third Street). Garfield County temporary food vendor lead time (County page: 10 working days;
  Glenwood policy: 10 days).
- **Sources:** Fruita Special Event Permit Application and Park Shelter Reservations pages; Ordinances 2014-05, 2015-10,
  2025-17, 2026-04; Lower Valley FPD Resolution 9/18/2025-1. Palisade Parks page, Forms and Applications, Park & Facility
  Use Permit, fee schedule (June 2025). Montrose Parks, Trails & Sports Facilities page, City FAQs, Special Events Permit
  application (DR 8439 packet), Rotary Amphitheater page, Montrose Pavilion meeting & expo packet (2025). Rifle Host a
  Special Event page, Events Use Permit packet, Park Facility Reservations, Centennial Park Permit. Glenwood Springs Event
  Permits, Park Shelter Rentals, Facility Use Permit Policy (Sept 2024) and application, Resolution 2022-10, Fire Dept
  temporary membrane structure application. CDPHE retail food licensing; Mesa County Public Health food safety page;
  Garfield County Consumer Protection page; Colorado DOR SBG Special Events Permit page.
- **Sitemap URLs:** 50, now 57. **Location pages:** 26, now 31. **Resource pages:** 8, now 10.

### 2026-10-14: ERF Northern Colorado / Estes Park Run


- **Heroes shipped 2026-10-14** (follow-up): five Northern Colorado city heroes and both new resource heroes at 1080x720 WebP under 300 KB; registered in locationImages and resource heroImage; QA passed (Windsor regenerated once to remove tent lettering).

- **Cluster:** Northern Colorado / Estes Park, expanded with Berthoud and Erie (documented in `content-strategy.md`).
- **New rich city pages** (content in `content/locations.ts`), approximate rendered words in `<main>`:
  - Windsor (`/locations/windsor-co`), about 1,520 words.
  - Longmont (`/locations/longmont-co`), about 1,440 words.
  - Estes Park (`/locations/estes-park-co`), about 1,475 words.
  - Berthoud (`/locations/berthoud-co`), about 1,430 words.
  - Erie (`/locations/erie-co`), about 1,385 words.
- **New resource guides** (content in `content/resources.ts`, `publishedAt` 2026-10-14; no `heroImage` yet):
  - Bounce House and Party Rentals in Colorado (`/resources/colorado-inflatable-and-party-rental-guide`), about 1,240 words.
  - Stage, Sound and Lighting Rentals in Colorado (`/resources/colorado-stage-av-lighting-rental-guide`), about 1,220 words.
- **Links:** nearby lists updated on Fort Collins, Greeley, Loveland, Boulder, Westminster and Thornton (all reciprocal).
  New guides linked from new city closings; wedding checklist and tables guide related lists updated. "Inflatables and
  Party Rentals" and "Staging, AV and Lighting" removed from `plannedTopics` (section now hides when empty).
- **Heroes:** not generated this run (no image tool available to the executor). Pages ship without `locationImages` /
  `heroImage` entries; follow-up commit expected for 1080×720 WebP heroes under 300 KB.
- **Sources:**
  - Windsor: Town Special Activities page; Special Activity Guidelines (effective 01.01.2026); Parks page; Special Event
    Liquor Permit page; GIS page (Weld/Larimer parcels); Windsor Severance Fire Rescue tent requirements as published by
    the Town.
  - Longmont: City Clerk Special Events Permit / Use of Public Places page; Park Shelter Reservations page; Commercial
    Use page; eProval; About Longmont; NOAA Longmont 2 ESE (USC00055116) 1991–2020 normals.
  - Estes Park: NPS Rocky Mountain National Park Weddings page (updated 9/14/2026); Town event permits and venue pages
    (Bond Park, Performance Park, Riverside Plaza, O'Connor Pavilion); Larimer County Special Event Permits; Estes Valley
    Fire Protection District Construction and Remodels (2021 IFC); Visit Estes Park FAQ; NOAA Estes Park 3 SSE
    (USC00052761); NWS lightning guidance.
  - Berthoud: Town Special Events Permit page; Indoor & Outdoor Rentals and Pavilion Rental Request; 2025 Budget Book
    (Garden Spot / county split); Berthoud Fire Protection District Fire Special Permits; Larimer County Private Land
    Special Event rules.
  - Erie: Town History page; 2025 Community Profile; Community Events Permit; Facility & Park Rentals; Parks & Open Space
    Rules (Title 7 Ch. 6); Open Container / Private Event Permit; Facility Rental Guidelines; Mountain View Fire Rescue
    Communities We Serve.
  - Inflatable/party guide: CDLE Division of Oil & Public Safety amusement rides FAQ and 7 CCR 1101-12; Colorado 811
    notice requirements; city rules cross-linked from existing ERF location pages (Longmont, Windsor, Thornton,
    Centennial, Parker, Colorado Springs, Westminster, Berthoud, Littleton/South Suburban); NOAA normals; NWS lightning.
  - Stage/AV/lighting guide: Colorado DFPC 2021 IFC Ch. 31 (temporary special event structures, 3105.2 over 400 sq ft,
    3106 generator and weather provisions); C.R.S. 25-12-103; city and park noise/stage rules from existing ERF pages;
    RMNP wedding sound limits; NWS lightning.
- **Build / ship:** `npx tsc --noEmit`, `npm run lint`, `npm run build` passed. Commit `9770b65` pushed to `origin/main`.
  Production verified 2026-10-14 ~7:25 AM MT: seven new URLs return 200; sitemap has 50 URLs; resources hub no longer lists plannedTopics.
- **Deferred:** seven heroes; Fort Collins / Greeley / Boulder thin hub copy; unverified fire-permit thresholds for
  Mountain View Fire Rescue (Erie) and Estes Valley Fire Protection District; Windsor guideline late-fee vs. webpage
  "won't be reviewed" inconsistency (page cites the webpage statement).

### 2026-10-08: ERF Denver Infill Run 

- **Origin:** an interrupted run on 2026-10-07 left uncommitted drafts of all seven pages. This run re-verified them at
  official sources, corrected the facts that didn't match, wired heroes and links, and updated these references.
- **New rich city pages** (content in `content/locations.ts`), rendered words in `<main>`:
  - Littleton (`/locations/littleton-co`), about 1,570 words.
  - Centennial (`/locations/centennial-co`), about 1,470 words.
  - Westminster (`/locations/westminster-co`), about 1,470 words.
  - Thornton (`/locations/thornton-co`), about 1,480 words.
  - Parker (`/locations/parker-co`), about 1,470 words.
- **New resource guides** (content in `content/resources.ts`, `publishedAt` 2026-10-08; update if shipping later):
  - How Many Tables and Chairs Do I Need? (`/resources/how-many-tables-and-chairs-do-i-need`), about 1,575 words.
  - Event Restroom Rentals (`/resources/event-restroom-rental-guide`), about 1,325 words.
- **Links:** nearby lists updated on Denver, Aurora, Lakewood, Arvada, Boulder and Castle Rock (all reciprocal). New
  resource links from the size guide (in-body and related), the wedding checklist (in-body and related) and the Fountain,
  Woodland Park and Pueblo closings. "Tables and Seating" and "Event Restrooms" removed from `plannedTopics`.
- **Heroes:** `public/images/locations/<slug>-event-rentals.webp` for the five cities and
  `public/images/resources/<slug>.webp` for both guides (1080x720 WebP, 90 to 216 KB, Adam-generated and approved).
- **Sources:**
  - Littleton: City Event Permits page; Neighborhood and Private Parties page; City Permits and Licenses page; South
    Suburban Parks and Recreation Park and Trail Rules (Sept. 2023) and Shelter Rentals & Special Events FAQ; South Metro
    Fire Rescue special event permits page.
  - Centennial: City History page; Parks, Trails & Open Spaces and Park and Recreation Districts pages; Centennial Center
    Park page; Make a Park Reservation page; Centennial Center Park Rules and Regulations (Sec. 11-7-30), Administrative
    Policy 2012-AP-01 and Use Restriction Exemption/Special Events Application; Permits for Special Events page; Apply for
    a Temporary Use Permit page; Block Party/Street Closure Request page; South Metro Fire Rescue; C.R.S. 44-5-102.
  - Westminster: Park Pavilions page (2026 season status, rules, capacities); Rules & Regulations page; Special Event
    Permits page; Special Event – Temporary Use Permit Application Packet; Westminster Fire Department Special Events
    requirements; Standley Lake Regional Park page; City elections/housing pages (Sheridan Boulevard county line).
  - Thornton: City Code Ch. 46 (Secs. 46-32, 46-37, 46-40, 46-42, 46-44) via Municode; Carpenter Park page; Recreation
    Rentals and Parks & Planning pages; Open Space page (2,500 acres, 140 miles); Temporary Use Permit checklist; Sound
    Permit application; City Clerk Special Events (liquor) Permit packet.
  - Parker: Parker Parks and Recreation Hosting an Event page and Park, Shelter, Court and Field Rentals page; Town
    Community Event Permits page and guide; Building/Fire and Life Safety event permits page and A-Z supplement; NWS
    lightning safety.
  - Tables and chairs guide: CU Boulder Events Planning & Catering venue fact sheet; CU Denver Jake Jabs Event Center
    page; 2021 IFC Table 1004.5 and Chapter 31 (Secs. 3103.6, 3103.12, Table 3103.12.1) via UpCodes (Colorado DFPC
    edition); DFPC adopted codes page; 2010 ADA Standards 226.1, 902; Thornton, Centennial and Pueblo venue pages.
  - Restroom guide: Mesa County Public Health Guide for Special Event Coordinators (2024); 2010 ADA Standards 213.2
    exception and 104.2; Westminster pavilion page and special event packet; City of Fountain Special Events Permit
    Application; Woodland Park Temporary Use Permit; Parker Hosting an Event page; Littleton Event Permits page; Denver
    Parks and Recreation Event Logistics Guide; NOAA 1991–2020 normals (Pueblo).
- **Sitemap URLs:** 36, now 43. **Location pages:** 16, now 21. **Resource pages:** 4, now 6.

### 2026-10-02: ERF Resource Run

- **New resource guides** (content in `content/resources.ts`, published 2026-10-02):
  - Colorado Outdoor Event Tent Planning: Wind, Hail, Lightning, Altitude and Permits
    (`/resources/colorado-outdoor-event-tent-planning`), about 2,420 words in `<main>`. Sections: why Colorado changes the
    plan (at-a-glance table), lightning, hail, wind and anchoring, altitude, tent permits by city, site plan, provider
    questions, Pikes Peak region links.
  - Colorado Wedding Rental Checklist: What to Book, When to Confirm, What to Ask
    (`/resources/colorado-wedding-rental-checklist`), about 1,860 words in `<main>`. Sections: start with the site,
    core rental list, milestone timeline (table) plus city permit deadlines, provider questions, weather plan, marriage
    license, local notes, final-week checklist.
- **Links:** each guide links in-body to Colorado Springs, Monument, Manitou Springs, Woodland Park, Fountain and Pueblo,
  the relevant categories, both tent guides and each other. Reciprocal: the tent cost guide now links (in-body and
  related cards) to the size guide and the tent planning guide; the size guide links to the tent planning guide. City
  `considerations.closing` links: Colorado Springs, Monument, Manitou Springs, Woodland Park and Pueblo link both
  guides; Fountain links the tent planning guide.
- **Resources hub:** "Tent Sizing and Planning" and "Wedding Rentals" removed from `plannedTopics`.
- **Hero support:** optional `heroImage { src, alt }` added to `ResourceArticle` and rendered in the resource hero
  (3:2 frame, same as city pages). Heroes shipped in a follow-up commit the same day: `public/images/resources/<slug>.webp` (1080x720 WebP, about 125 KB each, Adam-generated and approved).
- **Sources:**
  - Weather: NWS Lightning Safety Overview, Lightning Safety When Outdoors and Lightning Science pages; NWS Pueblo
    June (lightning), July (monsoon) and August (climate) 2026 safety outreach PDFs, including the June 13, 2018 hail
    event; NWS severe thunderstorm criteria (58 mph, 1 inch hail); NOAA NSSL Severe Weather 101 hail and damaging winds
    pages; NOAA 1991–2020 normals (Colorado Springs and Pueblo airports); WHO UV and altitude Q&A; Honda generator
    owner's manual (altitude power loss); Colorado 811.
  - Permits: 2021 International Fire Code Section 3103.2 and 3103.9 (via UpCodes); Colorado Springs Fire Department
    tents, canopies and membrane structures page; Colorado Springs Weddings in Parks page and park permit guide; City of
    Manitou Springs Special Event Use Guide 2026; Town of Monument 2026 Special Events Application packet; City of
    Woodland Park 2026 Temporary Use Permit; City of Fountain Parks Rules and Event Permit Application; Pueblo Fire
    Department Tent and Membrane Structure Permit Application; Pueblo Municipal Code Sec. 10-1-5.
  - Marriage license: El Paso County Clerk and Recorder marriage license page and Recording FAQs; Pueblo County Clerk
    and Recorder marriage license page; C.R.S. 14-2-109 (as cited by both clerks).
- **Sitemap URLs:** 34, now 36. **Resource pages:** 2, now 4.

### 2026-10-01: ERF Batch 2

- **New rich city pages** (content in `content/locations.ts`):
  - Fountain (`/locations/fountain-co`). Angle: park and community events next to Fort Carson; the City provides no
    tents, port-o-lets, tables or chairs; park rules (no staking, no potable water, sound approval, no vehicles on
    turf); Thunder in the Valley.
  - Pueblo (`/locations/pueblo-co`). Angle: lower and hotter (NOAA normals); municipal-code park permits; George L.
    Williams Hall has no tables or chairs; Riverwalk venues; Convention Center in-house catering/AV; State Fair;
    Chile & Frijoles; revocable street-closure permits.
- **Colorado Springs hub upgrade** (`/locations/colorado-springs-co`): thin page upgraded to rich fields (5 intro
  paragraphs including the in-body hub links to Monument, Manitou Springs, Woodland Park, Fountain, Pueblo and Castle Rock;
  6 use cases; 10 considerations; 10-item checklist; 5 FAQs). URL, hero and alt unchanged.
- **Heroes:** `public/images/locations/fountain-co-event-rentals.webp` (124 KB) and `pueblo-co-event-rentals.webp`
  (161 KB), 1080x720 WebP, Adam-approved.
- **Nearby links:** Fountain → Colorado Springs, Pueblo, Monument; Pueblo → Fountain, Colorado Springs; Colorado
  Springs → Monument, Manitou Springs, Woodland Park, Fountain, Pueblo, Castle Rock; Fountain added to Monument.
- **Sources:**
  - Fountain: City of Fountain Parks & Open Space page (reservations, electricity), Parks Rules & Regulations, Event
    Permit Application (City provides no tents, port-o-lets, tables or chairs; event map; car show barrier), About Fountain
    (1859/1903, Fort Carson 1942, District 8), city 2026 annual events list; NOAA normals (Colorado Springs airport).
  - Pueblo: NOAA 1991–2020 normals (Pueblo Memorial Airport, USW00093058); USGS GNIS elevation; City Park Pavilions
    page; Mineral Palace Park facility page; Pueblo Municipal Code Title X Ch. 1 (Sec. 10-1-5 and park rules on tents
    and alcohol); Pueblo Fire Department tent application; City Special Events (revocable permit) page; Police parade
    permit; City Clerk special event liquor permit info; Pueblo Riverwalk Facility Rentals; Pueblo Convention Center;
    Colorado State Fair; Chile & Frijoles Festival.
  - Colorado Springs: City Weddings in Parks page; park permit guide; Fire Department tents/canopies page; NOAA normals
    (USW00093037); NWS lightning safety.
- **Sitemap URLs:** 32, now 34. **Location pages:** 14, now 16.

### 2026-10-01: ERF Batch 1

- **New rich city pages** (content in `content/locations.ts`):
  - Monument (`/locations/monument-co`), about 1,410 words in `<main>`. Angle: Tri-Lakes and the Palmer Divide;
    the Town's tent temporary use permit, separate from the special event permit.
  - Manitou Springs (`/locations/manitou-springs-co`), about 1,410 words. Angle: historic destination-wedding town;
    site plan showing tents and fencing; deadlines 60, 30 and 14 days out; Garden of the Gods limits push receptions
    to rented setups.
  - Woodland Park (`/locations/woodland-park-co`), about 1,390 words. Angle: 8,465 ft; the 45-day Temporary Use
    Permit; site plan showing toilets and handwashing; highway permits; Forest Service permit for 75+ people.
- **Heroes:** `public/images/locations/<slug>-event-rentals.webp` (1080x720 WebP, 108 to 132 KB, Adam-approved).
- **Reciprocal nearby links:** `woodland-park-co` added to Colorado Springs, `monument-co` added to Castle Rock.
- **Image alt text:** `content/locationImages.ts` is now `{ src, alt }`. The alt text renders on the city page hero and
  on the hub cards. The four older images got descriptive alt text.
- **New `app/sitemap.ts`** (data-driven, 32 URLs; `/providers` excluded) and **new `app/robots.ts`** (allow all, plus
  the sitemap URL).
- **Root metadata:** default title "Event Rental Finder | Find Event Rentals in Colorado" plus a description. No title
  template was added.
- **Sources:**
  - Monument: Town of Monument Special Event Permits page and the 2026 Special Events Application packet; USGS GNIS
    elevation; Town of Palmer Lake history (Palmer Divide); Town 4th of July page; USAFA graduation traffic notice; NWS
    lightning safety.
  - Manitou Springs: City of Manitou Springs Special Event Use Guide 2026, Facility Rentals page and Welcome page;
    History Colorado (Manitou Springs Historic District); Emma Crawford Coffin Races page; City of Colorado Springs
    "Weddings in Parks" (Garden of the Gods rules).
  - Woodland Park: City of Woodland Park 2026 Temporary Use Permit application, FAQs and City Park Rental Application;
    Visit Woodland Park; WHO UV and altitude Q&A; CPW Mueller State Park group and event page; USFS noncommercial group
    use permits; NWS lightning safety.
- **Sitemap URLs:** 0, now 32. **Location pages:** 11, now 14.

---

## Core Pages

| Page | URL | In sitemap |
|---|---|---|
| Home | https://www.eventrentalfinder.com/ | Yes |
| Locations hub | https://www.eventrentalfinder.com/locations | Yes |
| Categories hub | https://www.eventrentalfinder.com/categories | Yes |
| Resources hub | https://www.eventrentalfinder.com/resources | Yes |
| List Your Business | https://www.eventrentalfinder.com/list-your-business | Yes |
| Contact | https://www.eventrentalfinder.com/contact | Yes |
| Providers | https://www.eventrentalfinder.com/providers | No (empty page) |

## Location Pages (76)

| City | County | Format | URL | Added |
|---|---|---|---|---|
| Denver | Denver County | Thin | https://www.eventrentalfinder.com/locations/denver-co | Before Batch 1 |
| Colorado Springs | El Paso County | Rich (hub, upgraded 2026-10-01) | https://www.eventrentalfinder.com/locations/colorado-springs-co | Before Batch 1 |
| Fort Collins | Larimer County | Thin | https://www.eventrentalfinder.com/locations/fort-collins-co | Before Batch 1 |
| Boulder | Boulder County | Thin | https://www.eventrentalfinder.com/locations/boulder-co | Before Batch 1 |
| Greeley | Weld County | Thin | https://www.eventrentalfinder.com/locations/greeley-co | Before Batch 1 |
| Grand Junction | Mesa County | Thin | https://www.eventrentalfinder.com/locations/grand-junction-co | Before Batch 1 |
| Aurora | Arapahoe County | Rich | https://www.eventrentalfinder.com/locations/aurora-co | Before Batch 1 |
| Lakewood | Jefferson County | Rich | https://www.eventrentalfinder.com/locations/lakewood-co | Before Batch 1 |
| Arvada | Jefferson County | Rich | https://www.eventrentalfinder.com/locations/arvada-co | Before Batch 1 |
| Castle Rock | Douglas County | Rich | https://www.eventrentalfinder.com/locations/castle-rock-co | Before Batch 1 |
| Loveland | Larimer County | Rich | https://www.eventrentalfinder.com/locations/loveland-co | Before Batch 1 |
| Monument | El Paso County | Rich | https://www.eventrentalfinder.com/locations/monument-co | 2026-10-01 |
| Manitou Springs | El Paso County | Rich | https://www.eventrentalfinder.com/locations/manitou-springs-co | 2026-10-01 |
| Woodland Park | Teller County | Rich | https://www.eventrentalfinder.com/locations/woodland-park-co | 2026-10-01 |
| Fountain | El Paso County | Rich | https://www.eventrentalfinder.com/locations/fountain-co | 2026-10-01 |
| Pueblo | Pueblo County | Rich | https://www.eventrentalfinder.com/locations/pueblo-co | 2026-10-01 |
| Littleton | Arapahoe County | Rich | https://www.eventrentalfinder.com/locations/littleton-co | 2026-10-08 |
| Centennial | Arapahoe County | Rich | https://www.eventrentalfinder.com/locations/centennial-co | 2026-10-08 |
| Westminster | Adams and Jefferson Counties | Rich | https://www.eventrentalfinder.com/locations/westminster-co | 2026-10-08 |
| Thornton | Adams County | Rich | https://www.eventrentalfinder.com/locations/thornton-co | 2026-10-08 |
| Parker | Douglas County | Rich | https://www.eventrentalfinder.com/locations/parker-co | 2026-10-08 |

| Windsor | Weld and Larimer Counties | Rich | https://www.eventrentalfinder.com/locations/windsor-co | 2026-10-14 |
| Longmont | Boulder and Weld Counties | Rich | https://www.eventrentalfinder.com/locations/longmont-co | 2026-10-14 |
| Estes Park | Larimer County | Rich | https://www.eventrentalfinder.com/locations/estes-park-co | 2026-10-14 |
| Berthoud | Larimer and Weld Counties | Rich | https://www.eventrentalfinder.com/locations/berthoud-co | 2026-10-14 |
| Erie | Boulder and Weld Counties | Rich | https://www.eventrentalfinder.com/locations/erie-co | 2026-10-14 |
| Fruita | Mesa County | Rich | https://www.eventrentalfinder.com/locations/fruita-co | 2026-10-21 |
| Palisade | Mesa County | Rich | https://www.eventrentalfinder.com/locations/palisade-co | 2026-10-21 |
| Montrose | Montrose County | Rich | https://www.eventrentalfinder.com/locations/montrose-co | 2026-10-21 |
| Rifle | Garfield County | Rich | https://www.eventrentalfinder.com/locations/rifle-co | 2026-10-21 |
| Glenwood Springs | Garfield County | Rich | https://www.eventrentalfinder.com/locations/glenwood-springs-co | 2026-10-21 |
| Englewood | Arapahoe County | Rich | https://www.eventrentalfinder.com/locations/englewood-co | 2026-10-28 |
| Northglenn | Adams County | Rich | https://www.eventrentalfinder.com/locations/northglenn-co | 2026-10-28 |
| Broomfield | City and County of Broomfield | Rich | https://www.eventrentalfinder.com/locations/broomfield-co | 2026-10-28 |
| Commerce City | Adams County | Rich | https://www.eventrentalfinder.com/locations/commerce-city-co | 2026-10-28 |
| Brighton | Adams County | Rich | https://www.eventrentalfinder.com/locations/brighton-co | 2026-10-28 |
| Wheat Ridge | Jefferson County | Rich | https://www.eventrentalfinder.com/locations/wheat-ridge-co | 2026-11-04 |
| Golden | Jefferson County | Rich | https://www.eventrentalfinder.com/locations/golden-co | 2026-11-04 |
| Lone Tree | Douglas County | Rich | https://www.eventrentalfinder.com/locations/lone-tree-co | 2026-11-04 |
| Louisville | Boulder County | Rich | https://www.eventrentalfinder.com/locations/louisville-co | 2026-11-04 |
| Lafayette | Boulder County | Rich | https://www.eventrentalfinder.com/locations/lafayette-co | 2026-11-04 |
| Castle Pines | Douglas County | Rich | https://www.eventrentalfinder.com/locations/castle-pines-co | 2026-11-11 |
| Superior | Boulder County | Rich | https://www.eventrentalfinder.com/locations/superior-co | 2026-11-11 |
| Edgewater | Jefferson County | Rich | https://www.eventrentalfinder.com/locations/edgewater-co | 2026-11-11 |
| Greenwood Village | Arapahoe County | Rich | https://www.eventrentalfinder.com/locations/greenwood-village-co | 2026-11-11 |
| Cherry Hills Village | Arapahoe County | Rich | https://www.eventrentalfinder.com/locations/cherry-hills-village-co | 2026-11-11 |
| Glendale | Arapahoe County | Rich | https://www.eventrentalfinder.com/locations/glendale-co | 2026-11-18 |
| Johnstown | Weld and Larimer Counties | Rich | https://www.eventrentalfinder.com/locations/johnstown-co | 2026-11-18 |
| Severance | Weld County | Rich | https://www.eventrentalfinder.com/locations/severance-co | 2026-11-18 |
| Carbondale | Garfield County | Rich | https://www.eventrentalfinder.com/locations/carbondale-co | 2026-11-18 |
| Frederick | Weld County | Rich | https://www.eventrentalfinder.com/locations/frederick-co | 2026-11-18 |
| Firestone | Weld County | Rich | https://www.eventrentalfinder.com/locations/firestone-co | 2026-12-02 |
| Dacono | Weld County | Rich | https://www.eventrentalfinder.com/locations/dacono-co | 2026-12-02 |
| Timnath | Larimer County | Rich | https://www.eventrentalfinder.com/locations/timnath-co | 2026-12-02 |
| Wellington | Larimer County | Rich | https://www.eventrentalfinder.com/locations/wellington-co | 2026-12-02 |
| Evans | Weld County | Rich | https://www.eventrentalfinder.com/locations/evans-co | 2026-12-02 |
| Mead | Weld County | Rich | https://www.eventrentalfinder.com/locations/mead-co | 2026-12-10 |
| Platteville | Weld County | Rich | https://www.eventrentalfinder.com/locations/platteville-co | 2026-12-10 |
| Kersey | Weld County | Rich | https://www.eventrentalfinder.com/locations/kersey-co | 2026-12-10 |
| Hudson | Weld County | Rich | https://www.eventrentalfinder.com/locations/hudson-co | 2026-12-10 |
| Federal Heights | Adams County | Rich | https://www.eventrentalfinder.com/locations/federal-heights-co | 2026-12-10 |
| Fort Lupton | Weld County | Rich | https://www.eventrentalfinder.com/locations/fort-lupton-co | 2026-12-16 |
| Eaton | Weld County | Rich | https://www.eventrentalfinder.com/locations/eaton-co | 2026-12-16 |
| Lyons | Boulder County | Rich | https://www.eventrentalfinder.com/locations/lyons-co | 2026-12-16 |
| Nederland | Boulder County | Rich | https://www.eventrentalfinder.com/locations/nederland-co | 2026-12-16 |
| Basalt | Eagle and Pitkin Counties | Rich | https://www.eventrentalfinder.com/locations/basalt-co | 2026-12-16 |
| Aspen | Pitkin County | Rich | https://www.eventrentalfinder.com/locations/aspen-co | 2026-12-23 |
| Vail | Eagle County | Rich | https://www.eventrentalfinder.com/locations/vail-co | 2026-12-23 |
| Avon | Eagle County | Rich | https://www.eventrentalfinder.com/locations/avon-co | 2026-12-23 |
| Breckenridge | Summit County | Rich | https://www.eventrentalfinder.com/locations/breckenridge-co | 2026-12-23 |
| Frisco | Summit County | Rich | https://www.eventrentalfinder.com/locations/frisco-co | 2026-12-23 |
| Dillon | Summit County | Rich | https://www.eventrentalfinder.com/locations/dillon-co | 2026-12-30 |
| Silverthorne | Summit County | Rich | https://www.eventrentalfinder.com/locations/silverthorne-co | 2026-12-30 |
| Eagle | Eagle County | Rich | https://www.eventrentalfinder.com/locations/eagle-co | 2026-12-30 |
| Gypsum | Eagle County | Rich | https://www.eventrentalfinder.com/locations/gypsum-co | 2026-12-30 |
| Snowmass Village | Pitkin County | Rich | https://www.eventrentalfinder.com/locations/snowmass-village-co | 2026-12-30 |

## Category Pages (10)

| Category | URL |
|---|---|
| Tent Rentals | https://www.eventrentalfinder.com/categories/tent-rentals |
| Table & Chair Rentals | https://www.eventrentalfinder.com/categories/table-chair-rentals |
| Party Rentals | https://www.eventrentalfinder.com/categories/party-rentals |
| Wedding Rentals | https://www.eventrentalfinder.com/categories/wedding-rentals |
| Inflatable Rentals | https://www.eventrentalfinder.com/categories/inflatable-rentals |
| Restroom Trailer Rentals | https://www.eventrentalfinder.com/categories/restroom-trailer-rentals |
| Photo Booth Rentals | https://www.eventrentalfinder.com/categories/photo-booth-rentals |
| Dance Floor Rentals | https://www.eventrentalfinder.com/categories/dance-floor-rentals |
| Stage Rentals | https://www.eventrentalfinder.com/categories/stage-rentals |
| AV & Lighting Rentals | https://www.eventrentalfinder.com/categories/av-lighting-rentals |

## Resource Pages (28)

| Title | URL | Published |
|---|---|---|
| How Much Does a Tent Rental Cost? | https://www.eventrentalfinder.com/resources/tent-rental-cost | 2026-09-24 |
| What Size Tent Do I Need for My Event? | https://www.eventrentalfinder.com/resources/what-size-tent-do-i-need | 2026-09-24 |
| Colorado Outdoor Event Tent Planning: Wind, Hail, Lightning, Altitude and Permits | https://www.eventrentalfinder.com/resources/colorado-outdoor-event-tent-planning | 2026-10-02 |
| Colorado Wedding Rental Checklist: What to Book, When to Confirm, What to Ask | https://www.eventrentalfinder.com/resources/colorado-wedding-rental-checklist | 2026-10-02 |
| How Many Tables and Chairs Do I Need? Event Seating, Layouts and Spacing | https://www.eventrentalfinder.com/resources/how-many-tables-and-chairs-do-i-need | 2026-10-08 |
| Event Restroom Rentals: Trailers vs. Portable Units, How Many, and Colorado Site Rules | https://www.eventrentalfinder.com/resources/event-restroom-rental-guide | 2026-10-08 |
| Bounce House and Party Rentals in Colorado: Permits, Anchoring, Power and Safety | https://www.eventrentalfinder.com/resources/colorado-inflatable-and-party-rental-guide | 2026-10-14 |
| Stage, Sound and Lighting Rentals in Colorado: Permits, Power, Noise and Weather | https://www.eventrentalfinder.com/resources/colorado-stage-av-lighting-rental-guide | 2026-10-14 |
| Special Event Liquor Permits in Colorado: Who Qualifies, Timelines and Park Alcohol Rules | https://www.eventrentalfinder.com/resources/colorado-special-event-liquor-permit-guide | 2026-10-21 |
| Food Trucks and Food Vendors at Colorado Events: Health Permits, Fire Checks and Site Planning | https://www.eventrentalfinder.com/resources/colorado-event-food-vendor-guide | 2026-10-21 |
| Generators and Power for Colorado Events: Placement, Permits and Park Outlets | https://www.eventrentalfinder.com/resources/colorado-event-generator-power-guide | 2026-10-28 |
| Reserving a Colorado Park Pavilion for a Party: Permits, Rules and What to Rent | https://www.eventrentalfinder.com/resources/colorado-park-pavilion-reservation-guide | 2026-10-28 |
| Colorado Block Party Permits: Street Closures, Barricades, Music and Rentals | https://www.eventrentalfinder.com/resources/colorado-block-party-permit-guide | 2026-11-04 |
| Event Insurance for Colorado Rentals: Certificates, Additional Insured and Deadlines | https://www.eventrentalfinder.com/resources/colorado-event-insurance-guide | 2026-11-04 |
| How to Make an Event Site Plan for a Colorado Permit | https://www.eventrentalfinder.com/resources/colorado-event-site-plan-guide | 2026-11-11 |
| Accessible Event Rentals: Routes, Ramps, Flooring and Seating | https://www.eventrentalfinder.com/resources/accessible-event-rental-guide | 2026-11-11 |
| Heating a Rented Event Tent in Colorado: Heaters, Propane and Fire Code Rules | https://www.eventrentalfinder.com/resources/colorado-event-tent-heater-guide | 2026-11-18 |
| How Far Ahead to Book Event Rentals and Permits in Colorado | https://www.eventrentalfinder.com/resources/colorado-event-rental-booking-timeline | 2026-11-18 |
| Event Fencing, Barricades and Emergency Lanes in Colorado | https://www.eventrentalfinder.com/resources/colorado-event-fencing-barricade-guide | 2026-12-02 |
| Event Trash, Recycling and Cleanup Plans in Colorado | https://www.eventrentalfinder.com/resources/colorado-event-trash-recycling-guide | 2026-12-02 |
| When Does a Colorado Event Need a Special Event Permit? | https://www.eventrentalfinder.com/resources/colorado-special-event-permit-guide | 2026-12-10 |
| Renting a Colorado Community Center Room for an Event | https://www.eventrentalfinder.com/resources/colorado-community-center-rental-guide | 2026-12-10 |
| Delivery, Setup and Pickup Rules for Event Rentals at Colorado Parks and Halls | https://www.eventrentalfinder.com/resources/colorado-event-rental-setup-teardown-rules | 2026-12-16 |
| Fire Restrictions and Open Flames at Colorado Events: Grills, Candles, Fire Pits and Tents | https://www.eventrentalfinder.com/resources/colorado-event-fire-restrictions-guide | 2026-12-16 |
| Colorado Event Noise Ordinances, Amplified Sound Permits & Curfews | https://www.eventrentalfinder.com/resources/colorado-event-noise-curfew-guide | 2026-12-23 |
| Colorado Mountain & High-Altitude Event Rental Planning Guide | https://www.eventrentalfinder.com/resources/colorado-mountain-high-altitude-event-rental-guide | 2026-12-23 |
| Weddings and Group Events on Colorado National Forest Land: Permits, Group Size and Rentals | https://www.eventrentalfinder.com/resources/colorado-national-forest-wedding-event-permit-guide | 2026-12-30 |
| Booking Parks and Pavilions in Colorado Mountain Towns: Opening Days, Seasons and Blackout Dates | https://www.eventrentalfinder.com/resources/colorado-mountain-town-venue-booking-season-guide | 2026-12-30 |

### 2026-10-23: ERF QA expansion of thin hub pages
- **Expanded (official sources only):** Denver, Fort Collins, Boulder, Greeley (about 1,600 words each, up from about 290).
- **Sources:** Denver (Picnic Permits, Special Occasion/Public Event Permits, Office of Special Events planning guide and checklist, DFD event guidelines); Fort Collins (Special Event Permits, FAQs, Field Reservations and Shelter Rentals, Parks Rules); Boulder (Special Events pages and handbook, Park Shelter Reservations, Temporary Event Application, park special event guidelines); Greeley (Island Grove Rules Handbook rev. 3.11.26, Special Event Permit checklist, Liquor Licensing, Public Space Permitting, Fire Prevention permits).
- **Source conflicts left out of copy (flagged on page disclaimers):** Fort Collins park-event attendance thresholds (100 / 200 / 250 across City pages), reservable shelter count, and which parks allow alcohol permits; Boulder Special Event approval lead time (handbook 364-120 days vs shelter page "up to 90 days"); Greeley insurance-certificate deadline (30 days vs two weeks) and no verifiable tent size threshold.
- **Rejected source:** a Fire Prevention tent bulletin found under a Greeley search belongs to Greenville, SC; not used.
- **Titles shortened:** six resource guides (under 60 characters rendered).
- **Heroes:** Greeley has no hero image (needs 3:2 1080x720 WebP under 300KB); Denver, Fort Collins and Boulder still use older PNG heroes.

## Machine-Readable

| File | URL |
|---|---|
| Sitemap (385 URLs as built 2026-12-30, including provider pages) | https://www.eventrentalfinder.com/sitemap.xml |
| Robots | https://www.eventrentalfinder.com/robots.txt |


## Batch — 2026-12-23 (Mountain & Resort Corridor: Roaring Fork, Vail Valley & Summit County)

**New city pages (5, all with 1080x720 WebP heroes):**
- /locations/aspen-co — Aspen, CO (Pitkin County) | Gate: cosine 0.358, 5-gram Jaccard 0.004 vs denver-co (PASS) | Sources: aspen.gov/837/A-Park, aspen.gov/385/Special-Events-Principles-Policies, aspenfire.com/tent-permit-requirements
- /locations/vail-co — Vail, CO (Eagle County) | Gate: cosine 0.323, 5-gram Jaccard 0.003 vs berthoud-co (PASS) | Sources: vailgov.com/business/vail-event-permits/special-event-permits-full-page/, vail.gov/government/departments/fire/fire-permits/operational-fire-permits, vail.gov/government/donovan-pavilion/resources/frequently-asked-questions, vail.gov/government/donovan-pavilion/services/, vailrec.com/groups-private-events
- /locations/avon-co — Avon, CO (Eagle County) | Gate: cosine 0.270, 5-gram Jaccard 0.002 vs windsor-co (PASS) | Sources: avon.org/895, avon.org/2349/Event-Venues, avon.org/488/Rules-Regulations, avon.org/DocumentCenter/View/19616/Application-Permit-for-Outdoor-Sound, eagleriverfire.org (2021 IFC Amendments)
- /locations/breckenridge-co — Breckenridge, CO (Summit County) | Gate: cosine 0.242, 5-gram Jaccard 0.001 vs berthoud-co (PASS) | Sources: townofbreckenridge.com/departments/administration-town-manager-s-office/permitting/special-events-permitting, breckenridgerecreation.com/home/showdocument?id=2394 (Carter Park Pavilion), rwbfire.org/files/fc548c21a/Tent+and+Canopy+Policy.pdf
- /locations/frisco-co — Frisco, CO (Summit County) | Gate: cosine 0.306, 5-gram Jaccard 0.002 vs monument-co (PASS) | Sources: townoffrisco.com/things-to-do/reserve-a-park-or-facility/, friscogov.com/departments/recreation/events/special-event-permitting/, summitfire.org

**New resource guides (2, both with 1080x720 WebP heroes):**
- /resources/colorado-event-noise-curfew-guide — Colorado Event Noise Ordinances, Amplified Sound Permits & Curfews (Sources: C.R.S. § 25-12-103, Avon Ch. 5.24, Aspen, Vail, Basalt, Lyons municipal rules)
- /resources/colorado-mountain-high-altitude-event-rental-guide — Colorado Mountain & High-Altitude Event Rental Planning Guide (Sources: Red, White & Blue Fire Tent Weight Policy, Aspen Fire, Eagle County / Avon, Frisco, Vail, Breckenridge municipal rules)

## Batch — 2026-12-30 (Mountain & Resort Corridor II: Summit County, Eagle Valley & Snowmass Village)

- **Cluster choice:** continued the 2026-12-23 Mountain & Resort Corridor cluster (the newest Current Cluster). Dillon and Silverthorne extend Summit County beside Frisco and Breckenridge; Eagle and Gypsum extend the Eagle River valley downvalley from Avon and Vail; Snowmass Village extends the Roaring Fork row beside Aspen and Basalt. All five had current official Town event, park and pavilion rules. Checked and deferred: Minturn (only Town code and economic development pages reviewed), Steamboat Springs and Winter Park (official special event pages found; candidates for a later run). The older named candidates (Milliken, Gilcrest, Lochbuie, New Castle, Delta, Sheridan) weren't re-checked.
- **Similarity gate** (rendered `<main>` editorial; 03_guardrail.py against the audit corpus plus a full-corpus check against all 71 live city pages; block at cosine 0.85 / 5-gram Jaccard 0.50, rework at 0.70): all PASS, nothing blocked, rewritten or swapped. Repeated 5-grams vs all older pages were 6.8-7.9% per page, from shared template chrome (provider sign-up event list, category card labels, "Serving <County> and nearby communities"), the hero opener "Compare event rental options for <City>, from" and short permit phrases. Max sibling cosine 0.18 (Dillon/Silverthorne).

**New city pages (5, all with 1080x720 WebP heroes):**
- /locations/dillon-co — Dillon, CO (Summit County) | 1458 words | Gate: 03_guardrail cosine 0.404 (closest berthoud-co), 5-gram Jaccard 0.01; full-corpus cosine 0.146 (closest frisco-co), 2.4% 5-grams shared with closest, 6.8% with all older pages (PASS) | Sources: townofdillon.com/events/special-event-permitting, townofdillon.com/parks-rec/marina-park-pavilion, summitfire.org/files/9b26fbc0f/AKK+Edit-+2026+Tent+%26+Event+Checklist.pdf, summitfire.org/about-us
- /locations/silverthorne-co — Silverthorne, CO (Summit County) | 1306 words | Gate: 03_guardrail cosine 0.388 (closest berthoud-co), 5-gram Jaccard 0.01; full-corpus cosine 0.119 (closest frisco-co), 2.9% 5-grams shared with closest, 6.8% with all older pages (PASS) | Sources: silverthorne.org/town-government/permits-and-licensing, silverthorne.org/venue-information/fees-contracts, silverthorne.org/venue-information/frequently-asked-questions, silverthorne.org/Home/Components/FacilityDirectory/FacilityDirectory/14/177 (park pavilions), summitfire.org/permits, Summit Fire 2026 Tent & Event Checklist
- /locations/eagle-co — Eagle, CO (Eagle County) | 1286 words | Gate: 03_guardrail cosine 0.404 (closest superior-co), 5-gram Jaccard 0.011; full-corpus cosine 0.107 (closest superior-co), 2.2% 5-grams shared with closest, 7.3% with all older pages (PASS) | Sources: townofeagle.org/142/Brush-Creek-Pavilion, townofeagle.org/631/Facility-Information, townofeagle.org/316/Rates, townofeagle.org/FAQ.aspx?QID=59, townofeagle.org/DocumentCenter/View/5890 (Pavilion & Studio contract), eagleoutside.com/special-events/ (Town of Eagle special event permit page), townofeagle.org/1183/Fire-Restrictions
- /locations/gypsum-co — Gypsum, CO (Eagle County) | 1297 words | Gate: 03_guardrail cosine 0.411 (closest montrose-co), 5-gram Jaccard 0.013; full-corpus cosine 0.135 (closest montrose-co), 2.6% 5-grams shared with closest, 7.1% with all older pages (PASS) | Sources: townofgypsum.com/public-parks-use-policy, townofgypsum.com/town-facility-rental, townofgypsum.com/files/8a69e323b/SPECIAL+EVENTS+PERMIT+rev+1-30-26+Fillable.pdf
- /locations/snowmass-village-co — Snowmass Village, CO (Pitkin County) | 1251 words | Gate: 03_guardrail cosine 0.389 (closest palisade-co), 5-gram Jaccard 0.011; full-corpus cosine 0.118 (closest johnstown-co), 1.7% 5-grams shared with closest, 7.9% with all older pages (PASS) | Sources: snowmassrecreation.com/366/Permits-Rentals, snowmassrecreation.com/342/Rental-Policy-Procedures, snowmassrecreation.com/232/Rental-Policies, tosv.com/411, tosv.com/457/Special-Event-Application-Requirements, tosv.com/facilities/facility/details/Town-Park-Gazebo-1

**New resource guides (2, both with 1080x720 WebP heroes):**
- /resources/colorado-national-forest-wedding-event-permit-guide — Weddings and Group Events on Colorado National Forest Land: Permits, Group Size and Rentals (Sources: ecfr.gov 36 CFR 251 Subpart B §251.51; fs.usda.gov/r02/arp/permits/events-weddings; fs.usda.gov/r02/arp/about-area/faqs; fs.usda.gov/r02/whiteriver/permits/events-and-commercial-permits; fs.usda.gov/r02/whiteriver/alerts/holy-cross-rd-group-size-limits; fs.usda.gov/r02/psicc/permits/special-use-and-event-permits; Town of Dillon special event FAQ for Sapphire Point)
- /resources/colorado-mountain-town-venue-booking-season-guide — Booking Parks and Pavilions in Colorado Mountain Towns: Opening Days, Seasons and Blackout Dates (Sources: Dillon Marina Park Pavilion page; Silverthorne park pavilion and Pavilion FAQ pages; townofgypsum.com/town-facility-rental; townofeagle.org/316/Rates and /142; snowmassrecreation.com/366; townoffrisco.com/things-to-do/reserve-a-park-or-facility/; townofeagle.org/1183; White River and Arapaho-Roosevelt pages above)

- **Links:** nearby lists updated reciprocally on Frisco and Breckenridge (+ Dillon, Silverthorne), Avon (+ Eagle, Gypsum), Vail (+ Eagle), Glenwood Springs (+ Gypsum), Aspen, Basalt and Carbondale (+ Snowmass Village). City pages link existing guides plus the two new guides; the guides link each other and the Dillon, Silverthorne and Frisco pages.
- **Source conflicts (flagged on page disclaimers, not resolved):** Snowmass Village final plan deadline (permit page: pre-application 60 days, complete plans 30 days; application requirements page: 30/60/90 days by attendance). Dillon's permit page still names Lake Dillon Fire Rescue; Summit Fire & EMS lists Dillon in its service area (both noted). Eagle's 2017 permit application sound-hour rules were not used (outdated).
- **Heroes:** all seven generated by Adam and added 2026-12-30 in a follow-up commit as 1080x720 WebP images under 300 KB. Five city pages are registered in content/locationImages.ts and both guides have heroImage fields. QA passed; resolved on the Friday QA list (see hero-image-style.md and content-strategy.md).
