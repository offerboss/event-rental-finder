import Link from "next/link";
import AlsoServing from "@/components/AlsoServing";
import JsonLd from "@/components/JsonLd";
import {
  Breadcrumb,
  ProviderCtaPanel,
  Section,
  SectionHeading,
  cardClass,
  container,
  heroBackground,
} from "@/components/PageBlocks";
import ProviderRow from "@/components/ProviderRow";
import {
  LISTING_NOTE,
  alsoServingRegion,
  basedInRegion,
  categoryCounts,
  countLabel,
  equipmentCounts,
  regionPath,
  regionText,
  type StateDirectory,
} from "@/lib/stateDirectories";
import { WEBSITE_ID, absoluteUrl, breadcrumbList } from "@/lib/seo";
import type { Provider, StateRegion } from "@/types";

/** Providers by base city, largest group first; unconfirmed base cities last. */
function groupByCity(providers: Provider[]) {
  const groups = new Map<string, Provider[]>();
  for (const p of providers) {
    const city = p.city ?? "";
    groups.set(city, [...(groups.get(city) ?? []), p]);
  }
  return [...groups.entries()].sort(
    ([a, x], [b, y]) => Number(!a) - Number(!b) || y.length - x.length || a.localeCompare(b),
  );
}

/** Regional page: providers grouped by base city, plus others serving the area. */
export default function StateRegionPage({
  state,
  region,
}: {
  state: StateDirectory;
  region: StateRegion;
}) {
  const providers = basedInRegion(state, region);
  const cityGroups = groupByCity(providers);
  const equipment = equipmentCounts(providers, 6);
  const also = alsoServingRegion(state, region);
  const otherRegions = state.regions.filter((r) => r.slug !== region.slug);
  const { title, description } = regionText(state, region);
  const path = regionPath(state, region);
  const pageUrl = absoluteUrl(path);

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@type": "Place", name: `${region.name}, ${state.name}` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@id": `${pageUrl}#breadcrumb`,
        ...breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: state.name, path: state.path },
          { name: region.name, path },
        ]),
      },
    ],
  };

  return (
    <div className="flex-1 overflow-x-hidden bg-[#F8F5EF] text-[#1F2937]">
      <main>
        <JsonLd data={pageJsonLd} />
        <section className={heroBackground}>
          <div className={`${container} pb-14 pt-8 lg:pb-20 lg:pt-10`}>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Locations", href: "/locations" },
                { label: state.name, href: state.path },
                { label: region.name },
              ]}
            />
            <div className="mt-10 max-w-3xl lg:mt-14">
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#2C7A78]">
                <span aria-hidden className="h-px w-8 bg-[#C8A96B]" />
                {state.name} Directory
              </p>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#1F2937] sm:text-5xl lg:text-6xl">
                {region.name} Event Rentals
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#1F2937]/75">
                {countLabel(providers.length)} based in {region.name}. The region covers{" "}
                {region.summary} Compare what each one
                rents, its service area and how to reach it.
              </p>
            </div>
          </div>
        </section>

        <Section id="categories" tone="sand">
          <SectionHeading id="categories" title="What You Can Rent Here" />
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {categoryCounts(providers).map(({ category, providers: matches }) => (
              <li key={category.slug}>
                <Link
                  href={`/categories/${category.slug}`}
                  className={`${cardClass} inline-flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-medium text-[#1F2937] shadow-none transition hover:border-[#2C7A78] hover:text-[#2C7A78]`}
                >
                  {category.name}
                  <span className="text-[#1F2937]/60">{matches.length}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-[#1F2937]/65">
            Numbers show how many companies based here list each category. Links
            open our planning guides.
          </p>
          {equipment.length > 0 && (
            <p className="mt-5 max-w-3xl text-[15px] leading-7 text-[#1F2937]/75">
              Equipment listed most often in {region.name}:{" "}
              {equipment.map((e) => `${e.name} (${e.count})`).join(", ")}.
            </p>
          )}
          <Link
            href={`${state.path}#categories`}
            className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2C7A78] hover:text-[#256866]"
          >
            See {state.name} companies by category <span aria-hidden>→</span>
          </Link>
        </Section>

        <Section id="providers">
          <SectionHeading id="providers" title={`Companies Based in ${region.name}`} />
          <div className="mt-8 space-y-12">
            {cityGroups.map(([city, group]) => (
              <div key={city || "unconfirmed"}>
                <h3 className="font-serif text-2xl font-medium text-[#1F2937]">
                  {city || `${region.name} area`}
                </h3>
                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  {group.map((provider) => (
                    <ProviderRow
                      key={provider.businessId}
                      provider={provider}
                      showDocumentedMarkets
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          {also.length > 0 && (
            <div className="mt-12">
              <h3 className="font-serif text-2xl font-medium text-[#1F2937]">
                Based elsewhere, also serving {region.name}
              </h3>
              <AlsoServing items={also} />
            </div>
          )}
          <p className="mt-10 max-w-3xl rounded-xl border border-[#E8E1D5] bg-white px-5 py-4 text-sm leading-6 text-[#1F2937]/70">
            {LISTING_NOTE}
          </p>
        </Section>

        <Section id="other-regions" tone="sand">
          <SectionHeading id="other-regions" title={`Other ${state.name} Regions`} />
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {otherRegions.map((r) => (
              <li key={r.slug}>
                <Link
                  href={regionPath(state, r)}
                  className="inline-flex items-center rounded-full border border-[#E8E1D5] bg-white px-4 py-2 text-[15px] font-medium text-[#1F2937] transition hover:border-[#2C7A78] hover:text-[#2C7A78]"
                >
                  {r.name} ({basedInRegion(state, r).length})
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <Link
              href={state.path}
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2C7A78] hover:text-[#256866]"
            >
              All {state.name} event rentals <span aria-hidden>→</span>
            </Link>
            <Link
              href="/providers"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2C7A78] hover:text-[#256866]"
            >
              Event rental providers in other states <span aria-hidden>→</span>
            </Link>
          </div>
        </Section>

        <ProviderCtaPanel
          heading={`Own ${state.withArticle} Event Rental Company?`}
          description="If your company is missing or your listing needs to be updated, get in touch through our rental company page."
        />
      </main>
    </div>
  );
}
