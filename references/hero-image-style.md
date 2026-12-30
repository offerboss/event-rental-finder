# ERF Hero Image Style

Last updated: 2026-12-30 (standard unchanged; all seven heroes for the 2026-12-30 run added)

**Approval status:** Heroes that pass this standard and the QA checklist may publish unattended. Regenerate failures rather than asking for per-image approval. (Unattended publishing authorized 2026-10-05.)

---

## The Standard: "An Event in a Place"

Each city hero shows a realistic event rental setup in a believable version of that city's local terrain. The rentals
are the subject, and the place gives them context.

| Element | Rule |
|---|---|
| Subject | A realistic rental setup (tent, tables and chairs, dance floor, heaters, restroom trailer, lighting) set up as a real provider would set it up |
| Setting | Believable local terrain for that city (pine meadow, red-rock foothills, aspen meadow, plains, river valley) |
| Light | Soft daylight or golden hour |
| Palette | Natural scene with ivory, teal and gold accents (linens, florals, lighting) |
| Text | No text overlay, signage, lettering or watermarks |
| Branding | No logos, and no fake venue or provider branding |
| Landmarks | No landmark misuse: don't place an event where it couldn't happen (for example, no tables or tents inside Garden of the Gods), and don't distort recognizable landmarks |
| People | Optional. If shown, keep them small, natural and non-identifiable |

---

## Technical Spec

| Spec | Value |
|---|---|
| Generation size | 16:9, 1280x720 |
| Final crop | 3:2, 1080x720. Crop deliberately so every key subject sits comfortably inside the frame, then check the crop by eye |
| Format | WebP, under 300 KB |
| Path | `public/images/locations/<slug>-event-rentals.webp` (no spaces, lowercase) |
| Registration | Add `{ src, alt }` for the slug in `content/locationImages.ts` |
| Alt text | Descriptive, 125 characters or fewer. Describe what's actually in the image and name the city, for example "Frame tent with banquet tables and white folding chairs in a pine-edged meadow near Monument, Colorado" |

How it displays: the city page hero renders the image in an `aspect-[3/2]` frame with `object-cover` (up to about
560px wide on desktop), and the locations hub card is also 3:2. A true 3:2 file shows uncropped in both places.

---

## QA Checklist

- [ ] The scene reads as a rental setup at an event, not a stock landscape or a city skyline
- [ ] The terrain is believable for this city, and no landmark is misused
- [ ] No text, signage, logos or invented business names anywhere in the frame (zoom in to check)
- [ ] Rental equipment looks physically plausible (tent legs, anchoring, table spacing, chair counts)
- [ ] The light is soft daylight or golden hour; the ivory, teal and gold accents are present but not overdone
- [ ] It's cropped from 16:9 to exactly 1080x720, and every key subject sits comfortably inside the frame (checked by eye)
- [ ] WebP, under 300 KB, saved at the correct path and filename
- [ ] Alt text is 125 characters or fewer and accurately describes the image
- [ ] It passes this QA checklist (unattended publishing; regenerate on failure)
- [ ] After deploy: the image returns 200 as `image/webp` and renders with its alt text on the city page and hub card

---

## Approved Heroes

| Slug | File | Size | Alt text | Approved |
|---|---|---|---|---|
| monument-co | public/images/locations/monument-co-event-rentals.webp | 1080x720, 132 KB | Frame tent with banquet tables and white folding chairs in a pine-edged meadow near Monument, Colorado | 2026-10-01 |
| manitou-springs-co | public/images/locations/manitou-springs-co-event-rentals.webp | 1080x720, 120 KB | Farm-table wedding reception with string lights and a dance floor below red-rock foothills in Manitou Springs, Colorado | 2026-10-01 |
| woodland-park-co | public/images/locations/woodland-park-co-event-rentals.webp | 1080x720, 108 KB | Pole tent with round tables and patio heaters beside a restroom trailer in an aspen meadow near Woodland Park, Colorado | 2026-10-01 |
| fountain-co | public/images/locations/fountain-co-event-rentals.webp | 1080x720, 124 KB | Frame tent with round tables and a white bounce house in a cottonwood park on the plains near Fountain, Colorado | 2026-10-01 |
| pueblo-co | public/images/locations/pueblo-co-event-rentals.webp | 1080x720, 161 KB | Riverside tent reception with string lights and an uplit stage at dusk in Pueblo, Colorado | 2026-10-01 |
| littleton-co | public/images/locations/littleton-co-event-rentals.webp | 1080x720, 216 KB | Frame tent with round tables, white chairs and string lights on a backyard lawn with foothills beyond in Littleton, Colorado | 2026-10-08 |
| centennial-co | public/images/locations/centennial-co-event-rentals.webp | 1080x720, 90 KB | Sandbag-weighted canopy and rented tables and chairs beside an open picnic pavilion on a park lawn in Centennial, Colorado | 2026-10-08 |
| westminster-co | public/images/locations/westminster-co-event-rentals.webp | 1080x720, 122 KB | Backyard reception with a pole tent, dance floor and string lights facing the Front Range in Westminster, Colorado | 2026-10-08 |
| thornton-co | public/images/locations/thornton-co-event-rentals.webp | 1080x720, 127 KB | Two 10-by-10 pop-up canopies over rented tables and chairs beside a picnic pavilion in a lakeside park in Thornton, Colorado | 2026-10-08 |
| parker-co | public/images/locations/parker-co-event-rentals.webp | 1080x720, 180 KB | Frame tent on water-barrel weights with round tables and a restroom trailer on pavement in a park in Parker, Colorado | 2026-10-08 |
| englewood-co | public/images/locations/englewood-co-event-rentals.webp | 1080x720 | see content/locationImages.ts | 2026-10-28 |
| northglenn-co | public/images/locations/northglenn-co-event-rentals.webp | 1080x720 | see content/locationImages.ts | 2026-10-28 |
| broomfield-co | public/images/locations/broomfield-co-event-rentals.webp | 1080x720 | see content/locationImages.ts | 2026-10-28 |
| commerce-city-co | public/images/locations/commerce-city-co-event-rentals.webp | 1080x720 | see content/locationImages.ts | 2026-10-28 |
| brighton-co | public/images/locations/brighton-co-event-rentals.webp | 1080x720 | see content/locationImages.ts | 2026-10-28 |
| wheat-ridge-co | public/images/locations/wheat-ridge-co-event-rentals.webp | 1080x720, 150 KB | Sandbag-weighted pop-up canopies over rented tables beside a park pavilion under cottonwoods in Wheat Ridge, Colorado | 2026-11-04 |
| golden-co | public/images/locations/golden-co-event-rentals.webp | 1080x720, 119 KB | Sandbag-weighted frame tent with round tables and string lights below a rocky mesa in Golden, Colorado | 2026-11-04 |
| lone-tree-co | public/images/locations/lone-tree-co-event-rentals.webp | 1080x720, 121 KB | Frame tent with round tables beside a park picnic shelter, with grassy bluffs and a trail beyond, in Lone Tree, Colorado | 2026-11-04 |
| louisville-co | public/images/locations/louisville-co-event-rentals.webp | 1080x720, 136 KB | Weighted frame tent with banquet tables beside a park shelter, a small bounce house and a lake in Louisville, Colorado | 2026-11-04 |
| lafayette-co | public/images/locations/lafayette-co-event-rentals.webp | 1080x720, 101 KB | Backyard pole tent with a dance floor, round tables and string lights at golden hour in Lafayette, Colorado | 2026-11-04 |
| castle-pines-co | public/images/locations/castle-pines-co-event-rentals.webp | 1080x720, 146 KB | Sandbag-weighted frame tent with round tables beside a park pavilion below pine-dotted hills in Castle Pines, Colorado | 2026-11-11 |
| superior-co | public/images/locations/superior-co-event-rentals.webp | 1080x720, 104 KB | Pop-up canopy over rented tables and chairs on a residential street closed with barricades in Superior, Colorado | 2026-11-11 |
| edgewater-co | public/images/locations/edgewater-co-event-rentals.webp | 1080x720, 198 KB | Sandbag-weighted canopy over banquet tables beside a picnic pavilion under cottonwoods in Edgewater, Colorado | 2026-11-11 |
| greenwood-village-co | public/images/locations/greenwood-village-co-event-rentals.webp | 1080x720, 112 KB | Weighted frame tent with round tables and a small stage near a park pavilion and pond in Greenwood Village, Colorado | 2026-11-11 |
| cherry-hills-village-co | public/images/locations/cherry-hills-village-co-event-rentals.webp | 1080x720, 179 KB | Pole tent with string lights, round tables and a dance floor on a backyard lawn in Cherry Hills Village, Colorado | 2026-11-11 |
| glendale-co | public/images/locations/glendale-co-event-rentals.webp | 1080x720, 107 KB | Draped canopy over banquet tables beside a metal-roof park pavilion with round tables and apartment towers in Glendale, CO | 2026-11-18 |
| johnstown-co | public/images/locations/johnstown-co-event-rentals.webp | 1080x720, 104 KB | Frame tent with round tables and teal-sashed chairs by a wooden stage, with ponds and plains beyond in Johnstown, Colorado | 2026-11-18 |
| severance-co | public/images/locations/severance-co-event-rentals.webp | 1080x720, 146 KB | Weighted canopy over a round table beside a park picnic shelter and pond, new homes and plains beyond in Severance, CO | 2026-11-18 |
| carbondale-co | public/images/locations/carbondale-co-event-rentals.webp | 1080x720, 100 KB | Tent edge with round tables, gold chiavari chairs and string lights on a meadow below a snowy peak near Carbondale, Colorado | 2026-11-18 |
| frederick-co | public/images/locations/frederick-co-event-rentals.webp | 1080x720, 178 KB | Pole tent with round tables, white chiavari chairs and rope stanchions on a lawn above open plains near Frederick, Colorado | 2026-11-18 |
| firestone-co | public/images/locations/firestone-co-event-rentals.webp | 1080x720, 112 KB | Weighted frame tent with banquet tables beside an open park pavilion on a lawn, mountains on the horizon, near Firestone, CO | 2026-12-02 (QA passed, unattended) |
| dacono-co | public/images/locations/dacono-co-event-rentals.webp | 1080x720, 92 KB | Rented tables and folding chairs along the curb of a closed residential street, cones and a barricade beyond, in Dacono, CO | 2026-12-02 (QA passed, unattended) |
| timnath-co | public/images/locations/timnath-co-event-rentals.webp | 1080x720, 110 KB | Round tables with ivory linens and white folding chairs beside a timber park pavilion at sunset in Timnath, Colorado | 2026-12-02 (QA passed, unattended) |
| wellington-co | public/images/locations/wellington-co-event-rentals.webp | 1080x720, 143 KB | Two weighted pole tents with round tables on a grassy park lawn with cottonwoods and a fence line near Wellington, CO | 2026-12-02 (QA passed, unattended) |
| evans-co | public/images/locations/evans-co-event-rentals.webp | 1080x720, 214 KB | Park pavilion with linen-covered tables and white folding chairs under big cottonwoods near the river plains in Evans, CO | 2026-12-02 (QA passed, unattended) |
| mead-co | public/images/locations/mead-co-event-rentals.webp | 1080x720, 90 KB | White park gazebo, a small frame tent and round tables with ivory linens on a lawn beside a lake near Mead, Colorado | 2026-12-10 (QA passed, unattended) |
| platteville-co | public/images/locations/platteville-co-event-rentals.webp | 1080x720, 220 KB | Steel-roof park shelter with picnic tables beside a canopy and round tables in ivory linens in Platteville, Colorado | 2026-12-10 (QA passed, unattended) |
| kersey-co | public/images/locations/kersey-co-event-rentals.webp | 1080x720, 260 KB | Open park pavilion with linen-covered tables and cornhole boards on the lawn under large shade trees in Kersey, Colorado | 2026-12-10 (QA passed, unattended) |
| hudson-co | public/images/locations/hudson-co-event-rentals.webp | 1080x720, 146 KB | White frame tent over round tables with ivory linens and teal napkins on a park lawn by a pond on the plains in Hudson, CO | 2026-12-10 (QA passed, unattended) |
| federal-heights-co | public/images/locations/federal-heights-co-event-rentals.webp | 1080x720, 170 KB | White canopy and round tables with ivory linens on a park lawn with homes and foothills beyond in Federal Heights, CO | 2026-12-10 (QA passed, unattended) |

The older Denver, Colorado Springs, Fort Collins and Boulder images are 2 to 3 MB PNG skyline or landmark scenes, and
two of them contain AI-generated signage text. They don't meet this standard and are on the Friday QA deferred list.

## Resource Guide Heroes

Resource guides can show the same 3:2 hero as city pages. Set `heroImage: { src, alt }` on the article in
`content/resources.ts` and save the file at `public/images/resources/<slug>.webp` (1080x720 WebP, under 300 KB). The
hero renders beside the H1 only when `heroImage` is set; the resources hub cards don't show images.

| Slug | File | Size | Alt text | Status |
|---|---|---|---|---|
| colorado-outdoor-event-tent-planning | public/images/resources/colorado-outdoor-event-tent-planning.webp | 1080x720, 124 KB | Weighted frame tent with banquet tables and rolled sidewalls in a pine meadow on Colorado's Front Range | Shipped 2026-10-02 (Adam-generated and approved) |
| colorado-wedding-rental-checklist | public/images/resources/colorado-wedding-rental-checklist.webp | 1080x720, 125 KB | Wedding tent with round tables, ivory linens and string lights beside a dance floor at golden hour in the Colorado foothills | Shipped 2026-10-02 (Adam-generated and approved) |
| how-many-tables-and-chairs-do-i-need | public/images/resources/how-many-tables-and-chairs-do-i-need.webp | 1080x720, 99 KB | Round tables and white folding chairs set with clear aisles under a frame tent for a reception in Colorado | Shipped 2026-10-08 (Adam-generated and approved) |
| event-restroom-rental-guide | public/images/resources/event-restroom-rental-guide.webp | 1080x720, 120 KB | Restroom trailer with a ramp and an accessible portable unit on level ground beside a wedding tent in Colorado | Shipped 2026-10-08 (Adam-generated and approved) |
| colorado-inflatable-and-party-rental-guide | public/images/resources/colorado-inflatable-and-party-rental-guide.webp | 1080x720, 98 KB | Bounce house and rented picnic tables on a sunny Colorado park lawn | Shipped 2026-10-14 (QA passed, unattended) |
| colorado-stage-av-lighting-rental-guide | public/images/resources/colorado-stage-av-lighting-rental-guide.webp | 1080x720, 109 KB | Small outdoor stage with speakers and warm uplighting at a Colorado evening event | Shipped 2026-10-14 (QA passed, unattended) |
| colorado-event-generator-power-guide | public/images/resources/colorado-event-generator-power-guide.webp | 1080x720, 134 KB | Fenced towable generator with covered cable ramps set well back from a white event tent on a Colorado lawn | Shipped 2026-10-28 (QA passed, unattended) |
| colorado-park-pavilion-reservation-guide | public/images/resources/colorado-park-pavilion-reservation-guide.webp | 1080x720, 163 KB | Open park pavilion with picnic tables beside a weighted pop-up canopy over rented tables and chairs on a Colorado lawn | Shipped 2026-10-28 (QA passed, unattended) |
| colorado-block-party-permit-guide | public/images/resources/colorado-block-party-permit-guide.webp | 1080x720, 103 KB | Striped barricades closing a residential street with a white tent, tables and chairs set for a Colorado block party | Shipped 2026-11-04 (QA passed, unattended) |
| colorado-event-insurance-guide | public/images/resources/colorado-event-insurance-guide.webp | 1080x720, 104 KB | Rental crew setup with a weighted frame tent, stacked chairs and a sandbagged bounce house beside a Colorado park pavilion | Shipped 2026-11-04 (QA passed, unattended) |
| colorado-event-site-plan-guide | public/images/resources/colorado-event-site-plan-guide.webp | 1080x720, 135 KB | Event layout on a Colorado park lawn with a frame tent, portable restrooms, handwashing, bins and a fenced generator | Shipped 2026-11-11 (QA passed, unattended) |
| accessible-event-rental-guide | public/images/resources/accessible-event-rental-guide.webp | 1080x720, 180 KB | Frame tent with a level floor and open table places, a smooth walkway across the lawn and a stage ramp with handrails | Shipped 2026-11-11 (QA passed, unattended) |
| colorado-event-tent-heater-guide | public/images/resources/colorado-event-tent-heater-guide.webp | 1080x720, 158 KB | Clear-sided event tent at dusk on a frosty lawn, with a portable heater outside ducting warm air in through a flexible hose | Shipped 2026-11-18 (QA passed, unattended) |
| colorado-event-rental-booking-timeline | public/images/resources/colorado-event-rental-booking-timeline.webp | 1080x720, 101 KB | Unmarked box truck with stacked chairs, a linen-covered cart and a frame tent with folding chairs on a Colorado park lawn | Shipped 2026-11-18 (QA passed, unattended) |
| colorado-event-fencing-barricade-guide | public/images/resources/colorado-event-fencing-barricade-guide.webp | 1080x720, 142 KB | Temporary chain-link fence on weighted stands and steel crowd barricades around frame tents on a Colorado park lawn | Shipped 2026-12-02 (QA passed, unattended) |
| colorado-event-trash-recycling-guide | public/images/resources/colorado-event-trash-recycling-guide.webp | 1080x720, 115 KB | Three lidded wheeled bins beside a handwashing station, with tents and portable restrooms behind on a Colorado lawn | Shipped 2026-12-02 (QA passed, unattended) |
| colorado-special-event-permit-guide | public/images/resources/colorado-special-event-permit-guide.webp | 1080x720, 141 KB | Frame tent over a small stage with speakers, two portable restrooms behind temporary fencing and round tables on a park lawn | Shipped 2026-12-10 (QA passed, unattended) |
| colorado-community-center-rental-guide | public/images/resources/colorado-community-center-rental-guide.webp | 1080x720, 70 KB | Community center hall set with round tables in ivory linens and white folding chairs in soft window light | Shipped 2026-12-10 (QA passed, unattended) |

## 2026-12-16 Heroes (shipped same day)

The main 2026-12-16 commit shipped without heroes; all seven were generated, cropped to 1080x720 WebP, QA-checked
(Fort Lupton and the fire restrictions guide were regenerated once: wrong-scale mountains on the plains, and a grill too
close to the tent with no extinguisher) and registered in a follow-up commit the same morning.

| Slug | File | Suggested scene |
|---|---|---|
| fort-lupton-co | public/images/locations/fort-lupton-co-event-rentals.webp | Park shelter with tables in ivory linens on a flat plains park lawn, frame tent beside it, open sky |
| eaton-co | public/images/locations/eaton-co-event-rentals.webp | Small-town square lawn with a fire pit ring, round tables and white chairs, mature trees, no signage |
| lyons-co | public/images/locations/lyons-co-event-rentals.webp | Riverside park shelter below red sandstone foothills, weighted canopy, picnic tables with teal accents |
| nederland-co | public/images/locations/nederland-co-event-rentals.webp | Open pavilion by a mountain reservoir at 8,200 feet, pine slopes, weighted frame tent, long tables |
| basalt-co | public/images/locations/basalt-co-event-rentals.webp | Riverside park lawn with a small stage and 10x10 pop-ups, Roaring Fork valley slopes, golden hour |
| colorado-event-rental-setup-teardown-rules | public/images/resources/colorado-event-rental-setup-teardown-rules.webp | Rental crew carrying folding tables from a box truck parked on pavement toward a park lawn with a half-built tent |
| colorado-event-fire-restrictions-guide | public/images/resources/colorado-event-fire-restrictions-guide.webp | Propane grill on a gravel pad well away from a white frame tent, fire extinguisher nearby, dry foothills |

## Reference Images

`references/hero-image-references/` holds copies of two approved heroes (Monument and Woodland Park) to use as style
references for new generations.


| aspen-co | public/images/locations/aspen-co-event-rentals.webp | 1080x720, 178 KB | White frame tent with string lights, ivory-linen round tables and teal napkins on an aspen-lined park lawn in Aspen, CO | 2026-12-23 |
| vail-co | public/images/locations/vail-co-event-rentals.webp | 1080x720, 140 KB | White frame tent, wood dance floor and ivory banquet tables beside a timber mountain pavilion in Vail, CO | 2026-12-23 |
| avon-co | public/images/locations/avon-co-event-rentals.webp | 1080x720, 141 KB | Two weighted white pop-up canopies, round ivory-linen tables and a portable stage beside a mountain lake in Avon, CO | 2026-12-23 |
| breckenridge-co | public/images/locations/breckenridge-co-event-rentals.webp | 1080x720, 139 KB | Weighted white frame tent over wooden farm tables and white cross-back chairs near a park pavilion in Breckenridge, CO | 2026-12-23 |
| frisco-co | public/images/locations/frisco-co-event-rentals.webp | 1080x720, 133 KB | Weighted white frame tent with ivory round tables and teal napkins overlooking an alpine reservoir in Frisco, CO | 2026-12-23 |
| colorado-event-noise-curfew-guide | public/images/resources/colorado-event-noise-curfew-guide.webp | 1080x720, 134 KB | Black-skirted portable stage with two PA speakers on tripod stands beside white folding chairs and ivory cocktail tables at golden hour in Colorado | 2026-12-23 |
| colorado-mountain-high-altitude-event-rental-guide | public/images/resources/colorado-mountain-high-altitude-event-rental-guide.webp | 1080x720, 162 KB | Heavy-duty white frame tent with clear wind sidewalls, black leg weights, ivory tables and gold chairs in a Colorado alpine meadow | 2026-12-23 |

### 2026-12-30 run

Adam generated all seven heroes for this run. Each 1280x720 source was cropped deliberately to 3:2 (full height, no vertical content removed), saved as a 1080x720 WebP under 300 KB, and checked at 2x zoom: no text, lettering or logos. All passed the QA checklist.

| Slug | File | Size | Alt text | Approved |
|---|---|---|---|---|
| dillon-co | public/images/locations/dillon-co-event-rentals.webp | 1080x720, 173 KB | White frame tent with ivory round tables and white chairs beside a reservoir below mountain peaks in Dillon, CO | 2026-12-30 |
| silverthorne-co | public/images/locations/silverthorne-co-event-rentals.webp | 1080x720, 162 KB | White ceremony chairs facing a flower-covered wooden arch on a riverside lawn below snowy peaks in Silverthorne, CO | 2026-12-30 |
| eagle-co | public/images/locations/eagle-co-event-rentals.webp | 1080x720, 164 KB | White tent over long dining tables and benches beside a weathered wooden barn in a sagebrush valley in Eagle, CO | 2026-12-30 |
| gypsum-co | public/images/locations/gypsum-co-event-rentals.webp | 1080x720, 196 KB | Outdoor stage with truss lighting, black chairs, cocktail tables and a white canopy below sandstone hills in Gypsum, CO | 2026-12-30 |
| snowmass-village-co | public/images/locations/snowmass-village-co-event-rentals.webp | 1080x720, 150 KB | White frame tent weighted with water barrels over ivory tables in a wildflower meadow below mountains in Snowmass Village, CO | 2026-12-30 |
| colorado-national-forest-wedding-event-permit-guide | public/images/resources/colorado-national-forest-wedding-event-permit-guide.webp | 1080x720, 236 KB | White ceremony chairs facing a flower-decorated wooden arch in a Colorado pine forest clearing, with ivory cocktail tables | 2026-12-30 |
| colorado-mountain-town-venue-booking-season-guide | public/images/resources/colorado-mountain-town-venue-booking-season-guide.webp | 1080x720, 177 KB | Timber park pavilion over ivory dining tables and white chairs, with late snow on mountain peaks in Colorado | 2026-12-30 |

Crop notes (horizontal pixel range of the 1280-pixel source):

- dillon-co, x=30-1110: Shifted left to keep the entire tent, all reception tables, the reservoir and the peaks.
- silverthorne-co, x=75-1155: Shifted slightly left to keep every ceremony chair and the flower-covered wooden arch.
- eagle-co, x=148-1228: Shifted right to keep the barn's main gable and doorway, all tent poles and both full dining tables; trims part of the barn's left extension and the far-right canopy tip.
- gypsum-co, x=130-1210: Shifted right to keep the full stage, chair rows and white canopy; only peripheral cocktail tables are trimmed.
- snowmass-village-co, x=185-1265: Shifted right to keep the entire tent, its tables and water-barrel ballast; trims meadow and trees on the left.
- colorado-national-forest-wedding-event-permit-guide, x=120-1200: Shifted slightly right to keep both chair sections and the full wooden arch; trims part of the rightmost cocktail table.
- colorado-mountain-town-venue-booking-season-guide, x=25-1105: Shifted left to keep the full front gable and most dining tables; the pavilion is wider than a 3:2 crop, so only its far-right end is trimmed.
