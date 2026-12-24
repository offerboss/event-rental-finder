import Link from "next/link";
import type { Provider } from "@/types";

// Compact links for providers based outside a region that document coverage in
// it. Links only, so each provider keeps a single full listing.
export default function AlsoServing({
  items,
}: {
  items: { provider: Provider; cities: string[] }[];
}) {
  return (
    <ul className="mt-6 space-y-2 text-[15px] leading-7 text-[#1F2937]/75">
      {items.map(({ provider, cities }) => (
        <li key={provider.businessId}>
          <Link
            href={`/providers/${provider.slug}`}
            className="font-semibold text-[#2C7A78] hover:text-[#256866]"
          >
            {provider.name}
          </Link>
          {provider.city && ` (based in ${provider.city})`}: {cities.join(", ")}
        </li>
      ))}
    </ul>
  );
}
