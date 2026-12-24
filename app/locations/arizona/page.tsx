import type { Metadata } from "next";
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
  linkCardClass,
  primaryActionClass,
  secondaryActionClass,
} from "@/components/PageBlocks";
import ProviderRow from "@/components/ProviderRow";
import {
  ARIZONA_PATH,
  LISTING_NOTE,
  alsoServingRegion,
  arizonaProviders,
  arizonaRegionPath,
  arizonaRegions,
  basedInRegion,
  categoryCounts,
  countLabel,
} from "@/lib/arizona";
import { WEBSITE_ID, absoluteUrl, breadcrumbList, socialMeta } from "@/lib/seo";

const TITLE = "Arizona Event Rentals: Companies by Region | Event Rental Finder";
const DESCRIPTION = `Browse ${arizonaProviders.length} Arizona event rental companies by region and category, from tents, tables and chairs to inflatables and photo booths, in Phoenix, Tucson and Northern Arizona.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: ARIZONA_PATH },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: ARIZONA_PATH }),
};

const regionStats = arizonaRegions.map((region) => {
  const providers = basedInRegion(region);
  return { region, providers, categories: categoryCounts(providers) };
});
const pagedRegions = regionStats.filter((r) => r.region.hasPage);
const smallRegions = regionStats.filter((r) => !r.region.hasPage && r.providers.length > 0);
const categoryStats = categoryCounts(arizonaProviders);

const pageUrl = absoluteUrl(ARIZONA_PATH);
const pageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@type": "State", name: "Arizona" },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@id": `${pageUrl}#breadcrumb`,
      ...breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Locations", path: "/locations" },
        { name: "Arizona", path: ARIZONA_PATH },
      ]),
    },
  ],
};

export default function ArizonaPage() {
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
                { label: "Arizona" },
              ]}
            />
            <div className="mt-10 max-w-3xl lg:mt-14">
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#2C7A78]">
                <span aria-hidden className="h-px w-8 bg-[#C8A96B]" />
                Arizona Directory
              </p>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#1F2937] sm:text-5xl lg:text-6xl">
                Event Rentals in Arizona
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#1F2937]/75">
                Find Arizona companies that rent tents, tables and chairs,
                inflatables, photo booths, dance floors, staging and more.
                Start with the region where your event is happening, or look up
                the equipment you need.
              </p>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E8E1D5] bg-white px-4 py-1.5 text-sm font-medium text-[#1F2937]">
                <span aria-hidden className="h-2 w-2 rounded-full bg-[#C8A96B]" />
                {arizonaProviders.length} Arizona providers
              </p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <Link href="#regions" className={primaryActionClass}>
                  Browse by Region
                </Link>
                <Link href="#categories" className={secondaryActionClass}>
                  Browse by Category
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Section id="regions">
          <SectionHeading
            id="regions"
            title="Arizona Event Rentals by Region"
            intro="Companies are grouped by where they are based. Some also serve other parts of the state."
          />
          <ul className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-3 lg:gap-8">
            {pagedRegions.map(({ region, providers, categories }) => (
              <li key={region.slug}>
                <Link
                  href={arizonaRegionPath(region)}
                  className={`${linkCardClass} flex h-full flex-col p-6`}
                >
                  <h3 className="font-serif text-2xl font-medium text-[#1F2937]">{region.name}</h3>
                  <p className="mt-1 text-[15px] font-semibold text-[#2C7A78]">
                    {countLabel(providers.length)}
                  </p>
                  <p className="mt-3 text-[15px] leading-7 text-[#1F2937]/70">{region.summary}</p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[#1F2937]/60">
                    Most listed: {categories.slice(0, 3).map((c) => c.category.name).join(", ")}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2C7A78]">
                    View {region.name} Providers <span aria-hidden>→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="categories" tone="sand">
          <SectionHeading
            id="categories"
            title="Arizona Rental Companies by Category"
            intro="Open a category to see which companies offer it and where they are based."
          />
          <div className="mt-8 space-y-3">
            {categoryStats.map(({ category, providers }) => (
              <details key={category.slug} className={`${cardClass} group`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C7A78] [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-xl font-medium text-[#1F2937]">
                    {category.name}{" "}
                    <span className="font-sans text-[15px] text-[#1F2937]/60">
                      ({countLabel(providers.length)})
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="shrink-0 text-xl text-[#2C7A78] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6">
                  <ul className="grid gap-x-6 gap-y-2 text-[15px] leading-6 sm:grid-cols-2 lg:grid-cols-3">
                    {providers.map((provider) => (
                      <li key={provider.businessId}>
                        <Link
                          href={`/providers/${provider.slug}`}
                          className="font-medium text-[#2C7A78] hover:text-[#256866]"
                        >
                          {provider.name}
                        </Link>
                        {provider.city && (
                          <span className="text-[#1F2937]/60">, {provider.city}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2C7A78] hover:text-[#256866]"
                  >
                    {category.name} planning guide <span aria-hidden>→</span>
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </Section>

        {smallRegions.map(({ region, providers }) => {
          const also = alsoServingRegion(region);
          return (
            <Section key={region.slug} id={region.slug}>
              <SectionHeading
                id={region.slug}
                title={`${region.name} Event Rental Companies`}
                intro={region.summary}
              />
              <div className="mt-8 grid gap-4 lg:grid-cols-2">
                {providers.map((provider) => (
                  <ProviderRow key={provider.businessId} provider={provider} showDocumentedMarkets />
                ))}
              </div>
              {also.length > 0 && (
                <>
                  <h3 className="mt-10 font-serif text-2xl font-medium text-[#1F2937]">
                    Based elsewhere, also serving {region.name}
                  </h3>
                  <AlsoServing items={also} />
                </>
              )}
            </Section>
          );
        })}

        <Section id="before-you-book" tone="sand">
          <SectionHeading id="before-you-book" title="Before You Book" />
          <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-5 text-[15px] leading-7 text-[#1F2937]/75 marker:text-[#C8A96B]">
            <li>
              Ask whether delivery to your venue is included. A company&rsquo;s
              listed service area doesn&rsquo;t say what delivery costs.
            </li>
            <li>Ask who sets up and takes down the equipment, and when.</li>
            <li>
              For outdoor events, ask how tents and inflatables are anchored
              and what happens if the weather turns.
            </li>
            <li>
              Check with your venue or city whether you need a permit or proof
              of insurance.
            </li>
            <li>
              Sizing a tent? Start with{" "}
              <Link
                href="/resources/what-size-tent-do-i-need"
                className="font-semibold text-[#2C7A78] hover:text-[#256866]"
              >
                our tent size guide
              </Link>
              .
            </li>
          </ul>
          <p className="mt-8 max-w-3xl rounded-xl border border-[#E8E1D5] bg-white px-5 py-4 text-sm leading-6 text-[#1F2937]/70">
            {LISTING_NOTE}
          </p>
        </Section>

        <ProviderCtaPanel
          heading="Own an Arizona Event Rental Company?"
          description="If your company is missing or your listing needs to be updated, get in touch through our rental company page."
        />
      </main>
    </div>
  );
}
