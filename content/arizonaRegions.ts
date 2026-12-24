// Arizona regions, grouped by where approved providers are actually based.
// `cities` lists every base city and documented market in the Arizona import,
// each in exactly one region; scripts/import-arizona-providers.mjs fails if a
// city is missing or listed twice. A region gets its own page only when it has
// enough providers to be useful (`hasPage`); the rest are listed on the
// statewide page.
export type ArizonaRegion = {
  slug: string;
  name: string;
  hasPage: boolean;
  cities: string[];
  /** Short geographic description, used on cards and in the page hero. */
  summary: string;
};

export const arizonaRegions: ArizonaRegion[] = [
  {
    slug: "phoenix-metro",
    name: "Phoenix Metro",
    hasPage: true,
    cities: ["Phoenix", "Chandler", "Gilbert", "Glendale", "Mesa", "Peoria", "Scottsdale", "Tempe"],
    summary: "Phoenix, Scottsdale, Tempe, Mesa, Gilbert, Chandler, Glendale and Peoria.",
  },
  {
    slug: "tucson-southern-arizona",
    name: "Tucson & Southern Arizona",
    hasPage: true,
    cities: ["Tucson", "Catalina Foothills", "Green Valley", "Marana", "Oro Valley", "Sahuarita", "Sierra Vista", "Vail"],
    summary: "Tucson and its suburbs, Green Valley, Sahuarita, Vail and Sierra Vista.",
  },
  {
    slug: "northern-arizona",
    name: "Northern Arizona",
    hasPage: true,
    cities: [
      "Flagstaff", "Camp Verde", "Cordes Junction", "Cornville", "Cottonwood", "Jerome", "Lakeside", "Mayer",
      "Page", "Paulden", "Payson", "Pinetop", "Prescott", "Prescott Valley", "Sedona", "Show Low", "Snowflake",
      "Star Valley", "Williams", "Winslow",
    ],
    summary: "Flagstaff, Sedona and the Verde Valley, the Prescott area, Payson and the White Mountains.",
  },
  {
    slug: "pinal-county",
    name: "Pinal County",
    hasPage: false,
    cities: ["Casa Grande", "Arizona City", "Coolidge", "Eloy", "Florence", "Maricopa", "Red Rock", "Stanfield"],
    summary: "Casa Grande, the city of Maricopa and nearby communities between Phoenix and Tucson.",
  },
];
