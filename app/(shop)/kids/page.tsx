import type { Metadata } from "next";
import Listing from "@/components/Listing";
import { og } from "@/lib/seo";

export const metadata: Metadata = { title: "Kids' Silver Jewellery in Qatar", description: "Light, safe 925 silver jewellery for children: small studs, bangles and chains. Gift-ready, with same-day delivery in Doha from Kohinoor Jewellery.", alternates: { canonical: "/kids" }, openGraph: og("/kids") };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Listing base="/kids" sp={await searchParams} preset={{ for: ["Kids"] }} title="Kids' Jewellery" intro='Light, safe designs for children: small studs, bangles and chains.' />;
}
