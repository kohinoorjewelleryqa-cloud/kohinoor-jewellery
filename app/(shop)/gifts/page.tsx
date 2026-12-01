import type { Metadata } from "next";
import Listing from "@/components/Listing";
import { og } from "@/lib/seo";

export const metadata: Metadata = { title: "Silver Jewellery Gifts in Qatar", description: "Gift-ready 925 silver jewellery for birthdays, Eid, anniversaries and National Day, gift-wrapped and delivered across Qatar from Kohinoor Jewellery, Doha.", alternates: { canonical: "/gifts" }, openGraph: og("/gifts") };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Listing base="/gifts" sp={await searchParams} preset={{ occ: ["Gifting"] }} title='Gifts' intro='Gift-ready jewellery for birthdays, Eid and every celebration, delivered across Qatar.' />;
}
