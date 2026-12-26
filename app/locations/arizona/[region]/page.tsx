import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StateRegionPage from "@/components/StateRegionPage";
import { arizona, regionMetadata, regionsWithPages } from "@/lib/stateDirectories";

type Props = { params: Promise<{ region: string }> };

const regions = regionsWithPages(arizona);

// Only regions with enough providers have a page; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return regions.map((r) => ({ region: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region: slug } = await params;
  const region = regions.find((r) => r.slug === slug);
  return region ? regionMetadata(arizona, region) : {};
}

export default async function ArizonaRegionPage({ params }: Props) {
  const { region: slug } = await params;
  const region = regions.find((r) => r.slug === slug);
  if (!region) notFound();
  return <StateRegionPage state={arizona} region={region} />;
}
