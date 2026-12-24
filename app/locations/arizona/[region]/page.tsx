import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
import type { ArizonaRegion } from "@/content/arizonaRegions";
import {
  ARIZONA_PATH,
  LISTING_NOTE,
  alsoServingRegion,
  arizonaRegionPath,
  arizonaRegions,
  basedInRegion,
  categoryCounts,
  countLabel,
} from "@/lib/arizona";
import { WEBSITE_ID, absoluteUrl, breadcrumbList, socialMeta } from "@/lib/seo";
import type { Provider } from "@/types";

type Props = { params: Promise<{ region: string }> };

const pagedRegions = arizonaRegions.filter((r) => r.hasPage);

// Only regions with enough providers have a page; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return pagedRegions.map((r) => ({ region: r.slug }));
}

function regionMeta(region: ArizonaRegion) {
  const providers = basedInRegion(region);
  const top = categoryCounts(providers).slice(0, 4).map((c) => c.category.name.toLowerCase());
  return {
    title: `${region.name} Event Rentals | Event Rental Finder`,
    description: `Compare ${providers.length} event rental companies based in ${region.name}, including ${top.slice(0, -1).join(", ")} and ${top.at(-1)}. See locations, service areas and contact details.`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region: slug } = await params;
  const region = pagedRegions.find((r) => r.slug === slug);
  if (!region) return {};
  const { title, description } = regionMeta(region);
  const path = arizonaRegionPath(region);
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMeta({ title, description, path }),
  };
}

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

export default async function ArizonaRegionPage({ params }: Props) {
  const { region: slug } = await params;
  const region = pagedRegions.find((r) => r.slug === slug);
  if (!region) notFound();

  const providers = basedInRegion(region);
  const cityGroups = groupByCity(providers);
  const also = alsoServingRegion(region);
  const otherRegions = arizonaRegions.filter((r) => r.slug !== region.slug);
  const { title, description } = regionMeta(region);
  const path = arizonaRegionPath(region);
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
        about: { "@type": "Place", name: `${region.name}, Arizona` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@id": `${pageUrl}#breadcrumb`,
        ...breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: "Arizona", path: ARIZONA_PATH },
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
                { label: "Arizona", href: ARIZONA_PATH },
                { label: region.name },
              ]}
            />
            <div className="mt-10 max-w-3xl lg:mt-14">
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#2C7A78]">
                <span aria-hidden className="h-px w-8 bg-[#C8A96B]" />
                Arizona Directory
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
          <SectionHeading id="other-regions" title="Other Arizona Regions" />
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {otherRegions.map((r) => (
              <li key={r.slug}>
                <Link
                  href={arizonaRegionPath(r)}
                  className="inline-flex items-center rounded-full border border-[#E8E1D5] bg-white px-4 py-2 text-[15px] font-medium text-[#1F2937] transition hover:border-[#2C7A78] hover:text-[#2C7A78]"
                >
                  {r.name} ({basedInRegion(r).length})
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={ARIZONA_PATH}
            className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2C7A78] hover:text-[#256866]"
          >
            All Arizona event rentals <span aria-hidden>→</span>
          </Link>
        </Section>

        <ProviderCtaPanel
          heading="Own an Arizona Event Rental Company?"
          description="If your company is missing or your listing needs to be updated, get in touch through our rental company page."
        />
      </main>
    </div>
  );
}
