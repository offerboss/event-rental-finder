import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbList } from "@/lib/seo";

// Shared building blocks for the ERF content pages (locations hub + city pages).

export const container = "mx-auto max-w-7xl px-6";

export const cardClass =
  "rounded-2xl border border-[#E8E1D5] bg-white shadow-[0_4px_20px_-8px_rgba(30,42,54,0.12)]";

export const linkCardClass = `group ${cardClass} transition duration-200 hover:-translate-y-0.5 hover:border-[#C8A96B] hover:shadow-[0_14px_36px_-12px_rgba(30,42,54,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C7A78]`;

export const heroBackground =
  "border-b border-[#E8E1D5] bg-[radial-gradient(ellipse_at_top_right,rgba(200,169,107,0.14),transparent_60%)]";

// Body copy can reference an internal page with `[label](/path)` markdown-link
// syntax. This renders that as a real Next Link inline; plain strings (with
// no such syntax) render exactly as-is. Shared by the resource article and
// location page templates so both use one link-parsing implementation.
export function renderRichText(text: string): React.ReactNode {
  const pattern = /\[([^\]]+)\]\((\/[a-z0-9\-/]*)\)/gi;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    nodes.push(
      <Link
        key={key++}
        href={match[2]}
        className="font-semibold text-[#2C7A78] underline decoration-[#2C7A78]/30 underline-offset-4 transition hover:text-[#256866] hover:decoration-[#2C7A78]"
      >
        {match[1]}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export function Breadcrumb({
  items,
  path,
}: {
  items: { label: string; href?: string }[];
  /** The page's own path. Set it to add BreadcrumbList data, on pages that don't already include it. */
  path?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[#1F2937]/60">
      {path && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            ...breadcrumbList(items.map((i) => ({ name: i.label, path: i.href ?? path }))),
          }}
        />
      )}
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden>/</span>}
            {item.href ? (
              <Link href={item.href} className="transition hover:text-[#2C7A78]">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-[#1F2937]">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Section({
  id,
  tone = "ivory",
  children,
}: {
  id: string;
  tone?: "ivory" | "sand";
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={`py-14 lg:py-20 ${tone === "sand" ? "bg-[#F2EEE7]" : ""}`}
    >
      <div className={container}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  title,
  intro,
}: {
  id: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className="font-serif text-3xl font-medium tracking-tight text-[#1F2937] sm:text-4xl"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-3 text-lg leading-8 text-[#1F2937]/70">{intro}</p>
      )}
    </div>
  );
}

export function ProviderCtaPanel({
  heading,
  description,
}: {
  heading: string;
  description: string;
}) {
  return (
    <section className={`${container} pb-16 pt-6 lg:pb-24 lg:pt-10`}>
      <div className="rounded-3xl bg-[#1F2937] px-6 py-12 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-14">
        <div className="max-w-2xl">
          <span aria-hidden className="block h-0.5 w-10 bg-[#C8A96B]" />
          <h2 className="mt-5 font-serif text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/75">{description}</p>
        </div>
        <Link
          href="/for-rental-companies"
          className="mt-8 inline-flex h-12 shrink-0 items-center justify-center rounded-lg bg-[#2C7A78] px-8 text-base font-semibold text-white transition hover:bg-[#348f8c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:mt-0"
        >
          Get Featured on Event Rental Finder <span aria-hidden className="ml-2">→</span>
        </Link>
      </div>
    </section>
  );
}

// Shared provider sign-up panel for city pages. Conversion copy only, the
// same on every city page; local SEO copy stays in each location's data.
export const CITY_PROVIDER_CTA = {
  heading: "Run an Event Rental Business?",
  description:
    "List your company on Event Rental Finder so people planning events in the cities you serve can find you.",
};

export function CityProviderCta() {
  return (
    <ProviderCtaPanel
      heading={CITY_PROVIDER_CTA.heading}
      description={CITY_PROVIDER_CTA.description}
    />
  );
}

export const primaryActionClass =
  "inline-flex h-12 items-center justify-center rounded-lg bg-[#2C7A78] px-7 text-base font-semibold text-white transition hover:bg-[#256866] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C7A78]";

export const secondaryActionClass =
  "inline-flex h-12 items-center justify-center rounded-lg border border-[#E8E1D5] bg-white px-7 text-base font-semibold text-[#1F2937] transition hover:border-[#2C7A78] hover:text-[#2C7A78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C7A78]";

// Centered panel used when a content collection has no entries yet.
// The first action is styled as the primary button, the rest as secondary.
export function EmptyStatePanel({
  icon,
  heading,
  description,
  actions,
}: {
  icon: React.ReactNode;
  heading: string;
  description: string;
  actions: { label: string; href: string }[];
}) {
  return (
    <div className="rounded-3xl border border-[#E8E1D5] bg-white px-6 py-12 text-center shadow-[0_4px_20px_-8px_rgba(30,42,54,0.12)] sm:px-10 lg:py-16">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C8A96B]/50 bg-[#F8F5EF] text-[#2C7A78]">
        {icon}
      </span>
      <h2 className="mt-6 font-serif text-3xl font-medium tracking-tight text-[#1F2937] sm:text-4xl">
        {heading}
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-lg leading-8 text-[#1F2937]/70">
        {description}
      </p>
      <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {actions.map((action, index) => (
          <Link
            key={action.href}
            href={action.href}
            className={index === 0 ? primaryActionClass : secondaryActionClass}
          >
            {action.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
