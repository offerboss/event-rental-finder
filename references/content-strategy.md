# ERF Content Strategy

Last updated: 2026-12-30 (Mountain & Resort Corridor II shipped: Dillon, Silverthorne, Eagle, Gypsum, Snowmass Village + national forest permit and mountain booking season guides; all seven heroes added)

Event Rental Finder (https://www.eventrentalfinder.com) is a Colorado event rental directory. The site has location
pages, category pages and planning resources. Providers are not listed yet, so content has to help planners on its own
merits and must not imply provider coverage, prices or rankings the site doesn't have.

## Operating model from January 4, 2027 (approved by Adam Chandler, Dec 30, 2026)
- There is no weekly page-count target. Success means completing the prioritized SEO items in Drax's weekly brief, each reported as done, partly done or not done with its URL, commit and publish date, plus Drax's 2-, 4- and 8-week ranking, traffic and lead results.
- Drax's Monday 6:00 AM MT SEO brief decides each production day's work. The directory day only picks the repo: PTF Monday, RDF Tuesday, ERF Wednesday, CRF Thursday, QA Friday. When a day has no brief item, improve existing priority-metro pages instead of creating new ones.
- Priority markets: Denver Metro and the Colorado Front Range, Greater Houston, Dallas–Fort Worth, Austin Metro, San Antonio, El Paso, Tucson and Phoenix. Refresh existing pages before adding new ones.
- New pages, consolidations, redirects, noindex changes and anything touching a protected provider placement need Adam's specific approval. The protected placements are Throne Ranger on PTF Houston, No Bull Waste Solutions on RDF East Houston/Baytown, and Old Pueblo.
- new mountain-town pages (e.g. Steamboat Springs, Winter Park) are deferred unless Drax's analysis justifies them.

---

Pages ship in small batches. Each batch is reviewed, built, pushed to `main` (Vercel auto-deploys) and verified on
production before the next batch starts. Hero images that pass the approved site standard and QA checklist in `hero-image-style.md` may publish unattended; regenerate failures rather than asking for per-image approval.

### Week of 2026-09-28 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Monument, Manitou Springs, Woodland Park, Fountain, Pueblo (plus the Colorado Springs hub upgrade) |
| New planning resources | 2 | 2 | Colorado outdoor event tent planning; Colorado wedding rental checklist |

### Week of 2026-10-05 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Littleton, Centennial, Westminster, Thornton, Parker |
| New planning resources | 2 | 2 | How many tables and chairs do I need; Event restroom rental guide |

### Week of 2026-10-12 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Windsor, Longmont, Estes Park, Berthoud, Erie |
| New planning resources | 2 | 2 | Colorado bounce house and party rental guide; Colorado stage, sound and lighting rental guide |

### Week of 2026-10-19 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Fruita, Palisade, Montrose, Rifle, Glenwood Springs |
| New planning resources | 2 | 2 | Colorado special event liquor permit guide; Colorado event food vendor guide |

---

## Linking Model: City x Category

There are no category x city pages yet. The cross-linking runs through three mechanisms:

1. **Use-case cards on each city page.** Each rich city page has six `useCases` items, and each can carry a
   `categorySlug` that links the card to `/categories/<slug>`. Choose the six to emphasize the categories that fit
   that city's real event mix. Descriptions can also include inline markdown links to other categories.
2. **The automatic category grid on each city page** ("Browse Event Rentals in <City>") links all 10 categories.
3. **Category pages automatically list every location**, so a new city appears on all 10 category pages.

Other links:

- `nearbyCities` drives the "Event Rentals Near <City>" block. Only slugs that exist render, but keep the lists clean
  anyway, and add reciprocal links on the neighboring pages when a city goes live.
- `considerations.closing` (and use-case descriptions) can link resources. Only link resources that exist.
- Resource body blocks (paragraph, list, callout) render `[label](/path)` links; `intro` paragraphs, section intros and
  table rows don't. Resources cross-link through `relatedResourceSlugs` (rendered as guide cards) and in-body links.
- The locations hub (`/locations`) lists every location automatically. The sitemap (`app/sitemap.ts`) is data-driven
  and picks up new locations, categories and resources without edits.

---

## Current Cluster: Colorado Springs / Pikes Peak / Southern Front Range

| Batch | Pages | Status |
|---|---|---|
| Batch 1 | Monument (`monument-co`), Manitou Springs (`manitou-springs-co`), Woodland Park (`woodland-park-co`) | Live 2026-10-01 |
| Batch 2 | Fountain (`fountain-co`), Pueblo (`pueblo-co`), plus the Colorado Springs hub upgrade | Live 2026-10-01 |
| Resources | `/resources/colorado-outdoor-event-tent-planning`, `/resources/colorado-wedding-rental-checklist` | Live 2026-10-02. Linked from both tent guides, each other, and the Colorado Springs, Monument, Manitou Springs, Woodland Park, Pueblo (both) and Fountain (tent guide) pages. Hero images shipped 2026-10-02 (see `hero-image-style.md`) |

Cluster local angles (keep future pages distinct from these):

- **Monument:** Tri-Lakes and the Palmer Divide. The Town requires a temporary use permit for tents, separate from its
  special event permit. Not the "between Denver and the Springs" angle, which belongs to Castle Rock.
- **Manitou Springs:** historic destination-wedding town. The City's special event site plan must show tents and
  fencing, with deadlines 60, 30 and 14 days out. Garden of the Gods limits (no tables, tents or receptions outside
  two picnic areas) push receptions to rented setups.
- **Woodland Park:** 8,465 ft. The City's 45-day Temporary Use Permit requires a site plan showing toilets and
  handwashing. Highway permits for US 24 and SH 67. Forest Service group use permit for 75+ people.

- **Fountain:** park and community events next to Fort Carson. The City provides no tents, port-o-lets, tables or
  chairs. Park rules: no staking (sandbags or cinder blocks), no potable water, amplified sound needs approval, no
  vehicles on turf. Thunder in the Valley car show.
- **Pueblo:** lower and hotter (NOAA July normal high 93.4°F vs 86.5°F in Colorado Springs). Municipal-code park
  permits (shelters, 25+ people, bounce houses, tents). George L. Williams Hall has no tables or chairs. Riverwalk
  venues, the Convention Center (in-house catering/AV), the State Fair, Chile & Frijoles, revocable street-closure permits.
- **Colorado Springs (hub):** parks over 50 guests need a pavilion or Special Event Permit; Noise Hardship Permit for
  amplified sound; 2,400 sq ft Fire Marshal tent permit; brief Garden of the Gods limits; July storms. The hub
  paragraph links in-body to Monument, Manitou Springs, Woodland Park, Fountain, Pueblo and Castle Rock, each with a
  one-line reason.

Nearby links (all reciprocal):

| Page | nearbyCities |
|---|---|
| Colorado Springs | monument, manitou-springs, woodland-park, fountain, pueblo, castle-rock |
| Monument | colorado-springs, castle-rock, manitou-springs, fountain |
| Manitou Springs | colorado-springs, woodland-park, monument |
| Woodland Park | manitou-springs, colorado-springs |
| Fountain | colorado-springs, pueblo, monument |
| Pueblo | fountain, colorado-springs |
| Castle Rock | denver, colorado-springs, monument |

---

## Current Cluster: Denver Infill (South and North Metro)

Started from the "Denver infill" row of Next Candidate Clusters. Content was drafted on 2026-10-07 by an interrupted run,
then re-verified against official sources, corrected, integrated and shipped on 2026-10-08.

| Batch | Pages | Status |
|---|---|---|
| Denver Infill Run | Littleton (`littleton-co`), Centennial (`centennial-co`), Westminster (`westminster-co`), Thornton (`thornton-co`), Parker (`parker-co`) | Live 2026-10-08 |
| Resources | `/resources/how-many-tables-and-chairs-do-i-need`, `/resources/event-restroom-rental-guide` | Live 2026-10-08 (heroes shipped). Linked from each other, the size guide, the wedding checklist, all five new cities, and the Fountain, Woodland Park (restroom guide) and Pueblo (tables guide) pages. "Tables and Seating" and "Event Restrooms" removed from `plannedTopics` |

Cluster local angles (keep future pages distinct from these):

- **Littleton:** a Littleton mailing address isn't always city limits (Address Wizard). City Event Permit triggers (public,
  more than 100 attendees, park, alcohol, sound, tents, stages, generators, closures), 30/45-day eTRAKiT deadlines, layout
  plan with port-a-lets. Parks run by South Suburban (permit for tents, vendor COI for inflatables, staking locates, no
  alcohol except nonprofit fundraisers). No permits for South Platte Park; Ketring Park City-only. Residential Amplified
  Sound Permit for private parties with a DJ or band. South Metro Fire Rescue (tents over 400 sq ft; no event medical).
- **Centennial:** contract city (incorporated 2001); parks split among the City and four districts. Centennial Center Park
  rules: tents over 25 sq ft, inflatables, stages and sound beyond 25 ft need a City permit; no staking; Bluff Pavilion
  (100 people, nine picnic tables). Temporary Use Permit for private property; block-party closures three weeks ahead with
  MUTCD barricades.
- **Westminster:** strict pavilion rules (no inflatables, no amplified music, tents 10x10 max, no outside grills, 10 a.m.
  to 8 p.m.). Special Event – Temporary Use Permit 45 days ahead for public events of 25+ on City property; site plan
  shows every tent and restroom; weather plan. Fire permit over 400/700 sq ft; generators 20 ft from tents. Standley Lake
  Special Use Permit.
- **Thornton:** City Code 46-40 pop-up exception (10x10, 8-inch stakes, natural turf); inflatables need a permit (46-42);
  amplification needs the director's approval. Carpenter Park pavilions (both pavilions plus a noise permit for a DJ),
  Harley Brown Amphitheater. Temporary Use Permit (7 to 10 days) with a cross-agency checklist.
- **Parker:** permit levels (basic rental, General Event when tents exceed 10x10 or inflatables exceed 400 sq ft,
  Community Event). No staking (weights; water for weights), portable toilets on pavement, electricity not guaranteed,
  O'Brien Park summer limits, Building Division permit over 400 sq ft.

Nearby links (all reciprocal):

| Page | nearbyCities |
|---|---|
| Denver | aurora, lakewood, arvada, littleton, centennial, westminster, thornton |
| Littleton | centennial, denver, lakewood, parker |
| Centennial | littleton, aurora, parker, denver |
| Westminster | thornton, arvada, boulder, denver, erie |
| Thornton | westminster, denver, erie |
| Parker | castle-rock, centennial, aurora, littleton |
| Aurora | denver, centennial, parker |
| Lakewood | denver, arvada, littleton |
| Arvada | denver, lakewood, boulder, westminster |
| Boulder | arvada, westminster, longmont, erie |
| Castle Rock | denver, colorado-springs, monument, parker |

Denver is still a thin page, so there's no in-body hub paragraph for this cluster yet (see Friday QA).

## Current Cluster: Northern Colorado / Estes Park

Expanded from the "Northern Colorado / Estes Park" row of Next Candidate Clusters. Berthoud and Erie were added as
in-cluster expansions (documented here) so the five-city week covers Windsor, Longmont, Estes Park, Berthoud and Erie.
Shipped 2026-10-14. Heroes for the five cities and two guides are pending a follow-up commit (no image generation tool
on this run).

| Batch | Pages | Status |
|---|---|---|
| Northern Colorado Run | Windsor (`windsor-co`), Longmont (`longmont-co`), Estes Park (`estes-park-co`), Berthoud (`berthoud-co`), Erie (`erie-co`) | Live 2026-10-14 (heroes pending) |
| Resources | `/resources/colorado-inflatable-and-party-rental-guide`, `/resources/colorado-stage-av-lighting-rental-guide` | Live 2026-10-14 (heroes pending). Linked from each other's related lists where relevant, the wedding checklist and tables guide related lists, and the new city closings. "Inflatables and Party Rentals" and "Staging, AV and Lighting" removed from `plannedTopics` |

Cluster local angles (keep future pages distinct from these):

- **Windsor:** Special Activities applications due 90 days out (late ones not reviewed). Permit triggers include 100+
  people, alcohol, vendors, amplified sound, street closures, tents larger than 10x10, inflatables, bleachers or stages.
  Parks: no tents after 6 p.m., stakes 12 inches or longer need line locates, only shelters can be reserved. Windsor
  Severance Fire Rescue: tent permit over 600 sq ft, canopy over 900 sq ft; no open-flame cooking under tents; generators
  20 ft from tents. Windsor Lake events limited; Boardwalk Park shelters, Band Shell and Market Pavilion for gatherings.
- **Longmont:** Special Event on Public Property / UOPP when alcohol, traffic blocked, anything larger than a single
  12x12 pop-up, public admission, amplified sound audible more than 25 ft, bounce houses or sales. eProval at least 45
  days ahead; $1M COI naming the City. Shelter rules: weekend reservations stop Thursday noon; no alcohol or amplified
  sound without the permit; bounce houses need sandbags or stakes ≤6 inches, a generator and insurance; no water
  inflatables; no drones. Private property may need a Temporary Use Special Event Permit; noise code has no excess
  permit. NOAA Longmont 2 ESE July normal high 90.8°F.
- **Estes Park:** RMNP ceremony Special Use Permit: designated sites, 30 people max, 2 hours including setup; no
  tables, tents, decorations or generators; no amplified music. Receptions outside the park (Lily Lake Southside Picnic
  Area is the only park reception site, with its own limits). Town permits for Bond Park, Performance Park, Riverside
  Plaza and streets (120 days new / 60 returning). Larimer County Private Land Special Event over 40 people. O'Connor
  Pavilion (140 seated, 350 max). NOAA Estes Park 3 SSE: July high 80.2°F, July low 48.2°F, Sept low 39.2°F. Fall elk
  rut and aspens.
- **Berthoud (expansion):** Garden Spot of Colorado; ~54% Larimer / 46% Weld. Small pavilions (mostly 24–36 seats; Roberts
  Lake 6). Special events 30–60 days ahead; alcohol permits ≤45 days. Berthoud Fire: tent/canopy permit over 700 sq ft;
  no cooking/heating/fuel under any tent; 20 ft clearances including guy ropes; published leg weights; Planned Outdoor
  Event for 1,000+ people or 4+ large tents; food truck inspections 10 business days ahead. Outside town: Larimer or Weld
  County permits.
- **Erie (expansion):** Coal-town history; Boulder and Weld counties; 2025 pop. 41,916. Community Events application 90
  days ahead for Town property (not for private property alone). Mobile Vending Permit required everywhere, including
  private property. Shelters reservable Mar 15–Nov 15. Park rules: amplified sound needs director consent; no alcohol
  without Open Container Permit (10 days ahead); nothing attached to park structures; dawn–dusk except Erie Community
  Park 6 a.m.–10 p.m. Mountain View Fire Rescue serves Erie (thresholds not published here).

Nearby links (all reciprocal):

| Page | nearbyCities |
|---|---|
| Windsor | fort-collins, greeley, loveland |
| Longmont | berthoud, erie, boulder, loveland, estes-park |
| Estes Park | loveland, longmont |
| Berthoud | loveland, longmont |
| Erie | longmont, boulder, westminster, thornton |
| Fort Collins | loveland, greeley, windsor |
| Greeley | fort-collins, loveland, windsor |
| Loveland | fort-collins, greeley, windsor, berthoud, longmont, estes-park |
| Boulder | arvada, westminster, longmont, erie |
| Westminster | thornton, arvada, boulder, denver, erie |
| Thornton | westminster, denver, erie |

Fort Collins, Greeley and Boulder remain thin pages, so there is no in-body hub paragraph for this cluster yet (see Friday QA).

## Current Cluster: Western Slope / I-70 Corridor

Started from the "Western Slope" row of Next Candidate Clusters (Fruita, Palisade), expanded with Montrose, Rifle and
Glenwood Springs. Shipped 2026-10-21. Heroes pending a follow-up commit (no image generation on this run). Delta was
scoped and dropped: official City of Delta event/shelter sources weren't verifiable online.

| Batch | Pages | Status |
|---|---|---|
| Western Slope Run | Fruita (`fruita-co`), Palisade (`palisade-co`), Montrose (`montrose-co`), Rifle (`rifle-co`), Glenwood Springs (`glenwood-springs-co`) | Live 2026-10-21 (heroes pending) |
| Resources | `/resources/colorado-special-event-liquor-permit-guide`, `/resources/colorado-event-food-vendor-guide` | Live 2026-10-21 (heroes pending). Linked from each other, the new city closings, and the wedding checklist related list (liquor guide) |

Cluster local angles:

- **Fruita:** all-online special event permit; shelters at Reed, Little Salt Wash, Heritage and Bike Park; beer and wine in parks (Ord. 2025-17); sound amplification license except permitted events (Ord. 2015-10); IFC 2024 tent permit over 2,400 sq ft / 400 sq ft for outdoor assembly; mobile stages exempt (Ord. 2026-04).
- **Palisade:** Park and Facility Use Permit (100 or fewer); special event permit over 300; list tents/structures; stakes 12 in max; no water slides; no alcohol in parks; Riverbend-only hookups and cord gauges.
- **Montrose:** shelter reservations via City Clerk; Events Use Permit (attendance threshold omitted, sources conflict); beer/wine only at Riverbottom, La Raza, Rotary shelters by permit; Rotary Amphitheater (no sound/lights/lift/toilets supplied); Pavilion includes tables and chairs and supplies all alcohol.
- **Rifle:** Events Use Permit 60 days (>75 people or advertised); Third Street 90 days; Centennial Park Permit 25 days, no alcohol; no anchoring to pavement; plans for 200+.
- **Glenwood Springs:** Facility Use Permit triggers; 30/60-day deadlines; weights not stakes (40 lb per corner on 10x10); food-tent propane rules; security with alcohol; neighbor notice 3 business days.

Nearby links (all reciprocal): Grand Junction: fruita, palisade, montrose, rifle. Fruita: grand-junction, palisade.
Palisade: grand-junction, fruita, rifle. Montrose: grand-junction. Rifle: glenwood-springs, palisade, grand-junction.
Glenwood Springs: rifle. Grand Junction remains thin (no in-body hub paragraph yet).

### Week of 2026-10-26 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Englewood, Northglenn, Broomfield, Commerce City, Brighton |
| New planning resources | 2 | 2 | Colorado event generator and power guide; Colorado park pavilion reservation guide |

---

## Current Cluster: Denver Metro Infill II (Englewood + North/Northeast Metro)

Chosen from the "Denver infill" row (Englewood, Northglenn, Broomfield were the named candidates). Commerce City and
Brighton were added as in-cluster expansions because every required permit/park/fire source was verifiable on official
City and fire district sites, and together they complete a contiguous north/northeast metro arc (Northglenn, Broomfield,
Commerce City, Brighton) adjoining the shipped Thornton/Westminster pages, with Englewood filling the south-inner gap
beside Denver/Littleton. Denver infill was preferred over the Johnstown/Severance cluster because sources were solid.
Shipped 2026-10-28.

Cluster local angles (keep future pages distinct from these):

- **Englewood:** strictest parks in the metro: no alcohol (no permits issued), no amplifiers, no bounce houses/dunk
  tanks; canopies capped at two 10x10 or one 10x20 with stakes ≤8"; pavilion required over 2 hours; Park Use Permit
  for 15+; five pavilion bookings/yr; Community Event License triggers (50+, closures, City property, 2+ vendors or
  Fire Marshal structure); Block Party Application + trailer.
- **Northglenn:** Special Event Planner (30 days, 7 business days processing); NOI checklist (tent over 400, stage,
  generator); amplified sound by wattage (5 W / 100 W Parks Board), 9–9, 85/65 dBA; no inflatables/piñatas; Organized
  Community Event Permit (CB-2041); $1M COI with alcohol; North Metro Fire tents.
- **Broomfield:** consolidated City and County; B-REx from Jan 2; permits for bands, inflatables, water, alcohol; no
  staking (sandbags, water jugs, concrete); inflatables need a generator; 10 business days; liquor checklist requires
  NMFR tent doc and Building stage permit.
- **Commerce City:** Park Usage Permit 25+, two weeks; list every canopy; no bounce houses; electricity not guaranteed;
  Share the Park reservations; TEU 30 days for 50+ organized events and for shelter/home events adding amplified
  music, stage, tent over 400, trailer generator, food trucks or hours outside 8–8; SACFD tent and food truck permits.
- **Brighton:** shelters by phone, 10 days; free group permit 25+; Benedict limits; liquor SEP 30/45 days with posted
  notice; Brighton Fire: no water-barrel anchors unless manufacturer-approved, generators 20 ft and fenced, one
  extinguisher per 500 sq ft.

Nearby links (all reciprocal):

| Page | nearbyCities |
|---|---|
| Englewood | denver, littleton, centennial |
| Northglenn | thornton, westminster, broomfield, commerce-city |
| Broomfield | westminster, northglenn, erie, boulder |
| Commerce City | denver, thornton, brighton, northglenn |
| Brighton | commerce-city, thornton |
| Denver / Littleton / Centennial | + englewood (Denver also + commerce-city) |
| Thornton | + northglenn, commerce-city, brighton |
| Westminster | + northglenn, broomfield |
| Erie / Boulder | + broomfield |

---

### Week of 2026-11-02 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Wheat Ridge, Golden, Lone Tree, Louisville, Lafayette |
| New planning resources | 2 | 2 | Colorado block party permit guide; Colorado event insurance guide |

---

## Current Cluster: West Metro, Lone Tree and East Boulder County

Chosen from the "Denver infill" row's named candidates (Wheat Ridge, Golden, Lone Tree). Federal Heights was scoped and
dropped because official park and event sources were too thin to verify. Louisville and Lafayette were added as in-cluster
expansions: both adjoin the shipped Broomfield, Erie and Boulder pages, and every park, permit and fire source was
verifiable on official City and fire district sites. Shipped 2026-11-04 with heroes.

Cluster local angles (keep future pages distinct from these):

- **Wheat Ridge:** no stakes in park ground (Code 17-49); tents, canopies and inflatables by director permit, but the
  park rules page says inflatables are prohibited (conflict flagged); group permit over 25; beer allowed in parks, other
  alcohol only under a special event permit, no glass; fire district approval over 400 sq ft; Special Event Permit 90
  days; pavilion booking by phone (residents Jan 2, non-residents Feb 1).
- **Golden:** dry parks (Special Event or Open Container Permit); pavilion caps 40/60, online, 7 days, six-hour window;
  40 lb per tent leg, unacceptable weights listed; 700 sq ft groupings and Golden Fire large-tent permit by supplier;
  generator guard rules; new events 180 days / returning 90 days; COI 14 days; block party 21 days with music cutoffs.
- **Lone Tree:** parks through South Suburban (online only, $1M COI for inflatables, locate a week ahead, no alcohol
  except nonprofit fundraisers); City Special Event Permit for street closures and traffic-impacting crowds of 50+,
  90 days to six months; shelter birthday parties exempt; South Metro Fire tents over 400 sq ft.
- **Louisville:** shelter season May 1–Oct 31, 7 days, four-hour minimum; tents and inflatables only with a shelter
  rental, stakes 6 in max or weights; no inflatables at Memory Square, no water slides; alcohol with reservation; Live
  Music Permit in residential areas; special event at 250+ in a park, 60 days; LFPD tent plans and 24-hour inspections.
- **Lafayette:** written approval for bounce houses, tents, food trucks, catering, port-a-lets; no large tents; bounce
  houses in the parking lot, 15x15 max, $1M COI naming the City; carry-in food; 2027 platform with one 10–6 slot; Block
  Party Permit 10 business days with 75 percent petition; Community Event Permit 60 days with fire plan review.

Nearby links (all reciprocal):

| Page | nearbyCities |
|---|---|
| Wheat Ridge | lakewood, arvada, golden, denver |
| Golden | wheat-ridge, lakewood, arvada |
| Lone Tree | centennial, parker, littleton, castle-rock |
| Louisville | lafayette, broomfield, boulder, erie |
| Lafayette | louisville, erie, broomfield, boulder |
| Lakewood / Arvada | + wheat-ridge, golden |
| Denver | + wheat-ridge |
| Centennial / Parker / Littleton / Castle Rock | + lone-tree |
| Broomfield / Boulder / Erie | + louisville, lafayette |

---

### Week of 2026-11-09 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Castle Pines, Superior, Edgewater, Greenwood Village, Cherry Hills Village |
| New planning resources | 2 | 2 | Colorado event site plan guide; Accessible event rental guide |

---

## Current Cluster: Denver Infill III (South Metro, Superior and Edgewater)

Chosen from the "Denver infill" row's named candidates (Castle Pines, Superior, Edgewater). Sheridan was scoped and
dropped: its parks run through South Suburban (already covered on Littleton and Lone Tree), and the City's own event
sources online were too thin for a distinct page. Greenwood Village and Cherry Hills Village were added as in-cluster
expansions: both adjoin the shipped Englewood, Centennial and Lone Tree pages, and their park, permit and insurance
rules were verifiable on official City documents. Shipped 2026-11-11 with heroes.

Cluster local angles (keep future pages distinct from these):

- **Castle Pines:** Elk Ridge Park's three reservable pavilions (32 / 16 / 16 on the application); group permit at 30+
  (Ord. 11-06); no structures without approval, no stakes on artificial turf, no driving on grass; Special Event Permit
  15 business days, site plan with tent sizes, $500K/$1M insurance, notarized indemnity; 100+ events: one portable toilet
  per 150 people, trash agreement, no sound after 10 p.m.; block parties close the whole street with 80% signatures.
  Alcohol conflict flagged (2011 ordinance vs 2022 pavilion policy).
- **Superior:** pavilions online from April 1 for May–Oct; event permit triggered by 100+, tents/structures or amplified
  sound on public property (45 days; conflicts with fee schedule's 150+/Special Use Permit flagged); Alcohol in Public
  Places (Sec. 10-8-40 park list, diagram, four per year; 30 vs 45 days flagged); free resident Block Party Trailer
  (inventory, no amplified music); Street Obstruction Permit 14 days; Mobile Vending permit.
- **Edgewater:** Citizens' Park pavilion (175 listed, six tables, 120 V + 250 V outlets), full-day 10–9 rentals April–Nov;
  Civic Center rooms include tables/chairs/AV; special event permit 60 business days (Sec. 6-10-30), multi-day events
  Jan 1–Feb 28, block party exemption; no alcohol in parks; Sloan's Lake Park is Denver's; West Metro Fire tents >400 sq ft.
- **Greenwood Village:** permit for groups over 30; resident-first booking windows; fixed 4-hour blocks / full day with
  setup inside the slot; staff consent for tents, canopies, inflatables; resident-only park special events (60 days,
  site plan, insurance, accessibility); tent permit and three-day limit in listed zone districts. Cancellation terms
  conflict between City pages (flagged).
- **Cherry Hills Village:** City property 10 business days to six months; COI $1M/$2M for 50+, bounce castles,
  fundraisers; no alcohol in parks (Sec. 11-3-120); John Meade Park Pavilion ~32 seats, 8–9 event hours, carry-in;
  Events on Private Property form (fireworks, private road closures, extra-duty police); SMFR tents >400 sq ft.

Nearby links (all reciprocal):

| Page | nearbyCities |
|---|---|
| Castle Pines | lone-tree, castle-rock, parker |
| Superior | louisville, broomfield, boulder, lafayette |
| Edgewater | lakewood, wheat-ridge, denver |
| Greenwood Village | centennial, englewood, cherry-hills-village, denver, lone-tree |
| Cherry Hills Village | englewood, greenwood-village, denver |
| Lone Tree | + castle-pines, greenwood-village |
| Castle Rock / Parker | + castle-pines |
| Louisville / Broomfield / Boulder / Lafayette | + superior |
| Lakewood / Wheat Ridge | + edgewater |
| Denver | + edgewater, greenwood-village, cherry-hills-village |
| Centennial | + greenwood-village |
| Englewood | + greenwood-village, cherry-hills-village |

---

### Week of 2026-11-16 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Glendale, Johnstown, Severance, Carbondale, Frederick |
| New planning resources | 2 | 2 | Colorado event tent heater guide; Colorado event rental booking timeline |

---

## Current Cluster: Colorado Growth Towns (Glendale, NoCo, Carbon Valley, Roaring Fork)

Chosen from named candidates in the Next Candidate Clusters table: Glendale (Denver infill), Johnstown and Severance
(Northern Colorado), Carbondale (Western Slope). New Castle was swapped out because its official site couldn't be
fetched to verify rules; Frederick was added next to the shipped Erie and Longmont pages because its permit, block
party and fire district sources were verifiable. Shipped 2026-11-18 with heroes.

Cluster local angles (keep future pages distinct from these):

- **Glendale:** park rental guidelines for groups of 10+, 10 business days ahead, applicant 21+ with one adult per 10
  under-21 guests; permit holder supplies canopies, tables, toilets, hand sinks, trash and cleanup; no staking or tying
  to trees/shelters; Glendale Park (formerly Mir Park), Creekside Park pavilions, Infinity Park turf field to 10 p.m.
- **Johnstown:** eight parks with shelters (five at Lake Park, three at Sunrise); 5 a.m.–10 p.m. reservations, 18+;
  alcohol only at Hays Park with a permit (malt beverages, no glass); no stakes or spikes, dance floors and sheeting off
  the turf promptly, grills on hard surfaces; block party permit; Front Range Fire Rescue for tents and stages.
- **Severance:** reservation optional up to 50 and required above 50; the form asks about tents, bounce houses,
  amplification, sales and port-o-potty drop-offs; 811 sprinkler locates; Special Event Permit triggers (roads, public,
  admission, amplified sound, alcohol); block party consent from every affected resident; WSFR tent permit and 48-hour
  inspection notice. Lead-time, barricade and alcohol conflicts flagged.
- **Carbondale:** Sopris, Triangle, Gianinetti and Miners parks for weddings and events; shelters for 1–100, four-hour
  cap, 9:30 a.m. to 30 minutes after sunset; 48-hour / 30-day / 60-day lead times by add-on; written approval for tents;
  hand-carry only; Sopris Park the only park for commercially rented bounce houses; Ben Reed Gazebo; Special Event Task
  Force each December.
- **Frederick:** Special Event Permit for public and large private events; scaled site plan with distances, heights and
  perimeter; Trash & Sanitation Plan, Public Works sets receptacles and restrooms; Security Plan; late fee under 30 days;
  Frederick-Firestone Fire tent permit for 400 sq ft or more; block party request.

Nearby links (all reciprocal):

| Page | nearbyCities |
|---|---|
| Glendale | denver, aurora, englewood, cherry-hills-village |
| Johnstown | loveland, windsor, berthoud, greeley |
| Severance | windsor, greeley, fort-collins |
| Carbondale | glenwood-springs, rifle |
| Frederick | erie, longmont, broomfield |
| Denver / Aurora / Englewood / Cherry Hills Village | + glendale |
| Windsor / Greeley | + johnstown, severance |
| Loveland / Berthoud | + johnstown |
| Fort Collins | + severance |
| Glenwood Springs / Rifle | + carbondale |
| Erie / Longmont / Broomfield | + frederick |

---

### Week of 2026-11-30 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Firestone, Dacono, Timnath, Wellington, Evans |
| New planning resources | 2 | 2 | Colorado event fencing and barricade guide; Colorado event trash and recycling guide |

---

## Current Cluster: Northern Colorado II (Carbon Valley, Poudre Valley and Greeley Area)

Chosen from the Northern Colorado row of Next Candidate Clusters (Firestone, Dacono, Timnath, Wellington). Milliken was
swapped out because the Town site has no special event, block party or tent guidance to verify; Evans was added next to
the shipped Greeley and Johnstown pages because its pavilion, party trailer, liquor and fire district sources were
verifiable. Shipped 2026-12-02 with heroes.

Cluster local angles (keep future pages distinct from these):

- **Firestone:** 49-or-fewer shelter permits booked online (receipt is the permit); External Special Event Application at
  50+ with 60-day filing and rush fee; site map with 20-foot emergency lanes and parking for a third of attendees;
  Sanitation & Waste Management Plan and stormwater practices; every bounce house needs a fire district Temporary
  Structure Permit; Peninsula Park restrooms locked; 80 percent street-closure petition.
- **Dacono:** one resident-only pavilion at Clem Dufour Park (40 people, four-hour slots, no alcohol, glass, inflatables
  or grills); Event Permit questionnaire from 25 people; block party rules (majority petition, 10 a.m.–10 p.m., under 100,
  emergency lane, City barricades). Fire district named two ways on the City page (flagged).
- **Timnath:** pavilions at Community Park and WildWing (50 max private use, no bounce houses at any park, 30-minute
  setup/takedown); business use needs licensing and a special event permit; Special Use Permit at 100+ or primary park
  use; detailed site plan (cords and covers, restroom calculator, fence anchoring); amplified music permit and 10 p.m.
  cutoff; ROW permit with MUTCD plan and 10-day owner notice; PFA fire code.
- **Wellington:** Town Special Event Permit 90 days out; Wellington Fire Protection District permit at 50+ (60 days,
  Public Safety Plan); tents over 200 sq ft, 12-foot spacing, 700 sq ft side-by-side cap, 36-inch aisles, generator and
  propane distances; Town fencing and power panel rentals.
- **Evans:** pavilion capacities from about 30 to 120; seasonal restrooms and parks without power or restrooms; payment
  at booking, 14-day refund cutoff; no glass; free Neighborhood Party Trailer (April–October, community events only);
  state Special Events Permit for nonprofit alcohol; Evans Fire Protection District tent permit.

Nearby links (all reciprocal):

| Page | nearbyCities |
|---|---|
| Firestone | frederick, longmont, erie, dacono |
| Dacono | frederick, firestone, erie |
| Timnath | fort-collins, windsor, severance, wellington |
| Wellington | fort-collins, timnath, severance, windsor |
| Evans | greeley, johnstown, windsor |
| Frederick / Erie | + firestone, dacono |
| Longmont | + firestone |
| Fort Collins / Severance | + timnath, wellington |
| Windsor | + timnath, wellington, evans |
| Greeley / Johnstown | + evans |

### Week of 2026-12-07 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Mead, Platteville, Kersey, Hudson, Federal Heights (shipped Thursday 2026-12-10 as the make-up for Wednesday) |
| New planning resources | 2 | 2 | Colorado special event permit guide; Colorado community center rental guide |

---

## Current Cluster: Weld County Towns and Federal Heights

Mead and Platteville come from the Northern Colorado row and Federal Heights from the Denver infill row of Next Candidate
Clusters. Kersey and Hudson were added as Weld County expansions beside the shipped Greeley, Evans, Brighton and
Commerce City pages because their sources were verifiable. Milliken, New Castle, Delta and Sheridan were re-checked and
deferred again (see published-pages.md). Shipped 2026-12-10 with heroes.

Cluster local angles (keep future pages distinct from these):

- **Mead:** tiny shelters (4 to 16 seats), power and water only at Town Park, four-hour blocks booked 10 days out; the
  seven-question Community Event test (100+, alcohol, vendors, amplified sound, streets, park impact, tents over 10x10);
  60-day application with $1M insurance; 10-inch stake limit; trash and restroom plans; Mountain View Fire Rescue review.
- **Platteville:** three shelters from 30x60 to 12x12; half-day blocks; deposit over 25 people; Public Facility Alcohol
  Permit (21+); Community Center room with limited tables and a capacity conflict; Platteville-Gilcrest Fire tent permit.
- **Kersey:** Centennial and Kohler Park pavilions; no bounce houses or large equipment; police loudspeaker permit;
  assembly permit at 30+; seven business days; 9 a.m.–10 p.m. hours; private-yard alternatives.
- **Hudson:** Memorial and Cedar Park pavilions; 10 p.m.–6 a.m. curfew; special event code that reaches private property;
  sketch map with tent and trailer dimensions; 21/30-day lead times; Hudson Fire (draft 700 sq ft tent, 400 sq ft stage).
- **Federal Heights:** City parks (Ruston, Messina) vs Hyland Hills district parks; Carstens pavilion (50, alcohol by
  phone 30 days out); Hyland Hills bounce house approval and COIs; Temporary Use Permit for street events; no fireworks;
  Fire Marshal operational permits.

Nearby links (all reciprocal):

| Page | nearbyCities |
|---|---|
| Mead | longmont, firestone, frederick, berthoud, johnstown |
| Platteville | evans, greeley, kersey, firestone |
| Kersey | greeley, evans, platteville |
| Hudson | brighton, commerce-city, thornton |
| Federal Heights | westminster, thornton, northglenn, broomfield |
| Longmont / Frederick / Berthoud / Johnstown | + mead |
| Firestone | + mead, platteville |
| Evans / Greeley | + platteville, kersey |
| Brighton / Commerce City | + hudson |
| Thornton | + hudson, federal-heights |
| Westminster / Northglenn / Broomfield | + federal-heights |

---

### Week of 2026-12-14 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Fort Lupton, Eaton, Lyons, Nederland, Basalt (heroes shipped) |
| New planning resources | 2 | 2 | Event rental delivery and setup rules guide; Colorado event fire restrictions guide (heroes shipped) |

---

## Current Cluster: Weld Towns and Mountain Gateways

Fort Lupton and Eaton extend the Weld County towns; Lyons and Nederland extend the Northern Colorado / Estes Park row as
Boulder County mountain gateways; Basalt extends the Western Slope row beside Carbondale and Glenwood Springs. Lochbuie,
Gilcrest, Milliken, New Castle, Keenesburg, Ault, Bennett and Morrison were checked and deferred (see
published-pages.md). Shipped 2026-12-16; heroes added in a same-day follow-up commit.

Cluster local angles (keep future pages distinct from these):

- **Fort Lupton:** Community Center Park shelters (April-October, five days ahead, 9 a.m.-8 p.m.); no stakes or vehicles
  on grass without approval; no park alcohol under the 2025 agreement; event permit for street closures, 250+ in a park
  or community events; 45/120-day lead times; site plan with 20-foot lanes; fire district for tents over 400 sq ft.
- **Eaton:** City Park shelters and the Town Square fire pit booked from January 1 except Eaton Community Days; free
  reservations with a $10 electricity fee; no power at the west shelter; Town Square limits on tents and air castles;
  street closures 30 days ahead with CDOT for Highway 85; district community center rooms.
- **Lyons:** five shelters (30 to 80 people); 9-2 / 3-8 blocks; no amplified sound, alcohol, glass, inflatables or
  outside grills at shelters; paid parking and loading from stalls; 90-day special event/temporary use permit; one
  portable toilet per 100 with noon windows; weights only; COIs 14 days ahead.
- **Nederland:** special event permit at 40+; 60 days with a zero-waste checklist; large event packet over 250;
  Chipeta Park pavilion rules; weights only; Noise Variance Permit; dawn-to-dusk hours; alcohol conflict flagged.
- **Basalt:** Special Event Activity permit at 50+; 14-day park reservations that don't close public amenities; 45-day
  application with a pre-application meeting; four 10x10 pop-ups without review; tents over 400 sq ft to the Building
  Official and Roaring Fork Fire Rescue; staking deposit; Council approval for Basalt River Park and street closures.

Nearby links (all reciprocal):

| Page | nearbyCities |
|---|---|
| Fort Lupton | platteville, hudson, brighton, dacono |
| Eaton | greeley, severance, windsor, kersey |
| Lyons | longmont, estes-park, boulder |
| Nederland | boulder, lyons, estes-park |
| Basalt | carbondale, glenwood-springs |
| Platteville / Hudson / Brighton / Dacono | + fort-lupton |
| Greeley / Severance / Windsor / Kersey | + eaton |
| Longmont | + lyons |
| Boulder / Estes Park | + lyons, nederland |
| Carbondale / Glenwood Springs | + basalt |

---

### Week of 2026-12-21 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Aspen, Vail, Avon, Breckenridge, Frisco (heroes shipped) |
| New planning resources | 2 | 2 | Colorado event noise & curfew guide; Colorado mountain & high-altitude rental guide (heroes shipped) |

---

## Current Cluster: Colorado Mountain & Resort Corridor (Roaring Fork, Vail Valley & Summit County)

Extends from Basalt, Carbondale and Glenwood Springs along the Roaring Fork Valley and I-70 ski-town corridor. Shipped 2026-12-23 with all seven 1080x720 WebP heroes.

- **Aspen:** 4-hour / 100-guest Park Use Permits (7 days ahead, max four 10x10 weighted pop-ups, no stakes/grills/inflatables); public-only Special Events; Aspen Fire 7-day tent permits >400 sq ft with post-furnishing inspection, CO detectors and no interior mushroom heaters.
- **Vail:** 45-day Special Event Permits with Vail Village/Lionshead base maps; Donovan Pavilion (200 guests, >60 catered, TIPS bartender, strict decor bans); Vail Fire contractor registration for >400 sq ft tents, 1,000+ outdoor assemblies and mobile food vehicles; Amplified Sound Permits.
- **Avon:** Nottingham Park & Avon Pavilion (25'x45' stage, lakeside Terrace); 50-guest threshold; no personal grills / Stage 2 charcoal ban; Chapter 5.24 Amplified Sound Permits (9am-8pm Sun-Wed, 9am-10pm Thu-Sat); Eagle River Fire 2021 IFC.
- **Breckenridge:** 90-day SEPA (150-day pre-app for Tier 2/3) covering public and outdoor private-property events; Carter Park Pavilion (70 indoor/55 patio, no single-use plastics); Red, White & Blue Fire 40-lb suspended tent weight policy.
- **Frisco:** Historic Park & Frisco Bay Marina rentals (5-10 business days, holiday blackouts); no stakes, glass or vehicles on turf; 45-day Special Event Permit for 50+ public attendees; DRReC, USFS, Summit County, CDOT Hwy 9 & Summit Fire coordination.

---

### Week of 2026-12-28 Progress

| Item | Target | Shipped | Pages |
|---|---|---|---|
| New city pages (rich) | 5 | 5 | Dillon, Silverthorne, Eagle, Gypsum, Snowmass Village (all with 1080x720 WebP heroes) |
| New planning resources | 2 | 2 | Colorado national forest wedding & event permit guide; Colorado mountain town booking season guide (both with 1080x720 WebP heroes) |

---

## Current Cluster: Mountain & Resort Corridor II (Summit County, Eagle Valley & Snowmass Village)

Extends the 2026-12-23 corridor: Dillon and Silverthorne beside Frisco and Breckenridge, Eagle and Gypsum downvalley from Avon and Vail, Snowmass Village beside Aspen and Basalt. Shipped 2026-12-30; all seven heroes added the same day in a follow-up commit.

- **Dillon:** Marina Park Pavilion (May 1-Sept 30 only, opens each May at 9 a.m., 90 people, four 4-plex outlets, non-refundable, holiday and Amphitheater concert blackouts, no food trucks or personal grills, no vehicles in park); 60-day Special Event Permit for public events; private pavilion events only need one for alcohol sales or traffic impacts; Sapphire Point is USFS (35 people, Forest Service permit); Summit Fire 2026 Tent & Event Checklist (40 lb per leg).
- **Silverthorne:** Town-run Silverthorne Pavilion (one event a day, 275 seated, ~175 at outdoor ceremony site, no outdoor ceremony seating supplied, no glitter/rice/tacks/tape, 48-hour hold challenge); 20-person park pavilions April-October booked 1 week-3 months ahead, two-hour beer/wine policy; Special Event Permit at 50+; residential ROW party parking permits; Summit Fire vendor extinguisher and IROL rules.
- **Eagle:** Brush Creek Pavilion & Studio (160 chairs, 19 rounds, six rectangles, audio, catering kitchen; Barn Stage and lawn); resident 1-year / non-resident 6-month windows; 48-hour deposit, 21+ lessee, $1M COI with liquor liability; 8 a.m. to 8 a.m. access; special event triggers at 200 people, alcohol, amplified sound, street closures, multiple vendors; 60-day application; Stage 1/2 fire restrictions.
- **Gypsum:** Lundgren Amphitheater (no sound, special lighting, tables or chairs; Fox Den kitchen; interiors May-mid-October); every park reservation via 60-day Special Event Permit, not reviewed more than six months out; no stakes or vehicles on turf, Public Works walk-through a week ahead; host-supplied toilets and handwashing; dumpster service at 350+; $1M COI over 100 attendees; BYO beer/wine only at two parks.
- **Snowmass Village:** no stakes for tents or fencing (water barrels, footed fencing); restrooms on pavement with 1 ADA per 10; planks for vehicles on fields; one water/power point at Town Park; Town Park Gazebo (75, three-hour blocks); 60-day pre-application with transport, alcohol, medical and waste plans; wildlife considered.

Nearby links (all reciprocal): Dillon / Silverthorne <-> Frisco, Breckenridge (and each other); Eagle <-> Gypsum, Avon, Vail; Gypsum <-> Glenwood Springs, Avon; Snowmass Village <-> Aspen, Basalt, Carbondale.

---

## Next Candidate Clusters

| Cluster | Candidate cities | Notes |
|---|---|---|
| Northern Colorado / Estes Park | Windsor, Longmont, Estes Park, Berthoud, Erie | Shipped 2026-10-14 (see Current Cluster above). Johnstown and Severance shipped 2026-11-18; Frederick (Carbon Valley) shipped 2026-11-18. Firestone, Dacono, Timnath, Wellington and Evans shipped 2026-12-02. Mead, Platteville, Kersey and Hudson shipped 2026-12-10. Fort Lupton, Eaton, Lyons and Nederland shipped 2026-12-16. Further candidates to scope: Loveland/Fort Collins/Greeley upgrades, Milliken (still no event/permit guidance as of 2026-12-16; retry), LaSalle, Gilcrest (2022 form only; site returned 403 2026-12-16), Lochbuie (no park rules found 2026-12-16), Ault, Keenesburg |
| Denver infill | Littleton, Centennial, Westminster, Thornton, Parker | Shipped 2026-10-08; Infill II (Englewood, Northglenn, Broomfield, Commerce City, Brighton) shipped 2026-10-28; West Metro / Lone Tree / East Boulder County (Wheat Ridge, Golden, Lone Tree, Louisville, Lafayette) shipped 2026-11-04. Infill III (Castle Pines, Superior, Edgewater, Greenwood Village, Cherry Hills Village) shipped 2026-11-11. Glendale shipped 2026-11-18. Federal Heights shipped 2026-12-10. Further candidates: Sheridan needs verifiable official City event sources (its parks are South Suburban) |
| Western Slope | Fruita, Palisade, Montrose, Rifle, Glenwood Springs | Shipped 2026-10-21. Carbondale shipped 2026-11-18. Basalt shipped 2026-12-16. Further candidates: Delta (only recreation center rentals verified as of 2026-12-10; needs park/event rules), New Castle (official site still returned a bot check to fetches 2026-12-16; retry), Grand Junction hub upgrade |
| Mountain & Resort Corridor | Aspen, Vail, Avon, Breckenridge, Frisco | Shipped 2026-12-23. Dillon, Silverthorne, Eagle, Gypsum and Snowmass Village shipped 2026-12-30. Further candidates to scope: Steamboat Springs and Winter Park (official special event pages found 2026-12-30), Minturn (only Town code and economic development pages checked), Granby, Crested Butte, Telluride |

---

## Accuracy Rules

- Re-verify every fact at its official source (town or city site, county, state agency, USFS, NWS, NOAA) while writing,
  and record the sources in the batch log (`published-pages.md`).
- Never invent prices, provider coverage, venue policies or attendance figures. Say that pricing and policies vary by
  provider.
- Use plain, natural prose. No filler, and no "whether you're" openers.
- Write fresh, city-specific considerations, checklists and FAQs. Don't reuse the near-identical blocks on older pages.
- Target depth: about 1,200 to 1,450 words rendered in `<main>` for a rich city page.

---

## Friday QA Deferred List

These are known issues, deliberately left out of Batch 1. Fix them in separate, approved passes.

**SEO and technical**

- No canonicals, Open Graph tags or JSON-LD schema.
- `/sign-in`, `/privacy` and `/terms` return 404 (they're linked in the header and footer).
- Empty `lib/seo.ts` and `lib/site.ts`. Unused fields: `featured`, `primaryKeyword`, latitude/longitude.

**Forms and providers**

- The header search and the homepage finder buttons don't work, and the forms aren't connected.
- The `/providers` page is empty (excluded from the sitemap until it has content).

**Homepage and copy**

- "Get the Best Rates" and "growing network" wording.
- The Western Slope and Ski Towns cards link to `/locations`.
- The homepage featured-location cards use hard-coded image paths with `alt=""`.
- The `plannedTopics` list on the resources page: "Tent Sizing and Planning" and "Wedding Rentals" were removed in the
  Resource Run, "Tables and Seating" and "Event Restrooms" in the Denver Infill Run, and "Inflatables and Party Rentals"
  and "Staging, AV and Lighting" in the Northern Colorado run (now covered); `plannedTopics` is empty and the section hides.
- "whether you" still appears in older copy (Aurora, Arvada, Castle Rock, Loveland, Monument, Woodland Park, Fountain and Pueblo
  pages, the tent planning guide and the wedding checklist). New pages avoid it.

**Content**

- Five thin city pages: Denver, Fort Collins, Boulder, Greeley, Grand Junction (Colorado Springs was upgraded in Batch 2).
  Denver now lists seven nearby cities but has no rich hub copy for the Denver Infill cluster.
- Aurora is described only as Arapahoe County.
- Resource intros don't render links. (The tent cost guide now links back to the size guide, fixed in the Resource Run.)
- Nine of the 10 category pages are thin.
- The older rich pages (Aurora, Lakewood, Arvada, Castle Rock, Loveland) share near-duplicate considerations,
  checklists and FAQs.

**Images and brand**

- Done 2026-12-30: heroes for dillon-co, silverthorne-co, eagle-co, gypsum-co, snowmass-village-co and both 2026-12-30 guides shipped in a same-day follow-up commit.

- Done 2026-12-16: heroes for fort-lupton-co, eaton-co, lyons-co, nederland-co, basalt-co and both 2026-12-16 guides
  shipped in a same-day follow-up commit.

- Location and category images are 2 to 3 MB PNGs, some with spaces in their filenames.
- The Fort Collins and Boulder images contain AI-generated signage text.
- `DJ-services.png` is unused.
- The tagline is inconsistent ("Plan Better · Celebrate Bigger" vs "Plan local. Celebrate better."), and so is the ink
  color (#1E2A36 vs #1F2937).

## Friday QA — 2026-10-09

**Fixed** (`01cf111`)

- Category pages now link to the relevant planning guides, using a data-driven match on `topicCategorySlug` and `relatedCategorySlugs`.
- banned-phrase wording removed from the older pages.
- Westminster pavilion FAQ rewritten as evergreen (no 2027 date).
- Dead links removed: header "Sign In" (`/sign-in`) and footer Privacy/Terms (`/privacy` and `/terms` returned 404).

**Drafted, not published**

- `references/privacy-policy-draft.md` and `references/terms-of-use-draft.md`, based on what the code actually does: no analytics, no first-party cookies, an unconnected contact form, a GoHighLevel embed on `/for-rental-companies`, and Vercel hosting. Placeholders in `[[...]]` need Adam's input (legal entity, contact email, governing state and county, retention period, and the fields collected in the GHL form). These drafts are uncommitted; don't publish or restore the footer links until Adam approves. Empty `app/privacy` and `app/terms` folders already exist locally.

**Open / not fixed**

- No canonical, Open Graph or JSON-LD tags (needs a decision; this is a template-level change).
- The Denver page is thin, and pages run long overall (report only).
- The Parker hero framing is tight. A signage retouch on the tent hero and shortened tab titles are still deferred.
- The `/contact` form isn't connected: submit shows a "not sent" notice. Wire it to GHL or remove it.

## Friday QA — 2026-10-16

**Fixed**

- Canonicals added on every page: `metadataBase` (`https://www.eventrentalfinder.com`) in `app/layout.tsx` plus `alternates.canonical` on the home, hub, contact, for-rental-companies and providers pages and in the location, category and resource `generateMetadata`. Metadata-only change; no layout or template markup changed. Open Graph and JSON-LD are still not added.
- Windsor late-application conflict: the page said late Special Activities applications "won't be reviewed", but the Town's Special Activity Guidelines (recreationliveshere.com DocumentCenter/View/324) list a per-day late fine for applications submitted after the 90-day window. Both mentions now follow the Guidelines.
- Erie and Estes Park fire thresholds re-checked: neither page states a tent-size number. Erie points readers to Mountain View Fire Rescue; Estes Park's statement that the Estes Valley Fire Protection District enforces the 2021 IFC matches estesvalleyfire.org (Resolution 2023-10, in effect 2024). No change needed.
- Crawl of the live sitemap (50 URLs): all 200, titles and descriptions present, no duplicate titles, no broken internal links. All 50 had no canonical before this fix. Three resource titles run 66–69 characters.

**Open / not fixed**

- Thin Fort Collins, Greeley and Boulder pages and the thin Denver hub: these need new researched sections from official city sources (park permits, special-event rules, fire district). Not written this week; schedule them as a content run.
- Privacy and terms drafts are still uncommitted, waiting on Adam's input. The `/contact` form is still not connected.
- Parker hero framing, the tent-hero signage retouch and shortened tab titles are still deferred.
