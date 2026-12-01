import type { Metadata } from "next";
import Listing from "@/components/Listing";
import { og } from "@/lib/seo";

export const metadata: Metadata = { title: "Best-Selling Silver Jewellery in Qatar", description: "The 925 silver designs our customers in Qatar love most: rings, earrings, necklaces and bracelets from Kohinoor Jewellery, Doha.", alternates: { canonical: "/best-sellers" }, openGraph: og("/best-sellers") };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Listing base="/best-sellers" sp={await searchParams} preset={{ best: true }} title='Best Sellers' intro='The designs our customers in Qatar love most.' />;
}
