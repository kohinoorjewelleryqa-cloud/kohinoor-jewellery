import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Listing from "@/components/Listing";
import { getCatalog } from "@/lib/catalog";
import { breadcrumbLd, ld, og } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getCatalog()).categories.find((x) => x.slug === slug);
  if (!c) return {};
  const lower = c.name.toLowerCase();
  return {
    title: `Silver ${c.name} in Qatar`,
    description: `Shop 925 sterling silver ${lower} online at Kohinoor Jewellery, Doha. ${c.intro ? `${c.intro.trim()} ` : ""}Priced on today's silver rate, with same-day delivery in Qatar.`,
    alternates: { canonical: `/jewellery/${slug}` },
    openGraph: og(`/jewellery/${slug}`, { title: `Silver ${c.name} | Kohinoor Jewellery Qatar` }),
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const c = (await getCatalog()).categories.find((x) => x.slug === slug);
  if (!c) notFound();
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbLd([["Home", "/"], ["All Jewellery", "/shop"], [c.name, `/jewellery/${slug}`]]))} />
    <Listing base={`/jewellery/${slug}`} sp={await searchParams} preset={{ cat: [slug] }} title={c.name} intro={c.intro} crumbMid={["All Jewellery", "/shop"]} />
  </>;
}
