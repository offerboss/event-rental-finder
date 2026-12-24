import { arizonaRegions, type ArizonaRegion } from "@/content/arizonaRegions";
import { arizonaProviders } from "@/content/providersArizona";
import { categories } from "@/content/categories";
import { providersForRegion } from "@/lib/providers";
import type { Provider } from "@/types";

export const ARIZONA_PATH = "/locations/arizona";

export const LISTING_NOTE =
  "Listings are compiled from publicly available business information. Not every business has been independently verified, and a listing is not an endorsement. Service areas, inventory and availability can change, so confirm the details with the company before you book.";

export function arizonaRegionPath(region: ArizonaRegion): string {
  return region.hasPage ? `${ARIZONA_PATH}/${region.slug}` : `${ARIZONA_PATH}#${region.slug}`;
}

/** Providers based in the region. Every provider is in exactly one region. */
export function basedInRegion(region: ArizonaRegion): Provider[] {
  return providersForRegion(arizonaProviders, region.slug);
}

/** The region's cities that this provider documents as a service area. */
export function documentedCitiesInRegion(provider: Provider, region: ArizonaRegion): string[] {
  return (provider.documentedMarkets ?? [])
    .map((market) => market.replace(/, AZ$/, ""))
    .filter((city) => region.cities.includes(city));
}

/** Providers based elsewhere in Arizona that document coverage in the region. */
export function alsoServingRegion(region: ArizonaRegion) {
  return arizonaProviders
    .filter((p) => p.primaryRegion !== region.slug)
    .map((provider) => ({ provider, cities: documentedCitiesInRegion(provider, region) }))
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

export function countLabel(n: number): string {
  return `${n} ${n === 1 ? "provider" : "providers"}`;
}

export { arizonaProviders, arizonaRegions };
