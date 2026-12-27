// Texas regions, grouped by where approved providers are actually based.
// `cities` lists the base cities and documented markets in the Texas import,
// each in exactly one region; scripts/import-texas-providers.mjs fails if one
// is missing or listed twice. Only markets with merged, approved coverage are
// here; add the rest of the state as its data arrives.
import type { StateRegion } from "@/types";

export const texasRegions: StateRegion[] = [
  {
    slug: "dallas-fort-worth",
    name: "Dallas–Fort Worth",
    hasPage: true,
    cities: [
      "Dallas", "Fort Worth", "Aledo", "Arlington", "Azle", "Benbrook", "Carrollton", "Cleburne", "Denison",
      "Denton", "Frisco", "Garland", "Granbury", "Grand Prairie", "Gunter", "Haltom City", "Howe", "Irving",
      "Joshua", "McKinney", "Midlothian", "Mineral Wells", "Plano", "Pottsboro", "Richardson", "Richland Hills",
      "Sherman", "Van Alstyne", "Weatherford", "Whitesboro", "Wylie",
    ],
    summary: "Dallas, Fort Worth and their suburbs, west to Weatherford and north to Sherman.",
  },
  {
    slug: "houston-gulf-coast",
    name: "Houston & Gulf Coast",
    hasPage: true,
    cities: [
      "Houston", "Baytown", "Conroe", "Cypress", "Galveston", "Hitchcock", "Humble", "Katy", "La Marque",
      "League City", "Magnolia", "Montgomery", "Pasadena", "Pearland", "Santa Fe", "Shenandoah", "Spring",
      "Sugar Land", "Texas City", "The Woodlands", "Tomball", "Willis",
    ],
    summary: "Houston, Katy, Cypress, The Woodlands, Conroe, Pearland and south toward Galveston.",
  },
  {
    slug: "austin-metro",
    name: "Austin Metro",
    hasPage: true,
    cities: [
      "Austin", "Bastrop", "Buda", "Cedar Park", "Dripping Springs", "Georgetown", "Hutto", "Kyle", "Lakeway",
      "Leander", "Liberty Hill", "Lockhart", "Manor", "Niederwald", "Pflugerville", "Round Rock", "San Marcos",
      "Taylor", "Wimberley",
    ],
    summary: "Austin, Round Rock, Pflugerville, Georgetown, Leander, Buda, Kyle and San Marcos.",
  },
  {
    slug: "san-antonio-hill-country",
    name: "San Antonio & Hill Country",
    hasPage: true,
    cities: [
      "San Antonio", "Bergheim", "Boerne", "Bulverde", "Canyon Lake", "Cibolo", "Converse", "Floresville",
      "Garden Ridge", "Geronimo", "Helotes", "Kerrville", "La Vernia", "Leon Valley", "Live Oak", "New Braunfels",
      "Schertz", "Seguin", "Spring Branch", "Stockdale", "Universal City",
    ],
    summary: "San Antonio, New Braunfels, Boerne, Schertz, Cibolo, Seguin and Kerrville.",
  },
  {
    slug: "waco-central-texas",
    name: "Waco & Central Texas",
    hasPage: true,
    cities: [
      "Waco", "Bellmead", "Belton", "Bryan", "College Station", "Copperas Cove", "Crawford", "Eddy", "Gatesville",
      "Hamilton", "Harker Heights", "Hewitt", "Killeen", "Lorena", "McGregor", "Navasota", "Robinson", "Temple",
      "Woodway",
    ],
    summary: "Waco, Temple, Belton, Killeen and Gatesville, plus Bryan and College Station.",
  },
  {
    slug: "tyler-east-texas",
    name: "Tyler & East Texas",
    hasPage: true,
    cities: [
      "Tyler", "Alto", "Atlanta", "Brownsboro", "Bullard", "Canton", "Center", "Chandler", "Crockett", "Diboll",
      "Flint", "Gladewater", "Hallsville", "Henderson", "Hooks", "Hudson", "Huntington", "Jacksonville", "Kilgore",
      "Lindale", "Linden", "Longview", "Lufkin", "Marshall", "Mineola", "Nacogdoches", "Nash", "New Boston",
      "Palestine", "Queen City", "Texarkana", "Wake Village", "White Oak", "Whitehouse",
    ],
    summary: "Tyler, Longview, Marshall and Jacksonville, north to Texarkana and south to Nacogdoches and Lufkin.",
  },
  {
    slug: "beaumont-southeast-texas",
    name: "Beaumont & Southeast Texas",
    hasPage: true,
    cities: [
      "Beaumont", "Bridge City", "Groves", "Huntsville", "Lumberton", "Madisonville", "Nederland", "Orange",
      "Port Arthur", "Port Neches", "Silsbee", "Vidor",
    ],
    summary: "Beaumont, Port Arthur, Orange, Nederland, Lumberton, Silsbee and Vidor.",
  },
];
