import type { Metadata } from "next";
import Listing from "@/components/Listing";
import { og } from "@/lib/seo";

export const metadata: Metadata = { title: "New Silver Jewellery Arrivals", description: "The latest 925 sterling silver rings, earrings, necklaces and bracelets at Kohinoor Jewellery, Doha. New designs added every week, delivered across Qatar.", alternates: { canonical: "/new-arrivals" }, openGraph: og("/new-arrivals") };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Listing base="/new-arrivals" sp={await searchParams} preset={{ new: true }} title='New Arrivals' intro='The latest designs added to the Kohinoor collection.' />;
}
