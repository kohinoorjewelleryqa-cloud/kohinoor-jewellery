import type { Metadata } from "next";
import Listing from "@/components/Listing";
import { og } from "@/lib/seo";

export const metadata: Metadata = { title: "Men's Silver Jewellery in Qatar", description: "925 sterling silver chains, signet rings, bracelets and cufflinks for men. Priced on today's silver rate, with same-day delivery across Qatar from Kohinoor Jewellery, Doha.", alternates: { canonical: "/men" }, openGraph: og("/men") };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Listing base="/men" sp={await searchParams} preset={{ for: ["Men"] }} title="Men's Jewellery" intro='Chains, signet rings, bracelets and cufflinks for men.' />;
}
