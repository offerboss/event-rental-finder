import type { Metadata } from "next";
import { arizonaRegions } from "@/content/arizonaRegions";
import { categories } from "@/content/categories";
import { providers as coloradoProviders } from "@/content/providers";
import { arizonaProviders } from "@/content/providersArizona";
import { texasRegions } from "@/content/texasRegions";
import { texasProviders } from "@/content/providersTexas";
import { providersForRegion } from "@/lib/providers";
import { socialMeta } from "@/lib/seo";
import type { Provider, StateRegion } from "@/types";

// States organized by region pages rather than city pages. Colorado, the
// original directory, has city pages and its own statewide page instead.
export type StateDirectory = {
  name: string;
  code: string;
  path: string;
  /** "an Arizona" / "a Texas", for running text. */
  withArticle: string;
  description: string;
  /** Which parts of the state are covered so far, when it isn't all of it. */
  coverageNote?: string;
  providers: Provider[];
  regions: StateRegion[];
};

export const arizona: StateDirectory = {
  name: "Arizona",
  code: "AZ",
  path: "/locations/arizona",
  withArticle: "an Arizona",
  description: `Browse ${arizonaProviders.length} Arizona event rental companies by region and category, from tents, tables and chairs to inflatables and photo booths, in Phoenix, Tucson and Northern Arizona.`,
  providers: arizonaProviders,
  regions: arizonaRegions,
};

export const texas: StateDirectory = {
  name: "Texas",
  code: "TX",
  path: "/locations/texas",
  withArticle: "a Texas",
  description: `Browse ${texasProviders.length} Texas event rental companies by region and category, in Dallas–Fort Worth, Houston, Austin, San Antonio, Waco, Tyler, Beaumont and nearby.`,
  coverageNote:
    "Our Texas listings currently cover the Dallas–Fort Worth, Houston, Austin and San Antonio areas, plus Central, East and Southeast Texas. South Texas, West Texas and the Panhandle aren’t covered yet.",
  providers: texasProviders,
  regions: texasRegions,
};

export const stateDirectories = [arizona, texas];

export const COLORADO_PATH = "/locations/colorado";
/** Colorado's company listings, which start well down its page. */
export const COLORADO_PROVIDERS_PATH = `${COLORADO_PATH}#by-region`;

/** Every state with listings, A to Z, for the state chooser on /providers. */
export const providerStates = [
  ...stateDirectories.map((s) => ({ name: s.name, count: s.providers.length, href: s.path })),
  { name: "Colorado", count: coloradoProviders.length, href: COLORADO_PROVIDERS_PATH },
].sort((a, b) => a.name.localeCompare(b.name));

export const LISTING_NOTE =
  "Listings are compiled from publicly available business information. Not every business has been independently verified, and a listing is not an endorsement. Service areas, inventory and availability can change, so confirm the details with the company before you book.";

/** The state directory and region a provider belongs to; undefined for Colorado. */
export function directoryForProvider(provider: Provider) {
  const state = stateDirectories.find((s) => s.code === provider.stateCode);
  const region = state?.regions.find((r) => r.slug === provider.primaryRegion);
  return state && region ? { state, region } : undefined;
}

export function regionPath(state: StateDirectory, region: StateRegion): string {
  return region.hasPage ? `${state.path}/${region.slug}` : `${state.path}#${region.slug}`;
}

export function regionsWithPages(state: StateDirectory): StateRegion[] {
  return state.regions.filter((r) => r.hasPage);
}

/** Providers based in the region. Every provider is in exactly one region. */
export function basedInRegion(state: StateDirectory, region: StateRegion): Provider[] {
  return providersForRegion(state.providers, region.slug);
}

/** Providers based elsewhere in the state that document coverage in the region. */
export function alsoServingRegion(state: StateDirectory, region: StateRegion) {
  return state.providers
    .filter((p) => p.primaryRegion !== region.slug)
    .map((provider) => ({
      provider,
      cities: (provider.documentedMarkets ?? [])
        .map((market) => market.replace(/, [A-Z]{2}$/, ""))
        .filter((city) => region.cities.includes(city)),
    }))
    .filter(({ cities }) => cities.length > 0);
}

/** Categories offered by `list`, most common first; empty categories are dropped. */
export function categoryCounts(list: Provider[]) {
  return categories
    .map((category) => ({
      category,
      providers: list.filter((p) => p.categories.includes(category.slug)),
    }))
    .filter((c) => c.providers.length > 0)
    .sort((a, b) => b.providers.length - a.providers.length);
}

/** Equipment most often documented by `list`; empty where the source data has none. */
export function equipmentCounts(list: Provider[], max: number) {
  const counts = new Map<string, number>();
  for (const tag of list.flatMap((p) => [...new Set(p.productTags ?? [])])) {
    counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
    .slice(0, max)
    .map(([tag, count]) => ({ name: tag.replaceAll("-", " "), count }));
}

export function countLabel(n: number): string {
  return `${n} ${n === 1 ? "provider" : "providers"}`;
}

function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMeta({ title, description, path }),
  };
}

export function stateTitle(state: StateDirectory): string {
  return `${state.name} Event Rentals: Companies by Region | Event Rental Finder`;
}

export function stateMetadata(state: StateDirectory): Metadata {
  return pageMetadata(stateTitle(state), state.description, state.path);
}

export function regionText(state: StateDirectory, region: StateRegion) {
  const providers = basedInRegion(state, region);
  // "Party Rentals" is a catch-all, so name the specific categories.
  const top = categoryCounts(providers)
    .filter(({ category }) => category.slug !== "party-rentals")
    .slice(0, 4)
    .map(({ category }) => category.name.toLowerCase().replace(/ rentals$/, "").replace(/^av /, "AV "));
  return {
    title: `${region.name} Event Rentals | Event Rental Finder`,
    description: `Compare ${providers.length} event rental companies based in ${region.name}. Browse ${top.slice(0, -1).join(", ")} and ${top.at(-1)} rentals by city.`,
  };
}

export function regionMetadata(state: StateDirectory, region: StateRegion): Metadata {
  const { title, description } = regionText(state, region);
  return pageMetadata(title, description, regionPath(state, region));
}
