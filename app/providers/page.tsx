import type { Metadata } from "next";
import Link from "next/link";
import {
  Breadcrumb,
  ProviderCtaPanel,
  Section,
  SectionHeading,
  container,
  heroBackground,
  linkCardClass,
} from "@/components/PageBlocks";
import { categories } from "@/content/categories";
import { socialMeta } from "@/lib/seo";
import { LISTING_NOTE, countLabel, providerStates } from "@/lib/stateDirectories";

const stateNames = new Intl.ListFormat("en-US", { type: "conjunction" }).format(
  providerStates.map((state) => state.name),
);

const TITLE = "Event Rental Providers by State | Event Rental Finder";
const DESCRIPTION = `Browse event rental companies in ${stateNames}. Explore local providers, rental categories, service areas, and contact information.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/providers" },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: "/providers" }),
};

export default function ProvidersPage() {
  return (
    <div className="flex-1 overflow-x-hidden bg-[#F8F5EF] text-[#1F2937]">
      <main>
        <section className={heroBackground}>
          <div className={`${container} pb-12 pt-8 lg:pb-16 lg:pt-10`}>
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Providers" }]} path="/providers" />
            <div className="mt-10 max-w-3xl">
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#2C7A78]">
                <span aria-hidden className="h-px w-8 bg-[#C8A96B]" />
                Provider Directory
              </p>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#1F2937] sm:text-5xl lg:text-6xl">
                Browse Event Rental Providers by State
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#1F2937]/75">
                Find event rental companies across {stateNames}. Choose your
                state to browse local providers, compare rental categories, and
                explore service areas.
              </p>
            </div>
          </div>
        </section>

        <Section id="states">
          <SectionHeading id="states" title="Choose Your State" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {providerStates.map((state) => (
              <li key={state.name}>
                <Link href={state.href} className={`${linkCardClass} flex h-full flex-col p-6 sm:p-8`}>
                  <h3 className="font-serif text-3xl font-medium text-[#1F2937]">{state.name}</h3>
                  <p className="mt-1.5 text-[15px] text-[#1F2937]/70">{countLabel(state.count)}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2C7A78]">
                    Browse Providers
                    <span
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-[#1F2937]/65">{LISTING_NOTE}</p>
        </Section>

        <Section id="categories" tone="sand">
          <SectionHeading
            id="categories"
            title="Not Sure What You Need?"
            intro="Our category guides cover rental types, sizing and what to ask before you book."
          />
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/categories/${category.slug}`}
                  className="inline-flex items-center rounded-full border border-[#E8E1D5] bg-white px-4 py-2 text-[15px] font-medium text-[#1F2937] transition hover:border-[#2C7A78] hover:text-[#2C7A78]"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <div className="pt-8 lg:pt-10">
          <ProviderCtaPanel
            heading="Own an Event Rental Company?"
            description="If your company is missing from Event Rental Finder or your listing needs to be updated, request a listing or provider update."
          />
        </div>
      </main>
    </div>
  );
}
