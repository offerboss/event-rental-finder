import type { Location } from "@/types";

export const locations: Location[] = [
  {
    city: "Denver",
    state: "Colorado",
    stateCode: "CO",
    slug: "denver-co",
    county: "Denver County",
    featured: true,
    nearbyCities: ["aurora-co", "lakewood-co", "arvada-co", "littleton-co", "centennial-co", "westminster-co", "thornton-co", "englewood-co", "commerce-city-co", "wheat-ridge-co", "edgewater-co", "greenwood-village-co", "cherry-hills-village-co", "glendale-co"],
    metaDescription:
      "Plan Denver, CO event rentals: tents, tables and chairs, staging and restrooms, plus park permit, Office of Special Events and fire permit rules.",
    heroSupportingCopy:
      "Find event rental companies serving Denver. Compare local options for tents, tables and chairs, wedding rentals, inflatables, restroom trailers, photo booths, staging, AV and more.",
    heroTagline:
      "Where an event happens decides most of the paperwork in Denver. A private party at home is simple; a public event in a park or on a street runs through Denver Parks and Recreation, the Office of Special Events and the Fire Department.",
    categoriesIntro:
      "Explore the rental categories most used for Denver weddings, park picnics, community festivals, corporate events and backyard parties.",
    localIntro: [
      "Denver anchors the metro area, and event rental companies based in neighboring cities may also serve Denver addresses. Event Rental Finder helps you compare rental categories and plan the details of your event; service areas, delivery terms and availability are set by each company, so confirm them directly before you book.",
      "In a Denver park, the permit depends on who is invited. Denver Parks and Recreation issues picnic permits for private, invitation-only gatherings and says public events such as festivals, fundraisers and concerts are not allowed on a picnic permit. Under a picnic permit the City allows up to two 10-by-10 pop-up tents and prohibits inflatables, bounce houses, food trucks and event infrastructure, so a full tent, staging or bounce house order needs a different permit type. The City describes Special Occasion permits as the option for private, invitation-only events in parks, including at the Cheesman Park Pavilion.",
      "Public events on City property go through the Office of Special Events. According to the City's checklist, an Office of Special Events Permit is required when an event is open to the public, held on public property such as a park, street, sidewalk or alley, and meets two or more listed triggers. Those include a location in a park, tents larger than 200 square feet, generators over 5 kW, stages or structures, and the sale of tickets, food or alcohol. The application is due at least 60 days before setup begins. The City's planning guide says weddings, picnics, reunions, block parties and events on private property do not need one, and that submitting the application does not reserve park space; a separate Parks and Recreation permit is required, and the City says to get the preliminary park permit first.",
      "The Denver Fire Department adds its own layer. Its event guidelines require permits for tents of 200 square feet or larger and canopies of 400 square feet or larger, with a flame-resistance certification, a site plan showing distances to buildings, streets and parking, a floor plan of seating and exits, and at least one serviced 2A:10BC fire extinguisher. No heating or cooking is allowed in tents or canopies, and no propane or flammable liquids may be stored in them. Generators over 5 kW also need a fire permit. Ask your rental provider how they handle flame certificates and who files the paperwork before you settle on a tent size.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Denver",
      intro:
        "Common Denver setups and the City rules that come with them.",
      items: [
        {
          title: "Picnic-Permit Parties in Parks",
          description:
            "A picnic permit covers private, invitation-only gatherings and allows up to two 10-by-10 pop-up tents. Inflatables, bounce houses, food trucks and event infrastructure are not allowed, so a [bounce house](/categories/inflatable-rentals) or a large tent calls for a different permit. Check the picnic site's capacity before you count chairs.",
          categorySlug: "party-rentals",
        },
        {
          title: "Weddings & Private Park Events",
          description:
            "Private, invitation-only events in parks fall under the City's Special Occasion permits. Because the rules differ by park and permit type, confirm what the park allows before you order a tent, arch or seating, then look at [wedding rentals](/categories/wedding-rentals) that fit the site.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Tents Over 200 Square Feet",
          description:
            "The Fire Department requires a permit for tents of 200 square feet or larger, along with flame-resistance certification and a site plan. Ask your provider for the tent's certificate early, since the City needs it with the application.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Public Festivals & Community Events",
          description:
            "Open-to-the-public events on City property can need an Office of Special Events Permit, applied for at least 60 days before setup, plus a separate park permit. Staging, sound and lighting orders should wait until the permit path is clear.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Food Trucks & Vendor Rows",
          description:
            "Under the Fire Department's guidelines, food trucks need an annual fire permit, are limited to 80 pounds of propane and must be spaced 10 feet apart bumper to bumper. Cooking is not allowed under tents, canopies or in booths, so plan vendor space and [table and chair](/categories/table-chair-rentals) layouts around that.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Restrooms in Parks",
          description:
            "Denver says restroom availability in its parks is not guaranteed; plumbed restroom buildings close for the winter, and portable toilets are removed from parks in winter months. For a larger gathering, ask about [restroom trailers](/categories/restroom-trailer-rentals) and accessible units early.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Denver",
      intro:
        "City rules and local conditions that most often change a Denver rental plan.",
      items: [
        "Who is invited: picnic and Special Occasion permits are for private, invitation-only events, and public events follow a different path",
        "Picnic-permit limits: up to two 10-by-10 pop-up tents, with no inflatables, bounce houses, food trucks or event infrastructure",
        "Office of Special Events Permits for public events on public property that meet two or more of the City's checklist items, applied for at least 60 days before setup",
        "A separate Parks and Recreation permit for any park event, since the Office of Special Events application does not reserve park space",
        "Fire permits for tents of 200 square feet or larger and canopies of 400 square feet or larger, with flame certification and a site plan",
        "No heating or cooking in tents or canopies, and no propane or flammable liquids stored inside",
        "Fire permits for generators over 5 kW, and no refueling generators or propane cylinders while the event is open to the public",
        "Food trucks, which need an annual fire permit and are limited to 80 pounds of propane",
        "Restroom access in parks, which the City does not guarantee, especially in winter months",
        "Each provider's delivery area, setup windows, pricing and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City and County of Denver's Picnic Permits, Special Occasion and Public Event Permits pages, the Office of Special Events planning guide and permit checklist, and the Denver Fire Department's event guidelines. Rules change by park, permit type and season, so confirm current requirements with Denver Parks and Recreation, the Office of Special Events, the Fire Department and your rental provider.",
      closing:
        "Sizing a tent against the 200-square-foot line? See [what size tent you need](/resources/what-size-tent-do-i-need) and [how tent rental pricing works](/resources/tent-rental-cost). For food trucks at your event, see our [Colorado event food vendor guide](/resources/colorado-event-food-vendor-guide), and for alcohol service, the [Colorado special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide).",
    },
    checklist: {
      heading: "Denver Event Rental Checklist",
      intro:
        "Have these details ready before you request quotes from Denver providers:",
      items: [
        "Venue: private property, picnic site, park or street",
        "Private invitation-only or open to the public",
        "Peak guest count and the site's capacity",
        "Park permit type and any Office of Special Events permit",
        "Tent size and flame-resistance certificate (200 square feet or larger needs a fire permit)",
        "Generator size, propane and cooking plans",
        "Seating, linens and serving tables",
        "Lighting, sound and power",
        "Restrooms and accessible units",
        "Delivery, setup and pickup windows",
      ],
    },
    faqs: {
      heading: "Denver Event Rental FAQ",
      items: [
        {
          question:
            "Do I need a permit for a party in a Denver park?",
          answer:
            "If you want exclusive use of a picnic site for a private, invitation-only gathering, Denver requires a picnic permit. Public events, such as festivals or fundraisers, are not allowed on a picnic permit and go through a different park permit and, in many cases, the Office of Special Events.",
        },
        {
          question:
            "Can I rent a bounce house for a Denver park picnic?",
          answer:
            "Not under a picnic permit. The City lists inflatables and bounce houses as strictly prohibited at picnic sites, and picnic permits allow up to two 10-by-10 pop-up tents. Ask Denver Parks and Recreation which permit type fits a larger setup before you order.",
        },
        {
          question:
            "Do I need a permit for a tent in Denver?",
          answer:
            "The Denver Fire Department's event guidelines require a permit for tents of 200 square feet or larger and canopies of 400 square feet or larger, with a flame-resistance certification and a site plan. Ask your rental provider who files the application.",
        },
        {
          question:
            "When do I apply for an Office of Special Events Permit?",
          answer:
            "The City says to submit the application at least 60 days before the first day of event setup. For park events, get the preliminary Parks and Recreation permit first, because the Office of Special Events application does not reserve park space.",
        },
        {
          question:
            "Do food trucks at my Denver event need permits?",
          answer:
            "The Fire Department says food trucks at events need a current fire permit and are limited to 80 pounds of propane. Event coordinators are responsible for confirming each vendor has the permits they need.",
        },
      ],
    },
  },
  {
    city: "Colorado Springs",
    state: "Colorado",
    stateCode: "CO",
    slug: "colorado-springs-co",
    county: "El Paso County",
    featured: true,
    nearbyCities: [
      "monument-co",
      "manitou-springs-co",
      "woodland-park-co",
      "fountain-co",
      "pueblo-co",
      "castle-rock-co",
    ],
    metaDescription:
      "Plan event rentals in Colorado Springs, CO: tents, tables and chairs, wedding and party rentals, staging and AV, plus park permits, the 2,400-square-foot tent rule, summer storms and nearby Pikes Peak towns.",
    heroSupportingCopy:
      "Find local event rental companies serving Colorado Springs and the Pikes Peak region. Explore tents, tables and chairs, wedding rentals, inflatables, photo booths, restroom trailers, staging, AV and more.",
    heroTagline:
      "Colorado Springs anchors the Pikes Peak region, and planning an event here starts with a few local rules: park permits above 50 guests, noise permits for amplified sound and a fire permit for large tents.",
    categoriesIntro:
      "Explore the rental categories most used for Colorado Springs weddings, park events, graduations, corporate gatherings and backyard parties.",
    localIntro: [
      "Colorado Springs is El Paso County's largest city and a natural starting point for planning events anywhere in the Pikes Peak region. Event Rental Finder helps you compare local rental options for weddings, parties, corporate events and community gatherings, then reach out to providers about availability, delivery and pricing for your date.",
      "The towns around the city each plan a little differently: [Monument](/locations/monument-co), on the Palmer Divide, requires a separate temporary use permit for tents; [Manitou Springs](/locations/manitou-springs-co) is the historic wedding town just west, with its own park permit timeline; [Woodland Park](/locations/woodland-park-co) brings 8,465-foot weather and a Forest Service permit for gatherings of 75 or more on national forest land; [Fountain](/locations/fountain-co) parks require tents weighted rather than staked; [Pueblo](/locations/pueblo-co) is lower and hotter, with Riverwalk and park venues; and [Castle Rock](/locations/castle-rock-co) covers Douglas County events on the way to Denver.",
      "Inside the city, parks have clear thresholds. If you expect more than 50 people, you'll need to rent a pavilion or apply for a park Special Event Permit, and any amplified sound needs a Noise Hardship Permit. The City's park permit guide also routes bounce houses and equipment setups like tents, chairs and stages to a Special Event Permit, with applications due 30 days before the event, and it bans hanging decorations on park trees and structures.",
      "Garden of the Gods, a City park, allows only small, brief wedding ceremonies at six first-come areas, with no tables, tents, arches or decorations and no Noise Hardship Permits for weddings. Anywhere in the city, the Fire Marshal's office requires a permit before tents, canopies or membrane structures larger than 2,400 square feet go up, counting structures attached to each other as one.",
      "Summer storms are the main weather factor. NOAA's 1991–2020 normals for the Colorado Springs airport make July the wettest month, at 3.12 inches, with an average high of 86.5°F. The National Weather Service says there's no safe place outside when thunderstorms are in the area, so plan where guests can go: a substantial building or hard-topped vehicles, not a tent or picnic shelter.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Colorado Springs",
      intro:
        "Common Colorado Springs setups and the city rules that come with them.",
      items: [
        {
          title: "Weddings Across the Region",
          description:
            "A wedding here might pair a brief park ceremony with a reception at a private property or rented hall. The reception site usually needs the full kit: seating, linens, lighting, a [dance floor](/categories/dance-floor-rentals) and often a tent.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Park Events Over 50 Guests",
          description:
            "Once a park gathering tops 50 people, you'll need a pavilion rental or a Special Event Permit, and the City's guide treats bringing in tents, chairs or stages as an equipment setup that needs the Special Event Permit. Settle the permit before you order seating.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Large Tents & the 2,400-Square-Foot Rule",
          description:
            "A tent, or a group of attached tents, larger than 2,400 square feet needs a Fire Marshal permit before it goes up. A 40-by-60 tent is exactly 2,400 square feet, so anything bigger falls into the permit range; ask your provider who handles the application.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Backyard & Graduation Parties",
          description:
            "Backyard parties for graduations and summer birthdays usually call for tables, chairs, a canopy and maybe a [bounce house](/categories/inflatable-rentals). In a city park, an inflatable needs a Special Event Permit rather than a pavilion reservation.",
          categorySlug: "party-rentals",
        },
        {
          title: "Corporate & Community Events",
          description:
            "Company picnics, fundraisers and community events may need a stage, sound and [lighting](/categories/av-lighting-rentals). Amplified sound in a city park needs a Noise Hardship Permit, which the City's park guide says to request 30 days ahead.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Restrooms for Long Events",
          description:
            "Not every park site has restrooms or power close by, so check the pavilion listing before you plan. Restroom trailers and portable units cover sites without plumbing, and accessible units should be part of the order.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Colorado Springs",
      intro:
        "City rules and local conditions that most often change a Colorado Springs rental plan.",
      items: [
        "Whether a park event tops 50 guests and needs a pavilion rental or a park Special Event Permit",
        "A Noise Hardship Permit for any amplified sound, requested about 30 days ahead",
        "Special Event Permit applications, due 30 days before the event",
        "Bounce houses and equipment setups (tents, chairs, stages) in parks, which the City's guide routes to a Special Event Permit",
        "A Fire Marshal permit for any tent, or attached tents, over 2,400 square feet",
        "Garden of the Gods limits: brief ceremonies only, with no tables, tents, arches or decorations",
        "July storms, and a lightning plan with a building or hard-topped vehicles nearby",
        "No decorations hung on park trees or structures",
        "Which town the event is actually in, since Monument, Manitou Springs, Woodland Park, Fountain and Pueblo each have their own rules",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Colorado Springs' Weddings in Parks page, park permit guide and Fire Department tent guidance, plus NOAA climate normals. Confirm current rules with the City's Parks and Fire departments and your rental provider.",
      closing:
        "Sizing a tent around the 2,400-square-foot line? See [what size tent you need](/resources/what-size-tent-do-i-need) and [how tent rental pricing works](/resources/tent-rental-cost). For storms, wind, altitude and permits across the region, see our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning), and for weddings, the [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist).",
    },
    checklist: {
      heading: "Colorado Springs Event Rental Checklist",
      intro:
        "Have these details ready before you request quotes from Colorado Springs providers:",
      items: [
        "Venue: park, private property or rented hall",
        "Peak guest count (over 50 matters in parks)",
        "Pavilion reservation or Special Event Permit",
        "Noise Hardship Permit for amplified sound",
        "Tent size (over 2,400 sq ft needs a fire permit)",
        "Seating, linens and serving tables",
        "Lighting and power",
        "Restrooms and accessible units",
        "Storm and lightning plan",
        "Delivery and pickup windows",
      ],
    },
    faqs: {
      heading: "Colorado Springs Event Rental FAQ",
      items: [
        {
          question:
            "Do I need a permit for a party in a Colorado Springs park?",
          answer:
            "If you expect more than 50 people, rent a pavilion or apply for a park Special Event Permit. The City's permit guide also routes bounce houses, vendors and equipment setups like tents and stages to a Special Event Permit, with applications due 30 days ahead.",
        },
        {
          question: "Do I need a permit for a tent in Colorado Springs?",
          answer:
            "The Fire Marshal's office requires a permit before you put up a tent, canopy or membrane structure larger than 2,400 square feet, counting attached structures together. Ask your rental provider whether they handle the application.",
        },
        {
          question: "Can I have amplified music at a park event?",
          answer:
            "Any amplified sound in a city park needs a Noise Hardship Permit, and the City's park guide says to request it 30 days before the event. Garden of the Gods doesn't grant Noise Hardship Permits for weddings.",
        },
        {
          question: "Can I hold a wedding reception at Garden of the Gods?",
          answer:
            "Only as a picnic at the Scotsman or South Spring Canyon picnic areas. Tables, tents, arches and decorations aren't allowed, so plan the reception at a separate site; our [Manitou Springs page](/locations/manitou-springs-co) covers that setup.",
        },
        {
          question:
            "When is storm season for outdoor events in Colorado Springs?",
          answer:
            "NOAA's 1991–2020 normals make July the wettest month at the Colorado Springs airport, with August close behind. Book a tent with sidewalls for summer dates and know where guests will shelter if lightning moves in.",
        },
      ],
    },
  },
  {
    city: "Fort Collins",
    state: "Colorado",
    stateCode: "CO",
    slug: "fort-collins-co",
    county: "Larimer County",
    featured: true,
    nearbyCities: ["loveland-co", "greeley-co", "windsor-co", "severance-co", "timnath-co", "wellington-co"],
    metaDescription:
      "Plan Fort Collins, CO event rentals: tents, tables and chairs, staging and restrooms, plus park shelter, special event and Poudre Fire Authority tent rules.",
    heroSupportingCopy:
      "Find event rental companies serving Fort Collins and Northern Colorado. Compare local options for tents, tables and chairs, wedding rentals, inflatables, restroom trailers, photo booths, staging, AV and more.",
    heroTagline:
      "Most Fort Collins events fall into one of three buckets: a drop-in shelter picnic, a reserved shelter or park event, or a larger public event that runs through the City's Special Event Permit and Poudre Fire Authority tent rules.",
    categoriesIntro:
      "Explore the rental categories most used for Fort Collins weddings, park shelter parties, community events, corporate gatherings and backyard celebrations.",
    localIntro: [
      "Fort Collins is one of several close-together Northern Colorado markets, and providers based in nearby [Loveland](/locations/loveland-co), [Windsor](/locations/windsor-co) or [Greeley](/locations/greeley-co) may also serve Fort Collins addresses. Event Rental Finder helps you compare rental categories and plan the details; service areas, delivery terms and availability are set by each company, so confirm them directly.",
      "The City of Fort Collins requires a Special Event Permit for events on City streets, sidewalks, parks or natural areas, and says private events on private property that do not close streets or affect traffic do not need one. Applications call for a site plan, insurance for most large events, races, alcohol events and events with rides or attractions (including bounce houses), and a signed reimbursement and indemnification agreement. The City says not to advertise an event until its permit is approved. For events inside a park, the City's parks pages describe a separate Park Event Permit, and the City's own pages give different attendance thresholds for when each applies, so call the Parks Division at 970-221-6660 before you set a guest count against a permit.",
      "Park shelters are the usual starting point for a private party. Most shelters are drop-in only, capped at 50 or fewer people, and do not allow bounce houses or food trucks. Some shelters can be reserved from mid-March through the end of October, one group per day, by phone; the Parks Division begins taking reservation requests in January, and the City lists capacities from 50 to 200 people. Alcohol, glass and smoking are not allowed at park shelters. Parking or driving on turf is prohibited, so ask the Parks Office for loading instructions before a tent or table delivery.",
      "For tents, the City points to Poudre Fire Authority: a PFA tent permit is required for tents or air-supported structures over 400 square feet (20 by 20 feet) and for any canopy over 700 square feet. For smaller setups near a park shelter, the City's shelter guidelines allow personal lawn chairs and small pop-up tents that are not staked; staking deeper than 6 inches requires utility line locates arranged two weeks before the event. A Park Event Permit, obtained at least 10 days ahead, is required for amplified sound, inflatables or other apparatuses (with a $1 million certificate of liability insurance), and food trucks.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Fort Collins",
      intro:
        "Common Fort Collins setups and the City rules that come with them.",
      items: [
        {
          title: "Shelter Parties & Reunions",
          description:
            "Drop-in shelters are first come, first served and capped at 50, while reservable shelters hold between 50 and 200 people. Match [table and chair](/categories/table-chair-rentals) counts to the shelter you booked, and ask the Parks Office how to handle delivery since vehicles cannot drive onto turf.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Backyard Weddings & Receptions",
          description:
            "A private wedding on private property that does not close streets or affect traffic does not need a City Special Event Permit, according to the City. A tent over 400 square feet still needs a Poudre Fire Authority permit, so settle the footprint early with your [wedding rental](/categories/wedding-rentals) provider.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Tents & Canopies",
          description:
            "Poudre Fire Authority requires a permit for tents or air-supported structures over 400 square feet and for any canopy over 700 square feet. Ask your provider for the tent's flame-resistance documentation before you commit to a size.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses & Inflatables in Parks",
          description:
            "The City's shelter pages do not allow bounce houses at drop-in shelters, and elsewhere in parks inflatables need a Park Event Permit and a $1 million certificate of liability insurance. Ask your [inflatable](/categories/inflatable-rentals) provider early which insurance paperwork they can supply.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Festivals & Community Events",
          description:
            "Events with street closures, alcohol or larger crowds fall under the City's Special Event Permit, which requires a site plan, insurance for most large events and a signed reimbursement agreement. Staging, sound and lighting orders should wait until the permit path is confirmed.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Food Vendors & Food Trucks",
          description:
            "The City requires each event vendor to hold a Fort Collins sales tax license and a Larimer County Health and Environment temporary event vendor application, and event organizers submit a temporary event coordinator application to the county. Food trucks need an annual Poudre Fire Authority permit, and the City removes non-compliant trucks from events.",
          categorySlug: "party-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Fort Collins",
      intro:
        "City rules and local conditions that most often change a Fort Collins rental plan.",
      items: [
        "Special Event Permits for events on City streets, sidewalks, parks or natural areas, and which route your event falls under",
        "Park Event Permits, which the City says must be obtained at least 10 days ahead for amplified sound, inflatables and food trucks",
        "Conflicting attendance thresholds on the City's own park pages, so confirm your guest count with the Parks Division",
        "Shelter limits: drop-in shelters cap at 50, and reservable shelters hold 50 to 200 people",
        "Poudre Fire Authority tent permits for tents over 400 square feet and canopies over 700 square feet",
        "No driving or parking on park turf, and unstaked pop-up tents only unless the City approves otherwise",
        "Utility locates for staking deeper than 6 inches, arranged two weeks ahead",
        "Alcohol, glass and smoking rules at parks and shelters",
        "Food vendor requirements: a Fort Collins sales tax license, a Larimer County temporary event application, and an annual PFA permit for food trucks",
        "Each provider's delivery area, setup windows, pricing and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Fort Collins' Special Event Permits, Special Event Permit FAQs, Field Reservations and Shelter Rentals, and Parks Rules and Regulations pages. The City's pages give different attendance thresholds for Park Event and Special Event Permits, different counts of reservable shelters, and different lists of parks where alcohol permits are allowed, so confirm current rules with the Fort Collins Parks Division, Special Events office and Poudre Fire Authority.",
      closing:
        "Sizing a tent around the 400-square-foot line? See [what size tent you need](/resources/what-size-tent-do-i-need) and [how tent rental pricing works](/resources/tent-rental-cost). For wind, weather and altitude, see our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning), and for bounce houses, the [Colorado bounce house and party rental guide](/resources/colorado-inflatable-and-party-rental-guide).",
    },
    checklist: {
      heading: "Fort Collins Event Rental Checklist",
      intro:
        "Have these details ready before you request quotes from Fort Collins providers:",
      items: [
        "Venue: private property, drop-in shelter, reserved shelter or other public property",
        "Peak guest count against the shelter's listed capacity",
        "Special Event Permit or Park Event Permit, if needed",
        "Tent size (over 400 square feet needs a Poudre Fire Authority permit)",
        "Surface and staking plan (no staking deeper than 6 inches without locates)",
        "Inflatable insurance paperwork",
        "Seating, linens and serving tables",
        "Power, lighting and sound",
        "Restrooms and accessible units",
        "Delivery, setup and pickup windows",
      ],
    },
    faqs: {
      heading: "Fort Collins Event Rental FAQ",
      items: [
        {
          question:
            "Do I need a permit for a tent in Fort Collins?",
          answer:
            "Poudre Fire Authority requires a tent permit for tents or air-supported structures over 400 square feet (20 by 20 feet) and for any canopy over 700 square feet. Ask your rental provider who files the application.",
        },
        {
          question:
            "Do I need a permit for a party in a Fort Collins park?",
          answer:
            "Reserving a shelter covers a private party within the shelter's capacity, but the City says a Park Event Permit is required for amplified sound, inflatables and food trucks, obtained at least 10 days ahead. The City's pages give different attendance thresholds, so call the Parks Division at 970-221-6660.",
        },
        {
          question:
            "Can I put a bounce house at a Fort Collins park shelter?",
          answer:
            "Not at drop-in shelters, where the City says bounce houses and food trucks are not allowed. Elsewhere in parks, inflatables need a Park Event Permit and a $1 million certificate of liability insurance.",
        },
        {
          question:
            "Can I serve alcohol at a Fort Collins park?",
          answer:
            "The City says alcohol is not allowed at park shelters or in parks except under a special event liquor permit from the Liquor Licensing Authority, and only 501(c)(3) nonprofits can get one. Check the City's current list of permitted parks before you plan.",
        },
        {
          question:
            "Do I need a Special Event Permit for a private party on private property?",
          answer:
            "The City says private events on private property that do not close streets or affect traffic flow do not need a Special Event Permit. Tent permits and vendor requirements can still apply.",
        },
      ],
    },
  },
  {
    city: "Boulder",
    state: "Colorado",
    stateCode: "CO",
    slug: "boulder-co",
    county: "Boulder County",
    featured: true,
    nearbyCities: ["arvada-co", "westminster-co", "longmont-co", "erie-co", "broomfield-co", "louisville-co", "lafayette-co", "superior-co", "lyons-co", "nederland-co"],
    metaDescription:
      "Plan Boulder, CO event rentals: tents, tables and chairs, staging and restrooms, plus park shelter, special event permit and tent permit rules.",
    heroSupportingCopy:
      "Find event rental companies serving Boulder and the surrounding Boulder County communities. Compare local options for tents, tables and chairs, wedding rentals, inflatables, restroom trailers, photo booths, staging, AV and more.",
    heroTagline:
      "Boulder's rules turn on size and location: how many people, whether a tent has walls, and whether the event is on a private lot, in a reserved park shelter or open to the public on City property.",
    categoriesIntro:
      "Explore the rental categories most used for Boulder weddings, park shelter parties, community events, corporate gatherings and backyard celebrations.",
    localIntro: [
      "Boulder sits in Boulder County, and events here often cross city lines. Longmont, Erie, Westminster and Arvada each run their own permit offices, so confirm which city the event is actually in before you plan around Boulder's rules. Event Rental Finder helps you compare rental categories and plan the details; delivery areas, pricing and availability are set by each rental company.",
      "For events on public property, the City of Boulder requires a Special Event Permit for planned and promoted public activities that meet any of these criteria: 50 or more expected participants and spectators, tents, structures or sound amplification, food or alcohol provided to the public, or use of public rights-of-way. The City's handbook says private park reservations, advocacy activities, film permits and events on private property do not need one. The handbook sets a timeline: initial application and event concept 364 to 120 days ahead, alcohol applications 40 days ahead, tent and generator applications 30 days ahead, and final insurance certificates and production schedules 14 days ahead.",
      "City park shelters are the simple route for a private party. Shelters can be reserved from the first weekend in May through Labor Day, online reservations open each January 15, and reservations run from 11 a.m. to 8 p.m. The City limits shelter reservations to private, invitation-only events and does not approve activities involving financial gain, including ticketed events, fundraisers or commercial use. Listed capacities include 50 per shelter at Foothills Community Park, 100 at Martin Park, and 250 each at Harlow Platts Park and North Boulder Park. Third-party structures that need stakes or a generator, such as a bounce castle or climbing wall, are not allowed at neighborhood or community parks unless the event has a Special Event Permit.",
      "Tents have their own thresholds. The City's temporary event guide exempts tents with walls up to 400 square feet and tents open on all sides up to 700 square feet, counting multiple open tents placed side by side together. Anything larger needs a permit, and flame certification is required for tents. On private property the City uses a Temporary Event Conditional Use application; on public property an approved Special Event Permit is part of the final approval.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Boulder",
      intro:
        "Common Boulder setups and the City rules that come with them.",
      items: [
        {
          title: "Park Shelter Parties",
          description:
            "A reserved shelter works for private, invitation-only birthdays, reunions and showers within the shelter's listed capacity. [Table and chair](/categories/table-chair-rentals) counts should stay under that limit, and the City says electricity is not guaranteed with a shelter reservation.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Weddings & Receptions",
          description:
            "Boulder weddings mix park ceremonies, private venues and backyard receptions, and each carries different rules. At Chautauqua Park, groups of 51 to 100 on the manicured lawn need a large group permit and wedding or memorial events must wrap up by 5:00 p.m., so many couples plan the reception at a separate site with a full [wedding rental](/categories/wedding-rentals) setup.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Tents With and Without Walls",
          description:
            "The City exempts tents with walls up to 400 square feet and open-sided tents up to 700 square feet from a permit. A sidewalled tent crosses the line far sooner than an open canopy, so tell your provider if you want walls before settling on a size.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Tents on Park Turf",
          description:
            "On park turf the City requires weights for vendor booths and tents unless it approves stakes in writing, and it recommends at least 40 pounds on each corner of a 10-by-10 tent and double that for a 10-by-20. Ask your provider how they ballast a tent on grass.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Community Events & Festivals",
          description:
            "Open-to-the-public events on City property, including food or alcohol service, usually need a Special Event Permit, and the handbook's timeline starts as early as a year out. Staging, sound and lighting orders should wait until the permit path is confirmed.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Kids' Parties & Bounce Houses",
          description:
            "At neighborhood and community parks, the City does not allow third-party structures that need stakes or a generator, such as a bounce castle, unless the event has a Special Event Permit. On private property the park rules do not apply, though tents and generators can still need temporary event approval under the thresholds above. Ask your [inflatable](/categories/inflatable-rentals) provider how they anchor and power a unit.",
          categorySlug: "inflatable-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Boulder",
      intro:
        "City rules and local conditions that most often change a Boulder rental plan.",
      items: [
        "Special Event Permits for public events on City property with 50 or more people, tents, structures, amplified sound, food or alcohol",
        "The City's application timeline, which starts 364 to 120 days ahead for the initial application and 30 days ahead for tents",
        "Tent permit thresholds: tents with walls over 400 square feet and open-sided tents over 700 square feet, including side-by-side tents",
        "Flame certification for tents, and a generator specification sheet for generators",
        "Park shelter rules: private, invitation-only events from the first weekend in May through Labor Day, 11 a.m. to 8 p.m.",
        "Shelter capacities, such as 50 per shelter at Foothills, 100 at Martin Park and 250 at Harlow Platts and North Boulder Park",
        "Weights instead of stakes on park turf unless the City approves stakes in writing",
        "Park hours: Boulder city parks are closed from 11 p.m. to 5 a.m., and special event equipment left overnight needs a security plan",
        "Glass and smoking, which are prohibited in Boulder parks, and alcohol, which needs a permit on public land",
        "Each provider's delivery area, setup windows, pricing and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Boulder's Special Events pages and handbook, Park Shelter Reservations page, Temporary Event Application guide and park special event guidelines. The City's pages give different lead times for large event approvals, so confirm timing with the Office of Special Events, Boulder Parks and Recreation and your rental provider.",
      closing:
        "Choosing between a walled and an open tent? See [what size tent you need](/resources/what-size-tent-do-i-need) and [how tent rental pricing works](/resources/tent-rental-cost). For weather, wind and altitude, see our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning), and for weddings, the [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist).",
    },
    checklist: {
      heading: "Boulder Event Rental Checklist",
      intro:
        "Have these details ready before you request quotes from Boulder providers:",
      items: [
        "Venue: private property, reserved park shelter or public property",
        "Private invitation-only or open to the public",
        "Peak guest count against the shelter's listed capacity",
        "Special Event Permit, if the event is public",
        "Tent size, and whether it will have walls",
        "Flame certification for the tent",
        "Ballast plan for tents on turf",
        "Seating, linens and serving tables",
        "Power, lighting and sound",
        "Restrooms and accessible units",
        "Delivery, setup and pickup windows",
      ],
    },
    faqs: {
      heading: "Boulder Event Rental FAQ",
      items: [
        {
          question:
            "Do I need a permit for a tent in Boulder?",
          answer:
            "The City's temporary event guide exempts tents with walls up to 400 square feet and tents open on all sides up to 700 square feet, with multiple open tents counted together. Larger tents need a permit, and flame certification is required for tents. Ask your provider who files the application.",
        },
        {
          question:
            "Do I need a Special Event Permit for a party in a Boulder park?",
          answer:
            "A private, invitation-only party in a reserved shelter does not need one, according to the City's handbook. A public activity on public property needs one if it has 50 or more participants and spectators, tents or sound amplification, food or alcohol for the public, or affects public rights-of-way.",
        },
        {
          question:
            "When can I reserve a Boulder park shelter?",
          answer:
            "The City says shelters are reservable from the first weekend in May through Labor Day, with online reservations opening each January 15. Reservations run from 11 a.m. to 8 p.m. and are limited to private, invitation-only events.",
        },
        {
          question:
            "Can I put a bounce house in a Boulder park?",
          answer:
            "At neighborhood and community parks, the City says third-party structures that need stakes or a generator, such as a bounce castle or climbing wall, are not allowed unless the event is under a Special Event Permit.",
        },
        {
          question:
            "Can I stake a tent into park turf?",
          answer:
            "The City requires weights for tents on turf unless Boulder Parks and Recreation approves stakes in writing. If stakes are approved, the applicant coordinates utility locates, and stakes longer than 36 inches are prohibited.",
        },
      ],
    },
  },
  {
    city: "Greeley",
    state: "Colorado",
    stateCode: "CO",
    slug: "greeley-co",
    county: "Weld County",
    featured: true,
    nearbyCities: ["fort-collins-co", "loveland-co", "windsor-co", "johnstown-co", "severance-co", "evans-co", "platteville-co", "kersey-co", "eaton-co"],
    metaDescription:
      "Plan Greeley, CO event rentals: tents, tables and chairs, staging and restrooms, plus Island Grove, park, public space and alcohol permit rules.",
    heroSupportingCopy:
      "Find event rental companies serving Greeley and Weld County. Compare local options for tents, tables and chairs, wedding rentals, inflatables, restroom trailers, photo booths, staging, AV and more.",
    heroTagline:
      "Greeley events tend to run through one of a few City offices: Culture, Parks and Recreation for parks and Island Grove Regional Park, Public Works for streets and plazas, and the City Clerk when alcohol is served at a public event.",
    categoriesIntro:
      "Explore the rental categories most used for Greeley weddings, Island Grove events, community gatherings, corporate events and backyard celebrations.",
    localIntro: [
      "Greeley is in Weld County and sits close to Fort Collins, Loveland and Windsor, so providers based in neighboring cities may also serve Greeley addresses. Event Rental Finder helps you compare rental categories and plan the details; service areas, delivery terms and availability are set by each company, so confirm them directly.",
      "The City of Greeley routes event permits by location and activity. Events in City parks are arranged through Culture, Parks and Recreation. Events on streets, plazas or other City rights-of-way go through Public Works, which now takes Public Space Event permit applications through its eTrakit portal; the City's old Revocable Event Permit form is marked no longer valid. If alcohol will be served at a public event, a Special Event Permit must be filed through the City Clerk's Office. The City's checklist says the complete packet must be filed at least 30 days before the event, lists a $100-per-day fee, and requires a notice posted at the event location for 10 consecutive days. The City's application describes qualifying applicants as nonprofits of listed types.",
      "Island Grove Regional Park, a City of Greeley and Weld County facility, hosts many of the area's larger events, and the City's Island Grove Rules Handbook (revised March 11, 2026) sets clear rules for rental equipment. Canopies are allowed in the park areas but must be weighed down, and stakes are not permitted. Bounce houses are allowed indoors and outdoors but must come from a licensed rental company, which must contact the Scheduling Office at least two weeks before the reservation date, and they must be weighed down rather than staked. Piñatas, mechanical bulls and water balloons are not permitted in the park areas, glass containers are not allowed, and electrical hookups must be made by a licensed electrical contractor.",
      "Food, alcohol and fire rules also apply at Island Grove. Food vendors at public events must contact the Scheduling Office at least two weeks ahead and be approved, and alcohol may only be served or sold by the park's licensed liquor concessionaire or through a special event permit. Professional security is required for events serving alcohol, and outside alcohol is prohibited. The handbook says a Fire Department permit and plan review are required for events held at the park, and open flames, fireworks and outdoor liquid petroleum gas need Fire Department permits. For tents elsewhere in Greeley, the City's Fire Prevention Bureau handles permits through eTRAKiT, but its permit page does not list tent size thresholds, so ask the Bureau at 970-350-9510 if your tent needs one.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Greeley",
      intro:
        "Common Greeley setups and the City rules that come with them.",
      items: [
        {
          title: "Island Grove Events",
          description:
            "Island Grove rentals come with their own rules: canopies must be weighed down, stakes are not permitted, and the Fire Department requires a permit and plan review for events at the park. Ask your provider how they anchor [tents](/categories/tent-rentals) without stakes.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses & Party Rentals",
          description:
            "Island Grove allows bounce houses indoors and outdoors if they come from a licensed rental company, which must contact the Scheduling Office at least two weeks ahead. Units must be weighed down; stakes are prohibited.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Weddings & Receptions",
          description:
            "Greeley weddings can happen at private property, at Island Grove or at a rented hall. Decorations at Island Grove facilities exclude nails, tacks, confetti and glitter, so plan [wedding rentals](/categories/wedding-rentals) and decor around the venue's handbook.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Fairs, Festivals & Public Events",
          description:
            "Public events at Island Grove require approved food vendors, a Fire Department permit and, when alcohol is served, the licensed concessionaire or a special event permit. Staging, sound and lighting orders should wait until those pieces are confirmed.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Events with Alcohol",
          description:
            "The City Clerk's Office handles Special Event Permits for alcohol at public events, and the City's checklist asks for the packet at least 30 days ahead. Place [table and chair](/categories/table-chair-rentals) layouts around the licensed area shown on your floor diagram.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Large Gatherings & Restrooms",
          description:
            "For a large Island Grove event, ask early about [restroom trailers](/categories/restroom-trailer-rentals) and accessible units and what the venue already provides. Rental periods end when all occupants have exited and doors are locked, so schedule pickup around the facility's closing time.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Greeley",
      intro:
        "City rules and local conditions that most often change a Greeley rental plan.",
      items: [
        "Which office handles the event: Culture, Parks and Recreation for parks, Public Works for streets and plazas, the City Clerk for alcohol",
        "Special Event Permits for alcohol at public events, filed at least 30 days ahead with the City Clerk",
        "Public Space Event permits through Public Works eTrakit for streets, plazas and other City rights-of-way",
        "Island Grove rules: weighted canopies, no stakes, licensed bounce house companies and two weeks' notice to the Scheduling Office",
        "Fire Department permits and plan review for events at Island Grove Regional Park",
        "Professional security and licensed concessionaire requirements for alcohol at Island Grove",
        "Food vendor approval, requested at least two weeks ahead at Island Grove",
        "Tent permit questions, which should go to the Fire Prevention Bureau at 970-350-9510",
        "Facility hours and vacate times at Island Grove, since the rental period begins when the facility opens for the lessee",
        "Each provider's delivery area, setup windows, pricing and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Greeley's Island Grove Rules Handbook (revised March 11, 2026), Special Event Permit checklist, Liquor Licensing page, Public Space Permitting page and Fire Prevention Bureau permits page. The City's pages did not list tent size thresholds, and the handbook gives two different insurance-certificate deadlines (30 days and two weeks), so confirm current requirements with the City and your rental provider.",
      closing:
        "Planning a tent for Island Grove? See [what size tent you need](/resources/what-size-tent-do-i-need) and [how tent rental pricing works](/resources/tent-rental-cost). For alcohol service, see our [Colorado special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide), and for food vendors, the [Colorado event food vendor guide](/resources/colorado-event-food-vendor-guide).",
    },
    checklist: {
      heading: "Greeley Event Rental Checklist",
      intro:
        "Have these details ready before you request quotes from Greeley providers:",
      items: [
        "Venue: private property, Island Grove, City park or street",
        "Which City office handles the event",
        "Peak guest count",
        "Special Event Permit, if alcohol will be served",
        "Tent size and anchoring plan (no stakes at Island Grove)",
        "Inflatable provider and Scheduling Office notice",
        "Seating, linens and serving tables",
        "Power, lighting and sound",
        "Restrooms and accessible units",
        "Delivery, setup and pickup windows",
      ],
    },
    faqs: {
      heading: "Greeley Event Rental FAQ",
      items: [
        {
          question:
            "Can I use stakes for a tent at Island Grove Regional Park?",
          answer:
            "No. The park's rules handbook says canopies may be used in the park areas but must be weighed down, and stakes are not permitted. Ask your provider how they ballast a tent without stakes.",
        },
        {
          question:
            "Can I rent a bounce house for an Island Grove event?",
          answer:
            "Yes, with conditions. The handbook says bounce houses are allowed indoors and outdoors but must be rented through a licensed company, which must contact the Scheduling Office at least two weeks before the reservation date. Stakes are prohibited.",
        },
        {
          question:
            "Do I need a permit to serve alcohol at a Greeley event?",
          answer:
            "For a public event, the City says a Special Event Permit must be filed through the City Clerk's Office, and its checklist asks for the packet at least 30 days ahead. At Island Grove, alcohol is served only by the licensed concessionaire or through a special event permit.",
        },
        {
          question:
            "Who handles permits for an event on a Greeley street or plaza?",
          answer:
            "The City says Public Works handles Public Space Event permits through eTrakit, and that the old Revocable Event Permit form is no longer valid.",
        },
        {
          question:
            "Do I need a fire permit for a tent in Greeley?",
          answer:
            "The Fire Prevention Bureau handles permits through eTRAKiT, but the City's permit page does not list a tent size threshold. Call the Bureau at 970-350-9510. Events at Island Grove Regional Park require a Fire Department permit and plan review.",
        },
      ],
    },
  },
  {
    city: "Grand Junction",
    state: "Colorado",
    stateCode: "CO",
    slug: "grand-junction-co",
    county: "Mesa County",
    featured: true,
    nearbyCities: ["fruita-co", "palisade-co", "montrose-co", "rifle-co"],
    metaDescription: "Plan event rentals in Grand Junction, CO: shelter reservations in four-hour blocks, permits for tents and bounce houses in parks, 21-day special event permits, and the City's restroom and dumpster counts by crowd size.",
    heroSupportingCopy: "Tents, tables, restroom trailers, generators and bounce houses for Grand Junction shelter parties, Lincoln Park and Las Colonias events, and valley weddings.",
    heroTagline: "Grand Junction parks require a permit before a tent or bounce house goes up, set portable restroom and dumpster counts for larger events, and limit shelter outlets to 15 amps.",
    categoriesIntro: "Rental categories Grand Junction hosts book most for shelter parties, park weddings, Lincoln Park and Las Colonias events, and backyard gatherings in the valley.",
    localIntro: [
      "Grand Junction runs 25 reservable picnic shelters across its parks. Reservations are paid in full when booked and cover a four-hour block, and they can be made online except within one week of the date, when Parks and Recreation takes them by phone. Whitman Park is reserved by phone only.",
      "Park rules decide much of the rental order. No structure or enclosure, including tents, can be erected, staked or attached to park facilities without a permit, and bump-and-jumps and bounce houses need a permit too. Ropes and straps can't be tied to trees, and glass containers are prohibited. Open-sided shade shelters and sports nets are allowed.",
      "Bigger events move to a Special Event Permit, which the City requires for weddings, company picnics, concerts, tournaments and other uses beyond ordinary park activity. Applications are due at least 21 days before the event, or 90 days for events in the street right-of-way. The Lincoln Park Barn, Las Colonias Amphitheater, Lincoln Park Hospitality Suite and Whitman Park each have their own application, and downtown events are processed by the Business Improvement District.",
      "Tents follow Grand Junction Fire Department guidelines based on the International Fire Code: larger tents and canopies need a fire permit with a narrative, a scaled site plan and an interior floor plan, flame-resistance documentation, a 2A10BC extinguisher, 44-inch aisles, and no cooking or open flame within 20 feet while open to the public.",
    ],
    useCases: {
      heading: "Popular Rentals for Grand Junction Events",
      intro: "Common Grand Junction setups, from four-hour shelter parties to permitted events at Lincoln Park and Las Colonias.",
      items: [
        {
          title: "Four-Hour Shelter Parties",
          description: "A shelter reservation covers four hours, so choose [party rentals](/categories/party-rentals) and [tables and chairs](/categories/table-chair-rentals) the crew can set and strike inside that window.",
          categorySlug: "party-rentals",
        },
        {
          title: "Permitted Tents",
          description: "Any tent in a City park needs a permit, and staked tents must be approved by Parks and Recreation staff. Larger tents also need a Fire Department permit, so ask the [tent rental](/categories/tent-rentals) company for its flame-resistance certificate.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses",
          description: "Bump-and-jumps and bounce houses need a park permit. Confirm the [inflatable rental](/categories/inflatable-rentals) company can anchor without tying to trees.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Restrooms for Large Events",
          description: "Special events supply portable restrooms by crowd size, starting at one ADA and one regular unit for 200 people. Lincoln Park and Canyon View counts are negotiated because those parks already have restrooms. Compare [restroom trailer rentals](/categories/restroom-trailer-rentals) for weddings.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Power for Sound and Lighting",
          description: "Shelter and park outlets are limited to 15 amps (20 at Long Family Memorial Park), and the City suggests a backup generator. Plan [AV and lighting](/categories/av-lighting-rentals) loads with that in mind.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Weddings at Park Venues",
          description: "Park weddings run through the Special Event Permit, and the Lincoln Park Barn has its own application. Book [wedding rentals](/categories/wedding-rentals) after the venue date is confirmed.",
          categorySlug: "wedding-rentals",
        },
      ],
    },
    considerations: {
      heading: "What Grand Junction Asks of Event Hosts",
      intro: "Grand Junction details to settle before you book rentals.",
      items: [
        "Shelter reservations paid in full, in four-hour blocks; phone only within a week of the date",
        "A park permit before any tent, enclosure, bounce house or bump-and-jump goes up",
        "Special Event Permit applications 21 days out, or 90 days for events in the street",
        "Separate applications for the Lincoln Park Barn, Las Colonias Amphitheater, Hospitality Suite and Whitman Park",
        "Portable restrooms and dumpsters by attendance, placed where Parks staff direct",
        "Insurance naming the City, at $1,000,000 per occurrence, received 10 days ahead when required",
        "Outlets limited to 15 amps (20 at Long Family Memorial Park)",
        "Park hours end at 10 p.m. March 2 to October 31 and 8 p.m. November 1 to March 1, later at sports parks",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Grand Junction's Park Shelters, Park Rules and Special Event Permits pages, the Parks and Recreation Special Event Application, the Special Event Permit (Non-Parks) Information and Guidelines, and the Fire Prevention fee schedule. Confirm current rules with the City before you book.",
      closing: "Planning a larger event? The [park pavilion reservation guide](/resources/colorado-park-pavilion-reservation-guide) covers shelter booking, and the [event generator and power guide](/resources/colorado-event-generator-power-guide) covers sizing power when outlets fall short.",
    },
    checklist: {
      heading: "Grand Junction Event Rental Checklist",
      intro: "Have these ready before you contact Grand Junction rental companies:",
      items: [
        "Which park and shelter, or a private venue or backyard",
        "Guest count, and whether it reaches 200",
        "Tent size, stakes and park and fire permits",
        "Bounce house permit and anchoring plan",
        "Power needs against the 15-amp outlet limit",
        "Restroom and dumpster counts and placement",
        "Insurance certificate timing",
        "Setup and strike inside the reservation window",
      ],
    },
    faqs: {
      heading: "Grand Junction Event Rental FAQ",
      items: [
        {
          question: "Can I put up a tent in a Grand Junction park?",
          answer: "Only with a permit. Park rules bar tents and other structures without one, and tents that need stakes must be approved by Parks and Recreation staff. Larger tents and canopies also need a Grand Junction Fire Department permit.",
        },
        {
          question: "Do I need a permit for a bounce house in a Grand Junction park?",
          answer: "Yes. Park rules require a permit for bump-and-jumps and bounce houses, and ropes or straps can't be tied to trees.",
        },
        {
          question: "How far ahead do I apply for a Grand Junction special event permit?",
          answer: "At least 21 days before the event, or 90 days for events in the street right-of-way. Applications filed late may be denied.",
        },
        {
          question: "How many portable restrooms does a Grand Junction park event need?",
          answer: "The City's table starts at one ADA and one regular restroom plus a 2-yard dumpster for 200 people, rising to two ADA and four regular units and a 4-yard dumpster at 500. Lincoln Park and Canyon View requirements are negotiated.",
        },
        {
          question: "Can I plug sound equipment into a Grand Junction shelter?",
          answer: "Outlets in shelters and parks are limited to 15 amps, or 20 at Long Family Memorial Park. Overloaded circuits may not be reset, so the City suggests a backup generator.",
        },
      ],
    },
  },
  {
    city: "Aurora",
    state: "Colorado",
    stateCode: "CO",
    slug: "aurora-co",
    county: "Arapahoe County",
    nearbyCities: ["denver-co", "centennial-co", "parker-co", "glendale-co"],
    heroSupportingCopy:
      "Find event rental companies serving Aurora and the eastern Denver metro. Compare local options for tents, tables and chairs, wedding rentals, inflatables, restroom trailers, photo booths, staging, AV and more.",
    heroTagline:
      "From backyard celebrations and school events to weddings, corporate gatherings and large outdoor events, Aurora has a wide range of rental needs across the city.",
    categoriesIntro:
      "Explore rental categories commonly used for Aurora weddings, parties, corporate events, school functions and outdoor gatherings.",
    localIntro: [
      "Aurora is one of Colorado's largest cities by land area, stretching across the eastern Denver metro from established residential neighborhoods to newer development near the airport and the open plains to the east. That size means event rental providers cover a wide service area, so it's worth confirming exactly where a company delivers and if your part of Aurora falls within their standard coverage or comes with an added travel charge.",
      "Aurora events happen in a lot of different kinds of spaces — private backyards, neighborhood parks, community centers, schools, churches, office parks and dedicated event venues. Each setting raises its own practical questions: how much space is available for setup, whether the surface is grass, concrete or pavement, and whether there's a clear path from the street or driveway to the event area for delivery.",
      "Like the rest of the Front Range, Aurora can see a wide range of weather within a single event season, from warm, dry afternoons to sudden wind or an afternoon storm. Outdoor events often benefit from a tent with sidewalls, and depending on the season, heaters or fans can help keep guests comfortable.",
      "Larger Aurora events — weddings, graduations, community gatherings and festivals — tend to need more than just a tent. Tables and chairs, restroom trailers, staging, lighting and AV equipment all become more important as guest count grows, and it's usually worth planning these needs together rather than adding them one at a time.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Aurora",
      intro:
        "A look at how Aurora residents and organizations typically use event rentals.",
      items: [
        {
          title: "Weddings & Receptions",
          description:
            "Aurora weddings often bring together a ceremony and reception in the same tented space, which means planning seating, a dance floor, lighting and restroom access together. Many ceremonies take place at parks, private properties or venues without built-in event infrastructure, so tenting and layout are usually part of the plan from the start.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Backyard Parties & Private Events",
          description:
            "Backyard and private-property events across Aurora typically need [tables and chairs](/categories/table-chair-rentals) and a tent, especially given how quickly Colorado weather can change. Depending on guest count and the time of year, sidewalls, heaters or fans can help keep the space comfortable.",
          categorySlug: "tent-rentals",
        },
        {
          title: "School & Graduation Events",
          description:
            "School functions and graduation ceremonies in Aurora often call for seating, a tent for shade or weather protection, a stage or podium area, and AV support so speakers and programs can be heard clearly. Restroom trailers are also common for larger outdoor school events.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Corporate & Community Events",
          description:
            "Corporate gatherings and community events in Aurora tend to involve more logistics — staging, AV equipment, tables and chairs, and a tent large enough to manage guest flow. Planning for crowd movement and clear sightlines matters more as attendance grows.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Festivals & Outdoor Gatherings",
          description:
            "Larger outdoor gatherings and festival-style events in Aurora usually need bigger tenting, lighting, a stage, restroom trailers, and enough power on-site to support vendors, sound and lighting equipment.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Birthday & Family Celebrations",
          description:
            "Birthday parties and family celebrations across Aurora often combine [inflatables](/categories/inflatable-rentals), party rentals, a photo booth, extra seating and some shade for warmer months — a flexible mix that scales up or down with guest count.",
          categorySlug: "photo-booth-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Consider When Renting Event Equipment in Aurora",
      intro:
        "A few practical details make it easier to get an accurate quote and a smooth setup day.",
      items: [
        "Delivery area and travel charges, since Aurora covers a large area and not every provider treats the whole city the same way",
        "Venue access and load-in space, including driveways, gates, stairs or narrow side yards",
        "Whether the setup surface is grass, pavement or another surface, since anchoring methods differ",
        "Tent anchoring requirements for the specific surface and site",
        "Colorado's changeable weather, including sudden wind or afternoon storms",
        "Wind exposure at open or elevated sites",
        "Heating or cooling needs depending on the season and time of day",
        "Power availability on-site for lighting, sound or catering equipment",
        "Setup and teardown windows, especially for venues with limited access times",
        "Guest parking and overall event layout",
        "Restroom availability for outdoor events or private-property locations",
      ],
      disclaimer:
        "Depending on the venue, event type and equipment being installed, permits or venue approvals may be required. Confirm requirements with the venue, rental provider and appropriate local authorities.",
      closing:
        "Still working out sizing or budget? See our guides on [how much a tent rental costs](/resources/tent-rental-cost) and [what size tent you need](/resources/what-size-tent-do-i-need).",
    },
    checklist: {
      heading: "Aurora Event Rental Checklist",
      intro:
        "Before contacting providers, having these details ready can help you get a faster, more accurate quote:",
      items: [
        "Event date",
        "Aurora event address or venue",
        "Estimated guest count",
        "Indoor vs. outdoor setup",
        "Surface type",
        "Rental categories needed",
        "Delivery and setup window",
        "Tent or weather protection needs",
        "Power needs",
        "Restroom availability",
        "Stage or AV requirements",
      ],
    },
    faqs: {
      heading: "Aurora Event Rental FAQ",
      items: [
        {
          question: "Do event rental companies deliver throughout Aurora?",
          answer:
            "Delivery areas vary by provider, and Aurora is large enough that not every company covers the entire city in the same way. Confirm service coverage and any travel fees for your specific address when requesting a quote.",
        },
        {
          question: "What rentals are useful for outdoor events in Aurora?",
          answer:
            "Tents, tables and chairs, sidewalls, flooring, heaters or fans, lighting and restroom trailers are all common for outdoor events, depending on the season, guest count and venue.",
        },
        {
          question: "Can I rent equipment for a backyard event in Aurora?",
          answer:
            "Yes, many event rental companies serve private-property events. It's worth confirming site access, setup surface, available space and delivery details ahead of time.",
        },
        {
          question:
            "What should I tell a rental company when requesting a quote?",
          answer:
            "Your event date, address, estimated guest count, the rental categories you need, your general layout, surface type and preferred setup timing all help a provider give you an accurate quote.",
        },
        {
          question: "Do I need a tent for an Aurora event?",
          answer:
            "Not always. Tents are most useful for shade, weather protection and outdoor events, but the need for one depends on your venue, the season and how much of the event happens outdoors.",
        },
      ],
    },
  },
  {
    city: "Lakewood",
    state: "Colorado",
    stateCode: "CO",
    slug: "lakewood-co",
    county: "Jefferson County",
    nearbyCities: ["denver-co", "arvada-co", "littleton-co", "wheat-ridge-co", "golden-co", "edgewater-co"],
    heroSupportingCopy:
      "Find event rental companies serving Lakewood and the western Denver metro. Compare local options for tents, tables and chairs, wedding rentals, inflatables, restroom trailers, photo booths, staging, AV and more.",
    heroTagline:
      "Between suburban neighborhoods, community parks and foothill-adjacent properties, Lakewood hosts everything from weddings and graduations to backyard parties, school functions and larger outdoor gatherings — each with its own rental needs.",
    categoriesIntro:
      "Explore rental categories commonly used for Lakewood weddings, backyard events, school functions, corporate gatherings and outdoor celebrations.",
    localIntro: [
      "Lakewood sits directly west of Denver, in the stretch of the metro that runs toward the foothills. That position makes it a practical service area for both Denver-based providers extending west and companies that focus specifically on west-metro events, so it's worth confirming which category a given provider falls into and how that affects delivery and travel charges.",
      "Events across Lakewood take place in a mix of settings — private homes, neighborhood parks, churches, schools, business properties, community spaces and outdoor venues. Each of these comes with its own practical questions about available space, surface type, and how equipment gets from the street or driveway to the actual event area.",
      "Being closer to the foothills doesn't just mean nice views — it can also mean more variable weather and wind within a single day. Outdoor events in Lakewood often benefit from planning around shade, wind exposure and changing temperatures, along with a setup surface that may be grass, pavement or a mix of both.",
      "Larger or more involved Lakewood events tend to need more than a single rental. Tents, tables and chairs, lighting, staging, AV, restroom trailers, flooring or additional power support often come into play together, and confirming delivery distance, setup access and teardown timing with a provider ahead of time helps avoid surprises on event day.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Lakewood",
      intro:
        "A few of the most common ways Lakewood hosts put event rentals to use.",
      items: [
        {
          title: "Weddings & Receptions",
          description:
            "Lakewood weddings often mix an outdoor ceremony with a tented reception, so tents, tables and chairs, lighting and a dance floor tend to come up together. Restroom access is also worth planning for early, especially at parks or private properties without built-in facilities.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Backyard Parties & Private Events",
          description:
            "Private backyard events across Lakewood typically call for a tent and extra seating, along with [inflatables](/categories/inflatable-rentals) or a photo booth for family-friendly gatherings. Because weather near the foothills can shift quickly, weather protection is worth planning for even on a clear forecast.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Outdoor & Park Events",
          description:
            "Park and other outdoor events in Lakewood often need shade, tenting and extra seating, along with restroom trailers and reliable power for sound or catering equipment. Setup logistics matter more at public spaces, so confirming access and load-in with the venue ahead of time helps.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "School & Graduation Events",
          description:
            "Lakewood schools hosting a graduation or year-end program typically need a podium or small stage, AV support so speakers can be heard, and enough [tables and chairs](/categories/table-chair-rentals) for guests, with a tent added when the event moves outdoors. Inflatables are also common at school-focused events with younger attendees.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Corporate & Community Events",
          description:
            "Larger Lakewood gatherings for local businesses or community groups usually mean more moving parts — staging, AV equipment, seating and a tent sized for the crowd. It's worth mapping out where guests will enter, gather and move through the space before the rental order is finalized.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Family Celebrations",
          description:
            "Family celebrations across Lakewood often bring together party rentals, extra seating, inflatables, a photo booth and some shade for warmer months, and the mix is easy to adjust once guest count is closer to final.",
          categorySlug: "photo-booth-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Consider When Renting Event Equipment in Lakewood",
      intro:
        "A handful of practical details go a long way toward a smooth quote and an easy setup day.",
      items: [
        "Delivery coverage and travel charges, since not every provider treats all of Lakewood and the west metro the same way",
        "Venue or property access, including gates, driveways, stairs or narrow side yards",
        "Load-in and unloading space for delivery vehicles and crew",
        "Whether the setup surface is grass, pavement or a mix of both, since anchoring methods differ",
        "Tent anchoring and site conditions for the specific surface",
        "Colorado's changeable weather, especially closer to the foothills",
        "How exposed the site is to wind, especially on open lots or hillside properties",
        "Whether a heater or fans would make guests more comfortable given the time of year",
        "Electrical access and power requirements for lighting, sound or catering equipment",
        "How much lead time the provider needs for setup and again for teardown",
        "Whether restrooms need to be rented for a private property or park with no facilities nearby",
        "Guest parking and overall event layout",
        "Provider service coverage across west-metro neighborhoods",
      ],
      disclaimer:
        "Depending on the venue, event type and equipment being installed, permits or venue approvals may be required. Confirm requirements with the venue, rental provider and appropriate local authorities.",
      closing:
        "If you're still deciding on tent size or budget, our guides on [tent rental cost](/resources/tent-rental-cost) and [what size tent you need](/resources/what-size-tent-do-i-need) can help.",
    },
    checklist: {
      heading: "Lakewood Event Rental Checklist",
      intro:
        "Before contacting rental companies, have the basic event details ready so providers can give you more accurate options.",
      items: [
        "Event date",
        "Lakewood event address or venue",
        "Estimated guest count",
        "Indoor or outdoor setup",
        "Surface type",
        "Rental categories needed",
        "Delivery and setup window",
        "Tent or weather needs",
        "Power availability",
        "Restroom availability",
        "Stage or AV requirements",
        "Seating and layout needs",
      ],
    },
    faqs: {
      heading: "Lakewood Event Rental FAQ",
      items: [
        {
          question: "Do event rental companies deliver throughout Lakewood?",
          answer:
            "Delivery areas vary by provider, so it's worth confirming service coverage and any travel or delivery fees for your specific address before booking.",
        },
        {
          question: "What rentals are useful for outdoor events in Lakewood?",
          answer:
            "Tents, tables and chairs, sidewalls, flooring, lighting, heaters or fans and restroom trailers are all common choices, depending on the event, season and venue.",
        },
        {
          question: "Can I rent equipment for a backyard event in Lakewood?",
          answer:
            "Yes — private-property events are common. Before booking, check with the provider about how they handle site access, the setup surface, available space and getting equipment delivered to your address.",
        },
        {
          question:
            "What should I tell a rental company when requesting a quote?",
          answer:
            "Your event date, address, guest count, event type, rental needs, surface type, general layout and preferred setup timing all help a provider quote accurately.",
        },
        {
          question: "Do I need weather protection for a Lakewood event?",
          answer:
            "Not always, but outdoor events may benefit from tents, sidewalls, shade, heaters or fans depending on the venue, season and forecast.",
        },
      ],
    },
  },
  {
    city: "Arvada",
    state: "Colorado",
    stateCode: "CO",
    slug: "arvada-co",
    county: "Jefferson County",
    nearbyCities: ["denver-co", "lakewood-co", "boulder-co", "westminster-co", "wheat-ridge-co", "golden-co"],
    heroSupportingCopy:
      "Find event rental companies serving Arvada and the northwest Denver metro. Compare local options for tents, tables and chairs, wedding rentals, inflatables, restroom trailers, photo booths, staging, AV and more.",
    heroTagline:
      "Arvada's residential neighborhoods, parks and community spaces host everything from weddings and graduations to corporate events and family celebrations, each calling for a different rental setup.",
    categoriesIntro:
      "Explore rental categories commonly used for Arvada weddings, backyard parties, school events, family celebrations, community gatherings and corporate functions.",
    localIntro: [
      "Arvada sits northwest of Denver, in the corridor that connects the metro core to Boulder-area communities. That position means customers here often have a choice between providers based in Denver, companies serving the northwest suburbs specifically, and those covering the Boulder corridor — worth keeping in mind when comparing delivery areas and travel fees.",
      "Much of Arvada is made up of established residential neighborhoods, and a lot of local events reflect that: backyard gatherings, school programs, church functions and community center bookings alongside more formal venues and business properties. The setting shapes what a rental company actually needs to plan for — a driveway delivery is a different job than an open park lawn.",
      "Because so many Arvada events happen on private property or in neighborhood settings, guest flow and parking tend to matter as much as the rental order itself. A tent or dance floor placed without accounting for where cars will park or how guests will move through a yard can create problems that have nothing to do with the equipment.",
      "Outdoor events in Arvada should plan for Colorado's typical seasonal swings — shade and sidewalls for sun or wind, a weather backup plan, and flooring where the ground is uneven. Larger gatherings tend to layer several rental categories together — seating, staging, AV and restrooms — so it helps to think through the full event rather than booking one item at a time.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Arvada",
      intro:
        "How Arvada residents and organizations typically put event rentals to work.",
      items: [
        {
          title: "Weddings & Receptions",
          description:
            "Arvada weddings frequently combine a tented ceremony or reception with seating, lighting and a dance floor. Restroom support is worth planning early for venues or private properties that don't have facilities built in.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Backyard Parties & Private Events",
          description:
            "Private events on Arvada properties typically need a tent along with [tables and chairs](/categories/table-chair-rentals), and often [inflatables](/categories/inflatable-rentals) or a photo booth for family-friendly gatherings. Shade and weather protection are worth planning for even when the forecast looks clear.",
          categorySlug: "tent-rentals",
        },
        {
          title: "School & Graduation Events",
          description:
            "Graduation ceremonies and other school programs around Arvada often need a stage or presentation area, seating for a crowd, and AV so remarks and music carry across an outdoor space. Inflatables show up frequently at events with younger students.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Community Gatherings",
          description:
            "Neighborhood and community events in Arvada tend to draw a wide range of ages and often run for several hours, which puts more weight on tenting, tables and chairs, staging for any programming, lighting as the day goes on, and restroom support for the crowd.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Corporate & Business Events",
          description:
            "Arvada businesses hosting a presentation, open house or employee event typically need reliable AV and staging first, with seating and a tent added depending on the venue and expected turnout.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Family Celebrations",
          description:
            "Birthdays, reunions and other family celebrations across Arvada commonly mix tables and chairs, inflatables, a photo booth and party rentals, with weather protection added for events held outside.",
          categorySlug: "photo-booth-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Consider When Renting Event Equipment in Arvada",
      intro:
        "A short list of practical questions to work through before comparing quotes.",
      items: [
        "Which providers actually deliver to your part of Arvada, since coverage areas vary",
        "Travel or delivery fees, which can depend on distance from the provider's base",
        "Residential or venue access — driveways, gates, HOA-managed spaces or shared parking areas",
        "Space for unloading and staging equipment before it's set up",
        "Whether the ground is grass, pavement or a mix, since anchoring methods differ",
        "Tent anchoring and other site conditions specific to where it's being installed",
        "Colorado's tendency toward sudden weather changes",
        "Wind, particularly on more open or exposed lots",
        "Heating or cooling equipment, depending on the time of year and time of day",
        "Electrical access for lighting, sound or catering equipment",
        "Setup and teardown windows, especially where access is limited to certain hours",
        "Restroom availability, particularly for private-property or outdoor events",
        "Guest parking and how the overall event space is laid out",
        "Coordination between multiple rental vendors if equipment is coming from more than one company",
      ],
      disclaimer:
        "Depending on the venue, event type and equipment being installed, permits or venue approvals may be required. Confirm requirements with the venue, rental provider and appropriate local authorities.",
      closing:
        "For more on pricing and sizing, our [tent rental cost](/resources/tent-rental-cost) and [tent size](/resources/what-size-tent-do-i-need) guides cover the basics.",
    },
    checklist: {
      heading: "Arvada Event Rental Checklist",
      intro:
        "Having the main event details ready makes it easier for rental companies to recommend the right equipment and setup.",
      items: [
        "Event date",
        "Arvada event address or venue",
        "Estimated guest count",
        "Indoor or outdoor setup",
        "Surface type",
        "Rental categories needed",
        "Delivery and setup timing",
        "Tent or weather protection needs",
        "Power availability",
        "Restroom availability",
        "Stage or AV requirements",
        "Seating and layout needs",
        "Parking or access considerations",
      ],
    },
    faqs: {
      heading: "Arvada Event Rental FAQ",
      items: [
        {
          question: "Do event rental companies deliver throughout Arvada?",
          answer:
            "Coverage varies by provider, so it's worth checking if your address falls within their standard delivery area and asking about any travel or delivery fees.",
        },
        {
          question: "What rentals are useful for an outdoor event in Arvada?",
          answer:
            "Tents, tables and chairs, lighting, sidewalls, flooring, heaters or fans and restroom trailers all come up regularly, depending on the venue, season and size of the event.",
        },
        {
          question: "Can I rent equipment for a backyard event in Arvada?",
          answer:
            "Yes, backyard and other private-property events are common. It's still worth walking a provider through your access points, available space and setup surface so delivery goes smoothly.",
        },
        {
          question:
            "What information should I have before requesting a quote?",
          answer:
            "Your event date, address, estimated guest count, the type of event, what you need rented, your general layout, the setup surface and your preferred timing all help a provider quote accurately.",
        },
        {
          question: "Can one rental company provide multiple event items?",
          answer:
            "It depends on the company. Some offer a range of categories under one roof, while others specialize in just one or two, so it's worth asking directly what a provider can supply together versus what you'd need to source from a separate company.",
        },
      ],
    },
  },
  {
    city: "Castle Rock",
    state: "Colorado",
    stateCode: "CO",
    slug: "castle-rock-co",
    county: "Douglas County",
    nearbyCities: ["denver-co", "colorado-springs-co", "monument-co", "parker-co", "lone-tree-co", "castle-pines-co"],
    heroSupportingCopy:
      "Find event rental companies serving Castle Rock and the south Denver metro. Compare local options for tents, tables and chairs, wedding rentals, inflatables, restroom trailers, photo booths, staging, AV and more.",
    heroTagline:
      "Weddings, private-property celebrations, graduations and community events all show up regularly in Castle Rock, and the town's mix of suburban neighborhoods and larger open-space properties calls for flexible rental setups.",
    categoriesIntro:
      "Explore rental categories commonly used for Castle Rock weddings, private-property events, graduations, outdoor celebrations, corporate functions and family gatherings.",
    localIntro: [
      "Castle Rock sits roughly halfway between Denver and Colorado Springs, which puts it in reach of providers based in either metro as well as companies that focus specifically on the corridor between them. That middle position is worth keeping in mind when comparing quotes, since travel distance and service-area coverage can vary more here than in a city closer to the center of one metro.",
      "Local events take place across a mix of settings — private homes on larger lots, schools, churches, community spaces, business properties and open outdoor areas. Larger residential properties in particular can mean more setup space to work with, but also a longer path from the street to the event area, which is worth flagging to a provider ahead of time.",
      "Because Castle Rock sits a bit farther from the density of Denver's or Colorado Springs' urban event-service clusters, events here sometimes lean on more self-contained rental setups — a tent with sidewalls, its own lighting and power, and restroom trailers — rather than assuming nearby infrastructure will cover the gaps. Open or exposed sites also make wind and weather planning more of a factor than on a tightly built urban lot.",
      "Weddings and other larger private events in Castle Rock often bring several rental categories together at once — a tent, seating, a dance floor, lighting, AV and restroom trailers — so it helps to settle on delivery access, setup timing and a weather backup plan well before the event date.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Castle Rock",
      intro:
        "Some of the most common reasons Castle Rock residents and organizations book event rentals.",
      items: [
        {
          title: "Weddings & Receptions",
          description:
            "Castle Rock weddings often center on a tent with seating, lighting and a dance floor, plus restroom trailers for venues or properties without built-in facilities. Because many ceremonies happen outdoors, it's worth having a weather backup plan in place alongside the rental order.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Private-Property Events",
          description:
            "Larger private-property events in Castle Rock typically need a tent, [tables and chairs](/categories/table-chair-rentals), flooring for uneven ground, and lighting, with restroom trailers added depending on how far the property is from existing facilities. Delivery and setup logistics matter more here since properties tend to be bigger and more spread out.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Outdoor Celebrations",
          description:
            "Open-air celebrations around Castle Rock benefit from a tent with sidewalls, heaters or fans depending on the season, dependable lighting once the sun goes down, and enough power on-site for music or catering equipment. Restroom trailers are a common addition for events without easy access to indoor facilities.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Graduation & School Events",
          description:
            "Graduation ceremonies and school events in the Castle Rock area often call for a stage area, seating, AV so the program can be heard, and a tent for shade — with [inflatables](/categories/inflatable-rentals) showing up at events geared toward younger students.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Corporate & Community Events",
          description:
            "Businesses and community groups hosting an event in Castle Rock tend to prioritize staging and AV first, then build out seating and a tent sized to the crowd. Guest flow is worth mapping out in advance, especially at larger open-space venues.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Family Celebrations",
          description:
            "Birthdays and other family celebrations across Castle Rock commonly combine tables and chairs, party rentals, inflatables and a photo booth. On larger properties, it's worth adding shade or a small tent even for a gathering that's mostly informal.",
          categorySlug: "photo-booth-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Consider When Renting Event Equipment in Castle Rock",
      intro:
        "A handful of practical questions worth settling before you start comparing providers.",
      items: [
        "Whether a provider's service area actually reaches Castle Rock, since coverage differs by company",
        "Travel or delivery charges tied to distance from the provider's base",
        "Property or venue access, including long driveways, gates or shared entrances",
        "Load-in space for delivery vehicles and crew, especially on larger lots",
        "Whether the setup surface is grass, pavement, gravel or a mix, since anchoring differs by surface",
        "Tent anchoring and other site conditions specific to the property",
        "Wind exposure, particularly on open or elevated lots",
        "Colorado's tendency to shift weather quickly within a single day",
        "Heating or cooling equipment depending on the season",
        "Whether there's enough power on-site for lighting, sound and any catering equipment",
        "Restroom availability, especially for properties without facilities nearby",
        "Setup and teardown timing, worked out around the rest of the event schedule",
        "Parking and guest flow across a larger or open property",
        "Coordination between multiple rental vendors if equipment comes from more than one company",
        "A backup plan for outdoor events in case of wind or weather changes",
      ],
      disclaimer:
        "Depending on the venue, event type and equipment being installed, permits or venue approvals may be required. Confirm requirements with the venue, rental provider and appropriate local authorities.",
      closing:
        "Our guides on [tent rental cost](/resources/tent-rental-cost) and [choosing a tent size](/resources/what-size-tent-do-i-need) go into more detail on both of these.",
    },
    checklist: {
      heading: "Castle Rock Event Rental Checklist",
      intro:
        "Having the key event details ready helps rental companies recommend the right equipment and delivery plan for your setup.",
      items: [
        "Event date",
        "Castle Rock event address or venue",
        "Estimated guest count",
        "Indoor or outdoor setup",
        "Surface type",
        "Rental categories needed",
        "Delivery and setup window",
        "Tent or weather-protection needs",
        "Power availability",
        "Restroom availability",
        "Stage or AV requirements",
        "Seating and layout needs",
        "Parking or access considerations",
        "Backup plan for weather-sensitive events",
      ],
    },
    faqs: {
      heading: "Castle Rock Event Rental FAQ",
      items: [
        {
          question:
            "Do event rental companies deliver throughout Castle Rock?",
          answer:
            "Service areas vary from one provider to the next, so it's worth confirming travel distance and any delivery charges, and checking that your address falls within their normal setup coverage.",
        },
        {
          question:
            "What rentals are useful for an outdoor event in Castle Rock?",
          answer:
            "Tents, sidewalls, tables and chairs, flooring, lighting, heaters or fans, power and restroom trailers are all common choices — which ones you need usually comes down to the venue, the time of year and how many guests are attending.",
        },
        {
          question:
            "Can I rent equipment for a private-property event in Castle Rock?",
          answer:
            "Yes, private-property events are common. It's worth confirming access, available setup space, surface type, power and delivery logistics with the provider ahead of time.",
        },
        {
          question:
            "What information should I have before requesting a quote?",
          answer:
            "Your event date, address, guest count, event type, the rentals you need, your general layout, surface type, setup timing and any weather-planning needs all help a provider quote accurately.",
        },
        {
          question: "Why does delivery distance matter for Castle Rock events?",
          answer:
            "Providers may be based in Denver, Colorado Springs, or somewhere in between, so how far your event is from their location can affect travel charges, scheduling and overall setup availability.",
        },
      ],
    },
  },
  {
    city: "Loveland",
    state: "Colorado",
    stateCode: "CO",
    slug: "loveland-co",
    county: "Larimer County",
    nearbyCities: ["fort-collins-co", "greeley-co", "windsor-co", "berthoud-co", "longmont-co", "estes-park-co", "johnstown-co"],
    heroSupportingCopy:
      "Find event rental companies serving Loveland and Northern Colorado. Compare local options for tents, tables and chairs, wedding rentals, inflatables, restroom trailers, photo booths, staging, AV and more.",
    heroTagline:
      "School functions, weddings, business gatherings and outdoor celebrations are all part of the regular mix in Loveland, and its spot among several close-together Northern Colorado communities keeps the range of rental needs pretty broad.",
    categoriesIntro:
      "Explore rental categories commonly used for Loveland weddings, family celebrations, school events, community gatherings, business functions and outdoor events.",
    localIntro: [
      "Loveland is one of several active markets clustered together in Northern Colorado, with Fort Collins and Greeley both close enough that providers based in any of the three sometimes cover all of them. That overlap can work in a customer's favor, but it also means service areas and travel fees aren't always the same from one company to the next, so it's worth asking directly rather than assuming.",
      "Events around Loveland show up in a wide range of places — private homes, schools, churches, community centers, business properties and outdoor spaces all host their share of weddings, graduations, community gatherings and company events. What a rental company needs to plan for changes quite a bit depending on which of these it is, from a simple driveway drop-off to a full outdoor setup on an open lot.",
      "Northern Colorado weather doesn't always cooperate on a set schedule, and an outdoor event in Loveland can go from calm to windy or from warm to chilly within the same afternoon. Shade, sidewalls, a temperature plan and a surface that can handle the site's actual conditions all tend to matter more once an event moves outside.",
      "The bigger a Loveland event gets, the more it tends to lean on multiple rental categories at once rather than a single order — seating and a tent for the ceremony space, AV for speeches or music, and restroom trailers if the venue can't cover the guest count on its own. Sorting out delivery timing, setup access, power and a teardown window ahead of time keeps those pieces from colliding on the actual day.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Loveland",
      intro:
        "A quick look at what Loveland events tend to rent, based on the kind of gathering.",
      items: [
        {
          title: "Weddings & Receptions",
          description:
            "Loveland weddings typically bring together a tent, seating, lighting and a [dance floor](/categories/dance-floor-rentals), with restroom trailers added for venues that don't already have facilities on-site. Given how quickly Northern Colorado weather can shift, it's smart to have a backup plan worked out before the day arrives.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Family Celebrations & Private Events",
          description:
            "Family celebrations and other private events around Loveland usually call for [tables and chairs](/categories/table-chair-rentals) and a tent, with [inflatables](/categories/inflatable-rentals) or a photo booth added for kid-friendly gatherings. Shade is worth planning for even on days that start out mild.",
          categorySlug: "tent-rentals",
        },
        {
          title: "School & Graduation Events",
          description:
            "Graduations and other school events in the Loveland area tend to need a stage for the program, enough seating for families, and AV so remarks carry across the space, plus a tent if the event is outdoors. Guest flow is worth thinking through in advance, since these events often bring a large number of people through one entrance at once.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Community Gatherings",
          description:
            "Festivals, fundraisers and neighborhood gatherings in Loveland usually serve a crowd that's on-site for most of the day, so a larger tent footprint, enough tables and chairs to rotate people through, and restroom trailers sized for the turnout all matter more than they would at a shorter, smaller event. Staging and lighting come into play once there's any kind of program or entertainment involved.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Corporate & Business Events",
          description:
            "Loveland businesses hosting a meeting, open house or team event usually start with AV and staging, then add seating and a tent depending on where the event is held and how many people are expected.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Outdoor Events",
          description:
            "Outdoor events in Loveland lean on a tent with sidewalls, flooring for uneven ground, heaters or fans depending on the season, dependable lighting, enough power for music or catering equipment, and restroom support when the site doesn't have facilities close by.",
        },
      ],
    },
    considerations: {
      heading: "What to Consider When Renting Event Equipment in Loveland",
      intro:
        "Working through these questions early tends to make the quoting process smoother.",
      items: [
        "Whether a provider's service area covers Loveland specifically, or just the wider Northern Colorado region",
        "Delivery distance and any travel fees tied to where the provider is based",
        "Property or venue access — long driveways, gates or shared entrances",
        "Enough clear space near the delivery point for a truck and crew to work",
        "The ground itself: grass, pavement, gravel or some combination, and how that affects how a tent gets anchored",
        "How much the site is exposed to wind, especially on open or elevated ground",
        "Colorado's habit of shifting weather within the same day",
        "Whether heaters or fans would help given the season and time of day",
        "Whether there's electrical capacity on-site for sound, lighting or catering needs",
        "Restroom availability, especially away from existing facilities",
        "How the drop-off and pickup times line up with everything else happening that day",
        "Parking and how guests will move through the event space",
        "Coordination if equipment is coming from more than one rental company",
        "A backup plan in case wind or weather changes plans for an outdoor event",
      ],
      disclaimer:
        "Depending on the venue, event type and equipment being installed, permits or venue approvals may be required. Confirm requirements with the venue, rental provider and appropriate local authorities.",
      closing:
        "If you'd like more detail on pricing or sizing before you start requesting quotes, see [tent rental cost](/resources/tent-rental-cost) and [what size tent you need](/resources/what-size-tent-do-i-need).",
    },
    checklist: {
      heading: "Loveland Event Rental Checklist",
      intro:
        "Having the main event details ready helps rental companies recommend the right equipment, delivery plan, and setup.",
      items: [
        "Event date",
        "Loveland event address or venue",
        "Estimated guest count",
        "Indoor or outdoor setup",
        "Surface type",
        "Rental categories needed",
        "Delivery and setup window",
        "Tent or weather-protection needs",
        "Power availability",
        "Restroom availability",
        "Stage or AV requirements",
        "Seating and layout needs",
        "Parking or access considerations",
        "Backup plan for weather-sensitive events",
      ],
    },
    faqs: {
      heading: "Loveland Event Rental FAQ",
      items: [
        {
          question: "Do event rental companies deliver throughout Loveland?",
          answer:
            "Service coverage differs by provider, so it's worth confirming travel distance and delivery fees, and checking that your address is within their normal setup area before booking.",
        },
        {
          question: "What rentals are useful for an outdoor event in Loveland?",
          answer:
            "Tents, sidewalls, tables and chairs, flooring, lighting, heaters or fans, power and restroom trailers are all commonly requested — which ones make sense depends mostly on the venue and time of year.",
        },
        {
          question:
            "Can I rent equipment for a private-property event in Loveland?",
          answer:
            "Yes, private-property events are common in the area. Providers will typically want to know about access, setup surface, available space, power and delivery details before finalizing a quote.",
        },
        {
          question:
            "What information should I have before requesting a quote?",
          answer:
            "Your event date, address, guest count, event type, the rentals you're considering, general layout, surface type and preferred setup timing all help a provider put together an accurate quote.",
        },
        {
          question:
            "Can rental companies serving Fort Collins or Greeley also serve Loveland?",
          answer:
            "Often, yes — some providers cover multiple Northern Colorado markets. Service areas and delivery fees still vary by company, so it's worth confirming coverage for your specific address directly.",
        },
      ],
    },
  },
  {
    city: "Monument",
    state: "Colorado",
    stateCode: "CO",
    slug: "monument-co",
    county: "El Paso County",
    nearbyCities: [
      "colorado-springs-co",
      "castle-rock-co",
      "manitou-springs-co",
      "fountain-co",
    ],
    metaDescription:
      "Plan event rentals in Monument, CO and the Tri-Lakes area: tents, tables and chairs, wedding rentals, restroom trailers, staging and AV, plus the Town's tent permit rules.",
    heroSupportingCopy:
      "Compare event rental options for Monument and the Tri-Lakes area, from tents, tables and chairs to restroom trailers, staging, AV, inflatables and wedding rentals.",
    heroTagline:
      "Monument sits on the south side of the Palmer Divide, where open meadow lots, town parks and a busy downtown Fourth of July make tent permits, anchoring and weather part of planning an outdoor event here.",
    categoriesIntro:
      "Explore the rental categories Monument hosts use most for Tri-Lakes weddings, graduation parties, park events, Fourth of July gatherings and backyard celebrations.",
    localIntro: [
      "Monument is one of the Tri-Lakes communities at the north end of El Paso County, alongside Palmer Lake and Woodmoor. The town sits at about 6,980 feet, and Monument Hill just north of town reaches roughly 7,350 feet on the Palmer Divide, a ridge the Town of Palmer Lake describes as creating its own weather patterns. That height and the open, pine-edged ground around much of the area shape how outdoor events here are planned.",
      "Events here run from weddings and graduation parties on meadow or wooded properties to gatherings at Town parks, Monument Lake and the Limbach Park band shell. The Fourth of July brings the Monument Hill Kiwanis parade and a downtown street fair, so plan around closures if your event lands that weekend. The Air Force Academy, about five miles south, warns of heavy traffic during its late-May graduation week, which can affect delivery timing.",
      "Monument handles tents a little differently from many towns. The Town's special event permit covers street closures, 100 or more people in a public park or at Monument Lake, outdoor events with alcohol and use of the Limbach Park band shell. A tent or other temporary structure calls for a separate temporary use permit. Special event applications are due 30 days ahead for events under 1,000 people and 120 days ahead for larger ones, which need Town Council approval.",
      "The Town's 2026 application packet adds details that affect a rental order: tents at permitted events may not be staked because of buried sprinkler lines, each tent needs a fire extinguisher, and larger tents, stages or generators may need review by the Tri-Lakes Monument Fire Protection District. A private party on private land may not go through this process, so check with the Town about your address and share what applies with your rental provider.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Monument",
      intro:
        "How Tri-Lakes hosts tend to use event rentals, and where the Monument details come in.",
      items: [
        {
          title: "Meadow & Backyard Weddings",
          description:
            "Weddings on Tri-Lakes properties often pair a ceremony on open ground with a tented reception, seating, lighting and a [dance floor](/categories/dance-floor-rentals). On larger lots, the walk from the driveway to the reception site affects how long setup takes, so walk the route with your provider.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Tents on Open Ground",
          description:
            "Meadows and hilltop yards give a tent room to breathe but leave it exposed to wind. Ask how the provider anchors on your surface, whether stakes are allowed at your site or weights are needed instead, and whether sidewalls come with the order.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Graduation & Open-House Parties",
          description:
            "Graduation parties and open houses usually run on simple pieces: banquet tables, folding chairs, a food table and some shade. If your date falls during Air Force Academy graduation week, book early and plan delivery around heavier traffic.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Park & Band Shell Events",
          description:
            "Concerts, fundraisers and community programs at Limbach Park or other Town spaces need a special event permit for the band shell or for crowds of 100 or more. Rented staging, sound and lighting can supplement what's on site, and stages may draw fire district review.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Neighborhood & Family Celebrations",
          description:
            "Birthdays, reunions and block-style gatherings around Monument often mix [inflatables](/categories/inflatable-rentals), a photo booth, extra seating and a small tent. Wind is the main thing to plan around with inflatables on open ground, so ask about the provider's wind limits.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Larger Gatherings & Fundraisers",
          description:
            "For Town-permitted events, Monument recommends two portable toilets for every 250 people at peak with at least ten percent of units, and never fewer than one, accessible. A restroom trailer is worth pricing when guests will stay for several hours.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Monument",
      intro:
        "The Monument-specific questions that most often change a quote or a setup plan.",
      items: [
        "Which permits your event needs: the Town's special event permit, the temporary use permit for tents and structures, both or neither",
        "Lead time: 30 days for events under 1,000 people, 45 days for a special event liquor permit and 120 days for events of 1,000 or more",
        "Whether stakes are allowed at your site, since Town-permitted events may not stake tents because of sprinkler lines",
        "A fire extinguisher for each tent, and possible fire district review for larger tents, stages or a generator",
        "Wind on open meadow and hilltop lots, and the anchoring method the provider uses on that surface",
        "Evening temperatures at nearly 7,000 feet, and whether heaters belong in the order",
        "Gravel or long driveways on larger Tri-Lakes lots, and where a delivery truck can turn around",
        "Downtown closures on the Fourth of July and heavier traffic during Air Force Academy graduation week",
        "The 20-foot emergency access lanes the Town asks for on permitted event site plans",
        "Each provider's pricing, delivery area, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Permit details here summarize the Town of Monument's special event page and 2026 application packet. Confirm current rules with the Town, the Tri-Lakes Monument Fire Protection District and your rental provider.",
      closing:
        "Working out tent size or budget? See [what size tent you need](/resources/what-size-tent-do-i-need) and [what drives tent rental cost](/resources/tent-rental-cost). Tents can't be staked at Town-permitted events, so our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning) covers anchoring, storms and permits, and the [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist) covers wedding timelines.",
    },
    checklist: {
      heading: "Monument Event Rental Checklist",
      intro:
        "Details worth having in hand before you ask Tri-Lakes providers for a quote:",
      items: [
        "Address, and whether it's private land, a Town park or Monument Lake",
        "Peak headcount (100 or more in a park needs a Town permit)",
        "Which permits apply: special event, temporary use, liquor",
        "Tent size and whether stakes are allowed",
        "Ground surface: meadow grass, lawn, gravel or pavement",
        "Truck access and turnaround space",
        "Sidewalls and evening heaters",
        "Power source: house circuits or a generator",
        "Restrooms, including accessible units",
        "Storm and lightning backup location",
      ],
    },
    faqs: {
      heading: "Monument Event Rental FAQ",
      items: [
        {
          question: "Do I need a permit to put up a tent in Monument?",
          answer:
            "The Town of Monument requires a temporary use permit for tents and other temporary structures, separate from its special event permit. Rules for a private party on private land can differ, so ask the Town about your specific address.",
        },
        {
          question: "How far ahead should I apply for a Monument special event permit?",
          answer:
            "At least 30 days before the event for under 1,000 people, 45 days if you also need a special event liquor permit, and 120 days for 1,000 or more people, since those events go to the Town Council.",
        },
        {
          question: "Can a tent be staked at a Monument park?",
          answer:
            "Not at Town-permitted events: the Town's packet bars staking because of buried sprinkler lines. Rental companies can usually anchor with weights instead; confirm the method and any added cost with your provider.",
        },
        {
          question: "What weather should I plan for at an outdoor Monument event?",
          answer:
            "Plan for wind on open ground, cooler evenings and summer thunderstorms, and know which building or hard-topped vehicles guests can reach if lightning moves in.",
        },
        {
          question: "How many restrooms should a larger Monument event have?",
          answer:
            "For Town-permitted events, Monument recommends two portable toilets per 250 people at peak, with at least ten percent accessible and never fewer than one. For private events, ask your provider to size restrooms to your guest count and event length.",
        },
      ],
    },
  },
  {
    city: "Manitou Springs",
    state: "Colorado",
    stateCode: "CO",
    slug: "manitou-springs-co",
    county: "El Paso County",
    nearbyCities: ["colorado-springs-co", "woodland-park-co", "monument-co"],
    metaDescription:
      "Plan event rentals in Manitou Springs, CO: reception tents, farm tables, dance floors, lighting and restroom trailers, plus the City's permit timeline and Garden of the Gods wedding limits.",
    heroSupportingCopy:
      "Compare event rental options for Manitou Springs, from farm tables, string lighting and dance floors to tents, restroom trailers and photo booths for weddings, receptions and town celebrations.",
    heroTagline:
      "Manitou's historic district, mountain setting and closeness to Garden of the Gods make it a natural fit for small weddings and destination celebrations, and receptions held outside a full-service venue depend on rented tables, lighting and tenting.",
    categoriesIntro:
      "Explore the rental categories most used for Manitou Springs weddings, receptions, rehearsal dinners, park events and community celebrations.",
    localIntro: [
      "Manitou Springs is a home rule city of about 5,000 residents, five miles west of Colorado Springs at the base of the Pikes Peak foothills. It began in the 1870s as a scenic health resort and still runs mainly on tourism. Its historic district, listed on the National Register of Historic Places in 1983, covers almost the entire city, with winding roads, mineral springs and historic hotels.",
      "Couples drawn to nearby Garden of the Gods should know that the City of Colorado Springs, which runs the park, allows only small, brief ceremonies at six first-come areas. Tables, tents, arches and decorations aren't allowed, chairs are limited to elderly or disabled guests, and receptions are limited to picnics at the Scotsman or South Spring Canyon picnic areas. So the reception moves somewhere else, such as private property, an inn or a rented hall, and that's where the rental order comes in.",
      "If any part of your event uses public property in Manitou, the City's Special Event Use Guide applies. A permit is needed for public-property events with 25 or more people, tents or structures, amplified sound, or alcohol or food, and for exclusive use of a city park or Memorial Hall. Applications open up to 364 days ahead and must show all tents, structures and fencing. The final site plan is due 60 days out, tent details 30 days out, and insurance and the final delivery schedule 14 days out.",
      "Tents must be secured against high winds and sudden microbursts, weights are required unless Parks approves stakes in writing, and tents over 2,400 square feet need Fire Department approval. Music in city parks stops at 9 p.m., and the City recommends at least one portable toilet per 100 people, with ten percent accessible. A wedding on private property may not need a city permit, but the same questions about anchoring, restrooms and sound still apply.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Manitou Springs",
      intro:
        "The setups Manitou hosts plan for most often, from destination receptions to downtown events.",
      items: [
        {
          title: "Receptions After a Garden of the Gods Ceremony",
          description:
            "Because Garden of the Gods doesn't allow tables, tents or receptions outside its picnic areas, couples who marry there usually move to a second site for dinner and dancing. That site needs the full reception kit: seating, linens, lighting and often a tent.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Farm-Table Dinners on Private Grounds",
          description:
            "Long farm tables with cross-back chairs suit garden and inn settings around town. Hillside lawns can be uneven, so ask whether the provider levels tables and whether flooring makes sense under the dining area.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Weather Cover for Mountain Receptions",
          description:
            "A tent gives an outdoor reception a fallback for sun, wind and summer storms. In city parks, the guide calls for tents secured against high winds and microbursts and anchored with weights unless Parks approves stakes in writing.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Dancing Under the Lights",
          description:
            "A rented dance floor gives guests a level surface on grass, and string lighting carries the reception past sunset. At a city park, music has to end by 9 p.m., so plan first dances and DJ timing around that.",
          categorySlug: "dance-floor-rentals",
        },
        {
          title: "Rehearsal Dinners & Welcome Parties",
          description:
            "Some destination weddings add a welcome night or rehearsal dinner for traveling guests. A [photo booth](/categories/photo-booth-rentals), lounge seating and a few cocktail tables can turn a courtyard or garden into a relaxed gathering space.",
          categorySlug: "photo-booth-rentals",
        },
        {
          title: "Park & Community Events",
          description:
            "Public events in Manitou parks or at Memorial Hall go through the City's permit process, which asks for the location of every portable restroom and wash station on the site plan. Restroom trailers and accessible units are worth planning for on longer events.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Manitou Springs",
      intro:
        "Questions to settle before booking, most of them specific to Manitou and its neighbors.",
      items: [
        "Where the ceremony and reception will each happen, since Garden of the Gods doesn't allow tables, tents, arches or receptions outside two picnic areas",
        "Whether any part of the event uses public property and triggers the City's special event permit",
        "The City's 60-, 30- and 14-day deadlines for the final site plan, tent details and insurance",
        "Tent weights rather than stakes in city parks unless Parks approves stakes in writing",
        "Fire Department approval for any tent larger than 2,400 square feet",
        "The 9 p.m. music cut-off in city parks and how it shapes DJ and dance-floor timing",
        "Delivery access on the historic district's winding streets, and where a truck can unload",
        "Downtown closures for big local events, such as the Emma Crawford Coffin Races on Manitou Avenue in late October",
        "Level ground for tables and a dance floor on sloped lawns",
        "Each provider's pricing, delivery fees, damage terms and cancellation policy, which vary",
      ],
      disclaimer:
        "Requirements summarize the City of Manitou Springs 2026 Special Event Use Guide and the City of Colorado Springs' Garden of the Gods wedding rules. Confirm current details with both cities and your rental provider.",
      closing:
        "For help sizing a reception tent or budgeting for one, see [what size tent you need](/resources/what-size-tent-do-i-need) and [how tent rental pricing works](/resources/tent-rental-cost). Our [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist) covers what to book and when to confirm it, and the [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning) covers wind, lightning and tent permits.",
    },
    checklist: {
      heading: "Manitou Springs Event Rental Checklist",
      intro:
        "Pull these details together before you contact rental companies about a Manitou event:",
      items: [
        "Ceremony site and reception site",
        "Guest count at the busiest point of the evening",
        "Private property, rented venue or public park",
        "Tent size and whether weights are required",
        "Dance floor size and music end time",
        "Lighting for after sunset",
        "Restroom plan and accessible units",
        "Load-in route and truck parking",
        "Permit dates you're working toward (60, 30 and 14 days out)",
        "Rain and lightning backup",
      ],
    },
    faqs: {
      heading: "Manitou Springs Event Rental FAQ",
      items: [
        {
          question: "Can I rent tables and a tent for a Garden of the Gods wedding?",
          answer:
            "No. The park doesn't allow tables, tents, arches or decorations, and receptions are only allowed as picnics at two designated picnic areas. Plan the reception, and the rental order, for a separate site.",
        },
        {
          question: "Do I need a permit for an event in a Manitou Springs park?",
          answer:
            "Public-property events with 25 or more people, tents, amplified sound, or alcohol or food service, and any exclusive use of a city park or Memorial Hall, need a special event permit. Applications go to the City Event Coordinator and can be submitted up to 364 days ahead.",
        },
        {
          question: "When are tent details due for a permitted Manitou event?",
          answer:
            "Tent locations go on the initial application. The final site plan with tent sizes is due 60 days out, tent permits and details 30 days out, and insurance and the final delivery schedule 14 days out.",
        },
        {
          question: "Can a rental company stake a tent in a Manitou Springs park?",
          answer:
            "Only with written approval from the Parks department. Otherwise the City requires weights, and every tent must be secured to withstand high winds and microbursts.",
        },
        {
          question: "Is there a time limit for music at a Manitou park event?",
          answer:
            "Yes. The City's guide sets a 9 p.m. music cut-off in all city parks. Private venues set their own rules, so ask the venue before booking a DJ or band.",
        },
      ],
    },
  },
  {
    city: "Woodland Park",
    state: "Colorado",
    stateCode: "CO",
    slug: "woodland-park-co",
    county: "Teller County",
    nearbyCities: ["manitou-springs-co", "colorado-springs-co"],
    metaDescription:
      "Plan event rentals in Woodland Park, CO at 8,465 feet: tents, heaters, restroom trailers, lighting and seating, plus the City's Temporary Use Permit and Pike National Forest group rules.",
    heroSupportingCopy:
      "Compare event rental options for Woodland Park and the Teller County high country, from tents and patio heaters to restroom trailers, tables and chairs, lighting and power for mountain weddings and summer events.",
    heroTagline:
      "At 8,465 feet, Woodland Park events deal with strong sun, cool nights and a permit process that asks you to map every toilet and handwashing station before the City signs off.",
    categoriesIntro:
      "Explore the rental categories most used for Woodland Park mountain weddings, reunions, park events, summer festivals and private celebrations.",
    localIntro: [
      "Woodland Park calls itself the City Above the Clouds. It sits at 8,465 feet in Teller County, about 30 minutes from Colorado Springs, as a gateway to Pikes Peak and Pike National Forest. That setting draws mountain weddings, family reunions and summer gatherings, and it changes the rental plan compared with an event down in the city.",
      "Sun and temperature are the big differences. The World Health Organization notes that UV levels rise about 10 percent per 1,000 meters of altitude, and Woodland Park is close to 2,600 meters up, so shade matters even on mild days. At nearby Mueller State Park's group campground (9,600 feet), Colorado Parks and Wildlife lists summer highs around 80 degrees and nighttime lows in the 40s. Summer storms bring lightning, and the National Weather Service says there's no safe place outside when thunderstorms are in the area.",
      "Inside city limits, special events need a Temporary Use Permit from the Planning Department, filed 45 days ahead. The site plan must show structures with dimensions, parking including accessible stalls, and the location of portable and accessible toilets, handwashing stations and trash containers. Tents over 1,000 square feet or cooking under a tent involve the Northeast Teller County Fire Protection District, and events between 9 p.m. and 7 a.m. need City Council approval at a public hearing.",
      "Events involving US 24 or State Highway 67 need a highway special event permit through the Colorado State Patrol and CDOT, and food vendors go through Teller County Environmental Health. On Pike National Forest land, the U.S. Forest Service requires a noncommercial group use permit for 75 or more people, counting guests and participants, with applications due at least 72 hours ahead.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Woodland Park",
      intro:
        "Common ways Woodland Park hosts use rentals, with the high-country details that shape each one.",
      items: [
        {
          title: "Mountain Meadow Weddings",
          description:
            "Weddings in aspen and pine settings around Woodland Park usually need the whole kit brought in: a tent, seating, a dance floor, lighting and restrooms. If the site is on national forest land and the guest count reaches 75, the Forest Service group use permit comes first.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Shade & Storm Cover",
          description:
            "A tent here does two jobs: shade from strong high-altitude sun at midday and cover when an afternoon storm rolls through. Sidewalls help after dark when temperatures drop, and tents over 1,000 square feet involve the fire district inside city limits.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Sites Without Plumbing",
          description:
            "Meadows, ranch properties and park fields often lack restrooms close to the event area. The City's permit site plan asks where every portable toilet, accessible toilet and handwashing station will go, so a restroom trailer or portable units belong in the plan from the start.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Power & Lighting After Dark",
          description:
            "Mountain receptions that run into the evening need lighting, and heaters, sound and catering gear all need power. On City property, permitted events can rent City electrical pedestals, subject to availability; elsewhere you may need a generator, so work out the power plan with your provider.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Park Days & Reunions",
          description:
            "Family reunions and group picnics at Memorial Park, Bergstrom Park or Meadow Wood Sports Complex go through a park rental application that asks about tents, [inflatables](/categories/inflatable-rentals), electricity and amplified sound, so list everything you plan to rent.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Group Dinners & Celebrations",
          description:
            "Rehearsal dinners, milestone birthdays and company retreats in the area tend to center on a long table setup with comfortable seating, linens and a few heaters for when the sun goes down.",
          categorySlug: "table-chair-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Woodland Park",
      intro:
        "High-country and permit questions to answer before you book rentals for a Woodland Park event.",
      items: [
        "If your event needs a City Temporary Use Permit, file it 45 days ahead",
        "A site plan showing tents, parking, accessible stalls, portable and accessible toilets, handwashing stations and trash",
        "Fire district involvement for tents over 1,000 square feet or any cooking under a tent",
        "Highway permits through the Colorado State Patrol and CDOT if US 24 or State Highway 67 is involved",
        "A Forest Service group use permit for 75 or more people on Pike National Forest land",
        "Strong sun at altitude and how much shade guests will need through the day",
        "Cold evenings, and how heaters will be placed and fueled safely under or near a tent",
        "Delivery on mountain roads and gravel drives, and whether a truck can reach the setup area",
        "Power: City electrical pedestals (subject to availability), house circuits or a generator",
        "Each provider's travel charges, weather policy and setup timing, which vary from company to company",
      ],
      disclaimer:
        "Requirements summarize Woodland Park's 2026 Temporary Use Permit application and park rental form and the Forest Service's group use rules. Confirm current details with the City, the fire district, the Forest Service and your provider.",
      closing:
        "Still deciding on tent size or budget? Our guides on [what size tent you need](/resources/what-size-tent-do-i-need) and [tent rental cost](/resources/tent-rental-cost) cover the basics. For cold evenings, generator sizing at altitude and afternoon storms, see our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning), and for mountain weddings, the [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist). Since the City's permit site plan has to show toilets and handwashing, the [event restroom rental guide](/resources/event-restroom-rental-guide) covers counts, accessible units and placement.",
    },
    checklist: {
      heading: "Woodland Park Event Rental Checklist",
      intro:
        "Gather these details before you ask providers to quote a Woodland Park event:",
      items: [
        "Site: city park, private land, venue or national forest",
        "Peak headcount (75 or more matters on forest land)",
        "Temporary Use Permit filing date (45 days out)",
        "Draft site plan with tents, toilets, handwashing and trash",
        "Tent size (over 1,000 sq ft involves the fire district)",
        "Shade, sidewalls and evening heaters",
        "Power source and cord routing",
        "Road and driveway access for delivery",
        "Lightning plan with a building or vehicles nearby",
        "End time (City Council approval after 9 p.m. for permitted events)",
      ],
    },
    faqs: {
      heading: "Woodland Park Event Rental FAQ",
      items: [
        {
          question: "Do I need a permit for an event in Woodland Park?",
          answer:
            "Special events inside city limits need a Temporary Use Permit from the Planning Department, submitted 45 days ahead, and city parks need a separate facility use permit from Parks and Recreation. For a private gathering, ask the Planning Department whether a permit applies.",
        },
        {
          question: "Why does Woodland Park ask about restrooms on the permit?",
          answer:
            "The permit application requires a site plan showing portable toilets, accessible toilets, handwashing stations and trash containers, and asks who provides them. Having your rental provider's restroom plan ready makes that part easier.",
        },
        {
          question: "Do I need a Forest Service permit for a wedding near Woodland Park?",
          answer:
            "If the wedding is on Pike National Forest land with 75 or more people, the Forest Service requires a noncommercial group use permit. Apply at least 72 hours ahead and ask the ranger district about rules for vendors and equipment.",
        },
        {
          question: "What should I rent for weather at 8,465 feet?",
          answer:
            "Shade, sidewalls, heaters and lighting cover most of it. UV is stronger at altitude, evenings can be cold even in summer, and afternoon storms happen, so have a plan to move guests into a building or vehicles if lightning threatens.",
        },
        {
          question: "Will a Colorado Springs rental company deliver to Woodland Park?",
          answer:
            "Some may, but delivery areas, mountain travel charges and scheduling vary by provider. Confirm your exact address is covered and ask about gravel drives or steep access.",
        },
      ],
    },
  },
  {
    city: "Fountain",
    state: "Colorado",
    stateCode: "CO",
    slug: "fountain-co",
    county: "El Paso County",
    nearbyCities: ["colorado-springs-co", "pueblo-co", "monument-co"],
    metaDescription:
      "Plan event rentals in Fountain, CO: tables and chairs, restroom trailers, tents, bounce houses, photo booths and staging for park parties, reunions and community events near Fort Carson.",
    heroSupportingCopy:
      "Compare event rental options for Fountain and the south end of El Paso County, from tables, chairs and tents to restroom trailers, inflatables, photo booths and staging for park gatherings and community events.",
    heroTagline:
      "Fountain's parks and neighborhoods host reunions, birthday parties, graduations and city events, and because the City doesn't supply tents, portable toilets, tables or chairs for events, most of what guests use arrives on a rental truck.",
    categoriesIntro:
      "Explore the rental categories Fountain hosts use most for park parties, reunions, community events, car shows and backyard celebrations.",
    localIntro: [
      "Fountain sits along Fountain Creek and I-25 at the south end of El Paso County, between Colorado Springs and Pueblo. Founded in 1859 and incorporated in 1903, it's one of the oldest incorporated towns in the Pikes Peak region, and Fort Carson has been its neighbor since 1942. Fountain-Fort Carson School District 8 runs schools both in the city and on the post, and more than 60 percent of its students are military-connected.",
      "Most rental orders here are for city parks and backyards. Fountain rents park pavilions and gazebos through Parks and Recreation, and electricity is an add-on at only some shelters, such as the Metcalfe Park gazebo and pavilions. The park rules are specific: nothing can be staked into the ground without Parks Division approval, so tents and canopies are held down with sandbags or cinder blocks. Potable water isn't available for activities, amplified sound needs prior approval, vehicles stay off the turf unless Parks approves it in writing, and reservations aren't accepted on holiday weekends.",
      "Public and larger events use the City's event permit application, which states plainly that the City does not provide tents, port-o-lets, tables or chairs. It asks how many tents you'll put up, how many regular, accessible and handwashing units you'll bring, and whether there will be amplified sound. Closing a street takes a separate parade or street closure permit from the Police Department. The event map has to show 20-foot emergency access lanes and the location of stages, tents, canopies, portable toilets, generators and trash containers.",
      "The city calendar shows the local style: Thunder in the Valley, a car cruise and car show, runs in July, alongside a Saturday farmers market at Metcalfe Park, movie nights in the park and a fall festival. Car shows have their own line on the permit application, which requires an impermeable barrier under each car. For weather, NOAA's 1991–2020 normals for the Colorado Springs airport station, north of Fountain, make July the wettest month, with average highs in the mid-80s, so plan shade and a storm fallback for summer events.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Fountain",
      intro:
        "The setups Fountain hosts ask about most, and the city rules that shape each one.",
      items: [
        {
          title: "Park Pavilion Parties",
          description:
            "A pavilion or gazebo gives you a roof, but the City doesn't supply event tables or chairs, so extra seating, serving tables and linens come from a rental company. Schedule delivery and pickup inside your reservation block, since the facility has to be vacated when the rental time ends.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Restrooms & Handwashing",
          description:
            "The City doesn't provide portable toilets, and its event application asks how many regular, accessible and handwashing units you'll have. Potable water isn't available for park activities, so handwashing stations with their own water are worth adding. A restroom trailer suits longer events and private-property weddings.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Shade Without Stakes",
          description:
            "Fountain parks don't allow staking into the ground without Parks Division approval, and the rules call for sandbags or cinder blocks instead. Ask your provider for a ballasted tent or canopy and how much weight they bring for wind on open ground.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses & Birthday Parties",
          description:
            "A bounce house is the centerpiece of plenty of kids' parties, and [party rentals](/categories/party-rentals) cover the rest. In a city park the no-staking rule still applies, so ask how the unit is weighted, whether it needs a generator (only some shelters have power) and what wind limits the provider follows.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Reunions & Homecoming Parties",
          description:
            "Family reunions, retirements and welcome-home parties suit a [photo booth](/categories/photo-booth-rentals) or backdrop with a few cocktail tables. If the booth needs power, check if your pavilion has electricity or plan for a generator.",
          categorySlug: "photo-booth-rentals",
        },
        {
          title: "Community Events & Car Shows",
          description:
            "Festivals, car shows and fundraisers may need a small stage, sound and lighting. The City's event map asks where stages and generators will go, and amplified sound needs approval, so get those details from your provider before you apply.",
          categorySlug: "stage-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Fountain",
      intro:
        "Fountain-specific details that change what you rent and how it's delivered.",
      items: [
        "The City doesn't provide tents, port-o-lets, tables or chairs for events, so plan to rent all of them",
        "Which approval your gathering needs: a park reservation alone or the City's full event permit",
        "No staking in parks without Parks Division approval; sandbags or cinder blocks instead",
        "Electricity only at some shelters, such as the Metcalfe Park gazebo and pavilions, and none at the Hibbard Park gazebo",
        "No potable water for park activities, which affects handwashing and food prep",
        "Prior approval for amplified sound, including a DJ or speakers",
        "Delivery vehicles kept off the turf unless Parks approves it in writing",
        "No park reservations on holiday weekends",
        "A parade or street closure permit from the Police Department if a street needs to close",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Fountain's park rules, park reservation page and event permit application. Confirm current requirements with the City Clerk's office, Parks and Recreation and your rental provider.",
      closing:
        "For help sizing a tent or budgeting for one, see [what size tent you need](/resources/what-size-tent-do-i-need) and [how tent rental pricing works](/resources/tent-rental-cost). Since City park rules call for sandbags or cinder blocks instead of stakes, our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning) is worth a read for anchoring, wind, hail and lightning plans. The City doesn't supply port-o-lets for park events, so see the [event restroom rental guide](/resources/event-restroom-rental-guide) for counts, accessible units and handwashing.",
    },
    checklist: {
      heading: "Fountain Event Rental Checklist",
      intro:
        "Have these details ready before you ask Fountain-area providers for a quote:",
      items: [
        "Park and shelter name, or private address",
        "Reservation block and vacate time",
        "Guest count at the busiest point",
        "Tables, chairs and linens (none supplied by the City)",
        "Tent or canopy size and ballast plan",
        "Restrooms, accessible units and handwashing",
        "Water for handwashing and food prep",
        "Power: shelter outlet or generator",
        "Amplified sound approval",
        "A delivery route that stays off the turf",
      ],
    },
    faqs: {
      heading: "Fountain Event Rental FAQ",
      items: [
        {
          question:
            "Does the City of Fountain provide tables, chairs or tents for events?",
          answer:
            "No. The City's event permit application says it doesn't provide tents, port-o-lets, tables or chairs, so plan to rent what you need. Ask Parks and Recreation what's already at your shelter.",
        },
        {
          question: "Can a tent or bounce house be staked in a Fountain park?",
          answer:
            "Not without Parks Division approval. The park rules call for securing items with sandbags or cinder blocks instead, so tell your rental provider before they quote.",
        },
        {
          question: "Is there electricity at Fountain park pavilions?",
          answer:
            "At some. Electricity is an add-on at the Metcalfe Park gazebo, Metcalfe Park pavilions 1 and 2 and Aga Park pavilion 1, and the Hibbard Park gazebo has none. Plan a generator if your shelter has no power.",
        },
        {
          question: "Can I play music at a Fountain park party?",
          answer:
            "Amplified sound needs prior approval under the park rules, and the City's event application asks if you'll have performers or announcements. Get approval before booking a DJ or sound system.",
        },
        {
          question:
            "Will Colorado Springs or Pueblo rental companies deliver to Fountain?",
          answer:
            "Some may. Delivery zones, travel charges and setup windows vary by provider, so confirm your exact park or address when you ask for a quote.",
        },
      ],
    },
  },
  {
    city: "Pueblo",
    state: "Colorado",
    stateCode: "CO",
    slug: "pueblo-co",
    county: "Pueblo County",
    nearbyCities: ["fountain-co", "colorado-springs-co"],
    metaDescription:
      "Plan event rentals in Pueblo, CO: tents, tables and chairs, wedding rentals, staging and AV, dance floors and restroom trailers, plus park permits, street-closure rules and summer heat.",
    heroSupportingCopy:
      "Compare event rental options for Pueblo, from tents, tables and chairs to wedding rentals, staging, AV, dance floors and restroom trailers for Riverwalk receptions, park gatherings and downtown events.",
    heroTagline:
      "Pueblo is lower and hotter than Colorado Springs and the Pikes Peak towns to the north, and several of its event spaces, from a City Park hall to a Riverwalk lawn, start as a blank canvas, so shade, seating and power go on the rental list early.",
    categoriesIntro:
      "Explore the rental categories Pueblo hosts use most for weddings, Riverwalk receptions, park gatherings, festivals and corporate events.",
    localIntro: [
      "Pueblo sits on the Arkansas River at about 4,700 feet, well below Colorado Springs, and its summers are noticeably hotter. NOAA's 1991–2020 normals for Pueblo Memorial Airport put the average July high at 93.4°F, compared with 86.5°F at the Colorado Springs airport, and August is Pueblo's wettest month. That heat shapes outdoor rentals: tents for shade, sidewalls that open for airflow and water for guests at long afternoon events.",
      "Venues set much of the rental plan. George L. Williams Hall in City Park is an indoor hall with electricity and restrooms, but the City notes it has no tables, chairs or kitchen. Historic Mineral Palace Park has its own wedding sites and a band shell. Downtown, the Historic Arkansas Riverwalk of Pueblo rents spaces including the Boettcher Natural Area for ceremonies and the Activity Green, a lawn it describes as a blank canvas for concerts, festivals and wedding receptions. The Pueblo Convention Center, also on the Riverwalk, offers in-house catering and audio-visual services, so ask what outside rentals are allowed there.",
      "City parks have their own rules. Under the Pueblo Municipal Code, you need a permit or reservation from the Parks and Recreation Director to use any shelterhouse, for gatherings expected to draw 25 or more people, and for any bounce house. Putting up a tent or other structure in a park takes the Director's written permission. Separately, the Pueblo Fire Department issues tent and membrane structure permits; its application asks for the tent's dimensions, square footage and installer, with an example diagram showing a stage area and generator.",
      "Downtown events add another layer. Closing a street, sidewalk or alley requires a revocable permit, which takes at least 30 days, needs a certified barricade plan and is approved by City Council, and parades go through the Police Department 45 days ahead. Two big events affect delivery schedules: the Colorado State Fair runs 11 days ending on Labor Day, and the Chile & Frijoles Festival fills Union Avenue downtown in September.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Pueblo",
      intro:
        "How Pueblo hosts use rentals, from riverside weddings to downtown festivals.",
      items: [
        {
          title: "Shade for Hot Afternoons",
          description:
            "With July highs averaging in the 90s, a tent is as much about shade as rain. Ask about sidewalls that roll up for airflow, and check if your site needs the Parks Director's written permission or a Fire Department tent permit.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Furnishing a Bare Hall",
          description:
            "George L. Williams Hall comes with electricity and restrooms but no tables or chairs, and open lawns start empty too. Count seating for every guest, then add serving, gift and cake tables.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Riverwalk & Park Weddings",
          description:
            "Ceremony spots like the Riverwalk's Boettcher Natural Area or Mineral Palace Park's wedding sites often lead to a reception space that needs everything brought in: linens, lighting, a tent and seating for dinner.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Stages & Sound for Festivals",
          description:
            "Concerts, fundraisers and community events on lawns like the Activity Green may need a stage, sound and [lighting](/categories/av-lighting-rentals). Indoors at the Convention Center, in-house audio-visual services may cover some of this, so confirm before renting.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Dancing After Sunset",
          description:
            "Summer evenings cool off after dark (the July normal low is about 61°F), which makes late receptions comfortable. A rented dance floor gives guests a level surface on grass, and string lighting carries the party into the night.",
          categorySlug: "dance-floor-rentals",
        },
        {
          title: "Restrooms for Outdoor Events",
          description:
            "Lawns and riverside spaces may have restrooms some distance away, and hot weather makes comfortable facilities matter more over a long event. Restroom trailers and handwashing stations are worth pricing for weddings and festivals on open ground.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Pueblo",
      intro: "Pueblo-specific details to settle before you book rentals.",
      items: [
        "Heat: July highs average 93.4°F at Pueblo Memorial Airport, so plan shade, airflow and water",
        "A rain and lightning plan, especially in August, Pueblo's wettest month",
        "What the venue includes; George L. Williams Hall, for example, has no tables, chairs or kitchen",
        "A permit or reservation from the Parks Director for shelters, groups of 25 or more and bounce houses",
        "The Director's written permission to put up a tent or other structure in a city park",
        "A Pueblo Fire Department tent and membrane structure permit, with dimensions and a tent diagram",
        "Whether a venue like the Convention Center uses in-house catering and AV, and what outside rentals it allows",
        "A revocable permit, certified barricade plan and at least 30 days for any street, sidewalk or alley closure",
        "Delivery timing around the State Fair (11 days ending on Labor Day) and the Chile & Frijoles Festival downtown",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize City of Pueblo park and permit pages, the Pueblo Municipal Code, the Pueblo Fire Department tent application, venue pages and NOAA climate normals. Confirm current requirements with the City, the venue and your rental provider.",
      closing:
        "Planning a tent for shade or a reception? See [what size tent you need](/resources/what-size-tent-do-i-need) and [what drives tent rental cost](/resources/tent-rental-cost). Our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning) explains Pueblo's tent permit alongside storm and heat planning, and the [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist) covers reception rentals and timing. Booking George L. Williams Hall, which has no tables or chairs? See [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need).",
    },
    checklist: {
      heading: "Pueblo Event Rental Checklist",
      intro:
        "Pull these details together before you contact Pueblo rental companies:",
      items: [
        "Venue and what it includes (tables, chairs, power, kitchen)",
        "Guest count at the busiest point",
        "Park permit or reservation, if using a city park",
        "Tent size and Fire Department permit",
        "Shade, sidewalls and airflow for the heat",
        "Seating plus serving, gift and cake tables",
        "Dance floor size and lighting",
        "Stage, sound and power needs",
        "Restrooms and handwashing",
        "Street closure or parade permit dates",
      ],
    },
    faqs: {
      heading: "Pueblo Event Rental FAQ",
      items: [
        {
          question: "Does George L. Williams Hall come with tables and chairs?",
          answer:
            "No. The City lists it as an indoor hall with electricity and restrooms but no tables, chairs or kitchen facility, so plan to rent seating and serving tables. Pueblo Parks and Recreation handles bookings.",
        },
        {
          question:
            "Do I need a permit for a party or wedding in a Pueblo park?",
          answer:
            "Under the Pueblo Municipal Code, you need a permit or reservation from the Parks and Recreation Director to use a shelterhouse, for gatherings expected to reach 25 or more people, or to set up a bounce house. A tent or other structure needs the Director's written permission.",
        },
        {
          question: "How hot does Pueblo get for outdoor events?",
          answer:
            "NOAA's 1991–2020 normals put Pueblo's average July high at 93.4°F, with June and August highs near 90°F. Plan shade, airflow and water for afternoon events, and save dancing for the evening when temperatures drop.",
        },
        {
          question: "Can I close a street for an event in Pueblo?",
          answer:
            "Closing a street, sidewalk or alley requires a revocable permit. The process takes at least 30 days, needs a certified barricade plan from a barricade company, and permits are approved by City Council. Parades need a separate Police Department permit filed 45 days ahead.",
        },
        {
          question: "Can I serve alcohol at an event in a Pueblo park?",
          answer:
            "Alcohol is generally prohibited in city parks. The municipal code allows it only under a concession agreement or a permit from the Director and Mayor for a park building, tent or fenced area, and the City Clerk asks for special event liquor permit applications six weeks to two months ahead.",
        },
      ],
    },
  },
  {
    city: "Littleton",
    state: "Colorado",
    stateCode: "CO",
    slug: "littleton-co",
    county: "Arapahoe County",
    nearbyCities: ["centennial-co", "denver-co", "lakewood-co", "parker-co", "englewood-co", "lone-tree-co"],
    metaDescription:
      "Plan event rentals in Littleton, CO: tents, tables and chairs, wedding and party rentals, staging and restrooms, plus the City's event permit triggers, South Suburban park rules and street closures.",
    heroSupportingCopy:
      "Compare event rental options for Littleton and the southwest Denver metro, from tents, tables and chairs to wedding rentals, inflatables, stages, sound and restroom trailers for backyard parties, park gatherings and downtown events.",
    heroTagline:
      "A Littleton mailing address doesn't always mean City of Littleton rules, and parks here are run by South Suburban Parks and Recreation, so the first step is working out whose permit your event actually needs.",
    categoriesIntro:
      "Explore the rental categories Littleton hosts use most for backyard weddings, graduation parties, park shelter gatherings, neighborhood events and downtown celebrations.",
    localIntro: [
      "Littleton is the Arapahoe County seat on the South Platte River, with a historic downtown along Main Street and neighborhoods that blend into Centennial, Highlands Ranch and unincorporated Arapahoe and Jefferson counties. The City warns that a Littleton mailing address isn't necessarily inside city limits and points residents to its Address Wizard. Check it before applying for anything, because the permit office, fire district and park agency all follow from where the event really is.",
      "Inside city limits, a City Event Permit is required when an event is open to the public or meets any of a long list of triggers: more than 100 attendees, use of a City park, trail, street or facility, alcohol, food trucks, outdoor amplified sound, stages, tents, canopies or generators, or a street, alley or sidewalk closure. Applications go through the City's eTRAKiT portal at least 30 days ahead, or 45 days if alcohol is involved, and every permitted event needs a layout plan showing canopies and tents, cooking areas, port-a-let locations, entries and exits, trash and vendors. Invitation-only parties at home, such as graduations or private weddings, don't need a formal permit, but the City requires a Residential Amplified Sound Permit for any private party with a DJ or live band.",
      "Most local parks are operated by South Suburban Parks and Recreation (SSPR), and the City asks organizers of park events to complete South Suburban's special event request first. South Suburban's rules shape the rental order: picnic shelters are reserved online, the rental block has to include setup and cleanup, and tents, canopies and other structures need a District permit. Inflatables are allowed with a $1 million certificate of insurance from the rental company naming South Suburban, the District asks for a call to its permit office a week ahead for utility locates when tents or inflatables will be staked, and glass and personal charcoal grills aren't allowed. South Suburban also says alcohol isn't allowed in its parks unless the event is a nonprofit fundraiser with a municipal permit.",
      "A few sites are off the table. The City won't issue event permits for events in or through South Platte Park, and Ketring Park is reserved for City-sponsored events. Downtown street closures need a map, a traffic control plan, barricades and signs rented from a reputable company, notice to every property owner fronting the closure, and a certificate of insurance naming the City. Organizers also have to notify South Metro Fire Rescue of special events. South Metro requires permits for tents and membrane structures over 400 square feet and doesn't provide medical services at events, so larger events contract for those privately.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Littleton",
      intro:
        "How Littleton hosts use rentals, from backyard graduations to downtown events.",
      items: [
        {
          title: "Backyard Weddings & Graduations",
          description:
            "Invitation-only parties at home skip the City Event Permit, so a backyard is often the simpler setting for a reception or graduation party. If a DJ or band is part of the plan, apply for the Residential Amplified Sound Permit through eTRAKiT, and size the tent, seating and dance floor to the yard.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "South Suburban Park Shelters",
          description:
            "Shelters range from small family spots to large group pavilions, and the reserved time has to cover setup and cleanup. Bring extra tables and chairs for overflow seating, and get South Suburban's permit before adding a canopy or tent.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Tents Over 400 Square Feet",
          description:
            "A 20-by-20 tent is exactly 400 square feet, so anything larger needs a South Metro Fire Rescue tent permit. Ask the provider for the tent's dimensions and anchoring plan, and include it on the City layout plan if the event needs one.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses in Parks",
          description:
            "South Suburban needs a certificate of insurance from the rental company naming the District before the rental. Units that need water carry an extra fee, and staked inflatables need a utility locate request a week ahead.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Downtown & Main Street Events",
          description:
            "Public events with a stage, outdoor sound or a street closure need the City Event Permit, and the City's Building Division reviews stages and electrical. Plan [sound and lighting](/categories/av-lighting-rentals) with the provider so it matches the layout plan.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Restrooms for Public Events",
          description:
            "Port-a-let locations are part of the required layout plan for permitted events. Restroom trailers suit weddings and longer events, and accessible units belong close to the main event area.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Littleton",
      intro: "Littleton-specific details to settle before you book rentals.",
      items: [
        "Whether the address is inside Littleton city limits, using the City's Address Wizard",
        "A City Event Permit for public events, more than 100 attendees, alcohol, outdoor amplified sound, tents, stages or generators",
        "eTRAKiT applications at least 30 days ahead, or 45 days with alcohol",
        "An event layout plan showing tents, cooking, port-a-lets, entries, exits, trash and vendors",
        "A Residential Amplified Sound Permit for any private party with a DJ or live band",
        "South Suburban's special event request first for events in a park",
        "A South Suburban permit for tents and canopies in its parks, and the inflatable vendor's insurance certificate",
        "No event permits for South Platte Park, and Ketring Park limited to City-sponsored events",
        "A South Metro Fire Rescue permit for tents over 400 square feet, and private medical coverage for larger events",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize City of Littleton event permit and private party pages, South Suburban Parks and Recreation park rules and special event materials, and South Metro Fire Rescue permit information. Confirm current requirements with the City, South Suburban and your rental provider.",
      closing:
        "Sizing a backyard or shelter tent? See [what size tent you need](/resources/what-size-tent-do-i-need) and our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning). For seating counts, see [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need), and for public events, the [event restroom rental guide](/resources/event-restroom-rental-guide).",
    },
    checklist: {
      heading: "Littleton Event Rental Checklist",
      intro:
        "Pull these details together before you contact Littleton rental companies:",
      items: [
        "Exact address and whether it's in city limits",
        "Guest count at the busiest point",
        "Public, private or invitation-only event",
        "City Event Permit and layout plan, if required",
        "South Suburban shelter or special event approval",
        "Tent size and South Metro Fire Rescue permit",
        "Inflatable permission and vendor insurance",
        "Amplified sound permit for a DJ or band",
        "Restroom locations and accessible units",
        "Seating plus serving, gift and cake tables",
      ],
    },
    faqs: {
      heading: "Littleton Event Rental FAQ",
      items: [
        {
          question: "Do I need a permit for a backyard party in Littleton?",
          answer:
            "Invitation-only parties at home, such as graduations, block parties and private weddings, don't need a formal City permit. If the party has a DJ or live band, the City requires a Residential Amplified Sound Permit, and closing a street means notifying the Public Works Traffic Division first.",
        },
        {
          question: "When does a Littleton event need a City Event Permit?",
          answer:
            "When it's open to the public or has more than 100 attendees, uses a City park, trail, street or facility, serves alcohol, has food trucks or outdoor amplified sound, or includes stages, tents, canopies or generators. Apply through eTRAKiT at least 30 days ahead, or 45 days with alcohol.",
        },
        {
          question: "Who handles park reservations in Littleton?",
          answer:
            "Most parks are run by South Suburban Parks and Recreation, which handles shelter reservations online and reviews special events. The City asks organizers of park events to complete South Suburban's request first and attach its approval to the City application.",
        },
        {
          question: "Can I bring a bounce house to a South Suburban park?",
          answer:
            "Yes, with conditions. Before the rental, South Suburban needs a $1 million certificate of insurance from the rental company naming the District. Inflatables that need water carry an extra fee, and staked inflatables need a utility locate request a week ahead.",
        },
        {
          question: "Does a tent need a fire permit in Littleton?",
          answer:
            "South Metro Fire Rescue requires permits for tents and membrane structures over 400 square feet, which means anything larger than a 20-by-20. Tents also count as a trigger for the City Event Permit, so check both before you order.",
        },
      ],
    },
  },
  {
    city: "Centennial",
    state: "Colorado",
    stateCode: "CO",
    slug: "centennial-co",
    county: "Arapahoe County",
    nearbyCities: ["littleton-co", "aurora-co", "parker-co", "denver-co", "englewood-co", "lone-tree-co", "greenwood-village-co"],
    metaDescription:
      "Plan event rentals in Centennial, CO: tables and chairs, tents, party and wedding rentals, inflatables and restrooms, plus Centennial Center Park rules, park district permits and block party closures.",
    heroSupportingCopy:
      "Compare event rental options for Centennial and the south Denver metro, from tables, chairs and tents to party rentals, inflatables, photo booths and restroom trailers for park gatherings, HOA events and backyard celebrations.",
    heroTagline:
      "Centennial is a contract city, so the rules for your event depend on who runs the ground you're on: the City's own Centennial Center Park, one of several park and recreation districts, or private property.",
    categoriesIntro:
      "Explore the rental categories Centennial hosts use most for park pavilion parties, HOA and neighborhood events, graduations, weddings and backyard celebrations.",
    localIntro: [
      "Centennial became a city on February 7, 2001, after 77 percent of voters approved incorporation, and it sits in Arapahoe County just south of Denver. It was built on a contract model: the City contracts for many services, the Arapahoe County Sheriff's Office provides public safety, and special districts provide services like fire protection. That structure carries over to event planning, because the permit you need depends on which agency controls the site.",
      "Parks are the clearest example. The City works with South Suburban Parks and Recreation, the Arapahoe County Recreation District, Trails Park and Recreation District and the Smoky Hill Metro District, and together they offer more than 100 parks, but the City owns only a few itself, including Centennial Center Park, Cherokee Trail Park and Parker Jordan Centennial Open Space. Before you book rentals for a neighborhood park, find out which district manages it and ask for its rules on shelters, tents, inflatables and sound.",
      "Centennial Center Park, the City's 15-acre park off Arapahoe Road next to the Civic Center, has been open since 2012 and has five reservable areas: the amphitheater, Bluff Pavilion, Coffee Shelter, Large Shelter and Plaza. The Bluff Pavilion holds up to 100 people, rents for a two-hour minimum and comes with nine picnic tables, electricity and two grills. Without a City permit, park rules prohibit tents larger than 25 square feet, inflatables, stages and platforms, vehicles in the park and amplified sound audible more than 25 feet away. Even with a permit, staking into the lawn or pavement isn't allowed; only above-ground tie-offs or weights the City approves, and the City can require a diagram controlling delivery, setup and placement.",
      "Private property and streets follow other rules. The City's Temporary Use Permit covers temporary uses of private property and temporary structures, and tents on its site plan need a Commercial Temporary or Accessory Structure Permit. For a block party, submit a street closure request at least three weeks ahead; barricades must meet federal (MUTCD) standards, and cars, cones and trash cans can't serve as barricades. The City notes that large tents may need a separate permit from the local fire district, and South Metro Fire Rescue, which serves Centennial, permits tents over 400 square feet.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Centennial",
      intro:
        "How Centennial hosts use rentals, from pavilion parties to neighborhood events.",
      items: [
        {
          title: "Bluff Pavilion & Shelter Parties",
          description:
            "The Bluff Pavilion's nine picnic tables seat only part of a 100-person group. Rent extra tables and chairs, plus serving and gift tables, and plan carry-in delivery, since vehicles can't enter Centennial Center Park without a permit.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Shade Without Big Tents",
          description:
            "Centennial Center Park allows shade awnings and umbrellas up to 25 square feet that leave with you. Anything larger needs a City permit and must be weighted rather than staked; in a district park or on private property, ask about the fire district's 400-square-foot line.",
          categorySlug: "tent-rentals",
        },
        {
          title: "HOA & Neighborhood Events",
          description:
            "HOA picnics and block parties often combine a street closure or district park with tables, canopies and games. Submit the City's street closure request three weeks ahead and line up MUTCD-compliant barricades before you finalize the rental order.",
          categorySlug: "party-rentals",
        },
        {
          title: "Bounce Houses & Kids' Parties",
          description:
            "Inflatables are prohibited at Centennial Center Park without a City permit, and district parks set their own approval and insurance rules. In a backyard, ask the provider about anchoring, power and the space each unit needs.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Amphitheater & Community Events",
          description:
            "The Centennial Center Park amphitheater is reservable for performances and larger gatherings. Stages, generators and sound beyond 25 feet need City approval, and the City notes that using the amphitheater's 800-amp electrical service requires a licensed electrician.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Photo Booths & Celebrations",
          description:
            "Graduation and anniversary parties often add a photo booth or backdrop. The Bluff Pavilion has electricity, but confirm outlet locations and keep cords off paths, and plan battery power where outlets aren't available.",
          categorySlug: "photo-booth-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Centennial",
      intro: "Centennial-specific details to settle before you book rentals.",
      items: [
        "Who manages the park: the City or one of its partner park and recreation districts",
        "At Centennial Center Park, a City permit for tents over 25 square feet, inflatables, stages and sound audible beyond 25 feet",
        "No staking at Centennial Center Park; only City-approved tie-offs or weights",
        "A City diagram for delivery, setup and placement, if the City requires one",
        "No vehicles in Centennial Center Park without a permit, so deliveries are carried in",
        "Bluff Pavilion capacity of 100, a two-hour minimum and nine picnic tables",
        "A separate alcohol permit with any park reservation that includes alcohol",
        "A Temporary Use Permit for temporary uses of private property, with tents on the site plan",
        "A block party street closure request three weeks ahead, with MUTCD-compliant barricades",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize City of Centennial pages on its parks, Centennial Center Park rules and administrative policy, park reservations, temporary use permits and block party street closures, plus South Metro Fire Rescue permit information. Confirm current requirements with the City, your park district and your rental provider.",
      closing:
        "For a pavilion or backyard party, see [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need). Planning a tent instead? Start with [what size tent you need](/resources/what-size-tent-do-i-need) and our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning), and for public events, see the [event restroom rental guide](/resources/event-restroom-rental-guide).",
    },
    checklist: {
      heading: "Centennial Event Rental Checklist",
      intro:
        "Pull these details together before you contact Centennial rental companies:",
      items: [
        "Park manager (City or district) or private address",
        "Guest count at the busiest point",
        "Pavilion or shelter reservation",
        "Permits for tents, inflatables, stages or sound",
        "Weights or tie-offs instead of stakes",
        "Carry-in route if vehicles aren't allowed",
        "Extra tables, chairs and linens",
        "Alcohol permit, if serving",
        "Street closure request and barricades",
        "Power: pavilion outlet, battery or approved generator",
      ],
    },
    faqs: {
      heading: "Centennial Event Rental FAQ",
      items: [
        {
          question: "Who manages my neighborhood park in Centennial?",
          answer:
            "It depends on the park. The City owns only a few, including Centennial Center Park, and works with South Suburban Parks and Recreation, the Arapahoe County Recreation District, Trails Park and Recreation District and the Smoky Hill Metro District for the rest. Reserve through the agency that manages the park and follow its rules.",
        },
        {
          question: "Can I put up a tent at Centennial Center Park?",
          answer:
            "Shade awnings and umbrellas up to 25 square feet are allowed if you remove them when you leave. Anything larger needs a City permit, and approved structures must use above-ground tie-offs or weights, since staking into the lawn or pavement isn't allowed.",
        },
        {
          question: "How many people fit at the Bluff Pavilion?",
          answer:
            "Up to 100. The reservation includes nine picnic tables, electricity and two grills, with a two-hour minimum, so larger groups usually add rented tables and chairs.",
        },
        {
          question: "Do I need a permit for a block party in Centennial?",
          answer:
            "If you're closing the street, yes. Submit a street closure request at least three weeks ahead. Barricades must meet MUTCD standards, emergency vehicles need access between closure points, and approvals are shared with the fire protection district and the Sheriff's Office.",
        },
        {
          question: "Can we serve alcohol at an event in Centennial?",
          answer:
            "At Centennial Center Park, alcohol needs a City permit, applied for with the reservation. A public event that serves alcohol needs a Special Event Permit, and Colorado law (C.R.S. 44-5-102) limits eligibility to organizations such as nonprofits and civic, religious, athletic and political groups.",
        },
      ],
    },
  },
  {
    city: "Westminster",
    state: "Colorado",
    stateCode: "CO",
    slug: "westminster-co",
    county: "Adams and Jefferson Counties",
    nearbyCities: ["thornton-co", "arvada-co", "boulder-co", "denver-co", "erie-co", "northglenn-co", "broomfield-co", "federal-heights-co"],
    metaDescription:
      "Plan event rentals in Westminster, CO: tables and chairs, tents, wedding rentals, restrooms and staging, plus the City's strict pavilion rules, Standley Lake permits and the 45-day special event permit.",
    heroSupportingCopy:
      "Compare event rental options for Westminster and the northwest Denver metro, from tables, chairs and tents to wedding rentals, restroom trailers, stages and sound for backyard parties, community events and lakeside gatherings.",
    heroTagline:
      "Westminster's park pavilions come with some of the metro's tightest rules, with no inflatables, no amplified music and no tent bigger than 10 by 10 feet, so larger celebrations usually move to private property or a special event permit.",
    categoriesIntro:
      "Explore the rental categories Westminster hosts use most for backyard parties, pavilion picnics, weddings, community events and gatherings near Standley Lake.",
    localIntro: [
      "Westminster sits between Denver and Boulder along the US 36 corridor and spans two counties: the City's own guidance places areas west of Sheridan Boulevard in Jefferson County and areas east of it in Adams County. The county line rarely changes a rental order, but applications sometimes ask for it, so note which side of Sheridan your site is on.",
      "City park pavilions are the most common small-event venue, and their rules shape the rental list. Reservations run 10 a.m. to 8 p.m., and capacities range from 30 people at the smallest pavilions to 200 at Squires Park. Inflatables, including jump castles, aren't allowed in any City park, amplified music isn't allowed, outside grills can't be brought in, and only tents 10 by 10 feet or smaller are permitted. Piñatas, confetti, glitter and water balloons are out too, vehicles can't be driven to pavilions, and pavilion restrooms close at 8 p.m. Beer and wine are allowed only with an alcohol permit, in cans or boxes, never glass.",
      "Larger and public events follow a different path. A Special Event – Temporary Use Permit is required when an event is open to the public, expects 25 or more people and uses City property, or when a public event at a business expands outdoors into a parking lot or onto adjacent property. Applications go in at least 45 days ahead. The site plan has to show every tent and canopy regardless of size, restrooms and whether they're accessible, trash and recycling, and parking for at least a third of attendees, and the written plan has to explain how the event will respond to extreme heat or cold, high winds, tornadoes, heavy rain or snow and lightning.",
      "Tents get their own review. The City's application flags tents over 400 square feet, or over 700 square feet combined, for a Westminster Fire Department permit and inspection, and the Fire Department's special event requirements keep generators outside tents and at least 20 feet from tent walls and other combustibles. For a lakeside gathering, Standley Lake Regional Park, a 3,000-acre park in unincorporated Jefferson County, uses its own Special Use Permit for private gatherings, with the application due at least 30 days ahead. Its lake supplies drinking water to Westminster, Thornton and Northglenn, so swimming and wading aren't allowed.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Westminster",
      intro:
        "How Westminster hosts use rentals, from pavilion picnics to backyard receptions.",
      items: [
        {
          title: "Pavilion Birthday & Graduation Parties",
          description:
            "Pavilion capacities run from 30 to 200 guests depending on the park, and the rental covers the pavilion area only. Rent extra tables and chairs for the overflow, and plan carry-in delivery, since vehicles can't be driven to pavilions.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Small Shade Tents Only",
          description:
            "In a City park, tents are capped at 10 by 10 feet. For anything larger, host on private property and ask the provider whether the tent crosses the Fire Department's 400-square-foot permit line.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Backyard Weddings & Receptions",
          description:
            "With no amplified music or large tents in City parks, receptions tend to land on private property, where the full kit applies: a tent, seating, linens, lighting and a [dance floor](/categories/dance-floor-rentals).",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Restrooms for Public Events",
          description:
            "The special event site plan has to show where restrooms go and whether they're gender-specific and accessible, and the written plan needs delivery and pickup times. Restroom trailers suit weddings and longer events on private property.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Community Events & Festivals",
          description:
            "Festivals, car shows and markets that draw 25 or more people to City property, or spill into a private parking lot, need the Special Event – Temporary Use Permit 45 days out. Stages, [sound and lighting](/categories/av-lighting-rentals) belong on the site plan.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Lakeside Gatherings at Standley Lake",
          description:
            "Private gatherings at Standley Lake go through the park's own Special Use Permit, due 30 days ahead. Ask the park which venues are available and what outside rentals it allows before you place an order.",
          categorySlug: "party-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Westminster",
      intro: "Westminster-specific details to settle before you book rentals.",
      items: [
        "Pavilion rules: no inflatables, no amplified music, no outside grills and no tents larger than 10 by 10 feet",
        "Fixed pavilion hours of 10 a.m. to 8 p.m., with restrooms closing at 8 p.m.",
        "Pavilion capacity, from 30 to 200 guests depending on the park",
        "No vehicles at pavilions, so deliveries are carried in from the parking lot",
        "A Special Event – Temporary Use Permit 45 days ahead for public events of 25 or more on City property",
        "A site plan showing every tent and canopy, restrooms, accessibility, trash and parking for a third of attendees",
        "A weather plan covering heat, cold, high winds, tornadoes, heavy rain or snow and lightning",
        "A Fire Department permit for tents over 400 square feet (or 700 combined), with generators 20 feet from tents",
        "A Standley Lake Special Use Permit, due 30 days ahead, for lakeside events",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Westminster's park pavilion and special event permit pages and application packet, Westminster Fire Department special event requirements and Standley Lake Regional Park pages. Confirm current requirements with the City and your rental provider.",
      closing:
        "For layout and seating counts, see [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need), and for public events, the [event restroom rental guide](/resources/event-restroom-rental-guide). Moving the party to a tent on private property? See [what size tent you need](/resources/what-size-tent-do-i-need) and the [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning), and for weddings, the [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist).",
    },
    checklist: {
      heading: "Westminster Event Rental Checklist",
      intro:
        "Pull these details together before you contact Westminster rental companies:",
      items: [
        "Park pavilion or private address",
        "Guest count vs. pavilion capacity",
        "Tent size (10 by 10 maximum in parks)",
        "Special Event – Temporary Use Permit, if public",
        "Site plan with tents, restrooms and parking",
        "Weather and lightning plan",
        "Fire Department permit for large tents",
        "Generator placement 20 feet from tents",
        "Alcohol permit (beer and wine only in parks)",
        "Seating, linens and serving tables",
      ],
    },
    faqs: {
      heading: "Westminster Event Rental FAQ",
      items: [
        {
          question: "Can I have a bounce house at a Westminster park?",
          answer:
            "No. The City says inflatables, including jump castles, aren't allowed in any City of Westminster park. Hold the party at home or another private property, and ask the provider about anchoring and power.",
        },
        {
          question: "Can I play music at a Westminster pavilion?",
          answer:
            "Amplified music isn't allowed in City parks under the pavilion rules. Plan acoustic entertainment, or move a DJ or band to a private venue.",
        },
        {
          question: "How big a tent can I put up in a Westminster park?",
          answer:
            "Tents 10 by 10 feet and smaller are permitted at pavilions. Larger tents belong on private property or in a permitted special event, and tents over 400 square feet need a Fire Department permit and inspection.",
        },
        {
          question: "When do Westminster pavilion reservations open?",
          answer:
            "Westminster rents pavilions by season, and reservations are made online through a household account. The City posts each season's dates and opening day on its Park Pavilions page; the 2026 rental season ran April 15 through September 30. Outside the rental season, pavilions are first come, first served.",
        },
        {
          question: "Do I need a permit for a public event in Westminster?",
          answer:
            "If it's open to the public, expects 25 or more people and uses City property, yes: a Special Event – Temporary Use Permit, submitted at least 45 days ahead. Public events that spill from a business into a parking lot or onto adjacent property need one too.",
        },
      ],
    },
  },
  {
    city: "Thornton",
    state: "Colorado",
    stateCode: "CO",
    slug: "thornton-co",
    county: "Adams County",
    nearbyCities: ["westminster-co", "denver-co", "erie-co", "northglenn-co", "commerce-city-co", "brighton-co", "hudson-co", "federal-heights-co"],
    metaDescription:
      "Plan event rentals in Thornton, CO: tables and chairs, tents, inflatables, stages and party rentals, plus Carpenter Park pavilion rules, the 10-by-10 canopy limit, temporary use permits and noise permits.",
    heroSupportingCopy:
      "Compare event rental options for Thornton and the north Denver metro, from tables, chairs and canopies to inflatables, stages, sound and restroom trailers for pavilion parties, community events and backyard celebrations.",
    heroTagline:
      "Thornton's city code draws a clear line for park parties: a pop-up canopy up to 10 by 10 feet is fine on natural turf during park hours, but larger tents and every bounce house need a permit.",
    categoriesIntro:
      "Explore the rental categories Thornton hosts use most for pavilion parties, family reunions, community events, graduations and backyard celebrations.",
    localIntro: [
      "Thornton stretches north from Denver through Adams County, and the City says it manages more than 2,500 acres of parks and open space and over 140 miles of trails. City Code sets general park hours of 6 a.m. to 10 p.m., and some parks post their own (Carpenter Park lists 6 a.m. to 11 p.m.), so check the hours for your park: delivery, the party and pickup all have to fit inside them unless the City authorizes otherwise.",
      "The park code is specific about rentals. No tent, shelter or structure can go up in a park without a permit from the Parks and Recreation director or a designee, with one exception: a temporary pop-up canopy no larger than 10 by 10 feet, used only for shade or protection from rain or wind, with stakes no longer than 8 inches, on natural turf during park hours. Inflatable bouncy houses, castles and slides need a permit, public address systems and other amplification need the director's written approval, and only authorized vehicles can drive or park on lawns, fields or sidewalks, so deliveries stop at the road or parking lot.",
      "Carpenter Park, at 3498 E. 112th Avenue, is the city's best-known party park. Its East Pavilion has five picnic tables seating 40, with a maximum capacity of 50 and two outlets, and the West Pavilion has 13 picnic tables seating 100 and three outlets. Pavilions rent all day from April 1 to October 31, gas grills are allowed on the cement only, and beer needs an alcohol permit that takes two weeks. A DJ or any amplified sound requires renting both pavilions and getting a free noise permit five days ahead. The park's Harley Brown Amphitheater seats up to 500, and pavilion reservations are also required at Cherry Park, Community Park, Woodglen-Brookshire Park and Yorkborough Park.",
      "Public events and temporary uses on private property go through a Temporary Use Permit, which the City says typically takes 7 to 10 calendar days once complete. The application needs a letter of intent, landowner authorization and a scaled site plan showing tents, fencing, barricades, distances to property lines and streets, entrances and emergency access. The City's checklist lists separate permits that often ride along: the Fire Department for tents over 400 square feet or canopies over 700 square feet, the Sales Tax Department for inflatable devices, the City Clerk for amplified sound and liquor, and Adams County Health for food.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Thornton",
      intro:
        "How Thornton hosts use rentals, from pavilion parties to community events.",
      items: [
        {
          title: "Carpenter Park Pavilion Parties",
          description:
            "The West Pavilion's 13 picnic tables seat about 100 and the East Pavilion's five seat 40, so a bigger guest list needs rented tables and chairs. Add serving and cake tables, and plan carry-in delivery from the parking area.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Canopies Within the 10-by-10 Rule",
          description:
            "A 10-by-10 pop-up with stakes no longer than 8 inches can go on natural turf without a permit. Anything larger needs the director's permit in a park, and tents over 400 square feet go to the Fire Department.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses With a Permit",
          description:
            "Bouncy houses, castles and slides need a permit in any Thornton park. Ask your provider how the unit is anchored, whether it needs a generator and what wind limits they follow before you apply.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "DJs, Speakers & Noise Permits",
          description:
            "At Carpenter Park, any DJ or amplified sound means renting both pavilions and getting a free noise permit five days ahead. In other parks, amplification needs the director's written approval.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Community Events & Concerts",
          description:
            "The Harley Brown Amphitheater seats up to 500. For events on open lawns or private lots, a stage, [restroom trailers](/categories/restroom-trailer-rentals) and fencing all go on the Temporary Use Permit site plan.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Family Reunions & Backyard Parties",
          description:
            "Reunions and summer birthdays in Thornton backyards often combine a canopy, tables, a [photo booth](/categories/photo-booth-rentals) and games. Private property allows more room to grow, but ask the provider whether a large tent needs a Fire Department permit.",
          categorySlug: "party-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Thornton",
      intro: "Thornton-specific details to settle before you book rentals.",
      items: [
        "No tents or structures in parks without the director's permit, except pop-ups up to 10 by 10 feet with stakes of 8 inches or less",
        "A permit for any bouncy house, castle or slide in a park",
        "The director's written approval for amplification in parks",
        "Posted park hours (6 a.m. to 10 p.m. under City Code) for delivery, setup and pickup",
        "No driving or parking on lawns, fields or sidewalks",
        "At Carpenter Park, both pavilions plus a free noise permit (five days) for any DJ or amplified sound",
        "At Carpenter Park, beer only with an alcohol permit (two weeks), no glass, and gas grills on cement only",
        "A Temporary Use Permit (typically 7 to 10 days) with a scaled site plan for public events and temporary uses",
        "Fire Department review for tents over 400 square feet or canopies over 700 square feet",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the Thornton City Code's park rules, the City's park, Carpenter Park and pavilion reservation pages, and its Temporary Use Permit checklist. Confirm current requirements with Thornton Parks and Recreation, City planning staff and your rental provider.",
      closing:
        "Counting picnic tables against a guest list? See [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need). For tent sizing past the 10-by-10 rule, see [what size tent you need](/resources/what-size-tent-do-i-need) and our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning), and for community events, the [event restroom rental guide](/resources/event-restroom-rental-guide).",
    },
    checklist: {
      heading: "Thornton Event Rental Checklist",
      intro:
        "Pull these details together before you contact Thornton rental companies:",
      items: [
        "Park and pavilion, or private address",
        "Guest count vs. pavilion seating",
        "Canopy size (10 by 10 or a permit)",
        "Inflatable permit",
        "Noise permit or amplification approval",
        "Alcohol permit, if serving beer",
        "Temporary Use Permit and site plan",
        "Fire Department review for large tents",
        "Delivery route that stays off the lawn",
        "Setup and pickup inside park hours",
      ],
    },
    faqs: {
      heading: "Thornton Event Rental FAQ",
      items: [
        {
          question:
            "Can I put up a canopy at a Thornton park without a permit?",
          answer:
            "Yes, if it's a temporary pop-up canopy no larger than 10 by 10 feet, used for shade or protection from rain or wind, with stakes no longer than 8 inches, on natural turf during park hours. Larger tents and other structures need a permit from the Parks and Recreation director.",
        },
        {
          question: "Do I need a permit for a bounce house in Thornton?",
          answer:
            "In a City park, yes. The City Code prohibits inflatable bouncy houses, castles, slides and similar inflatables without a permit from the director or a designee. For public events, the City's Temporary Use Permit checklist also routes inflatable devices to the Sales Tax Department.",
        },
        {
          question: "Can I have a DJ at Carpenter Park?",
          answer:
            "Yes, with conditions. The City requires renting both pavilions and getting a noise permit, which is free and takes five days to process, for a DJ or any amplified sound.",
        },
        {
          question: "How many people fit at Carpenter Park's pavilions?",
          answer:
            "The West Pavilion has 13 picnic tables seating 100. The East Pavilion has five tables seating 40, with a maximum capacity of 50. Both rent all day from April 1 to October 31.",
        },
        {
          question: "How long does a Thornton Temporary Use Permit take?",
          answer:
            "The City lists a typical processing time of 7 to 10 calendar days after a complete application, and incomplete applications aren't accepted. Allow more time for related permits; special event liquor permit applications, for example, are due at least 45 days ahead.",
        },
      ],
    },
  },
  {
    city: "Parker",
    state: "Colorado",
    stateCode: "CO",
    slug: "parker-co",
    county: "Douglas County",
    nearbyCities: ["castle-rock-co", "centennial-co", "aurora-co", "littleton-co", "lone-tree-co", "castle-pines-co"],
    metaDescription:
      "Plan event rentals in Parker, CO: tents, tables and chairs, inflatables, stages and restrooms, plus the Town's 10-by-10 tent trigger, community event permits, O'Brien Park limits and no-stake setups.",
    heroSupportingCopy:
      "Compare event rental options for Parker and northern Douglas County, from tents, tables and chairs to inflatables, stages, sound and restroom units for park parties, downtown events and backyard celebrations.",
    heroTagline:
      "In Parker, the size of your tent can change the paperwork: add a tent bigger than 10 by 10 feet, a generator, a stage or a large inflatable to a park rental, and it becomes a General Event that takes 45 to 60 days.",
    categoriesIntro:
      "Explore the rental categories Parker hosts use most for park parties, downtown events, graduations, weddings and backyard celebrations.",
    localIntro: [
      "Parker is a Douglas County town southeast of Denver, with its downtown along Mainstreet and a Parks and Recreation department that rents shelters, fields and downtown parks directly. The Town says most of its parks can support events of up to 100 people; O'Brien Park and Salisbury Park handle larger crowds, Discovery Park has a bandshell for performances, and Salisbury, Bar CCC and Tallman Meadow work for events that use trails.",
      "Park rentals come in levels. A basic shelter or field rental covers a simple party, with requests at least 72 hours ahead. A General Event permit, with 45 to 60 days for approval, applies when a rental adds tents larger than 10 by 10 feet, generators, barricades, stages or inflatables over 400 square feet, or needs Town electricity or water, vendors or security. A Community Event permit, with 60 days for approval, applies to road or public parking lot closures, alcohol on public property, outdoor events of 100 or more people on public property, and 1,000 or more on private property. Applications for January–June events open November 1, and for July–December events, February 15.",
      "Town property has its own setup rules. Tents and inflatables can't be staked without approval from Parks and Recreation, because stakes can damage irrigation, so plan on weights; most parks have water for filling water weights, available for a one-time fee. Portable toilets must sit on pavement, not turf or plant beds, and the Town can require additional restrooms for larger events. Some shelters have outlets, but the Town says electricity is never guaranteed, so a generator is the safer plan when power matters. Any structure over 400 square feet needs vendor specifications and hold-down details plus a separate Building Division permit.",
      "Downtown is the busiest setting. O'Brien Park doesn't allow full-park rentals between Memorial Day and Labor Day, and the Town notes that new event requests there between May and September may not be approved. A Mainstreet closure makes an event Tier 3, the same tier as events of 3,000 or more people, and community events can't be marketed until the Town grants concept approval at its monthly staff review. Afternoon storms are part of the plan too: the National Weather Service says no place outside is safe when thunderstorms are in the area, and a tent isn't a lightning shelter.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Parker",
      intro:
        "How Parker hosts use rentals, from shelter parties to downtown events.",
      items: [
        {
          title: "Shelter & Pavilion Parties",
          description:
            "Park shelters need at least 72 hours' notice, and the rental time has to include setup and teardown. Rent the tables, chairs and linens you need beyond what's at the shelter, and keep tents to 10 by 10 or smaller to stay a simple rental.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Tents Larger Than 10 by 10",
          description:
            "A tent bigger than 10 by 10 feet turns a park rental into a General Event, and anything over 400 square feet also needs a Building Division permit. Ask the provider for dimensions, specifications and a weighted hold-down plan.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses & Kids' Events",
          description:
            "Inflatables over 400 square feet trigger a General Event permit and Building Division review, and every inflatable on Town property needs weights unless Parks approves staking. List any inflatable on the rental application.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Performances at Discovery Park",
          description:
            "Discovery Park's bandshell is built for performances. Add [sound and lighting](/categories/av-lighting-rentals) as needed, plan on a generator since Town power isn't guaranteed, and remember that generators and stages count toward a General Event permit.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Restrooms on Pavement",
          description:
            "Portable toilets go on a parking lot or walk, never on turf or plant beds, and the Town can require extra units for larger events. If you're counting on park restrooms, confirm with the Town that they'll be open and stocked.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Weddings & Backyard Celebrations",
          description:
            "On private property, the Community Event permit only applies at 1,000 or more people outdoors, so most receptions come down to the rental order: a tent, seating, a [dance floor](/categories/dance-floor-rentals), lighting and restrooms. Ask whether a large tent needs a Town building permit.",
          categorySlug: "wedding-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Parker",
      intro: "Parker-specific details to settle before you book rentals.",
      items: [
        "Shelter rental requests at least 72 hours ahead, with setup and teardown inside the rental time",
        "A General Event permit (45 to 60 days) for tents over 10 by 10 feet, generators, stages, barricades or inflatables over 400 square feet",
        "A Community Event permit (60 days) for road closures, alcohol on public property, or 100 or more people outdoors on public property",
        "A separate Building Division permit for structures over 400 square feet",
        "No staking on Town property without Parks approval; weights instead",
        "Portable toilets on pavement only, plus extra restrooms if the Town requires them",
        "Electricity that isn't guaranteed, even where outlets exist",
        "No full-park O'Brien Park rentals from Memorial Day to Labor Day",
        "Concept approval before marketing a community event",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize Parker Parks and Recreation's event hosting and park rental pages, the Town of Parker's community event permit page and National Weather Service lightning guidance. Confirm current requirements with the Town's event staff, Parks and Recreation and your rental provider.",
      closing:
        "Sizing a tent around Parker's 10-by-10 and 400-square-foot lines? See [what size tent you need](/resources/what-size-tent-do-i-need) and our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning). For restroom placement and counts, see the [event restroom rental guide](/resources/event-restroom-rental-guide), and for seating, [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need).",
    },
    checklist: {
      heading: "Parker Event Rental Checklist",
      intro:
        "Pull these details together before you contact Parker rental companies:",
      items: [
        "Park, shelter or private address",
        "Guest count at the busiest point",
        "Basic rental, General Event or Community Event permit",
        "Tent sizes and a weighted hold-down plan",
        "Building Division permit for anything over 400 square feet",
        "Water for weights",
        "Generator for reliable power",
        "Portable toilets placed on pavement",
        "Site map with tents, inflatables, stages and restrooms",
        "Vendor list and insurance certificates",
      ],
    },
    faqs: {
      heading: "Parker Event Rental FAQ",
      items: [
        {
          question: "What makes a Parker park rental a General Event?",
          answer:
            "Adding tents larger than 10 by 10 feet, generators, barricades, stages or inflatables over 400 square feet, or needing Town electricity or water, vendors or security. General Event permits take 45 to 60 days for approval.",
        },
        {
          question: "Can I stake a tent in a Parker park?",
          answer:
            "Not without prior approval from Parks and Recreation, because stakes can damage irrigation lines. Plan on weights instead; most parks have water for filling water weights, available for a one-time fee.",
        },
        {
          question: "Can I rent all of O'Brien Park for a summer event?",
          answer:
            "Full-park rentals aren't permitted between Memorial Day and Labor Day, and the Town notes that new event requests at O'Brien Park between May and September may not be approved. Salisbury Park and Discovery Park are alternatives for larger or performance events.",
        },
        {
          question: "Where can portable toilets go at a Parker park event?",
          answer:
            "On pavement, such as a parking lot or walk, never on turf or in plant beds. The Town can require additional restrooms based on event size, so ask about ratios when you apply.",
        },
        {
          question: "When can I apply for a Parker community event permit?",
          answer:
            "For events from January through June, applications open November 1; for July through December, they open February 15. Allow at least 60 days for approval, and don't promote the event until it has concept approval.",
        },
      ],
    },
  },
  {
    city: "Windsor",
    state: "Colorado",
    stateCode: "CO",
    slug: "windsor-co",
    county: "Weld and Larimer Counties",
    nearbyCities: ["fort-collins-co", "greeley-co", "loveland-co", "johnstown-co", "severance-co", "timnath-co", "wellington-co", "evans-co", "eaton-co"],
    metaDescription:
      "Plan event rentals in Windsor, CO: tents, tables and chairs, wedding and party rentals, inflatables and restrooms, plus the Town's 90-day Special Activities Permit, park tent rules and Windsor Lake limits.",
    heroSupportingCopy:
      "Compare event rental options for Windsor and the Weld–Larimer county line, from tents, tables and chairs to inflatables, staging, sound and restroom trailers for backyard parties, park shelter gatherings and community events.",
    heroTagline:
      "Windsor gives event planners a long runway and a few firm rules: Special Activities applications are due 90 days out, a tent larger than 10 by 10 is a permit trigger, and the Town's park rules don't allow tents after 6 p.m.",
    categoriesIntro:
      "Explore the rental categories Windsor hosts use most for backyard graduations, park shelter parties, Boardwalk Park gatherings, company picnics and weddings on private property.",
    localIntro: [
      "Windsor sits on the plains between Fort Collins and Greeley, and the Town straddles the Weld–Larimer county line, so parcel records and county services depend on which side of town you're on. On Town property, event planning starts early: every Special Activities application is due 90 days before the event, and the Town's Special Activity Guidelines charge a per-day late fine on applications submitted after that window, so treat 90 days as the real deadline. Submitting holds a spot on the events calendar, but the event isn't approved until every form and fee is in and the Special Event Coordinator issues the permit.",
      "The Town's permit checklist doubles as a rental planning tool. A Special Activities Permit is likely needed if you expect 100 or more people, alcohol will be consumed or sold, vendors will sell goods or services, amplified sound goes beyond a small personal speaker for announcements, a street or alley closes, the event affects public use of a park, or you're bringing temporary structures such as tents larger than 10 by 10, bleachers, inflatables or stages. If none of those apply, a regular shelter reservation is usually the route. Parks are public space and can't be blocked off; only shelters can be reserved for private use.",
      "Windsor's park rules shape the order. Parks are open 5 a.m. to 10 p.m., but tents and portable shelters aren't allowed after 6 p.m., so an evening party in a park relies on the shelter rather than a rented canopy. Glass containers and portable charcoal grills are prohibited, and gas grills are limited to 200 square inches with 1-pound cylinders unless staff agree otherwise. Ground stakes 12 inches or longer require line locates so irrigation isn't damaged, and the event site plan has to show every tent and canopy, portable restroom, generator and PA system, the direction of each speaker, and a 20-foot emergency access lane.",
      "Windsor Severance Fire Rescue requires a permit for tents larger than 600 square feet and canopies larger than 900 square feet; smaller ones skip the permit but still have to meet the district's safety rules. Open-flame cooking isn't allowed under any tent, generators must sit at least 20 feet from tents, and outdoor propane heaters must be secured to the ground and kept 20 feet from combustible materials. Permitted park events need restrooms beyond the park's own, including at least one ADA portable unit for public events. Windsor Lake is mainly for boating and drop-in use, and events that close the lake are limited to athletic events booked before February 1, so a lakeside gathering is planned around Boardwalk Park's shelters, Band Shell and Market Pavilion instead.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Windsor",
      intro:
        "How Windsor hosts use rentals, from park shelters to backyard receptions.",
      items: [
        {
          title: "Shelter Parties Under 100 Guests",
          description:
            "Below 100 guests, with no alcohol, vendors, amplified sound or large structures, a shelter reservation is usually enough. The rest of the park stays public, so size extra tables and chairs to fit the shelter area rather than spreading across the lawn.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Tents and the 6 p.m. Rule",
          description:
            "In Town parks, a tent larger than 10 by 10 is a permit trigger, and tents have to come down by 6 p.m. Schedule setup and teardown inside the daytime window. Anything larger than a 20-by-30, which is exactly 600 square feet, also needs a Windsor Severance Fire Rescue permit.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses at Park Events",
          description:
            "The Town lists blow-up structures among the temporary structures that trigger a Special Activities Permit. If the unit uses ground stakes 12 inches or longer, line locates come first, so ask the provider how it anchors and weights the inflatable.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Backyard Graduations & Weddings",
          description:
            "The Town's Community Impact application covers events held mostly on private property that affect major roadways and the wider community. A typical backyard reception isn't in that category, so the planning is about the yard: tent size, seating, a [dance floor](/categories/dance-floor-rentals) and where the generator goes.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Stages and Amplified Sound",
          description:
            "A stage, or amplified sound beyond a small announcement speaker, puts an event into the Special Activities process, and the site plan has to show the PA and the direction of every speaker. Plan [sound and lighting](/categories/av-lighting-rentals) with the provider before you draw the plan.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Restrooms for Park Events",
          description:
            "Permitted park events need added restrooms that guests can reach from trails or the parking lot, and public events need at least one ADA portable unit. The Town's chart scales with attendance and hours, starting at two units for 100 to 500 people over a six-hour event.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Windsor",
      intro: "Windsor-specific details to settle before you book rentals.",
      items: [
        "Special Activities applications due 90 days before the event",
        "Permit triggers: 100 or more people, alcohol, vendors, amplified sound, street closures, or tents over 10 by 10, inflatables, bleachers or stages",
        "Only shelters can be reserved; the rest of the park stays open to the public",
        "No tents or portable shelters in parks after 6 p.m., and parks close at 10 p.m.",
        "Line locates before using ground stakes 12 inches or longer",
        "A Windsor Severance Fire Rescue permit for tents over 600 square feet or canopies over 900 square feet",
        "No open-flame cooking under tents, and generators at least 20 feet from tents",
        "A site plan showing tents, restrooms, generators, speakers and a 20-foot emergency lane",
        "Added restrooms for park events, including an ADA unit for public events",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the Town of Windsor's Special Activity Guidelines (effective January 1, 2026), its Special Activities, Parks and Special Event Liquor Permit pages, and the Windsor Severance Fire Rescue tent requirements the Town publishes. Confirm current requirements with the Town and your rental provider.",
      closing:
        "Sizing a tent for a park or backyard? See [what size tent you need](/resources/what-size-tent-do-i-need) and our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning). For kids' parties, see the [bounce house and party rental guide](/resources/colorado-inflatable-and-party-rental-guide), and for public events, the [event restroom rental guide](/resources/event-restroom-rental-guide).",
    },
    checklist: {
      heading: "Windsor Event Rental Checklist",
      intro:
        "Pull these details together before you contact Windsor rental companies:",
      items: [
        "Exact address and which county it's in",
        "Guest count at the busiest point",
        "Which Special Activities triggers apply",
        "Application submitted 90 days out",
        "Shelter reservation, if no permit is needed",
        "Tent sizes and the 6 p.m. park cutoff",
        "Stake length and line locates",
        "Fire permit for tents over 600 square feet",
        "Restroom count and an ADA unit",
        "Generator, speaker and heater locations",
      ],
    },
    faqs: {
      heading: "Windsor Event Rental FAQ",
      items: [
        {
          question: "How far ahead do I apply for an event permit in Windsor?",
          answer:
            "The Town requires Special Activities applications 90 days before the event, and its Special Activity Guidelines charge a per-day late fine on applications submitted after that window. Submitting holds a spot on the calendar, but the event isn't approved until all forms and fees are in and the permit is issued.",
        },
        {
          question: "Do I need a permit for a party at a Windsor park shelter?",
          answer:
            "Not always. If you'll have fewer than 100 people, no alcohol, vendors or amplified sound, and no tents larger than 10 by 10, inflatables or stages, the Town says you can likely follow the shelter rental steps. Shelters are the only part of a park that can be reserved.",
        },
        {
          question:
            "Can a tent stay up for an evening party in a Windsor park?",
          answer:
            "No. The Town's park rules prohibit tents and portable shelters after 6 p.m., even though parks are open until 10 p.m. Plan evening gatherings around the shelter, or hold a tented event on private property.",
        },
        {
          question: "When does a tent need a fire permit in Windsor?",
          answer:
            "Windsor Severance Fire Rescue requires a permit for tents and membrane structures over 600 square feet and canopies over 900 square feet. Smaller ones don't need a separate permit but still have to meet the district's safety requirements, and open-flame cooking isn't allowed under any tent.",
        },
        {
          question: "Can alcohol be served at a Windsor park event?",
          answer:
            "Full-strength beer and wine are permitted in Town parks, but alcohol can't be sold without a Special Event Liquor Permit, which only nonprofits can apply for and which the Town Clerk wants 90 days ahead. Alcohol at an event is also on the Town's list of Special Activities Permit triggers.",
        },
      ],
    },
  },
  {
    city: "Longmont",
    state: "Colorado",
    stateCode: "CO",
    slug: "longmont-co",
    county: "Boulder and Weld Counties",
    nearbyCities: ["berthoud-co", "erie-co", "boulder-co", "loveland-co", "estes-park-co", "frederick-co", "firestone-co", "mead-co", "lyons-co"],
    metaDescription:
      "Plan event rentals in Longmont, CO: tents, tables and chairs, party and wedding rentals, bounce houses, staging and sound, plus the 12-by-12 tent trigger, park shelter rules and the City's 45-day event permit.",
    heroSupportingCopy:
      "Compare event rental options for Longmont and the St. Vrain Valley, from tents, tables and chairs to inflatables, staging, sound and restroom trailers for park shelter parties, backyard celebrations and public events.",
    heroTagline:
      "In a Longmont park, anything bigger than a single 12-by-12 pop-up, a bounce house or sound that carries more than 25 feet turns a shelter rental into a Special Event on Public Property permit.",
    categoriesIntro:
      "Explore the rental categories Longmont hosts use most for park shelter birthdays, backyard graduations, weddings, reunions and public events.",
    localIntro: [
      "Longmont sits at 4,979 feet on the northern Front Range, in Boulder and Weld counties, with more than 1,500 acres of parks and open space, according to the City. Many gatherings start at a City park shelter, and the shelter rules decide a lot about the rental order. A reservation covers the shelter only, not exclusive use of the park or its restrooms. Events lasting more than two hours need a shelter reservation, fee-required reservations run April through October, and reservations for the coming weekend stop at noon on Thursday. Every renter signs an agreement confirming no alcohol, and no live music or amplified sound without a Special Event on Public Property permit.",
      "That permit, also called a Use of Public Places permit, is required on public property when an event has alcohol, closes or blocks pedestrian, bike or vehicle traffic, sets up anything larger than a single 12-by-12 pop-up tent, invites the public and charges admission, has amplified sound audible more than 25 feet from the source, includes a bounce house or another higher-risk activity such as a climbing wall, or sells goods. Applications go through the City's eProval portal at least 45 days ahead, with a site plan, proof of the park reservation and a certificate of insurance with a $1 million combined single limit naming the City as additional insured. Block parties on neighborhood streets use a separate application, due 15 days ahead with signatures from impacted neighbors.",
      "The City spells out bounce house rules in detail. Inflatables are allowed in parks only with the special event permit, must be secured with sandbags or stakes no longer than 6 inches (longer stakes need an 811 utility locate at least a week ahead), and need a generator rather than the shelter's outlets. Water inflatables aren't allowed, and the insurance certificate has to cover the bounce house; the City notes that some vendors supply that coverage. Photographers and other businesses working in parks need a separate Commercial Use permit, and drones aren't allowed in City parks or open spaces.",
      "Events on private property follow different rules. The City says they may need a Temporary Use Special Event Permit through Planning and Development Services, events with alcohol service or sales to the public need approval from the Local Licensing Authority, and every event has to comply with the noise code, which has no permit for excessive noise. Summer heat matters here too: NOAA's 1991–2020 normals for the Longmont 2 ESE station put the average July high at 90.8°F, so shade and water belong in the plan for afternoon events.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Longmont",
      intro: "Common Longmont setups and the City rules that come with them.",
      items: [
        {
          title: "Park Shelter Birthdays",
          description:
            "Rented tables and chairs add overflow seating, a serving table and a cake table at a shelter. Book early in the week, since weekend reservations close Thursday at noon, and remember the rest of the park stays public.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Bounce Houses With a Permit",
          description:
            "A bounce house in a Longmont park needs the Special Event on Public Property permit, sandbags or stakes no longer than 6 inches, a generator and insurance naming the City. Ask the provider whether its policy meets the City's requirement and whether it brings the generator.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Tents Bigger Than a Pop-Up",
          description:
            "A single 12-by-12 pop-up works under a shelter reservation, but anything larger triggers the 45-day permit. For a 20-by-20 or bigger, start the eProval application when you book the tent and put it on the site plan.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Backyard Graduations & Weddings",
          description:
            "Private property skips the park permit, but the City may still require a Temporary Use Special Event Permit, and the noise code applies with no permit to exceed it. Point the [DJ's speakers](/categories/av-lighting-rentals) away from neighbors and set an end time.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Public Events and Stages",
          description:
            "Admission charges, vendor sales, or amplified sound over 80 decibels that carries more than 25 feet all point to the Use of Public Places permit. The stage, sound system, restrooms and entries and exits all belong on the site plan.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Restrooms Beyond the Park's",
          description:
            "Shelter renters don't get exclusive use of park restrooms, and the City's winter shelter reservations are fee-free because restrooms are winterized. For larger groups or cold-season events, plan portable units or a restroom trailer.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Longmont",
      intro: "Longmont-specific details to settle before you book rentals.",
      items: [
        "A shelter reservation for park events over two hours, with weekend bookings closing Thursday at noon",
        "No alcohol, live music or amplified sound at a shelter without a special event permit",
        "A Special Event on Public Property permit for tents larger than a single 12-by-12, bounce houses, admission, sales or street closures",
        "eProval applications at least 45 days ahead, with a site plan and proof of the park reservation",
        "A $1 million certificate of insurance naming the City, including bounce house coverage",
        "Sandbags or 6-inch stakes for inflatables, an 811 locate a week ahead for longer stakes, and a generator",
        "A Liquor Special Event Permit for qualifying nonprofits, which the City Clerk asks for 60 days ahead",
        "A possible Temporary Use Special Event Permit for private-property events, and the noise code everywhere",
        "A Commercial Use permit for photographers in parks, and no drones",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize City of Longmont City Clerk special event, Park Shelter Reservations and Permits, Commercial Use and eProval pages, the City's About Longmont page and NOAA climate normals. Confirm current requirements with the City and your rental provider.",
      closing:
        "Booking a bounce house? Start with our [bounce house and party rental guide](/resources/colorado-inflatable-and-party-rental-guide). For tents, see [what size tent you need](/resources/what-size-tent-do-i-need), and for public events with a stage or DJ, the [stage, sound and lighting rental guide](/resources/colorado-stage-av-lighting-rental-guide).",
    },
    checklist: {
      heading: "Longmont Event Rental Checklist",
      intro:
        "Pull these details together before you contact Longmont rental companies:",
      items: [
        "Exact address and whether it's City property",
        "Guest count and event length",
        "Shelter reservation and proof of booking",
        "Tent sizes compared with a 12-by-12",
        "Bounce house anchoring, generator and insurance",
        "Sound plan and speaker direction",
        "eProval application 45 days out",
        "Certificate of insurance naming the City",
        "Restrooms if park facilities won't cover it",
        "Shade and water for summer heat",
      ],
    },
    faqs: {
      heading: "Longmont Event Rental FAQ",
      items: [
        {
          question:
            "Do I need a permit for a party at a Longmont park shelter?",
          answer:
            "A shelter reservation is required for events over two hours. You also need a Special Event on Public Property permit if you'll have alcohol, a tent larger than a single 12-by-12 pop-up, a bounce house, amplified sound audible beyond 25 feet, sales or admission.",
        },
        {
          question: "Can I have a bounce house in a Longmont park?",
          answer:
            "Yes, with the special event permit. The City requires sandbags or stakes no longer than 6 inches, a generator instead of shelter outlets, no water inflatables, and a $1 million certificate of insurance naming the City that covers the inflatable.",
        },
        {
          question:
            "How far ahead do I apply for a Longmont special event permit?",
          answer:
            "Submit the Use of Public Places application through eProval at least 45 days before the event. Reserve the park first, because proof of the reservation is part of the application. Block party applications are due 15 days ahead.",
        },
        {
          question: "Can I serve alcohol at a Longmont park shelter?",
          answer:
            "Not under a standard shelter reservation, which confirms no alcohol use. Alcohol on City property needs the special event permit, and Liquor Special Event Permits are limited to qualifying nonprofits and political candidates.",
        },
        {
          question: "Do backyard parties in Longmont need a permit?",
          answer:
            "The City says private-property events may need a Temporary Use Special Event Permit from Planning and Development Services, and events with alcohol service or sales to the public need liquor approval. The noise code applies to every event, and there's no permit to exceed it.",
        },
      ],
    },
  },
  {
    city: "Estes Park",
    state: "Colorado",
    stateCode: "CO",
    slug: "estes-park-co",
    county: "Larimer County",
    nearbyCities: ["loveland-co", "longmont-co", "lyons-co", "nederland-co"],
    metaDescription:
      "Plan event rentals in Estes Park, CO: wedding tents, tables and chairs, dance floors, restroom trailers and lighting, plus Rocky Mountain National Park ceremony limits, Town venue permits and Larimer County rules.",
    heroSupportingCopy:
      "Compare event rental options for Estes Park and the Estes Valley, from tents, tables and chairs to dance floors, restroom trailers, staging and lighting for mountain weddings, reunions and Town events.",
    heroTagline:
      "Many Estes Park weddings pair a small ceremony in Rocky Mountain National Park with a reception somewhere else, because the park's ceremony sites don't allow tables, tents or generators. The reception is where the rentals go.",
    categoriesIntro:
      "Explore the rental categories Estes Park hosts use most for mountain weddings and receptions, family reunions, retreats and Town events.",
    localIntro: [
      "Estes Park sits at 7,522 feet at the eastern edge of Rocky Mountain National Park, which surrounds the town on three sides, according to Visit Estes Park. That setting draws couples, and the park's rules shape how weddings here are planned. Every ceremony in the park needs a Special Use Permit for a designated site, and the largest group allowed at any site is 30 people, counting the couple, guests, officiant and photographer. Ceremonies are limited to two hours including setup, the permit prohibits or restricts decorations, altars, tables, tents, floral displays and generators, and only a few chairs are allowed for guests who can't stand. Amplified music isn't permitted.",
      "The park says that for a large, exclusive or decorated celebration, there are locations outside the park that can accommodate it. Lily Lake Southside Picnic Area is the only park site that can host a picnic or simple food reception, with a separate permit and no tents, bands, food trucks or loud music. So receptions move to private venues, lodges, ranches and rented land in the Estes Valley, and that's where tents, seating, dance floors, heaters and restrooms come in. The Town runs O'Connor Pavilion, a seasonal site five miles west of downtown that backs up to the national park, with a covered, open-sided pavilion seating 140, a 350-person maximum, two ceremony meadows, electricity in the reception area, vault restrooms and no grilling.",
      "In town, events in Bond Park, Performance Park, George Hix Riverside Plaza and on Town streets need a Town special event permit. Applications are due 120 days ahead for new events and 60 days for returning ones, review takes at least two weeks, and new events in Bond Park need Town Board approval. Outside town limits, Larimer County requires a Private Land Special Event permit when overall attendance on a property is expected to exceed 40 people; the process starts with an email to the County's special events staff and a pre-application meeting, and review can take 30 to 60 days. Tent and fire code questions go to the Estes Valley Fire Protection District, which enforces the 2021 International Fire Code in the Town and the surrounding valley.",
      "Evenings are the weather factor most planners underestimate. NOAA's 1991–2020 normals for the Estes Park 3 SSE station put the average July high at 80.2°F and the average July low at 48.2°F, and September lows average 39.2°F, so a reception that runs past sunset needs heaters, sidewalls and a place to warm up even in midsummer. The National Weather Service says there's no safe place outside when thunderstorms are in the area, so plan a building or hard-topped vehicles guests can reach. Fall brings golden aspens and the elk rut, when bulls call and spar, so give wildlife room and keep food covered.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Estes Park",
      intro:
        "How Estes Park events use rentals, from mountain receptions to Town festivals.",
      items: [
        {
          title: "Receptions After a Park Ceremony",
          description:
            "The ceremony in the park stays simple, so the reception carries the rentals: seating, linens, a [dance floor](/categories/dance-floor-rentals), lighting and often a tent sized for the full guest count, including guests who couldn't attend a 30-person ceremony.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Mountain Meadow Tents",
          description:
            "Meadow and ranch sites need a tent anchored for mountain wind and storms. Ask how the provider stakes or ballasts the tent, whether sidewalls are included, and who handles any Estes Valley Fire Protection District review.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Power for Lighting and Sound",
          description:
            "Rustic sites often have limited power; O'Connor Pavilion has electricity in the reception area only. Ask how [lighting and sound](/categories/av-lighting-rentals) will be powered, and where a generator would sit if one is needed.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Restrooms for Rustic Venues",
          description:
            "Mountain venues may have vault restrooms or none at all. A restroom trailer suits a wedding crowd, and an accessible unit belongs on firm, level ground near the reception rather than across a meadow.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Reunions and Retreats",
          description:
            "Family reunions and group retreats often pair a pavilion or lodge with extra seating. O'Connor Pavilion's picnic tables seat 140, so a larger group needs rented tables and chairs for the rest.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Town Events and Stages",
          description:
            "Events in Bond Park, Performance Park or Riverside Plaza go through the Town's permit, and the Riverside Plaza policy asks for tent permits, liquor licenses, security and insurance documents 30 days before the event. Put the stage and sound on the event layout early.",
          categorySlug: "stage-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Estes Park",
      intro: "Estes Park-specific details to settle before you book rentals.",
      items: [
        "Rocky Mountain National Park ceremony permits: designated sites, 30 people at most and two hours including setup",
        "No tables, tents, decorations or generators at park ceremony sites, and no amplified music",
        "Receptions in the park only at Lily Lake Southside Picnic Area, with a separate permit and no tents",
        "Town special event permits for Bond Park, Performance Park, Riverside Plaza and streets: 120 days for new events, 60 for returning ones",
        "A Larimer County Private Land Special Event permit for more than 40 people outside town limits",
        "Tent and fire code questions for the Estes Valley Fire Protection District",
        "Cool evenings, even in July, and heaters your provider approves for use near the tent",
        "Thunderstorms, and a building or hard-topped vehicles guests can reach",
        "Limited power and restrooms at rustic sites",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize National Park Service wedding information for Rocky Mountain National Park, Town of Estes Park event permit and venue pages, Larimer County special event rules, Estes Valley Fire Protection District code adoption, NOAA climate normals, National Weather Service lightning guidance and Visit Estes Park. Confirm current requirements with each agency, your venue and your rental provider.",
      closing:
        "Planning a mountain reception? See the [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist) and our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning) for wind, hail, lightning and altitude. For restrooms at a rustic site, see the [event restroom rental guide](/resources/event-restroom-rental-guide).",
    },
    checklist: {
      heading: "Estes Park Event Rental Checklist",
      intro:
        "Pull these details together before you contact Estes Park rental companies:",
      items: [
        "Ceremony site and its group limit",
        "Reception venue and its rental rules",
        "Town limits or unincorporated Larimer County",
        "Guest count at the reception",
        "Tent size, anchoring and fire district review",
        "Heaters and sidewalls for the evening",
        "Power for lighting, sound and catering",
        "Restroom trailer and an accessible unit",
        "Storm shelter guests can reach",
        "Parking or shuttles for guests",
      ],
    },
    faqs: {
      heading: "Estes Park Event Rental FAQ",
      items: [
        {
          question:
            "Can we have tents or tables at a Rocky Mountain National Park wedding?",
          answer:
            "No. The park's wedding permit prohibits or restricts tables, tents, altars, decorations, floral displays and generators, and only a few chairs are allowed for guests who can't stand. Ceremonies are limited to designated sites, 30 people at most and two hours.",
        },
        {
          question: "Can we hold our reception in the national park?",
          answer:
            "Only a picnic or simple food reception at Lily Lake Southside Picnic Area, with a separate Special Use Permit. The park doesn't allow food trucks, bands, loud music, tents or large quantities of alcohol there, so receptions with rentals happen outside the park.",
        },
        {
          question:
            "Does a private wedding near Estes Park need a county permit?",
          answer:
            "Outside town limits, Larimer County requires a Private Land Special Event permit when overall attendance on a property is expected to exceed 40 people. Start by emailing the County's special events staff, who set the submittal deadline at a pre-application meeting.",
        },
        {
          question: "How cold does an Estes Park evening event get?",
          answer:
            "NOAA's 1991–2020 normals for the Estes Park 3 SSE station put the average July low at 48.2°F and the September low at 39.2°F. Plan heaters, sidewalls and a warm-up spot for any reception that runs past sunset.",
        },
        {
          question:
            "How far ahead do I apply for a Town of Estes Park event permit?",
          answer:
            "For Bond Park, Performance Park, George Hix Riverside Plaza and Town streets, apply 120 days ahead for a new event or 60 days for a returning one. Review takes at least two weeks, and new events in Bond Park need Town Board approval.",
        },
      ],
    },
  },
  {
    city: "Berthoud",
    state: "Colorado",
    stateCode: "CO",
    slug: "berthoud-co",
    county: "Larimer and Weld Counties",
    nearbyCities: ["loveland-co", "longmont-co", "johnstown-co", "mead-co"],
    metaDescription:
      "Plan event rentals in Berthoud, CO: tents, tables and chairs, party rentals, bounce houses and restrooms, plus Town pavilion rules, special event permits and Berthoud Fire tent requirements.",
    heroSupportingCopy:
      "Compare event rental options for Berthoud and the farmland between Loveland and Longmont, from tents, tables and chairs to inflatables, staging and restroom trailers for pavilion parties, backyard celebrations and rural events.",
    heroTagline:
      "Berthoud's pavilions are small, its fire district's tent rules apply to every tent, and a property just outside town can fall under Larimer or Weld County rules instead, so the site decides most of the plan.",
    categoriesIntro:
      "Explore the rental categories Berthoud hosts use most for pavilion birthdays, backyard graduations, farm and acreage weddings, reunions and community events.",
    localIntro: [
      "Berthoud calls itself the Garden Spot of Colorado. The Town was incorporated in 1888, named for Edward L. Berthoud, and agriculture is still a large part of the community, according to its budget documents. Its land is split about 54 percent in Larimer County and 46 percent in Weld County, though most residents live on the Larimer side, and the farms and acreages around town can sit in either county. That matters for events, because the permit office depends on where the property is: the Town inside town limits, or Larimer or Weld County outside them.",
      "Town pavilions are built for small gatherings, with seating listed at 24 to 36 at most of them and six at Roberts Lake. Pioneer Park's three pavilions have electrical outlets and no grills, and the park has a bounce house install section. Town Park has charcoal grills, but its restrooms are seasonal and unavailable October through May; Waggener has year-round restrooms; and Roberts Lake has no public restrooms. Pavilion requests have to come in at least 30 days ahead. Any event open to the public, or a neighborhood function, is a special event that needs a Town permit: the Town responds to a preliminary request form within 72 hours, and the permit is submitted 30 to 60 days ahead depending on expected attendance, with alcohol permits due no later than 45 days before the event and two to three weeks for approval.",
      "Berthoud Fire Protection District's rules reach every tent, not just the big ones. Tents and canopies over 700 square feet need a district permit, usually applied for by the tent company, with a flame-resistance certificate and a site plan. For tents of any size, no cooking, heating devices or fuel are allowed underneath, a serviced 2A:10BC fire extinguisher has to be on hand, and tents can't stand within 20 feet of lot lines, buildings, parked vehicles or engines, with guy ropes counted in the distance. The district also lists minimum anchor weights: 40 pounds per leg for a 10-by-10 canopy, 80 pounds per leg for a 10-by-20 and 500 pounds per leg for a six-leg 40-by-20 tent.",
      "Bigger events add steps. A Planned Outdoor Event permit from the district applies to events with 1,000 or more people or four or more tents of 700 square feet or more, and the district decides during review whether a fire standby crew is required. Food trucks with a generator or propane need a district inspection and permit at least 10 business days before the event, though a permit from one of the participating Larimer and Weld County fire departments is honored at the others through December 31. Outside town limits, Larimer County requires a Private Land Special Event permit when attendance is expected to exceed 40 people, and the district points organizers to Weld and Boulder County special event permits as well.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Berthoud",
      intro:
        "Common Berthoud setups, from pavilion parties to weddings on open land.",
      items: [
        {
          title: "Pavilion Birthday Parties",
          description:
            "With pavilions seating a few dozen, a birthday party often adds a canopy, extra [tables and chairs](/categories/table-chair-rentals) and a few party rentals. Pioneer Park has outlets but no grills, so plan cold food or catering there.",
          categorySlug: "party-rentals",
        },
        {
          title: "Bounce Houses at Pioneer Park",
          description:
            "Pioneer Park lists a bounce house install section among its pavilion features. Ask the provider for the unit's footprint and power needs, and mention the inflatable in your pavilion request.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Farm and Acreage Weddings",
          description:
            "Weddings on farmland around Berthoud often start from bare ground: a tent, seating, a [dance floor](/categories/dance-floor-rentals), lighting, power and restrooms. Check the county first, since a property outside town limits may need a Larimer or Weld County permit.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Tents and the 20-Foot Rule",
          description:
            "Berthoud Fire keeps tents 20 feet from lot lines, buildings, parked vehicles and engines, counting guy ropes. In a backyard, that can limit tent size more than the guest count does, so measure before you order.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Restrooms Where Pavilions Have None",
          description:
            "Roberts Lake has no public restrooms, and Town Park's are closed October through May. Portable units or a restroom trailer fill the gap, especially for spring and fall events.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Community Events and Stages",
          description:
            "Events open to the public need a Town special event permit, and large ones may also need a Planned Outdoor Event permit from Berthoud Fire. Plan the stage, [sound](/categories/av-lighting-rentals) and vendor layout before you draw the site plan.",
          categorySlug: "stage-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Berthoud",
      intro: "Berthoud-specific details to settle before you book rentals.",
      items: [
        "Whether the property is inside town limits or in unincorporated Larimer or Weld County",
        "Pavilion requests at least 30 days ahead",
        "A Town special event permit for public events, 30 to 60 days ahead depending on attendance",
        "Alcohol permits no later than 45 days before the event",
        "Seasonal restrooms at Town Park (unavailable October through May) and none at Roberts Lake",
        "A Berthoud Fire permit for tents and canopies over 700 square feet",
        "No cooking, heating or fuel under any tent, and a fire extinguisher at every tent",
        "20 feet between tents and lot lines, buildings, parked vehicles and engines",
        "Food truck fire inspections at least 10 business days ahead",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize Town of Berthoud special event, rental and pavilion request pages, the Town's 2025 budget book, Berthoud Fire Protection District special permit requirements and Larimer County special event rules. Confirm current requirements with the Town, the fire district and your rental provider.",
      closing:
        "Planning a pavilion party? See the [bounce house and party rental guide](/resources/colorado-inflatable-and-party-rental-guide) and [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need). For a farm wedding, see the [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist) and our [Colorado outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning).",
    },
    checklist: {
      heading: "Berthoud Event Rental Checklist",
      intro:
        "Pull these details together before you contact Berthoud rental companies:",
      items: [
        "Exact address and which county it's in",
        "Guest count and whether it's open to the public",
        "Pavilion choice and its seating",
        "Special event and alcohol permit dates",
        "Tent size and 20-foot clearances",
        "Leg weights or stakes for each canopy",
        "No cooking or heaters under tents",
        "Restrooms for the season",
        "Power for lighting, inflatables and catering",
        "Food truck fire inspection",
      ],
    },
    faqs: {
      heading: "Berthoud Event Rental FAQ",
      items: [
        {
          question: "Do I need a permit for an event in Berthoud?",
          answer:
            "Any event open to the public, or a neighborhood function, is a special event that needs a Town permit. Start with the preliminary request form, submit the permit 30 to 60 days ahead depending on attendance, and allow two to three weeks for approval.",
        },
        {
          question: "When does a tent need a fire permit in Berthoud?",
          answer:
            "Berthoud Fire Protection District requires a permit for tents and canopies over 700 square feet, usually applied for by the tent company. Every tent, regardless of size, needs a serviced fire extinguisher, and no cooking or heaters are allowed underneath.",
        },
        {
          question: "How much weight does a canopy need in Berthoud?",
          answer:
            "Berthoud Fire lists a minimum of 40 pounds per leg for a 10-by-10 canopy and 80 pounds per leg for a 10-by-20. A 40-by-20 tent needs 500 pounds on each of its six legs.",
        },
        {
          question: "How many people fit at a Berthoud pavilion?",
          answer:
            "The Town lists most pavilions with seating for 24 to 36 people, and the Roberts Lake pavilion seats six. Larger groups need rented tables, chairs and shade, and an event open to the public needs a special event permit.",
        },
        {
          question:
            "What permits apply to a wedding on a farm outside Berthoud?",
          answer:
            "Outside town limits, the county decides. Larimer County requires a Private Land Special Event permit when expected attendance exceeds 40 people, and Weld County has its own special events permit. For properties in the Berthoud Fire Protection District, its tent and food truck rules apply too.",
        },
      ],
    },
  },
  {
    city: "Erie",
    state: "Colorado",
    stateCode: "CO",
    slug: "erie-co",
    county: "Boulder and Weld Counties",
    nearbyCities: ["longmont-co", "boulder-co", "westminster-co", "thornton-co", "broomfield-co", "louisville-co", "lafayette-co", "frederick-co", "firestone-co", "dacono-co"],
    metaDescription:
      "Plan event rentals in Erie, CO: party rentals, tables and chairs, tents, wedding rentals, lighting and photo booths, plus Town park shelter rules, Community Events permits, mobile vending and open container permits.",
    heroSupportingCopy:
      "Compare event rental options for Erie and the open space between Boulder and the I-25 corridor, from tents, tables and chairs to party rentals, lighting, photo booths and restrooms for shelter parties, block parties and backyard celebrations.",
    heroTagline:
      "Erie draws a clear line between private property and Town property: a backyard party doesn't need a Community Events permit, but a food truck at that party still needs a Mobile Vending Permit, and Town park events are planned 90 days out.",
    categoriesIntro:
      "Explore the rental categories Erie hosts use most for park shelter parties, block parties, backyard graduations, weddings and community events.",
    localIntro: [
      "Erie began as a coal town. It was platted in 1871 after the Briggs Mine opened, was incorporated on November 16, 1874, and was once called the most important coal town in Colorado, according to the Town's history page. Today it's a home rule town in Boulder and Weld counties, with an estimated 41,916 residents in 2025 and about 1,500 acres of parks and open space, according to the Town's community profile. Families fill park shelters for birthdays and reunions, neighborhoods hold block parties, and many graduations and weddings happen in backyards with mountain views to the west.",
      "Where the event happens sets the paperwork. The Town's Community Events application covers commercial activities and special events on Town property and is due at least 90 days before the event; depending on the event, the Town may ask for proof of insurance, a site map, resident notification, a traffic plan, a vendor list and a Zero Waste plan. Events held entirely on private property don't need that application, though Town ordinances such as noise rules still apply. One permit follows vendors everywhere: a Mobile Vending Permit is required for mobile vending on any property, private property included, and the event coordinator is responsible for making sure vendors have one.",
      "Park shelters are first come, first served unless reserved, and reservations run March 15 through November 15. The Town's parks and open space rules shape the rental order: amplified sound needs the parks director's prior written consent, nothing can be attached to park structures to decorate them, fires are limited to designated devices, and vehicles stay in designated areas. Most parks are open from dawn to dusk, while Erie Community Park is open 6 a.m. to 10 p.m., so an evening party needs the right park. Alcohol is prohibited in parks under the code, with one route around it: an Open Container Permit allows beer and wine at a reserved park shelter or an approved block party, filed with the Town Clerk at least 10 days before the event.",
      "Indoor events at the Erie Community Center have their own rules. Renters can bring in outside furniture rentals when the Center's seating falls short, but rice, confetti, birdseed, glitter and decorative candles aren't allowed, groups of 100 or more pay a damage deposit, and alcohol permits are due 10 days ahead. Fire code questions for tents and generators go to Mountain View Fire Rescue, which serves Erie, so ask the district directly rather than relying on a neighboring city's thresholds. Weather on the open-space plains can turn quickly, so plan tent weights and a storm shelter guests can reach.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Erie",
      intro: "Common Erie setups, from shelter parties to backyard receptions.",
      items: [
        {
          title: "Shelter Birthday Parties",
          description:
            "A reserved shelter gives a party a base; the rentals add the rest. Decorations can't be attached to shelter structures, so bring freestanding [tables and chairs](/categories/table-chair-rentals), banners on stands and a serving table instead.",
          categorySlug: "party-rentals",
        },
        {
          title: "Block Parties",
          description:
            "Block parties need a Town permit, and an Open Container Permit filed 10 days ahead covers beer and wine. Folding tables, chairs and a canopy are the usual order; keep the street layout within the area your permit covers.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Backyard Tents With a View",
          description:
            "Private property skips the Community Events application, so a backyard tent is mostly a sizing and anchoring question. Ask the provider about weights or stakes, irrigation lines and how the tent handles wind off the plains.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Weddings and Receptions",
          description:
            "A backyard or private-venue wedding in Erie typically combines a tent, seating, linens, a [dance floor](/categories/dance-floor-rentals) and lighting. If a food truck or coffee cart is coming, confirm it holds an Erie Mobile Vending Permit.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Lighting for Evening Events",
          description:
            "Most Erie parks close at dusk, so evening parties belong at Erie Community Park, which is open until 10 p.m., or on private property. String lights, uplighting and a sound system need power, and amplified sound in a park needs written consent.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Photo Booths at Indoor Events",
          description:
            "Community Center rentals rule out confetti, glitter and decorative candles, so a photo booth with props is an easy alternative. Confirm the booth's footprint and outlet needs with the Center.",
          categorySlug: "photo-booth-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Erie",
      intro: "Erie-specific details to settle before you book rentals.",
      items: [
        "A Community Events application at least 90 days ahead for events and commercial activities on Town property",
        "No Community Events application for events solely on private property, though Town ordinances still apply",
        "A Mobile Vending Permit for every food truck or vendor, private property included",
        "Shelter reservations from March 15 through November 15",
        "Park hours from dawn to dusk, except Erie Community Park (6 a.m. to 10 p.m.)",
        "Written consent from the parks director for amplified sound",
        "Nothing attached to park structures, and fires only in designated devices",
        "An Open Container Permit 10 days ahead for beer and wine at a shelter or block party",
        "Tent and generator questions for Mountain View Fire Rescue",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize Town of Erie history, community profile, Community Events Permit, Facility and Park Rentals, Open Container and Private Event Permit, and facility rental pages, and the Town's parks and open space rules. Confirm current requirements with the Town, Mountain View Fire Rescue and your rental provider.",
      closing:
        "Planning a shelter or block party? See the [bounce house and party rental guide](/resources/colorado-inflatable-and-party-rental-guide) and [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need). For an evening reception with sound and lighting, see the [stage, sound and lighting rental guide](/resources/colorado-stage-av-lighting-rental-guide).",
    },
    checklist: {
      heading: "Erie Event Rental Checklist",
      intro:
        "Pull these details together before you contact Erie rental companies:",
      items: [
        "Exact address and whether it's Town property",
        "Guest count and event hours",
        "Shelter reservation or block party permit",
        "Community Events application, if on Town property",
        "Mobile Vending Permits for food trucks",
        "Open Container Permit 10 days out",
        "Sound plan and written consent",
        "Freestanding decor, nothing attached",
        "Power for lighting and the photo booth",
        "Tent weights and a storm plan",
      ],
    },
    faqs: {
      heading: "Erie Event Rental FAQ",
      items: [
        {
          question: "Do I need a permit for a backyard party in Erie?",
          answer:
            "Not a Community Events permit; the Town says that application isn't required for activities solely on private property. Town ordinances still apply, and any food truck or vendor needs an Erie Mobile Vending Permit even on private property.",
        },
        {
          question: "How far ahead do I apply for an event in an Erie park?",
          answer:
            "Community Events applications for events and commercial activities on Town property are due at least 90 days before the event. Shelter reservations are available March 15 through November 15.",
        },
        {
          question: "Can I serve beer or wine at an Erie park shelter?",
          answer:
            "Only with an Open Container Permit, which covers beer, fermented malt beverages and wine at a reserved shelter or an approved block party. File it with the Town Clerk at least 10 days before the event.",
        },
        {
          question: "Can I play amplified music in an Erie park?",
          answer:
            "The Town's park rules require the parks director's prior written consent for amplified sound. Ask when you reserve, and keep the speakers pointed away from homes and trails.",
        },
        {
          question:
            "Can I bring rented tables and chairs into the Erie Community Center?",
          answer:
            "Yes. The Center's rental guidelines allow outside furniture rentals when its own seating isn't enough. Rice, confetti, birdseed, glitter and decorative candles aren't allowed, and groups of 100 or more pay a damage deposit.",
        },
      ],
    },
  },
  {
    city: "Fruita",
    state: "Colorado",
    stateCode: "CO",
    slug: "fruita-co",
    county: "Mesa County",
    nearbyCities: ["grand-junction-co", "palisade-co"],
    metaDescription:
      "Plan event rentals in Fruita, CO: tents, tables and chairs, party rentals, sound and lighting, plus the City's online special event permit, park shelter reservations, sound amplification rules and tent permit thresholds.",
    heroSupportingCopy:
      "Compare event rental options for Fruita and the Grand Valley's west end, from tents, tables and chairs to party rentals, sound, lighting and restrooms for shelter parties, block parties, bike events and backyard celebrations.",
    heroTagline:
      "Fruita handles special event permits entirely online, lets adults drink beer and wine in its parks unless posted otherwise, and uses a fire code that treats a party tent and an outdoor assembly tent very differently.",
    categoriesIntro:
      "Explore the rental categories Fruita hosts use most for park shelter parties, block parties, bike races, festivals and backyard weddings.",
    localIntro: [
      "Fruita sits at the west end of the Grand Valley in Mesa County, and the City's own special event page names the range of events it permits: bike races, festivals and neighborhood block parties. The process is fully online. Organizers fill out the City's Special Event Permit form and can contact the City's Special Projects Coordinator to confirm that a venue is available before they lock in a date, a tent order or a band.",
      "Smaller gatherings often start at a park shelter. The City rents shelters at Reed Park, Little Salt Wash Park, Heritage Park and the Fruita Bike Park, reserved online by the hour, and Little Salt Wash Park also has rentable sports fields. A shelter gives a party shade and a base, but most groups still bring tables, chairs, a canopy or two and a serving table. The park code bars glass containers and prohibits pitching tents except in places provided for them, so talk to the City before you plan any tent in a park.",
      "Alcohol rules are more relaxed than in many Colorado towns. Under Ordinance 2025-17, adults 21 and older may drink beer and wine in a public park unless a posted notice says otherwise; spirits are limited to the licensed premises of a special event permitted to sell alcohol under state law. Sound has its own rule: the municipal code requires a license to operate sound amplification devices, but events held under a City special event permit are excluded from that licensing requirement. A DJ at a private backyard party is a different question from a band at a permitted festival, so ask the City which applies.",
      "Fire code is set jointly with the Lower Valley Fire Protection District, which adopted the 2024 International Fire Code; Fruita followed with Ordinance 2026-04. As amended locally, a tent needs a fire operational permit when it covers more than 2,400 square feet, but tents used for outdoor assembly uses such as a circus, carnival, theater or dance hall need one above 400 square feet, and mobile stages are exempt. Food at a public event runs through Mesa County Public Health, which asks event coordinators for a plan review 30 days ahead and licenses each food vendor.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Fruita",
      intro: "Common Fruita setups, from shelter parties to permitted festivals.",
      items: [
        {
          title: "Park Shelter Parties",
          description:
            "Reserve a shelter at Reed Park, Little Salt Wash Park, Heritage Park or the Fruita Bike Park, then add [tables and chairs](/categories/table-chair-rentals), a serving table and shade for overflow guests. Leave the glassware at home; glass containers aren't allowed in parks.",
          categorySlug: "party-rentals",
        },
        {
          title: "Block Parties",
          description:
            "The City's online special event permit covers neighborhood block parties. Folding tables, chairs, a canopy and a sound system are the usual order; confirm the street area and hours on the permit before the delivery is booked.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Bike Race and Festival Support",
          description:
            "Bike events and festivals need tents for registration and aid stations, barricades, restrooms and a PA. A permitted event is excluded from the City's sound amplification license, and a mobile stage is exempt from the tent permit rules.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Backyard Weddings and Receptions",
          description:
            "Private property keeps the paperwork light, but tent size still matters: a reception tent used like a dance hall can cross the 400-square-foot fire permit line much sooner than a simple shade tent. Ask the provider who files with Lower Valley Fire.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Sound and Lighting",
          description:
            "Fruita requires a license to operate sound amplification devices outside permitted events, parades and processions. Settle the sound plan before booking a DJ, and add string lights or [uplighting](/categories/av-lighting-rentals) for evening events.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Restrooms for Larger Gatherings",
          description:
            "Shelter parks have limited facilities, so festivals and big reunions often add portable restrooms and handwashing stations. Put them on the site plan with your tents and vendor spaces.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Fruita",
      intro: "Fruita-specific details to settle before you book rentals.",
      items: [
        "The City's online Special Event Permit form, and a call to confirm the venue is available",
        "Shelter reservations at Reed Park, Little Salt Wash Park, Heritage Park or the Fruita Bike Park",
        "No glass containers in parks, and no pitched tents except where the City provides for them",
        "Beer and wine allowed in parks for adults 21 and older unless posted otherwise; spirits only on a licensed special event premises",
        "A sound amplification license, unless the event runs under a City special event permit",
        "A fire operational permit for tents over 2,400 square feet, or over 400 square feet for outdoor assembly uses",
        "Mobile stages exempt from the tent permit sections",
        "A Mesa County Public Health coordinator plan review 30 days ahead when food is served",
        "Licensed event vendors for every food booth or truck",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Fruita Special Event Permit Application and Park and Park Shelter Reservations pages, Ordinances 2014-05, 2015-10, 2025-17 and 2026-04, the Lower Valley Fire Protection District's 2024 IFC resolution and Mesa County Public Health food safety guidance. Confirm current requirements with the City, Lower Valley Fire and your rental provider.",
      closing:
        "Serving food or drinks at a public event? See the [event food vendor guide](/resources/colorado-event-food-vendor-guide) and the [special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide). For tents, see [Colorado outdoor event tent planning](/resources/colorado-outdoor-event-tent-planning).",
    },
    checklist: {
      heading: "Fruita Event Rental Checklist",
      intro: "Pull these details together before you contact Fruita rental companies:",
      items: [
        "Exact address and whether it's City property",
        "Guest count and event hours",
        "Shelter reservation or special event permit",
        "Sound plan and amplification license question",
        "Tent sizes and intended use",
        "Fire permit, if a tent crosses the threshold",
        "Alcohol plan: beer and wine, or a licensed premises",
        "Food vendor list and county plan review",
        "Restrooms and handwashing",
        "Shade and a wind plan",
      ],
    },
    faqs: {
      heading: "Fruita Event Rental FAQ",
      items: [
        {
          question: "How do I get a special event permit in Fruita?",
          answer:
            "The City's special event permitting is fully online. Fill out the Special Event Permit form, and contact the City's Special Projects Coordinator to ask about the review or to confirm that a venue is available.",
        },
        {
          question: "Can I drink beer or wine at a Fruita park shelter party?",
          answer:
            "Under Ordinance 2025-17, adults 21 and older may drink beer and wine in a public park unless a posted notice prohibits it. Spirits are limited to the licensed premises of a special event permitted to sell alcohol, and glass containers aren't allowed in parks.",
        },
        {
          question: "When does a tent need a fire permit in Fruita?",
          answer:
            "Under the 2024 International Fire Code as amended by Fruita and the Lower Valley Fire Protection District, a tent needs an operational permit above 2,400 square feet. Tents used for outdoor assembly uses such as a theater or dance hall need one above 400 square feet. Mobile stages are exempt.",
        },
        {
          question: "Do I need a permit for amplified music in Fruita?",
          answer:
            "The municipal code requires a license to operate sound amplification devices, with exclusions that include parades, processions and special events held under a City permit. Ask the City which rule fits your event before you book a DJ or band.",
        },
        {
          question: "What's needed to serve food at a public event in Fruita?",
          answer:
            "Mesa County Public Health asks event coordinators to submit a plan review 30 days before the event and a vendor list at least two weeks before. Every food vendor needs an approved Mesa County event vendor license.",
        },
      ],
    },
  },
  {
    city: "Palisade",
    state: "Colorado",
    stateCode: "CO",
    slug: "palisade-co",
    county: "Mesa County",
    nearbyCities: ["grand-junction-co", "fruita-co", "rifle-co"],
    metaDescription:
      "Plan event rentals in Palisade, CO: tents, tables and chairs, party rentals, restrooms and lighting, plus the Town's Park and Facility Use Permit, Riverbend Park hookups, stake limits, alcohol rules and large-event permits.",
    heroSupportingCopy:
      "Compare event rental options for Palisade and the east end of the Grand Valley, from tents, tables and chairs to party rentals, restrooms and lighting for park gatherings, reunions, vineyard-country weddings and community festivals.",
    heroTagline:
      "Palisade's Park and Facility Use Permit asks you to list every tent, bounce house or staked structure in advance, caps stakes at 12 inches and bans water slides in every park.",
    categoriesIntro:
      "Explore the rental categories Palisade hosts use most for park gatherings, reunions, weddings and community festivals.",
    localIntro: [
      "Palisade is a small Mesa County town on the Colorado River at the east end of the Grand Valley, and its best-known event site is Riverbend Park, which wraps around a bend in the river with gazebos, a playground and a paved path the Town lists at 1.75 miles. The Town's fee schedule names Peach Fest, Wine Fest and Bluegrass Fest as approved events at Riverbend, but most rental orders here are smaller: shelter parties, reunions and gatherings at Peach Bowl Park, Veterans Memorial Park and the Town Center Plaza.",
      "Gatherings of 100 attendees or fewer at a Town park or facility use the Park and Facility Use Permit. The form asks for attendance, traffic and access, sound and light impacts and sanitary arrangements, and it asks you to list any tents, play structures such as bounce houses or anything else that will be delivered or staked into the ground so the Town can make arrangements. Water slides aren't allowed in any park, driving on the grass is prohibited without prior notice, parking on the grass is prohibited, and the Town may require parking attendants for larger events. Events of more than 300 attendees need a special event permit and may carry an impact fee negotiated case by case.",
      "The permit's terms shape the rental order. No stakes longer than 12 inches are allowed, so ask a tent provider about short stakes, weights or ballast. Decorations must be non-flammable and approved by the Palisade Fire Department, and glitter, confetti and colored powder aren't allowed in Town facilities. Grounds are rented as is: water and electric hookups are available at Riverbend Park only, and the Town specifies a minimum of 12-gauge wire for a 50-foot extension cord and 10-gauge for a 60-foot cord. The renter supplies trash liners, removes all trash and is responsible for placing and rolling any fencing.",
      "Alcohol is the biggest planning difference. The Town's permit terms say alcohol is prohibited in all Town parks, while it may be served indoors in Town facilities after an alcohol deposit. A reception that needs a bar usually moves indoors, to a winery or to private property. Food vendors at Palisade-coordinated events go through Mesa County Public Health, which licenses event vendors and asks event coordinators for a plan review 30 days ahead.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Palisade",
      intro: "Common Palisade setups, from river-park gatherings to vineyard weddings.",
      items: [
        {
          title: "Riverbend Park Gatherings",
          description:
            "Riverbend is the only Town park with water and electric hookups, so it suits catered gatherings and anything with lights or a sound system. List your tents and structures on the permit, and size extension cords to the Town's gauge rules.",
          categorySlug: "party-rentals",
        },
        {
          title: "Shelter Parties and Reunions",
          description:
            "Peach Bowl Park and Veterans Memorial Park shelters host family parties and reunions. Add [tables and chairs](/categories/table-chair-rentals) for overflow guests, and keep the drinks non-alcoholic; alcohol isn't allowed in Town parks.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Vineyard-Country Weddings",
          description:
            "Receptions held at wineries or on private property usually make a tent, seating, a [dance floor](/categories/dance-floor-rentals) and lighting the core order. Confirm the venue's own rules on tents, stakes and power before you book.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Tents With Short Stakes",
          description:
            "Town parks allow no stakes longer than 12 inches. Ask the provider how the tent will be anchored with short stakes or weights, especially on a windy day.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses Without Water",
          description:
            "Play structures such as bounce houses go on the permit form, but water slides aren't allowed in any park. Dry [inflatables](/categories/inflatable-rentals) with proper anchoring are the safe choice.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Restrooms for Larger Events",
          description:
            "The permit form asks for sanitary arrangements, and events over 300 attendees move to a special event permit. Plan portable restrooms and handwashing stations with the site layout.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Palisade",
      intro: "Palisade-specific details to settle before you book rentals.",
      items: [
        "A Park and Facility Use Permit for gatherings of 100 attendees or fewer at Town parks and facilities",
        "A special event permit, and a possible negotiated impact fee, for events of more than 300 attendees",
        "Every tent, play structure or staked item listed on the permit in advance",
        "No stakes longer than 12 inches, and no water slides in any park",
        "No driving or parking on the grass without prior notice",
        "Decorations that are non-flammable and approved by the Palisade Fire Department",
        "No alcohol in Town parks; indoor service in Town facilities only after an alcohol deposit",
        "Water and electric hookups at Riverbend Park only, with the Town's extension cord gauge rules",
        "Trash liners, trash removal and fencing handled by the renter",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the Town of Palisade Parks page, Forms and Applications page, Park and Facility Use Permit and Terms of Agreement, and Town fee schedule, plus Mesa County Public Health food safety guidance. Confirm current requirements with the Town, the Palisade Fire Department and your rental provider.",
      closing:
        "Planning a bar or food service? See the [special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide) and the [event food vendor guide](/resources/colorado-event-food-vendor-guide). For anchoring and wind, see [Colorado outdoor event tent planning](/resources/colorado-outdoor-event-tent-planning).",
    },
    checklist: {
      heading: "Palisade Event Rental Checklist",
      intro: "Pull these details together before you contact Palisade rental companies:",
      items: [
        "Park or facility and the exact date",
        "Guest count and event hours",
        "Park and Facility Use Permit",
        "List of tents and structures for the form",
        "Stakes 12 inches or shorter, or weights",
        "Power and water needs (Riverbend only)",
        "Extension cords of the right gauge",
        "Alcohol plan that keeps drinks out of parks",
        "Restrooms and trash plan",
        "Fire Department approval for decorations",
      ],
    },
    faqs: {
      heading: "Palisade Event Rental FAQ",
      items: [
        {
          question: "What permit do I need for a party in a Palisade park?",
          answer:
            "The Town asks hosts of gatherings of 100 attendees or fewer at its parks or facilities to fill out the Park and Facility Use Permit. Events of more than 300 attendees need a special event permit and may be subject to a negotiated impact fee.",
        },
        {
          question: "Can I put up a tent or bounce house in a Palisade park?",
          answer:
            "List every tent, play structure or delivered or staked item on the permit form so the Town can make arrangements. Stakes longer than 12 inches aren't allowed, and water slides are banned in all parks.",
        },
        {
          question: "Can I serve alcohol at a Palisade park?",
          answer:
            "No. The Town's permit terms say alcohol is prohibited in all Town parks. Alcohol may be served indoors in Town facilities after paying an alcohol deposit.",
        },
        {
          question: "Is there power at Palisade parks?",
          answer:
            "Water and electric hookups are offered at Riverbend Park only, and grounds are rented as is. The Town requires at least 12-gauge wire for a 50-foot extension cord and 10-gauge for a 60-foot cord.",
        },
        {
          question: "What decorations are allowed at Town facilities?",
          answer:
            "Decorations must be non-flammable and approved by the Palisade Fire Department. Nothing can be nailed or tacked to walls or ceilings, and glitter, confetti and colored powder aren't allowed.",
        },
      ],
    },
  },
  {
    city: "Montrose",
    state: "Colorado",
    stateCode: "CO",
    slug: "montrose-co",
    county: "Montrose County",
    nearbyCities: ["grand-junction-co"],
    metaDescription:
      "Plan event rentals in Montrose, CO: tents, tables and chairs, party rentals, staging, sound and restrooms, plus City park shelter reservations, Events Use Permits, alcohol rules, the Montrose Rotary Amphitheater and the Montrose Pavilion.",
    heroSupportingCopy:
      "Compare event rental options for Montrose and the Uncompahgre Valley, from tents, tables and chairs to staging, sound, lighting and restrooms for shelter parties, reunions, weddings, concerts and community events.",
    heroTagline:
      "Montrose offers both ends of the rental spectrum: an amphitheater that supplies power but not sound, lights or toilets, and a Pavilion event center that includes tables and chairs but handles every drink itself.",
    categoriesIntro:
      "Explore the rental categories Montrose hosts use most for park shelter parties, amphitheater concerts, Pavilion banquets, weddings and community events.",
    localIntro: [
      "Montrose sits in the Uncompahgre Valley, and the City's Parks Division maintains 38 developed parks, 36 miles of concrete trails and more than 1,000 acres of riparian space and wildlands, according to the City. Shelters at parks including Buckley Park, Cerise Park, Chipeta Lake Park, La Raza Park, Lions Park, Riverbottom Park, Rotary Park, Sunset Mesa Park and Taviwach Park can be reserved for exclusive use through the City Clerk's Office with a short request form. A shelter reservation covers the shelter only; the rest of the park stays open to the public during your event.",
      "Larger or public events need more. The City requires an Events Use Permit Application to reserve park areas for events on City property that are advertised to the public or that reach the City's attendance threshold, so call the City Clerk early with your guest count. Park rules shape the rental order: parks are open 5 a.m. to 11 p.m., glass containers aren't allowed in any City park, and alcohol isn't allowed in a City park unless a State of Colorado special events liquor permit is obtained. Beer and wine are allowed by special permit only in the picnic shelters at Riverbottom, La Raza and Rotary parks. Special event liquor applications go to the City Clerk at least 30 days before the event.",
      "The Montrose Rotary Amphitheater in Cerise Park, near the Uncompahgre River, seats up to 5,700 people on its slope. Reservations are made with an application at least 60 days and no more than 18 months ahead, with insurance, a city sales tax license and a vendor list on file two weeks before. The City provides electricity, trash and recycling containers, access and temporary fencing on request, but not sound and light equipment, the specific lift needed to reach the stage's load points, security, path lighting or portable toilets. The City decides how many portable toilets an event needs and schedules the delivery, and the organizer pays for them.",
      "Indoor events often go to the Montrose Pavilion Event Center. Its published packet says room rentals include tables and chairs, which staff set to your approved layout, while décor is up to the renter: nothing attached to bare walls, candles enclosed, and décor approved by staff. Outside vendors bring their own equipment and must load in and out within the rented eight-hour block, events end by midnight, food must come from a licensed caterer, and the Pavilion provides all bartenders and alcohol. That leaves linens, specialty décor, photo booths and lighting as the usual outside orders.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Montrose",
      intro: "Common Montrose setups, from shelter parties to amphitheater shows.",
      items: [
        {
          title: "Park Shelter Parties",
          description:
            "Reserve a shelter through the City Clerk, then add [tables and chairs](/categories/table-chair-rentals) and shade for overflow guests. The rest of the park stays public, so keep your layout tight around the shelter.",
          categorySlug: "party-rentals",
        },
        {
          title: "Amphitheater Concerts and Shows",
          description:
            "The Rotary Amphitheater supplies electricity and fencing on request, but not sound, lighting, the stage lift or path lighting. Book [AV and lighting](/categories/av-lighting-rentals) with a crew that knows the load points.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Portable Restrooms for Public Events",
          description:
            "At the amphitheater the City sets the number of portable toilets and the organizer pays for them. Add handwashing stations and confirm delivery access with the City.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Pavilion Banquets and Weddings",
          description:
            "Pavilion rentals include tables and chairs, so outside orders focus on linens, décor, a [photo booth](/categories/photo-booth-rentals) and lighting. All vendors load in and out within the eight-hour block.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Shelter Reunions With Beer and Wine",
          description:
            "Beer and wine are allowed by special permit only at the Riverbottom, La Raza and Rotary park shelters. Pair the permit with tables, canopies and a serving area outside the shelter.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Backyard Celebrations",
          description:
            "Private property skips the park permit, but tents, sound and power still need planning. Ask providers about anchoring, delivery access and how late the music can run under City noise rules.",
          categorySlug: "dance-floor-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Montrose",
      intro: "Montrose-specific details to settle before you book rentals.",
      items: [
        "Shelter reservations through the City Clerk's Office; the park stays open to the public",
        "An Events Use Permit for events on City property advertised to the public or above the City's attendance threshold",
        "Park hours of 5 a.m. to 11 p.m., and no glass containers",
        "No alcohol in City parks without a state special events liquor permit, filed with the City Clerk at least 30 days ahead",
        "Beer and wine by special permit only at the Riverbottom, La Raza and Rotary park shelters",
        "Amphitheater applications 60 days to 18 months ahead, with insurance, sales tax license and vendor list two weeks out",
        "No sound, lighting, stage lift, security, path lighting or toilets supplied at the amphitheater",
        "Pavilion rentals with tables and chairs included and an eight-hour load-in and load-out block",
        "Fire code questions for tents and generators directed to the Montrose Fire Protection District",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Montrose Parks, Trails and Sports Facilities page and FAQs, the City's Special Events Permit liquor application, the Montrose Rotary Amphitheater page and the Montrose Pavilion Event Center meeting and expo packet. Confirm current requirements with the City Clerk, the Montrose Fire Protection District and your rental provider.",
      closing:
        "Planning a bar at a shelter or event? See the [special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide). For stage and sound at the amphitheater, see the [stage, sound and lighting rental guide](/resources/colorado-stage-av-lighting-rental-guide), and for restrooms, the [event restroom rental guide](/resources/event-restroom-rental-guide).",
    },
    checklist: {
      heading: "Montrose Event Rental Checklist",
      intro: "Pull these details together before you contact Montrose rental companies:",
      items: [
        "Venue: park, amphitheater, Pavilion or private",
        "Guest count and whether it's advertised",
        "Shelter reservation or Events Use Permit",
        "Liquor permit 30 days out, if serving",
        "Insurance certificate naming the City",
        "Sound, lighting and lift for the amphitheater",
        "Portable toilet count from the City",
        "Linens and décor for Pavilion events",
        "Load-in and load-out times",
        "Tent anchoring and a storm plan",
      ],
    },
    faqs: {
      heading: "Montrose Event Rental FAQ",
      items: [
        {
          question: "How do I reserve a park shelter in Montrose?",
          answer:
            "Submit the City Park and Shelter Reservation Request form to the City Clerk's Office. Reservations are first come, first served and cover the shelter only; the park stays open to the public.",
        },
        {
          question: "Can I serve beer or wine at a Montrose park?",
          answer:
            "Alcohol isn't allowed in City parks without a State of Colorado special events liquor permit. Beer and wine are allowed by special permit only in the picnic shelters at Riverbottom, La Raza and Rotary parks. Special event liquor applications are due to the City Clerk at least 30 days before the event.",
        },
        {
          question: "What does the City provide at the Montrose Rotary Amphitheater?",
          answer:
            "Electricity, trash and recycling containers, access to the reserved area and temporary fencing on request. Sound and light equipment, the stage lift, security, path lighting and portable toilets aren't provided; the City sets the toilet count and the organizer pays.",
        },
        {
          question: "Do I need to rent tables and chairs for the Montrose Pavilion?",
          answer:
            "No. The Pavilion's packet says room rentals include tables and chairs, set by staff to your approved layout. Décor is the renter's responsibility, and linens and extra equipment are added rentals through the Pavilion.",
        },
        {
          question: "How far ahead should I book the amphitheater?",
          answer:
            "The application is due at least 60 days and no more than 18 months before the event. Insurance, a city sales tax license and the vendor list must be on file two weeks before the event date.",
        },
      ],
    },
  },
  {
    city: "Rifle",
    state: "Colorado",
    stateCode: "CO",
    slug: "rifle-co",
    county: "Garfield County",
    nearbyCities: ["glenwood-springs-co", "palisade-co", "grand-junction-co", "carbondale-co"],
    metaDescription:
      "Plan event rentals in Rifle, CO: tents, tables and chairs, party rentals, sound and restrooms, plus the City's Events Use Permit, Centennial Park shelter permits, Third Street closures, anchoring rules and Garfield County food plan review.",
    heroSupportingCopy:
      "Compare event rental options for Rifle and the Colorado River valley in western Garfield County, from tents, tables and chairs to party rentals, sound, restrooms and lighting for shelter parties, street events, reunions and backyard celebrations.",
    heroTagline:
      "Rifle runs public events through a 60-day Events Use Permit, gives Third Street closures a 90-day lead time, and doesn't allow temporary structures to be anchored to sidewalks or pavement.",
    categoriesIntro:
      "Explore the rental categories Rifle hosts use most for shelter parties, street events, community festivals, reunions and backyard weddings.",
    localIntro: [
      "Rifle's Parks and Recreation Office is the City's point of contact for events, and it describes its role plainly: not to plan each event, but to facilitate the process, flag potential problems and act as a liaison with City staff. Any event on City property, including streets, that is advertised to the public or involves more than 75 people needs an Events Use Permit, and completed applications are due at least 60 days ahead. Closing Third Street takes a 90-day application, events on the closure must end by 11 p.m., thoroughfares stay open for emergency vehicles, and organizers notify every property within one block 30 days before the event.",
      "Small gatherings often use Centennial Park, where Picnic Shelter 1 and Picnic Shelter 2 can be reserved with a Centennial Park Permit submitted to the Recreation Office no later than 25 days before the event. The permit form is strict: no alcohol on the premises, a separate City Sound Amplification Permit if sound will be projected, no fees charged to guests, and the renter collects and removes all trash. If the existing portable toilets aren't adequate for the group, the renter supplies more. The Community Green and the amphitheater at Centennial Park require a special event permit, and only the two picnic shelters are reserved for exclusive use.",
      "The Events Use Permit's rules affect tent and stage orders directly. Temporary structures can't be anchored to sidewalks or pavement, nothing can be marked or painted on public surfaces, and permittees can't build improvements on public property. Park hours run 5 a.m. to 10 p.m. Events expecting more than 200 people describe a parking and traffic plan, an emergency plan and a sanitation plan listing restrooms, trash cans and handwashing stations. Trash is the organizer's job, including vendor waste, stage construction debris and extra portable toilet service, and every trash receptacle needs a lid. Fireworks and any fire at an event need a separate Fire Department permit.",
      "Alcohol sales at a public event require a special event permit through the City and the State of Colorado, a plan for securing the sale area, and possibly security officers during service, with the City deciding how many. Only nonprofit organizations may apply for a special event liquor permit, so ask the City Clerk's office early. Food at a public event runs through Garfield County Public Health, which asks for an Event Coordinator Plan Review at least 30 days before the event, and vendors who sell anything need a City sales tax license.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Rifle",
      intro: "Common Rifle setups, from shelter parties to street events.",
      items: [
        {
          title: "Centennial Park Shelter Parties",
          description:
            "Reserve Picnic Shelter 1 or 2 at least 25 days ahead, then add [tables and chairs](/categories/table-chair-rentals) and a serving table. Leave the cooler of beer at home; alcohol isn't allowed on the premises.",
          categorySlug: "party-rentals",
        },
        {
          title: "Third Street Events",
          description:
            "A Third Street closure takes a 90-day application and a site plan showing temporary structures, restrooms and trash cans. Tents and canopies on pavement need weights, not anchors into the street.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Restrooms and Handwashing",
          description:
            "Events over 200 people describe a sanitation plan with restroom, trash can and handwashing counts, and shelter renters add portable toilets when the park's aren't enough.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Sound for Park Events",
          description:
            "Projected sound at Centennial Park needs a separate City Sound Amplification Permit. Book the [stage](/categories/stage-rentals) and speakers after the permit is in hand.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Reunions and Family Celebrations",
          description:
            "A shelter or backyard reunion typically needs shade canopies, seating, a [bounce house](/categories/inflatable-rentals) for the kids and lighting for evening. Confirm the park's 10 p.m. closing time.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Backyard Weddings",
          description:
            "Private property avoids the Events Use Permit, so the plan centers on the tent, seating, a dance floor and power. Ask providers about anchoring, delivery access and weather plans.",
          categorySlug: "wedding-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Rifle",
      intro: "Rifle-specific details to settle before you book rentals.",
      items: [
        "An Events Use Permit at least 60 days ahead for City property events that are advertised or involve more than 75 people",
        "A 90-day application for Third Street closures, an 11 p.m. end time and notices to properties within one block",
        "A Centennial Park Permit no later than 25 days before a shelter reservation",
        "No alcohol at Centennial Park, and a City Sound Amplification Permit for projected sound",
        "No temporary structures anchored to sidewalks or pavement",
        "Park hours of 5 a.m. to 10 p.m.",
        "Parking, emergency and sanitation plans for events expecting more than 200 people",
        "Trash removal with lidded receptacles, including vendor and stage waste",
        "A Garfield County Event Coordinator Plan Review 30 days ahead when food is served",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Rifle Host a Special Event page, Events Use Permit Application packet, Park Facility Reservations page and Centennial Park Permit, and Garfield County Public Health temporary event guidance. Confirm current requirements with the City, the Fire Department and your rental provider.",
      closing:
        "Planning a beer garden or food booths? See the [special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide) and the [event food vendor guide](/resources/colorado-event-food-vendor-guide). For restroom counts, see the [event restroom rental guide](/resources/event-restroom-rental-guide).",
    },
    checklist: {
      heading: "Rifle Event Rental Checklist",
      intro: "Pull these details together before you contact Rifle rental companies:",
      items: [
        "Venue and whether it's City property or a street",
        "Guest count and whether it's advertised",
        "Events Use Permit or Centennial Park Permit",
        "Third Street closure and neighbor notices",
        "Sound Amplification Permit",
        "Insurance certificate naming the City",
        "Tent weights for pavement",
        "Restrooms, handwashing and lidded trash cans",
        "Food plan review and vendor sales tax licenses",
        "Fire Department permit for fireworks or fire",
      ],
    },
    faqs: {
      heading: "Rifle Event Rental FAQ",
      items: [
        {
          question: "When do I need an Events Use Permit in Rifle?",
          answer:
            "Any event on City property, including streets, that is advertised to the public or involves more than 75 people needs one. Applications are due at least 60 days before the event, or 90 days for a Third Street closure.",
        },
        {
          question: "How do I reserve a picnic shelter at Centennial Park?",
          answer:
            "Submit the Centennial Park Permit to the Rifle Recreation Office no later than 25 days before the event. Late applications are denied, and only one date can be requested per application.",
        },
        {
          question: "Can I serve alcohol at a Rifle park party?",
          answer:
            "Not at Centennial Park; the permit says no alcohol is permitted on the premises. Selling and serving alcohol at a public event requires a special event permit through the City and State, available only to nonprofit organizations.",
        },
        {
          question: "Can tents be staked or bolted on Rifle streets?",
          answer:
            "No. The City's permit rules say temporary structures can't be anchored to sidewalks or pavement, so canopies on a street closure need weights. Ask your provider how they ballast tents on pavement.",
        },
        {
          question: "Who handles trash at a Rifle event?",
          answer:
            "The organizer does, including vendor waste, stage construction and teardown debris and extra portable toilet service. All trash receptacles need lids, and one is required at each vendor location.",
        },
      ],
    },
  },
  {
    city: "Glenwood Springs",
    state: "Colorado",
    stateCode: "CO",
    slug: "glenwood-springs-co",
    county: "Garfield County",
    nearbyCities: ["rifle-co", "carbondale-co", "basalt-co", "vail-co", "avon-co", "gypsum-co"],
    metaDescription:
      "Plan event rentals in Glenwood Springs, CO: tents, tables and chairs, party rentals, sound and restrooms, plus the Parks and Recreation Facility Use Permit, tent weight rules, fire permits, liquor and security requirements and neighbor notices.",
    heroSupportingCopy:
      "Compare event rental options for Glenwood Springs and eastern Garfield County, from tents, tables and chairs to party rentals, sound, lighting and restrooms for shelter parties, weddings, festivals and street events.",
    heroTagline:
      "Glenwood Springs ties park events to one Facility Use Permit: tents, structures or amplified sound trigger it, most venues don't allow stakes, and a 10-by-10 canopy needs at least 40 pounds on each corner.",
    categoriesIntro:
      "Explore the rental categories Glenwood Springs hosts use most for shelter parties, weddings, Bethel Plaza and 7th Street events, festivals and backyard celebrations.",
    localIntro: [
      "In Glenwood Springs, park events run through one document: the Parks and Recreation Facility Use Permit. The City requires it for activities on its parks, trails, open space, Bethel Plaza and 7th Street that involve exclusive use, a group above the policy's attendance threshold, tents, structures or sound amplification, food or alcohol for the public, or any commercial activity. Small personal gatherings that don't meet those criteria can book a park shelter online in four-hour increments up to 12 months ahead.",
      "Applications are due at least 30 days before the activity, or 60 days when the event also needs a liquor permit or a right-of-way permit, and activities can't be advertised until the permit is approved. Most permits require a site plan showing the activity area, parking, traffic control, emergency access, tent and canopy placement, dumpsters, vendor parking, fencing, portable restrooms, liquor service and inflatables. Events with fireworks, inflatables, hot food service or alcohol provide insurance naming the City as additional insured, and the inflatable or food vendor typically supplies its own certificate.",
      "The tent rules are specific. The City's policy notes that most venues don't allow stakes, so tents are anchored with weights: at least 40 pounds on each corner of a 10-by-10 tent, with larger tents weighted by the rental company. Larger tents and membrane structures need a Glenwood Springs Fire Department temporary structure permit before they go up, with flame resistance certificates, a site plan and a floor plan; inspections are scheduled at least 24 hours ahead on Fire Department workdays. Food tents carry flame resistance tags, propane cylinders need overflow protection valves and an inspection at setup, and each food tent needs a fire extinguisher.",
      "Alcohol, sound and neighbors come as a package. A special event liquor permit is limited to qualifying nonprofit and similar organizations, alcohol service requires professional security, and the City's park rules limit alcohol to beer and wine and prohibit glass. Events with street closures, alcohol service or amplified sound that may exceed the noise code must notify nearby homes and businesses with the date, hours, load-in and load-out times, sound hours and a site plan, and confirm that notice to the City at least three business days ahead. Parks are open 6 a.m. to 10 p.m. Food at a public event also needs an Event Coordinator Plan Review filed with Garfield County at least 30 days ahead.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Glenwood Springs",
      intro: "Common Glenwood Springs setups, from shelter parties to plaza events.",
      items: [
        {
          title: "Shelter Parties",
          description:
            "Personal shelter bookings can be made online in four-hour blocks up to a year ahead. Add [tables and chairs](/categories/table-chair-rentals) and a serving table; a tent or a speaker turns the booking into a Facility Use Permit.",
          categorySlug: "party-rentals",
        },
        {
          title: "Weighted Tents and Canopies",
          description:
            "Plan on weights, not stakes: at least 40 pounds per corner on a 10-by-10, and the rental company's engineering for anything larger. Larger tents also need a Fire Department permit and inspection.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Weddings and Receptions",
          description:
            "Park and plaza receptions combine a tent, seating, a [dance floor](/categories/dance-floor-rentals) and lighting with a liquor plan. Alcohol service requires a qualifying permit holder and professional security.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Bethel Plaza and 7th Street Events",
          description:
            "Both fall under the Facility Use Permit. The City supplies a pre-approved traffic control plan and barricades for 7th Street, and the organizer posts the closure notices and sets up the signs.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Inflatables for Family Events",
          description:
            "[Bounce houses](/categories/inflatable-rentals) need a certificate of insurance from the provider naming the City, and they go on the site plan with your tents and restrooms.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Sound With a Neighbor Plan",
          description:
            "Amplified sound needs the Facility Use Permit, and sound that may exceed the noise code needs advance notice to nearby homes and businesses. Share the [AV](/categories/av-lighting-rentals) schedule in that notice.",
          categorySlug: "av-lighting-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Glenwood Springs",
      intro: "Glenwood Springs-specific details to settle before you book rentals.",
      items: [
        "A Parks and Recreation Facility Use Permit for exclusive use, larger groups, tents, structures, amplified sound, public food or alcohol, or commercial activity",
        "Applications 30 days ahead, or 60 days with a liquor or right-of-way permit, and no advertising until approval",
        "A site plan showing tents, restrooms, inflatables, dumpsters, fencing and emergency access",
        "Weights instead of stakes at most venues, with at least 40 pounds per corner on a 10-by-10 tent",
        "A Fire Department temporary structure permit and inspection for larger tents",
        "Flame resistance tags, inspected propane and fire extinguishers in food tents",
        "Insurance naming the City for fireworks, inflatables, hot food or alcohol",
        "Professional security for alcohol service, and beer and wine only in parks",
        "Neighbor notice for closures, alcohol or loud sound, confirmed three business days ahead",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Glenwood Springs Event Permits page, Park Shelter Rentals page, Parks and Recreation Facility Use Permit Policy (revised September 2024) and application, Resolution 2022-10 park rules, the Fire Department's temporary membrane structure permit application and Garfield County Public Health temporary event guidance. Confirm current requirements with the City, the Glenwood Springs Fire Department and your rental provider.",
      closing:
        "Planning a bar or food vendors? See the [special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide) and the [event food vendor guide](/resources/colorado-event-food-vendor-guide). For tent anchoring, see [Colorado outdoor event tent planning](/resources/colorado-outdoor-event-tent-planning).",
    },
    checklist: {
      heading: "Glenwood Springs Event Rental Checklist",
      intro:
        "Pull these details together before you contact Glenwood Springs rental companies:",
      items: [
        "Venue: park, Bethel Plaza, 7th Street or private",
        "Guest count and event hours",
        "Shelter booking or Facility Use Permit",
        "Site plan with tents and restrooms",
        "Tent weights and Fire Department permit",
        "Insurance certificates from vendors",
        "Liquor permit holder and security",
        "Neighbor notification",
        "Food plan review with Garfield County",
        "Right-of-way permit for closures",
      ],
    },
    faqs: {
      heading: "Glenwood Springs Event Rental FAQ",
      items: [
        {
          question: "When do I need a Facility Use Permit in Glenwood Springs?",
          answer:
            "For activities on City parks, trails, open space, Bethel Plaza or 7th Street that involve exclusive use, larger groups, tents, structures or sound amplification, food or alcohol for the public, or commercial activity. Small personal gatherings can book a shelter online instead.",
        },
        {
          question: "How far ahead do I apply?",
          answer:
            "At least 30 days before the activity, or at least 60 days when you also need a liquor permit or a right-of-way permit. Activities can't be advertised until the permit is approved.",
        },
        {
          question: "Can I stake a tent in a Glenwood Springs park?",
          answer:
            "The City's policy notes that most venues don't allow stakes, so tents are anchored with weights. A 10-by-10 tent needs at least 40 pounds on each corner, and larger tents set by a rental company are weighted based on the company's expertise.",
        },
        {
          question: "Does alcohol at my event need security?",
          answer:
            "Yes. All rentals with alcohol service are required to confirm professional security contracted for the activity, and the liquor permit itself is limited to qualifying nonprofit and similar organizations.",
        },
        {
          question: "Do I have to tell the neighbors about my event?",
          answer:
            "If the activity involves street closures, alcohol service or amplified sound that may exceed the noise code, yes. Notify nearby homes and businesses with the event details and site plan, and confirm the notice to the City at least three business days before the activity.",
        },
      ],
    },
  },
  {
    city: "Englewood",
    state: "Colorado",
    stateCode: "CO",
    slug: "englewood-co",
    county: "Arapahoe County",
    nearbyCities: ["denver-co", "littleton-co", "centennial-co", "greenwood-village-co", "cherry-hills-village-co", "glendale-co"],
    metaDescription:
      "Plan event rentals in Englewood, CO: pavilion reservations, the Park Use Permit for groups over 15, strict park limits on canopies, sound, alcohol and bounce houses, and when a Community Event License applies.",
    heroSupportingCopy:
      "Compare event rental options for Englewood, from canopies, tables and chairs to tents, sound, lighting and restrooms for pavilion parties, block parties, backyard celebrations and community events.",
    heroTagline:
      "Englewood's parks are some of the strictest in the metro for party gear: no alcohol, no amplifiers and no bounce houses, and canopies are capped at 200 square feet. Backyards and permitted community events are where bigger rental setups go.",
    categoriesIntro:
      "Explore the rental categories Englewood hosts use most for pavilion parties, block parties, backyard weddings and community events.",
    localIntro: [
      "Englewood is a compact, older inner-ring suburb on Denver's southern edge in Arapahoe County, and most of its parties happen at one of 14 pavilions in eight City parks or in a backyard. Pavilions are reserved online through Englewood Recreation for a mid-April to mid-October season; for 2026 the window runs from Saturday, April 18 through Sunday, October 11. Each reservation includes the shelter with picnic tables and BBQ grills, and the City now requires a pavilion reservation for any use over two hours in a 24-hour period. There's a limit of five pavilion reservations per calendar year.",
      "Groups that want the park without a pavilion need a Park Use Permit once they pass 15 people, and the City issues no more than four of those per calendar year. Rental plans have to fit the park rules, which are tighter than in most neighboring cities. Alcohol, including 3.2 beer, is prohibited in all Englewood parks, and the City says no permits will be issued for it. Amplifiers aren't allowed, which rules out karaoke machines, microphones and large speakers; small music devices are fine if they don't disturb other park users. Bounce houses, dunk tanks, carnival games, pony rides and booths are also prohibited.",
      "Shade has a hard cap. Park visitors may bring no more than two 10x10 pop-up canopies or one 10x20, staked with stakes no longer than eight inches, for a combined footprint of 200 square feet. Vehicles can't drive into parks, so plan on carrying tables and coolers from the lot. Food trucks need a City of Englewood license and written permission from Parks, Recreation, Library and Golf.",
      "Public events follow a separate track. A Community Event License, filed through the City's iMS portal, is required for temporary activities open to the public with an expected attendance of more than 50 that substantially deviate from the current land use, events that close or affect streets or sidewalks, events held on or affecting City property, and events with two or more vendors or an exterior temporary structure subject to Englewood Fire Marshal regulations. For an event in a park, reserve and pay for the location first, then upload the confirmation with the application. Resident block parties run through the Neighborhood Resources Program's shorter Block Party Application instead, and residents can reserve the City's Block Party Trailer at least 10 days ahead.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Englewood",
      intro: "Common Englewood setups, shaped by the City's park rules.",
      items: [
        {
          title: "Pavilion Birthday Parties and Reunions",
          description:
            "A reserved pavilion comes with picnic tables and grills, so most orders are extra [tables and chairs](/categories/table-chair-rentals), a serving table and up to 200 square feet of pop-up shade. Leave the bounce house and the speakers for a backyard party.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Backyard Celebrations",
          description:
            "Private yards are where Englewood hosts put the frame tent, the inflatable, the DJ and the bar. Measure the yard, check overhead lines and gates, and confirm the tent size with the provider before booking.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Neighborhood Block Parties",
          description:
            "Residents use the Block Party Application rather than the Community Event License. Add folding tables, chairs and a canopy or two to the City's Block Party Trailer, which must be reserved at least 10 days ahead.",
          categorySlug: "party-rentals",
        },
        {
          title: "Community Events and Festivals",
          description:
            "Public events with more than 50 expected guests, two or more vendors or a temporary structure need a Community Event License. Tents, staging, barricades and restrooms all go on the plan the City reviews.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Backyard Weddings",
          description:
            "A small backyard wedding can use a [dance floor](/categories/dance-floor-rentals), string lights and a tent, none of which work in an Englewood park. Ask the provider about delivery access on narrow older lots.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Restrooms for Larger Gatherings",
          description:
            "Community events and big backyard parties often add a portable restroom or restroom trailer and a handwashing station. Show them on any plan you submit to the City.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Englewood",
      intro: "Englewood-specific details to settle before you book rentals.",
      items: [
        "Pavilion reservations online through Englewood Recreation, mid-April to mid-October, required for use over two hours",
        "A limit of five pavilion reservations per calendar year",
        "A Park Use Permit for groups of more than 15 without a pavilion, limited to four per year",
        "No alcohol in parks, with no permits issued",
        "No amplifiers, karaoke machines, microphones or large speakers in parks",
        "No bounce houses, dunk tanks, carnival games or booths in parks",
        "Canopies capped at two 10x10s or one 10x20, with stakes no longer than eight inches",
        "No vehicles in parks, so plan to carry equipment from the parking lot",
        "A Community Event License for public events over 50, closures, City property, multiple vendors or temporary structures",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Englewood Park Rules and Regulations, Parks, Field and Pavilion Rentals, and Host Your Community Event pages, plus the City's Block Party Trailer reservation page. Confirm current requirements with the City of Englewood and your rental provider.",
      closing:
        "Booking a park shelter anywhere in the metro? See the [park pavilion reservation guide](/resources/colorado-park-pavilion-reservation-guide). For tables and seating, see [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need).",
    },
    checklist: {
      heading: "Englewood Event Rental Checklist",
      intro: "Pull these details together before you contact Englewood rental companies:",
      items: [
        "Park, pavilion or private address",
        "Guest count and event hours",
        "Pavilion reservation or Park Use Permit",
        "Canopy count and stake length",
        "Sound plan that fits the park rules",
        "Alcohol plan (private property only)",
        "Community Event License or Block Party Application, if needed",
        "Food truck license and permission",
        "Restrooms and handwashing",
        "Carry distance from parking to the site",
      ],
    },
    faqs: {
      heading: "Englewood Event Rental FAQ",
      items: [
        {
          question: "Can I bring a bounce house to an Englewood park?",
          answer:
            "No. Bounce houses and jump castles are prohibited in Englewood parks and open spaces, as are dunk tanks. Plan inflatables for a private yard instead.",
        },
        {
          question: "How many canopies can I set up at an Englewood pavilion?",
          answer:
            "Park visitors may bring no more than two 10x10 pop-up canopies or one 10x20 pop-up canopy, staked with stakes no longer than eight inches. Total canopy area can't exceed 10 by 20 feet.",
        },
        {
          question: "Can I have a DJ or alcohol at an Englewood park party?",
          answer:
            "No. Amplifiers, including karaoke machines, microphones and large speakers, aren't allowed in Englewood parks, and alcohol is prohibited with no permits issued. Small music devices are allowed if they don't disturb others.",
        },
        {
          question: "When do I need a Community Event License in Englewood?",
          answer:
            "When a temporary activity is open to the public with more than 50 expected attendees and departs from the current land use, closes or affects streets or sidewalks, uses or affects City property, or includes two or more vendors or a temporary structure under Fire Marshal rules. Resident block parties use a separate Block Party Application.",
        },
        {
          question: "Do I need a permit for a big group at an Englewood park without a pavilion?",
          answer:
            "Yes. Groups of more than 15 need a Park Use Permit from Parks, Recreation, Library and Golf, and use over two hours in a 24-hour period now requires a pavilion reservation.",
        },
      ],
    },
  },
  {
    city: "Northglenn",
    state: "Colorado",
    stateCode: "CO",
    slug: "northglenn-co",
    county: "Adams County",
    nearbyCities: ["thornton-co", "westminster-co", "broomfield-co", "commerce-city-co", "federal-heights-co"],
    metaDescription:
      "Plan event rentals in Northglenn, CO: the Special Event Planner, pavilion reservations at E.B. Rains Jr. and Danahy parks, amplified sound permits by wattage, no inflatables in parks, and North Metro Fire tent permits.",
    heroSupportingCopy:
      "Compare event rental options for Northglenn, from tents, tables and chairs to sound, lighting and restrooms for pavilion parties, community events, races and backyard celebrations.",
    heroTagline:
      "Northglenn runs special events through an online planner that sorts out which permits you need, and it regulates park sound by amplifier wattage and decibel limits rather than a simple yes or no.",
    categoriesIntro:
      "Explore the rental categories Northglenn hosts use most for pavilion parties, community events, races and backyard celebrations.",
    localIntro: [
      "Northglenn is an Adams County city just north of Denver, between Thornton and Westminster along I-25, and its event process starts in one place: the City's online Special Event Planner. Anyone planning a private event, a party in the park, or an event open to the public or held on City property completes an application there. The planner asks general questions and then presents the forms that apply. The City asks for applications at least 30 days ahead, allows up to seven business days for processing, and warns that insurance, liquor licenses, amplified sound permits and vending permits can take longer.",
      "The Notice of Intent in the City's special events packet doubles as a rental checklist. It asks about pavilion rentals, park or trail use, races, street closures, alcohol served or sold, amplified sound, any tent or canopy over 400 square feet, structures such as a stage, and generators. Reservable pavilions are at E.B. Rains Jr. Memorial Park and Danahy Park; reservations are posted at each pavilion, and an unreserved pavilion, like those in Northglenn's other parks, is open first come, first served.",
      "Sound gets unusually specific rules. Amplifiers of five watts or less don't need a permit. The Parks director can approve amplifiers over five watts up to 100 watts, and anything over 100 watts goes to the Parks and Recreation Advisory Board, which meets monthly, with applications due by the first Thursday. Permitted sound runs only between 9 a.m. and 9 p.m., stage shows can't exceed 85 dBA at 20 feet, pavilions and open areas can't exceed 85 dBA at the nearest listener, and sound can't exceed 65 dBA at private property boundaries. Applicants must use a decibel meter app, and sound permits aren't issued in residential areas.",
      "Park rules prohibit inflatable play structures, piñatas, silly string, water balloons and glass. Alcohol, amplified music, group use and vending are generally prohibited but can be permitted; events with alcohol need a $1 million general liability certificate naming the City. Park vendors must be fully self-contained because electricity isn't available. In 2026 the City also reenacted its Organized Community Event Permit, required when a group uses a park facility and publicly invites people through notices, social media or other outreach. North Metro Fire Rescue District serves Northglenn and requires construction and operational permits for tents over 400 square feet that aren't open on all sides, or over 700 square feet when open on all sides.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Northglenn",
      intro: "Common Northglenn setups, from pavilion parties to public events.",
      items: [
        {
          title: "Pavilion Parties at E.B. Rains Jr. and Danahy",
          description:
            "Reserve a pavilion, then add [tables and chairs](/categories/table-chair-rentals), a serving table and shade. Skip the bounce house and piñata; both are prohibited in Northglenn parks.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Sound for Park Events",
          description:
            "A small speaker under five watts needs no permit. A DJ or band needs an amplified sound permit sized to the system, with decibel monitoring and a 9 a.m. to 9 p.m. window. Ask the [sound provider](/categories/av-lighting-rentals) for the amplifier wattage.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Community Events and Races",
          description:
            "Publicly advertised park events need an Organized Community Event Permit. Tents over 400 square feet, stages and generators are all flagged on the City's Notice of Intent.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Backyard Parties and Inflatables",
          description:
            "Inflatables are out in City parks, so bounce houses land in backyards. Confirm the anchoring method and power source with the provider.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Backyard and Venue Weddings",
          description:
            "Larger reception tents trigger North Metro Fire permits and inspections. Ask the tent company who files the plans and books the inspection before guests arrive.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Vendor and Food Areas",
          description:
            "Park vendors must be self-contained because there's no electricity. Plan generators, canopies and tables for each booth, and list the generator on the Notice of Intent.",
          categorySlug: "party-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Northglenn",
      intro: "Northglenn-specific details to settle before you book rentals.",
      items: [
        "A Special Event Planner application at least 30 days ahead, with up to seven business days of processing",
        "Reservable pavilions at E.B. Rains Jr. Memorial Park and Danahy Park; others first come, first served",
        "An Organized Community Event Permit for publicly advertised group events in parks",
        "Amplified sound permits over five watts, with Parks Board review over 100 watts",
        "Permitted sound only from 9 a.m. to 9 p.m., with 85 dBA and 65 dBA limits",
        "No inflatables, piñatas, water balloons or glass in parks",
        "A $1 million liability certificate naming the City when alcohol is served or sold",
        "No electricity for park vendors",
        "North Metro Fire permits for tents over 400 square feet, or 700 square feet open on all sides",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Northglenn Special Event Planner, Special Events Packet (Notice of Intent, Amplified Sound Permit, Park Vending Permit and park rules), Pavilion Rentals page, Parks and Open Space page and Council Bill CB-2041 (2026), and North Metro Fire Rescue District's Commercial Tents and Canopies and District Information pages. Confirm current requirements with the City, North Metro Fire and your rental provider.",
      closing:
        "Planning sound or power? See the [stage, sound and lighting guide](/resources/colorado-stage-av-lighting-rental-guide) and the [event generator and power guide](/resources/colorado-event-generator-power-guide).",
    },
    checklist: {
      heading: "Northglenn Event Rental Checklist",
      intro: "Pull these details together before you contact Northglenn rental companies:",
      items: [
        "Park, pavilion or private address",
        "Guest count and event hours",
        "Special Event Planner application",
        "Pavilion reservation",
        "Amplifier wattage and decibel plan",
        "Tent sizes and fire permit question",
        "Stage or generator, if any",
        "Alcohol plan and insurance certificate",
        "Vendor list and power",
        "Restrooms and handwashing",
      ],
    },
    faqs: {
      heading: "Northglenn Event Rental FAQ",
      items: [
        {
          question: "Do I need a permit for music at a Northglenn park?",
          answer:
            "Amplifiers of five watts or less don't need a permit. Over five watts and up to 100 watts needs the Parks director's approval, and over 100 watts needs Parks and Recreation Advisory Board approval. Permitted sound runs from 9 a.m. to 9 p.m. with decibel limits.",
        },
        {
          question: "Can I rent a bounce house for a Northglenn park party?",
          answer:
            "No. Inflatable play structures are prohibited in Northglenn parks, along with piñatas, silly string and water balloons.",
        },
        {
          question: "Which Northglenn pavilions can be reserved?",
          answer:
            "Pavilions at E.B. Rains Jr. Memorial Park and Danahy Park can be reserved through the Northglenn Recreation Center. Reservations are posted at the pavilion, and unreserved pavilions are first come, first served.",
        },
        {
          question: "How far ahead should I apply for a Northglenn special event?",
          answer:
            "The City asks for applications at least 30 days ahead and allows up to seven business days for processing. Insurance, liquor, sound and vending permits can take longer, and Parks Board items must be submitted by the first Thursday of the month.",
        },
        {
          question: "When does a tent need a fire permit in Northglenn?",
          answer:
            "North Metro Fire Rescue District generally requires plan review and construction and operational permits for tents over 400 square feet that aren't open on all sides, or over 700 square feet when open on all sides. The district inspects before the tent is occupied.",
        },
      ],
    },
  },
  {
    city: "Broomfield",
    state: "Colorado",
    stateCode: "CO",
    slug: "broomfield-co",
    county: "City and County of Broomfield",
    nearbyCities: ["westminster-co", "northglenn-co", "erie-co", "boulder-co", "louisville-co", "lafayette-co", "superior-co", "frederick-co", "federal-heights-co"],
    metaDescription:
      "Plan event rentals in Broomfield, CO: B-REx park shelter reservations, permits for bands, inflatables and alcohol, no-stake tent rules, generator needs for inflatables, and North Metro Fire tent permits.",
    heroSupportingCopy:
      "Compare event rental options for Broomfield, from tents, tables and chairs to inflatables, sound, lighting and restrooms for shelter parties, weddings, community events and backyard celebrations.",
    heroTagline:
      "Broomfield is both a city and a county, so park shelters, liquor permits and building permits all run through one government. In its parks, tents and inflatables go up on weights, never stakes.",
    categoriesIntro:
      "Explore the rental categories Broomfield hosts use most for shelter parties, weddings, community events and backyard celebrations.",
    localIntro: [
      "Broomfield sits between Denver and Boulder along US 36 and is a consolidated City and County. That simplifies the paperwork: park shelters, alcohol permits, liquor licensing and building permits all come from the City and County of Broomfield. Park shelters are reserved through B-REx.com, with requests for the coming year opening at 8 a.m. on January 2. Requests are processed in the order received, and a reservation isn't final until Recreation Services confirms it. The Broomfield County Commons and Interlocken West Park shelters aren't available for online requests and have limited availability.",
      "A reservation and paid permit gives sole use of a shelter for the booked time, and parks are open from 5 a.m. to 11 p.m. The City and County requires a permit for large organized events, live bands, inflatables, water use and alcohol, and it asks for prior approval before you bring tents, inflatables, slip 'n slides or a live band, so the permit reflects them. Park reservation permits and alcohol permits take 10 business days to process. Residency is verified in person for resident rates.",
      "Anchoring is the rule rental companies need to hear first: staking isn't permitted for tents or inflatables in Broomfield parks. Use sandbags, water jugs or concrete weights. Inflatables also need a generator, because park outlets don't supply enough power for large items, and driving onto a park isn't allowed. Hosts are responsible for park damage.",
      "Public events that sell alcohol need a Special Event liquor permit from the Clerk's Office, which is separate from the Recreation Services consumption permit. The application checklist asks for a premises diagram showing bars, storage, exits, restrooms, tents, vendors and fencing; a copy of the Broomfield Building Department permit for any temporary stage; and a North Metro Fire Rescue District tent permit or documentation that none is required. A park reservation has to be made first. North Metro Fire generally requires plan review and construction and operational permits for tents over 400 square feet that aren't open on all sides, or over 700 square feet open on all sides, with an inspection before anyone uses the tent. Open space and trail events may need a separate Open Space and Trails Special Use Permit.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Broomfield",
      intro: "Common Broomfield setups, from shelter parties to licensed public events.",
      items: [
        {
          title: "Park Shelter Parties",
          description:
            "Book through B-REx, then add [tables and chairs](/categories/table-chair-rentals) and shade. Any canopy needs prior approval and weights, not stakes.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Bounce Houses in Parks",
          description:
            "Inflatables need a park permit, prior approval, weights instead of stakes and a generator. Ask the inflatable company to bring sandbags and a generator sized for the blower.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Live Bands and DJs",
          description:
            "A live band in a park needs a permit and prior approval. Settle power, stage placement and timing with the [stage provider](/categories/stage-rentals) before the request goes in.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Backyard Weddings and Receptions",
          description:
            "Private property gives more room for frame tents, dance floors and lighting. Larger tents still need North Metro Fire permits and an inspection.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Licensed Public Events",
          description:
            "Beer gardens and festivals need a premises diagram with tents, fencing, restrooms and vendors, plus stage and fire paperwork. Fencing, tents and barricades are usually the core rental order.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Restrooms for Larger Gatherings",
          description:
            "Add portable restrooms or a restroom trailer for big events, and show them on the premises diagram for any licensed event.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Broomfield",
      intro: "Broomfield-specific details to settle before you book rentals.",
      items: [
        "Shelter requests through B-REx.com, opening at 8 a.m. on January 2; County Commons and Interlocken West not online",
        "Permits for large organized events, live bands, inflatables, water use and alcohol",
        "Prior approval for tents, inflatables, slip 'n slides and live bands",
        "No staking: sandbags, water jugs or concrete weights only",
        "A generator for inflatables, since park outlets can't power them",
        "No driving onto parks",
        "Ten business days to process park reservation and alcohol permits",
        "A separate Clerk's Office Special Event liquor permit for alcohol sales, with a premises diagram",
        "North Metro Fire permits for tents over 400 square feet, or 700 square feet open on all sides",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City and County of Broomfield Parks and Park Shelters page, Park Shelter Reservation Info sheet, B-REx Facility Reservations guide and Special Event Alcohol Permit Application Checklist, and North Metro Fire Rescue District's Commercial Tents and Canopies and District Information pages. Confirm current requirements with Broomfield, North Metro Fire and your rental provider.",
      closing:
        "Bringing a bounce house? See the [inflatable and party rental guide](/resources/colorado-inflatable-and-party-rental-guide) and the [event generator and power guide](/resources/colorado-event-generator-power-guide). Selling drinks? See the [special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide).",
    },
    checklist: {
      heading: "Broomfield Event Rental Checklist",
      intro: "Pull these details together before you contact Broomfield rental companies:",
      items: [
        "Park, shelter or private address",
        "Guest count and event hours",
        "B-REx reservation and residency status",
        "Approved list of tents, inflatables and bands",
        "Weights instead of stakes",
        "Generator for inflatables",
        "Alcohol consumption or Special Event liquor permit",
        "Fire permit, if a tent crosses the threshold",
        "Stage permit, if any",
        "Restrooms and handwashing",
      ],
    },
    faqs: {
      heading: "Broomfield Event Rental FAQ",
      items: [
        {
          question: "Can I stake a tent in a Broomfield park?",
          answer:
            "No. Staking isn't permitted for tents or inflatables in Broomfield parks. Use sandbags, water jugs or concrete weights, and ask for prior approval so the items appear on your park permit.",
        },
        {
          question: "Can I have a bounce house at a Broomfield park shelter?",
          answer:
            "With a permit and prior approval. Inflatables must be weighted rather than staked and need a generator, because park outlets don't provide enough power for large items.",
        },
        {
          question: "How do I reserve a Broomfield park shelter?",
          answer:
            "Submit a request through B-REx.com. Requests for the coming year open at 8 a.m. on January 2 and are processed in order. A reservation isn't final until Recreation Services confirms it, and County Commons and Interlocken West aren't available online.",
        },
        {
          question: "Do I need a permit to serve alcohol at a Broomfield park?",
          answer:
            "Yes. Submit an alcohol consumption permit with the park reservation; both take 10 business days to process. Selling alcohol by the drink also requires a Special Event liquor permit from the Clerk's Office.",
        },
        {
          question: "When does a tent need a fire permit in Broomfield?",
          answer:
            "North Metro Fire Rescue District generally requires plan review and construction and operational permits for tents over 400 square feet that aren't open on all sides, or over 700 square feet when open on all sides, with an inspection before use.",
        },
      ],
    },
  },
  {
    city: "Commerce City",
    state: "Colorado",
    stateCode: "CO",
    slug: "commerce-city-co",
    county: "Adams County",
    nearbyCities: ["denver-co", "thornton-co", "brighton-co", "northglenn-co", "hudson-co"],
    metaDescription:
      "Plan event rentals in Commerce City, CO: Park Usage Permits for 25+ guests, shelter rules, no bounce houses in parks, when a Temporary Event and Use Permit applies, and South Adams County Fire tent and food truck permits.",
    heroSupportingCopy:
      "Compare event rental options for Commerce City, from canopies, tables and chairs to tents, sound, staging and restrooms for shelter parties, quinceañeras, block parties, car shows and community events.",
    heroTagline:
      "A rented Commerce City park shelter doesn't need an event permit on its own, but adding amplified music, a stage, a tent over 400 square feet, a trailer generator, food trucks or late hours changes that.",
    categoriesIntro:
      "Explore the rental categories Commerce City hosts use most for shelter parties, quinceañeras, block parties, car shows and community events.",
    localIntro: [
      "Commerce City sits northeast of Denver in Adams County, with recreation centers at Eagle Pointe and Bison Ridge. Park parties start with the Park Usage Permit: any planned, organized event or picnic gathering of 25 or more people on Commerce City park property needs one in advance. Applications are due at least two weeks before the rental date, online or at the Eagle Pointe or Bison Ridge recreation centers, with shelter fees and a security deposit. Larger deposits may be required when an event includes alcohol, canopies, bands or multiple shelters.",
      "Shelter rules shape the rental order. Everything you bring into the park, canopies included, has to be listed on the application, or the deposit is forfeited. Bounce houses and other inflatable play structures aren't allowed in City parks. Rental hours run from 8 a.m. to 10 p.m. Electricity at shelters is complimentary and not guaranteed, so a band or a coffee urn may need its own power plan. Alcohol permits are required to drink beer in the parks, glass is banned everywhere, and in drought conditions the Parks Division can cancel reservations with a full refund. At Pioneer Park, shelters hold up to 75 people each, and the City's Share the Park program now requires a reservation to use shelters at Pioneer and Veterans Memorial parks, with free same-day reservations for up to four hours.",
      "Bigger events follow the City's organized event rules. An organized event is a prearranged activity that may attract more than 50 people at one time, such as a public concert, parade, festival, block party, flea market or grand opening. It needs a Temporary Event and Use Permit (TEU), filed through eTRAKiT at least 30 days ahead. Events at a rented park shelter, weddings at reception halls and events in private residences are normally exempt, but a TEU is required for any of them that adds amplified music, an erected stage, a tent or air-supported membrane over 400 square feet, a trailer-mounted generator, food trucks, or activity before 8 a.m. or after 8 p.m.",
      "The TEU site plan reads like a rental manifest: temporary structures, tents and canopies, fencing type and height, restrooms or portable toilets, the source of electricity and a generator's kilowatt rating, stages, sound and lighting, trash containers, booths, and manufacturer documentation for tents and stages. South Adams County Fire Department covers Commerce City and requires operational permits for most tents and membrane structures, filed through its permit portal. It also requires an operational permit for food trucks with equipment that produces smoke or grease-laden vapors.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Commerce City",
      intro: "Common Commerce City setups, from shelter parties to permitted events.",
      items: [
        {
          title: "Shelter Birthday Parties and Quinceañeras",
          description:
            "Reserve two weeks ahead and list every canopy and rental item on the application. Add [tables and chairs](/categories/table-chair-rentals), linens and decor, but leave out bounce houses, which aren't allowed in City parks.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Shelter Events With a DJ or Band",
          description:
            "Amplified music turns a shelter rental into a TEU event. Apply 30 days ahead and plan power, since shelter electricity isn't guaranteed.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Block Parties and Car Shows",
          description:
            "Block parties and car shows are organized events that need a TEU. Barricades, canopies, tables and portable toilets go on the site plan.",
          categorySlug: "party-rentals",
        },
        {
          title: "Backyard Celebrations",
          description:
            "Events in private residences don't need a TEU by default. A large tent, a stage or a trailer generator still triggers one, so check the order with the provider.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Festivals and Community Events",
          description:
            "Public events with stages, vendor rows and food trucks need a TEU and South Adams County Fire permits for tents and cooking trucks. Book [staging](/categories/stage-rentals) with manufacturer documentation for the site plan.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Restrooms for Larger Gatherings",
          description:
            "Park restrooms can be limited for large crowds. Portable toilets or a restroom trailer belong on the TEU site plan.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Commerce City",
      intro: "Commerce City-specific details to settle before you book rentals.",
      items: [
        "A Park Usage Permit for organized events or picnics of 25 or more, at least two weeks ahead",
        "Every canopy and rental item listed on the park application",
        "No bounce houses or inflatable play structures in City parks",
        "Shelter rental hours from 8 a.m. to 10 p.m., with electricity not guaranteed",
        "Alcohol permits for beer in parks, and no glass",
        "Reservations now required for shelters at Pioneer and Veterans Memorial parks",
        "A TEU through eTRAKiT at least 30 days ahead for organized events of more than 50",
        "A TEU even at a shelter or home for amplified music, a stage, tents over 400 square feet, trailer generators, food trucks or hours outside 8 a.m. to 8 p.m.",
        "South Adams County Fire operational permits for most tents and for cooking food trucks",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Commerce City Park Property Ordinances, Rules and Regulations; Rent/Reserve a Space; Park Shelter and Trail Rentals; Pioneer Park; and Organized Event pages, and the South Adams County Fire Department Operational Permit page. Confirm current requirements with the City, South Adams County Fire and your rental provider.",
      closing:
        "Bringing a generator or food trucks? See the [event generator and power guide](/resources/colorado-event-generator-power-guide) and the [event food vendor guide](/resources/colorado-event-food-vendor-guide).",
    },
    checklist: {
      heading: "Commerce City Event Rental Checklist",
      intro: "Pull these details together before you contact Commerce City rental companies:",
      items: [
        "Park, shelter or private address",
        "Guest count and event hours",
        "Park Usage Permit and equipment list",
        "Sound plan and TEU question",
        "Tent sizes and fire permit",
        "Power source and generator kilowatt rating",
        "Alcohol permit, if any",
        "Food truck list and fire permits",
        "Restrooms and trash",
        "Site plan for any TEU",
      ],
    },
    faqs: {
      heading: "Commerce City Event Rental FAQ",
      items: [
        {
          question: "Do I need a permit for a party at a Commerce City park?",
          answer:
            "Any organized event or picnic gathering of 25 or more people on City park property needs a Park Usage Permit in advance. Apply at least two weeks before the rental date.",
        },
        {
          question: "Can I bring a bounce house to a Commerce City park?",
          answer:
            "No. Bounce houses and other inflatable play structures aren't allowed in Commerce City parks, and bringing one forfeits the deposit.",
        },
        {
          question: "When does a shelter party need a Temporary Event and Use Permit?",
          answer:
            "A rented park shelter is normally exempt, but a TEU is required if the event adds amplified music, an erected stage, a tent or membrane over 400 square feet, a trailer-mounted generator, food trucks, or runs before 8 a.m. or after 8 p.m. Apply through eTRAKiT at least 30 days ahead.",
        },
        {
          question: "Is electricity available at Commerce City park shelters?",
          answer:
            "Many shelters have lights and outlets, but the City says electricity is complimentary and not guaranteed. Plan backup power for anything essential, and note that a trailer-mounted generator triggers a TEU.",
        },
        {
          question: "Who issues fire permits for tents in Commerce City?",
          answer:
            "South Adams County Fire Department requires operational permits for most tents and membrane structures, submitted through its permit portal. Food trucks that produce smoke or grease-laden vapors also need a fire operational permit.",
        },
      ],
    },
  },
  {
    city: "Brighton",
    state: "Colorado",
    stateCode: "CO",
    slug: "brighton-co",
    county: "Adams County",
    nearbyCities: ["commerce-city-co", "thornton-co", "hudson-co", "fort-lupton-co"],
    metaDescription:
      "Plan event rentals in Brighton, CO: park shelter reservations by phone, the free group permit for 25+ guests, bounce house and music limits, special event liquor permits, and Brighton Fire tent, generator and anchoring rules.",
    heroSupportingCopy:
      "Compare event rental options for Brighton, from tents, tables and chairs to sound, lighting and restrooms for shelter parties, farm-edge weddings, community events and backyard celebrations.",
    heroTagline:
      "Brighton Fire Rescue District doesn't accept water-filled barrels as tent anchors unless the tent manufacturer approves them, and it wants generators fenced off at least 20 feet from tents. Ask the tent company about anchoring early.",
    categoriesIntro:
      "Explore the rental categories Brighton hosts use most for shelter parties, weddings, community events and backyard celebrations.",
    localIntro: [
      "Brighton sits on the South Platte River in Adams County, where the northeast metro meets open farmland. Park shelters are booked through the Brighton Recreation Center rentals desk by phone or in person while the City updates its online system, and payment is due when you reserve. Reservations open on the first business day of the year and must be made at least 10 days ahead; a reservable shelter not booked by then is first come, first served. Reservable shelters include Benedict, Brighton, BJAA, Carmichael, Dewey Strong, Donelson, Farmers and Pheasant Ridge parks.",
      "Large groups need paperwork even without a shelter. City ordinance requires a group permit for a gathering of more than 25 guests in a city park, arranged through the rentals desk at least 10 days ahead, with no fee. Shelter details vary by park. At Benedict Park, the reservable shelters seat 24 to 32 people, electricity is limited, no music permits are allowed, and bounce houses need a special permit. Parks close at 10 p.m., and there are no refunds for bad weather.",
      "Selling alcohol at a public event requires a Special Event Permit from the City of Brighton Liquor Licensing Authority, available to nonprofits and other qualifying organizations. A complete application is due at the City Clerk's Office at least 30 days ahead, with 45 recommended, and includes a premises diagram, a written control plan with security, and liquor training verification. A public notice must be posted at the location at least 10 days before the authority considers the application.",
      "Brighton Fire Rescue District enforces the 2021 International Fire Code with amendments and inspects event facilities before and during events. Its tent permit application asks for a dimensioned site plan, a layout showing tables, dance floors, platforms and cooking appliances with the expected headcount, exit details for tents with more than two sides, and the supplier's Certificate of Flame Resistance. The district's event requirements set clear spacing: generators at least 20 feet from tents and fenced off from the public, portable generators 25 feet from combustibles or public areas, no refueling while the event is open, and no outdoor cooking that produces sparks or grease within 20 feet of a tent. Tents need one 2A:10BC extinguisher per 500 square feet, and water-filled barrels aren't acceptable anchors unless the tent manufacturer approves them.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Brighton",
      intro: "Common Brighton setups, from shelter parties to farm-edge receptions.",
      items: [
        {
          title: "Shelter Parties and Reunions",
          description:
            "Call the rentals desk at least 10 days ahead, then add [tables and chairs](/categories/table-chair-rentals) to the shelter's seating. Groups over 25 without a shelter need the free group permit.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Farm-Edge and Backyard Weddings",
          description:
            "Open acreage invites a large frame tent and a [dance floor](/categories/dance-floor-rentals). Brighton Fire's tent application asks for the table and dance floor layout, so share the floor plan with the tent company early.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Tents and Anchoring",
          description:
            "Ask how the tent will be anchored. Water barrels aren't accepted by Brighton Fire unless the tent manufacturer approves them, and anchor type, size and weight go on the plan.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Generators and Lighting",
          description:
            "Rural sites and shelters with limited electricity often need a generator. Place it at least 20 feet from tents, fence it off from guests and refuel only when the event is closed.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Bounce Houses",
          description:
            "Bounce houses need a special permit at Benedict Park; ask the rentals desk about other parks. Backyard parties avoid the park permit but still need secure anchoring.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Restrooms for Larger Gatherings",
          description:
            "Weddings and community events away from park buildings usually need portable restrooms or a restroom trailer and handwashing stations.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Brighton",
      intro: "Brighton-specific details to settle before you book rentals.",
      items: [
        "Shelter reservations by phone or in person at least 10 days ahead, paid at booking",
        "A free group permit for more than 25 guests in a park, at least 10 days ahead",
        "Limited electricity and no music permits at Benedict Park; a special permit for bounce houses there",
        "Parks closed at 10 p.m., and no refunds for weather",
        "A Special Event liquor permit at least 30 days ahead (45 recommended), with posted public notice",
        "A Brighton Fire tent permit with site plan, layout and flame-resistance certificate for larger tents",
        "Generators 20 feet from tents and fenced from the public; no refueling during the event",
        "No water-barrel anchors unless the tent manufacturer approves them",
        "One fire extinguisher per 500 square feet of tent",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer:
        "Details here summarize the City of Brighton Facility Rentals page, Benedict Park and Brighton Park facility pages, park shelter FAQ and Special Event Permit procedures, and Brighton Fire Rescue District's Tent Permit Application and Special Event Temporary Facilities and Food Concessions requirements. City pages list different shelter seasons and fees, and the district's two forms word the tent and canopy permit thresholds differently, so confirm the current season and the tent permit threshold for your setup with the City, Brighton Fire and your rental provider.",
      closing:
        "Planning power for a rural site? See the [event generator and power guide](/resources/colorado-event-generator-power-guide). For tents, see [Colorado outdoor event tent planning](/resources/colorado-outdoor-event-tent-planning).",
    },
    checklist: {
      heading: "Brighton Event Rental Checklist",
      intro: "Pull these details together before you contact Brighton rental companies:",
      items: [
        "Park, shelter or private address",
        "Guest count and event hours",
        "Shelter reservation or group permit",
        "Tent sizes, sides and anchoring method",
        "Table, dance floor and cooking layout",
        "Flame-resistance certificate from the tent supplier",
        "Generator location and fencing",
        "Liquor permit and public notice, if selling",
        "Restrooms and handwashing",
        "Wind plan for open ground",
      ],
    },
    faqs: {
      heading: "Brighton Event Rental FAQ",
      items: [
        {
          question: "How do I reserve a park shelter in Brighton?",
          answer:
            "Call or visit the Brighton Recreation Center rentals desk; online reservations aren't available yet. Book at least 10 days ahead, and pay at the time of the reservation.",
        },
        {
          question: "Do I need a permit for a big group at a Brighton park?",
          answer:
            "Yes. A gathering of more than 25 guests in a city park needs a group permit, arranged through the rentals desk at least 10 days ahead. There's no fee.",
        },
        {
          question: "Can I use water barrels to anchor a tent in Brighton?",
          answer:
            "Brighton Fire Rescue District doesn't consider water-filled barrels acceptable anchorage unless the tent manufacturer specifically approves them. The tent must be anchored and stable enough to resist weather-related collapse.",
        },
        {
          question: "Where can a generator go at a Brighton event?",
          answer:
            "Brighton Fire requires generators to be at least 20 feet from tents and isolated from the public by fencing or an enclosure. Portable generators must be 25 feet from combustibles or public areas, and refueling can't happen while the event is open.",
        },
        {
          question: "How far ahead do I apply for a liquor permit in Brighton?",
          answer:
            "Submit a complete Special Event Permit application to the City Clerk's Office at least 30 days ahead; 45 days is recommended. A public notice must be posted at the site at least 10 days before the Liquor Licensing Authority considers it.",
        },
      ],
    },
  },
  {
    city: "Wheat Ridge",
    state: "Colorado",
    stateCode: "CO",
    slug: "wheat-ridge-co",
    county: "Jefferson County",
    nearbyCities: ["lakewood-co", "arvada-co", "golden-co", "denver-co", "edgewater-co"],
    metaDescription: "Plan event rentals in Wheat Ridge, CO: pavilion reservations, the park permit for groups over 25, no-stake and inflatable rules, Special Event Permit triggers, fire approval for large tents and liquor permits.",
    heroSupportingCopy: "Compare event rental options for Wheat Ridge, from tables, chairs and pop-up canopies to sound, lighting and restrooms for pavilion parties, backyard celebrations and community events.",
    heroTagline: "Wheat Ridge park rules don't allow stakes to be driven into the ground, so any permitted tent or canopy in a city park has to be held down with weights. Ask the rental company to bring them.",
    categoriesIntro: "Explore the rental categories Wheat Ridge hosts use most for pavilion parties, backyard celebrations and community events.",
    localIntro: [
      "Wheat Ridge sits between Denver and the foothills in Jefferson County, with Clear Creek and its greenbelt running across the north side of the city. Park pavilions are reserved by calling the Recreation Center at 303-231-1300; Wheat Ridge residents can book starting January 2 and non-residents starting February 1. Neighborhood pavilions at parks such as Fruitdale, Panorama and Paramount seat about 30 (Randall Park's is for residents only), and the large pavilions are at Anderson, Discovery and Prospect parks, with Prospect listed for up to 150 people.",
      "Group size brings its own permit. The City Code requires a permit for any group of more than 25 people in a park, and the Parks and Trail Special Use Permit form says a park permit is needed unless the group has rented a pavilion or athletic space with room for everyone. Parks are open 5 a.m. to 10 p.m., while greenbelt areas, Johnson Park and Wheat Ridge Historical Park close at sunset. Public address systems and other amplification, and organized dances, need a permit from the Parks and Recreation director. The code allows beer to be consumed in parks when it's bought and consumed lawfully, but other alcohol needs a special event permit, and glass bottles aren't allowed.",
      "The equipment rules are strict. Tents, canopies and inflatable devices can go up in a park only with the director's permit, and stakes may not be driven into the ground. The City's general park rules page goes further and says inflatable devices are prohibited in all Wheat Ridge parks, so plan a bounce house for a backyard rather than a pavilion. The City's Special Event Guide prefers pop-up tents, requires approval from the local fire district for any tent or canopy over 400 square feet, and requires a fire-retardant certificate for any tent used for cooking.",
      "Bigger events use the Special Event Permit Application. The guide lists its triggers: a large impact on the City, an event four hours or longer, closing a street, park or trail, an exemption from the noise ordinance, significantly reducing public enjoyment of a public space, or serving or selling alcohol. New and returning events start with a review meeting and apply at least 90 days ahead. Bleachers, stages and other structures need a Community Development inspection and permit, and the event coordinator contracts portable toilets directly. Qualifying nonprofits selling alcohol apply to the City Clerk at least 30 days ahead, and a public notice is posted at the site for at least 10 days.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Wheat Ridge",
      intro: "Common Wheat Ridge setups, from pavilion parties to backyard receptions.",
      items: [
        {
          title: "Pavilion Birthdays and Reunions",
          description: "Neighborhood pavilions seat about 30, so larger groups book Anderson, Discovery or Prospect, or add [tables and chairs](/categories/table-chair-rentals) on the lawn. Groups over 25 without a pavilion need a park permit.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Weighted Canopies",
          description: "Pop-up canopies need the director's permit in a park, and stakes aren't allowed. Order weights for every leg, and get fire district approval before anything over 400 square feet goes up.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Backyard Bounce Houses",
          description: "The City's park rules page prohibits inflatables in parks, so bounce houses belong at home. Ask the provider how it anchors on your lawn and how much clear space the unit needs.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Backyard Receptions",
          description: "Private yards avoid the park rules on tents and stakes. A frame tent with a [dance floor](/categories/dance-floor-rentals) suits graduations and small weddings; ask the tent company how it will anchor.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Sound for Park Events",
          description: "Amplification and organized dances in a park need the director's permit. Settle that before you book a DJ or speakers.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Restrooms for Community Events",
          description: "Special event organizers contract portable toilets themselves, and the City's guide includes a planning chart based on attendance and event length.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Wheat Ridge",
      intro: "Wheat Ridge-specific details to settle before you book rentals.",
      items: [
        "Pavilion reservations by phone, from January 2 for residents and February 1 for non-residents",
        "A park permit for groups over 25 that a pavilion or field rental doesn't cover",
        "No stakes in park ground; tents, canopies and inflatables need the director's permit",
        "Inflatables listed as prohibited on the City's park rules page",
        "Fire district approval for tents or canopies over 400 square feet",
        "A fire-retardant certificate for any tent used for cooking",
        "Special Event Permit applications at least 90 days ahead",
        "Beer allowed in parks; other alcohol only under a special event permit; no glass bottles",
        "Parks closed 10 p.m. to 5 a.m.; greenbelts closed at sunset",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Wheat Ridge Parks and Recreation pages on park pavilion rentals, park rules (City Code Chapter 17), the Parks and Trail Special Use Permit request and the Special Event Guide, plus the City Clerk's special event liquor permit application. The City Code allows tents, canopies and inflatables by permit while the general park rules page says inflatables are prohibited in all parks, and the code and the permit form word the group threshold differently (more than 25 versus 25 or more), so confirm with Parks and Recreation before you book.",
      closing: "Booking a pavilion? See the [park pavilion reservation guide](/resources/colorado-park-pavilion-reservation-guide). Closing your street for a party? See the [Colorado block party permit guide](/resources/colorado-block-party-permit-guide).",
    },
    checklist: {
      heading: "Wheat Ridge Event Rental Checklist",
      intro: "Pull these details together before you contact Wheat Ridge rental companies:",
      items: [
        "Park, pavilion or private address",
        "Guest count and event hours",
        "Pavilion reservation or group park permit",
        "Canopy sizes and leg weights",
        "Fire district approval for tents over 400 sq ft",
        "Cooking plan and fire-retardant tent certificate",
        "Sound or dance permit, if needed",
        "Alcohol plan",
        "Restrooms and handwashing",
        "Backyard space for any inflatable",
      ],
    },
    faqs: {
      heading: "Wheat Ridge Event Rental FAQ",
      items: [
        {
          question: "Can I stake a tent in a Wheat Ridge park?",
          answer: "No. The City Code says stakes may not be driven into the ground, and tents and canopies in parks need a permit from the Parks and Recreation director. Plan on weighted legs instead.",
        },
        {
          question: "Are bounce houses allowed in Wheat Ridge parks?",
          answer: "The City's park rules page says inflatable devices are prohibited in all Wheat Ridge parks, though the City Code allows them by the director's permit. Ask Parks and Recreation before you book, or plan the bounce house for a backyard.",
        },
        {
          question: "When can I reserve a Wheat Ridge park pavilion?",
          answer: "Call the Recreation Center at 303-231-1300. Residents can reserve starting January 2, and non-residents starting February 1.",
        },
        {
          question: "Do I need a permit for a large group in a Wheat Ridge park?",
          answer: "Yes, for more than 25 people, unless your pavilion or athletic space reservation has capacity for the group. Submit the Parks and Trail Special Use Permit request to Parks and Recreation.",
        },
        {
          question: "Can we drink beer at a Wheat Ridge park party?",
          answer: "The City Code allows beer to be consumed in parks when it's bought and consumed lawfully, but other alcohol needs a special event permit, and glass bottles aren't allowed. Selling any alcohol requires a special event permit.",
        },
      ],
    },
  },
  {
    city: "Golden",
    state: "Colorado",
    stateCode: "CO",
    slug: "golden-co",
    county: "Jefferson County",
    nearbyCities: ["wheat-ridge-co", "lakewood-co", "arvada-co"],
    metaDescription: "Plan event rentals in Golden, CO: online pavilion reservations, Special Event Permit triggers, 40-pound tent leg weights, the 700 sq ft Golden Fire tent permit, generator rules, block parties and park alcohol rules.",
    heroSupportingCopy: "Compare event rental options for Golden, from tents, tables and chairs to sound, lighting, generators and restrooms for pavilion parties, backyard weddings, block parties and downtown events.",
    heroTagline: "Golden's event guide requires at least 40 pounds of weight on every tent leg at permitted events, and it doesn't accept water jugs or concrete blocks as weights. Confirm the weights with your tent provider before setup day.",
    categoriesIntro: "Explore the rental categories Golden hosts use most for pavilion parties, backyard weddings, block parties and community events.",
    localIntro: [
      "Golden sits where Clear Creek leaves the foothills, between the mesas and the mountains, and its park pavilions book through a short summer season. Reservations are made online at least seven days ahead, every rental covers a six-hour window, and the 2026 season ran from mid-May through September, with dates outside it first come, first served. The Lions Park East and West pavilions allow up to 40 people per rental, and the Golden Heights Pavilion up to 60. Parking at Lions Park falls under the City's managed parking system, so check it before you plan deliveries.",
      "Golden's parks are dry by default. Alcohol is prohibited in any park without the City Manager's written approval through a Special Event or Open Container Permit, and only certain rental pavilions allow an Open Container Permit application with the rental. Glass containers are banned at all times. The City says you'll most likely need a Special Event Permit if attendance is 50 or more, alcohol is served or sold, amplified sound goes beyond announcements or a simple boom box, vendors sell goods or services, or the event uses tents, bleachers, a stage or inflatables, closes a street or affects public use of a park.",
      "The City's event guide is unusually specific about rentals. Every tent at a permitted event needs at least 40 pounds per leg from concrete-filled PVC, tent sandbags or secured weight plates; water jugs, concrete blocks, coolers and single bricks don't count, and bungees can't be used to tie weights down. Tent groupings can't exceed 700 square feet, with 12 feet between groupings, and a tent or grouping of 700 square feet or more is a large tent that needs a Golden Fire Department operational permit, submitted by the tent supplier. Inflatables may need a separate fire inspection, and generators must sit 10 feet from combustibles and 20 feet from tents, behind a guard with 3 feet of clearance.",
      "Public events need long lead times. A new event submits a New Event Application at least 180 days ahead for committee review, and a returning event submits the full application at least 90 days ahead; the host's certificate of insurance naming the City is due 14 days before the event. Neighborhood parties are simpler. A block party permit can close a residential street, add an open container permit and allow amplified music, which must end by 9:30 p.m. on weekdays or 10:30 p.m. on weekends. The application needs signed neighbor petitions and a site plan showing barricades, tents and tables, and it's due at least 21 days ahead.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Golden",
      intro: "Common Golden setups, from pavilion parties to block parties.",
      items: [
        {
          title: "Pavilion Parties",
          description: "Lions Park pavilions cap rentals at 40 people and Golden Heights at 60, and each rental runs six hours. Fit setup and cleanup inside the window, and add [tables and chairs](/categories/table-chair-rentals) as needed.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Backyard and Foothill Weddings",
          description: "Private property avoids the park alcohol rules. A frame tent with a [dance floor](/categories/dance-floor-rentals) works well; on breezy foothill lots, ask how the tent will be anchored.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Tents and Weights",
          description: "At permitted events, every tent leg needs 40 pounds of approved weight, and a tent or grouping of 700 square feet or more needs a Golden Fire permit from the supplier.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Block Parties",
          description: "A block party permit can close the street and cover music and an open container permit. Show every tent and table on the site plan and apply at least 21 days ahead.",
          categorySlug: "party-rentals",
        },
        {
          title: "Generators and Sound",
          description: "Generators go 20 feet from tents behind a guard, with a 2A:20BC extinguisher nearby. Amplified sound beyond a boom box usually means a Special Event Permit.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Restrooms for Public Events",
          description: "The City says park restrooms don't count toward event needs, at least 10 percent of event restrooms must be accessible, and units can't arrive more than a day early.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Golden",
      intro: "Golden-specific details to settle before you book rentals.",
      items: [
        "Online pavilion reservations at least seven days ahead, in six-hour windows",
        "Pavilion caps of 40 people at Lions Park and 60 at Golden Heights",
        "No alcohol in parks without a Special Event or Open Container Permit, and no glass ever",
        "Special Event Permit triggers: 50+ attendees, alcohol, amplified sound, vendors, tents, stages, inflatables or street closures",
        "At least 40 pounds per tent leg at permitted events; water jugs and concrete blocks don't qualify",
        "A Golden Fire operational permit for tents or tent groupings of 700 square feet or more",
        "Generators 20 feet from tents and guarded, with an extinguisher nearby",
        "New events 180 days ahead, returning events 90 days, and the insurance certificate 14 days before",
        "Block party applications 21 days ahead; amplified music ends 9:30 p.m. weekdays and 10:30 p.m. weekends",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Golden's Park Rules and pavilion reservation pages, its Special Events page and Event Guide, and its Block Party page. The City's pages list the pavilion season dates and weekend rates slightly differently, so confirm current terms with the City when you book.",
      closing: "Planning a street party? See the [Colorado block party permit guide](/resources/colorado-block-party-permit-guide). For generators, see the [event generator and power guide](/resources/colorado-event-generator-power-guide).",
    },
    checklist: {
      heading: "Golden Event Rental Checklist",
      intro: "Pull these details together before you contact Golden rental companies:",
      items: [
        "Pavilion, park, street or private address",
        "Guest count and event hours",
        "Pavilion reservation or Special Event Permit",
        "Tent sizes, groupings and leg weights",
        "Golden Fire permit for large tents",
        "Generator location and guard",
        "Alcohol permit, if any",
        "Block party petitions and site plan",
        "Accessible restrooms and handwashing",
        "Insurance certificate naming the City, for permitted events",
      ],
    },
    faqs: {
      heading: "Golden Event Rental FAQ",
      items: [
        {
          question: "How do I reserve a park pavilion in Golden?",
          answer: "Reserve online at least seven days ahead. Each rental has a six-hour window, and dates outside the reservation season are first come, first served.",
        },
        {
          question: "Can I have alcohol at a Golden park pavilion?",
          answer: "Only with the City Manager's written approval through a Special Event or Open Container Permit, and only certain rental pavilions allow an Open Container Permit with the rental. Glass containers are prohibited at all times.",
        },
        {
          question: "How much weight does a tent need at a Golden event?",
          answer: "The City's event guide requires at least 40 pounds per tent leg, using concrete-filled PVC, tent sandbags or secured weight plates. Water jugs, concrete blocks and coolers aren't acceptable.",
        },
        {
          question: "When does a tent need a Golden Fire Department permit?",
          answer: "When a single tent or a grouping of tents is 700 square feet or larger. The tent supplier submits the operational permit.",
        },
        {
          question: "How far ahead do I apply for a block party in Golden?",
          answer: "At least 21 days before the party; later applications won't be considered. Include signed street closure petitions, a map and a site plan showing barricades, tents and tables.",
        },
      ],
    },
  },
  {
    city: "Lone Tree",
    state: "Colorado",
    stateCode: "CO",
    slug: "lone-tree-co",
    county: "Douglas County",
    nearbyCities: ["centennial-co", "parker-co", "littleton-co", "castle-rock-co", "castle-pines-co", "greenwood-village-co"],
    metaDescription: "Plan event rentals in Lone Tree, CO: South Suburban shelter reservations, inflatable insurance and stake locates, when the City's Special Event Permit applies, its 90-day deadline, and South Metro Fire tent permits.",
    heroSupportingCopy: "Compare event rental options for Lone Tree, from tents, tables and chairs to inflatables, sound and restrooms for park shelter parties, neighborhood events and backyard celebrations.",
    heroTagline: "Lone Tree's community parks are run through South Suburban Parks and Recreation, which needs a $1 million certificate of insurance naming the District before a bounce house or climbing wall is used. Ask the rental company for it early.",
    categoriesIntro: "Explore the rental categories Lone Tree hosts use most for shelter parties, neighborhood events and backyard celebrations.",
    localIntro: [
      "Lone Tree is a Douglas County city on the south edge of the metro, with trails linking Prairie Sky Park, the Willow Creek Trail, Bluffs Regional Park and the East/West Regional Trail. The City points residents to South Suburban Parks and Recreation for park permits and reservations at its community parks, including Prairie Sky Park and Sweetwater Park. South Suburban takes shelter and field requests online only, asks for about a week of processing time, and requires the rental block to include setup and cleanup.",
      "South Suburban's rules shape the rental order. Inflatables and climbing walls are allowed once the District has a $1 million certificate of insurance from the rental company naming South Suburban as additional insured. If tents or inflatables will be staked, call the permit office a week before the event so buried lines can be located, and inflatables that need water carry an extra fee. Glass is prohibited, alcohol isn't allowed in South Suburban parks unless the event is a nonprofit fundraiser with municipal permits, and amplified sound has to be listed on the shelter reservation. Large rentals that need fields next to shelters, trail use or shelters outside the online system are special events that need written approval 90 days ahead.",
      "The City's own Special Event Permit applies to events that close all or part of a street or sidewalk, organized activities that affect City property, facilities or routine services, and gatherings of 50 or more that interfere with normal pedestrian or vehicle traffic. Concerts, fairs, festivals and block parties are listed as examples, while small gatherings such as a park shelter rental for a birthday party don't need one. The City Clerk must receive the application no later than 90 days and no earlier than six months before the event. It asks for a traffic plan, the number and location of portable toilets and trash containers, a cleanup plan, and proof of insurance naming the City or a waiver request.",
      "South Metro Fire Rescue serves Lone Tree and requires permits for tents and temporary special event structures over 400 square feet, which covers many tents rented for graduations, company picnics and backyard receptions. Ask the tent company who files the permit and how much lead time it needs. Temporary uses that require a Temporary Use Permit under the City's development code go through that process rather than the special event permit.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Lone Tree",
      intro: "Common Lone Tree setups, from shelter parties to neighborhood events.",
      items: [
        {
          title: "Shelter Birthday Parties",
          description: "Small shelter parties don't need a City Special Event Permit. Book the shelter online with setup time included, then add [tables and chairs](/categories/table-chair-rentals) for guests beyond the shelter's seating.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Bounce Houses at Park Shelters",
          description: "South Suburban needs the rental company's $1 million insurance certificate naming the District before the party, plus a locate call a week ahead if the unit will be staked.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Neighborhood and HOA Events",
          description: "An event that closes a street becomes a City special event, with the application due at least 90 days ahead. Plan barricades and the traffic plan before you finalize rentals.",
          categorySlug: "party-rentals",
        },
        {
          title: "Tents",
          description: "Tents over 400 square feet need South Metro Fire Rescue permits. In South Suburban parks, staked tents also need a utility locate a week ahead.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Sound for Shelter Parties",
          description: "List amplified sound on your South Suburban shelter reservation. Many parks border homes, and the District can remove sound systems that aren't used with discretion.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Restrooms for Larger Events",
          description: "The City's special event application asks for the number and location of portable toilets and trash containers, so size the restrooms before you apply.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Lone Tree",
      intro: "Lone Tree-specific details to settle before you book rentals.",
      items: [
        "Online-only South Suburban shelter reservations, with setup and cleanup inside the rental block",
        "A $1 million certificate of insurance naming South Suburban for inflatables and climbing walls",
        "A utility locate call a week ahead for staked tents or inflatables",
        "No alcohol in South Suburban parks except nonprofit fundraisers with municipal permits, and no glass",
        "Amplified sound listed on the shelter reservation",
        "South Suburban special event requests in writing 90 days ahead",
        "A City Special Event Permit for street closures, activities that affect City property or services, and traffic-blocking crowds of 50 or more",
        "City applications no later than 90 days and no earlier than six months before the event",
        "South Metro Fire Rescue permits for tents over 400 square feet",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Lone Tree's Special Event Permits page and special event ordinance, its Parks, Trails and Open Space page, South Suburban Parks and Recreation's rentals page and shelter rental FAQ, and South Metro Fire Rescue permit information. Confirm current requirements with the City, South Suburban and your rental provider.",
      closing: "Bringing a bounce house? See the [event insurance guide](/resources/colorado-event-insurance-guide) and the [inflatable and party rental guide](/resources/colorado-inflatable-and-party-rental-guide).",
    },
    checklist: {
      heading: "Lone Tree Event Rental Checklist",
      intro: "Pull these details together before you contact Lone Tree rental companies:",
      items: [
        "Park shelter or private address",
        "Guest count and event hours",
        "Shelter reservation with setup and cleanup time",
        "Inflatable insurance certificate naming South Suburban",
        "Locate request for any stakes",
        "Sound noted on the reservation",
        "City Special Event Permit, if closing a street",
        "Tent sizes and South Metro permit for large tents",
        "Restrooms and trash containers",
        "Weather backup plan",
      ],
    },
    faqs: {
      heading: "Lone Tree Event Rental FAQ",
      items: [
        {
          question: "Who handles park shelter reservations in Lone Tree?",
          answer: "South Suburban Parks and Recreation. Requests are submitted online; the District doesn't accept phone reservations.",
        },
        {
          question: "Do I need a City permit for a birthday party at a Lone Tree park?",
          answer: "No. The City says small gatherings such as park shelter rentals for birthday parties don't need a Special Event Permit. South Suburban's shelter rules still apply.",
        },
        {
          question: "Can I have a bounce house at a South Suburban park?",
          answer: "Yes, with conditions. The District needs a $1 million certificate of insurance from the rental company naming South Suburban as additional insured, and a call to the permit office a week ahead if the unit will be staked.",
        },
        {
          question: "How far ahead do I apply for a Lone Tree special event?",
          answer: "The City Clerk must receive the application no later than 90 days and no earlier than six months before the event.",
        },
        {
          question: "Can I serve alcohol at a Lone Tree park?",
          answer: "South Suburban says alcohol isn't allowed in its parks unless the event is a nonprofit fundraiser, which needs additional permits from the city.",
        },
      ],
    },
  },
  {
    city: "Louisville",
    state: "Colorado",
    stateCode: "CO",
    slug: "louisville-co",
    county: "Boulder County",
    nearbyCities: ["lafayette-co", "broomfield-co", "boulder-co", "erie-co", "superior-co"],
    metaDescription: "Plan event rentals in Louisville, CO: the shelter season and seven-day booking, tents and inflatables on 6-inch stakes, live music permits, food trucks, the 250-person special event rule and fire district tent permits.",
    heroSupportingCopy: "Compare event rental options for Louisville, from tents, tables and chairs to inflatables, sound and restrooms for shelter parties, backyard weddings and neighborhood celebrations.",
    heroTagline: "In Louisville, tents and bounce houses are allowed in a city park only with a shelter rental, and they have to be held down with stakes no longer than 6 inches or with sand or water weights.",
    categoriesIntro: "Explore the rental categories Louisville hosts use most for shelter parties, backyard weddings and neighborhood celebrations.",
    localIntro: [
      "Louisville is a Boulder County city between Boulder and Broomfield, with 32 city parks and a park shelter season that runs May 1 to October 31. Reservations for the 2026 season opened February 2 and are made online through a Recreation & Senior Center account, at least seven days before the rental date. Each rental runs a minimum of four hours including setup and cleanup, and the City keeps an hour between rentals for park staff. Louisville doesn't cancel for weather, and cancellations need seven days' notice for a partial refund.",
      "Louisville's shelter rules work in favor of rentals. Tents and inflatables are allowed with a shelter rental, anchored with stakes no longer than 6 inches or with sand or water weights, though inflatables are prohibited at Memory Square Park and water slides aren't allowed anywhere. Responsible drinking is allowed with a shelter reservation, which counts as the written permit, but glass is banned and any sale of alcohol, including collecting donations, needs a liquor license from the City Clerk. Food trucks can serve the group named on the rental permit, but not the public. Parks don't have grills, though renters can bring their own, and vehicles can't drive onto the grass.",
      "Sound depends on where the shelter is. Amplified sound is allowed if it's noted on the shelter reservation, but live music at shelters in residentially zoned areas needs the Parks and Recreation director's approval and a Live Music Permit from the City Clerk. Live music at the Community Park shelter or band shell may require a City Special Events Permit and a Parks Usage Permit, and the band shell can't be used before 9 a.m. Using part of a park for a private activity without renting a shelter, such as playing live music, takes a Parks Usage Permit.",
      "Bigger events need the City's Permitted Special Event Application, required for 250 or more attendees in a City park and for groups of more than 25 using a street, right-of-way or trail. Applications are accepted up to six months ahead and no less than 60 days before the event. For tents, the Louisville Fire Protection District's Tent & Canopy Permit Application asks for a site plan and a floor plan of every tent or canopy, with heating, electrical, egress and exit lighting details, and inspections must be scheduled at least 24 hours ahead for weekday hours between 8 a.m. and 3 p.m.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Louisville",
      intro: "Common Louisville setups, from shelter parties to backyard receptions.",
      items: [
        {
          title: "Shelter Parties with Tents",
          description: "A shelter rental is what allows tents in a city park. Ask the provider for sand or water weights, or stakes no longer than 6 inches.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses",
          description: "Inflatables are allowed with a shelter rental everywhere except Memory Square Park. Water slides aren't permitted, so book a dry unit.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Tables and Chairs",
          description: "Setup and cleanup count toward the four-hour minimum, so reserve enough time for the crew to place [tables and chairs](/categories/table-chair-rentals) and pick them up.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Live Music and DJs",
          description: "Note amplified sound on the reservation. Live music at a shelter in a residential area also needs the director's approval and a Live Music Permit.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Food Trucks for Private Parties",
          description: "A food truck can cater the group on your shelter permit from the shelter or a legal parking space next to the event, but it can't sell to the public.",
          categorySlug: "party-rentals",
        },
        {
          title: "Backyard Weddings",
          description: "Private yards avoid shelter limits. Larger tents may still need a Louisville Fire Protection District permit and an inspection scheduled at least 24 hours ahead.",
          categorySlug: "wedding-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Louisville",
      intro: "Louisville-specific details to settle before you book rentals.",
      items: [
        "A shelter season of May 1 to October 31, booked online at least seven days ahead",
        "A four-hour minimum that includes setup and cleanup",
        "No cancellations or refunds for weather",
        "Tents and inflatables only with a shelter rental, on stakes of 6 inches or less or sand or water weights",
        "No inflatables at Memory Square Park, and no water slides",
        "Alcohol allowed with a shelter reservation; no glass; sales need a liquor license",
        "A Live Music Permit for shelters in residential areas",
        "A Permitted Special Event Application for 250+ in a park or 25+ on a street or trail, 60 days ahead",
        "Louisville Fire Protection District tent plans and inspections scheduled 24 hours ahead",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Louisville's park shelter rental pages, Parks and Open Space Permits page, City Clerk special event permits page and Municipal Code Title 14, and the Louisville Fire Protection District's Tent & Canopy Permit Application. The City and district pages reviewed here don't state the tent size that triggers a fire district permit, so confirm it with the district and your tent provider.",
      closing: "Booking a shelter? See the [park pavilion reservation guide](/resources/colorado-park-pavilion-reservation-guide). For bounce houses, see the [inflatable and party rental guide](/resources/colorado-inflatable-and-party-rental-guide).",
    },
    checklist: {
      heading: "Louisville Event Rental Checklist",
      intro: "Pull these details together before you contact Louisville rental companies:",
      items: [
        "Park shelter or private address",
        "Guest count and event hours",
        "Shelter reservation with setup time",
        "Tent and inflatable anchoring (short stakes or weights)",
        "Sound noted on the reservation",
        "Live Music Permit, if needed",
        "Food truck details",
        "Alcohol plan (no sales without a license)",
        "Fire district tent plans for larger tents",
        "Restrooms for backyard events",
      ],
    },
    faqs: {
      heading: "Louisville Event Rental FAQ",
      items: [
        {
          question: "When can I reserve a park shelter in Louisville?",
          answer: "Shelters are rented from May 1 to October 31. Reservations are made online at least seven days ahead; for the 2026 season they opened February 2.",
        },
        {
          question: "Can I put up a tent or bounce house at a Louisville park?",
          answer: "Yes, if you've rented a shelter. Use stakes no longer than 6 inches or sand or water weights. Inflatables aren't allowed at Memory Square Park, and water slides aren't permitted.",
        },
        {
          question: "Can we have alcohol at a Louisville park shelter?",
          answer: "Responsible drinking is allowed, and the shelter reservation counts as the written permit. Glass is prohibited, and selling alcohol or collecting donations for it needs a liquor license from the City Clerk.",
        },
        {
          question: "Do I need a permit for live music at a Louisville shelter?",
          answer: "Amplified sound must be noted on the reservation. Live music at shelters in residentially zoned areas also needs the director's approval and a Live Music Permit from the City Clerk's Office.",
        },
        {
          question: "When does a Louisville event need a special event permit?",
          answer: "When 250 or more people attend in a City park, or more than 25 people use a street, right-of-way or trail. Apply between six months and 60 days before the event.",
        },
      ],
    },
  },
  {
    city: "Lafayette",
    state: "Colorado",
    stateCode: "CO",
    slug: "lafayette-co",
    county: "Boulder County",
    nearbyCities: ["louisville-co", "erie-co", "broomfield-co", "boulder-co", "superior-co"],
    metaDescription: "Plan event rentals in Lafayette, CO: park shelter booking and capacities, written approval for tents, bounce houses and food trucks, the parking-lot bounce house rule, block party petitions and Community Event Permits.",
    heroSupportingCopy: "Compare event rental options for Lafayette, from tents, tables and chairs to inflatables, sound and restrooms for shelter parties, block parties, backyard weddings and community events.",
    heroTagline: "Lafayette parks don't allow large tents, and a bounce house at a park shelter has to stay in the parking lot, measure no more than 15 by 15 feet and come with the rental company's insurance certificate. Bigger setups belong in a backyard.",
    categoriesIntro: "Explore the rental categories Lafayette hosts use most for shelter parties, block parties, backyard weddings and community events.",
    localIntro: [
      "Lafayette, a former coal-mining town in eastern Boulder County, sits between Louisville, Erie and Broomfield. Its reservable park shelters are at Waneka Lake, Waneka Park, Whitetail Park and LaMont Does Park, with listed capacities from 25 at Whitetail Park North to 150 at LaMont Does Park or both Waneka Park shelters together. For 2027, the City is moving bookings to a new platform no later than February 1, with a reservation season of March 1 to October 1, one 10 a.m. to 6 p.m. time slot, booking at least two days ahead and payment at the time of the request.",
      "Lafayette is strict about what comes with a shelter rental. Bounce houses, food trucks, dunk tanks, catering, tents, awnings and port-a-lets all need written approval from Recreation Guest Services in advance, or the damage deposit is assessed. Large tents aren't allowed, because a reservation covers only the shelter itself, not the rest of the park. Bounce houses must sit in the parking lot, measure no more than 15 by 15 feet, and come with a certificate of insurance from the rental company listing the City as additional insured for at least $1 million in combined liability. Stakes for nets, games or tents can't go deeper than 6 inches or sit next to a sprinkler head.",
      "Other shelter rules shape the rental order. Food has to be carried in from the parking lot, not wheeled or dragged, and vehicles can't drive up to the shelter to unload. A large barbecue stays in a single parking space, and grills or burners for keeping food hot stay on the shelter's concrete pad. A food truck can use one parking space, serve only your party and must display its City sales tax license. Shelters have GFI outlets during the March through October season. Alcohol needs a permit that's available only with a shelter rental, glass is banned, parks are open 6 a.m. to 10 p.m., and the City doesn't refund for actual or forecast bad weather.",
      "Neighborhood and public events have their own permits. A private block party that closes a residential street needs a Block Party Permit from Public Works, applied for online at least 10 business days ahead with an aerial map labeled by address and a petition showing at least 75 percent approval from affected addresses; insurance naming the City may be required. A Community Event Permit covers City-owned buildings, temporary street or sidewalk closures and Festival Plaza, and the City asks for a complete application at least 60 days ahead. Tents at those events go through the Lafayette Fire Department's Special Event Fire Code Plan Review, which asks for a tent diagram, a staking or ballast plan, flame-resistance certification and a $1 million certificate of insurance naming the City.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Lafayette",
      intro: "Common Lafayette setups, from shelter parties to backyard receptions.",
      items: [
        {
          title: "Shelter Parties",
          description: "Shelters run in a single 10 a.m. to 6 p.m. slot. Bring [tables and chairs](/categories/table-chair-rentals) if the shelter's seating falls short, and get written approval for tents, awnings or port-a-lets first.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Parking-Lot Bounce Houses",
          description: "Units must be 15 by 15 feet or smaller, set up in the parking lot and covered by a $1 million certificate naming the City. Ask Guest Services for written approval first.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Backyard Weddings",
          description: "Large tents aren't allowed in parks, so receptions with a pole or frame tent and a [dance floor](/categories/dance-floor-rentals) happen on private property.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Block Parties",
          description: "Collect a petition with 75 percent approval and an address-labeled map, then apply online at least 10 business days ahead. Ask Public Works if your activities require insurance naming the City.",
          categorySlug: "party-rentals",
        },
        {
          title: "Tents and Canopies",
          description: "In parks, any tent or awning needs written approval, large tents aren't allowed, and stakes can't go deeper than 6 inches. Save larger tents for backyard events.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Restrooms",
          description: "Port-a-lets at a park shelter need written approval. For backyard receptions, ask the provider about access and placement on your lot.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Lafayette",
      intro: "Lafayette-specific details to settle before you book rentals.",
      items: [
        "A new shelter booking platform for 2027, with a March 1 to October 1 season and one 10 a.m. to 6 p.m. slot",
        "Written approval in advance for bounce houses, tents, awnings, food trucks, catering and port-a-lets",
        "No large tents in parks; a reservation covers only the shelter",
        "Bounce houses in the parking lot, 15 by 15 feet or smaller, with a $1 million certificate naming the City",
        "Stakes no deeper than 6 inches, away from sprinkler heads",
        "Food carried in from the parking lot; no driving up to unload",
        "Alcohol permits only with a shelter rental, and no glass",
        "No refunds for actual or forecast bad weather",
        "Block Party Permits 10 business days ahead with a 75 percent petition",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Lafayette's Park Shelters page (including its 2027 rental terms and shelter rules), Block Parties page, Community Event Permits page and community event forms, including the Special Event Fire Code Plan Review application. Shelter terms are changing with the City's new booking platform for 2027, so confirm current rules with Guest Services at the Bob L. Burger Recreation Center.",
      closing: "Planning a street party? See the [Colorado block party permit guide](/resources/colorado-block-party-permit-guide). For bounce house paperwork, see the [event insurance guide](/resources/colorado-event-insurance-guide).",
    },
    checklist: {
      heading: "Lafayette Event Rental Checklist",
      intro: "Pull these details together before you contact Lafayette rental companies:",
      items: [
        "Park shelter, street or private address",
        "Guest count and the shelter's capacity",
        "Shelter reservation in the 10 a.m. to 6 p.m. slot",
        "Written approval for tents, inflatables, food trucks or port-a-lets",
        "Bounce house size and insurance certificate",
        "Stake depth and sprinkler locations",
        "Carry-in plan for food",
        "Alcohol permit, if needed",
        "Block party petition and map",
        "Weather backup plan",
      ],
    },
    faqs: {
      heading: "Lafayette Event Rental FAQ",
      items: [
        {
          question: "Can I set up a tent at a Lafayette park shelter?",
          answer: "Only with written approval from Recreation Guest Services, and large tents aren't allowed because a reservation covers only the shelter space. Stakes can't go deeper than 6 inches.",
        },
        {
          question: "Are bounce houses allowed at Lafayette park shelters?",
          answer: "With prior written approval. The bounce house must be in the parking lot, no larger than 15 by 15 feet, and covered by the rental company's certificate of insurance listing the City as additional insured with at least $1 million in combined liability coverage.",
        },
        {
          question: "How do I get a block party permit in Lafayette?",
          answer: "Apply online to Public Works at least 10 business days ahead with an aerial map of the closure labeled by address and a petition showing at least 75 percent approval from affected addresses.",
        },
        {
          question: "Can I serve alcohol at a Lafayette park?",
          answer: "Only with an alcohol permit, which is available only with a park shelter rental. Glass containers aren't allowed in any park.",
        },
        {
          question: "Does Lafayette refund shelter rentals for bad weather?",
          answer: "No. Shelters stay open in all weather, and the City doesn't refund for actual or forecast bad weather.",
        },
      ],
    },
  },
  {
    city: "Castle Pines",
    state: "Colorado",
    stateCode: "CO",
    slug: "castle-pines-co",
    county: "Douglas County",
    nearbyCities: ["lone-tree-co", "castle-rock-co", "parker-co"],
    metaDescription: "Plan event rentals in Castle Pines, CO: Elk Ridge Park pavilion booking, the 30-person group permit, Special Event Permit site plans and insurance, portable toilet ratios and block party closure rules.",
    heroSupportingCopy: "Compare event rental options for Castle Pines, from tents, tables and chairs to inflatables, staging and restrooms for pavilion parties, block parties, backyard celebrations and community events.",
    heroTagline: "In Castle Pines, the City's own event paperwork asks for a portable toilet service agreement, a trash agreement and a site plan with the size of every tent, so restrooms and tents are part of the permit, not an afterthought.",
    categoriesIntro: "Explore the rental categories Castle Pines hosts use most for pavilion parties, block parties, backyard celebrations and public events.",
    localIntro: [
      "Castle Pines is a Douglas County city along I-25 between Lone Tree and Castle Rock. Its City-run event space is Elk Ridge Park, where three pavilions can be reserved year-round: one large pavilion and two small ones. The pavilion between the playground and the splash pad isn't reservable. Bookings are first come, first served by the date the City receives a completed application, the rental window has to cover your setup and cleanup, and the City's special event application lists the large pavilion at 32 people and each small one at 16.",
      "Group size matters here. The City's park ordinance requires a facility use agreement or permit for any group of 30 or more using a field, shelter or parking lot in a City park. Park rules ban glass containers, motor vehicles inside the park, open fires and chalk, and they don't allow structures unless the City authorizes them. Structures that need stakes can't go on the artificial turf field, and the special event application says parking or driving on sidewalks and park grass is strictly prohibited, so rental trucks unload from the lot. Amplified sound in a park needs City approval through a facility use agreement or permit.",
      "A Special Event Permit is required when an event is on public property, including streets and sidewalks, is open to the public, closes any part of a street, doesn't comply with traffic controls, or interferes with normal traffic or activities. The City asks for the application at least 15 business days ahead and no more than a year out, with a site plan showing the size of all structures and tents, parking and traffic plans, access points, any alcohol area, vendors, and sanitation, security and emergency services. The City must be named as additional insured at $500,000 per person and $1 million per occurrence, and the reimbursement and indemnification agreement is signed in front of a notary.",
      "For events of 100 or more, the application goes further. It asks for the dimensions of every tent, canopy, stage, fence, barricade and bounce house, your electricity needs and sound plans, with no sound allowed after 10 p.m. You'll need a copy of the portable toilet service agreement, with one toilet required per 150 people, and a trash removal agreement with delivery and pickup times. The submittal checklist routes the application to South Metro Fire Rescue, the Douglas County Sheriff for traffic control and the county health department for food vendors.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Castle Pines",
      intro: "Common Castle Pines setups and the City rules that shape them.",
      items: [
        {
          title: "Elk Ridge Park Pavilion Parties",
          description: "The pavilions are small, so larger parties often add [tables and chairs](/categories/table-chair-rentals) on the lawn. Book enough hours to cover setup and cleanup, and plan for a group permit at 30 people.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Tents and Canopies",
          description: "Structures in the park need City authorization, and staked structures can't go on the artificial turf. For permitted events, list each tent's dimensions on the site plan and ask the provider about weights.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses",
          description: "The special event application asks for bounce house dimensions along with tents and stages. Confirm with the City before booking one for a park event, and check the provider's insurance.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Restrooms for Larger Events",
          description: "Permitted events need a portable toilet service agreement, with one toilet per 150 people. Add an accessible unit and handwashing, and show them on the site plan.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Stages and Sound",
          description: "Describe the PA, speakers and entertainment on the application, and plan for no sound after 10 p.m. A [stage](/categories/stage-rentals) goes on the site plan with its dimensions.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Block Parties",
          description: "Closures cover the whole street from intersection to intersection, with signatures from at least 80 percent of adjacent property owners and a request 15 days ahead.",
          categorySlug: "party-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Castle Pines",
      intro: "Castle Pines details to settle before you book rentals.",
      items: [
        "Elk Ridge Park pavilions booked first come, first served, with setup and cleanup inside the rental window",
        "A group use permit for 30 or more people using a field, shelter or parking lot",
        "No structures without City approval, and no staked structures on the artificial turf",
        "No vehicles on park grass, turf or sidewalks, so deliveries unload from the parking lot",
        "Special Event Permit applications at least 15 business days ahead, with a site plan",
        "Insurance naming the City at $500,000 per person and $1 million per occurrence",
        "One portable toilet per 150 people, backed by a service agreement",
        "No amplified sound after 10 p.m. at permitted events",
        "Full-street block party closures with 80 percent neighbor signatures",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Castle Pines Special Event Permits page, its Special Event Permit Application, the Elk Ridge Park pavilion reservation policies and Ordinance 11-06 (park regulations). City documents differ on some points: the 2011 ordinance bans alcohol in parks except under a special events liquor license, while the City's 2022 pavilion policy allows adults 21 and over to have beer and wine at Elk Ridge Park during normal hours; park hours also differ between the two. Confirm current rules with the City Clerk before you plan.",
      closing: "Sorting out tent sizes and restroom placement for the City's site plan? The [event restroom rental guide](/resources/event-restroom-rental-guide) covers counts and accessible units, and the [event insurance guide](/resources/colorado-event-insurance-guide) explains additional insured certificates.",
    },
    checklist: {
      heading: "Castle Pines Event Rental Checklist",
      intro: "Pull these details together before you contact Castle Pines rental companies:",
      items: [
        "Pavilion number, date and hours including setup",
        "Guest count, and a group permit if 30 or more",
        "Tent, canopy, stage and bounce house dimensions",
        "Site plan with parking, access and sanitation",
        "Certificate of insurance naming the City",
        "Portable toilet and trash service agreements",
        "Sound plan that ends by 10 p.m.",
        "Notarized indemnification agreement",
        "Block party signatures and route map",
        "Weather backup plan",
      ],
    },
    faqs: {
      heading: "Castle Pines Event Rental FAQ",
      items: [
        {
          question: "How do I reserve a pavilion at Elk Ridge Park?",
          answer: "Submit the City's application online or at the City offices. Pavilions are reserved year-round, first come, first served by the date the completed application arrives, and the rental window has to include setup and cleanup.",
        },
        {
          question: "When do I need a Special Event Permit in Castle Pines?",
          answer: "When the event is on public property, open to the public, closes part of a street, doesn't follow traffic controls, or interferes with normal traffic or activities. Apply at least 15 business days ahead with a site plan and insurance naming the City.",
        },
        {
          question: "How many portable toilets does Castle Pines require?",
          answer: "The City's special event application requires one portable toilet per 150 people and a copy of the service agreement with delivery and removal times.",
        },
        {
          question: "Can I close my street for a block party in Castle Pines?",
          answer: "Yes, with a request at least 15 days ahead. The closure has to cover the entire street from intersection to intersection, and you need signatures from at least 80 percent of adjacent property owners.",
        },
        {
          question: "Can I have beer or wine at Elk Ridge Park?",
          answer: "The City's 2022 pavilion policy allows adults 21 and over to have beer and wine during normal hours, but its 2011 park ordinance only allows alcohol under a special events liquor license. Selling alcohol always needs that license. Confirm with the City Clerk before your event.",
        },
      ],
    },
  },
  {
    city: "Superior",
    state: "Colorado",
    stateCode: "CO",
    slug: "superior-co",
    county: "Boulder County",
    nearbyCities: ["louisville-co", "broomfield-co", "boulder-co", "lafayette-co"],
    metaDescription: "Plan event rentals in Superior, CO: pavilion reservations, when tents or sound trigger a Town event permit, Alcohol in Public Places permits, the free Block Party Trailer and street obstruction permits.",
    heroSupportingCopy: "Compare event rental options for Superior, from tents, tables and chairs to sound, staging and restrooms for pavilion parties, block parties, backyard weddings and community events.",
    heroTagline: "In Superior, a single tent or a speaker at a park can put a small party into the Town's event permit process, while residents can borrow a trailer of tables, chairs and canopies for a neighborhood block party.",
    categoriesIntro: "Explore the rental categories Superior hosts use most for pavilion parties, block parties, backyard weddings and community events.",
    localIntro: [
      "Superior is a Boulder County town along US 36 between Boulder, Louisville and Broomfield. Select Town parks and pavilions can be reserved online for May through October dates, with reservations opening April 1 each year at SuperiorRec.com; from November through April, pavilions are first come, first served. Town signature events include the 4th of July Celebration, Chili & Beer Fest, the Summer Concert Series and Superior Summer Markets.",
      "The Town's event permit reaches smaller gatherings than many cities. A permit is required for planned and promoted activities on public property with 100 or more participants and spectators, with tents, structures or sound amplification, with alcohol or food provided, sold or distributed to the public, or using streets, multi-use paths and sidewalks. The application is due 45 days before the event. That means a pavilion party that adds a rented canopy or a PA system needs a conversation with the Events team well ahead of the date.",
      "Alcohol on Town property outdoors needs an Alcohol in Public Places permit. Under Municipal Code Sec. 10-8-40, it can be issued for Asti Park, Community Park, Purple Park, Founders Park, Grasso Park, the Downtown Superior parks and plaza, and Wildflower Park, and only for weddings, corporate or club picnics and similar social occasions. Alcohol can't be sold or served to the public, the applicant must be 21 or older and carry insurance naming the Town, one applicant can hold no more than four permits in 12 months, and the application includes a diagram showing where alcohol will be served and how the area is separated from the public, such as with ropes or barriers.",
      "Residents planning a neighborhood party can reserve the Town's Block Party Trailer, which holds eight tables, 30 chairs, folding picnic tables, four folding tents with weights, coolers, trash and recycling containers, and barricades and cones. It's available one weekend at a time from May 16 through October, is dropped off Friday and picked up Monday, and stays at the Superior address it was reserved for, or at a park or pavilion you've already reserved. Block parties using it have to be free, and amplified music isn't permitted. Closing a street takes a Street Obstruction Permit from Public Works at least 14 days ahead, with barricades out no earlier than 9 a.m. and removed before 9 p.m. Food trucks and other mobile vendors selling to the public on Town property need a Mobile Vending permit.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Superior",
      intro: "Common Superior setups and the Town rules behind them.",
      items: [
        {
          title: "Block Parties",
          description: "The Town's trailer covers basic tables, chairs and canopies. Rent extra [tables and chairs](/categories/table-chair-rentals) or games if the street is big, and file the Street Obstruction Permit 14 days ahead.",
          categorySlug: "party-rentals",
        },
        {
          title: "Pavilion Parties",
          description: "Reserve May to October dates online starting April 1. Bring enough seating for the group, and check with the Town before adding a tent or speakers, since either can trigger an event permit.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Tents and Canopies",
          description: "On Town property, tents and structures are one of the event permit triggers, with applications due 45 days out. Ask your provider for the tent's size and weighting plan before you apply.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Backyard Weddings",
          description: "Private property keeps the Town's park rules out of the picture, so receptions with a tent, [dance floor](/categories/dance-floor-rentals) and catering often happen at home. Check HOA rules and parking first.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Sound and Music",
          description: "Sound amplification on public property is an event permit trigger, and amplified music isn't allowed at trailer block parties. Plan [sound](/categories/av-lighting-rentals) for private property or a permitted event.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Restrooms",
          description: "For permitted events and long backyard parties, add portable units or a restroom trailer and plan where trucks can reach them.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Superior",
      intro: "Superior details to settle before you book rentals.",
      items: [
        "Pavilion reservations open April 1 for May through October dates",
        "An event permit for public property events with 100 or more people, tents, structures or amplified sound",
        "Event applications due 45 days ahead",
        "Alcohol in Public Places permits only for listed parks and private social occasions",
        "A diagram showing where alcohol is served and how the area is separated",
        "Insurance naming the Town for alcohol permits",
        "The resident Block Party Trailer: free events only, no amplified music",
        "Street Obstruction Permits 14 days ahead, barricades between 9 a.m. and 9 p.m.",
        "Mobile Vending permits for food trucks selling to the public",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Superior's Events and Volunteers page, Block Party Trailer page, Fall-Winter 2026 Recreation Guide (park and pavilion reservations), Alcohol in Public Places permit application and Municipal Code Sec. 10-8-40, and 2025 fee schedule. Town documents conflict on two points: the events page sets a 100-person event permit trigger and a 45-day deadline, while the fee schedule says gatherings of 150 or more, or with food, alcohol or live or amplified music, need a Special Use Permit with 30 to 90 days; and the events and block party pages give 30 days for alcohol permits, while the application and Code say 45. Confirm with the Town Clerk and Events team.",
      closing: "Planning a street party? See the [Colorado block party permit guide](/resources/colorado-block-party-permit-guide). For alcohol at a park, the [special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide) explains the state side.",
    },
    checklist: {
      heading: "Superior Event Rental Checklist",
      intro: "Pull these details together before you contact Superior rental companies:",
      items: [
        "Park, pavilion, street or private address",
        "Guest count and any public attendance",
        "Pavilion reservation date",
        "Tents, structures or sound that trigger a permit",
        "Event application 45 days out, if needed",
        "Alcohol permit and service-area diagram",
        "Block Party Trailer weekend and inventory",
        "Street Obstruction Permit 14 days out",
        "Mobile Vending permit for any food truck",
        "Weather backup plan",
      ],
    },
    faqs: {
      heading: "Superior Event Rental FAQ",
      items: [
        {
          question: "Do I need a permit to put up a tent at a Superior park?",
          answer: "In most cases, yes. The Town's event permit covers planned and promoted activities on public property that use tents, structures or sound amplification, even under 100 people, and the application is due 45 days ahead. Ask the Events team about your setup.",
        },
        {
          question: "When can I reserve a pavilion in Superior?",
          answer: "Select parks and pavilions can be reserved online for May through October dates starting April 1 each year. From November through April, pavilions are first come, first served.",
        },
        {
          question: "What's in Superior's Block Party Trailer?",
          answer: "Eight tables, 30 chairs, folding and kids' picnic tables, four folding tents with weights, coolers, trash and recycling containers, a first aid kit, games, and barricades and cones for permitted street closures. Residents 21 and older can reserve it for one weekend.",
        },
        {
          question: "Can I serve alcohol at a Superior park?",
          answer: "Only with an Alcohol in Public Places permit, which covers listed parks and private social occasions like weddings and picnics. Alcohol can't be sold, and the application needs a diagram of the service area and insurance naming the Town.",
        },
        {
          question: "How far ahead do I need a street closure permit?",
          answer: "Submit the Street Obstruction Permit Application to Public Works at least 14 days before the party. The Town supplies barricades and cones, which go out no earlier than 9 a.m. and come down before 9 p.m.",
        },
      ],
    },
  },
  {
    city: "Edgewater",
    state: "Colorado",
    stateCode: "CO",
    slug: "edgewater-co",
    county: "Jefferson County",
    nearbyCities: ["lakewood-co", "wheat-ridge-co", "denver-co"],
    metaDescription: "Plan event rentals in Edgewater, CO: Citizens' Park pavilion and whole-park rentals, Civic Center rooms with tables included, the 60-business-day special event permit, alcohol-free parks and West Metro Fire tent permits.",
    heroSupportingCopy: "Compare event rental options for Edgewater, from tents, tables and chairs to sound, lighting and restrooms for pavilion parties, block parties, backyard gatherings and community events.",
    heroTagline: "Edgewater is small enough that one park pavilion and a handful of Civic Center rooms carry most private events, and any event that uses or affects City property runs on a long permit clock.",
    categoriesIntro: "Explore the rental categories Edgewater hosts use most for pavilion parties, indoor gatherings, block parties and community events.",
    localIntro: [
      "Edgewater is a compact Jefferson County city on the west side of Sloan's Lake, bordered by Denver, Lakewood and Wheat Ridge. Sloan's Lake Park itself is a Denver park, so events on its shore follow Denver Parks and Recreation rules rather than Edgewater's. Edgewater's own park rentals run seasonally from April through November, are booked through PlayEdgewater.com, and every park rental space requires a refundable damage deposit.",
      "Citizens' Park, a six-acre park between West 22nd and 24th Avenues, is the main rental site. It rents in full-day increments between 10 a.m. and 9 p.m., and the playground is never included. The pavilion has a listed capacity of 175 but comes with only six picnic tables and two charcoal grills, plus one 120-volt outlet, one 250-volt outlet and restroom access, so a big pavilion party usually adds rented tables and chairs. A whole-park rental adds the softball field, horseshoe pits, open space in front of the pavilion and the field restrooms. Memorial Park, a pocket park at 25th Avenue and Chase Street, rents its gazebo, two picnic tables and garden area for small gatherings, and Walker-Branch Park also has a picnic pavilion.",
      "Indoors, the Edgewater Civic Center rents rooms with chairs and tables for setup included, along with an AV cart and projector. The Johnson Activity Room holds up to 50 depending on the activity, and the gymnasium can take a floor covering, at extra cost, for non-athletic events with tables, chairs and street shoes. That means an indoor event here may need decor, linens or lighting more than furniture.",
      "Events that use or affect City property, including parks, streets and rights-of-way, need a special event permit from the City Clerk; gatherings held entirely on private property don't. Under Municipal Code Sec. 6-10-30, applications are due at least 60 business days and no more than a year before the event, block parties can ask for an exemption from that timeline, and events lasting more than one day must apply between January 1 and February 28 for the following 12 months. Once an application is approved, the Clerk sends an Event Permit Packet that has to come back complete in one submission. The City's parks page lists no glass, drugs or alcohol in parks. Tents over 400 square feet need an operational permit from West Metro Fire Rescue, requested at least 10 business days ahead.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Edgewater",
      intro: "Common Edgewater setups and the City details that come with them.",
      items: [
        {
          title: "Citizens' Park Pavilion Parties",
          description: "The pavilion is listed for 175 people but has six picnic tables, so larger groups bring [tables and chairs](/categories/table-chair-rentals). Rentals run a full day, 10 a.m. to 9 p.m.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Music and Lighting",
          description: "The pavilion has one 120-volt and one 250-volt outlet. Tell your [sound and lighting](/categories/av-lighting-rentals) provider what's there before they spec equipment, and ask if a generator is needed.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Tents Over 400 Square Feet",
          description: "West Metro Fire Rescue requires an operational permit for tents over 400 square feet, requested 10 business days ahead. Anything on City property also needs the special event permit.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Indoor Civic Center Events",
          description: "Civic Center rooms include tables, chairs and an AV cart, so rentals lean toward linens, decor and [photo booths](/categories/photo-booth-rentals).",
          categorySlug: "party-rentals",
        },
        {
          title: "Whole-Park Rentals",
          description: "Renting all of Citizens' Park adds the softball field and field restrooms. For long days or big groups, add portable units or a restroom trailer near the open space.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Small Gatherings at Memorial Park",
          description: "The gazebo, two picnic tables and garden suit a small group, such as an intimate ceremony. Bring folding chairs and a small table, and plan it alcohol-free, since City parks don't allow alcohol.",
          categorySlug: "wedding-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Edgewater",
      intro: "Edgewater details to settle before you book rentals.",
      items: [
        "Park rentals from April through November, in full-day 10 a.m. to 9 p.m. increments",
        "A refundable damage deposit on every park and facility rental",
        "Six picnic tables at a pavilion listed for 175 people",
        "Two pavilion outlets: one 120-volt, one 250-volt",
        "Civic Center rooms with tables, chairs and AV included",
        "Special event permits at least 60 business days ahead for events on or affecting City property",
        "January 1 to February 28 applications for events lasting more than one day",
        "No glass, drugs or alcohol in City parks",
        "West Metro Fire Rescue permits for tents over 400 square feet",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Edgewater's Facility Rentals page, Hosting a Special Event page, park pages, Municipal Code Sec. 6-10-30 as amended by Ordinance 2023-03, and West Metro Fire Rescue's operational permits page and district information. The City says a new 2027 special event application is coming soon, so confirm current timelines with the City Clerk.",
      closing: "Booking the pavilion? The [park pavilion reservation guide](/resources/colorado-park-pavilion-reservation-guide) covers what to ask before you book, and the [generator and power guide](/resources/colorado-event-generator-power-guide) explains what limited outlets mean for sound and catering.",
    },
    checklist: {
      heading: "Edgewater Event Rental Checklist",
      intro: "Pull these details together before you contact Edgewater rental companies:",
      items: [
        "Park, Civic Center room or private address",
        "Guest count and table count beyond what's provided",
        "Power needs compared with the pavilion outlets",
        "Full-day rental date between April and November",
        "Special event permit timeline, if on City property",
        "Tent size and any West Metro Fire permit",
        "Restroom plan for whole-park rentals",
        "Alcohol-free plan for park events",
        "Block party exemption request, if needed",
        "Weather backup plan",
      ],
    },
    faqs: {
      heading: "Edgewater Event Rental FAQ",
      items: [
        {
          question: "What comes with the Citizens' Park pavilion rental?",
          answer: "Six picnic tables, two charcoal grills, one 120-volt outlet, one 250-volt outlet and restroom access. The listed capacity is 175, and rentals run in full days from 10 a.m. to 9 p.m.",
        },
        {
          question: "Do I need a special event permit for a party in Edgewater?",
          answer: "Not for a gathering held entirely on private property. Events that use or affect City property, including parks, streets and rights-of-way, need a permit, applied for at least 60 business days ahead under the Municipal Code.",
        },
        {
          question: "Can I serve alcohol at an Edgewater park?",
          answer: "The City's parks page lists no glass, drugs or alcohol in parks. Plan an alcohol-free event or choose a private venue.",
        },
        {
          question: "Do Edgewater Civic Center rentals include tables and chairs?",
          answer: "Yes. The City says chairs and tables for setup are included in Civic Center room rentals, along with an AV cart and projector.",
        },
        {
          question: "Does a tent need a fire permit in Edgewater?",
          answer: "West Metro Fire Rescue, which serves Edgewater, requires an operational permit for tents over 400 square feet, requested at least 10 business days before the event.",
        },
      ],
    },
  },
  {
    city: "Greenwood Village",
    state: "Colorado",
    stateCode: "CO",
    slug: "greenwood-village-co",
    county: "Arapahoe County",
    nearbyCities: ["centennial-co", "englewood-co", "cherry-hills-village-co", "denver-co", "lone-tree-co"],
    metaDescription: "Plan event rentals in Greenwood Village, CO: pavilion permits for groups over 30, resident booking windows and time blocks, staff consent for tents and inflatables, resident-only special events and South Metro Fire approvals.",
    heroSupportingCopy: "Compare event rental options for Greenwood Village, from tents, tables and chairs to inflatables, staging and restrooms for pavilion parties, resident special events, corporate gatherings and backyard celebrations.",
    heroTagline: "Greenwood Village books its pavilions in fixed time blocks, gives residents a head start, and reserves special events with tents, vendors or amplified sound in its parks for residents only.",
    categoriesIntro: "Explore the rental categories Greenwood Village hosts use most for pavilion parties, resident special events, corporate gatherings and backyard celebrations.",
    localIntro: [
      "Greenwood Village is an Arapahoe County city on the south side of Denver, home to much of the Denver Tech Center along I-25. Its park pavilions and fields can be reserved, and a permit is required for groups larger than 30; the City recommends one for smaller groups too, so the shelter is held for your date. Permitting opens at 8:30 a.m. on set dates: residents can book May 1 through August 14 dates starting in early February and August 15 through April 30 dates starting May 1, while non-residents start April 1 and July 1. Events of more than 150 people have to call the City for information.",
      "Time blocks are fixed. Pavilions and fields rent in four-hour blocks from 10 a.m. to 2 p.m. or 4 p.m. to 8 p.m. (or dusk, if earlier), or for a full day from 10 a.m. to 8 p.m. or dusk. The 2 to 4 p.m. gap is held for cleaning, and setup and teardown have to fit inside your reserved slot, so tell your rental company exactly when the window opens and closes. Only single-date permits are issued on Sundays, with no consecutive Sunday permits except at Curtis Park.",
      "The park rules shape what you can bring. Tents, booths, awnings, canopies and inflatable amusements aren't allowed without the consent of Greenwood Village staff. Glass is banned except under a special occasion permit, and spirituous liquor needs one as well; the rules exempt malt beverages and wine from that ban. Fires are allowed only in enclosed grills with staff consent, motor vehicles stay on roads and parking areas, and swimming, wading and boating in park waters aren't allowed.",
      "Special events are a separate track. Only residents may reserve fields and shelters for special events that involve any mix of temporary structures, vendors, amplified sound, entertainment, street closures or trail use. Public and special event permit applications are due at least 60 days ahead, and the City aims to notify applicants at least 30 days before the event. Applications need a site plan showing stages, vendor booths, portable restrooms, emergency exits and first aid stations, plus sanitation plans, liability insurance naming the City, accessibility for people with disabilities and compliance with the noise ordinance; fireworks, open flames and pyrotechnics need City and South Metro Fire Rescue approval. On private property, the City's land development code requires a special event permit in a list of zone districts that includes its business and office districts, a tent permit for special events that use tents, and limits special events to three consecutive days, plus a day each to put up and take down a tent.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Greenwood Village",
      intro: "Common Greenwood Village setups and the City rules behind them.",
      items: [
        {
          title: "Pavilion Parties",
          description: "Get a permit for more than 30 guests and pick a four-hour block or a full day. Have [tables and chairs](/categories/table-chair-rentals) delivered and cleared within your reserved time.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Tents and Canopies",
          description: "Any tent, canopy or awning in a park needs staff consent. For special events, put every tent on the site plan, and on private property ask about the City's tent permit.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Inflatables",
          description: "Bounce houses and other inflatable amusements need staff consent before they come to a park. Ask your provider about weights, power and insurance before you request it.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Resident Special Events",
          description: "Residents can reserve parks for events with structures, vendors, amplified sound or entertainment. Apply 60 days out, and plan the [stage](/categories/stage-rentals), sound and vendor rows on the site plan.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Corporate and Office Events",
          description: "In the zone districts the code lists, including business and office districts, special events need a special event permit, and tents need a tent permit. Budget time for both before booking a tented company party.",
          categorySlug: "party-rentals",
        },
        {
          title: "Restrooms",
          description: "Special event site plans have to show portable restrooms and accessibility. Add an accessible unit and handwashing, and place them on a firm route.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Greenwood Village",
      intro: "Greenwood Village details to settle before you book rentals.",
      items: [
        "A pavilion or field permit for groups larger than 30",
        "Booking windows that open earlier for residents",
        "Four-hour blocks or a full day, with setup and teardown inside the slot",
        "Staff consent for tents, canopies, booths and inflatables in parks",
        "Glass and spirituous liquor only under a special occasion permit",
        "Resident-only park special events with structures, vendors or amplified sound",
        "Special event applications at least 60 days ahead, with a site plan and insurance",
        "South Metro Fire Rescue approval for open flames, fireworks and pyrotechnics",
        "Tent permits and a three-day limit for special events on private property",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Greenwood Village's Reservations for Pavilions & Fields page, Park Rules and Regulations page, Public & Special Event Permits page and Municipal Code Ch. 16, Art. 24 (temporary uses and structures). The two park pages give different cancellation terms, so confirm the current refund policy with Parks, Trails and Recreation before you book.",
      closing: "Drawing a site plan for a special event? The [Colorado event site plan guide](/resources/colorado-event-site-plan-guide) walks through what cities ask to see, and the [accessible event rental guide](/resources/accessible-event-rental-guide) covers routes, ramps and seating.",
    },
    checklist: {
      heading: "Greenwood Village Event Rental Checklist",
      intro: "Pull these details together before you contact Greenwood Village rental companies:",
      items: [
        "Park, office property or private address",
        "Guest count, and a permit if more than 30",
        "Resident or non-resident booking date",
        "Four-hour block or full-day window",
        "Staff consent for tents, canopies or inflatables",
        "Special event application 60 days out, if needed",
        "Site plan with stages, booths, restrooms and exits",
        "Certificate of insurance naming the City",
        "Tent permit for private-property special events",
        "Weather backup plan",
      ],
    },
    faqs: {
      heading: "Greenwood Village Event Rental FAQ",
      items: [
        {
          question: "Do I need a permit for a party at a Greenwood Village pavilion?",
          answer: "Yes, for groups larger than 30, and the City recommends one for smaller groups so the pavilion is held for your date. Rentals run in four-hour blocks or a full day starting at 10 a.m.",
        },
        {
          question: "Can I set up a tent or bounce house in a Greenwood Village park?",
          answer: "Only with the consent of Greenwood Village staff. Tents, booths, awnings, canopies and inflatable amusements aren't allowed without it.",
        },
        {
          question: "Can non-residents hold special events in Greenwood Village parks?",
          answer: "No. Only residents may reserve fields and shelters for special events involving temporary structures, vendors, amplified sound, entertainment, street closures or trail use.",
        },
        {
          question: "How far ahead should I apply for a Greenwood Village special event permit?",
          answer: "At least 60 days before the event. The City reviews the application with departments such as police, fire and zoning, and aims to notify you at least 30 days before the date.",
        },
        {
          question: "Can I drink beer at a Greenwood Village park?",
          answer: "The park rules ban glass and spirituous liquor unless you have a special occasion permit, and they exempt malt beverages and wine from that ban. Bring cans, and confirm the rules for your park when you book.",
        },
      ],
    },
  },
  {
    city: "Cherry Hills Village",
    state: "Colorado",
    stateCode: "CO",
    slug: "cherry-hills-village-co",
    county: "Arapahoe County",
    nearbyCities: ["englewood-co", "greenwood-village-co", "denver-co", "glendale-co"],
    metaDescription: "Plan event rentals in Cherry Hills Village, CO: backyard tents and dance floors, John Meade Park Pavilion rules, no alcohol in City parks, insurance for bounce castles and groups over 50, and private-property event forms.",
    heroSupportingCopy: "Compare event rental options for Cherry Hills Village, from tents, dance floors, tables and chairs to lighting and restrooms for backyard weddings, garden parties, pavilion picnics and neighborhood events.",
    heroTagline: "Cherry Hills Village parks are alcohol-free and the John Meade Park Pavilion seats about 32, so tented receptions with dance floors belong on private property. On City property, a bounce castle or a group over 50 needs insurance.",
    categoriesIntro: "Explore the rental categories Cherry Hills Village hosts use most for backyard weddings, garden parties, pavilion picnics and neighborhood events.",
    localIntro: [
      "Cherry Hills Village is a residential Arapahoe County city between Englewood, Greenwood Village and Denver. Its public spaces are small and park rules are strict, so tented receptions, garden parties and graduation parties usually happen on private lots. The City's property usage policy lists what can be reserved: City Hall's Three Pond Conference Room and Council Chambers; Woodie Hollow Park, Three Pond Park, Blackmer Common, John Meade Park and Alan Hutto Memorial Commons; areas of Quincy Farm under its own regulations; and public streets, trails and rights-of-way for block parties, parades, marches and walks or races.",
      "Reservations are first come, first served. Applications go in at least 10 business days and no more than six months ahead, the City decides within 10 business days of a complete application, and you have to keep a printed copy of the approved permit at the event. Every event pays a non-refundable application fee. A certificate of liability insurance naming the City as additional insured, at $1 million per occurrence and $2 million aggregate, is required for events over 50 people, events with rented or additional play equipment such as bounce castles, fundraisers, and events in Council Chambers or at Quincy Farm. Street closures need a map, and the policy tells applicants to contact South Metro Fire Rescue directly about its rules.",
      "Alcohol isn't permitted in City parks for non-City events under Municipal Code Sec. 11-3-120. The John Meade Park Pavilion, beside City Hall, seats about 32 people at four picnic tables, with six Adirondack chairs available seasonally. Park hours are 6 a.m. to 11 p.m., event hours are limited to 8 a.m. to 9 p.m., and you get a half hour before and after for setup and cleanup. A rental holds the pavilion seating but not the whole park, and the park and pavilion restrooms stay open to the public. Parking is shared with City Hall and no vehicles are allowed in the park, so rentals are carried in. Temporary lighting is allowed during event hours if it meets the City's exterior lighting standards, and amplified sound has to stay within the decibel limits in the Municipal Code.",
      "Backyard events don't need a City reservation, but some still need paperwork. The City asks for its Events on Private Property form when a private event includes an authorized fireworks display, closes a private road or requests extra-duty police, and the Police Clerk handles that form. For tented receptions, South Metro Fire Rescue, which serves the city, requires a permit for tents over 400 square feet, so ask your tent company who files it.",
    ],
    useCases: {
      heading: "Popular Event Rental Needs in Cherry Hills Village",
      intro: "Common Cherry Hills Village setups, from estate receptions to pavilion picnics.",
      items: [
        {
          title: "Backyard Weddings",
          description: "With alcohol-free parks and a small pavilion, receptions happen at home. Plan the tent, catering area and [restrooms](/categories/restroom-trailer-rentals) around driveway access, and file the private-property form if there will be fireworks or extra-duty police.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Tents Over 400 Square Feet",
          description: "South Metro Fire Rescue requires a permit for tents over 400 square feet. Ask the tent company to handle it and to confirm anchoring on irrigated lawns.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Dance Floors",
          description: "A [dance floor](/categories/dance-floor-rentals) under a pole or frame tent turns a lawn into a reception space. Give the provider the tent size and table count so the layout fits.",
          categorySlug: "dance-floor-rentals",
        },
        {
          title: "Bounce Castles on City Property",
          description: "Rented play equipment such as bounce castles requires a certificate of insurance naming the City at $1 million per occurrence and $2 million aggregate.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Pavilion Picnics",
          description: "John Meade Park Pavilion seats about 32 at four picnic tables. Bring extra [tables and chairs](/categories/table-chair-rentals) by hand from the shared lot, and keep the event alcohol-free.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Evening Lighting",
          description: "At the pavilion, temporary lighting is allowed during event hours only and must meet the City's exterior lighting standards. Backyard string lights and uplighting are a provider conversation.",
          categorySlug: "av-lighting-rentals",
        },
      ],
    },
    considerations: {
      heading: "What to Plan for in Cherry Hills Village",
      intro: "Cherry Hills Village details to settle before you book rentals.",
      items: [
        "Applications for City property at least 10 business days and no more than six months ahead",
        "A printed copy of the approved permit kept at the event",
        "Insurance naming the City for groups over 50, bounce castles and fundraisers",
        "No alcohol in City parks for non-City events",
        "John Meade Park Pavilion seating for about 32, with 8 a.m. to 9 p.m. event hours",
        "No vehicles in the park; parking shared with City Hall",
        "Temporary lighting during event hours only, within exterior lighting standards",
        "An Events on Private Property form for fireworks, private road closures or extra-duty police",
        "South Metro Fire Rescue permits for tents over 400 square feet",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Cherry Hills Village's City Property Usage Policy (May 2022), and John Meade Park Pavilion Rental Agreement, plus South Metro Fire Rescue's permit information. Confirm current rules with the City before you book, and check HOA covenants for backyard events.",
      closing: "Planning a tented reception at home? The [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist) covers timing and questions for providers, and the [event insurance guide](/resources/colorado-event-insurance-guide) explains the certificate the City asks for.",
    },
    checklist: {
      heading: "Cherry Hills Village Event Rental Checklist",
      intro: "Pull these details together before you contact Cherry Hills Village rental companies:",
      items: [
        "Private address or City property",
        "Guest count, and insurance if over 50 on City property",
        "Tent size and South Metro Fire permit",
        "Driveway and lawn access for delivery trucks",
        "Dance floor and table layout",
        "Restroom plan for the guest count",
        "Lighting plan and end time",
        "Private-property form for fireworks or police",
        "Alcohol-free plan for park events",
        "Weather backup plan",
      ],
    },
    faqs: {
      heading: "Cherry Hills Village Event Rental FAQ",
      items: [
        {
          question: "Do I need a City permit for a backyard party in Cherry Hills Village?",
          answer: "Not for an ordinary private party. The City asks for its Events on Private Property form when an event includes an authorized fireworks display, closes a private road or requests extra-duty police. A large tent may also need a South Metro Fire Rescue permit.",
        },
        {
          question: "How many people fit at the John Meade Park Pavilion?",
          answer: "The rental agreement lists seating for about 32 people at four picnic tables, plus six Adirondack chairs seasonally. The rest of the park and the restrooms stay open to the public.",
        },
        {
          question: "Can I serve alcohol at a Cherry Hills Village park?",
          answer: "No. Alcohol isn't permitted in City parks for non-City events under Municipal Code Sec. 11-3-120.",
        },
        {
          question: "When does Cherry Hills Village require event insurance?",
          answer: "For events on City property with more than 50 people, rented or additional play equipment like bounce castles, fundraisers, and events in Council Chambers or at Quincy Farm. The City must be named as additional insured at $1 million per occurrence and $2 million aggregate.",
        },
        {
          question: "How far ahead can I reserve City property?",
          answer: "Apply at least 10 business days and no more than six months before the event. Council Chambers can be booked up to a year ahead.",
        },
      ],
    },
  },
  {
    city: "Glendale",
    state: "Colorado",
    stateCode: "CO",
    slug: "glendale-co",
    county: "Arapahoe County",
    nearbyCities: ["denver-co", "aurora-co", "englewood-co", "cherry-hills-village-co"],
    metaDescription: "Plan event rentals in Glendale, CO: park permits for groups of 10 or more, weights instead of stakes, no bounce houses in City parks, bring-your-own restrooms and trash, and insurance for 100+ guests.",
    heroSupportingCopy: "Compare event rental options for Glendale, from canopies, tables and chairs to portable restrooms, handwashing and sound for pavilion parties, park picnics, team gatherings and small receptions.",
    heroTagline: "Glendale is a small city inside Denver near Cherry Creek, and its park rules put most of the load on the renter: a permit for any group of 10 or more, weights instead of stakes, no inflatables, and every tent, table, toilet and trash can brought in by you.",
    categoriesIntro: "Explore the rental categories Glendale hosts use most for pavilion parties, park picnics, team events and small receptions.",
    localIntro: [
      "Glendale is a compact Arapahoe County city surrounded by Denver, a few minutes from the Cherry Creek Shopping District. Its Parks Department looks after about 17 acres of parks and streetscapes with three picnic shelters, and the City's best-known venue is Infinity Park, a municipally owned complex with a 4,000-seat rugby stadium, an event center and a synthetic turf field at its south end. For a private gathering, the reservable outdoor spaces are the pavilion and field at Glendale Park (formerly Mir Park, at Elm Street and Center Avenue), the Creekside Park pavilion and volleyball courts on South Cherry Street by the Cherry Creek Trail, the Cherry Street and Virginia Avenue fields, and the Infinity Park turf field. Playa Del Carmen Park doesn't take reservations.",
      "The City's park rental guidelines apply to any group of 10 or more, and the permit has to be with the group while the site is in use. Applications should go in at least 10 business days ahead, with payment and any documents due at least five business days before the date. The applicant must be 21 or older, and the form asks for one adult 21 or older for every 10 attendees under 21. Pavilions and grass fields can be booked from 8 a.m. to 9 p.m. and the turf field until 10 p.m., and the rental time has to include your setup and cleanup.",
      "The guidelines are specific about equipment. The permit holder supplies everything: canopies, tents, tables, chairs, portable toilets, hand sinks, water, trash receptacles, trash pickup, recycling and the cleanup crew. Park restrooms are used as-is and aren't part of the reservation. Tents and canopies are allowed, but staking is prohibited, so plan on water, lead or sand weights, and nothing can be tied to trees, shelters or light fixtures. Vehicles can't leave the marked roads and parking areas, even to unload, so rentals are carried in from the lot.",
      "Several common party rentals aren't allowed. Air castles, moon walks and inflatable games are on the prohibited list along with dunk tanks, climbing walls and pony rides, and amplified sound needs an Assembly Permit or Special Event Contract. Glass is banned, beer is the only alcohol allowed without special licensing and must be in cans or poured from a keg into plastic cups, and alcohol sales aren't allowed. Groups of 100 or more need $1 million in general liability coverage naming the City, with the certificate in 21 days before the event; homeowner's insurance doesn't qualify. Denver Fire Department handles Glendale's fire services, so ask your tent company about any fire permit for a large tent. For a wedding, Four Mile Historic Park, which sits partly in Glendale, books its own events through the park.",
    ],
    useCases: {
      heading: "What Glendale Hosts Usually Rent",
      intro: "Common setups for Glendale's pavilions, fields and nearby venues.",
      items: [
        {
          title: "Weighted Canopies",
          description: "Tents and canopies are allowed in City parks, but stakes aren't. Ask for water barrels, lead or sandbags on every leg, and keep lines off trees and shelters.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Extra Tables and Chairs",
          description: "The Glendale Park pavilion has four picnic tables. Groups may bring their own [tables and chairs](/categories/table-chair-rentals), carried in from the parking area since vehicles can't drive onto the grass.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Portable Restrooms and Hand Sinks",
          description: "The guidelines list portable toilets, hand sinks and water among the things the permit holder provides, and park restrooms aren't reserved for you. Size the order to your guest count.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Pavilion Birthday Parties",
          description: "Inflatables are prohibited in City parks, so party rentals lean on canopies, tables, games that don't need stakes and portable gas grills, which the guidelines allow at the Glendale Park and Creekside pavilions.",
          categorySlug: "party-rentals",
        },
        {
          title: "Small Weddings",
          description: "Four Mile Historic Park is a popular wedding site that straddles Denver and Glendale and takes reservations directly. Confirm what it supplies before you order [wedding rentals](/categories/wedding-rentals).",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Sound With a Permit",
          description: "P.A. systems and music need an Assembly Permit or Special Event Contract in City parks. Settle that before you book speakers or a microphone.",
          categorySlug: "av-lighting-rentals",
        },
      ],
    },
    considerations: {
      heading: "Glendale Park Rules That Shape the Order",
      intro: "Details from the City's park rental guidelines to settle before you book.",
      items: [
        "A park permit for any group of 10 or more, kept on site",
        "Applications at least 10 business days ahead, payment and documents at least five",
        "An applicant 21 or older, plus one adult 21 or older per 10 attendees under 21",
        "No stakes; weights only, with nothing tied to trees, shelters or light fixtures",
        "No air castles, moon walks or inflatable games",
        "Renter-supplied toilets, hand sinks, water, trash receptacles, recycling and cleanup",
        "No vehicles beyond marked roads and parking, even for loading",
        "Amplified sound only with an Assembly Permit or Special Event Contract",
        "Insurance naming the City for 100 or more people, with the certificate due 21 days out",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Glendale's Park Rental Fees, Guidelines and Application (which still calls Glendale Park by its former name, Mir Park) and the City's Parks & Recreation, Parks & Facilities and Fire pages. Confirm current rules with Park Operations before you book.",
      closing: "Carrying everything in from the lot? The [park pavilion reservation guide](/resources/colorado-park-pavilion-reservation-guide) covers what to rent around a shelter, the [event restroom rental guide](/resources/event-restroom-rental-guide) helps size toilets and hand sinks, and the [event insurance guide](/resources/colorado-event-insurance-guide) explains the certificate for groups of 100 or more.",
    },
    checklist: {
      heading: "Before You Call a Glendale Rental Company",
      intro: "Have these answers ready:",
      items: [
        "Which pavilion or field, and the permit dates and hours",
        "Headcount, and the number of attendees under 21",
        "Canopy sizes and the weights the provider will bring",
        "Distance from the parking lot to the setup spot",
        "Restroom, hand sink and water plan",
        "Trash, recycling and cleanup plan",
        "Whether sound needs an Assembly Permit",
        "Insurance certificate if 100 or more will attend",
      ],
    },
    faqs: {
      heading: "Glendale Event Rental Questions",
      items: [
        {
          question: "Do I need a permit for a picnic in a Glendale park?",
          answer: "Yes, if your group has 10 or more people. The City's guidelines require a park permit for any group activity of that size, and the permit has to be with the group while it uses the site.",
        },
        {
          question: "Can I rent a bounce house for a party in a Glendale park?",
          answer: "Generally no. Air castles, moon walks and inflatable games are on the City's prohibited list, though the guidelines say some listed activities may be allowed with limited hours under an Assembly Permit or Special Event Contract. Ask Park Operations before you book one.",
        },
        {
          question: "Can tents be staked in Glendale parks?",
          answer: "No. Tents, canopies and your own tables and chairs are allowed, but staking is prohibited. Water, lead and sand weights are allowed.",
        },
        {
          question: "Are park restrooms included with a pavilion rental?",
          answer: "No. Restroom facilities are taken as-is and aren't part of any reserved space, and the guidelines list portable toilets and hand sinks among the things the permit holder provides.",
        },
        {
          question: "When does Glendale require event insurance?",
          answer: "For reservations of 100 or more people. You need at least $1 million in commercial general liability coverage naming the City of Glendale as additional insured, with the certificate received at least 21 days before the event.",
        },
      ],
    },
  },
  {
    city: "Johnstown",
    state: "Colorado",
    stateCode: "CO",
    slug: "johnstown-co",
    county: "Weld and Larimer Counties",
    nearbyCities: ["loveland-co", "windsor-co", "berthoud-co", "greeley-co", "evans-co", "mead-co"],
    metaDescription: "Plan event rentals in Johnstown, CO: park shelter reservations in eight parks, beer only at Hays Park, sandbags instead of stakes, dance floor rules on grass, block party petitions and Front Range Fire Rescue tent permits.",
    heroSupportingCopy: "Compare event rental options for Johnstown, from tents, tables and chairs to bounce houses, dance floors and restrooms for shelter parties, reunions, block parties and receptions.",
    heroTagline: "Johnstown has picnic shelters in eight parks, but only Hays Park allows beer, nothing can be staked into the turf, and a dance floor laid on the grass has to come up before it kills the lawn.",
    categoriesIntro: "Explore the rental categories Johnstown hosts use most for shelter parties, reunions, block parties and receptions.",
    localIntro: [
      "Johnstown sits on the Weld and Larimer county line between Loveland, Windsor, Berthoud and Greeley, and its parks are spread through newer neighborhoods. The Town rents picnic shelters at Clearview, Eddie Aragon, Hays, Lake, Parish, Rolling Hills Ranch, Pioneer Ridge and Sunrise parks, with five at Lake Park and three at Sunrise. Reserving a shelter makes it yours for the day, but the rest of the park stays open to the public. Pavilions, large grassy areas and ball fields can be reserved; playgrounds can't. Reservations run from 5 a.m. to 10 p.m., the person booking has to be 18 or older, and the permit has to be on site for Town staff and police to check.",
      "Alcohol is the first thing to sort out. Hays Park is the only park where it's allowed, and only with an approved permit: fermented malt beverages only, no glass, no charge for drinks, no serving people who weren't invited, and service ends an hour before the event does. Every other park is alcohol-free, and Lake Park doesn't allow swimming. For an indoor reception, the Town's Community Center provides tables and chairs in a climate-controlled room, and its rates differ for events with and without alcohol.",
      "The park rules shape the rental order. Stakes and spikes are prohibited, so tents, canopies and inflatables have to be held down with sandbags or weights. Plastic sheeting or a dance floor laid on the grass has to come up promptly so the turf survives, which matters for a long reception. No vehicles may drive or park on the grass, BBQ grills are allowed only on concrete or asphalt with the coals drowned and taken away, and you're billed for any damage or cleanup. The Town's reservation rules also warn that a temporary stage or tent may need a fire department inspection, and that arranging it is the applicant's job.",
      "That inspection comes from Front Range Fire Rescue, which requires a permit before any tent larger than 700 square feet goes up and sends an inspector to look at it after setup and before anyone uses it. Groups over 100, or any event that closes a road or sidewalk, may need a Special Event Permit from the Town Clerk under Chapter 6, Article 12 of the Municipal Code. A neighborhood party can close one block of a residential street for 100 people or fewer with a Block Party Permit, filed at least 10 days ahead with a petition signed by at least half the residents in the closure area, a site plan, and Type III barricades that the Town doesn't supply.",
    ],
    useCases: {
      heading: "Common Johnstown Rental Orders",
      intro: "What Johnstown hosts tend to book for parks, streets and the Community Center.",
      items: [
        {
          title: "Weighted Tents and Canopies",
          description: "Stakes are banned in Town parks, so ask for sandbags or weights on every leg. Tents larger than 700 square feet need a Front Range Fire Rescue permit and inspection before use.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses Without Stakes",
          description: "Inflatables follow the same no-stakes rule. Confirm the provider can ballast the unit with sandbags and set it up without driving onto the grass.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Dance Floors on Turf",
          description: "A [dance floor](/categories/dance-floor-rentals) laid on park grass has to be removed promptly. Book a pickup time that follows the event closely.",
          categorySlug: "dance-floor-rentals",
        },
        {
          title: "Shelter Seating",
          description: "Shelters come with seating and tables, and some have electricity. Add [tables and chairs](/categories/table-chair-rentals) on the reserved lawn for larger reunions.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Block Parties",
          description: "One residential block, 100 people or fewer, with Type III barricades you supply. Party rentals sit in the closed street, inside the site plan you file.",
          categorySlug: "party-rentals",
        },
        {
          title: "Restrooms for Big Groups",
          description: "Shelter rentals don't reserve park restrooms. For a large reunion or a block party, a portable unit or [restroom trailer](/categories/restroom-trailer-rentals) keeps guests from crossing the park.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "Johnstown Rules to Check First",
      intro: "Johnstown details to confirm before you book rentals.",
      items: [
        "Shelter reservations from 5 a.m. to 10 p.m., with the rest of the park open to the public",
        "Alcohol only at Hays Park with a permit, fermented malt beverages only",
        "No stakes or spikes; sandbags or weights for tents, canopies and inflatables",
        "Dance floors and plastic on grass removed promptly",
        "No vehicles on the grass; grills only on concrete or asphalt",
        "A Front Range Fire Rescue permit and inspection for tents over 700 square feet",
        "A possible Special Event Permit for groups over 100 or road and sidewalk closures",
        "Block parties: one block, 100 or fewer, 10 days' notice, a 50 percent petition and your own barricades",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Johnstown's Park Reservation Information and Rules, its Reserve a Park Shelter, Reserve a Public Park / Space, Special Event Permit and Block Party Permit pages, the 2026 fee schedule, and Front Range Fire Rescue's Special Event Permits page. Confirm current rules with Town Hall before you book.",
      closing: "Closing your street? The [block party permit guide](/resources/colorado-block-party-permit-guide) covers barricades and petitions, and the [tent planning guide](/resources/colorado-outdoor-event-tent-planning) explains ballast and fire permits.",
    },
    checklist: {
      heading: "Johnstown Rental Checklist",
      intro: "Gather these before you request quotes:",
      items: [
        "Park and shelter, or Community Center",
        "Whether beer will be served (Hays Park only)",
        "Tent size, ballast and Front Range Fire Rescue permit",
        "Bounce house ballast and placement off the grass edge",
        "Dance floor pickup time",
        "Restroom plan for the group size",
        "Block party petition, site plan and Type III barricades",
        "Grill location on pavement",
      ],
    },
    faqs: {
      heading: "Johnstown Event Rental FAQ",
      items: [
        {
          question: "Which Johnstown parks allow alcohol?",
          answer: "Only Hays Park, and only with an approved permit. Fermented malt beverages are the only alcohol allowed, glass isn't permitted, you can't charge for drinks, and service stops an hour before the event ends. All other Town parks are alcohol-free.",
        },
        {
          question: "Can I stake a tent or bounce house in a Johnstown park?",
          answer: "No. The Town's park rules prohibit stakes and spikes and ask you to anchor all equipment, including inflatables, with sandbags or weights.",
        },
        {
          question: "Does my tent need a fire permit in Johnstown?",
          answer: "Front Range Fire Rescue requires a permit for tents larger than 700 square feet, and an inspector checks the tent after setup and before it's used. The Town's park rules say any temporary stage or tent may need a fire department inspection and that the applicant arranges it.",
        },
        {
          question: "How do I get a block party permit in Johnstown?",
          answer: "Apply at least 10 days before the party. The permit covers one block of a residential street for 100 people or fewer, and you need approval from at least half the residents in the closure area on the Neighborhood Petition, a site plan, and your own Type III barricades.",
        },
        {
          question: "Can I use a dance floor on the grass at a Johnstown park?",
          answer: "Yes, but the Town's rules say plastic or a dance floor laid on the grass has to be removed in a timely manner so the grass doesn't die. Plan the pickup for right after the event.",
        },
      ],
    },
  },
  {
    city: "Severance",
    state: "Colorado",
    stateCode: "CO",
    slug: "severance-co",
    county: "Weld County",
    nearbyCities: ["windsor-co", "greeley-co", "fort-collins-co", "timnath-co", "wellington-co", "eaton-co"],
    metaDescription: "Plan event rentals in Severance, CO: park and pavilion reservations that list your tent, bounce house and portable toilets, no alcohol without a Special Event Permit and liquor license, and block party barricade rules.",
    heroSupportingCopy: "Compare event rental options for Severance, from canopies, tables and chairs to bounce houses, portable toilets and sound for pavilion parties, neighborhood gatherings and block parties.",
    heroTagline: "In Severance, the park reservation form asks up front about your tent and its size, any bounce house, amplified sound and portable toilets, so the rental order is part of the permit from the start.",
    categoriesIntro: "Explore the rental categories Severance hosts use most for pavilion parties, birthdays, neighborhood gatherings and block parties.",
    localIntro: [
      "Severance is a growing Weld County town next to Windsor, with newer neighborhoods built around small parks and lakes. Karen Suman Park and Lakeview Park list picnic shelters, Blue Spruce Park has fishing and parking, Brownell Park has picnic tables, and Community Park is on Waterfowl Way. The Town's park reservation rules say a reservation may be needed for groups of up to 50 and is always needed above 50, and the application must come from someone 18 or older.",
      "The reservation form doubles as a rental worksheet. It asks about a tent and its size, a bounce house and its size, sound amplification, any merchandise, food or drink sales, and port-o-potty drop-offs. You can upload a certificate of liability insurance and a vendor map with a vendor list. The Town needs up to 10 business days to review an application, and a reservation isn't approved until you get official confirmation, so book rentals as tentative until then. The Town's printable special event form adds a practical note: call 811 for sprinkler locates before staking down a tent or bounce house.",
      "Some events need a Special Event Permit instead of a plain reservation: anything that barricades or blocks a roadway, slows pedestrian or vehicle traffic, invites the public or charges admission, uses amplified sound, or includes alcohol. Alcohol isn't allowed in any park unless a Special Event Permit has been approved and a liquor license issued. After the event, you have to remove decorations and clear and dispose of trash before leaving, or the Town can bill its cleaning cost, and you can't use the Town's logo on any invitations or promotions.",
      "Block parties use a separate request. Before applying, contact every resident affected by the closure and make sure all of them agree, and check with your HOA or metro district if there is one. The request goes to the Town's departments and to Windsor Severance Fire Rescue, and all of them must approve it before a permit is issued. Barricades must meet MUTCD standards and stay movable for emergency vehicles; Public Works can supply them for a fee per closed intersection, and a closure that ends at a cul-de-sac counts as one. Requests are due at least 14 business days ahead, the event must end by curfew, and drinking in the public right-of-way isn't allowed without authorization. For larger tents and stages, Windsor Severance Fire Rescue's tent policy requires an inspection and signed permit before use, with at least 48 hours' notice to schedule it and a member of the installation crew on site.",
    ],
    useCases: {
      heading: "Rentals Severance Hosts Book Most",
      intro: "Typical setups for Severance parks and neighborhood streets.",
      items: [
        {
          title: "Pavilion Birthday Parties",
          description: "List the bounce house and its size on the reservation form, then call 811 for sprinkler locates if the provider will stake it. [Inflatable rentals](/categories/inflatable-rentals) that use sandbags avoid the question.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Canopies and Tents",
          description: "The form asks for tent size, so get the dimensions from the provider before you apply. Larger tents also go through a Windsor Severance Fire Rescue inspection.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Portable Toilets",
          description: "The reservation form asks whether port-o-potties will be dropped off. Tell the Town, and give the provider the drop-off spot and pickup time.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Tables and Chairs",
          description: "Shelters at Karen Suman and Lakeview parks have picnic tables. Add [tables and chairs](/categories/table-chair-rentals) for groups over 50, which always need a reservation.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Block Parties",
          description: "Every affected neighbor has to agree, the fire district signs off, and barricades must meet MUTCD standards. Party rentals stay in the closed segment shown on your sketch.",
          categorySlug: "party-rentals",
        },
        {
          title: "Sound and Speakers",
          description: "Amplified sound in a park triggers a Special Event Permit because of its effect on neighbors. Plan the permit before you book a DJ or [sound rental](/categories/av-lighting-rentals).",
          categorySlug: "av-lighting-rentals",
        },
      ],
    },
    considerations: {
      heading: "Planning Notes for Severance",
      intro: "Severance details to settle before you book rentals.",
      items: [
        "A park reservation for groups over 50, and possibly smaller ones",
        "Tent size, bounce house size, sound and portable toilets listed on the form",
        "Up to 10 business days of Town review, and no approval until official confirmation",
        "811 sprinkler locates before staking a tent or bounce house",
        "A Special Event Permit for road blocking, public or ticketed events, amplified sound or alcohol",
        "No alcohol in parks without a Special Event Permit and liquor license",
        "Block parties: every affected neighbor in agreement, fire district approval and MUTCD barricades",
        "Fire district inspection and signed permit for larger tents and stages, with 48 hours' notice",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Severance's Special Events page and online Park Reservation Form, its Block Party/Street Closure Permit Request, its printable Special Event, Block Party and Park Reservation Form, the Facilities directory, and Windsor Severance Fire Rescue's Tent/Temporary Membrane Structure Permits page and policy FP003. The Town's pages give different application lead times, so confirm the deadline for your event with Town Hall.",
      closing: "Planning a street party? The [block party permit guide](/resources/colorado-block-party-permit-guide) covers petitions and barricades, and the [bounce house and party rental guide](/resources/colorado-inflatable-and-party-rental-guide) covers anchoring and placement.",
    },
    checklist: {
      heading: "Severance Event Rental Checklist",
      intro: "Pull these details together before you contact rental companies:",
      items: [
        "Park and shelter, with the expected headcount",
        "Tent and bounce house dimensions for the form",
        "Staking or sandbags, and an 811 locate if staking",
        "Portable toilet drop-off spot",
        "Certificate of insurance and vendor map, if you have them",
        "Whether sound or alcohol means a Special Event Permit",
        "Neighbor signatures and closure sketch for a block party",
        "Cleanup and trash plan",
      ],
    },
    faqs: {
      heading: "Severance Event Rental FAQ",
      items: [
        {
          question: "Do I need a reservation for a party in a Severance park?",
          answer: "Always if more than 50 people will attend, and possibly for smaller groups. The Town reviews applications in up to 10 business days, and a reservation isn't approved until you receive official confirmation.",
        },
        {
          question: "Can I have a bounce house at a Severance park?",
          answer: "The park reservation form asks about bounce houses and their size, so list it there. If it will be staked, the Town's printable form says to call 811 for sprinkler locates first.",
        },
        {
          question: "Is alcohol allowed in Severance parks?",
          answer: "Not unless a Special Event Permit has been approved and a liquor license issued. Drinking in the public right-of-way at a block party isn't allowed without authorization either.",
        },
        {
          question: "Who supplies barricades for a Severance block party?",
          answer: "The applicant is responsible for MUTCD-compliant barricades, and the Town's Public Works Department can provide them for a fee per closed intersection. A closure that ends at a cul-de-sac counts as one intersection; closing both ends counts as two.",
        },
        {
          question: "Does a tent need a fire inspection in Severance?",
          answer: "Larger tents and temporary stages do. Windsor Severance Fire Rescue won't let them be used until they pass inspection and get a signed permit, it needs at least 48 hours' notice to schedule, and a member of the installation team must be there. Ask your tent company if your tent is over the district's size limit.",
        },
      ],
    },
  },
  {
    city: "Carbondale",
    state: "Colorado",
    stateCode: "CO",
    slug: "carbondale-co",
    county: "Garfield County",
    nearbyCities: ["glenwood-springs-co", "rifle-co", "basalt-co", "aspen-co", "snowmass-village-co"],
    metaDescription: "Plan event rentals in Carbondale, CO: park weddings at Sopris, Triangle, Gianinetti and Miners parks, written approval for tents, bounce houses only at Sopris Park, 30-day permits for music, and Carbondale fire tent permits.",
    heroSupportingCopy: "Compare event rental options for Carbondale, from tents, tables and chairs to sound, staging and bounce houses for park weddings, shelter parties, ranch receptions and community events.",
    heroTagline: "Carbondale markets its parks for weddings, but the rules are tight: tents need written approval, everything is hand-carried across the grass, commercially rented bounce houses go only in Sopris Park, and there's no weekend trash pickup.",
    categoriesIntro: "Explore the rental categories Carbondale hosts use most for park weddings, shelter parties, ranch receptions and community events.",
    localIntro: [
      "Carbondale is a Garfield County town in the Roaring Fork Valley, a short drive from Glenwood Springs, with about 25 parks. The Town names Sopris Park, Triangle Park, Gianinetti Park and Miners Park as spaces for weddings, large group activities and special events. Shade shelters at Sopris, Triangle and Miners parks can be rented for groups of 1 to 100, and the Ben Reed Gazebo in Sopris Park may be available on special request. The 2024 shelter form caps each rental at four hours, including setup and takedown, and limits use to 9:30 a.m. until half an hour after sunset.",
      "Lead times depend on what you add. A basic shelter rental needs full payment and a completed, signed and approved form 48 hours ahead, and paperwork is processed only Monday through Friday. Rentals that use the Sopris Park Gazebo, amplified music or a bounce house, or that are open to the public and need liability insurance, need 30 days, with separate request forms for additional structures, amplified music and bounce houses. Events over 100 people or with paid admission need the Special Event Form at least 60 days out through the Town Clerk, and events over 100 go to the Board of Trustees. The Special Event Task Force approves events on Town property each December for the following calendar year.",
      "The rules of use shape the rental order. No tents, trailers or other added structures are allowed without written approval from Town Administration. Vehicles stay off the grass, so every rental is hand-carried in. Glass and animals aren't allowed, amplification and alcohol need approval, and the gazebo stage can't be built onto or altered with hooks, nails or tarps without written permission. Sopris Park is the only park where a commercially rented bounce house is allowed, in locations shown on the Town's bounce house map, and the rental company has to meet the Town's insurance requirements. The parks crew doesn't work weekends and the trash bins are locked, so bring your own bags and haul out all trash.",
      "Carbondale & Rural Fire Protection District requires a permit to erect or operate any tent or canopy of 400 square feet or more, good for up to 30 days. For indoor events, the Carbondale Recreation and Community Center offers a special event rental for weddings, quinceañeras and larger parties; that agreement and payment are due 60 days ahead, and private security is required and coordinated by the Center. Events open to the public that serve alcohol outside the Center are treated as special events and coordinated through the Town Clerk.",
    ],
    useCases: {
      heading: "Popular Rentals for Carbondale Events",
      intro: "Common Carbondale setups, from park ceremonies to ranch receptions.",
      items: [
        {
          title: "Park Weddings",
          description: "Sopris, Triangle, Gianinetti and Miners parks host weddings. A shelter rental covers up to 100 guests, so a bigger guest list moves into the 60-day special event process.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Tents With Written Approval",
          description: "Park rentals can't add tents without written approval from Town Administration, and tents of 400 square feet or more need a fire district permit. Ranch and backyard receptions avoid the park limits but still need that permit.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses at Sopris Park",
          description: "Sopris Park is the only park that allows commercially rented bounce houses, in spots on the Town's map. Submit the Bounce House Permit Request 30 days out with the provider's insurance.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Hand-Carried Tables and Chairs",
          description: "No vehicles on the grass means every [table and chair](/categories/table-chair-rentals) is carried in. Ask the provider about carts and extra crew time.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Gazebo Music",
          description: "The Ben Reed Gazebo and amplified music each need 30 days' notice. The gazebo stage can't be built onto, so bring freestanding [staging](/categories/stage-rentals) and sound.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Shelter Parties",
          description: "Shelter rentals run four hours including setup and takedown, so pick [party rentals](/categories/party-rentals) that go up and come down quickly.",
          categorySlug: "party-rentals",
        },
      ],
    },
    considerations: {
      heading: "What Carbondale Asks of Event Hosts",
      intro: "Carbondale details to settle before you book rentals.",
      items: [
        "Shelter rentals for 1 to 100 people, four hours including setup and takedown",
        "48 hours for a basic shelter rental, 30 days for the gazebo, amplified music, bounce houses or public events",
        "Special Event Form at least 60 days out for 100+ people or paid admission",
        "Written approval for tents, trailers and other added structures in parks",
        "Commercially rented bounce houses only in Sopris Park, on the Town's map",
        "Hand-carry everything; no vehicles on the grass",
        "No weekend trash service and locked bins; haul out your trash",
        "A Carbondale & Rural Fire Protection District permit for tents or canopies of 400 square feet or more",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Carbondale's Parks and Special Event Permit pages, the Carbondale Recreation and Community Center's rental forms page and 2024 Park Shelter Rental form, the Special Events paperwork page, and Carbondale & Rural Fire Protection District's Prevention Permit Fees. Confirm current rules with the Town before you book.",
      closing: "Planning a park wedding? The [Colorado wedding rental checklist](/resources/colorado-wedding-rental-checklist) covers timing and provider questions, and the [bounce house and party rental guide](/resources/colorado-inflatable-and-party-rental-guide) covers insurance and placement for inflatables.",
    },
    checklist: {
      heading: "Carbondale Event Rental Checklist",
      intro: "Have these ready before you contact Carbondale rental companies:",
      items: [
        "Park and shelter, or a private ranch or backyard",
        "Guest count, and whether it tops 100",
        "Tent size, written approval and fire district permit",
        "Bounce house location on the Sopris Park map",
        "Carry distance from parking to the setup spot",
        "Four-hour window including setup and takedown",
        "Music, gazebo or alcohol permits 30 days out",
        "Trash bags and haul-out plan",
      ],
    },
    faqs: {
      heading: "Carbondale Event Rental FAQ",
      items: [
        {
          question: "Can I get married in a Carbondale park?",
          answer: "Yes. The Town lists Sopris, Triangle, Gianinetti and Miners parks for weddings and large group events. Shelter rentals cover groups up to 100, and larger weddings or ticketed events need the Special Event Form at least 60 days ahead.",
        },
        {
          question: "Can I put up a tent at a Carbondale park rental?",
          answer: "Only with written approval from Town Administration, using the Additional Structure Permit Request. Tents or canopies of 400 square feet or more also need a permit from Carbondale & Rural Fire Protection District.",
        },
        {
          question: "Where can I set up a bounce house in Carbondale?",
          answer: "Sopris Park is the only park that allows commercially rented bounce houses, in the locations on the Town's bounce house map. Submit the Bounce House Permit Request at least 30 days ahead, and the rental company must meet the Town's insurance requirements.",
        },
        {
          question: "How far ahead do I book a park shelter in Carbondale?",
          answer: "At least 48 hours for a basic rental, processed Monday through Friday only. Plan on 30 days if you want the Sopris Park Gazebo, amplified music or a bounce house, or if the event is open to the public.",
        },
        {
          question: "Do Carbondale parks have trash service on weekends?",
          answer: "No. The parks crew doesn't work weekends and the trash bins are locked, so renters have to bring their own bags and remove all trash at the end of the rental.",
        },
      ],
    },
  },
  {
    city: "Frederick",
    state: "Colorado",
    stateCode: "CO",
    slug: "frederick-co",
    county: "Weld County",
    nearbyCities: ["erie-co", "longmont-co", "broomfield-co", "firestone-co", "dacono-co", "mead-co"],
    metaDescription: "Plan event rentals in Frederick, CO: Special Event Permits with scaled site plans, trash and sanitation plans on Town property, fire district permits for tents of 400 sq ft or more, and block parties that end by dusk.",
    heroSupportingCopy: "Compare event rental options for Frederick, from tents, tables and chairs to portable restrooms, bounce houses and staging for park events, fundraisers, festivals and block parties.",
    heroTagline: "Frederick's special event application reads like a site plan checklist: structures drawn to scale with heights and distances, a perimeter, a trash and sanitation plan on Town property, and a fire district permit for any tent of 400 square feet or more.",
    categoriesIntro: "Explore the rental categories Frederick hosts use most for park events, fundraisers, festivals and block parties.",
    localIntro: [
      "Frederick is a Weld County town on the I-25 corridor next to Firestone and Erie, and its downtown Centennial Park on Eighth Street has an amphitheater, picnic shelters, restrooms, open fields and mountain views. The Town's special event application lists the Frederick Recreation Area picnic pavilions, Bulrush Wetland Park, Centennial Park and Crist Park as park sites that also need a park reservation, and the Town's fee schedule prices a one-day shelter rental for up to 99 people, with a separate liquor permit for shelter rentals. A Special Event Permit covers races, concerts, fundraisers, galas, parades, carnivals, sporting events, anything open to the public, and large private events. Ask the Town where your headcount falls.",
      "The application is detailed, and most of it comes from the rental order. A site plan is often required, including for every event on Town property or open to the public. It should be drawn to scale on at least letter-size paper and show distances from roadways, distances between structures, the height of each structure, access points, parking, photos or renderings of the structures, signage, the names of contractors and vendors, and tracking pads if the site is unpaved. You also have to say how you'll set the event perimeter, such as fencing or rope. Applications submitted less than 30 days before the event pay a late fee.",
      "Events on Town property need a Trash & Sanitation Plan: how many receptacles, how often they're emptied, and whether staff or a contracted company hauls the trash. Public Works can set the number of waste receptacles and restrooms, and the Town rents trash cans by the day. Public events also need a Security Plan, and the Frederick Police Department can set the number of security personnel and of TIPS-trained staff if alcohol is permitted. Alcohol service needs a Special Event Liquor Permit through the Town Clerk. Bounce houses on Town property need their size and exact location on the application and a signed release. Tents of 400 square feet or larger need a Temporary Structure Permit from the Frederick-Firestone Fire Protection District, whose application asks for a site plan, flame-resistance certification and liability insurance listing the event. Hosts of public or disruptive events must notify affected neighbors and businesses in writing at least 14 days ahead.",
      "Block parties are for neighbors gathering on a block, not individual private parties. Requests are due at least four weeks ahead, every affected resident has to agree, the Town suggests getting HOA permission too, and the request goes to the Town's departments and the Frederick-Firestone Fire Department for approval. The Engineering Department requires at least one pair of barricades; Public Works will drop them near the corners for you to place, or you can rent MUTCD-compliant barricades from a rental company. Emergency access must stay open, the party must end by dusk unless the Town consents in writing, refunds need 14 days' notice, and a rained-out party can be moved to another approved date instead of refunded.",
    ],
    useCases: {
      heading: "Frequently Booked Rentals in Frederick",
      intro: "Common Frederick setups, from downtown park events to neighborhood streets.",
      items: [
        {
          title: "Tents of 400 Square Feet or More",
          description: "A 20-by-20 tent or anything larger needs a Frederick-Firestone Fire Protection District Temporary Structure Permit. Ask the tent company for the flame-resistance certificate and drawings the district wants.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Restrooms and Handwashing",
          description: "On Town property, Public Works can set the number of restrooms. Size the [portable restroom](/categories/restroom-trailer-rentals) order after the Trash & Sanitation Plan is reviewed.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Tables, Chairs and Perimeter",
          description: "Show every table cluster and the fence or rope line on the site plan. [Table and chair](/categories/table-chair-rentals) providers can usually give footprint dimensions for the drawing.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Bounce Houses on Town Property",
          description: "List the size and exact location of each inflatable and sign the Town's release. Place them where the site plan shows clear distances to other structures.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Block Parties",
          description: "Neighbors-only gatherings that end by dusk, with Town barricades or MUTCD barricades from a rental company. [Party rentals](/categories/party-rentals) stay inside the closed segment.",
          categorySlug: "party-rentals",
        },
        {
          title: "Stages for Public Events",
          description: "The site plan asks for the height of each proposed structure, so get stage and lighting tower heights from the [stage rental](/categories/stage-rentals) company early.",
          categorySlug: "stage-rentals",
        },
      ],
    },
    considerations: {
      heading: "Frederick Permit Details to Line Up",
      intro: "Frederick requirements to settle before you book rentals.",
      items: [
        "A Special Event Permit for public events and large private events",
        "A scaled site plan with structure heights, distances, access, parking and vendors",
        "A late fee for applications less than 30 days before the event",
        "A Trash & Sanitation Plan on Town property; Public Works may set restroom and receptacle counts",
        "A Security Plan for public events",
        "A fire district Temporary Structure Permit for tents of 400 square feet or more",
        "Bounce house size, location and a signed release on Town property",
        "Written notice to affected neighbors and businesses at least 14 days ahead",
        "Block parties four weeks out, ending by dusk, with at least one pair of barricades",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Frederick's Special Event & Temporary Use Permits page, Special Event Application, Block Party Permit Request Form, 2026 Fee Schedule and Centennial Park listing, plus the Frederick-Firestone Fire Protection District's tent and membrane structure permit application. The permit page and the application describe the private-event headcount threshold slightly differently, so confirm with the Town.",
      closing: "Drawing the site plan? The [event site plan guide](/resources/colorado-event-site-plan-guide) walks through measurements to collect from rental companies, and the [event restroom rental guide](/resources/event-restroom-rental-guide) helps size the sanitation order.",
    },
    checklist: {
      heading: "Frederick Event Rental Checklist",
      intro: "Collect these before you contact Frederick rental companies:",
      items: [
        "Venue, and whether it's Town property",
        "Expected attendance range",
        "Tent sizes and fire district permit",
        "Structure heights and footprints for the site plan",
        "Perimeter method: fencing or rope",
        "Trash receptacle count and hauling plan",
        "Restroom and handwashing count",
        "Bounce house size and location",
        "Neighbor notification letters",
        "Block party barricades and dusk end time",
      ],
    },
    faqs: {
      heading: "Frederick Event Rental FAQ",
      items: [
        {
          question: "When do I need a Special Event Permit in Frederick?",
          answer: "For races, concerts, fundraisers, galas, parades, carnivals, sporting events and any event open to the public, plus large private events. Apply more than 30 days ahead to avoid the late fee.",
        },
        {
          question: "Does a tent need a fire permit in Frederick?",
          answer: "Tents of 400 square feet or larger need a Temporary Structure Permit from the Frederick-Firestone Fire Protection District. The district's application asks for a site plan, flame-resistance certification and liability insurance with the event listed.",
        },
        {
          question: "What goes on a Frederick event site plan?",
          answer: "The Town's checklist asks for a plan drawn to scale showing distances from roadways and between structures, structure heights, access points, parking, photos or renderings of structures, signage, the names of contractors and vendors, and tracking pads on unpaved sites.",
        },
        {
          question: "Can I close my street for a birthday party in Frederick?",
          answer: "No. Block Party Permits are for neighbors gathering on a block, not individual private parties. Requests are due at least four weeks ahead, every affected resident must agree, and the party has to end by dusk.",
        },
        {
          question: "Who decides how many restrooms my Frederick event needs?",
          answer: "For events on Town property, the Public Works Department can specify the number of waste receptacles and restrooms when it reviews your Trash & Sanitation Plan.",
        },
      ],
    },
  },
  {
    city: "Firestone",
    state: "Colorado",
    stateCode: "CO",
    slug: "firestone-co",
    county: "Weld County",
    nearbyCities: ["frederick-co", "longmont-co", "erie-co", "dacono-co", "mead-co", "platteville-co"],
    metaDescription: "Plan event rentals in Firestone, CO: online shelter permits for groups of 49 or fewer, External Special Event Applications from 50 people, fire district permits for every bounce house, and site maps with 20-foot emergency lanes.",
    heroSupportingCopy: "Compare event rental options for Firestone, from tents, tables and chairs to bounce houses, portable restrooms and staging for shelter parties, weddings, festivals and fundraisers.",
    heroTagline: "Firestone draws its line at 50 people. Smaller groups book a park shelter online and the receipt is the permit; larger gatherings file an External Special Event Application with a site map, a sanitation plan and an emergency services plan.",
    categoriesIntro: "Explore the rental categories Firestone hosts use most for shelter parties, weddings, festivals and fundraisers.",
    localIntro: [
      "Firestone is a Weld County town on the I-25 corridor between Longmont and Frederick, and its parks hold a long list of reservable pavilions, including shelters at Hart, Harney, Sagebrush, Peninsula, Mountain Shadows and Miners parks. For a group of 49 or fewer, a park shelter permit is booked through the Town's online facility portal, and the payment receipt acts as the permit, so bring it on the day. The reservation covers the shelter only. The rest of the park, restrooms included, stays open to the public, and an unreserved shelter is first-come, first-served.",
      "A gathering of 50 or more that needs exclusive use of a park, trail, right-of-way or other Town space, or that closes a road, needs traffic control or creates a public safety hazard, is an External Special Event. The Town wants the application at least 60 days before the date. Later filings add a rush processing fee and may not leave enough time for a Special Event Liquor License. Approval or denial typically comes about 30 days before the event, and the application needs a certificate of general liability insurance that names the Town of Firestone as additionally insured. The Town's reservations page sends weddings with more than 50 guests to the same application.",
      "The site map is where the rental order shows up. Draw it as close to scale as you can and mark every stage, platform, bleacher, canopy, tent, beer garden, cooking area, trash container and dumpster, plus generators or the power source, vendor booths, first aid, entrances and exits, and accessible parking and restrooms. Fencing and barricades go on it too, with any removable sections for emergency access, and the layout has to keep 20-foot emergency access lanes open throughout. A separate parking plan must cover at least a third of expected attendees. Restrooms at Peninsula Park are locked during events, so portable restrooms are the organizer's job there.",
      "Every special event also needs a Sanitation & Waste Management Plan that names the restroom and trash contractors. The Town's park usage fee includes the park's shelters, picnic tables, existing trash cans and Town-cleaned restrooms, but not exclusive use, and your own staff has to empty the cans into a dumpster you rent. Extra portable restrooms aren't serviced by Town staff. Because outdoor events can send trash and septage into the stormwater system, the Town asks organizers to keep waste containers covered or on grass, never wash bins out toward storm drains, keep spill kits on hand, and sweep roads and parking lots afterward.",
      "Some rentals carry their own paperwork. Every bounce house, on public or private property, needs a Temporary Structure Permit from the Frederick-Firestone Fire Protection District, and the Town asks for proof of insurance before inflatables or mobile food vendors join a shelter reservation. Stages, bleachers and generators may need a permit from the Town's building inspector. Food vendors must be licensed through Weld County Public Health, and entertainment or amplified sound means an Entertainment and Vendors form. Town parks have a 10 p.m. curfew, and extending it takes a petition. A temporary street closure needs a petition with at least 80 percent of affected residents in favor, and road-closure barricades must come from a licensed traffic control company.",
    ],
    useCases: {
      heading: "Frequently Booked Rentals in Firestone",
      intro: "Common Firestone setups, from shelter birthdays to park festivals.",
      items: [
        {
          title: "Shelter Parties Under 50",
          description: "A paid shelter reservation covers groups of 49 or fewer, and the park stays public around you. Keep [party rentals](/categories/party-rentals) like extra tables close to the shelter you booked.",
          categorySlug: "party-rentals",
        },
        {
          title: "Bounce Houses Anywhere in Town",
          description: "Each bounce house needs a Frederick-Firestone Fire Protection District Temporary Structure Permit, even in a backyard. At a Town park, the Special Events office also wants the operator's proof of insurance.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Park Weddings of 50 or More",
          description: "Larger weddings in a Town park go through the External Special Event Application, ideally 60 days out. Get tent and seating footprints from your [wedding rental](/categories/wedding-rentals) company for the site map.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Portable Restrooms",
          description: "Mark existing park restrooms and every portable unit on the site map, noting which are accessible. At Peninsula Park the restrooms are locked during events, so plan on rented units.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Stages, Bleachers and Generators",
          description: "These may need a permit from the Town's building inspector, and generator locations belong on the site map. Ask the [stage rental](/categories/stage-rentals) company for dimensions early.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Festival Tents and Vendor Rows",
          description: "Tents, canopies and cooking areas all go on the site map with 20-foot lanes kept clear. The [Frederick page](/locations/frederick-co) covers the shared fire district's tent permit.",
          categorySlug: "tent-rentals",
        },
      ],
    },
    considerations: {
      heading: "Firestone Permit Details to Line Up",
      intro: "Firestone requirements to settle before you book rentals.",
      items: [
        "A shelter permit for groups of 49 or fewer, booked online; the receipt is the permit",
        "An External Special Event Application for 50 or more people needing exclusive use, a road closure or traffic control",
        "Filing at least 60 days ahead to avoid the rush processing fee",
        "A certificate of insurance naming the Town of Firestone as additionally insured",
        "A site map with tents, stages, cooking areas, trash, generators, fencing and 20-foot emergency lanes",
        "A parking plan for at least a third of expected attendees",
        "A Sanitation & Waste Management Plan naming restroom and trash contractors",
        "A fire district Temporary Structure Permit for every bounce house",
        "An 80 percent resident petition and a licensed barricade company for street closures",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Firestone's Parks & Trails, Parks & Facilities Reservations and External Special Event Application pages and its 2026 External Special Events Application. The Town's pages give the shelter booking deadline as seven days in one place and seven business days in another, so confirm the lead time with the Parks Division. Confirm current requirements with the Town, the Frederick-Firestone Fire Protection District and your rental provider.",
      closing: "Sketching the layout? The [event site plan guide](/resources/colorado-event-site-plan-guide) covers measurements to collect, the [fencing and barricade guide](/resources/colorado-event-fencing-barricade-guide) explains emergency lanes and road-closure barricades, and the [trash and recycling guide](/resources/colorado-event-trash-recycling-guide) helps with the sanitation plan.",
    },
    checklist: {
      heading: "Firestone Event Rental Checklist",
      intro: "Collect these before you contact Firestone rental companies:",
      items: [
        "Park and shelter, and expected headcount",
        "Shelter permit or External Special Event Application",
        "Insurance certificate naming the Town",
        "Site map with every tent, stage and cooking area",
        "Emergency lanes and removable fence sections",
        "Parking for a third of attendees",
        "Restroom and trash contractors",
        "Bounce house fire district permit",
        "Building inspector review for stages or generators",
        "Food vendor licenses from Weld County Public Health",
      ],
    },
    faqs: {
      heading: "Firestone Event Rental FAQ",
      items: [
        {
          question: "Do I need a permit for a party at a Firestone park shelter?",
          answer: "For a group of 49 or fewer, book the shelter through the Town's online reservation portal; the receipt serves as the permit. Without a reservation, shelters are first-come, first-served, and the rest of the park stays open to the public either way.",
        },
        {
          question: "When does a Firestone event become a special event?",
          answer: "When 50 or more people need exclusive use of a park, trail, right-of-way or other Town space, or the event closes a road, needs traffic control or creates a public safety hazard. Apply at least 60 days ahead to avoid the rush fee.",
        },
        {
          question: "Does a backyard bounce house need a permit in Firestone?",
          answer: "The Town says all bounce houses, on public or private property, must go to the Frederick-Firestone Fire Protection District for a Temporary Structure Permit. Ask the operator who files it.",
        },
        {
          question: "Who empties the trash at a Firestone special event?",
          answer: "The event does. The park usage fee includes existing trash cans, but your staff has to empty them into a dumpster you rent, and the Sanitation & Waste Management Plan must name your trash and restroom contractors.",
        },
        {
          question: "Can my event go past 10 p.m. in a Firestone park?",
          answer: "Town parks close at 10 p.m. To extend or waive the curfew for an event, the organizer has to complete a petition, and amplified sound still falls under the Town's noise ordinance.",
        },
      ],
    },
  },
  {
    city: "Dacono",
    state: "Colorado",
    stateCode: "CO",
    slug: "dacono-co",
    county: "Weld County",
    nearbyCities: ["frederick-co", "firestone-co", "erie-co", "fort-lupton-co"],
    metaDescription: "Plan event rentals in Dacono, CO: a 40-person resident pavilion at Clem Dufour Park with no inflatables or grills, Event Permits that start at 25 people, and block parties that keep tents and bounce houses out of the emergency lane.",
    heroSupportingCopy: "Compare event rental options for Dacono, from tables and chairs to canopies, sound and party supplies for pavilion birthdays, block parties and community events.",
    heroTagline: "Dacono keeps things small: one reservable pavilion for up to 40 people, an Event Permit questionnaire that starts at 25, and block parties that have to leave an emergency lane open past every table and canopy.",
    categoriesIntro: "Explore the rental categories Dacono hosts use most for pavilion parties, block parties and community events.",
    localIntro: [
      "Dacono is a small Weld County city in the Carbon Valley, close to Frederick, Firestone and Erie, and its reservable park space comes down to one structure: the covered pavilion at Clem Dufour Park. Only Dacono residents 18 or older can reserve it, in person at City Hall on Cherry Avenue during weekday business hours, at least seven days before the function. It's booked in four-hour slots (8 a.m. to noon, noon to 4 p.m. and 4 to 8 p.m.), two slots at most per reservation, and the resident who signs has to stay for the whole event. The reservation covers the pavilion only. The splash pad and the rest of the park stay open to everyone, and the splash pad can't be reserved.",
      "The pavilion rules shape the rental order. Occupancy is capped at 40 people. Alcohol and glassware aren't allowed anywhere in the park, inflatable play structures and gas or charcoal grills aren't permitted, and underage parties need chaperones 18 or older. Electricity is available at the pavilion. Hang decorations with something that comes off cleanly, such as masking tape or rope, and finish cleanup and trash removal at the end of your slot, because the security deposit is released only after a staff inspection. Plan food that doesn't need a grill, and hold a bounce house party somewhere else.",
      "Larger plans go through the City Clerk. An Event Permit may be needed for an organized gathering of 25 or more people that needs exclusive use of a right-of-way, closes or significantly interrupts traffic, requires traffic control, causes traffic to stack, creates a public safety hazard, or involves activity different from the property's typical use. The City's Event Permit Questionnaire walks through those six questions. A yes to any of them means scheduling a pre-application meeting with the Clerk, and the City can bill the property owner for police response to an unpermitted event. Festivals, concerts, races, fundraisers and fairs are typical examples.",
      "Block parties have their own permit with specific rules. Any resident of the street, or the neighborhood HOA board, can apply at least 30 days ahead with a map of the layout and a Petition of Support signed by a majority of residents on the street, plus a copy of the written notice left at homes where no one signed. The party has to be on a local residential street between 10 a.m. and 10 p.m., stay under 100 people at a time, be closed to the public with no admission charge, and happen no more than four times a year on that street. Alcohol isn't allowed on the street, and amplified sound has to meet Section 10-123 of the Municipal Code.",
      "The block party layout matters as much as the paperwork. Public Works provides barricades, but the permit holder sets them up, takes them down and manages traffic. No vehicles, inflatables, tents, canopies, banners, stages or fixed barriers can block access to the street, an emergency access lane has to stay open the whole time, and nothing can be fixed to the pavement. Food trucks and commercial vendors may operate in the street, subject to City licensing. For fire code questions, note that the City's fire department page names both the Frederick-Firestone Fire Protection District and Mountain View Fire Rescue, so ask the City which district covers your address.",
    ],
    useCases: {
      heading: "Frequently Booked Rentals in Dacono",
      intro: "Common Dacono setups, from the Clem Dufour pavilion to neighborhood streets.",
      items: [
        {
          title: "Pavilion Parties up to 40",
          description: "Clem Dufour Park's pavilion holds 40 people. A few [tables and chairs](/categories/table-chair-rentals) can fill out seating, but the cap doesn't change, and the reservation covers only the pavilion.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Decorations That Come Off Clean",
          description: "Use masking tape or rope for streamers and banners at the pavilion, and have [party rentals](/categories/party-rentals) packed up before your slot ends so the deposit inspection goes smoothly.",
          categorySlug: "party-rentals",
        },
        {
          title: "Canopies at a Block Party",
          description: "Tents and canopies can't block access to the street, and nothing can be fixed to the pavement. Ask the [tent rental](/categories/tent-rentals) company for a weighted setup that stays clear of the emergency lane.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Bounce Houses on Private Property",
          description: "Inflatables aren't allowed at the pavilion and can't obstruct a block party street. Plan [inflatables](/categories/inflatable-rentals) for private property, and confirm setup space and any fire permit with the operator.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Sound for Street Parties",
          description: "Block party speakers and DJ setups have to comply with Section 10-123 of the Municipal Code. Check the limits before you book [AV and lighting](/categories/av-lighting-rentals).",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Community Events of 25 or More",
          description: "Festivals, concerts, races and fundraisers that meet the Event Permit triggers start with a pre-application meeting with the Clerk. Hold [stage rental](/categories/stage-rentals) orders until the permit path is clear.",
          categorySlug: "stage-rentals",
        },
      ],
    },
    considerations: {
      heading: "Dacono Rules to Check First",
      intro: "Dacono requirements to settle before you book rentals.",
      items: [
        "Pavilion reservations for Dacono residents 18 or older, at City Hall, at least seven days ahead",
        "Four-hour slots, two at most, with a 40-person occupancy limit",
        "No alcohol or glassware in the park, and no inflatables or grills at the pavilion",
        "Cleanup and trash removal by the end of the reserved slot",
        "The Event Permit Questionnaire for gatherings of 25 or more",
        "Block party applications 30 days ahead with a majority petition and a layout map",
        "Block parties from 10 a.m. to 10 p.m., under 100 people, no alcohol on the street",
        "An emergency lane kept open past every tent, canopy, inflatable and stage",
        "Which fire district covers your address",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Dacono's Pavilion Rules and Regulations, Facilities page, Event & Block Party Permits page, 2026 Event Permit Questionnaire, Block Party Permit Application Packet and Fire Department page. Confirm current requirements with the City Clerk, the fire district and your rental provider.",
      closing: "Closing your street? The [block party permit guide](/resources/colorado-block-party-permit-guide) compares Colorado city rules, and the [fencing and barricade guide](/resources/colorado-event-fencing-barricade-guide) covers barricades and emergency lanes.",
    },
    checklist: {
      heading: "Dacono Event Rental Checklist",
      intro: "Collect these before you contact Dacono rental companies:",
      items: [
        "Pavilion or block party street",
        "Headcount against the 40-person or 100-person limit",
        "Reserved time slots and setup time inside them",
        "Grill-free menu for the pavilion",
        "Removable decorations",
        "Petition of Support and written notices",
        "Block party layout map",
        "Barricade pickup and setup plan",
        "Emergency lane through the layout",
        "Sound limits for speakers",
      ],
    },
    faqs: {
      heading: "Dacono Event Rental FAQ",
      items: [
        {
          question: "Who can reserve the pavilion at Clem Dufour Park?",
          answer: "Dacono residents 18 or older. Reserve at City Hall at least seven days ahead; the pavilion is booked in four-hour slots, up to two per reservation, and the signer has to attend the whole event.",
        },
        {
          question: "Can I bring a bounce house or grill to the Dacono pavilion?",
          answer: "No. The pavilion rules don't permit inflatable play structures or gas or charcoal grills, and alcohol and glassware aren't allowed anywhere in the park.",
        },
        {
          question: "When do I need an Event Permit in Dacono?",
          answer: "When 25 or more people gather and the event needs exclusive use of a right-of-way, affects traffic, needs traffic control, creates a safety hazard or differs from the property's typical use. The City's questionnaire helps you decide, and a yes means a pre-application meeting with the Clerk.",
        },
        {
          question: "Can we set up tents in the street at a Dacono block party?",
          answer: "Only if they don't obstruct access. The rules bar vehicles, inflatables, tents, canopies, banners, stages and fixed barriers from blocking the street, an emergency lane must stay open, and nothing can be affixed to the pavement.",
        },
        {
          question: "Does the City provide block party barricades?",
          answer: "Yes. Public Works provides barricades, and the permit holder is responsible for setting them up, taking them down and regulating traffic during the party.",
        },
      ],
    },
  },
  {
    city: "Timnath",
    state: "Colorado",
    stateCode: "CO",
    slug: "timnath-co",
    county: "Larimer County",
    nearbyCities: ["fort-collins-co", "windsor-co", "severance-co", "wellington-co"],
    metaDescription: "Plan event rentals in Timnath, CO: pavilion rentals for up to 50 people with no bounce houses, Special Use Permits for 100+ or primary park use, amplified music permits ending at 10 p.m., and Poudre Fire Authority tent rules.",
    heroSupportingCopy: "Compare event rental options for Timnath, from tents, tables and chairs to restrooms, sound and staging for pavilion gatherings, company picnics, festivals and races.",
    heroTagline: "In Timnath, a private pavilion rental tops out at 50 people with no bounce houses, and anything bigger or busier becomes a Special Use Permit with a site plan that shows every cord cover, hand wash station and fence anchor.",
    categoriesIntro: "Explore the rental categories Timnath hosts use most for pavilion gatherings, company picnics, festivals and races.",
    localIntro: [
      "Timnath is a fast-growing Larimer County town southeast of Fort Collins, with the Timnath Reservoir, a stretch of the Poudre River Trail and a growing park system. The Town rents two park pavilions, at Timnath Community Park and WildWing Park, both with onsite restrooms, plus a Town Center community room with a galley kitchen for up to 50 people. Everything is booked through a RecDesk account. Pavilion requests have to be in at least one week ahead with a signed Pavilion Rental Permit Agreement and Waiver. Timnath residents pay nothing, and non-residents pay a daily fee.",
      "Private pavilion use is limited to 50 people, and the rules are firm on a few points that change the rental order. Inflatables or bouncy houses of any kind aren't allowed for private parties at any Town park. Setup and takedown get 30 minutes on each side of the reserved time. Only the pavilion is reserved, not the park, and the park can't be blocked from public use. Businesses can rent the pavilion for a company picnic, but business use requires Timnath sales tax and business licensing plus a special event permit. Park rules ban glass containers and fireworks, allow alcohol only with a Town-approved liquor license, and prohibit amplified sound systems without a special event permit.",
      "A Special Use Permit applies to a gathering of 100 or more people, primary use of a Town facility or park, a temporary closure or change to a right-of-way, a need for traffic control, or a potential public safety hazard. The application goes to the Town's Public Works and Parks and Recreation offices or the events email, with a nonrefundable per-day fee, a certificate of general liability insurance of at least $1,000,000 per occurrence naming the Town as additionally insured, and an emergency services plan with access routes. The approved permit has to stay on site during the event. Liquor permits, insurance and police or medical staffing can take a while to review, so start early.",
      "The site plan is detailed, and most of it comes from rental companies. It shows the event boundary and every entrance and exit; stages, platforms, seating, tents, restrooms, trash receptacles, dumpsters, food trucks and cooking areas; the electricity source, generators, and every cord and cord cover; restroom and portable toilet locations with gender designation, ADA accessibility and any hand wash stations; fencing and barricades with their anchoring methods and a 20-foot emergency access lane; first aid and security positions; supplemental water stations; vendor setups; parking for at least a third of attendees; and accessible routes to parking and restrooms. Vendors must register with the Town, and food vendors need a Larimer County food license.",
      "Sound and alcohol follow their own rules. Every event using amplified sound applies for an amplified music permit, and the sound has to stop by 10 p.m. Serving or selling alcohol needs a Special Use Liquor Permit, and Timnath police or a preapproved security firm must be on site. A street closure needs a ROW permit with a traffic control plan based on CDOT and MUTCD standards, professional traffic control for street and intersection closures, and written notice to every affected property owner at least 10 days ahead, submitted to the Town Manager 21 days before the event. Tents fall under the Poudre Fire Authority, whose amended fire code the Town adopted; the [Fort Collins page](/locations/fort-collins-co) lists the PFA tent permit thresholds.",
    ],
    useCases: {
      heading: "Frequently Booked Rentals in Timnath",
      intro: "Common Timnath setups, from pavilion birthdays to permitted park events.",
      items: [
        {
          title: "Pavilion Gatherings up to 50",
          description: "Extra [tables and chairs](/categories/table-chair-rentals) can stretch a pavilion party, but private use stays at 50 people, with 30 minutes on each side for setup and takedown.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Company Picnics",
          description: "Businesses can rent a Town pavilion, but business use needs Timnath sales tax and business licensing and a special event permit. Order [party rentals](/categories/party-rentals) once the Town approves.",
          categorySlug: "party-rentals",
        },
        {
          title: "Restrooms and Hand Washing",
          description: "The site plan marks each portable toilet with its gender designation and ADA accessibility, plus hand wash stations. Size the [restroom rental](/categories/restroom-trailer-rentals) order with the Town's restroom calculator.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Tents for Permitted Events",
          description: "Tents go on the site plan with their exact locations, and the Poudre Fire Authority handles tent permits. Get sizes and specs from your [tent rental](/categories/tent-rentals) company early.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Sound That Ends at 10 p.m.",
          description: "Any amplified sound needs an amplified music permit and has to stop by 10 p.m. Book [AV and lighting](/categories/av-lighting-rentals) with that cutoff in the schedule.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Stages and Power",
          description: "Show the power source, generator location and every cord and cover on the site plan. Your [stage rental](/categories/stage-rentals) company can supply the footprint and power needs.",
          categorySlug: "stage-rentals",
        },
      ],
    },
    considerations: {
      heading: "Timnath Permit Details to Line Up",
      intro: "Timnath requirements to settle before you book rentals.",
      items: [
        "A RecDesk account and a signed pavilion permit agreement, at least one week ahead",
        "Private pavilion use of 50 people or fewer, with no bounce houses at any Town park",
        "A Special Use Permit for 100 or more people, primary park use, street closures or traffic control",
        "Liability insurance of at least $1,000,000 per occurrence naming the Town",
        "A site plan with tents, cords and covers, restrooms, hand wash stations, fence anchoring and a 20-foot emergency lane",
        "An amplified music permit, with sound off by 10 p.m.",
        "A Special Use Liquor Permit and Timnath police or approved security when alcohol is served",
        "A ROW permit, traffic control plan and 10-day owner notice for street closures",
        "Poudre Fire Authority review for tents",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Timnath's Town Facility Rentals page, Parks, Trails, and Open Spaces rules, 2026 Special Use Application Packet and Ordinance No. 11, Series 2025 (2024 International Fire Code with Poudre Fire Authority amendments). The packet gives the Special Use Application deadline as 60 days before the event in one place and 30 days in another, the rentals page gives the earliest pavilion booking as both 90 and 180 days out and the non-resident fee timing as both at booking and within 10 days, and the parks page gives two different parkland acreages, so confirm details with the Town. Confirm current requirements with the Town, Poudre Fire Authority and your rental provider.",
      closing: "Planning the layout? The [event site plan guide](/resources/colorado-event-site-plan-guide) lists measurements to collect, and the [fencing and barricade guide](/resources/colorado-event-fencing-barricade-guide) covers anchoring and emergency lanes.",
    },
    checklist: {
      heading: "Timnath Event Rental Checklist",
      intro: "Collect these before you contact Timnath rental companies:",
      items: [
        "Pavilion, park or Town Center room",
        "Headcount against the 50-person and 100-person lines",
        "Business license and sales tax setup for company events",
        "Insurance certificate naming the Town",
        "Site plan with tents, cords and cord covers",
        "Restroom count, ADA units and hand wash stations",
        "Fence and barricade anchoring methods",
        "Amplified music permit and 10 p.m. cutoff",
        "Security plan if alcohol is served",
        "Tent details for Poudre Fire Authority",
      ],
    },
    faqs: {
      heading: "Timnath Event Rental FAQ",
      items: [
        {
          question: "Can I have a bounce house at a Timnath park pavilion?",
          answer: "Not for a private party. The Town's rental rules say inflatables or bouncy houses of any kind aren't allowed for private parties at any Town of Timnath park.",
        },
        {
          question: "How many people can attend a private pavilion rental in Timnath?",
          answer: "No more than 50. Only the pavilion is reserved, the park stays open to the public, and setup and takedown each get 30 minutes outside the reserved time.",
        },
        {
          question: "When do I need a Special Use Permit in Timnath?",
          answer: "For a gathering of 100 or more, primary use of a Town facility or park, a right-of-way closure, traffic control needs or a potential public safety hazard. Business use of a pavilion also needs a special event permit.",
        },
        {
          question: "Can we play music at a Timnath park event?",
          answer: "Amplified sound systems are prohibited in Town parks without a permit. Permitted events apply for an amplified music permit, and amplified sound has to stop by 10 p.m.",
        },
        {
          question: "Who handles tent permits in Timnath?",
          answer: "The Poudre Fire Authority. The Town adopted the 2024 International Fire Code with PFA amendments, so ask PFA about tent and canopy permits before the tent goes up.",
        },
      ],
    },
  },
  {
    city: "Wellington",
    state: "Colorado",
    stateCode: "CO",
    slug: "wellington-co",
    county: "Larimer County",
    nearbyCities: ["fort-collins-co", "timnath-co", "severance-co", "windsor-co"],
    metaDescription: "Plan event rentals in Wellington, CO: Town Special Event Permits 90 days out, fire district permits for gatherings of 50 or more, tent spacing and 700 sq ft side-by-side limits, and Town fencing and temporary power rentals.",
    heroSupportingCopy: "Compare event rental options for Wellington, from tents, tables and chairs to fencing, power, restrooms and staging for receptions, reunions, festivals and block parties.",
    heroTagline: "Wellington layers two permits: the Town's Special Event Permit for anything in a park or on a street, and a Wellington Fire Protection District permit once 50 or more people are expected, with its own rules for tent spacing, aisles, propane and generators.",
    categoriesIntro: "Explore the rental categories Wellington hosts use most for receptions, reunions, festivals and block parties.",
    localIntro: [
      "Wellington is a Larimer County town on I-25 north of Fort Collins, and its downtown Centennial Park on Harrison Avenue hosts the Town's summer Main Street Market, so check the Town calendar before planning a Friday there. Residents can rent some Town parks and facilities for private events, and pavilions are reserved online through the Town's facility system, with the Recreation Department handling questions. Pavilion and facility rentals for private use run through Recreation, not Special Events. When Larimer County fire restrictions are in effect, open flames aren't allowed in Town parks and the permanent shelter grills close, which matters for any catering plan built around grilling.",
      "A Town Special Event Permit applies to an event at a Town park or facility, or one that closes a Town road or street. The Town's quick test asks about selling or serving alcohol, amplified sound beyond announcements or a simple boom box, vendors selling goods or services, temporary structures such as tents, bleachers or stages, changes to street or alley traffic, and impacts on public use of a park; a yes to any of them most likely means a permit. The complete application and fees are due at least 90 days before the event, and new events need extra time for the Special Event Review Committee. The Town can also rent you fencing, up to 1,300 feet, and an electric distribution panel for temporary power, which can cut down what you order from a rental company.",
      "The Wellington Fire Protection District adds its own permit for any event that departs from the normal use of a site, including receptions, reunions, celebrations, block parties and festivals, and it applies whenever 50 or more people are expected. The district wants the application at least 60 days before the event, along with the Town or Larimer County special event application, a designated representative, a site plan, scheduled road closures and a written Public Safety Plan with a weather monitoring contact. Road closures need fire district approval before you ask the Town to close the road. An inspector can arrive any time before or during the event, and the permit and safety plan have to be posted on site.",
      "The district's guidelines read like a rental spec sheet. Tents of more than 200 square feet need an additional permit, tents need at least 12 feet of clearance from each other and from other structures, and multiple tents or canopies set side by side can't total more than 700 square feet. Tents and canopies must be anchored or weighted, with at least 20 pounds per corner post suggested. Seating plans go to the district for approval with aisles at least 36 inches wide. Generators sit 20 feet from tents and away from the public, propane tanks stay at least 50 feet from any tent, and cooking tents are kept 20 feet from other tents. Draperies and decorations need flame-retardant documentation, and events of 500 or more need trained crowd managers.",
    ],
    useCases: {
      heading: "Frequently Booked Rentals in Wellington",
      intro: "Common Wellington setups, from park receptions to downtown festivals.",
      items: [
        {
          title: "Tents With Room Between Them",
          description: "Keep 12 feet between tents, and stay at or under 700 square feet for any side-by-side run. A [tent rental](/categories/tent-rentals) over 200 square feet needs its own fire district permit.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Reception Seating Plans",
          description: "The fire district approves seating arrangements and wants aisles at least 36 inches clear. Ask your [table and chair](/categories/table-chair-rentals) provider for a layout with measured aisles.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Draping and Decor",
          description: "Fabrics, draperies and decorations need flame-retardant certificates with the application. The district notes that most reputable [wedding rental](/categories/wedding-rentals) companies have them; custom pieces need paperwork from whoever treated them.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Generators and Temporary Power",
          description: "The Town rents an electric distribution panel by the day. If you add a generator, keep it 20 feet from tents and away from guests, and plan cord runs with your [AV and lighting](/categories/av-lighting-rentals) company.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Festival Stages",
          description: "Stages and bleachers are temporary structures that point to a Town Special Event Permit. Hold [stage rental](/categories/stage-rentals) orders until the 90-day application is in.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Block Parties of 50 or More",
          description: "The fire district lists block parties among events that need its permit at 50 people. Plan [party rentals](/categories/party-rentals) so fire lanes and hydrants stay clear.",
          categorySlug: "party-rentals",
        },
      ],
    },
    considerations: {
      heading: "Wellington Permit Details to Line Up",
      intro: "Wellington requirements to settle before you book rentals.",
      items: [
        "A Town Special Event Permit for events in parks or facilities or on Town streets, due 90 days ahead",
        "Extra review time for new events through the Special Event Review Committee",
        "A Wellington Fire Protection District permit for 50 or more people, 60 days ahead",
        "A written Public Safety Plan and site plan",
        "An additional permit for tents over 200 square feet, with 12 feet of clearance",
        "No more than 700 square feet of tents or canopies side by side",
        "Seating plans with 36-inch aisles, approved by the district",
        "Generators 20 feet from tents and propane 50 feet away",
        "Town fencing and temporary power panel rentals",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Wellington's Special Events and Park and Facility Rentals pages and its 2026 fee schedule, plus the Wellington Fire Protection District's Special Events page and Special Event Guidelines (revised February 2022). Confirm current requirements with the Town, the Wellington Fire Protection District and your rental provider.",
      closing: "Setting up tents? The [outdoor event tent planning guide](/resources/colorado-outdoor-event-tent-planning) covers sizing and weather, and the [fencing and barricade guide](/resources/colorado-event-fencing-barricade-guide) explains fire lanes and road closures.",
    },
    checklist: {
      heading: "Wellington Event Rental Checklist",
      intro: "Collect these before you contact Wellington rental companies:",
      items: [
        "Park, facility or street, and expected attendance",
        "Town Special Event Permit timing",
        "Fire district permit and Public Safety Plan",
        "Tent sizes and spacing on the site plan",
        "Anchoring or weights for every tent and canopy",
        "Seating plan with aisle widths",
        "Flame-retardant certificates for draping",
        "Generator and propane locations",
        "Town fencing or power panel rental",
        "Road closure approval from the fire district first",
      ],
    },
    faqs: {
      heading: "Wellington Event Rental FAQ",
      items: [
        {
          question: "How far ahead do I apply for a Wellington Special Event Permit?",
          answer: "The complete application and fees are due at least 90 days before the event, and new events need more time to go through the Special Event Review Committee.",
        },
        {
          question: "Does my reception need a fire district permit in Wellington?",
          answer: "If 50 or more people are expected, yes. The Wellington Fire Protection District requires its special event permit for receptions, reunions, celebrations, block parties and similar events of that size, filed at least 60 days ahead.",
        },
        {
          question: "How far apart do tents need to be in Wellington?",
          answer: "The fire district's guidelines call for at least 12 feet between tents or from other structures, and side-by-side tents or canopies can't total more than 700 square feet.",
        },
        {
          question: "Can I rent fencing from the Town of Wellington?",
          answer: "Yes. For special events the Town rents fencing, up to 1,300 feet, and an electric distribution panel for temporary power by the day. Anything beyond that comes from your own rental company.",
        },
        {
          question: "Where can propane and generators go at a Wellington event?",
          answer: "Propane tanks can't be used or stored under or inside tents and must stay at least 50 feet from any tent. Generators need 20 feet of separation from tents and combustibles and must be kept away from the public.",
        },
      ],
    },
  },
  {
    city: "Evans",
    state: "Colorado",
    stateCode: "CO",
    slug: "evans-co",
    county: "Weld County",
    nearbyCities: ["greeley-co", "johnstown-co", "windsor-co", "platteville-co", "kersey-co"],
    metaDescription: "Plan event rentals in Evans, CO: park pavilions sized from about 30 to 120 guests, seasonal restrooms, a free Neighborhood Party Trailer for block parties, no glass in parks, and Evans Fire District permits for tents.",
    heroSupportingCopy: "Compare event rental options for Evans, from tables and chairs to tents, portable restrooms and party supplies for pavilion reunions, birthdays, block parties and community events.",
    heroTagline: "Evans publishes a rough guest count for each rentable pavilion, from about 30 at Village Park to about 120 at City Park, which makes it easier to size the tables, chairs and restrooms you bring.",
    categoriesIntro: "Explore the rental categories Evans hosts use most for pavilion reunions, birthdays, block parties and community events.",
    localIntro: [
      "Evans is a Weld County city on Greeley's southern edge, and its parks run from long-established neighborhoods to newer subdivisions. Several park pavilions can be reserved online, and the City lists an approximate capacity for each: City Park, the oldest park, holds about 100 to 120 people under its large pavilion, with mature shade trees, horseshoe pits, a basketball court and restrooms. Village Park takes about 30 to 40, Prairie View Park about 40 to 50 next to the City's skate park, and Renaissance Park about 48 to 50. Ridge Park has one large pavilion and four small ones. Riverside Park, with its fishing lake, ball fields and pavilion, sits along the South Platte River.",
      "The amenities differ more than the photos suggest. Renaissance and Ridge parks have no electricity and no restrooms, and restrooms elsewhere are open only seasonally, typically May through the end of September, so a spring or fall reservation may need portable units even at a park that has a restroom building. Reservations have to be confirmed and paid in full when you book, and a refund is available only when you cancel at least 14 days ahead. Only the pavilion area is reserved; restrooms and the rest of the park stay open to the public. Bring the facility permit and all paperwork, because it has to be at the pavilion during your rental.",
      "Park rules are short but they affect the order. Parks are open from 5 a.m. to 10 p.m., so setup and teardown have to fit inside those hours. Glass containers of any kind aren't allowed in any park, which rules out glassware rentals for a park party. Alcohol is restricted at Riverside Park's athletic fields, and unruly or intoxicated guests can draw a law enforcement response and removal from the park. Newer and smaller parks add options for little gatherings, such as DaVinci Park's covered picnic shelter next to its pump track and Driftwood Park's shade structure, which is first-come, first-served.",
      "For neighborhood events, the City lends a Neighborhood Party Trailer for free from April through October. It's stocked with block party essentials, city staff deliver and secure it, and any Evans resident 18 or older can apply, but the application has to show a community event such as a block party or neighborhood watch meeting, not a private birthday or graduation party. A property or household can reserve it twice per calendar year. That leaves the organizer to arrange food and drinks, and any extra tables, canopies or restrooms beyond what the trailer carries.",
      "When a nonprofit or civic group wants to serve alcohol at an event, the City points to the state Special Events Permit, which only qualifying organizations can hold. The application goes to the local licensing authority at least 30 days before the event, public notice has to be posted at the site for at least 10 days before approval, and an outdoor event has to show how the area is controlled with fencing, ropes or barriers. Tents are handled by the Evans Fire Protection District, which enforces the City's fire code and lists temporary membrane structures, outdoor assemblies of 1,000 or more people and pyrotechnics among operations that need a separate operational permit, so contact the Fire Marshal's office before a tent goes up.",
    ],
    useCases: {
      heading: "Frequently Booked Rentals in Evans",
      intro: "Common Evans setups, from City Park reunions to neighborhood block parties.",
      items: [
        {
          title: "Reunions at City Park",
          description: "City Park's large pavilion fits about 100 to 120 people. Add [tables and chairs](/categories/table-chair-rentals) on the lawn if your list runs long, and keep setup inside park hours.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Restrooms Outside the Season",
          description: "Park restrooms typically open May through September, and Renaissance and Ridge parks have none. Book [portable restrooms](/categories/restroom-trailer-rentals) for off-season dates or those parks.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Block Parties With the City Trailer",
          description: "The free Neighborhood Party Trailer covers block party basics for community events. [Party rentals](/categories/party-rentals) can fill gaps the trailer doesn't cover.",
          categorySlug: "party-rentals",
        },
        {
          title: "Tents for Larger Gatherings",
          description: "Temporary membrane structures need an operational permit from the Evans Fire Protection District. Ask the [tent rental](/categories/tent-rentals) company for the tent's size and specs before you call the Fire Marshal.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Power at Smaller Pavilions",
          description: "Village Park, Prairie View and Renaissance pavilions suit groups of about 30 to 50, but Renaissance and Ridge have no electricity. Plan [AV and lighting](/categories/av-lighting-rentals) around that, and ask the City before bringing a generator.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Glass-Free Table Settings",
          description: "No glass containers are allowed in any Evans park. Ask [wedding rental](/categories/wedding-rentals) providers for non-glass drinkware and centerpieces for park receptions.",
          categorySlug: "wedding-rentals",
        },
      ],
    },
    considerations: {
      heading: "Evans Rules to Check First",
      intro: "Evans requirements to settle before you book rentals.",
      items: [
        "Pavilion capacity, from about 30 at Village Park to about 120 at City Park",
        "Payment in full at booking, with refunds only 14 or more days out",
        "Park hours of 5 a.m. to 10 p.m., including setup and teardown",
        "Seasonal restrooms, typically May through September",
        "No electricity or restrooms at Renaissance and Ridge parks",
        "No glass containers in any park",
        "Neighborhood Party Trailer for community events, twice a year per household",
        "A state Special Events Permit, filed 30 days ahead, for alcohol at a nonprofit event",
        "An Evans Fire Protection District operational permit for tents",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Evans Park Pavilion Rentals, Parks and Neighborhood Party Trailer Reservation pages, the 2026 fee schedule and the state Special Events Permit application (DR 8439) the City posts, plus the Evans Fire Protection District's Fire Code Permit Process page. The City's pages describe alcohol at Riverside Park's ball fields differently (one allows it with a special permit, the other prohibits it), so ask the City before planning drinks there. Confirm current requirements with the City, the fire district and your rental provider.",
      closing: "Serving drinks? The [special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide) explains the state process, and the [trash and recycling guide](/resources/colorado-event-trash-recycling-guide) covers cleanup for park events.",
    },
    checklist: {
      heading: "Evans Event Rental Checklist",
      intro: "Collect these before you contact Evans rental companies:",
      items: [
        "Pavilion and its approximate capacity",
        "Electricity and restroom availability on your date",
        "Setup and teardown inside park hours",
        "Glass-free drinkware and decor",
        "Portable restroom count for off-season dates",
        "Neighborhood Party Trailer reservation",
        "Nonprofit status for a liquor permit",
        "Fencing or rope for a licensed outdoor area",
        "Tent size for the fire district",
        "Facility permit on hand at the pavilion",
      ],
    },
    faqs: {
      heading: "Evans Event Rental FAQ",
      items: [
        {
          question: "Which Evans park pavilion fits the most people?",
          answer: "City Park's large pavilion, at about 100 to 120 people. Village Park fits about 30 to 40, Prairie View about 40 to 50 and Renaissance about 48 to 50, according to the City's rental page.",
        },
        {
          question: "Are park restrooms open for my Evans pavilion rental?",
          answer: "Only seasonally, typically May through the end of September, and Renaissance and Ridge parks have no restrooms or electricity at all. The restrooms also stay open to the public during your rental.",
        },
        {
          question: "Can I borrow the Neighborhood Party Trailer for a birthday party?",
          answer: "No. The trailer is for community events such as block parties and neighborhood watch meetings, not private birthday or graduation parties. Residents 18 or older can apply, up to twice a year per household.",
        },
        {
          question: "Can I serve alcohol at an Evans event?",
          answer: "Glass containers aren't allowed in any park, and the City's alcohol rules vary by park, so ask before planning drinks. For an organized event, the City posts the state Special Events Permit application, which only qualifying organizations such as nonprofits can hold, filed with the local licensing authority at least 30 days ahead.",
        },
        {
          question: "Does a tent need a permit in Evans?",
          answer: "The Evans Fire Protection District lists temporary membrane structures among operations that need a separate operational permit. Contact the Fire Marshal's office with the tent details before setup.",
        },
      ],
    },
  },
  {
    city: "Mead",
    state: "Colorado",
    stateCode: "CO",
    slug: "mead-co",
    county: "Weld County",
    nearbyCities: ["longmont-co", "firestone-co", "frederick-co", "berthoud-co", "johnstown-co"],
    metaDescription: "Plan event rentals in Mead, CO: small park shelters booked in four-hour blocks, power and water only at Town Park, a Community Event Application for 100+ guests or tents over 10x10, and 10-inch stake limits.",
    heroSupportingCopy: "Compare event rental options for Mead, from tents and tables to portable restrooms, sound and inflatables for park weddings, graduation parties, reunions and community events.",
    heroTagline: "Mead's park shelters are small, most have no power or water, and a tent bigger than 10 by 10 can turn a simple reservation into a Community Event Application, so the rental list and the permit question go together here.",
    categoriesIntro: "Explore the rental categories Mead hosts use most for park weddings, graduation parties, reunions and community events.",
    localIntro: [
      "Mead is a Weld County town along I-25 between Longmont and Johnstown. The Town rents a long list of park spots through its Recreation Department, but most are built for small groups. Town Park's gazebo seats 12, and the park is split into separately reserved areas. Founders Park's shelter seats 12 to 16, the North Creek gazebo seats 12 and the Margil Farms gazebo 10, the Mead Ponds shelter seats 4 to 8, and each of the three Ames Park shelters seats 4. Lorin Mead Park at Highland Lake has a shelter as well.",
      "Those seat counts mean the rental order often supplies most of the seating. A graduation party for 60 at Founders Park still needs tables and chairs on the lawn, and the site needs planning for power. Electricity and water are available only at Town Park, for an added fee, so a sound system, lights or a slow cooker anywhere else needs another plan. Park restrooms open between April 15 and November 1, and the Margil Farms and North Creek gazebos have none at all. Town Park's outdoor restrooms are at the Town Hall building.",
      "Reservations are booked online in four-hour blocks, at least 10 days ahead, with payment at booking and only one reservation per location per day. Setup and cleanup count inside the block. Holiday dates cost 50 percent more. The Town lends a limited supply of tables and chairs, but only for Town Park events and The Peak, the multipurpose room at the community center, which seats 40 at tables and holds 118 standing.",
      "The bigger decision is if the gathering needs a Community Event Application instead of a plain reservation. Mead asks seven questions: 100 or more people, alcohol consumed or sold, vendors selling goods or services, amplified sound beyond a small personal speaker, a street or alley closure or traffic change, an impact on public use of a park, or temporary structures such as tents larger than 10 by 10, bleachers, inflatables or stages. A yes to any of them sends you to the Recreation team. The application is due 60 days before the event with proof of insurance, at least $1 million per occurrence with the Town named as additional insured, and the deposit.",
      "The application also covers what you rent. An event of 100 or more needs a trash management plan, because the Town doesn't offer dumpster service, and organizers describe their portable restroom plan by provider, count, location and delivery timing, sometimes with handwashing and an ADA unit. Weddings are welcome in Town parks, and tents, tables, chairs, arches and altars are allowed as long as the grass isn't damaged, but stakes can't be longer than 10 inches because of irrigation lines and vehicles stay off the grass. Alcohol on Town property needs a special permit through the Town Clerk, filed at least 30 days ahead. Fire code questions go to Mountain View Fire Rescue, which serves Mead and reviews special events through its plan review application; allow at least 10 business days.",
    ],
    useCases: {
      heading: "Popular Rental Setups for Mead Events",
      intro: "Rental needs that come up most often at Mead parks and community events.",
      items: [
        {
          title: "Seating Beyond the Shelter",
          description: "Most Mead shelters seat 4 to 16. Add [tables and chairs](/categories/table-chair-rentals) on the lawn for a bigger guest list, since Town tables only go to Town Park and The Peak.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Tents Larger Than 10 by 10",
          description: "A tent over 10 by 10 is one of the Community Event triggers. Ask the [tent rental](/categories/tent-rentals) company for stakes of 10 inches or less, or weights, because of irrigation lines.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Small Park Weddings",
          description: "Arches, altars, tables and chairs are allowed in Town parks if the grass isn't damaged. [Wedding rentals](/categories/wedding-rentals) have to be carried in, because vehicles can't drive on the turf.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Restrooms for Spring, Fall and Bigger Crowds",
          description: "Park restrooms close from November into mid-April, and events of 100 or more file a sanitation plan. [Portable restrooms](/categories/restroom-trailer-rentals) cover both cases.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Bounce Houses",
          description: "The Town's reservation form asks about inflatables and the status of any permit for them. Ask [inflatable rental](/categories/inflatable-rentals) providers how they anchor without long stakes.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Sound and Lighting",
          description: "Amplified sound beyond a small speaker needs a Community Event Application, and only Town Park has power. Plan [AV and lighting](/categories/av-lighting-rentals) around both.",
          categorySlug: "av-lighting-rentals",
        },
      ],
    },
    considerations: {
      heading: "Mead Requirements to Settle Early",
      intro: "Rules from the Town of Mead and Mountain View Fire Rescue that change the rental order.",
      items: [
        "Shelter and gazebo seating, from 4 at each Ames Park shelter to 16 at Founders Park",
        "Electricity and water only at Town Park, for an added fee",
        "Reservations at least 10 days ahead, in four-hour blocks with setup and cleanup included",
        "Park restrooms open April 15 to November 1, with none at Margil Farms or North Creek",
        "A Community Event Application 60 days out for 100+ people, alcohol, vendors, amplified sound, street changes or tents over 10 by 10",
        "$1 million liability insurance naming the Town for a community event",
        "A trash management plan and a portable restroom plan for larger events",
        "Stakes no longer than 10 inches and no vehicles on the grass",
        "Mountain View Fire Rescue plan review for special events, which takes at least 10 business days",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Mead's Facilities & Reservations page, its Facility, Park and Shelter Reservation Fees and rules, the Community Events Information and Guidelines packet, the Town's Mountain View Fire Rescue page and Mountain View Fire Rescue's Application for Plan Review. The Town's shelter rules and its community event packet give different refund cutoffs (five business days versus 10 days), so ask about cancellation when you book. Confirm current requirements with the Town and the fire district before you book.",
      closing: "Not sure your party counts as a community event? The [special event permit guide](/resources/colorado-special-event-permit-guide) compares triggers across Colorado towns, and the [event insurance guide](/resources/colorado-event-insurance-guide) explains additional-insured certificates.",
    },
    checklist: {
      heading: "Mead Event Rental Checklist",
      intro: "Have these ready before you contact Mead rental companies:",
      items: [
        "Park and shelter, with its seat count",
        "Reserved four-hour block, including setup and cleanup",
        "Power or water needs outside Town Park",
        "Answers to the Town's seven Community Event questions",
        "Tent size and stake length",
        "Restroom count for dates outside April 15 to November 1",
        "Trash plan for 100 or more guests",
        "Certificate of insurance naming the Town",
        "Liquor permit, filed 30 days ahead",
        "Fire district plan review timing",
      ],
    },
    faqs: {
      heading: "Mead Event Rental FAQ",
      items: [
        {
          question: "How many people fit at a Mead park shelter?",
          answer: "Not many. The Town lists Town Park's gazebo at 12, Founders Park at 12 to 16, North Creek at 12, Margil Farms at 10, Mead Ponds at 4 to 8 and each Ames Park shelter at 4. Larger parties usually add rented tables and chairs.",
        },
        {
          question: "Does a tent need a permit in Mead?",
          answer: "A tent larger than 10 by 10 is one of the things that can require a Community Event Application, filed 60 days ahead. Mountain View Fire Rescue, the town's fire district, reviews special events through its plan review application, which takes at least 10 business days, so ask it about your tent's size.",
        },
        {
          question: "Can I stake a tent in a Mead park?",
          answer: "Stakes can't be longer than 10 inches because of irrigation lines, according to the Town's wedding guidelines, and no damage to the grass is allowed. Ask the rental company whether it can use shorter stakes or weights.",
        },
        {
          question: "Which Mead parks have electricity?",
          answer: "Only Town Park, for an added fee. Other shelters, including Founders Park, Ames Park and Mead Ponds, have no electrical or water service, so plan battery or generator power with your provider and the Town.",
        },
        {
          question: "Can I have alcohol at a Mead park party?",
          answer: "Not without a permit. Alcohol on Town property is allowed only by special permit through the Town Clerk, filed at least 30 days before the event, and the shelter rules require the alcohol request 14 business days before a reservation.",
        },
      ],
    },
  },
  {
    city: "Platteville",
    state: "Colorado",
    stateCode: "CO",
    slug: "platteville-co",
    county: "Weld County",
    nearbyCities: ["evans-co", "greeley-co", "kersey-co", "firestone-co", "fort-lupton-co"],
    metaDescription: "Plan event rentals in Platteville, CO: three park shelters from 12x12 to 30x60, half-day blocks, a Public Facility Alcohol Permit, a community room with limited tables, and fire district tent permits.",
    heroSupportingCopy: "Compare event rental options for Platteville, from tables and chairs to tents, portable restrooms and lighting for shelter parties, reunions, community center receptions and town events.",
    heroTagline: "Platteville's three rentable park shelters range from a 30-by-60-foot structure with eight picnic tables to a 12-by-12 shelter with one, so the shelter you book largely decides what you rent.",
    categoriesIntro: "Explore the rental categories Platteville hosts use most for shelter parties, reunions, receptions and town events.",
    localIntro: [
      "Platteville is a small Weld County town on US 85, and the Town owns and maintains five parks. Three of them have shelters you can reserve, and they differ a lot in size. Lincoln Park's shelter measures 30 by 60 feet, with eight picnic tables, four grills and electricity. Riverview Park's is 20 by 30 feet with four picnic tables and one grill, and it has electricity, but not close to the shelter. Rogers Farm Park has a 12-by-12 shelter with one picnic table and one grill. A family reunion that fits easily at Lincoln Park will need rented tables, chairs and probably a canopy at Rogers Farm.",
      "Shelters are rented from 6 a.m. to 2 p.m. or from 2 p.m. to 10 p.m., or for the whole day, and full payment is due when you reserve. Groups of more than 25 pay a refundable damage deposit, and the Town notes that larger events may need additional portable restrooms. The playground isn't part of the rental and stays open to everyone. You handle setup and teardown of any equipment you bring, and trash has to be bagged and left in or by the cans or taken home. Calling Public Works out during the event adds an hourly charge, so plan cords, lights and extra tables before the day.",
      "Alcohol is prohibited in any public park unless you've obtained a Public Facility Alcohol Permit from the Town, and the person booking has to be 21 when the rental is filed with that permit, rather than 18. An unpermitted drink can end the event and cost you the deposit. Refunds follow a short schedule: full refund five working days out, half the fee at 48 hours, and nothing after that.",
      "For an indoor option, the Community Center at 508 Reynolds Avenue has a community room the Town describes as seating about 150 for a dining setup, plus a full kitchen. The rental application lists capacity as 250 people, noting that this isn't 250 chairs, and the Town says its supply of tables and chairs is limited, so check with Town Hall before you count on them. Rentals run between 8 a.m. and 10 p.m., setup and cleanup must fit inside your booked time, and staff walk the room with you before and after. Alcohol there is considered case by case, and those requests need to be in at least 20 days ahead. The same complex has two regulation ball fields, one lit for night games, which the Town says are fully booked during the season.",
      "Tents and canopies are permitted through the Platteville-Gilcrest Fire Protection District, whose fee schedule lists a permit for tents, canopies and temporary air-supported structures and adds standby event coverage when the district requires it. Its plan review applications are presented in person at the station on Main Street. Town events such as Harvest Daze, with its vendor booths, food vendors and parade, use their own registration forms, and the Town Clerk's office handles event permits and the Special Event Liquor Permits that nonprofits can apply for.",
    ],
    useCases: {
      heading: "Common Rentals for Platteville Events",
      intro: "Setups that match Platteville's shelters, community room and town events.",
      items: [
        {
          title: "Extra Tables at the Smaller Shelters",
          description: "Riverview has four picnic tables and Rogers Farm has one. Bring [tables and chairs](/categories/table-chair-rentals) for anything beyond a small group, and set them up inside your time block.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Shade at Rogers Farm Park",
          description: "A 12-by-12 shelter covers very little. A canopy or small tent adds shade, and the [tent rental](/categories/tent-rentals) provider should know the fire district permits tents and canopies.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Restrooms for Larger Groups",
          description: "The Town notes larger shelter events may need more portable restrooms. Ask [restroom rental](/categories/restroom-trailer-rentals) companies about delivery inside the 6 a.m. to 10 p.m. window.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Community Room Receptions",
          description: "The community room seats about 150 for dining with a full kitchen, but its tables and chairs are limited. Fill the gap with [wedding rentals](/categories/wedding-rentals) such as linens and chairs.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Power at Riverview Park",
          description: "Riverview has electricity, but not near the shelter. Ask [AV and lighting](/categories/av-lighting-rentals) providers about cord length and covers, or quiet battery options.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Reunions at Lincoln Park",
          description: "Lincoln Park's 30-by-60 shelter has eight picnic tables, four grills and electricity. [Party rentals](/categories/party-rentals) such as games and serving tables round out a big family day.",
          categorySlug: "party-rentals",
        },
      ],
    },
    considerations: {
      heading: "Platteville Details to Confirm",
      intro: "Town and fire district rules that shape a Platteville rental order.",
      items: [
        "Shelter size: Lincoln Park 30 by 60 feet, Riverview 20 by 30 feet, Rogers Farm 12 by 12 feet",
        "Electricity at Lincoln Park, and at Riverview but not close to the shelter",
        "Half-day blocks from 6 a.m. to 2 p.m. or 2 p.m. to 10 p.m.",
        "A refundable damage deposit for more than 25 participants",
        "Extra portable restrooms that larger events may need",
        "A Public Facility Alcohol Permit for any alcohol in a park, with a responsible party 21 or older",
        "Community room tables and chairs, which are limited",
        "Alcohol requests at the Community Center at least 20 days ahead",
        "A Platteville-Gilcrest Fire Protection District permit for tents and canopies",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Platteville's Facility Rentals and Community Center pages, its Park Shelter Rental Form, Community Center Rental Application, Outdoor Facility Guidelines and Licenses and Permits page, plus the Platteville-Gilcrest Fire Protection District's Permits page and plan review fee schedule. The Town's Community Center page and rental application describe the room's capacity differently (about 150 seated for dining versus 250 people), so confirm your layout with Town Hall.",
      closing: "Counting seats for a shelter or the community room? See [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need), and the [community center rental guide](/resources/colorado-community-center-rental-guide) covers what indoor town rooms include.",
    },
    checklist: {
      heading: "Platteville Event Rental Checklist",
      intro: "Gather these before you request quotes in Platteville:",
      items: [
        "Shelter and its size",
        "Morning, afternoon or full-day block",
        "Guest count, and whether it's over 25",
        "Cord length if you need power at Riverview",
        "Tables and chairs beyond the shelter's picnic tables",
        "Portable restroom count",
        "Public Facility Alcohol Permit, if serving drinks",
        "Community room layout and kitchen use",
        "Tent or canopy size for the fire district",
        "Trash bags and a cleanup plan",
      ],
    },
    faqs: {
      heading: "Platteville Event Rental FAQ",
      items: [
        {
          question: "Which Platteville park shelter is the largest?",
          answer: "Lincoln Park's, at 30 by 60 feet with eight picnic tables, four grills and electricity. Riverview Park's shelter is 20 by 30 feet with four tables, and Rogers Farm Park's is 12 by 12 feet with one.",
        },
        {
          question: "Can I drink alcohol at a Platteville park?",
          answer: "Only with a Public Facility Alcohol Permit from the Town. Without one, alcohol is prohibited in any public park, and the rental can be ended with the deposit forfeited. The responsible party must be 21 when the permit is part of the booking.",
        },
        {
          question: "Does the Platteville Community Center have tables and chairs?",
          answer: "Some, but the Town says the supply is limited, so ask Town Hall early how many to bring yourself. The room also has a full kitchen, and rentals run between 8 a.m. and 10 p.m.",
        },
        {
          question: "Do I need a permit for a tent in Platteville?",
          answer: "The Platteville-Gilcrest Fire Protection District's fee schedule lists a permit for tents, canopies and temporary air-supported structures. Contact the district before setup; its plan review applications are submitted in person.",
        },
        {
          question: "What's the cancellation policy for a Platteville shelter?",
          answer: "Rental fees are refunded in full if you cancel five working days ahead, half if you cancel at least 48 hours ahead, and not at all inside 48 hours.",
        },
      ],
    },
  },
  {
    city: "Kersey",
    state: "Colorado",
    stateCode: "CO",
    slug: "kersey-co",
    county: "Weld County",
    nearbyCities: ["greeley-co", "evans-co", "platteville-co", "eaton-co"],
    metaDescription: "Plan event rentals in Kersey, CO: Centennial and Kohler Park pavilions, no bounce houses or large equipment in parks, a police permit for loudspeakers, assembly permits for 30+ and seven-day booking rules.",
    heroSupportingCopy: "Compare event rental options for Kersey, from tables, chairs and canopies to restrooms and party supplies for pavilion birthdays, reunions, backyard parties and community gatherings.",
    heroTagline: "Kersey's parks keep things simple on purpose: pavilions with picnic tables, small lawn games, and no bounce houses or large equipment, which pushes bigger setups to private property or a larger-event permit.",
    categoriesIntro: "Explore the rental categories Kersey hosts use most for pavilion parties, reunions, backyard events and community gatherings.",
    localIntro: [
      "Kersey is a small Weld County town on US 34 east of Greeley, and its park reservations center on two parks. Centennial Park is the big one, with a large open field, a playground, horseshoe pits, an outdoor basketball court and space the Town uses for its own annual events. It has two rentable structures: a pavilion on the east side of the field with restrooms attached to the same building, and a picnic shelter on the south side next to the playground, basketball court and horseshoe pits. Kohler Park, between 3rd and 4th streets, has one pavilion in the middle of a well-shaded lawn, restrooms close by, a playground and a covered pergola with seating. Memorial Park, along Highway 34, is a walking path among memorial trees and flagpoles rather than a party space.",
      "The rules shape the rental order more than the park size does. Bounce houses, inflatables and any other large equipment or games aren't allowed on park property, and the reservation form repeats that inflatables won't be allowed during private party rentals. Small games such as cornhole and horseshoes are fine. Vehicles can't drive or park on turf or sidewalks, so rented tables, coolers and canopies get carried in from the street or the Centennial Park lot off Campbell and 1st streets. Town water outlets are off limits, though the electric outlets at the pavilions are open for use.",
      "Sound and crowd size each have their own permit. Loudspeakers or any sound-amplifying equipment in a public park need a permit from the Kersey Police Department. Groups of 30 or more using a park, or part of one, must have a Park Use Application and a Permit to Conduct Assembly in Public Parks in hand. Alcohol is a no unless an exception applies: the Town's park pages point to an Alcohol Permit for nonprofit or business groups, or a Special Use Permit for large group events, while the reservation form limits it to nonprofits with a Special Event Liquor License.",
      "Booking is first-come, first-served through the Town's online form, at least seven business days before the date, with fees paid when you reserve. Rental hours run from 9 a.m. to 10 p.m., and setup has to happen inside your reserved time, never before it. Parks close from 11 p.m. to 6 a.m. Restrooms, playgrounds and open lawn aren't part of a reservation and stay open to the public, so the pavilion is yours but the field next to it isn't. The Town marks reserved pavilions at least a day ahead.",
      "The reservation form says no damage deposit is collected at booking and that the renter is invoiced for any damage, though its general rules still mention keeping a deposit for cleaning, so ask Town Hall which applies. The Town also provides a cleaning checklist to follow before you leave. Fees are refunded only when you ask at least seven days before the reservation, and weather or emergency closures are handled case by case. For a party that needs a bounce house, a tent, amplified music or a bigger crowd than a pavilion suits, a private yard or property may be the simpler choice, as long as the setup clears any Town and fire code rules for that site.",
    ],
    useCases: {
      heading: "Rental Ideas That Fit Kersey Parks",
      intro: "Setups that work inside Kersey's park rules, and where to take the ones that don't.",
      items: [
        {
          title: "Pavilion Birthday Parties",
          description: "Pavilions come with picnic tables, and the outlets are open for use. [Party rentals](/categories/party-rentals) such as serving tables and lawn games fit, as long as nothing counts as large equipment.",
          categorySlug: "party-rentals",
        },
        {
          title: "Carry-In Seating at Kohler Park",
          description: "Kohler Park parks on the surrounding streets, and vehicles can't drive on the grass. Plan to carry [tables and chairs](/categories/table-chair-rentals) in, and keep them at the pavilion, since the lawn stays public.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Bounce Houses at Home",
          description: "Inflatables aren't allowed in Kersey parks. Book [inflatable rentals](/categories/inflatable-rentals) for a private yard instead, and ask how the provider anchors on your surface.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Music With a Police Permit",
          description: "Loudspeakers in a park need a permit from the Kersey Police Department. Get it before you book [AV and lighting](/categories/av-lighting-rentals).",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Backyard Tents",
          description: "Large equipment is barred from park property, so a big tent usually belongs at a private site. Ask the [tent rental](/categories/tent-rentals) company about size, anchoring and any permit for that property.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Restrooms for Private Property",
          description: "Park restrooms stay public during a rental, and a backyard has none. [Portable restrooms](/categories/restroom-trailer-rentals) cover a long party or a big guest list at home.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "Kersey Park Rules That Affect Rentals",
      intro: "Check these Town of Kersey rules before you book equipment.",
      items: [
        "Two rentable structures at Centennial Park and one at Kohler Park",
        "No bounce houses, inflatables or other large equipment or games on park property",
        "No vehicles on turf or sidewalks, so rentals are carried in",
        "Electric outlets open at pavilions, but no use of Town water outlets",
        "A Kersey Police Department permit for loudspeakers or amplified sound",
        "A Park Use Application and assembly permit for groups of 30 or more",
        "Reservations at least seven business days ahead, with rental hours from 9 a.m. to 10 p.m.",
        "Setup only inside the reserved time",
        "Alcohol only under a permitted exception",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Kersey's Town Park Information, Park Pavilion/Shelter Reservation Information and Reserve pages and its Park Shelter Reservation general rules. The Town's pages describe the alcohol exception three ways (an Alcohol Permit for nonprofit or business groups, a Special Use Permit for large group events, or a Special Event Liquor License for nonprofits), so ask Town Hall before planning drinks. The form also describes the damage deposit two ways (none collected at booking versus a deposit kept for cleaning). Confirm current rules with the Town before you book.",
      closing: "Moving the party to a yard? The [bounce house and party rental guide](/resources/colorado-inflatable-and-party-rental-guide) covers inflatable safety, and the [event restroom rental guide](/resources/event-restroom-rental-guide) helps with unit counts.",
    },
    checklist: {
      heading: "Kersey Event Rental Checklist",
      intro: "Settle these before you call Kersey rental companies:",
      items: [
        "Pavilion or shelter, and the reserved hours",
        "Guest count, and whether it reaches 30",
        "Park Use Application and assembly permit",
        "Police permit for any loudspeaker",
        "Carry distance from parking to the pavilion",
        "Power needs at the pavilion outlet",
        "Water brought in, since Town outlets are off limits",
        "Private site for any inflatable or large tent",
        "Alcohol exception confirmed with Town Hall",
        "Cleaning checklist printed",
      ],
    },
    faqs: {
      heading: "Kersey Event Rental FAQ",
      items: [
        {
          question: "Can I bring a bounce house to a Kersey park?",
          answer: "No. The Town doesn't allow bounce houses, inflatables or other large equipment or games on park property, and the reservation rules say inflatables won't be allowed during private rentals. Small games such as cornhole and horseshoes are fine.",
        },
        {
          question: "Do I need a permit for music at a Kersey park?",
          answer: "Yes, for loudspeakers or any sound-amplifying equipment. The permit comes from the Kersey Police Department.",
        },
        {
          question: "When does a Kersey park gathering need an assembly permit?",
          answer: "Groups of 30 or more using a public park, or part of one, need a Park Use Application and a Permit to Conduct Assembly in Public Parks in their possession.",
        },
        {
          question: "How far ahead do I book a Kersey pavilion?",
          answer: "At least seven business days before the date, through the Town's online reservation form, with fees paid at booking. Rental hours run from 9 a.m. to 10 p.m.",
        },
        {
          question: "Is there electricity at Kersey pavilions?",
          answer: "Yes. The reservation rules say electric outlets at park pavilions are open for use, but Town water outlets can't be used, so bring water for drinks and cleanup.",
        },
      ],
    },
  },
  {
    city: "Hudson",
    state: "Colorado",
    stateCode: "CO",
    slug: "hudson-co",
    county: "Weld County",
    nearbyCities: ["brighton-co", "commerce-city-co", "thornton-co", "fort-lupton-co"],
    metaDescription: "Plan event rentals in Hudson, CO: Memorial Park and Cedar Park pavilions, a 10 p.m. park curfew, a special event review that can cover private property, tent dimensions on the sketch map, and Hudson Fire permits.",
    heroSupportingCopy: "Compare event rental options for Hudson, from tents and staging to portable restrooms, tables and chairs for pavilion parties, festivals, vendor events and community gatherings.",
    heroTagline: "Hudson's special event rules aren't limited to streets and parks: an event that draws considerable public participation can need a permit on private property too, and the sketch map asks for the size of every tent and trailer.",
    categoriesIntro: "Explore the rental categories Hudson hosts use most for pavilion parties, festivals, vendor events and community gatherings.",
    localIntro: [
      "Hudson is a Weld County town along I-76 northeast of Denver, and its parks are a short list. Hudson Memorial Park, on the south side of Highway 52 between Cherry and Date streets, has a picnic pavilion, a playground, a ball field, horseshoe pits, a fishing pond and the town's Veterans Memorial. The newer Cedar Park at 4th Avenue and Cedar Street is the other pavilion site. Both are booked with the Town's Pavilion Reservation Request, which asks for group size and start and end times that include your setup and cleanup, and the Town lists a fee and a refundable deposit for it.",
      "The application also has you confirm you've read the park rules, including a curfew: entering or using park land between 10 p.m. and 6 a.m. is unlawful unless the Town authorizes it in writing. That puts a hard stop on an evening party, so plan teardown, lighting and the rental company's pickup to finish before 10, or ask about written authorization early.",
      "Larger gatherings may fall under Hudson's special event rules. The Municipal Code defines a special event as a gathering that will generate or invite considerable public participation or spectators for a limited purpose and time, such as fun runs, parades, carnivals, shows, exhibitions and fairs, and it can include water and restroom stations, vendors and food trucks. Those events aren't limited to public streets and may take place on private property. School and church dances, garage sales and events that don't directly affect or use Town services are exempt. Applications go through the Town's online Community Core portal as a Type I review, at least 21 days ahead and typically 30 days or more for a large event, with a signed Chargeback Agreement. The first referral review usually takes about 14 days, and every comment has to be answered before the permit is issued.",
      "The submittal reads like a rental list. The sketch map shows food service, emergency access and parking, plus the dimensions of every structure, including tents meant for people, trailers and food truck areas, and tents meant for occupancy need building permits. Street or sidewalk closures can call for a traffic management plan with signage and closure times. Food providers show a mobile retail food license or commissary agreement from Weld, Boulder, Adams or Larimer County, and staff need access to handwashing stations. Any sidewalk you partly block has to keep three feet clear, an event can run no more than 15 consecutive days, and fences, borders and tie-down materials have to be gone within five days of the end. The organizer also pays for extra Town services such as police traffic control or standby fire protection.",
      "Most events on Town streets or property also need liability insurance naming the Town, with an exception for resident-sponsored events in residential areas on the host's own block. The Hudson Fire Protection District, which serves Hudson and Lochbuie, is the fire code official for the area. It enforces the 2024 International Fire Code, issues operational and special use permits and inspects special events, and its inspections are requested by email at least 72 hours ahead. Draft fire code amendments the Town has posted would require an operational permit for tents over 700 square feet and a construction permit for stages of 400 square feet or more, so ask the Fire Marshal which version applies on your date.",
    ],
    useCases: {
      heading: "Rental Needs for Hudson Events",
      intro: "Common setups for Hudson parks, festivals and vendor events.",
      items: [
        {
          title: "Tents for Festivals and Vendor Rows",
          description: "Tent dimensions go on the special event sketch map, and tents for occupancy need building permits. Ask the [tent rental](/categories/tent-rentals) company for drawings early.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Stages for Community Shows",
          description: "Shows and exhibitions are named in Hudson's special event definition. Get the stage size from [stage rental](/categories/stage-rentals) providers before you draw the site plan.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Restrooms and Handwashing",
          description: "Restroom and water stations are part of many events, and food staff need handwashing. Book [restroom rentals](/categories/restroom-trailer-rentals) with handwashing units for vendor events.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Pavilion Parties at Memorial Park",
          description: "Memorial Park pairs its pavilion with a playground, horseshoe pits and a fishing pond. [Party rentals](/categories/party-rentals) fill out a family day, finished before the 10 p.m. curfew.",
          categorySlug: "party-rentals",
        },
        {
          title: "Seating for Pavilion Groups",
          description: "The reservation asks for group size and hours that include setup. Bring [tables and chairs](/categories/table-chair-rentals) sized to that count.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Lighting for Evening Teardown",
          description: "With parks closed from 10 p.m. to 6 a.m., [AV and lighting](/categories/av-lighting-rentals) for the last hour helps the crew pack up on time.",
          categorySlug: "av-lighting-rentals",
        },
      ],
    },
    considerations: {
      heading: "Hudson Requirements to Plan Around",
      intro: "Town and fire district rules that shape a Hudson rental order.",
      items: [
        "A Pavilion Reservation Request for Memorial Park or Cedar Park, with setup and cleanup in the booked hours",
        "A park curfew from 10 p.m. to 6 a.m. unless the Town authorizes it in writing",
        "A special event review for gatherings with considerable public participation, including on private property",
        "Applications at least 21 days ahead, or 30 days or more for a large event",
        "A sketch map with emergency access, parking and the dimensions of every tent, trailer and food truck area",
        "Building permits for tents meant for occupancy",
        "Three feet of clear sidewalk, and fences and tie-downs removed within five days",
        "Insurance naming the Town for most events on Town streets or property",
        "Hudson Fire Protection District permits and inspections, requested 72 hours ahead",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Hudson's Parks and Permits and Licenses pages, its Pavilion Reservation Request and Special Event Submittal Checklist (updated April 2026), and the Hudson Fire Protection District's Fire Prevention page and contractor fact sheet. The tent and stage thresholds come from draft 2024 IFC amendments posted by the Town and may change. Confirm current requirements with the Town and Hudson Fire before you book.",
      closing: "Drawing the sketch map? The [event site plan guide](/resources/colorado-event-site-plan-guide) shows what to include, and the [special event permit guide](/resources/colorado-special-event-permit-guide) compares when Colorado towns require a permit.",
    },
    checklist: {
      heading: "Hudson Event Rental Checklist",
      intro: "Collect these before you contact Hudson rental companies:",
      items: [
        "Park and pavilion, with group size",
        "Start and end times that include setup and cleanup",
        "Teardown finished before 10 p.m.",
        "How much public participation the event draws",
        "Sketch map with tent, trailer and food truck dimensions",
        "Building permit for any occupied tent",
        "Food vendor licenses and handwashing",
        "Traffic plan for any street closure",
        "Certificate of insurance naming the Town",
        "Fire district inspection request",
      ],
    },
    faqs: {
      heading: "Hudson Event Rental FAQ",
      items: [
        {
          question: "Can a Hudson event on private property need a special event permit?",
          answer: "Yes. Hudson's code says special events aren't limited to public streets and may occur on private property. A gathering that invites considerable public participation or spectators can need a permit, while school and church dances, garage sales and events that don't affect Town services are exempt.",
        },
        {
          question: "How far ahead should I apply for a Hudson special event?",
          answer: "At least 21 days before the event, and typically 30 days or more for large events. The first referral review usually takes about 14 days, and you have to respond to every comment before the permit is issued.",
        },
        {
          question: "Do tents need a permit in Hudson?",
          answer: "Tents meant for occupancy need building permits, and their dimensions go on the special event sketch map. The Hudson Fire Protection District issues fire code permits; its draft amendments would set the tent permit threshold at 700 square feet, so confirm with the Fire Marshal.",
        },
        {
          question: "How late can a Hudson park party run?",
          answer: "Park land is closed from 10 p.m. to 6 a.m. unless the Town authorizes use in writing, so schedule teardown and rental pickup before 10.",
        },
        {
          question: "Which Hudson parks have a pavilion to reserve?",
          answer: "Hudson Memorial Park, on Highway 52, and the newer Cedar Park at 4th Avenue and Cedar Street. Both are booked with the Town's Pavilion Reservation Request.",
        },
      ],
    },
  },
  {
    city: "Federal Heights",
    state: "Colorado",
    stateCode: "CO",
    slug: "federal-heights-co",
    county: "Adams County",
    nearbyCities: ["westminster-co", "thornton-co", "northglenn-co", "broomfield-co"],
    metaDescription: "Plan event rentals in Federal Heights, CO: City parks plus Hyland Hills pavilions, written permission for bounce houses, alcohol permits 30 days out, Temporary Use Permits for street events and fire permits for tents.",
    heroSupportingCopy: "Compare event rental options for Federal Heights, from tables, chairs and canopies to inflatables, restrooms and sound for park birthdays, reunions, block events and community gatherings.",
    heroTagline: "Federal Heights runs two parks of its own, while its residents also use Hyland Hills district parks, so the rules for a bounce house, a cooler of beer or a speaker depend on whose park you book.",
    categoriesIntro: "Explore the rental categories Federal Heights hosts use most for park birthdays, reunions, street events and community gatherings.",
    localIntro: [
      "Federal Heights is a compact Adams County city between Westminster, Thornton and Northglenn, and park planning starts with a question of ownership. The City maintains two parks: Ruston Park, a 13-acre neighborhood park southwest of 100th Avenue and Zuni Street, and the small Messina Park northwest of 90th Avenue and Tejon Street. The City's fee schedule lists Ruston Park reservations with a refundable deposit and an added charge for nonresidents, along with a refundable Community Room booking. Federal Heights residents also belong to the Hyland Hills Park and Recreation District, which maintains 27 parks across the area, and some of the closest pavilions are district facilities.",
      "Carstens Park, at 2518 W. 90th Avenue in Federal Heights, is one of them. Its pavilion is booked through Hyland Hills for a half or full day and hosts up to 50 people. Rentals without alcohol can be reserved online, but a rental with alcohol needs a permit and 30 days' notice and has to be booked by phone. That 50-person cap is the number to plan rentals around: a larger reunion needs a different site.",
      "Hyland Hills park rules change the rental order in several ways. Bounce houses aren't allowed without written permission from the district's Executive Director, plus $1 million per occurrence of primary general liability insurance and a certificate naming Hyland Hills as additional insured, so line up the inflatable company's paperwork before you ask. The district's 2025 park rules add that installed items such as inflatables, tents and movie screens need a certificate of insurance from the rental company and a rental agreement, and a certificate naming the district can be required for groups of 25 or more. Driving on grass or paths needs the Executive Director's written approval too, and picnic supplies are carried from the parking lot to the site. Alcohol is limited to guests 21 and older with a purchased permit, stays under the pavilion and can't be sold. Glass containers aren't allowed, loud music that disturbs neighbors isn't allowed either, and the renter hauls away its own trash. You also need to carry the Facility Use Permit during the event, and cancellations for a refund are due at least a week ahead.",
      "Events that reach City streets use a different tool. The City regulates special events that affect public streets through a Temporary Use Permit, filed at least 21 days before the event, and selling anything at an event requires sales tax documentation, usually a Peddler's License from the Finance Department. Food sales need an Adams County Health Department permit first. Fireworks can't be possessed or sold anywhere in the City, so leave them out of any celebration plan, including the Fourth of July.",
      "Fire permits come from the Federal Heights Fire Department's Office of the Fire Marshal. The City fee schedule lists an operational permit for temporary membrane structures, tents and canopies, and the department's operational permit application, based on the 2021 International Fire Code, also covers places of assembly, LP-gas, open flames and candles, and carnivals and fairs. The fee is due when you apply. Before a caterer brings propane or a tent goes up for a community event, call the Fire Marshal's office to confirm which permits apply.",
    ],
    useCases: {
      heading: "Rental Setups for Federal Heights Events",
      intro: "Rentals that fit City and Hyland Hills parks and street events in Federal Heights.",
      items: [
        {
          title: "Pavilion Birthdays for 50 or Fewer",
          description: "Carstens Park's pavilion hosts up to 50. [Party rentals](/categories/party-rentals) round out a pavilion birthday, but supplies are carried from the parking lot.",
          categorySlug: "party-rentals",
        },
        {
          title: "Bounce Houses With Paperwork",
          description: "Hyland Hills parks require written permission and a $1 million certificate naming the district for a bounce house. Ask [inflatable rental](/categories/inflatable-rentals) companies for their insurance first.",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Seating at Ruston Park",
          description: "Ruston Park is the City's 13-acre neighborhood park. Ask the City about the reservation, then size [tables and chairs](/categories/table-chair-rentals) to your guest count.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Tents and Canopies",
          description: "The Fire Department lists an operational permit for tents and canopies. Give the [tent rental](/categories/tent-rentals) company's specs to the Fire Marshal's office before setup.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Quiet Sound at District Parks",
          description: "Hyland Hills rules prohibit loud music that disturbs neighbors. Choose modest [AV and lighting](/categories/av-lighting-rentals) setups and keep volume down.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Restrooms for Street Events",
          description: "A street event under a Temporary Use Permit may be far from park restrooms. [Portable restrooms](/categories/restroom-trailer-rentals) cover a block event or festival.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "Federal Heights Rules to Check",
      intro: "City, Hyland Hills and fire department requirements to settle before you book.",
      items: [
        "Who manages the park: the City (Ruston, Messina) or Hyland Hills",
        "Carstens Park pavilion capacity of 50, with alcohol rentals booked by phone 30 days ahead",
        "Written permission, $1 million insurance and a certificate for a bounce house in a Hyland Hills park",
        "No driving on grass, so rentals are carried from the parking lot",
        "No glass, no alcohol sales, and alcohol kept under the pavilion",
        "A Temporary Use Permit, filed 21 days ahead, for events affecting public streets",
        "A Peddler's License for sales and an Adams County permit for food",
        "No fireworks anywhere in the City",
        "Fire Department operational permits for tents, canopies, LP-gas and open flames",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Federal Heights Residents and Temporary Uses pages, its 2026 fee schedule and Fire Department operational permit application, and Hyland Hills Park and Recreation District's Parks/Pavilions Policies, 2025 General Rules and Regulations and Carstens Park Pavilion listing. The pavilion listing says up to 50 people while the booking system's eligibility line says fewer than 50, so confirm your count with the district. Confirm current rules with the City, Hyland Hills and the Fire Marshal before you book.",
      closing: "Bringing a bounce house? The [event insurance guide](/resources/colorado-event-insurance-guide) explains certificates naming a park district, and the [park pavilion reservation guide](/resources/colorado-park-pavilion-reservation-guide) compares shelter rules across metro cities.",
    },
    checklist: {
      heading: "Federal Heights Event Rental Checklist",
      intro: "Gather these before you request quotes in Federal Heights:",
      items: [
        "Park name and who manages it",
        "Guest count against a 50-person pavilion cap",
        "Alcohol permit and 30 days' notice, if serving",
        "Executive Director approval for a bounce house",
        "Insurance certificate naming Hyland Hills",
        "Carry route from parking to the pavilion",
        "Temporary Use Permit for a street event",
        "Sales and food permits for vendors",
        "Fire Department permit for tents or propane",
        "Facility Use Permit on hand during the event",
      ],
    },
    faqs: {
      heading: "Federal Heights Event Rental FAQ",
      items: [
        {
          question: "Which parks does the City of Federal Heights manage?",
          answer: "Two: Ruston Park, a 13-acre park southwest of 100th Avenue and Zuni Street, and Messina Park near 90th Avenue and Tejon Street. Other nearby parks, including Carstens Park, belong to the Hyland Hills Park and Recreation District.",
        },
        {
          question: "Can I have a bounce house at a Hyland Hills park in Federal Heights?",
          answer: "Only with written permission from the district's Executive Director, $1 million per occurrence in primary general liability insurance and a certificate naming Hyland Hills as additional insured.",
        },
        {
          question: "How many people fit at the Carstens Park pavilion?",
          answer: "Up to 50. It's booked for a half or full day, online for most rentals and by phone, with 30 days' notice and a permit, when alcohol is involved.",
        },
        {
          question: "Does a Federal Heights street event need a permit?",
          answer: "Special events that affect public streets need a Temporary Use Permit, and the City asks for the application at least 21 days before the event.",
        },
        {
          question: "Do tents need a fire permit in Federal Heights?",
          answer: "The City's fee schedule lists a Fire Department operational permit for temporary membrane structures, tents and canopies, paid when you apply. Contact the Office of the Fire Marshal with the tent details.",
        },
      ],
    },
  },
  {
    city: "Fort Lupton",
    state: "Colorado",
    stateCode: "CO",
    slug: "fort-lupton-co",
    county: "Weld County",
    nearbyCities: ["platteville-co", "hudson-co", "brighton-co", "dacono-co"],
    metaDescription: "Plan event rentals in Fort Lupton, CO: April-October shelter gazebos at Koshio, Railroad and Community Center parks, no stakes without approval, a 250-person event permit line and fire district review of tents over 400 sq ft.",
    heroSupportingCopy: "Compare event rental options for Fort Lupton, from canopies, tables and chairs to portable restrooms, barricades and staging for shelter parties, graduations, festivals and street events.",
    heroTagline: "Fort Lupton separates private parties from community events cleanly: a wedding or birthday that stays inside a park doesn't need an event permit, but 250 guests, a street closure or a public festival does, and the packet asks about every tent, generator and stage.",
    categoriesIntro: "Explore the rental categories Fort Lupton hosts use most for shelter parties, graduations, festivals and street events.",
    localIntro: [
      "Fort Lupton is a Weld County city on US 85 between Brighton and Platteville, and its park shelters run on a season. The Recreation Department rents them from April through October, at least five days ahead, for use from 9 a.m. to 8 p.m. Koshio Park at 1st and McKinley has a gazebo with electricity. Railroad Park has two, on Pacific Avenue, with two or three tables. At Community Center Park, Shelter 3 on the northwest side is a gazebo with eight tables and power, and Shelter 4 on the southwest side has six tables and power; those two rent in blocks from 9 a.m. to 2 p.m. or 3 to 8 p.m. The City's online booking lists Shelter 4 at a maximum of 75 attendees.",
      "The agreement's rules decide most of the rental order. No stakes or other items go into the grass unless the Parks Department approves it first, and the renter pays for any water or electrical line that gets punctured, so plan on weighted canopies. Motor vehicles aren't allowed on parks, walkways or grass without approval, which means rented tables, coolers and chairs are carried in from the lot or street. The agreement also says no alcoholic beverages in the park or its parking lots. The Parks crew cleans the shelters by 8 a.m. and posts the permit, renters keep their copy at the event, and large dumpsters sit in the Community Center Park lot for trash. Special requests to the Recreation Department need at least two business days' notice.",
      "A private party doesn't need an event permit in Fort Lupton. The City says a wedding, graduation or birthday held on private property, or contained within a park without street closures or a significant traffic impact, can go ahead with only the shelter booking. An event permit is required for a street closure, for 250 or more people in a public park, and for community events such as festivals, craft shows, outdoor concerts, races and carnivals that interfere with traffic or use City streets, parks, trails or open space. A block party needs one when it closes an arterial or connector street.",
      "Permit applications go to the City's Events Coordinator 45 days ahead for events under 1,000 people and 120 days ahead for larger ones, with a site plan and a certificate of general liability insurance naming the City. The event packet asks for $1,000,000 per occurrence and accepts the certificate up to 30 days before the event. The site plan has to show stages, canopies, tents, cooking areas, dumpsters, generators, restrooms, fencing with removable sections, and 20-foot emergency lanes through the venue. The packet recommends two portable toilets for every 250 people at peak, with at least 10 percent of units, and never fewer than one, accessible. Food vendors are licensed through Weld County Public Health, and food trucks are also inspected by the Fort Lupton Fire Protection District.",
      "The fire district reviews more than food. The packet's structures form asks whether any tent or canopy is larger than 400 square feet or open to the public, requires a fire extinguisher for each tent, and says tents can't be staked into the ground without Parks approval. Its hazardous conditions form flags tents over 400 square feet, open burning, torches and candles for fire district follow-up. Street closures use rented barricades with Road Closed signs, staffed for the whole event and movable for emergency vehicles, H-frame notice signs placed a week ahead, a 20-foot drive aisle, everything set on one side of the street, and a finish no later than 9 p.m.",
    ],
    useCases: {
      heading: "Rental Ideas That Fit Fort Lupton Events",
      intro: "How common Fort Lupton events turn into a rental order under the City's rules.",
      items: [
        {
          title: "Community Center Park Gazebo Parties",
          description: "Shelters 3 and 4 have tables and power, but the grass is off limits to stakes. Ask for weighted [canopy and tent rentals](/categories/tent-rentals) if you need shade beyond the gazebo.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Graduation Seating",
          description: "Koshio and Railroad Park gazebos come with few or no tables. Count [tables and chairs](/categories/table-chair-rentals) for the whole guest list and plan to carry them in, since vehicles stay off the grass.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Festival Restrooms",
          description: "The City's packet recommends two portable toilets per 250 people at peak, with at least 10 percent accessible. Ask [restroom rental](/categories/restroom-trailer-rentals) companies to deliver to the spots marked on your site plan.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Stages and Sound for Community Events",
          description: "Stages go on the site plan and the structures form, and amplified sound goes on the entertainment form under the City's noise ordinance. Book [stage rentals](/categories/stage-rentals) after the plan is accepted.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Barricades for a Street Closure",
          description: "Applicants rent their own barricades with Road Closed signs and staff them all event. [Party rental](/categories/party-rentals) setups have to stay on one side of the street.",
          categorySlug: "party-rentals",
        },
        {
          title: "Backyard Weddings and Receptions",
          description: "A wedding on private property doesn't need a City event permit. A large tent can still need fire district review, so ask the [wedding rental](/categories/wedding-rentals) company about tent size and anchoring.",
          categorySlug: "wedding-rentals",
        },
      ],
    },
    considerations: {
      heading: "Fort Lupton Rules That Affect Rentals",
      intro: "Check these City of Fort Lupton rules before you book equipment.",
      items: [
        "Shelter rentals from April through October, booked at least five days ahead",
        "Shelter hours from 9 a.m. to 8 p.m., with time blocks at Community Center Park Shelters 3 and 4",
        "No stakes in the grass without Parks Department approval",
        "No vehicles on park grass or walkways without approval",
        "No alcohol in parks or park parking lots under the 2025 shelter agreement",
        "An event permit for street closures, 250 or more people in a park, or community events",
        "Applications 45 days ahead under 1,000 people and 120 days ahead above that",
        "A site plan with 20-foot emergency lanes, restroom locations and generator spots",
        "Fire district follow-up for tents over 400 square feet, open burning, torches and candles",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the City of Fort Lupton's What Types of Events Require a Permit? page, its 2023 event application packet, the Park Shelter Agreement edited February 2025, and the Recreation Department's online facility listing. The 2025 agreement lists shelter hours of 9 a.m. to 8 p.m. and allows no alcohol in parks, while the shelter form inside the 2023 packet lists 10 a.m. to dusk and allows alcohol with a Special Event Liquor Permit. Confirm hours and alcohol rules with the City before you book.",
      closing: "Planning the layout? The [event site plan guide](/resources/colorado-event-site-plan-guide) covers what a site plan shows, and the [fencing and barricade guide](/resources/colorado-event-fencing-barricade-guide) covers street closures.",
    },
    checklist: {
      heading: "Fort Lupton Event Rental Checklist",
      intro: "Settle these before you call Fort Lupton rental companies:",
      items: [
        "Shelter, park and time block",
        "Guest count, and whether it reaches 250",
        "Street closure or not",
        "Permit application date (45 or 120 days out)",
        "Certificate of insurance naming the City",
        "Site plan with lanes, restrooms and generators",
        "Tent sizes over 400 square feet",
        "Weights instead of stakes",
        "Carry route from parking to the shelter",
        "Barricade and sign plan for any closure",
      ],
    },
    faqs: {
      heading: "Fort Lupton Event Rental FAQ",
      items: [
        {
          question: "Do I need an event permit for a party in a Fort Lupton park?",
          answer: "Not for a private party such as a wedding, graduation or birthday that stays inside the park without street closures or a significant traffic impact. You still book the shelter. An event permit is required at 250 or more people in a park, for street closures and for community events.",
        },
        {
          question: "Can I stake a tent at a Fort Lupton park?",
          answer: "Not without prior approval from the Parks Department. The renter is liable for any damaged water or electrical lines, so weighted canopies are the usual choice.",
        },
        {
          question: "When can I rent a Fort Lupton park shelter?",
          answer: "From April through October, at least five days ahead. The 2025 agreement lists use from 9 a.m. to 8 p.m., and the Community Center Park gazebos rent in morning or afternoon blocks.",
        },
        {
          question: "How far ahead do I apply for a Fort Lupton event permit?",
          answer: "45 days before the event for under 1,000 people and 120 days for more than 1,000, with a site plan and a certificate of insurance.",
        },
        {
          question: "When does a Fort Lupton tent need fire district review?",
          answer: "The event packet asks about any tent or canopy larger than 400 square feet or open to the public, and applications with those tents go to the Fort Lupton Fire Protection District, which may require more paperwork. Each tent also needs a fire extinguisher.",
        },
      ],
    },
  },
  {
    city: "Eaton",
    state: "Colorado",
    stateCode: "CO",
    slug: "eaton-co",
    county: "Weld County",
    nearbyCities: ["greeley-co", "severance-co", "windsor-co", "kersey-co"],
    metaDescription: "Plan event rentals in Eaton, CO: free City Park shelters booked from January 1, a $10 power fee, Town Square fire pit reservations, no unpermitted tents or air castles, 30-day street closures and the EAPRD community center.",
    heroSupportingCopy: "Compare event rental options for Eaton, from tables, chairs and canopies to restrooms, staging and party supplies for City Park reunions, church picnics, Town Square gatherings and indoor receptions.",
    heroTagline: "Eaton's park shelters are free to reserve and open for booking every January 1, but its Town Square rules bar unpermitted tents, enclosures and air castles, so the rental plan starts with which park and which permit.",
    categoriesIntro: "Explore the rental categories Eaton hosts use most for shelter reunions, church picnics, Town Square gatherings and indoor receptions.",
    localIntro: [
      "Eaton is a Weld County town on US 85 north of Greeley, and its reservable park spaces are few and well defined. City Park, next to Eaton Middle School at Park Avenue and 3rd Street, is the traditional old-town park, with large trees, three picnic pavilions for rent, a playground, horseshoe pits and a softball backstop. The Town says families, church groups and class reunions use it most, and it's the center of the Eaton Community Days celebration each July. The newer Town Square on Collins Street, between Elm and Maple avenues, has a central wooden arbor over a large gas fire pit, ringed by benches, and the Town plans to add shelters there.",
      "Reservations are simple. City Park shelters and the Town Square fire pit area can be booked for any day of the year starting January 1 of that year, except during Eaton Community Days. Reserving is free, and having the fire pit turned on is free. Electricity costs $10 and is available at Town Square and City Park, though City Park's west shelter has no power. The form goes to Town Hall or the Town's email, and the Clerk's office answers questions. Since booking opens on New Year's Day, popular summer Saturdays for graduations and reunions are worth requesting early.",
      "The Town Square rules are the ones that change a rental order. They don't allow overnight camping, tents, enclosures or other unpermitted structures such as air castles, pools or water slides. Nothing can be attached to trees or structures, and no one can sit, stand or climb on the fire pit, its cover or the arbor. Glass containers are banned in parks, motorized vehicles stay on roads and parking areas, and loud music or sound that disturbs the peace is prohibited. Fermented malt beverages can be consumed under Eaton Town Code 10-4-10, and selling goods or services needs an event permit. The square closes from 11 p.m. to 5 a.m., and the rules say large events normally need a permit, booked by calling the Town.",
      "Anything that touches the streets has its own form. The Town's Request for Street Closure or Traffic Diversion is due 30 days before the date and needs a map large and clear enough to show every closed or restricted route, where barricades go, where volunteers will stand and any restricted entrances or exits. The form asks whether barricades or other equipment are needed. If any part of the route or closure uses Highway 85, the request needs authorization from the Colorado Department of Transportation attached.",
      "For indoor events, the Eaton Area Park and Recreation District runs the Eaton Area Community Center on 3rd Street. Its 2026 request form lists community rooms that combine for capacities of 70, 140 and 210, an activity room for 45, and a kitchen that rents together with the Aspen room. The form lists an inventory of 270 chairs, 30 five-foot round tables and several sizes of rectangle tables, along with layout choices such as banquet, classroom and theater. Rental time includes setup and cleanup, glitter, confetti, fog machines and open flames aren't allowed, and alcohol goes through the District's contracted bar service with paid security for every 100 guests.",
    ],
    useCases: {
      heading: "Rental Ideas That Fit Eaton Parks and Rooms",
      intro: "How Eaton's shelters, Town Square rules and community center shape what you rent.",
      items: [
        {
          title: "City Park Reunions",
          description: "Three pavilions sit under large trees, but the west shelter has no power. Book extra [tables and chairs](/categories/table-chair-rentals) for a reunion that outgrows the shelter's seating.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Fire Pit Gatherings at Town Square",
          description: "The arbor and gas fire pit reserve free, and tents and enclosures need a permit. Simple [party rentals](/categories/party-rentals) such as serving tables keep the setup inside the rules.",
          categorySlug: "party-rentals",
        },
        {
          title: "Bounce Houses at Home",
          description: "Air castles and water slides aren't allowed at Town Square without a permit. A private yard is the simpler site for [inflatable rentals](/categories/inflatable-rentals).",
          categorySlug: "inflatable-rentals",
        },
        {
          title: "Indoor Receptions at the Community Center",
          description: "The District's rooms come with chairs and tables on its inventory list. Add [wedding rentals](/categories/wedding-rentals) such as linens, decor and lighting that follow its no open flame rule.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Street Events With Barricades",
          description: "A closure request needs a barricade map 30 days ahead. Plan [stage rentals](/categories/stage-rentals) and booths around the closed area once the Town approves it.",
          categorySlug: "stage-rentals",
        },
        {
          title: "Restrooms for Long Park Days",
          description: "For a big outdoor gathering, ask the Town about restroom access and add [portable restrooms](/categories/restroom-trailer-rentals) where a permit or crowd size calls for them.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "Eaton Rules That Affect Rentals",
      intro: "Check these Town of Eaton and District rules before you book equipment.",
      items: [
        "City Park shelters and the Town Square fire pit booked from January 1, except during Eaton Community Days",
        "Free reservations, with a $10 fee for electricity",
        "No electricity at City Park's west shelter",
        "No unpermitted tents, enclosures, air castles, pools or water slides at Town Square",
        "Nothing attached to trees, structures or the arbor",
        "No glass in parks, and vehicles only on roads and parking areas",
        "An event permit to sell goods or services, and usually for large events",
        "Street closure requests 30 days ahead with a barricade map, plus CDOT approval for Highway 85",
        "Community center rental time that includes setup and cleanup",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Eaton's Town Parks and Reservations page, Eaton Town Square Rules and Regulations and Street Closure Permit page, and the Eaton Area Park and Recreation District's 2026 Facility Reservation Request Form. The Town Square rules are posted for that park; the Town's separate Park Use Rules and Regulations form for shelter reservations couldn't be reviewed for this page, so confirm shelter rules with the Clerk's office before you book.",
      closing: "Booking a shelter? The [park pavilion reservation guide](/resources/colorado-park-pavilion-reservation-guide) covers common shelter rules, and the [community center rental guide](/resources/colorado-community-center-rental-guide) covers indoor rooms.",
    },
    checklist: {
      heading: "Eaton Event Rental Checklist",
      intro: "Settle these before you call Eaton rental companies:",
      items: [
        "Park, shelter or Town Square arbor",
        "Date checked against Eaton Community Days",
        "Electricity request and fee",
        "Power plan for the west shelter",
        "Permit for any tent, enclosure or inflatable",
        "Glass-free drink service",
        "Vendor or sales plan and event permit",
        "Street closure map 30 days out",
        "Community center room, layout and inventory",
        "Setup and cleanup inside the booked hours",
      ],
    },
    faqs: {
      heading: "Eaton Event Rental FAQ",
      items: [
        {
          question: "How much does it cost to reserve an Eaton park shelter?",
          answer: "The Town says parks are free to reserve. Electricity at City Park or Town Square costs $10, and the west shelter at City Park has no power.",
        },
        {
          question: "When can I book an Eaton park shelter?",
          answer: "Shelters at City Park and the Town Square fire pit area can be reserved for any day of the year beginning January 1 of that year, except during Eaton Community Days.",
        },
        {
          question: "Can I set up a tent or bounce house at Eaton Town Square?",
          answer: "Not without a permit. The Town Square rules don't allow tents, enclosures or other unpermitted structures such as air castles, pools or water slides.",
        },
        {
          question: "How far ahead do I request a street closure in Eaton?",
          answer: "30 days before the date, with a map showing closed routes, barricade locations and volunteer posts. Any use of Highway 85 needs CDOT authorization attached.",
        },
        {
          question: "Does the Eaton Area Community Center provide tables and chairs?",
          answer: "Its 2026 request form lists an inventory of chairs, round tables and rectangle tables and asks you to choose a room layout. Confirm counts for your date, since rental time includes setup and cleanup.",
        },
      ],
    },
  },
  {
    city: "Lyons",
    state: "Colorado",
    stateCode: "CO",
    slug: "lyons-co",
    county: "Boulder County",
    nearbyCities: ["longmont-co", "estes-park-co", "boulder-co"],
    metaDescription: "Plan event rentals in Lyons, CO: five rentable shelters and picnic areas in LaVern M. Johnson and Bohn parks, no amplified sound or inflatables at shelters, paid park parking, and a 90-day Special Event/Temporary Use Permit.",
    heroSupportingCopy: "Compare event rental options for Lyons, from tables, chairs and weighted tents to portable toilets, staging and zero-waste stations for riverside shelter parties, weddings, festivals and community events.",
    heroTagline: "Lyons shelters come with power but a long list of limits: no amplified sound, no alcohol, no inflatables or dunk tanks, and capacity caps of 30 to 80, so anything bigger moves to a Special Event/Temporary Use Permit filed 90 days out.",
    categoriesIntro: "Explore the rental categories Lyons hosts use most for riverside shelter parties, weddings, festivals and community events.",
    localIntro: [
      "Lyons is a Boulder County town where US 36 meets Highway 7, and its group rentals sit in two parks. LaVern M. Johnson Park has three shelters: the Quarry and St. Vrain shelters, each capped at 50 people, and the WPA shelter at 80. Bohn Park has the Bohn Shelter, also for 80, and the Riverside Picnic Area for 30, which has a large grill and three picnic tables but no shade or cover from weather. Every shelter rental includes access to 120-volt outlets. All five are booked online through the Town's reservation system, with calendars for each site, and reservations open in January for that year.",
      "Rental blocks run from 9 a.m. to 2 p.m., 3 to 8 p.m., or a full day from 9 a.m. to 8 p.m., and shelters must be vacated by 8 p.m. The Johnson Park shelters rent only as full days on summer weekends during the May through September peak season. A refundable deposit applies to every shelter, groups over the posted capacity need prior approval and pay extra, and park hosts check headcounts on the day, so an estimate that runs low can cost part of the deposit. Weather is at the renter's risk, with no refunds for rain, wind or wildfire conditions.",
      "The shelter rules narrow the rental list more than most towns do. Amplified sound of any kind, from a PA to music through speakers, is prohibited, as are alcohol and glass. Air castles, inflatable games, climbing walls, dunk tanks, petting zoos, confetti, piñatas, hammocks and search lights are all on the prohibited list. Grills can't be brought in; only the Town's permanent grills are allowed, with charcoal you bring, and fire bans can override even that, so the rules point renters to the Boulder County fire restrictions page before the event. Nothing can be nailed, pinned or stapled to trees or structures, and dogs aren't allowed at any shelter.",
      "Parking and loading need planning too. Reservations don't include parking, every vehicle without a Lyons residential pass needs a paid permit in Johnson and Bohn parks, and enforcement runs daily from 5 a.m. to 8 p.m. There are no designated spaces for renters, vehicles load and unload from a marked stall without idling, so a rental delivery has to work from the lot. Fundraising or charging admission at a shelter needs a special event permit.",
      "Larger or public events need the Town's Special Event/Temporary Use Permit, which covers organized activities on parks, streets and other public places and temporary uses of private property that differ from its current land use. Applications are due 90 days ahead, with a site map showing tents, trailers, vendor areas, liquor boundaries, fencing, portable toilets, zero-waste stations and power. The Town requires at least one portable toilet per 100 people, delivered no earlier than noon the business day before and removed by noon the business day after. Tent stakes can't be driven into the ground, so tents are held down with weights or water barrels to protect the irrigation system. Amplified sound needs Town approval and ends at 10 p.m., road closures go to the Board of Trustees, the Boulder County Sheriff's Office and Lyons Fire, and certificates of insurance are due 14 days before the event.",
    ],
    useCases: {
      heading: "Rental Ideas That Fit Lyons Parks",
      intro: "Setups that work inside Lyons's shelter rules and its special event permit.",
      items: [
        {
          title: "Riverside Shelter Birthdays",
          description: "Shelters have outlets but no sound systems allowed. Simple [party rentals](/categories/party-rentals) such as serving tables and lawn games fit, as long as nothing is on the prohibited list.",
          categorySlug: "party-rentals",
        },
        {
          title: "Shade for the Riverside Picnic Area",
          description: "The Bohn Park picnic area has no cover. Under a shelter permit, ask the Town before adding a canopy; under an event permit, [tent rentals](/categories/tent-rentals) must use weights or water barrels.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Seating for an 80-Person Shelter",
          description: "The WPA and Bohn shelters cap at 80. Bring extra [tables and chairs](/categories/table-chair-rentals) for a reunion near that limit, loaded from a parking stall.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Portable Toilets for Permitted Events",
          description: "The Town requires one toilet per 100 people and sets delivery and pickup windows. Share them with your [restroom rental](/categories/restroom-trailer-rentals) company early.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Festival Stages and Sound",
          description: "Amplified sound needs Town approval under an event permit and stops at 10 p.m. Put [AV and lighting](/categories/av-lighting-rentals) on the site map.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Private Property Weddings",
          description: "A wedding on private land that changes how the property is normally used can still need the Town's temporary use permit. Ask early before booking [wedding rentals](/categories/wedding-rentals).",
          categorySlug: "wedding-rentals",
        },
      ],
    },
    considerations: {
      heading: "Lyons Rules That Affect Rentals",
      intro: "Check these Town of Lyons rules before you book equipment.",
      items: [
        "Shelter capacities of 50 at Quarry and St. Vrain, 80 at WPA and Bohn, and 30 at the Riverside Picnic Area",
        "Rental blocks of 9 a.m.–2 p.m., 3–8 p.m. or a full day, with shelters vacated by 8 p.m.",
        "No amplified sound, alcohol or glass at shelters",
        "No air castles, inflatable games, climbing walls, dunk tanks or outside grills",
        "Paid parking for vehicles without a Lyons residential pass, and loading only from parking stalls",
        "A Special Event/Temporary Use Permit 90 days ahead for larger, public or permit-triggering events",
        "One portable toilet per 100 people, with noon delivery and pickup windows",
        "Tents held with weights or water barrels, never stakes",
        "Insurance certificates 14 days before a permitted event",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Lyons's Shelter and Pavilion Reservations page, its Shelter and Facility Rental FAQs, the Special Event/Temporary Use Permit Application and the Bohn Park page. The reservations page and the FAQs describe partial refunds for cancellations between 7 and 30 days differently, so confirm the refund terms when you book.",
      closing: "Planning a permitted event? The [special event permit guide](/resources/colorado-special-event-permit-guide) explains common triggers, and the [fire restrictions guide](/resources/colorado-event-fire-restrictions-guide) covers grills, candles and fire bans.",
    },
    checklist: {
      heading: "Lyons Event Rental Checklist",
      intro: "Settle these before you call Lyons rental companies:",
      items: [
        "Shelter, block and peak-season weekend rules",
        "Headcount against the shelter's capacity",
        "Paid parking or residential passes for guests",
        "Unloading from a parking stall",
        "Power needs at the 120-volt outlets",
        "Charcoal, and the current fire restrictions",
        "Permit needed for sound, sales or a bigger crowd",
        "Toilet count and delivery window",
        "Weights or water barrels for tents",
        "Zero-waste plan for a permitted event",
      ],
    },
    faqs: {
      heading: "Lyons Event Rental FAQ",
      items: [
        {
          question: "Can I play music at a Lyons park shelter?",
          answer: "Not through speakers. The Town prohibits any amplified sound, including PA systems and music with speakers, at shelter rentals. Permitted special events can request amplified sound, which must end by 10 p.m.",
        },
        {
          question: "Are bounce houses allowed at Lyons parks?",
          answer: "No. Air castles and inflatable games are on the Town's list of prohibited items, along with climbing walls, dunk tanks and petting zoos.",
        },
        {
          question: "How many people fit at a Lyons shelter?",
          answer: "The Quarry and St. Vrain shelters hold 50, the WPA and Bohn shelters hold 80, and the Riverside Picnic Area holds 30. Going over requires prior approval and an extra fee.",
        },
        {
          question: "How far ahead do I apply for a Lyons special event permit?",
          answer: "At least 90 days before the event. Late applications may be accepted with a late fee, and road closures need Board of Trustees, Sheriff's Office and fire district approval.",
        },
        {
          question: "Do my guests pay to park at Lyons parks?",
          answer: "Yes, unless the vehicle has a Lyons residential parking pass. Reservations don't include parking, and permits are enforced daily from 5 a.m. to 8 p.m. in Johnson and Bohn parks.",
        },
      ],
    },
  },
  {
    city: "Nederland",
    state: "Colorado",
    stateCode: "CO",
    slug: "nederland-co",
    county: "Boulder County",
    nearbyCities: ["boulder-co", "lyons-co", "estes-park-co"],
    metaDescription: "Plan event rentals in Nederland, CO: Chipeta Park pavilion and Guercio Field rentals, a special event permit from 40 people, 60-day filing, weights instead of stakes, a noise variance for amplified sound and zero-waste rules.",
    heroSupportingCopy: "Compare event rental options for Nederland, from weighted tents, tables and chairs to portable restrooms, staging and zero-waste stations for pavilion parties, mountain weddings, festivals and community events.",
    heroTagline: "Nederland's permit line comes early: a planned gathering of 40 or more people on public streets or places needs a special event permit, filed 60 days ahead with a zero-waste checklist.",
    categoriesIntro: "Explore the rental categories Nederland hosts use most for pavilion parties, mountain weddings, festivals and community events.",
    localIntro: [
      "Nederland is a Boulder County mountain town west of Boulder, and its rentable public spaces are a short list on one application. The Public Space Rental Permit covers sole use of Guercio Field, the Chipeta Park pavilion, the skate park, NedRINK and other Town-owned public space. The Town scales the rental fee and deposit to the expected headcount and the length of the event, from small groups under four hours up to festivals of 10,000 or more, and asks for set-up and tear-down dates and times along with peak and daily attendance. Once more than 250 participants are expected, a separate Large Special Event Application packet is required.",
      "The Town Code draws its permit line low. Since Ordinance 801 in 2019, a special event permit is required before a planned assemblage of 40 or more people on the Town's public streets or public places, and applications are due at least 60 days before the event. They have to include a zero-waste event checklist, and the permit holder must clean and restore the area right after the event or pay the Town's restoration costs. Each permit covers one occurrence, so annual events apply every year. The rental application adds that zero-waste events are favored over events that aren't.",
      "The Chipeta Park and Guercio Field rules decide what a rental company can set up. Tents must be held in place with weights, never stakes. No one can drill or screw into the pavilion's wood, and decorations are fine only if they cause no damage and come down at the end. Driving or biking on the grass isn't allowed, so any vehicle access to the pavilion has to be arranged with the Town Clerk in advance. Parks are open from dawn to dusk, activities must end by dark unless the Clerk approves otherwise, and fires, camping and glass are prohibited. The Town asks event sponsors to plan for water for their guests.",
      "Several declarations on the application add their own steps. Amplified music or voices need a Noise Variance Permit, with fees, and the Town's noise ordinance still applies. Food vendors may need to register with the Boulder County Health Department. Alcohol requires approval from the Nederland Liquor Licensing Authority, and only a nonprofit or political candidate can apply for a Special Event Liquor License, at least 60 days ahead, with a diagram of the licensed area and its control points. If an event runs when the Chipeta Park restrooms are closed, the Town signs out a key that must come back to Town Hall.",
      "Bigger requests may also go to a Technical Review Committee, with Town staff from police, public works and fire as the Clerk decides. The Town can ask for general liability insurance naming it as an additional insured, and for large events all trash has to leave the park rather than go in park bins. Ask your tent provider how it weights a structure on turf and at what wind speed it takes one down.",
    ],
    useCases: {
      heading: "Rental Ideas That Fit Nederland Events",
      intro: "How Nederland's permit line and park rules shape a rental order.",
      items: [
        {
          title: "Chipeta Park Pavilion Parties",
          description: "The pavilion's wood can't be drilled or screwed into. Freestanding [party rentals](/categories/party-rentals) and decor that comes down cleanly fit the rules.",
          categorySlug: "party-rentals",
        },
        {
          title: "Weighted Tents on Guercio Field",
          description: "Tents have to be held with weights, not stakes. Ask the [tent rental](/categories/tent-rentals) company for its ballast plan and wind limits for an exposed field.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Mountain Wedding Seating",
          description: "A ceremony of 40 or more in a public place needs a special event permit. Count [tables and chairs](/categories/table-chair-rentals) for the reception once the permit is in progress.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Sound With a Noise Variance",
          description: "Amplified music or voices need a Noise Variance Permit. Get it before you book [AV and lighting](/categories/av-lighting-rentals) for a band or speeches.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Restrooms When the Park's Are Closed",
          description: "The Town lends a restroom key for after-hours events. For a festival or long day, add [portable restrooms](/categories/restroom-trailer-rentals) to the plan.",
          categorySlug: "restroom-trailer-rentals",
        },
        {
          title: "Festival Stages",
          description: "Events over 250 people use the Large Special Event packet. Plan [stage rentals](/categories/stage-rentals) around the Town's review and vehicle access rules.",
          categorySlug: "stage-rentals",
        },
      ],
    },
    considerations: {
      heading: "Nederland Rules That Affect Rentals",
      intro: "Check these Town of Nederland rules before you book equipment.",
      items: [
        "A special event permit for 40 or more people on public streets or places",
        "Applications at least 60 days ahead, with a zero-waste event checklist",
        "A Large Special Event Application packet above 250 participants",
        "Tents held with weights, never stakes",
        "No drilling or screwing into the Chipeta Park pavilion",
        "No driving or biking on the grass without arrangements with the Town Clerk",
        "Dawn-to-dusk park hours, and activities ended by dark unless approved",
        "A Noise Variance Permit for amplified sound",
        "No fires, glass or camping in the parks",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize the Town of Nederland's Public Space Rental Permit Application (updated March 20, 2025), its Chipeta Park and Guercio Field rules, and Ordinance 801, which amended the special event sections of the Municipal Code. The posted park rules say no alcohol in the park at any time, while the application's terms allow alcohol with prior approval from the Town Clerk, so confirm alcohol plans with the Town before you book.",
      closing: "Filing for a permit? The [special event permit guide](/resources/colorado-special-event-permit-guide) explains common triggers, and the [delivery and setup rules guide](/resources/colorado-event-rental-setup-teardown-rules) covers weights, vehicle access and teardown.",
    },
    checklist: {
      heading: "Nederland Event Rental Checklist",
      intro: "Settle these before you call Nederland rental companies:",
      items: [
        "Pavilion, field or other public space",
        "Headcount, and whether it reaches 40 or 250",
        "Permit application 60 days out",
        "Zero-waste checklist",
        "Ballast plan for every tent",
        "Vehicle access arranged with the Clerk",
        "Noise Variance Permit for sound",
        "Water for guests",
        "Restroom key or portable units",
        "Trash hauled out after a large event",
      ],
    },
    faqs: {
      heading: "Nederland Event Rental FAQ",
      items: [
        {
          question: "When does a Nederland event need a special event permit?",
          answer: "Before a planned gathering of 40 or more people on the Town's public streets or public places. Apply at least 60 days ahead and include the Town's zero-waste event checklist.",
        },
        {
          question: "Can I stake a tent at Chipeta Park?",
          answer: "No. The Town's park rules say tents must be held in place with weights, and no one can drill or screw into the pavilion's wood.",
        },
        {
          question: "Do I need a permit for music at a Nederland park?",
          answer: "Yes, for amplified music or voices. The Town requires a Noise Variance Permit with fees, and its noise ordinance still applies.",
        },
        {
          question: "Can rental trucks drive onto the grass at Chipeta Park?",
          answer: "Not without arrangements. Driving on the grass isn't permitted, and the application says access to the pavilion or other areas has to be arranged with the Town Clerk ahead of time.",
        },
        {
          question: "What happens above 250 people in Nederland?",
          answer: "The rental application says events expecting more than 250 participants need the Large Special Event Application packet, and larger events may go to the Town's Technical Review Committee.",
        },
      ],
    },
  },
  {
    city: "Basalt",
    state: "Colorado",
    stateCode: "CO",
    slug: "basalt-co",
    county: "Eagle and Pitkin Counties",
    nearbyCities: ["carbondale-co", "glenwood-springs-co", "aspen-co", "snowmass-village-co"],
    metaDescription: "Plan event rentals in Basalt, CO: park shelter and stage reservations 14 days ahead, a Special Event Activity permit for 50+ guests, amplified sound, staking or tents over 400 sq ft, four 10x10 pop-ups without review, and a 45-day filing.",
    heroSupportingCopy: "Compare event rental options for Basalt, from pop-up canopies, tables and chairs to tents, staging and restrooms for shelter parties, riverside weddings, concerts and community events.",
    heroTagline: "Basalt rewrote its park rules in 2026: a park shelter or stage can be reserved 14 days ahead, but 50 guests, amplified sound, staked tents or anything over four 10x10 pop-ups turns the booking into a Special Event Activity permit.",
    categoriesIntro: "Explore the rental categories Basalt hosts use most for shelter parties, riverside weddings, concerts and community events.",
    localIntro: [
      "Basalt is a Roaring Fork Valley town in Eagle and Pitkin counties, and in early 2026 the Town Council added a new Section 11-179 to the Municipal Code to standardize park and facility reservations and special events. Town staff handle reservations of park amenities such as the Willits Linear Park shelter, the Fisherman's Park shelter and the Triangle Park stage, with fees and deposits set in the Code's fee schedule. Requests are due at least 14 days before the date. A reservation holds a specific amenity for a set time, but it doesn't let you keep the public away from restrooms, trash and recycling bins, multi-use fields or playgrounds.",
      "The Code is specific about when a reservation becomes a Special Event Activity permit. It's required for an event of 50 attendees or larger, and also for tents over 400 square feet or for staking any tent, canopy, shade or other temporary structure; an event advertised as open to the public; amplified sound; booking Town property more than six months ahead; selling food, alcohol or merchandise; a ticketed event; and stages, barricades, fences or other structures that limit public use of the property. The Town Planner can also decide that a use is a special event. Using Basalt River Park needs Town Council approval, as do recurring events and most street closures.",
      "Special Event Activity applications go to the Planning Department at least 45 days before the event, and the Town may deny applications filed later. A pre-application meeting is required, and the Town Planner can call for technical review by other agencies, so more lead time helps. Liability insurance may be required for larger events and athletic events, security may be required for some, and a large event can be conditioned on a trash or waste service. Every event has to collect its trash, recycling and compost at the end and empty the park's own receptacles, and if Town staff clean up, the Town uses the deposit.",
      "Tents are where the new rules matter most for a rental order. Every pop-up tent or inflatable goes on the application and its site plan. Four 10x10 pop-up tents are allowed without review or inspection by the Building Official, while any tent over 400 square feet needs inspection and approval from the Building Official and the Roaring Fork Fire Rescue Authority. Staking a structure in a Town park takes an additional deposit to cover turf and irrigation damage, and the Code says applicants can skip that deposit by using sandbags or water weights instead.",
      "Vendors and alcohol follow the Town Clerk. Serving or selling alcohol needs a liquor license from the Clerk under Section 6-41, food trucks and bar services need a business and sales tax license, and the county health department or fire department may also have to approve vendors. The Town's 2026 park registration form also asks whether electricity will be used and how it will be supplied, and reminds groups to remove their own trash regardless of size.",
    ],
    useCases: {
      heading: "Rental Ideas That Fit Basalt Parks",
      intro: "How Basalt's 2026 rules sort a rental order into a simple reservation or a permit.",
      items: [
        {
          title: "Small Shelter Parties",
          description: "A shelter reservation for fewer than 50 guests with no sound, sales or staking stays simple. Add [tables and chairs](/categories/table-chair-rentals) and share the space with public users nearby.",
          categorySlug: "table-chair-rentals",
        },
        {
          title: "Pop-Up Canopies Without Review",
          description: "Four 10x10 pop-ups are allowed without Building Official review. Weighted [canopy and tent rentals](/categories/tent-rentals) avoid the staking deposit too.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Riverside Weddings of 50 or More",
          description: "Fifty or more attendees means a Special Event Activity permit and a pre-application meeting. Book [wedding rentals](/categories/wedding-rentals) once the date clears planning.",
          categorySlug: "wedding-rentals",
        },
        {
          title: "Concerts on the Triangle Park Stage",
          description: "Amplified sound always needs a permit. Plan [AV and lighting](/categories/av-lighting-rentals) on the site plan with the stage reservation.",
          categorySlug: "av-lighting-rentals",
        },
        {
          title: "Large Tents for Receptions",
          description: "A tent over 400 square feet needs Building Official and Roaring Fork Fire Rescue Authority approval. Ask the [tent rental](/categories/tent-rentals) company for drawings early.",
          categorySlug: "tent-rentals",
        },
        {
          title: "Restrooms and Waste for Big Events",
          description: "Public restrooms stay open to everyone, and large events can be required to use a waste service. Add [portable restrooms](/categories/restroom-trailer-rentals) to match your crowd.",
          categorySlug: "restroom-trailer-rentals",
        },
      ],
    },
    considerations: {
      heading: "Basalt Rules That Affect Rentals",
      intro: "Check these Town of Basalt rules before you book equipment.",
      items: [
        "Park shelter and stage reservations at least 14 days ahead",
        "Reservations that don't close restrooms, bins, fields or playgrounds to the public",
        "A Special Event Activity permit for 50 or more attendees",
        "A permit for amplified sound, sales, ticketing, public advertising or booking more than six months out",
        "Applications to Planning at least 45 days ahead, with a pre-application meeting",
        "Four 10x10 pop-ups allowed without Building Official review",
        "Building Official and Roaring Fork Fire Rescue Authority approval for tents over 400 square feet",
        "An extra deposit for stakes, avoided with sandbags or water weights",
        "Town Council approval for Basalt River Park, recurring events and most street closures",
        "Each provider's delivery area, pricing, setup windows and weather policy, which vary from company to company",
      ],
      disclaimer: "Details here summarize Town of Basalt Ordinance No. 02, Series of 2026 (Municipal Code Section 11-179 and its fee schedule), Resolution No. 30, Series of 2024, and the Town's 2026 Public Property Registration and Acknowledgement form. The registration form still describes park use as first come, first served and lists a staking deposit that differs from the amount in the 2026 fee schedule, so confirm the current process and deposit with Town staff before you book. Section 11-179 also states the attendee trigger two ways (reservations with over 50 attendees, and events of 50 attendees or larger); this page uses the stricter figure.",
      closing: "Planning a permitted event? The [special event permit guide](/resources/colorado-special-event-permit-guide) explains common triggers, and the [event site plan guide](/resources/colorado-event-site-plan-guide) covers what a site plan shows.",
    },
    checklist: {
      heading: "Basalt Event Rental Checklist",
      intro: "Settle these before you call Basalt rental companies:",
      items: [
        "Shelter, stage or park, and the date 14 days out",
        "Attendee count, and whether it reaches 50",
        "Amplified sound, sales or tickets",
        "Special Event Activity application 45 days out",
        "Pre-application meeting date",
        "Number and size of tents",
        "Sandbags or water weights instead of stakes",
        "Power source for the event",
        "Trash, recycling and compost plan",
        "Liquor and vendor licenses from the Town Clerk",
      ],
    },
    faqs: {
      heading: "Basalt Event Rental FAQ",
      items: [
        {
          question: "When does a Basalt park reservation need a special event permit?",
          answer: "When it has 50 or more attendees, amplified sound, sales, tickets, public advertising, staked or large tents, structures that limit public use, or is booked more than six months ahead. The Town Planner can also decide a use is a special event.",
        },
        {
          question: "How many pop-up tents can I use in a Basalt park without review?",
          answer: "Four 10x10 pop-up tents are allowed without review or inspection from the Building Official. Tents still go on the application and site plan.",
        },
        {
          question: "Who approves a large tent in Basalt?",
          answer: "Any tent over 400 square feet must be inspected and approved by the Town's Building Official and the Roaring Fork Fire Rescue Authority.",
        },
        {
          question: "Can I stake a tent in a Basalt park?",
          answer: "Staking requires a Special Event Activity permit and an additional deposit for turf and irrigation damage. Using sandbags or water weights avoids the deposit.",
        },
        {
          question: "How far ahead do I apply for a Basalt special event?",
          answer: "At least 45 days before the event, with a required pre-application meeting. Park facility reservations need at least 14 days.",
        },
      ],
    },
  },
  {
    "city": "Aspen",
    "state": "Colorado",
    "stateCode": "CO",
    "slug": "aspen-co",
    "county": "Pitkin County",
    "nearbyCities": [
      "basalt-co",
      "carbondale-co",
      "glenwood-springs-co",
      "vail-co",
      "snowmass-village-co"
    ],
    "metaDescription": "Plan event rentals in Aspen, CO: City Park Use Permits (4 hours, 100 guests, max four 10x10 weighted pop-ups), Special Event rules, and Aspen Fire tent permits over 400 sq ft.",
    "heroSupportingCopy": "Compare event rental options for Aspen, from weighted canopies, banquet tables and folding chairs to commercial frame tents, lighting, staging and restroom trailers for park gatherings, mountain weddings and public festivals.",
    "heroTagline": "City of Aspen Park Use Permits cap park rentals at four hours, 100 guests and four 10x10 weighted pop-ups—anything staked, amplified beyond a low-wattage battery speaker, or larger than 400 square feet shifts into Special Event and Aspen Fire review.",
    "categoriesIntro": "Explore the rental categories Aspen hosts rely on for park picnics, private-estate receptions, cultural gatherings and public festivals.",
    "localIntro": [
      "Aspen sits at the upper end of the Roaring Fork Valley in Pitkin County, and event rental companies based elsewhere in the valley or along the I-70 corridor often serve Aspen addresses alongside local suppliers. Event Rental Finder helps you compare rental categories and plan the details of your setup; delivery minimums, mountain travel fees, availability and service areas vary by company, so confirm terms directly before booking.",
      "For gatherings in City of Aspen parks—including Ajax Park, Herron Park, Koch Park, Mollie Gibson Park, Paepcke Park, Tot Lot Park, Triangle Park, Yellow Brick Park and Rio Grande Field—a Park Use Permit is required for group gatherings and for-hire catered occasions such as picnics or graduation parties. Park rental inquiries are due at least seven days ahead (for 2027 dates, the City's inquiry portal opens January 1, 2027). The City limits park rentals to a maximum of four hours and 100 people, and notes that a Park Use Permit prevents double-booking by the City without granting exclusive private use of a public park.",
      "Equipment rules on a standard Park Use Permit are explicit: hosts may set up at most four 10-by-10 pop-up tents (or two 10-by-20s), anchored strictly with weights or water barrels—no staking is permitted. Tables, chairs and lawn games are allowed, while bounce houses, dunk tanks, mechanical bulls and grills (due to fire danger) are prohibited in City parks. Exceeding 400 square feet of tenting, staking any structure, using amplified sound beyond a low-wattage battery speaker, selling food, alcohol, merchandise or tickets, setting up stages, barricades or fences, or booking more than six months ahead requires a Special Event Application—and the City states that all Special Events on public property must remain open to the public, with no private or exclusive special events permitted."
    ],
    "useCases": {
      "heading": "Where Aspen Hosts Put Rentals to Work",
      "intro": "Matching equipment to City park limits, private-estate layouts and Pitkin County mountain terrain avoids last-minute redesigns.",
      "items": [
        {
          "title": "City Park Picnics & Catered Gatherings",
          "description": "For groups up to 100 guests on a four-hour City Park Use Permit at Paepcke, Herron, Koch or Rio Grande Field, keep shade within four weighted 10x10 pop-ups (or two 10x20s) paired with banquet tables, folding chairs and lawn games. Because grills and inflatables are barred in City parks, plan cold-hold or pre-cooked catering setups and check the [Colorado setup and teardown guide](/resources/colorado-event-rental-setup-teardown-rules) for park load-in timing.",
          "categorySlug": "table-chair-rentals"
        },
        {
          "title": "Private Estate & Mountain Ranch Receptions",
          "description": "Private weddings and multi-hour celebrations that need a commercial frame tent, dance floor, full bar service or amplified music usually take place on private property or booked venues rather than public City parks. Any tent, canopy or membrane structure over 400 square feet—inside City limits or unincorporated Pitkin County—requires an Aspen Fire Protection District tent permit submitted at least seven days before installation.",
          "categorySlug": "tent-rentals"
        },
        {
          "title": "Public Festivals, Concerts & Cultural Markets",
          "description": "Public events on City streets, trails or parks run through Aspen's Special Events office under Municipal Code Section 14.20.010 and Section 26.450 temporary land use rules. Stages, fencing, barricades, vendor booths and full PA systems require multi-department review covering fire, police, parks and transportation; see the [Colorado noise and curfew guide](/resources/colorado-event-noise-curfew-guide) when planning outdoor sound.",
          "categorySlug": "stage-rentals"
        },
        {
          "title": "High-Altitude Evening Lighting & Tent Climate",
          "description": "Summer evenings in the upper Roaring Fork Valley cool quickly once the sun drops behind the ridges. Pair warm bistro lighting with code-compliant tent heating—Aspen Fire prohibits open-flame mushroom heaters inside tents and requires working carbon monoxide detectors whenever fuel-burning appliances are used. Review the [mountain high-altitude rental guide](/resources/colorado-mountain-high-altitude-event-rental-guide) before finalizing power and heating specs.",
          "categorySlug": "av-lighting-rentals"
        }
      ]
    },
    "considerations": {
      "heading": "Aspen Park, Special Event & Fire Permit Rules",
      "intro": "Verify current requirements with the City of Aspen Parks & Recreation, Aspen Special Events and the Aspen Fire Protection District before signing rental contracts.",
      "items": [
        "Park Use Permit caps & published City fees: standard City park rentals are capped at 4 hours and 100 guests, with inquiries due at least 7 days ahead. Published City application fees are $23 for a one-time park rental ($94 recurring, $188 for a Special Event Permit) plus a $34 hourly base park/field rate and daily commercial add-on fees ($10 under 5 participants, $35 for 5+). Rental company equipment pricing is separate and varies by provider.",
        "Weighted pop-ups only in parks—no stakes, grills or inflatables: up to four 10x10 pop-ups (or two 10x20s) anchored by weights or water barrels are allowed under a Park Use Permit. Bounce houses, dunk tanks, mechanical bulls and park grills are prohibited.",
        "Public-access rule for City Special Events: tents over 400 sq ft, staking, stages, barricades, amplified sound beyond a low-wattage battery speaker, vending or ticket sales trigger a Special Event Application—and the City requires Special Events on public property to be open to the public.",
        "Aspen Fire Protection District tent permits (7-day lead time): required for any temporary tent, canopy or membrane structure over 400 sq ft (exempt: open-sided fabric canopies under 700 sq ft total with at least 12 feet of clearance to buildings and other tents). City-limit submittals go through Aspen's permit portal; unincorporated county events go through Pitkin County Special Events.",
        "Mandatory pre-event fire inspection & interior safety gear: tent installation cannot start until the permit is issued, and Aspen Fire inspects after all furnishings and decorations are installed. Submittals require a site map, tent seating/flooring/exit/heating/electrical diagram and IFC flame-resistance certificates for both the tent and interior drapery or bunting.",
        "Extinguishers, exits & heating rules inside tents: Aspen Fire requires current annual-inspection fire extinguishers hung on proper hangers (never zip-tied) within 75 feet of travel distance (plus a Type K extinguisher within 30 feet of cooking equipment), clear exit paths within 75 feet, No Smoking signs, carbon monoxide detectors for any fuel-burning appliance, and no open flames or mushroom heaters inside tents."
      ],
      "disclaimer": "Municipal park schedules, blackout dates and fire-code checklists are updated periodically; confirm exact permit timelines and inspection windows directly with the City of Aspen, Pitkin County and Aspen Fire Protection District.",
      "closing": "Pair these local rules with the [Colorado tent heater guide](/resources/colorado-event-tent-heater-guide), the [Colorado fire restrictions guide](/resources/colorado-event-fire-restrictions-guide) and the [Colorado special event permit guide](/resources/colorado-special-event-permit-guide)."
    },
    "checklist": {
      "heading": "Aspen Event Rental Planning Checklist",
      "intro": "Walk through these six items with your venue and rental providers before locking in equipment.",
      "items": [
        "Confirm if your site sits inside City of Aspen limits or unincorporated Pitkin County—both park rules and tent-permit portals split at the municipal boundary.",
        "For City parks, verify your guest count (100 max), duration (4 hours max) and blackout dates before reserving tables, chairs or weighted canopies.",
        "Request IFC flame-resistance certificates from both your tent supplier and any decor or drapery vendor at least two weeks before install so the 7-day Aspen Fire submittal isn't delayed.",
        "Check road width, driveway grade and street-parking restrictions along your delivery route; steep mountain driveways often require smaller box trucks or shuttle carts.",
        "Schedule your Aspen Fire inspection window after tables, linens, lighting and decor are fully installed—not when the empty tent frame goes up.",
        "Verify with your heater supplier that any tent heating uses external indirect-fired ducts (never interior mushroom heaters) and bring tested carbon monoxide detectors on site."
      ]
    },
    "faqs": {
      "heading": "Aspen Event Rental FAQs",
      "items": [
        {
          "question": "Can I host a private tented wedding in a City of Aspen park?",
          "answer": "Not with a large staked tent or exclusive closure. City Park Use Permits cap gatherings at 100 people, four hours and four weighted 10x10 pop-ups without granting exclusive use of the park, and City Special Events (required for tents over 400 sq ft, stages or amplified sound) must remain open to the public."
        },
        {
          "question": "When does Aspen Fire require a tent permit and inspection?",
          "answer": "Aspen Fire Protection District requires a permit—submitted at least seven days before installation—for any temporary tent, canopy or membrane structure larger than 400 square feet (open-sided canopies under 700 sq ft with 12 feet of clearance are exempt). Installation cannot begin until the permit is issued, and a fire inspection is required once furnishings and decor are in place."
        },
        {
          "question": "Are bounce houses or outdoor grills allowed in Aspen City parks?",
          "answer": "No. The City of Aspen Park & Field Reservation rules prohibit bounce houses, dunk tanks and mechanical bulls in City parks, and also prohibit grills due to fire danger."
        },
        {
          "question": "Can I use patio mushroom heaters inside a rented tent in Aspen?",
          "answer": "No. Aspen Fire's tent permit requirements explicitly state that open-flame heating devices such as mushroom heaters are not allowed inside tents, and any fuel-burning appliance used with a tent requires tested carbon monoxide detectors."
        },
        {
          "question": "How does amplified music work for a park gathering in Aspen?",
          "answer": "A standard Park Use Permit only covers low-wattage battery-operated speakers. Any larger amplified sound system triggers a Special Event Application through the City of Aspen."
        }
      ]
    }
  },
  {
    "city": "Vail",
    "state": "Colorado",
    "stateCode": "CO",
    "slug": "vail-co",
    "county": "Eagle County",
    "nearbyCities": [
      "avon-co",
      "frisco-co",
      "breckenridge-co",
      "glenwood-springs-co",
      "eagle-co"
    ],
    "metaDescription": "Plan event rentals in Vail, CO: 45-day Special Event Permits, Donovan Pavilion 200-guest rules, Vail Fire permits for tents over 400 sq ft, and amplified sound permits.",
    "heroSupportingCopy": "Compare event rental options for Vail, from commercial tents, banquet tables and dance floors to staging, AV, lighting and restroom trailers for mountain weddings, corporate retreats and village festivals.",
    "heroTagline": "Vail divides event paperwork across three desks: Town of Vail Special Event Permits (45 days ahead), Vail Fire operational permits for tents over 400 sq ft or 1,000+ outdoor assemblies, and venue-specific rules at Donovan Pavilion and Vail Recreation District sites.",
    "categoriesIntro": "Explore the rental categories Vail planners use for pavilion receptions, corporate summits, athletic tournaments and village activations.",
    "localIntro": [
      "Vail runs along I-70 in Eagle County, with pedestrian villages in Vail Village and Lionshead flanked by municipal parks and open space. Event rental companies across the Vail Valley, Summit County and the Front Range frequently deliver into Vail, though mountain-pass travel, village loading docks and seasonal congestion affect scheduling. Event Rental Finder helps you compare rental categories; pricing, delivery windows and service areas are set by each rental company.",
      "Any organized activity in Vail that uses or impacts public property, parks, sidewalks or streets—or temporarily uses private or public property in a way that varies from its current land use—requires a Town of Vail Special Event Permit. The Town asks organizers to check for date conflicts and secure their venue first, then file on the Special Event application portal at least 45 days ahead. Applications commonly require to-scale site maps (the Town supplies base maps for Vail Village and Lionshead), security plans, transportation and parking plans, and entertainment schedules. Outdoor amplified music also requires an Amplified Sound Permit coordinated with the Special Events Manager and Vail Police Records.",
      "For private weddings, receptions and corporate retreats, the Town-owned Donovan Pavilion in West Vail offers 5,200 square feet of timber-and-stone indoor space plus 50 acres of surrounding park and open space for up to 200 guests, while the Vail Recreation District rents Dobson Arena (over 56,000 square feet), the Vail Golf & Nordic Clubhouse, Ford Park and Vail Athletic Fields. (The Grand View Room is under new management—confirm current availability directly with the Town before planning around it.) On the fire-safety side, Vail Fire & Emergency Services requires operational permits for tents, temporary special event structures and air-supported membrane structures over 400 square feet, outdoor assembly events expecting 1,000 or more people, and mobile food preparation vehicles."
    ],
    "useCases": {
      "heading": "Common Vail Event Setups & Venue Logistics",
      "intro": "Vail's mix of pedestrian village plazas, mountain lodges and athletic complexes creates distinct rental and load-in needs.",
      "items": [
        {
          "title": "Donovan Pavilion Weddings & Corporate Retreats",
          "description": "Donovan Pavilion accommodates up to 200 guests across 5,200 square feet with three table sizes and two chair styles on site, while many hosts bring in specialty linens, lounge seating, outdoor patio chairs, audio gear or ceiling drapery. Note that self-catering is prohibited above 60 guests, new caterers need a free Town of Vail business registration, and alcohol service requires a TIPS-certified bartender.",
          "categorySlug": "wedding-rentals"
        },
        {
          "title": "Vail Village & Lionshead Public Activations",
          "description": "Festivals, concerts and brand activations in the pedestrian village cores rely on to-scale site plans, clean perimeter fencing, portable staging and quiet power distribution. Because vehicle access into Vail Village and Lionshead is tightly controlled, confirm exact dock-pass and hand-cart transfer windows with your rental crew—see the [Colorado event site plan guide](/resources/colorado-event-site-plan-guide).",
          "categorySlug": "stage-rentals"
        },
        {
          "title": "Tented Receptions & Outdoor Assembly Events",
          "description": "Any commercial tent, air-inflated structure or temporary special event structure exceeding 400 square feet requires an operational fire permit from Vail Fire & Emergency Services, and outdoor assemblies with 1,000+ planned attendees trigger a separate Outdoor Assembly Event fire permit. Vendors must register as a 'Fire Contractor Other' with Community Development before submitting checklists.",
          "categorySlug": "tent-rentals"
        },
        {
          "title": "Dobson Arena & Ford Park Tournaments and Concerts",
          "description": "Large conferences, trade shows and concerts at Vail Recreation District's Dobson Arena or Ford Park often combine pipe-and-drape, banquet seating, portable restrooms and supplemental AV/lighting. Check Town parking calendars early—major Ford Park events can close the Ford Park parking lot for multi-day load-in and show windows.",
          "categorySlug": "av-lighting-rentals"
        }
      ]
    },
    "considerations": {
      "heading": "Vail Permitting, Fire Registration & Venue Restrictions",
      "intro": "Review these verified Town of Vail and Vail Fire & Emergency Services requirements before confirming equipment lists or decor rentals.",
      "items": [
        "45-day Special Event Permit lead time: Town of Vail Special Event Permits are filed online at least 45 days before the event after clearing calendar conflicts with the Special Events Manager. Expect to submit to-scale site maps, security plans, parking/transportation plans and entertainment schedules.",
        "Amplified Sound Permits: outdoor amplified music requires a Special Event or annual Amplified Sound Permit coordinated through the Town Special Events Manager and Vail Police Records; review the [Colorado noise and curfew guide](/resources/colorado-event-noise-curfew-guide) when positioning speakers.",
        "Vail Fire contractor registration before tent or food-truck permits: before applying for an operational fire permit—required for tents/membrane structures over 400 sq ft, mobile food vehicles, or outdoor assemblies of 1,000+ people—the applicant or vendor must register as 'Fire Contractor Other' through Vail Community Development.",
        "Strict decor bans at Donovan Pavilion: no open flames (candles must sit inside containers with flames below the rim), no smoke or fog machines, no confetti, no sparklers, and no tape, nails or thumbtacks on walls. Helium balloons must be weighted so they don't reach vaulted ceilings.",
        "Ceiling drapery & disco-ball rules at Donovan Pavilion: hanging lanterns, drapery or twinkle lights from Pavilion beams requires pre-approval, added contract time for install/teardown, and renter-supplied ladders or lifts (the venue does not supply ladders for liability reasons). A disco ball may only hang from the beam nearest the Alcove Room, never on the patio.",
        "Public-event insurance at Town venues: Donovan Pavilion requires lessee liability insurance from a Colorado-authorized insurer whenever an event is open to the public rather than invitation-only; see the [Colorado event insurance guide](/resources/colorado-event-insurance-guide)."
      ],
      "disclaimer": "Town of Vail permit portals, Vail Fire checklists and Vail Recreation District facility policies can change between winter and summer seasons; confirm current forms directly with Town staff and your venue.",
      "closing": "For broader mountain and permit planning, read the [mountain high-altitude rental guide](/resources/colorado-mountain-high-altitude-event-rental-guide) and the [Colorado food vendor guide](/resources/colorado-event-food-vendor-guide)."
    },
    "checklist": {
      "heading": "Vail Rental & Permitting Readiness Steps",
      "intro": "Confirm these details with your venue coordinator and rental companies at least two months before your Vail event.",
      "items": [
        "Ask your tent supplier or mobile food vendor early if they are already registered as a 'Fire Contractor Other' with Vail Community Development—unregistered vendors add lead time.",
        "If booking Donovan Pavilion, check if your guest count exceeds 60 (triggering required outside catering), verify the caterer's free Town of Vail business registration, and book a TIPS-certified bartender.",
        "Request the Town's to-scale Vail Village or Lionshead base map if your event touches public plazas or streets so tent footprints, fire lanes and stage placement match staff expectations.",
        "For ceiling drapery or specialty lighting at Donovan Pavilion, reserve extra load-in/teardown hours on the venue contract and confirm your lighting vendor brings its own rated ladder or lift.",
        "Coordinate I-70 delivery timing and village dock or Ford Park parking access with your rental crew to avoid peak ski-season or weekend traffic bottlenecks."
      ]
    },
    "faqs": {
      "heading": "Vail Event Rental FAQs",
      "items": [
        {
          "question": "How far in advance do I need a Town of Vail Special Event Permit?",
          "answer": "The Town of Vail states that Special Event Permit applications should be submitted at least 45 days in advance on the dedicated portal, after first checking with the Special Events Manager for date conflicts and securing your venue."
        },
        {
          "question": "When does Vail Fire require a tent or outdoor assembly permit?",
          "answer": "Vail Fire & Emergency Services requires an operational permit for any commercial tent, air-supported membrane structure or temporary special event structure over 400 square feet, as well as for outdoor assembly events with 1,000 or more planned attendees and for mobile food preparation vehicles."
        },
        {
          "question": "What rental decor items are prohibited at Donovan Pavilion?",
          "answer": "Donovan Pavilion prohibits smoke and fog machines, confetti, sparklers, open flames (candles must sit below the rim of a container) and any tape, nails or thumbtacks on walls. Weighted helium balloons and pre-approved beam drapery are allowed if the renter supplies the lift or ladder."
        },
        {
          "question": "Can we self-cater a wedding or party at Donovan Pavilion?",
          "answer": "Only for groups of 60 people or fewer. Self-catering is not allowed for groups larger than 60, caterers new to the venue must obtain a free Town of Vail business registration, and alcohol service requires a TIPS-certified bartender."
        },
        {
          "question": "Do I need a separate permit for outdoor amplified music in Vail?",
          "answer": "Yes. Outdoor amplified sound in Vail requires an Amplified Sound Permit—either as part of a Special Event Permit Application or via an annual permit—handled through the Town Special Events Manager and Vail Police Records."
        }
      ]
    }
  },
  {
    "city": "Avon",
    "state": "Colorado",
    "stateCode": "CO",
    "slug": "avon-co",
    "county": "Eagle County",
    "nearbyCities": [
      "vail-co",
      "glenwood-springs-co",
      "frisco-co",
      "breckenridge-co",
      "eagle-co",
      "gypsum-co"
    ],
    "metaDescription": "Plan event rentals in Avon, CO: Harry A. Nottingham Park & Avon Pavilion venues, 50-guest park permit threshold, Chapter 5.24 outdoor sound curfews, and Eagle River Fire rules.",
    "heroSupportingCopy": "Compare event rental options for Avon, from pop-up canopies, lakeside banquet seating and portable stages to lighting, AV and restroom trailers for Nottingham Park concerts, weddings and community gatherings.",
    "heroTagline": "Harry A. Nottingham Park and the Avon Pavilion anchor most outdoor events in Avon—and Town rules draw clear lines at 50 guests, bounce houses, personal grills, and Chapter 5.24 outdoor amplified sound curfews.",
    "categoriesIntro": "Explore the rental categories Avon hosts use for lakeside receptions, amphitheater concerts, athletic tournaments and community festivals.",
    "localIntro": [
      "Avon sits just west of Vail in Eagle County, with Harry A. Nottingham Park and Nottingham Lake forming the town's central outdoor event hub. Event rental suppliers from across the Vail Valley, Roaring Fork Valley and Front Range commonly deliver into Avon; because travel charges, minimums and inventory vary by company, confirm delivery terms and availability directly with each provider.",
      "The Town of Avon's primary municipal event venues are Harry A. Nottingham Park, the Avon Performance Pavilion (which features a 25-by-45-foot performance stage sized for up to a 60-piece orchestra, the lakeside Terrace overlooking Nottingham Lake, and a connected green room that doubles as a small event kitchen), and the Pedestrian Mall & Possibilities Plaza. Event bookings start with the Town's Event Rental Inquiry Form reviewed by the Special Events Team.",
      "Avon's park and sound ordinances directly shape what you can rent and when you can run it. Town parks are open sunrise to sunset daily, and gatherings over 50 people, bounce houses or inflatables, vending, and motorized vehicles off designated areas all require special permit authorization. Personal grills are prohibited in Town parks, and park charcoal grills cannot be used during Eagle County Stage 2 Fire Restrictions. For DJs, bands or PA systems, Avon Municipal Code Chapter 5.24 requires an Amplified Sound Permit prior to any outdoor amplified sound beyond a small low-wattage personal speaker—with strict administrative cutoffs at 8:00 p.m. Sunday through Wednesday and 10:00 p.m. Thursday through Saturday at Nottingham Park and the Pavilion."
    ],
    "useCases": {
      "heading": "How Avon Venues Shape Rental Packages",
      "intro": "From the Avon Pavilion Terrace to a Nottingham Lake picnic lawn, plan around the venue's built-in footprint and sound rules.",
      "items": [
        {
          "title": "Avon Pavilion & Lakeside Terrace Receptions",
          "description": "With a 25' x 45' covered stage, green room kitchen and lakeside Terrace already on site, Pavilion hosts often focus rentals on round or farm banquet tables, upgraded chairs, ivory or color-matched linens, cocktail high-tops and accent lighting rather than hauling in a full main stage.",
          "categorySlug": "wedding-rentals"
        },
        {
          "title": "Nottingham Park Festivals & Community Concerts",
          "description": "Large lawn gatherings over 50 people require Special Events authorization and frequently pair weighted pop-up vendor canopies, perimeter fencing, supplemental restroom trailers and PA systems. Submit your Chapter 5.24 speaker-layout diagram early so sound projection stays within Town Manager administrative windows.",
          "categorySlug": "av-lighting-rentals"
        },
        {
          "title": "Family Reunions & Park Gatherings",
          "description": "Town park rules prohibit bounce houses without explicit authorization and bar personal grills altogether—and Eagle County Stage 2 restrictions shut down park charcoal grills too. Pair weighted canopies and folding seating with non-open-flame catering equipment; see the [Colorado fire restrictions guide](/resources/colorado-event-fire-restrictions-guide).",
          "categorySlug": "party-rentals"
        },
        {
          "title": "Pedestrian Mall & Possibilities Plaza Markets",
          "description": "Pop-up markets, art shows and seasonal activations on the Pedestrian Mall rely on weighted canopies (no ground staking on hardscape), folding display tables and compact power setups. Coordinate vehicle drop-off zones with Avon staff because motorized vehicles are barred off designated areas.",
          "categorySlug": "tent-rentals"
        }
      ]
    },
    "considerations": {
      "heading": "Avon Park Rules, Sound Curfews & Fire Code Compliance",
      "intro": "Confirm these Town of Avon and Eagle River Fire Protection District rules before booking sound gear, inflatables or large tents.",
      "items": [
        "50-person park threshold & sunrise-to-sunset hours: Town of Avon parks are open sunrise to sunset daily. Any group gathering exceeding 50 people requires approval through the Town's Culture, Arts & Special Events office.",
        "Bounce houses, vending & vehicle limits: setting up inflatables ('bounce houses'), selling goods or services, or driving motorized vehicles off designated areas is unlawful in Town parks without a special permit.",
        "Personal grills banned & Stage 2 charcoal cutoff: personal grills are not permitted in Avon parks. Park charcoal grills may only be used when fire restrictions allow and are prohibited during Eagle County Stage 2 Fire Restrictions.",
        "Avon Municipal Code Chapter 5.24 Amplified Sound Permit: required before operating outdoor amplified sound (other than small low-wattage personal devices that do not disturb others). The application requires a map showing speaker locations, projection direction and estimated projection distance.",
        "Strict administrative sound hours (Town Council required outside windows): the Town Manager may administratively approve outdoor amplified sound at Nottingham Park and Avon Pavilion from 9:00 a.m. to 8:00 p.m. Sun–Wed and 9:00 a.m. to 10:00 p.m. Thu–Sat (non-commercial zones: 9:00 a.m.–8:00 p.m.; commercial zones: 8:00 a.m.–10:00 p.m.). Anything outside those hours requires Avon Town Council approval.",
        "Eagle River Fire Protection District (2021 IFC): Eagle River Fire enforces the 2021 International Fire Code with local amendments; permitted temporary structures cannot begin installation prior to permit issuance without written fire-official authority and are subject to field inspection."
      ],
      "disclaimer": "Town of Avon park policies, Nottingham Park construction schedules and Eagle River Fire permit submittals are updated by local officials; verify current requirements with the Town Clerk, Special Events Team and Eagle River Fire before your event.",
      "closing": "Dive deeper into sound and altitude planning with the [Colorado noise and curfew guide](/resources/colorado-event-noise-curfew-guide) and the [mountain high-altitude rental guide](/resources/colorado-mountain-high-altitude-event-rental-guide)."
    },
    "checklist": {
      "heading": "Avon Event Rental Coordination Checklist",
      "intro": "Check off these local details before finalizing rental orders for Nottingham Park, the Pavilion or private Avon venues.",
      "items": [
        "Submit the Town of Avon Event Rental Inquiry Form early if your gathering exceeds 50 guests or uses the Avon Pavilion, Nottingham Park or Possibilities Plaza.",
        "Ask your DJ, band or AV provider for a speaker-placement sketch showing direction and projected reach so you can attach it to your Chapter 5.24 Amplified Sound Permit application.",
        "Schedule music end times inside Avon's administrative windows (8:00 p.m. Sun–Wed, 10:00 p.m. Thu–Sat at Nottingham Park) unless you have time to go before Town Council.",
        "Confirm with your rental crew how tables, chairs and canopies will roll from designated parking areas to the lawn without driving motorized vehicles onto park turf.",
        "Verify current Eagle County fire-restriction stage the week of your event if catering involves any outdoor cooking, and confirm any tent over IFC thresholds with Eagle River Fire before install."
      ]
    },
    "faqs": {
      "heading": "Avon Event Rental FAQs",
      "items": [
        {
          "question": "How late can outdoor amplified music play at Nottingham Park in Avon?",
          "answer": "Under Avon Municipal Code Chapter 5.24, the Town Manager can administratively approve outdoor amplified sound at Nottingham Park and the Avon Performance Pavilion from 9:00 a.m. to 8:00 p.m. Sunday through Wednesday and from 9:00 a.m. to 10:00 p.m. Thursday through Saturday. Later hours require Avon Town Council approval."
        },
        {
          "question": "At what group size do I need a permit in Avon Town parks?",
          "answer": "Town of Avon park rules prohibit gatherings of more than 50 people without authorization through the Culture, Arts & Special Events office."
        },
        {
          "question": "Can we rent a bounce house for a birthday party in an Avon park?",
          "answer": "Not without special permit authorization. Avon's park rules explicitly prohibit setting up inflatable devices ('bounce houses') in Town parks unless specifically approved by permit."
        },
        {
          "question": "Are personal grills allowed at Harry A. Nottingham Park?",
          "answer": "No. Personal grills are prohibited in Town of Avon parks, and the park's own charcoal grills may not be used during Eagle County Stage 2 Fire Restrictions."
        },
        {
          "question": "What does the Avon Pavilion include for receptions or concerts?",
          "answer": "The Town of Avon lists a 25' x 45' performance stage (large enough for a 60-piece orchestra), the Terrace overlooking Nottingham Lake, and a connected green room that also serves as a small kitchen for events."
        }
      ]
    }
  },
  {
    "city": "Breckenridge",
    "state": "Colorado",
    "stateCode": "CO",
    "slug": "breckenridge-co",
    "county": "Summit County",
    "nearbyCities": [
      "frisco-co",
      "vail-co",
      "avon-co",
      "dillon-co",
      "silverthorne-co"
    ],
    "metaDescription": "Plan event rentals in Breckenridge, CO: 90-day SEPA permits (150-day pre-app for Tier 2/3), Carter Park Pavilion rules, and Red, White & Blue Fire's 40-lb tent weight policy.",
    "heroSupportingCopy": "Compare event rental options for Breckenridge, from wind-weighted frame tents, farm tables and cross-back chairs to staging, dance floors and restroom trailers for high-alpine weddings, Carter Park gatherings and town festivals.",
    "heroTagline": "Breckenridge regulates outdoor entertainment events on both public and private property through a 90-day tiered SEPA process—and Red, White & Blue Fire enforces strict 40-pound suspended tent weights for Summit County's erratic mountain winds.",
    "categoriesIntro": "Explore the rental categories Breckenridge hosts book for high-altitude weddings, Carter Park receptions, multi-day festivals and corporate retreats.",
    "localIntro": [
      "Breckenridge sits at high elevation in Summit County, where unpredictable afternoon wind gusts, steep terrain and heavy tourist seasons make equipment anchoring and permit lead times critical. Event rental suppliers based in Summit County, the Vail Valley and the Denver metro area serve Breckenridge addresses; delivery fees, mountain-pass surcharges and minimum orders vary by company, so verify terms directly before reserving.",
      "The Town of Breckenridge's Special Events Permitting (SEPA) ordinance stands out because it applies to outdoor entertainment events on both public Town property and private property within Town limits (indoor private-property events are exempt, and First Amendment events follow a fee-exempt application path). Events are classified into Tier Zero (private, 1–150 people, one day on Town property with minimal impact), Tier One (public, 50–500 people, one day, minor impact), and larger Tier Two and Tier Three categories. Standard SEPA applications are due 90 to 365 days ahead—late filings under 90 days face increased fees and added conditions—while Tier Two and Tier Three events require a Pre-Application at least 150 days before the event, plus a Town of Breckenridge business license.",
      "For private celebrations and family gatherings, the Town's Carter Park Pavilion rents up to 12 months ahead in three blocks (8:00 a.m.–2:00 p.m., 3:00 p.m.–9:00 p.m., or 8:00 a.m.–9:00 p.m.), pairing an indoor pavilion (capacity 70, with 10 six-foot tables and 70 chairs) with an outdoor patio (capacity 55, with 10 six-foot tables). Notably, single-use plastic water bottles and plastic food service ware are prohibited at Carter Park. Wherever you set up a canopy or tent in the district, Red, White & Blue Fire Protection District enforces a detailed Tent, Canopy, and Special Event Structures Weight Policy requiring permanently sealed 40-pound weights per leg—suspended from the top corner—for tents up to 20' x 20'."
    ],
    "useCases": {
      "heading": "Breckenridge Event Formats & Equipment Priorities",
      "intro": "High-alpine gusts, single-use plastic bans and tiered Town permitting determine what belongs on your Breckenridge rental quote.",
      "items": [
        {
          "title": "Carter Park Pavilion Receptions & Reunions",
          "description": "Carter Park provides 10 six-foot tables and 70 chairs indoors plus 10 six-foot tables on the patio, so hosts commonly rent upgraded linens, glassware, reusable flatware and dishware (since single-use plastic water bottles and plastic food service ware are prohibited), plus lounge pieces or heaters for the patio.",
          "categorySlug": "table-chair-rentals"
        },
        {
          "title": "Wind-Rated Alpine Tents & Pop-Up Canopies",
          "description": "Red, White & Blue Fire warns that Summit County winds can turn an improperly weighted canopy into a hazard during setup, show hours or teardown. Confirm your rental provider supplies permanently sealed 40-pound weights per leg (or manufacturer-designed weight plates/sandbags) for canopies up to 20' x 20'—never cinder blocks, bricks, rocks, gym weights or loose water jugs.",
          "categorySlug": "tent-rentals"
        },
        {
          "title": "Multi-Day Mountain Festivals & Public Events",
          "description": "Tier One, Two and Three public events reviewed by the Breckenridge Events Committee and SEPA Review Group typically require perimeter fencing, portable stages, ADA-compliant restrooms and generator power. Build the 150-day Tier 2/3 Pre-Application and 90-day SEPA filing deadlines into your [Colorado rental booking timeline](/resources/colorado-event-rental-booking-timeline).",
          "categorySlug": "stage-rentals"
        },
        {
          "title": "Private Mountain-Home Weddings & Cocktail Hours",
          "description": "Because Breckenridge's SEPA rules can reach outdoor entertainment events on private property within Town limits, confirm early with the SEPA Administrator if a backyard or estate tent, band and lighting setup needs a permit—and pair warm lighting with [mountain high-altitude rental planning](/resources/colorado-mountain-high-altitude-event-rental-guide).",
          "categorySlug": "wedding-rentals"
        }
      ]
    },
    "considerations": {
      "heading": "Breckenridge SEPA Deadlines, Carter Park Rules & Fire Weight Standards",
      "intro": "Keep these verified Town of Breckenridge and Red, White & Blue Fire Protection District rules front and center when booking rentals.",
      "items": [
        "90-day SEPA & 150-day Pre-Application deadlines: SEPA applications must be filed 90 to 365 days ahead (under 90 days triggers late fees and added conditions). Tier Two and Tier Three events require a Pre-Application at least 150 days ahead, and applicants must hold or apply for a Town of Breckenridge business license.",
        "Outdoor private-property reach: unlike many towns, Breckenridge's Special Events Permitting applies to outdoor entertainment events on both public and private property within Town limits (indoor private-property events are exempt).",
        "Alcohol permit lead-time note: the Town's SEPA page states a Special Event Liquor License is required at least 30 days ahead for public alcohol sales (not required for private invitation-only events), while the Carter Park Pavilion policy sheet cites 90 days for public alcohol permits—confirm the earlier deadline with the Breckenridge Town Clerk if serving the public.",
        "Carter Park Pavilion capacities, fees & plastic ban: indoor capacity is 70 (10 six-foot tables, 70 chairs) and outdoor patio capacity is 55 (10 six-foot tables), rented in 8am–2pm, 3pm–9pm or 8am–9pm blocks. Published Town fees include a refundable $500 deposit and a $150 cleaning fee ($250 for 150+ guests), with full payment due at booking and 30-day cancellation for a full refund; single-use plastic water bottles and plastic food service ware are prohibited.",
        "Red, White & Blue Fire 40-lb suspended tent weight policy: canopies up to 20' x 20' must use 40-pound permanently sealed weights suspended from each top corner and secured to each leg (manufacturer-designed sandbags or weight plates are permitted). Bricks, cinder blocks, rocks, gym weights and water containers other than approved 55-gallon drums are prohibited.",
        "Setup & teardown wind discipline: Red, White & Blue Fire requires structures to be fully secured immediately upon setup and broken down immediately once weights are removed—never leave a canopy standing unweighted while loading trucks."
      ],
      "disclaimer": "Breckenridge SEPA tier fees, Carter Park resident/base rates and Red, White & Blue Fire tent checklists are updated by local agencies; verify current forms directly with the Breckenridge Tourism Office SEPA Administrator, Breckenridge Recreation and Red, White & Blue Fire.",
      "closing": "Pair these local rules with the [Colorado setup and teardown guide](/resources/colorado-event-rental-setup-teardown-rules) and the [Colorado special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide)."
    },
    "checklist": {
      "heading": "Breckenridge Event Rental Verification Steps",
      "intro": "Confirm these five local items with your rental company and Town staff before putting down deposits.",
      "items": [
        "Verify if your outdoor venue sits inside Breckenridge Town limits and which SEPA tier applies—start 150+ days out for Tier 2/3 or 90+ days out for Tier 0/1.",
        "Require your tent or canopy vendor to confirm compliance with Red, White & Blue Fire's 40-lb suspended weight rule (no cinder blocks, bricks or unapproved water jugs).",
        "If hosting at Carter Park Pavilion, order real glassware, ceramic plates or compostable alternatives instead of single-use plastic bottles and plastic service ware.",
        "Remember that Carter Park keys are picked up at the Breckenridge Recreation Center only after both your contract and any required special event permit are finalized.",
        "Plan a rain-and-wind contingency with sidewalls and weighted anchoring for afternoon Summit County storms, and confirm truck access for snow or steep grades in shoulder seasons."
      ]
    },
    "faqs": {
      "heading": "Breckenridge Event Rental FAQs",
      "items": [
        {
          "question": "How far ahead do I need a Special Event Permit in Breckenridge?",
          "answer": "Standard SEPA applications are due 90 to 365 days before the event (late applications under 90 days incur higher fees and extra requirements). Tier Two and Tier Three events also require a Pre-Application at least 150 days ahead."
        },
        {
          "question": "Does Breckenridge require a permit for an outdoor event on private property?",
          "answer": "It can. The Town of Breckenridge states that its Special Events Permitting applies to outdoor entertainment events on both public and private property within Town limits, while indoor private-property events are exempt."
        },
        {
          "question": "What tent weights does Red, White & Blue Fire require in Breckenridge?",
          "answer": "For tents and canopies up to 20' x 20', Red, White & Blue Fire requires 40-pound permanently sealed weights suspended from each top corner and secured to each leg (or manufacturer-designed sandbags/weight plates). Cinder blocks, bricks, rocks, gym weights and loose water jugs are prohibited."
        },
        {
          "question": "What tables, chairs and rules come with Carter Park Pavilion?",
          "answer": "Carter Park's indoor pavilion holds 70 people (with 10 six-foot tables and 70 chairs) and the outdoor patio holds 55 people (with 10 six-foot tables). Single-use plastic water bottles and plastic food service ware are prohibited, and bookings require a $500 refundable deposit plus a $150 or $250 cleaning fee."
        },
        {
          "question": "When should canopies be weighted during setup and teardown in Breckenridge?",
          "answer": "Immediately. Red, White & Blue Fire's policy notes canopies are most vulnerable during setup and breakdown, requiring structures to be fully weighted as soon as they go up and dismantled immediately once weights come off."
        }
      ]
    }
  },
  {
    "city": "Frisco",
    "state": "Colorado",
    "stateCode": "CO",
    "slug": "frisco-co",
    "county": "Summit County",
    "nearbyCities": [
      "breckenridge-co",
      "vail-co",
      "avon-co",
      "dillon-co",
      "silverthorne-co"
    ],
    "metaDescription": "Plan event rentals in Frisco, CO: Historic Park & Frisco Bay Marina reservations, weight-only turf rules (no stakes or vehicles on grass), and 45-day Special Event Permits.",
    "heroSupportingCopy": "Compare event rental options for Frisco, from weighted frame tents, banquet seating and ceremony chairs to portable staging, lighting and restrooms for Dillon Reservoir weddings, Historic Park gatherings and Main Street festivals.",
    "heroTagline": "Frisco's parks and lakeside venues prohibit ground stakes, glass containers and vehicles on turf—and outdoor public events for 50 or more people require a 45-day Town Special Event Permit plus multi-agency checks around Dillon Reservoir.",
    "categoriesIntro": "Explore the rental categories Frisco hosts use for lakeside ceremonies, Historic Park receptions, marina parties and Summit County festivals.",
    "localIntro": [
      "Frisco sits right off I-70 on the western shore of Dillon Reservoir in Summit County, making it a central gathering spot for mountain weddings, lakeside receptions and community festivals. Rental companies operating in Summit County, Eagle County and the Front Range frequently deliver to Frisco; delivery minimums, mountain travel fees and setup policies vary by provider, so confirm them directly before reserving.",
      "The Town of Frisco rents distinctive municipal venues through its Recreation and Events team, including the Frisco Historic Park Log Chapel and Gazebo, the Frisco Bay Marina's Frisco Bay Landing Flexible Space (with the Lighthouse Lawn amenity), and Town parks—while the Old Community Center Building at 110 South 3rd Avenue is booked separately through SOS Outreach. Reservation request forms take 5 to 10 business days for initial staff response and are confirmed once you sign the contract and submit the security deposit; note that most Town parks and facilities are unavailable for rental on major holidays such as Memorial Day, the 4th of July and Labor Day.",
      "For outdoor public entertainment events expecting 50 or more people on Town property, Frisco requires a Special Event Permit submitted at least 45 days before the event—though Town staff recommend scheduling a concept call six to twelve months ahead, and Main Street closures require Frisco Town Council approval (typically reviewed each January). Special events on private property run through Community Development instead. Because Frisco is bordered by Dillon Reservoir, public lands, Summit County recreation paths and Highway 9, larger events may also require coordination with the Dillon Reservoir Recreation Committee (DRReC), the U.S. Forest Service, Summit County or CDOT, along with Summit Fire & EMS for fire-code review."
    ],
    "useCases": {
      "heading": "Frisco Venues & Rental Setup Realities",
      "intro": "Lakeside wind off Dillon Reservoir, historic-park turf protection and parking-lot load-ins define how rentals work in Frisco.",
      "items": [
        {
          "title": "Frisco Bay Marina & Lighthouse Lawn Receptions",
          "description": "Lakeside receptions at Frisco Bay Landing and the Lighthouse Lawn pair weighted frame tents or canopies with round banquet tables, folding chairs and warm evening lighting. Because stakes and tent pegs are banned on Town property and afternoon gusts sweep across Dillon Reservoir, specify heavy commercial leg weights and sidewalls.",
          "categorySlug": "wedding-rentals"
        },
        {
          "title": "Frisco Historic Park Log Chapel & Gazebo Ceremonies",
          "description": "Intimate ceremonies at the Historic Log Chapel and Gazebo often need ceremony seating, small PA systems, cocktail tables and linen packages. Remember that vehicles must stay off turf and landscaping—all rental gear must unload from the parking lot on hand carts.",
          "categorySlug": "table-chair-rentals"
        },
        {
          "title": "Main Street & Town Park Public Festivals (50+ Guests)",
          "description": "Public outdoor events for 50 or more attendees on Town property require a 45-day Special Event Permit and frequently combine vendor canopies, portable stages, barricades and restroom trailers. If your event touches Main Street, plan ahead for Town Council's January closure review.",
          "categorySlug": "stage-rentals"
        },
        {
          "title": "Park Picnics & Non-Glass Catering Setups",
          "description": "Frisco park rules prohibit glass containers and limit unpermitted park alcohol to fermented malt beverages under state law (third-party public alcohol service requires a Special Event Liquor Permit). Order shatterproof drinkware, weighted canopies and self-contained catering tables that roll cleanly from parking lots.",
          "categorySlug": "party-rentals"
        }
      ]
    },
    "considerations": {
      "heading": "Frisco Park Rules, Special Event Deadlines & Multi-Agency Checks",
      "intro": "Verify these Town of Frisco rules and neighboring agency jurisdictions before signing rental contracts.",
      "items": [
        "No stakes, tent pegs or ground signs—weights required: Town of Frisco park rules prohibit driving any stakes, tent pegs or sign posts into the ground; all tents, canopies and signs must be secured with weights.",
        "Vehicles off turf & parking-lot unloading only: rental trucks and caterer vans cannot drive onto grass or landscaping. Confirm your rental crew brings wheeled carts and factors carry distance into delivery labor.",
        "Park hours, glass ban & alcohol limits: Town parks operate 6:00 a.m. to 10:00 p.m., glass containers are prohibited, and state law bars alcoholic beverages other than fermented malt beverages in parks unless permitted. Publicly supplying or selling alcohol at a special event requires a Special Event Liquor Permit.",
        "Holiday blackouts & 5–10 business-day booking review: most Town-owned parks and facilities cannot be rented on Memorial Day, 4th of July or Labor Day. Initial reservation inquiries take 5 to 10 business days to review, and dates aren't held until the signed contract and security deposit are received.",
        "45-day Special Event Permit & separate private-property desk: outdoor public entertainment events of 50+ people on Town property require a Special Event Permit filed at least 45 days ahead through Recreation & Events (6–12 months advance discussion recommended). Private-property special events are permitted through Community Development.",
        "Multi-agency coordination around Dillon Reservoir & Hwy 9: events near the shoreline, rec paths, forest land or Highway 9 may also involve the Dillon Reservoir Recreation Committee (DRReC), U.S. Forest Service, Summit County, CDOT and Summit Fire & EMS."
      ],
      "disclaimer": "Town of Frisco park capacities, Marina reservation forms and Summit Fire & EMS permit procedures are set by local officials; confirm current requirements directly with Frisco Recreation & Events before locking in equipment.",
      "closing": "For wind-anchoring, sound and load-in tips, see the [mountain high-altitude rental guide](/resources/colorado-mountain-high-altitude-event-rental-guide) and the [Colorado setup and teardown guide](/resources/colorado-event-rental-setup-teardown-rules)."
    },
    "checklist": {
      "heading": "Frisco Event Rental Planning Checklist",
      "intro": "Run through these local checks with your venue contact and rental providers before confirming your order.",
      "items": [
        "Submit your Frisco park or Marina reservation inquiry early—allow 5 to 10 business days for staff response, and avoid major holiday weekends when most Town venues are unavailable.",
        "Tell your tent and canopy vendor upfront that Frisco prohibits ground stakes and tent pegs so they quote commercial ballast weights sized for Dillon Reservoir winds.",
        "Confirm carry distance from the nearest parking lot to your ceremony or reception lawn, since delivery trucks cannot drive onto turf or landscaping.",
        "Swap glass stemware and bottles for shatterproof drinkware if hosting in a Town park, where glass containers are prohibited.",
        "If expecting 50+ public attendees, file your Special Event Permit at least 45 days out and ask Town staff whether DRReC, Summit County, USFS, CDOT or Summit Fire & EMS sign-off is needed."
      ]
    },
    "faqs": {
      "heading": "Frisco Event Rental FAQs",
      "items": [
        {
          "question": "Can we stake a tent into the grass at a Frisco Town park?",
          "answer": "No. Town of Frisco park rules explicitly prohibit placing stakes, tent pegs or signs in the ground; weights must be used to secure all tents and signs."
        },
        {
          "question": "Can rental delivery trucks drive onto the lawn to unload in Frisco parks?",
          "answer": "No. Vehicles must stay off turf and landscaping in Town of Frisco parks and unload from the parking lot."
        },
        {
          "question": "When does a Frisco park gathering need a Special Event Permit?",
          "answer": "Any outdoor event on Town of Frisco property that is open to the public for entertainment with 50 or more attendees requires a Special Event Permit, submitted at least 45 days before the event."
        },
        {
          "question": "Are glass containers or full bars allowed in Frisco parks?",
          "answer": "Glass containers are prohibited in Town parks. State law restricts park alcohol to fermented malt beverages unless permitted, and third-party organizers selling or supplying alcohol at a special event must obtain a Special Event Liquor Permit."
        },
        {
          "question": "Can we reserve a Frisco park or Marina space on a summer holiday weekend?",
          "answer": "Usually not. The Town of Frisco notes that most Town-owned parks and facilities are not available for rental on major holidays including Memorial Day, the 4th of July and Labor Day."
        }
      ]
    }
  },
  {
    "city": "Dillon",
    "state": "Colorado",
    "stateCode": "CO",
    "slug": "dillon-co",
    "county": "Summit County",
    "nearbyCities": [
      "frisco-co",
      "silverthorne-co",
      "breckenridge-co"
    ],
    "metaDescription": "Plan Dillon, CO event rentals: the Marina Park Pavilion's May-September season and 90-person cap, 60-day Special Event Permits and Summit Fire tent rules.",
    "heroSupportingCopy": "Compare event rental options for Dillon, from weighted canopies, banquet tables and chairs to lighting, staging and portable restrooms for Marina Park Pavilion parties, reservoir-side ceremonies and Town events.",
    "heroTagline": "Dillon's Marina Park Pavilion takes reservations only from May through September and holds 90 people. Any event open to the public on Town property needs a Special Event Permit filed 60 days ahead.",
    "categoriesIntro": "Explore the rental categories Dillon hosts use for pavilion receptions, reservoir-side ceremonies, reunions and Town-permitted community events.",
    "localIntro": [
      "Dillon sits on the north shore of Dillon Reservoir in Summit County, where the Town runs Marina Park, the Marina Park Pavilion and the Dillon Amphitheater. Rental companies based elsewhere in Summit County or along I-70 may deliver to Dillon addresses, but service areas, mountain delivery fees and setup terms are set by each company, so confirm them before you book.",
      "The Town's main private-event space is the Marina Park Pavilion. It can be reserved for full or half days from May 1 to September 30, holds a maximum of 90 people, and has four 4-plex electrical outlets, charcoal grills and ADA restrooms. Reservations for each season open in early May at 9 a.m. on a first-come, first-served basis (the Town lists May 3, 2027 for next season), are booked through the Amilia system and are non-refundable. The pavilion isn't rented on Memorial Day, July 4, Labor Day or any day with a concert at the Dillon Amphitheater, and from October through April it stays open to the public without reservations. The Town also notes that park water may be off before late May and after early September.",
      "A wedding, reunion or birthday at the pavilion doesn't need a Special Event Permit unless alcohol will be sold or the event disrupts traffic or public rights-of-way. Anything open to the public on Town property does, as do paid-participation events, fundraisers and commercial filming. The application goes to the Events and Recreation Department at least 60 days before the event, and Police, Public Works and Administration review it. The Town asks applicants to think through amplified sound, activity after 10 p.m., alcohol and food service, temporary tents, portable restrooms, parking, road closures and access to power before applying.",
      "Other agencies can be involved. The Town lists the Dillon Reservoir Recreation Committee, the U.S. Forest Service, CDOT, Colorado State Patrol, county environmental health for food and drink, Summit County government and the fire department for tents, open flames and fireworks. Summit Fire & EMS lists Dillon in its service area, and its 2026 Tent & Event Checklist asks for a site map showing tent sizes, exits, emergency access, generators and heaters, plus at least 40 pounds of weight on every tent and canopy leg."
    ],
    "useCases": {
      "heading": "Dillon Event Setups and the Rules Behind Them",
      "intro": "How Town rules shape common Dillon rental orders.",
      "items": [
        {
          "title": "Marina Park Pavilion Receptions",
          "description": "With a 90-person cap and outlets under the roof, the pavilion suits receptions and rehearsal dinners that need linens, centerpieces, string lighting and a few extra tables. Vehicles aren't allowed in the park, so rentals have to be carried or carted in from the lot. The Town recommends a full-day booking when setup is extensive.",
          "categorySlug": "wedding-rentals"
        },
        {
          "title": "Reunions and Birthday Cookouts",
          "description": "Pavilion parties can use the built-in charcoal grills when fire restrictions allow, but personal grills aren't permitted under the pavilion and food trucks aren't allowed there. Extra folding tables, chairs and shade canopies fill out the picnic tables. The [park pavilion guide](/resources/colorado-park-pavilion-reservation-guide) covers common gap-filling rentals.",
          "categorySlug": "table-chair-rentals"
        },
        {
          "title": "Public Festivals and Fundraisers",
          "description": "Events open to the public, ticketed or collecting donations run through the 60-day Special Event Permit. Orders often add a stage, vendor canopies, barricades and restrooms, and each piece feeds into the Town's review of sound, power, parking and road closures.",
          "categorySlug": "stage-rentals"
        },
        {
          "title": "Sound Near the Amphitheater",
          "description": "Summer concerts at the Dillon Amphitheater bring traffic, paid parking and higher noise around Marina Park. If your event needs amplified sound or runs past 10 p.m., raise it in the permit application, and read the [noise and curfew guide](/resources/colorado-event-noise-curfew-guide) before booking speakers.",
          "categorySlug": "av-lighting-rentals"
        },
        {
          "title": "Restrooms at a Shared Site",
          "description": "The pavilion's restrooms are shared with the park, marina and amphitheater, and the Town says the pavilion may not suit a private, intimate event. Portable restrooms are one of the items the Town asks public-event applicants to plan for.",
          "categorySlug": "restroom-trailer-rentals"
        },
        {
          "title": "Small Ceremonies at Sapphire Point",
          "description": "Sapphire Point is run by the U.S. Forest Service, not the Town. Dillon's FAQ describes it as a non-exclusive day-use area for small events of up to 35 people and says weddings there need a Forest Service permit. See the [national forest wedding and event permit guide](/resources/colorado-national-forest-wedding-event-permit-guide) before ordering chairs or an arch."
        }
      ]
    },
    "considerations": {
      "heading": "Dillon Rules to Check Before You Order",
      "intro": "Confirm these Town of Dillon and Summit Fire & EMS details before signing a rental contract.",
      "items": [
        "Pavilion season: reservations run May 1 to September 30 only, open each May at 9 a.m., and are non-refundable. Holidays and Amphitheater concert days are blocked.",
        "Capacity and power: the Marina Park Pavilion holds 90 people and has four 4-plex outlets. Ask your rental company about power draw before adding heaters, lighting or AV.",
        "Park access: no vehicles in the park, no food trucks at the pavilion and no personal grills under it. Parks are day-use only, from sunrise to one hour after sunset.",
        "Special Event Permit: due at least 60 days ahead for anything open to the public on Town property, fundraisers, paid events and commercial filming. A private pavilion event needs one only for alcohol sales or traffic impacts.",
        "Summit Fire & EMS tent and event plans: a site map with every tent's square footage and use, exits, emergency access, generators, heaters and extinguishers; 40 pounds of weight per tent or canopy leg; and crowd managers once attendance reaches 500 (unfenced outdoor events under 1,000 are exempt).",
        "Drones and off-limits sites: drone use needs a Town UAV permit, and the Town doesn't rent Point Dillon for events."
      ],
      "disclaimer": "Reservation dates, fees and agency requirements are set by the Town of Dillon and Summit Fire & EMS and can change by season. The Town's permit page still names Lake Dillon Fire Rescue for tent review; Summit Fire & EMS lists Dillon in its service area. Confirm current details with the Events and Recreation Department before you book.",
      "closing": "For anchoring at altitude, see the [mountain high-altitude rental guide](/resources/colorado-mountain-high-altitude-event-rental-guide). For reservation seasons across Summit, Eagle and Pitkin County towns, see the [mountain town booking season guide](/resources/colorado-mountain-town-venue-booking-season-guide)."
    },
    "checklist": {
      "heading": "Dillon Event Rental Checklist",
      "intro": "Work through these before you confirm an order.",
      "items": [
        "Note the pavilion's opening day and time for your season, and set up an Amilia account before reservations open.",
        "Check the Dillon Amphitheater calendar so your date doesn't land on a concert day, when the pavilion can't be reserved and nearby parking is paid.",
        "Book a full day instead of a half day if tables, linens and décor need a long setup.",
        "Ask the rental company how equipment will get from the parking lot to the pavilion, since vehicles can't enter the park.",
        "If the event is public or sells alcohol, file the Special Event Permit 60 days out and add Summit Fire & EMS tent plans to the timeline.",
        "For dates before late May or after early September, confirm whether park water is on before planning catering or handwashing."
      ]
    },
    "faqs": {
      "heading": "Dillon Event Rental FAQs",
      "items": [
        {
          "question": "Can I reserve the Marina Park Pavilion in October?",
          "answer": "No. Reservations are available only from May 1 to September 30. From October 1 to April 30 the pavilion stays free and open to the public on a first-come, first-served basis."
        },
        {
          "question": "Does a private wedding at the pavilion need a Special Event Permit?",
          "answer": "Usually not. The Town requires a Marina Park Pavilion reservation application, and a Special Event Permit only if you plan to sell alcohol or expect to disrupt traffic or public rights-of-way."
        },
        {
          "question": "How many guests can the Marina Park Pavilion hold?",
          "answer": "The Town lists a maximum capacity of 90 people."
        },
        {
          "question": "Can a food truck cater at the pavilion?",
          "answer": "No. The Town says food trucks aren't allowed at the Marina Park Pavilion, and personal grills aren't allowed under it. The built-in charcoal grills can be used when fire restrictions permit."
        },
        {
          "question": "Can we hold a ceremony at Sapphire Point?",
          "answer": "Sapphire Point is operated by the U.S. Forest Service, not the Town. Dillon says it's a non-exclusive day-use area for small events of up to 35 people and that weddings there need a valid Forest Service permit."
        }
      ]
    }
  },
  {
    "city": "Silverthorne",
    "state": "Colorado",
    "stateCode": "CO",
    "slug": "silverthorne-co",
    "county": "Summit County",
    "nearbyCities": [
      "dillon-co",
      "frisco-co",
      "breckenridge-co"
    ],
    "metaDescription": "Plan Silverthorne, CO event rentals: Silverthorne Pavilion capacity and décor rules, 20-person park pavilions, 50-person Special Event Permits and Summit Fire tent checklists.",
    "heroSupportingCopy": "Compare event rental options for Silverthorne, from outdoor ceremony chairs, arches and lighting to canopies, staging and restrooms for Pavilion weddings, Blue River park parties and Town-permitted events.",
    "heroTagline": "The Town-run Silverthorne Pavilion supplies indoor tables and chairs but not outdoor ceremony seating, and the Town's park pavilions cap groups at 20. Outdoor events of 50 or more on Town property need a Special Event Permit.",
    "categoriesIntro": "Explore the rental categories Silverthorne hosts use for Pavilion weddings, small park pavilion parties, riverside gatherings and permitted community events.",
    "localIntro": [
      "Silverthorne sits along the Blue River and I-70 at the north end of Summit County. Event rental companies serving Summit County may deliver here; delivery areas, mountain travel charges and setup policies vary by provider, so confirm them directly.",
      "The Town operates the Silverthorne Pavilion at 400 Blue River Parkway, a wedding and event venue that holds one event per day. The venue lists a seated capacity of 275 guests and an outdoor ceremony site that seats about 175. Its package includes a 10-hour rental, use and setup of the indoor tables and chairs, a prep kitchen, basic indoor sound and an outdoor patio with a fireplace, but the venue says it doesn't provide outdoor ceremony seating and refers couples to rental companies. Glitter and rice aren't allowed, nothing can be tacked, nailed or taped to the walls, and there are no required vendors. Dogs are welcome at the outdoor ceremony site and on the patio but not inside.",
      "Town parks offer smaller options. Pavilions and warming huts at Rainbow Park, Trent Park and Maryland Creek Park, plus North Pond Park on Fridays and Saturdays, can be reserved April through October, between one week and three months ahead, and each rental is capped at 20 people. Amenities differ by site: some have power and others have none, some let you bring your own grill with a catch pan, and beer or wine is allowed only with a signed alcohol policy for up to two hours. Glass is prohibited.",
      "Larger outdoor events need a Special Event Permit when they're on Town property and expected to draw 50 or more people. The Town says amplified sound, activity after 10 p.m., alcohol and food, vendor sales, temporary tents and signage, portable restrooms and extra street parking can also trigger one. Summit Fire & EMS, which issues permits with Silverthorne's community development department, uses a 2026 Tent & Event Checklist that calls for a site map, 40 pounds of weight on each tent and canopy leg, and fire extinguishers mounted every 75 feet."
    ],
    "useCases": {
      "heading": "Silverthorne Venues and What to Rent",
      "intro": "What the Town supplies, and what usually comes from a rental company.",
      "items": [
        {
          "title": "Outdoor Ceremonies at the Pavilion",
          "description": "Because the Pavilion doesn't supply outdoor ceremony seating, couples using the outdoor site (about 175 seated) typically rent ceremony chairs, an arch or backdrop and aisle décor. Skip glitter and rice, which the venue prohibits.",
          "categorySlug": "wedding-rentals"
        },
        {
          "title": "Pavilion Receptions with Added Lighting",
          "description": "Indoor tables, chairs and basic sound come with the venue, so outside rentals tend to be uplighting, specialty linens or DJ equipment. Ask the Pavilion about its own optional add-ons first so nothing gets double-booked, and plan freestanding décor, since walls can't take tacks, nails or tape.",
          "categorySlug": "av-lighting-rentals"
        },
        {
          "title": "Small Park Pavilion Parties",
          "description": "Park pavilion bookings top out at 20 people, so a couple of folding tables, chairs and a canopy usually cover it. Find out if your pavilion has power before ordering anything that plugs in.",
          "categorySlug": "table-chair-rentals"
        },
        {
          "title": "Permitted Community Events",
          "description": "Outdoor events of 50 or more on Town property need a Special Event Permit, and stages, vendor canopies, sound and portable restrooms are all part of the Town's review. Summit Fire & EMS wants every tent on the site map with its size and use.",
          "categorySlug": "stage-rentals"
        },
        {
          "title": "House Parties That Spill Into the Street",
          "description": "When guests will park on Town right-of-way, the Silverthorne Police Department issues residential parking permits for short-term functions on weekdays between 8 a.m. and 5 p.m. Vehicles must park off-pavement, on the same side of the street and facing the same direction.",
          "categorySlug": "party-rentals"
        },
        {
          "title": "Catering Tents and Food Trucks",
          "description": "Summit Fire & EMS requires cooking vendors to carry a 2A:10BC extinguisher, plus a Class K unit when cooking produces grease-laden vapors, and mobile food vendors must show a current report or QR code from the state's mobile vehicle system. The [food vendor guide](/resources/colorado-event-food-vendor-guide) covers health permits.",
          "categorySlug": "tent-rentals"
        }
      ]
    },
    "considerations": {
      "heading": "Silverthorne Rules to Confirm",
      "intro": "Check these Town and fire district details before you sign with a rental company.",
      "items": [
        "One event per day at the Silverthorne Pavilion. A date hold needs no deposit, but if another party challenges it you have 48 hours to sign and pay or release the date.",
        "Park pavilions: 20-person cap on every rental, April through October, booked one week to three months ahead, with a full refund only when you cancel at least a week out.",
        "Park alcohol: beer or wine only, with a signed alcohol policy, for a maximum of two hours. Glass is strictly prohibited.",
        "Special Event Permit for outdoor events of 50 or more people on Town property. Public forums at Town facilities, parks or rights-of-way may need one when more than 25 people are expected.",
        "Summit Fire & EMS checklist: tent square footage and uses, entrances and exits, emergency vehicle access, generator and heater locations; 40 pounds per tent or canopy leg; crowd managers at 500 or more (unfenced outdoor events under 1,000 are exempt).",
        "Signs and parking: event signage is approved through the Special Event Permit rather than a banner permit, and there's no overnight parking on Town property."
      ],
      "disclaimer": "Venue inclusions, park amenities and permit triggers come from the Town of Silverthorne and Summit Fire & EMS and can change. Confirm current details with the Town before you book.",
      "closing": "For seating counts and layouts, see [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need). For permit triggers across Colorado, see the [special event permit guide](/resources/colorado-special-event-permit-guide)."
    },
    "checklist": {
      "heading": "Silverthorne Event Rental Checklist",
      "intro": "Run through these with the venue and your rental providers.",
      "items": [
        "Decide whether the ceremony is indoors or at the outdoor site; only the outdoor site needs rented ceremony seating.",
        "Ask the Pavilion team which add-ons it supplies before ordering lighting or a PA elsewhere.",
        "Choose freestanding backdrops and signs, since nothing can be tacked, nailed or taped to the walls.",
        "For a park party, pick a pavilion with power if you need it and keep the group to 20.",
        "If 50 or more people will attend an outdoor event on Town property, start the Special Event Permit and Summit Fire & EMS tent plans early.",
        "Give your tent provider Summit Fire's 40-pound-per-leg requirement when you ask for a quote."
      ]
    },
    "faqs": {
      "heading": "Silverthorne Event Rental FAQs",
      "items": [
        {
          "question": "Does the Silverthorne Pavilion provide chairs for an outdoor ceremony?",
          "answer": "No. The venue says it doesn't provide outdoor ceremony seating and refers couples to rental companies. Indoor tables and chairs, and their setup, are included."
        },
        {
          "question": "How many guests fit at the Silverthorne Pavilion?",
          "answer": "The venue lists 275 guests for a seated event and about 175 seated at the outdoor ceremony site."
        },
        {
          "question": "Can I reserve a Silverthorne park pavilion for 40 people?",
          "answer": "Not as a standard pavilion rental. The Town caps park pavilion reservations at 20 people."
        },
        {
          "question": "Can we serve wine at a park pavilion?",
          "answer": "Beer or wine is allowed only with a signed alcohol policy, for a maximum of two hours, and glass is strictly prohibited."
        },
        {
          "question": "When does Silverthorne require a Special Event Permit?",
          "answer": "For outdoor events on Town property with an estimated attendance of 50 or more. Amplified sound, events past 10 p.m., alcohol, vendor sales, temporary tents, portable restrooms and extra street parking can also require one."
        }
      ]
    }
  },
  {
    "city": "Eagle",
    "state": "Colorado",
    "stateCode": "CO",
    "slug": "eagle-co",
    "county": "Eagle County",
    "nearbyCities": [
      "gypsum-co",
      "avon-co",
      "vail-co"
    ],
    "metaDescription": "Plan Eagle, CO event rentals: what the Brush Creek Pavilion includes, residency-based booking windows, insurance rules and when a Town Special Event Permit applies.",
    "heroSupportingCopy": "Compare event rental options for Eagle, from extra tables, linens and lighting to tents, dance floors and restrooms for Brush Creek Pavilion receptions, barn-stage parties and Town events.",
    "heroTagline": "Eagle's Brush Creek Pavilion comes with 160 chairs and 19 round tables, so many orders start with what's missing. Elsewhere on Town property, a Special Event Permit applies at 200 people or with alcohol, amplified sound, street closures or multiple vendors.",
    "categoriesIntro": "Explore the rental categories Eagle hosts use for pavilion weddings, barn-stage parties, lawn gatherings and Town-permitted community events.",
    "localIntro": [
      "Eagle sits in the Eagle River valley west of Avon and Vail. Rental companies across Eagle County and the Roaring Fork Valley may deliver to Eagle; delivery zones, travel charges and setup terms vary by provider, so confirm them directly.",
      "The Town built the Brush Creek Pavilion and Studio at 909 Capitol Street in 2000, and the adjacent barn and lawn give it an outdoor setting the Town says works nearly any time of year. The Town's equipment list for the Pavilion includes 160 folding chairs, 19 six-foot round tables, six rectangular tables, a catering kitchen with a warming oven, and an audio system with four speakers, three microphones and a projector screen. The Studio has 40 chairs and four tables. A Barn Stage is available with a Pavilion rental, and the lawn can be added to either space.",
      "Booking starts with a request on the Town's online calendar. Once it's approved, you finish the application and pay the deposit, which the Town wants within 48 hours of the inquiry. Eagle residents can book a year ahead and non-residents six months ahead, the lessee must be at least 21, and the rental fee is due two weeks before the event. Check-in is 8 a.m. on the event day and check-out is 8 a.m. the next morning, when staff do a final inspection. Liability insurance of $1,000,000 naming the Town as an additional insured is required, liquor liability is added when alcohol is served, and the Town asks renters to confirm that caterers carry their own coverage.",
      "Events elsewhere on Town property go through the special event process. A permit is required for any event with 200 or more people, alcohol, street closures, amplified sound, multiple vendors or a significant community impact, and the application is due 60 days ahead. Organizers must carry insurance naming the Town, contact the Town Clerk at least 45 days ahead about alcohol, and follow Eagle County's mobile vendor rules when vendors are involved."
    ],
    "useCases": {
      "heading": "Eagle Event Setups and What to Add",
      "intro": "Start from what the Town provides, then rent the difference.",
      "items": [
        {
          "title": "Brush Creek Pavilion Weddings",
          "description": "With 160 chairs and 19 rounds on site, a larger wedding needs extra seating and tables, and most couples add linens, centerpieces and lighting. The Town publishes a floor plan and a to-scale planning sheet, which helps when sizing an order alongside [how many tables and chairs you need](/resources/how-many-tables-and-chairs-do-i-need).",
          "categorySlug": "wedding-rentals"
        },
        {
          "title": "Barn Stage and Lawn Parties",
          "description": "The Barn Stage comes with a Pavilion rental, so bands and toasts often move outside. Lawn events commonly add canopies, a dance floor and outdoor lighting.",
          "categorySlug": "dance-floor-rentals"
        },
        {
          "title": "Showers and Small Gatherings in the Studio",
          "description": "The Studio's 40 chairs and four tables suit showers, meetings and small celebrations. Cocktail tables, linens and a drink station are the usual add-ons.",
          "categorySlug": "table-chair-rentals"
        },
        {
          "title": "Catered Dinners",
          "description": "The Pavilion's catering kitchen has a warming oven with six pans, refrigeration, a dishwasher and a pass-through window, so caterers often bring their own chafers and service gear. Confirm your caterer's insurance; the Town says that otherwise the coverage falls to the renter.",
          "categorySlug": "party-rentals"
        },
        {
          "title": "Community Festivals on Town Property",
          "description": "Events with 200 or more people, several vendors or street closures run through the 60-day special event permit, and vendor tents, restrooms, barricades and staging all belong in the plan. See the [special event permit guide](/resources/colorado-special-event-permit-guide).",
          "categorySlug": "tent-rentals"
        },
        {
          "title": "Grills and Heaters During Fire Restrictions",
          "description": "Eagle posts Stage 1 and Stage 2 fire restrictions. Stage 2 prohibits open flames outdoors, including charcoal grills and BBQs, while Stage 1 still allows gas-fueled stoves and heating devices. Check the current stage before renting grills or patio heaters, and see the [fire restrictions guide](/resources/colorado-event-fire-restrictions-guide)."
        }
      ]
    },
    "considerations": {
      "heading": "Eagle Rules to Confirm",
      "intro": "Check these Town of Eagle details before you lock in rentals.",
      "items": [
        "Booking window: up to one year ahead for Eagle residents with proof of residency, six months for non-residents. Dates marked Busy on the calendar aren't available.",
        "Payments: deposit within 48 hours of the inquiry, rental fee two weeks before the event, and a lessee who is 21 or older.",
        "Insurance: $1,000,000 in liability coverage naming the Town of Eagle as an additional insured, plus liquor liability when alcohol is served. The Town offers coverage forms and rates, or you can use your own agent.",
        "Access window: check-in at 8 a.m. on the event day and check-out at 8 a.m. the next day. Rental delivery and pickup need to fit inside it.",
        "Special event triggers on Town property: 200 or more people, alcohol, street closures, amplified sound, multiple vendors or a significant community impact, with a 60-day application and 45 days' notice to the Town Clerk for alcohol.",
        "Cancellation: the Town deducts $50 from the deposit when you cancel more than 30 days out, and keeps the deposit if you cancel within 30 days."
      ],
      "disclaimer": "Equipment lists, booking rules and insurance requirements come from the Town of Eagle and can change. Confirm current details with Town Hall before ordering rentals; delivery times and setup policies vary by rental company.",
      "closing": "For insurance certificates, see the [event insurance guide](/resources/colorado-event-insurance-guide). For alcohol rules, see the [special event liquor permit guide](/resources/colorado-special-event-liquor-permit-guide)."
    },
    "checklist": {
      "heading": "Eagle Event Rental Checklist",
      "intro": "A short list to work through before you confirm.",
      "items": [
        "Download the Pavilion floor plan and planning sheet and lay out your guest count before ordering tables or chairs.",
        "Count what's on site (160 chairs, 19 rounds, six rectangles) and rent only the difference.",
        "Schedule delivery after the 8 a.m. check-in and pickup before the 8 a.m. check-out the next day.",
        "Line up the insurance certificate, and liquor liability if alcohol is served, at least two weeks ahead.",
        "If the event moves onto other Town property with amplified sound or 200 or more people, file the special event application 60 days out.",
        "Check the fire restriction stage the week of the event before finalizing grills or heaters."
      ]
    },
    "faqs": {
      "heading": "Eagle Event Rental FAQs",
      "items": [
        {
          "question": "What tables and chairs come with the Brush Creek Pavilion?",
          "answer": "The Town lists 160 folding chairs, 19 six-foot round tables, four 3x8-foot and two 3x5-foot rectangular tables. The Studio has 40 chairs and four 3x8-foot tables."
        },
        {
          "question": "How far ahead can I book the Brush Creek Pavilion?",
          "answer": "Eagle residents can book a year in advance and non-residents six months in advance."
        },
        {
          "question": "Do I need insurance to rent the Pavilion?",
          "answer": "Yes. The Town requires $1,000,000 in liability insurance naming the Town of Eagle as an additional insured, plus liquor liability if alcohol is served."
        },
        {
          "question": "When does an Eagle event need a Special Event Permit?",
          "answer": "For events on Town property with 200 or more people, alcohol, street closures, amplified sound, multiple vendors or a significant community impact. The application is due 60 days before the event."
        },
        {
          "question": "When can rentals be delivered to the Pavilion?",
          "answer": "Check-in is 8 a.m. on the event day and check-out is 8 a.m. the following day, so deliveries and pickups generally need to fit that window. Confirm timing with your rental company."
        }
      ]
    }
  },
  {
    "city": "Gypsum",
    "state": "Colorado",
    "stateCode": "CO",
    "slug": "gypsum-co",
    "county": "Eagle County",
    "nearbyCities": [
      "eagle-co",
      "avon-co",
      "glenwood-springs-co"
    ],
    "metaDescription": "Plan Gypsum, CO event rentals: Lundgren Amphitheater rentals without tables, chairs or sound, weight-only park rules, 60-day Special Event Permits and host-supplied sanitation.",
    "heroSupportingCopy": "Compare event rental options for Gypsum, from stage sound, lighting, tables and chairs to weighted tents, portable toilets and handwashing stations for Lundgren Amphitheater events, park gatherings and community festivals.",
    "heroTagline": "Gypsum's Lundgren Amphitheater comes with a stage but no sound, special lighting, tables or chairs, and event hosts arrange their own portable toilets. Park reservations run through a Special Event Permit filed 60 days ahead.",
    "categoriesIntro": "Explore the rental categories Gypsum hosts use for amphitheater concerts, lawn receptions, park reunions and community festivals.",
    "localIntro": [
      "Gypsum is an Eagle County town on the Eagle River, just west of Eagle. Rental companies based in the Eagle River Valley or the Roaring Fork Valley may deliver here; delivery areas and fees are set by each company, so confirm them directly.",
      "Gypsum's parks and park structures are first come, first served, but they can be reserved for an event through the Town's Special Events Permit, which is also required for any use of the Lundgren Amphitheater. Applications and attachments are due 60 days ahead, and the Town won't review them more than six months ahead. The Lundgren Amphitheater and Lawn, south of the Gypsum Recreation Center, rents as a whole facility with stage, backstage and kitchen, or as stage and lawn only. The Town says there's no sound or special lighting equipment, the stage has overhead fluorescent lights only, and tables and chairs must be supplied by the host. The Fox Den concessions kitchen can be added to serve a Lundgren Lawn event, and indoor areas are open for rentals only from May through mid-October because they're winterized.",
      "Park rules are strict about turf. Parks are open 5 a.m. to 11 p.m., with no glass, dogs or smoking, no vehicles on the lawn even for loading and unloading, and no stakes, because of the irrigation system. Tents, bounce houses and other structures that would normally stake down must use weights or get prior Town approval, and anyone bringing tents or inflatables must meet a Public Works representative at least a week ahead for placement. Live music, amplified sound and announcements need a Town Noise Permit or Special Event Permit.",
      "Hosts carry more of the logistics here than in many towns. The applicant arranges and pays for sanitation, including portable toilets and handwashing stations, and shows proof of the service agreement a week ahead. The Town provides trash cans, but events expecting 350 or more people must contract dumpster service and labor for trash removal, and recycling is always contracted by the applicant. A $1,000,000 certificate of insurance naming the Town is required for events over 100 attendees; smaller outdoor events with no alcohol don't need one, and the Town offers pass-through coverage for hosts without their own policy."
    ],
    "useCases": {
      "heading": "Gypsum Events and the Rentals They Need",
      "intro": "Because the Town supplies so little equipment, most Gypsum events rent the basics.",
      "items": [
        {
          "title": "Concerts and Shows at Lundgren",
          "description": "With no sound system or special lighting on site, a band night, movie or recital needs a rented PA, mixer, stage lighting and a power plan. Amplified sound has to be addressed in the permit application, and the [stage, sound and lighting guide](/resources/colorado-stage-av-lighting-rental-guide) covers what to ask for.",
          "categorySlug": "av-lighting-rentals"
        },
        {
          "title": "Lawn Receptions and Reunions",
          "description": "The kitchen is modestly stocked with pots, pans and a coffee maker, but every table and chair is up to the host. Weighted canopies, banquet tables, chairs and linens make up most lawn orders.",
          "categorySlug": "table-chair-rentals"
        },
        {
          "title": "Portable Toilets and Handwashing",
          "description": "The Town makes the applicant responsible for portable toilets and handwashing stations and wants proof of the service agreement a week before the event. The [event restroom guide](/resources/event-restroom-rental-guide) can help with unit counts.",
          "categorySlug": "restroom-trailer-rentals"
        },
        {
          "title": "Bounce Houses on Park Turf",
          "description": "Inflatables can't be staked on Town turf, so ask for a weighted setup and book the Public Works placement meeting at least a week out. See the [inflatable rental guide](/resources/colorado-inflatable-and-party-rental-guide).",
          "categorySlug": "inflatable-rentals"
        },
        {
          "title": "Beer and Wine Gatherings",
          "description": "Lundgren Amphitheater Lawn and Town Hall/Library Park are the only Gypsum parks where guests may bring beer or wine, and glass isn't allowed in any park. Selling alcohol, or serving it at a special event, requires permits from the Town Clerk, so plan shatterproof drinkware.",
          "categorySlug": "party-rentals"
        },
        {
          "title": "Larger Festivals",
          "description": "At 350 expected attendees the host must add dumpster service and trash labor, and road closures need licensed traffic controllers. Vendor tents, fencing, lighting and restroom locations all go on the required site plan; the [site plan guide](/resources/colorado-event-site-plan-guide) walks through it.",
          "categorySlug": "tent-rentals"
        }
      ]
    },
    "considerations": {
      "heading": "Gypsum Rules to Confirm",
      "intro": "Check these Town of Gypsum requirements before you order.",
      "items": [
        "Timing: a 60-day application with all attachments, no review more than six months ahead, and no guaranteed rental until the refundable security deposit is paid in full.",
        "Turf protection: no stakes and no vehicles on the lawn. Tents, inflatables, signage and other equipment need a site plan and a Public Works walk-through at least one week ahead.",
        "Lundgren Amphitheater: no sound or special lighting, fluorescent stage lights only, and no tables or chairs. Indoor areas are available May through mid-October.",
        "Sanitation and waste: host-supplied portable toilets and handwashing stations with proof a week ahead, dumpster service and labor at 350 or more attendees, and contracted recycling for every event.",
        "Insurance: a $1,000,000 certificate naming the Town for events over 100 attendees, any interior use or any alcohol, with pass-through coverage available from the Town.",
        "Public notice: the Town posts the closure at the site two weeks before the event but warns that some park users may not see it, so plan for the public nearby."
      ],
      "disclaimer": "Facility rules, fees and insurance thresholds come from the Town of Gypsum's park use policy, facility rental page and January 2026 Special Event Permit application, and can change. Confirm with Public Works before ordering rentals.",
      "closing": "For trash and recycling plans, see the [event trash and recycling guide](/resources/colorado-event-trash-recycling-guide). For weight-only setups and load-in rules, see the [setup and teardown rules guide](/resources/colorado-event-rental-setup-teardown-rules)."
    },
    "checklist": {
      "heading": "Gypsum Event Rental Checklist",
      "intro": "Work through these before booking equipment.",
      "items": [
        "Decide between the whole Lundgren facility and stage-and-lawn only before requesting rental quotes.",
        "Order sound, lighting, tables and chairs together, since the amphitheater provides none of them.",
        "Book portable toilets and handwashing stations early and keep the signed agreement for the Town.",
        "Tell your tent and inflatable providers that stakes aren't allowed, and schedule the Public Works walk-through.",
        "Plan carts or hand trucks, because delivery vehicles can't drive onto the lawn even to unload.",
        "If you expect 350 or more people, add a dumpster and trash labor contract to the budget."
      ]
    },
    "faqs": {
      "heading": "Gypsum Event Rental FAQs",
      "items": [
        {
          "question": "Does the Lundgren Amphitheater include sound or lighting?",
          "answer": "No. The Town says there's no sound or special lighting equipment, and the stage has overhead fluorescent lighting only."
        },
        {
          "question": "Are tables and chairs provided at the Lundgren Amphitheater?",
          "answer": "No. The kitchen is modestly stocked with basics, but tables and chairs must be supplied by the host."
        },
        {
          "question": "Can I stake a tent in a Gypsum park?",
          "answer": "No. To protect the irrigation system, tents and other structures must be secured with weights or get prior Town approval, and a Public Works placement meeting is required at least a week before the event."
        },
        {
          "question": "Who provides portable toilets for a Gypsum special event?",
          "answer": "The applicant. The Town requires hosts to arrange and pay for portable toilets and handwashing stations and to show proof of the service agreement a week ahead."
        },
        {
          "question": "Do small Gypsum events need insurance?",
          "answer": "Not if the event has fewer than 100 attendees, doesn't use the inside of a Town facility and won't involve alcohol. Larger events need a $1,000,000 certificate naming the Town as an additional insured."
        }
      ]
    }
  },
  {
    "city": "Snowmass Village",
    "state": "Colorado",
    "stateCode": "CO",
    "slug": "snowmass-village-co",
    "county": "Pitkin County",
    "nearbyCities": [
      "aspen-co",
      "basalt-co",
      "carbondale-co"
    ],
    "metaDescription": "Plan Snowmass Village, CO event rentals: Town Park rules (no stakes, restrooms on pavement, planks for vehicles), the 75-person gazebo and 60-day special event pre-applications.",
    "heroSupportingCopy": "Compare event rental options for Snowmass Village, from weighted tents, footed fencing and portable restrooms to tables, chairs, staging and lighting for Town Park festivals, gazebo parties and mountain weddings.",
    "heroTagline": "Snowmass Village requires tents and fencing to be anchored without stakes, keeps portable restrooms off the grass, and asks organizers of larger events to file a pre-application at least 60 days ahead.",
    "categoriesIntro": "Explore the rental categories Snowmass Village hosts use for Town Park festivals, gazebo parties, weddings and multi-day events.",
    "localIntro": [
      "Snowmass Village is a Pitkin County resort town west of Aspen. The Town's Parks, Recreation and Trails Department rents Town Park and other facilities from its offices at 2835 Brush Creek Road, and a Special Events Department guides event permits. Rental companies from the Roaring Fork Valley may deliver to Snowmass Village; delivery areas and terms vary by provider, so confirm them before booking.",
      "Small events such as birthday parties can simply reserve a park or facility. The Town Park Gazebo, beside the playground and soccer field, lists a maximum occupancy of 75 and rents in three-hour blocks. Park rentals come with detailed rules: tents and fencing must be anchored without stakes (the Town suggests water barrels and footed fencing), structure locations need the Parks, Recreation and Trails Director's approval, and nothing can be set up before the rental days without permission. Portable restrooms can't go on grass and must sit on concrete or asphalt, with one ADA-accessible unit for every 10 toilets. They can arrive a day early and must be removed within 24 hours after the event, and multi-day events need daily cleaning.",
      "Town Park has a single water and electricity access point near the soccer fields, and using it must be approved before the event. Setup and strike vehicles crossing athletic fields must use wooden planks, and no one may drive or park on turf. There's no on-street parking on Horse Ranch Drive or Brush Creek Road; overflow goes to the Rodeo Arena. Glass isn't permitted in Town parks, and selling or dispensing alcohol requires a special event liquor license.",
      "Bigger events go through the special event process. The Town lists use of public parking lots, visual, noise or environmental impacts, multi-day schedules, heavy demand on transit and parking, and alcohol as factors that may require a permit, and its Special Events Department also weighs wildlife. A pre-application is due at least 60 days ahead and is reviewed in 5 to 10 business days. Depending on the event, staff can then ask for a parking, transportation and traffic control plan, an alcohol mitigation plan, a medical plan, and a food service and waste plan."
    ],
    "useCases": {
      "heading": "Snowmass Village Setups and Site Rules",
      "intro": "How Town Park rules shape common rental orders.",
      "items": [
        {
          "title": "Town Park Festivals",
          "description": "Large tents, vendor canopies and stages at Town Park need ballast instead of stakes, approved locations and a plan for the single water and power connection. Ask your provider about water barrels or other ballast sized for each tent.",
          "categorySlug": "tent-rentals"
        },
        {
          "title": "Gazebo Birthday and Family Parties",
          "description": "The Town Park Gazebo fits up to 75 and rents in three-hour blocks, which suits birthday parties and picnics. Extra tables, chairs and a weighted canopy fill out the space; leave glass at home.",
          "categorySlug": "party-rentals"
        },
        {
          "title": "Restrooms on Pavement",
          "description": "Portable restrooms must be placed on concrete or asphalt, with one ADA-accessible unit per 10 toilets. Multi-day events need daily service, and units have to be gone within 24 hours of the event.",
          "categorySlug": "restroom-trailer-rentals"
        },
        {
          "title": "Stages and Sound for Multi-Day Events",
          "description": "Multi-day schedules and noise impacts are both on the Town's list of special event factors, so stage, PA and lighting orders belong in the pre-application. The [noise and curfew guide](/resources/colorado-event-noise-curfew-guide) covers sound planning.",
          "categorySlug": "stage-rentals"
        },
        {
          "title": "Weddings on Town Property",
          "description": "A celebration on Town property often combines a weighted tent, dance floor, tables and lighting. Selling or dispensing alcohol needs a special event liquor license, and events permitted as special events must include an alcohol mitigation plan if alcohol is served.",
          "categorySlug": "wedding-rentals"
        },
        {
          "title": "Fencing for Beverage Areas",
          "description": "The Town suggests footed fencing instead of staked posts, and an alcohol mitigation plan has to show how the perimeter is secured. See the [fencing and barricade guide](/resources/colorado-event-fencing-barricade-guide) for panel options."
        }
      ]
    },
    "considerations": {
      "heading": "Snowmass Village Rules to Confirm",
      "intro": "Check these Town of Snowmass Village rules before you sign rental contracts.",
      "items": [
        "No stakes for tents or fencing; water barrels and footed fencing are suggested, and structure locations need approval from the Parks, Recreation and Trails Director.",
        "Portable restrooms on concrete or asphalt only, with one ADA unit per 10 toilets, placed no more than a day before and removed within 24 hours after the event.",
        "Wooden planks for setup and strike vehicles on athletic fields, and no driving or parking on turf.",
        "One water and electricity access point at Town Park, near the soccer fields, available only with prior approval.",
        "Special event pre-application at least 60 days out, reviewed in 5 to 10 business days, followed by the full plans staff request.",
        "Trash: renters may need extra dumpsters, cans or recycling containers, arranged through the Town's Solid Waste Division, and no food, ice or charcoal can be left on the grass."
      ],
      "disclaimer": "The Town's permit page and its application requirements describe final deadlines differently: one says complete plans are due 30 days before the event, the other scales the deadline from 30 days for events up to 500 attendees to 90 days for 1,501 or more. Confirm the deadline for your event with the Special Events Department. Rental company delivery terms vary.",
      "closing": "For anchoring at altitude, see the [mountain high-altitude rental guide](/resources/colorado-mountain-high-altitude-event-rental-guide). For restroom counts, see the [event restroom guide](/resources/event-restroom-rental-guide)."
    },
    "checklist": {
      "heading": "Snowmass Village Event Rental Checklist",
      "intro": "Run through these with Town staff and your rental providers.",
      "items": [
        "Contact the Special Events Department early to pick the right permit type before starting the online application.",
        "Ask tent and fencing providers to quote ballast and footed bases, since stakes aren't allowed.",
        "Map restroom locations on pavement and count one ADA unit for every 10 toilets.",
        "Request approval for the Town Park water and power connection if vendors or AV need it.",
        "Confirm the delivery crew has planks for any vehicle crossing turf and knows the no-parking rules on Horse Ranch Drive and Brush Creek Road.",
        "Arrange dumpsters or recycling containers with the Solid Waste Division for a large event."
      ]
    },
    "faqs": {
      "heading": "Snowmass Village Event Rental FAQs",
      "items": [
        {
          "question": "Can tents be staked at Town Park in Snowmass Village?",
          "answer": "No. The Town requires tents and fencing to be properly secured and anchored without stakes, and suggests water barrels and footed fencing."
        },
        {
          "question": "Where can portable restrooms go?",
          "answer": "Not on grass. They must be on a concrete or asphalt parking lot, with one ADA-accessible toilet for every 10 toilets at each location."
        },
        {
          "question": "How many people fit at the Town Park Gazebo?",
          "answer": "The Town lists a maximum occupancy of 75. The gazebo rents in three-hour blocks and is reserved through Snowmass Village Parks and Recreation."
        },
        {
          "question": "How early should I apply for a Snowmass Village special event permit?",
          "answer": "The Town asks for a pre-application at least 60 days ahead, which staff review in 5 to 10 business days. Final plan deadlines depend on the event, so confirm yours with the Special Events Department."
        },
        {
          "question": "Can guests park along Brush Creek Road for a Town Park event?",
          "answer": "No. The Town prohibits on-street parking on Horse Ranch Drive and Brush Creek Road and directs overflow parking to the Rodeo Arena."
        }
      ]
    }
  },
];
