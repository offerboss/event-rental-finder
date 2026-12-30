// Location hero images live in /public/images. Keyed by location slug; each
// entry carries a descriptive alt text for the hero and the locations hub
// card. Locations without an entry render without a photo.
export type LocationImage = { src: string; alt: string };

export const locationImages: Record<string, LocationImage> = {
  "aurora-co": {
    src: "/images/locations/aurora-co-event-rentals.webp",
    alt: "Frame tent with round tables and white chairs on a park lawn at the edge of the eastern plains in Aurora, Colorado",
  },
  "denver-co": {
    src: "/images/locations/denver-co-event-rentals.webp",
    alt: "Downtown Denver skyline and snowcapped Front Range peaks at golden hour above a park lake and historic pavilion",
  },
  "colorado-springs-co": {
    src: "/images/locations/colorado-springs-co-event-rentals.webp",
    alt: "Red sandstone rock formations and pine-covered hills below snowcapped Pikes Peak and the Colorado Springs skyline",
  },
  "fort-collins-co": {
    src: "/images/locations/fort-collins-co-event-rentals.webp",
    alt: "People walking across the brick plaza of Old Town Square in Fort Collins, with shops, string lights and a fountain",
  },
  "boulder-co": {
    src: "/images/locations/boulder-co-event-rentals.webp",
    alt: "Shoppers on Boulder's brick Pearl Street Mall with the Flatirons rising behind historic storefronts",
  },
  "greeley-co": {
    src: "/images/locations/greeley-co-event-rentals.webp",
    alt: "Frame tent with round tables and white chairs on a park lawn among cottonwoods on the plains near Greeley, Colorado",
  },
  "grand-junction-co": {
    src: "/images/locations/grand-junction-co-event-rentals.webp",
    alt: "White frame tent with banquet tables on a park lawn below red sandstone cliffs and mesas near Grand Junction, Colorado",
  },
  "monument-co": {
    src: "/images/locations/monument-co-event-rentals.webp",
    alt: "Frame tent with banquet tables and white folding chairs in a pine-edged meadow near Monument, Colorado",
  },
  "manitou-springs-co": {
    src: "/images/locations/manitou-springs-co-event-rentals.webp",
    alt: "Farm-table wedding reception with string lights and a dance floor below red-rock foothills in Manitou Springs, Colorado",
  },
  "woodland-park-co": {
    src: "/images/locations/woodland-park-co-event-rentals.webp",
    alt: "Pole tent with round tables and patio heaters beside a restroom trailer in an aspen meadow near Woodland Park, Colorado",
  },
  "fountain-co": {
    src: "/images/locations/fountain-co-event-rentals.webp",
    alt: "Frame tent with round tables and a white bounce house in a cottonwood park on the plains near Fountain, Colorado",
  },
  "pueblo-co": {
    src: "/images/locations/pueblo-co-event-rentals.webp",
    alt: "Riverside tent reception with string lights and an uplit stage at dusk in Pueblo, Colorado",
  },
  "littleton-co": {
    src: "/images/locations/littleton-co-event-rentals.webp",
    alt: "Frame tent with round tables, white chairs and string lights on a backyard lawn with foothills beyond in Littleton, Colorado",
  },
  "centennial-co": {
    src: "/images/locations/centennial-co-event-rentals.webp",
    alt: "Sandbag-weighted canopy and rented tables and chairs beside an open picnic pavilion on a park lawn in Centennial, Colorado",
  },
  "westminster-co": {
    src: "/images/locations/westminster-co-event-rentals.webp",
    alt: "Backyard reception with a pole tent, dance floor and string lights facing the Front Range in Westminster, Colorado",
  },
  "thornton-co": {
    src: "/images/locations/thornton-co-event-rentals.webp",
    alt: "Two 10-by-10 pop-up canopies over rented tables and chairs beside a picnic pavilion in a lakeside park in Thornton, Colorado",
  },
  "parker-co": {
    src: "/images/locations/parker-co-event-rentals.webp",
    alt: "Frame tent on water-barrel weights with round tables and a restroom trailer on pavement in a park in Parker, Colorado",
  },
  "windsor-co": {
    src: "/images/locations/windsor-co-event-rentals.webp",
    alt: "Frame tent with rented tables beside a plains reservoir park in Windsor, Colorado",
  },
  "longmont-co": {
    src: "/images/locations/longmont-co-event-rentals.webp",
    alt: "Park lawn party with tables, chairs and a bounce house on Front Range plains near Longmont, Colorado",
  },
  "estes-park-co": {
    src: "/images/locations/estes-park-co-event-rentals.webp",
    alt: "Mountain meadow wedding tent with tables and heaters outside Estes Park, Colorado",
  },
  "berthoud-co": {
    src: "/images/locations/berthoud-co-event-rentals.webp",
    alt: "Pavilion party with canopy, tables and a bounce house on farmland plains near Berthoud, Colorado",
  },
  "erie-co": {
    src: "/images/locations/erie-co-event-rentals.webp",
    alt: "Backyard tent reception with tables and string lights facing foothills near Erie, Colorado",
  },
  "fruita-co": {
    src: "/images/locations/fruita-co-event-rentals.webp",
    alt: "White frame tent over rented white tables and chairs on a park lawn below red sandstone cliffs in Fruita, Colorado",
  },
  "palisade-co": {
    src: "/images/locations/palisade-co-event-rentals.webp",
    alt: "White frame tent with banquet tables beside a river and orchards below mesa cliffs at golden hour in Palisade, Colorado",
  },
  "montrose-co": {
    src: "/images/locations/montrose-co-event-rentals.webp",
    alt: "Park amphitheater with a rented stage, lighting truss and speakers below snowy mountains at dusk in Montrose, Colorado",
  },
  "rifle-co": {
    src: "/images/locations/rifle-co-event-rentals.webp",
    alt: "Two white canopies over tables and chairs with portable restrooms among sagebrush below gray bluffs in Rifle, Colorado",
  },
  "glenwood-springs-co": {
    src: "/images/locations/glenwood-springs-co-event-rentals.webp",
    alt: "White canopies and a reception tent on a lawn in a forested canyon valley in Glenwood Springs, Colorado",
  },
  "englewood-co": {
    src: "/images/locations/englewood-co-event-rentals.webp",
    alt: "Pop-up canopies over round tables with ivory linens and teal and gold balloons beside a park pavilion in Englewood, Colorado",
  },
  "northglenn-co": {
    src: "/images/locations/northglenn-co-event-rentals.webp",
    alt: "Round tables with ivory linens and teal napkins under a park pavilion beside a lake in Northglenn, Colorado",
  },
  "broomfield-co": {
    src: "/images/locations/broomfield-co-event-rentals.webp",
    alt: "Sandbag-weighted frame tent over banquet tables beside a park shelter with the Front Range beyond in Broomfield, Colorado",
  },
  "commerce-city-co": {
    src: "/images/locations/commerce-city-co-event-rentals.webp",
    alt: "Banquet tables with teal and gold decor under a metal park shelter on the plains in Commerce City, Colorado",
  },
  "brighton-co": {
    src: "/images/locations/brighton-co-event-rentals.webp",
    alt: "Frame tent wedding reception with gold chairs, a dance floor and string lights at the edge of farmland in Brighton, Colorado",
  },
  "wheat-ridge-co": {
    src: "/images/locations/wheat-ridge-co-event-rentals.webp",
    alt: "Sandbag-weighted pop-up canopies over rented tables beside a park pavilion under cottonwoods in Wheat Ridge, Colorado",
  },
  "golden-co": {
    src: "/images/locations/golden-co-event-rentals.webp",
    alt: "Sandbag-weighted frame tent with round tables and string lights below a rocky mesa in Golden, Colorado",
  },
  "lone-tree-co": {
    src: "/images/locations/lone-tree-co-event-rentals.webp",
    alt: "Frame tent with round tables beside a park picnic shelter, with grassy bluffs and a trail beyond, in Lone Tree, Colorado",
  },
  "louisville-co": {
    src: "/images/locations/louisville-co-event-rentals.webp",
    alt: "Weighted frame tent with banquet tables beside a park shelter, a small bounce house and a lake in Louisville, Colorado",
  },
  "lafayette-co": {
    src: "/images/locations/lafayette-co-event-rentals.webp",
    alt: "Backyard pole tent with a dance floor, round tables and string lights at golden hour in Lafayette, Colorado",
  },
  "castle-pines-co": {
    src: "/images/locations/castle-pines-co-event-rentals.webp",
    alt: "Sandbag-weighted frame tent with round tables beside a park pavilion below pine-dotted hills in Castle Pines, Colorado",
  },
  "superior-co": {
    src: "/images/locations/superior-co-event-rentals.webp",
    alt: "Pop-up canopy over rented tables and chairs on a residential street closed with barricades in Superior, Colorado",
  },
  "edgewater-co": {
    src: "/images/locations/edgewater-co-event-rentals.webp",
    alt: "Sandbag-weighted canopy over banquet tables beside a picnic pavilion under cottonwoods in Edgewater, Colorado",
  },
  "greenwood-village-co": {
    src: "/images/locations/greenwood-village-co-event-rentals.webp",
    alt: "Weighted frame tent with round tables and a small stage near a park pavilion and pond in Greenwood Village, Colorado",
  },
  "cherry-hills-village-co": {
    src: "/images/locations/cherry-hills-village-co-event-rentals.webp",
    alt: "Pole tent with string lights, round tables and a dance floor on a backyard lawn in Cherry Hills Village, Colorado",
  },
  "glendale-co": {
    src: "/images/locations/glendale-co-event-rentals.webp",
    alt: "Draped canopy over banquet tables beside a metal-roof park pavilion with round tables and apartment towers in Glendale, CO",
  },
  "johnstown-co": {
    src: "/images/locations/johnstown-co-event-rentals.webp",
    alt: "Frame tent with round tables and teal-sashed chairs by a wooden stage, with ponds and plains beyond in Johnstown, Colorado",
  },
  "severance-co": {
    src: "/images/locations/severance-co-event-rentals.webp",
    alt: "Weighted canopy over a round table beside a park picnic shelter and pond, new homes and plains beyond in Severance, CO",
  },
  "carbondale-co": {
    src: "/images/locations/carbondale-co-event-rentals.webp",
    alt: "Tent edge with round tables, gold chiavari chairs and string lights on a meadow below a snowy peak near Carbondale, Colorado",
  },
  "frederick-co": {
    src: "/images/locations/frederick-co-event-rentals.webp",
    alt: "Pole tent with round tables, white chiavari chairs and rope stanchions on a lawn above open plains near Frederick, Colorado",
  },
  "firestone-co": {
    src: "/images/locations/firestone-co-event-rentals.webp",
    alt: "Weighted frame tent with banquet tables beside an open park pavilion on a lawn, mountains on the horizon, near Firestone, CO",
  },
  "dacono-co": {
    src: "/images/locations/dacono-co-event-rentals.webp",
    alt: "Rented tables and folding chairs along the curb of a closed residential street, cones and a barricade beyond, in Dacono, CO",
  },
  "timnath-co": {
    src: "/images/locations/timnath-co-event-rentals.webp",
    alt: "Round tables with ivory linens and white folding chairs beside a timber park pavilion at sunset in Timnath, Colorado",
  },
  "wellington-co": {
    src: "/images/locations/wellington-co-event-rentals.webp",
    alt: "Two weighted pole tents with round tables on a grassy park lawn with cottonwoods and a fence line near Wellington, CO",
  },
  "evans-co": {
    src: "/images/locations/evans-co-event-rentals.webp",
    alt: "Park pavilion with linen-covered tables and white folding chairs under big cottonwoods near the river plains in Evans, CO",
  },
  "mead-co": {
    src: "/images/locations/mead-co-event-rentals.webp",
    alt: "White park gazebo, a small frame tent and round tables with ivory linens on a lawn beside a lake near Mead, Colorado",
  },
  "platteville-co": {
    src: "/images/locations/platteville-co-event-rentals.webp",
    alt: "Steel-roof park shelter with picnic tables beside a canopy and round tables in ivory linens in Platteville, Colorado",
  },
  "kersey-co": {
    src: "/images/locations/kersey-co-event-rentals.webp",
    alt: "Open park pavilion with linen-covered tables and cornhole boards on the lawn under large shade trees in Kersey, Colorado",
  },
  "hudson-co": {
    src: "/images/locations/hudson-co-event-rentals.webp",
    alt: "White frame tent over round tables with ivory linens and teal napkins on a park lawn by a pond on the plains in Hudson, CO",
  },
  "federal-heights-co": {
    src: "/images/locations/federal-heights-co-event-rentals.webp",
    alt: "White canopy and round tables with ivory linens on a park lawn with homes and foothills beyond in Federal Heights, CO",
  },
  "fort-lupton-co": {
    src: "/images/locations/fort-lupton-co-event-rentals.webp",
    alt: "Wooden park shelter and white tent over round tables with ivory linens and gold chairs on a flat plains park lawn in Fort Lupton, CO",
  },
  "eaton-co": {
    src: "/images/locations/eaton-co-event-rentals.webp",
    alt: "White frame tent over round tables with ivory linens and white chairs on a tree-shaded town square lawn at golden hour in Eaton, CO",
  },
  "lyons-co": {
    src: "/images/locations/lyons-co-event-rentals.webp",
    alt: "White frame tent over long tables with teal runners beside a creek below red sandstone foothills in Lyons, CO",
  },
  "nederland-co": {
    src: "/images/locations/nederland-co-event-rentals.webp",
    alt: "White frame tent with long ivory-linen tables and gold chairs beside a mountain reservoir with pine slopes in Nederland, CO",
  },
  "basalt-co": {
    src: "/images/locations/basalt-co-event-rentals.webp",
    alt: "White frame tent, pop-up canopies and a small stage on a riverside park lawn in a mountain valley at golden hour in Basalt, CO",
  },
  "aspen-co": {
    src: "/images/locations/aspen-co-event-rentals.webp",
    alt: "White frame tent with string lights, ivory-linen round tables and teal napkins on an aspen-lined park lawn in Aspen, CO",
  },
  "vail-co": {
    src: "/images/locations/vail-co-event-rentals.webp",
    alt: "White frame tent, wood dance floor and ivory banquet tables beside a timber mountain pavilion in Vail, CO",
  },
  "avon-co": {
    src: "/images/locations/avon-co-event-rentals.webp",
    alt: "Two weighted white pop-up canopies, round ivory-linen tables and a portable stage beside a mountain lake in Avon, CO",
  },
  "breckenridge-co": {
    src: "/images/locations/breckenridge-co-event-rentals.webp",
    alt: "Weighted white frame tent over wooden farm tables and white cross-back chairs near a park pavilion in Breckenridge, CO",
  },
  "frisco-co": {
    src: "/images/locations/frisco-co-event-rentals.webp",
    alt: "Weighted white frame tent with ivory round tables and teal napkins overlooking an alpine reservoir in Frisco, CO",
  },
  "dillon-co": {
    src: "/images/locations/dillon-co-event-rentals.webp",
    alt: "White frame tent with ivory round tables and white chairs beside a reservoir below mountain peaks in Dillon, CO",
  },
  "silverthorne-co": {
    src: "/images/locations/silverthorne-co-event-rentals.webp",
    alt: "White ceremony chairs facing a flower-covered wooden arch on a riverside lawn below snowy peaks in Silverthorne, CO",
  },
  "eagle-co": {
    src: "/images/locations/eagle-co-event-rentals.webp",
    alt: "White tent over long dining tables and benches beside a weathered wooden barn in a sagebrush valley in Eagle, CO",
  },
  "gypsum-co": {
    src: "/images/locations/gypsum-co-event-rentals.webp",
    alt: "Outdoor stage with truss lighting, black chairs, cocktail tables and a white canopy below sandstone hills in Gypsum, CO",
  },
  "snowmass-village-co": {
    src: "/images/locations/snowmass-village-co-event-rentals.webp",
    alt: "White frame tent weighted with water barrels over ivory tables in a wildflower meadow below mountains in Snowmass Village, CO",
  },
};
