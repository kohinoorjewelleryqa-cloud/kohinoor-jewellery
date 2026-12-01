import type { Metadata } from "next";
import Listing from "@/components/Listing";
import { og } from "@/lib/seo";

type SP = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = Object.values(sp).some((v) => v !== undefined && v !== "");
  return {
    title: "Shop Silver Jewellery Online in Qatar",
    description: "Browse every Kohinoor 925 sterling silver design: rings, earrings, necklaces, bracelets, anklets and sets, priced on today's silver rate with same-day delivery in Qatar.",
    alternates: { canonical: "/shop" },
    openGraph: og("/shop"),
    // Search results and filter combinations stay out of Google; the main shop page is indexed.
    robots: filtered ? { index: false, follow: true } : undefined,
  };
}

export default async function ShopPage({ searchParams }: { searchParams: SP }) {
  return <Listing base="/shop" sp={await searchParams} title="All Jewellery" intro="Every Kohinoor design in one place. Filter by metal, karat, stone, occasion and price, or search by name or SKU." />;
}
