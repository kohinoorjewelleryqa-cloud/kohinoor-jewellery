import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Listing from "@/components/Listing";
import { getCatalog } from "@/lib/catalog";
import { breadcrumbLd, ld, og } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getCatalog()).collections.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.name} Silver Jewellery Collection`,
    description: `${c.description ? `${c.description.trim()} ` : ""}925 sterling silver from Kohinoor Jewellery, Doha, with same-day delivery in Qatar.`,
    alternates: { canonical: `/collections/${slug}` },
    openGraph: og(`/collections/${slug}`),
  };
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const c = (await getCatalog()).collections.find((x) => x.slug === slug);
  if (!c) notFound();
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbLd([["Home", "/"], ["All Jewellery", "/shop"], [c.name, `/collections/${slug}`]]))} />
    <Listing base={`/collections/${slug}`} sp={await searchParams} preset={{ col: [slug] }} title={c.name} intro={c.description} crumbMid={["All Jewellery", "/shop"]} />
  </>;
}
