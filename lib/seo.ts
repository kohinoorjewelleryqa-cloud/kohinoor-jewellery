/**
 * Search engine setup: the site's address and the structured data Google reads
 * (shop details, breadcrumbs, search box).
 */
import type { Settings } from "./types";

/** The live address. Production always uses it, so a missing or outdated NEXT_PUBLIC_SITE_URL can't send Google to the wrong place. */
export const PROD_URL = "https://www.kohinoorjewelleryqa.shop";
const envUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, "");
export const SITE = process.env.VERCEL_ENV === "production" ? PROD_URL : envUrl || "http://localhost:3000";

export const BRAND = "Kohinoor Jewellery";
const FALLBACK_ADDRESS = "Gold Center, Old Gold Souq (beside Al Fardan), Old Al Ghanim, Doha, Qatar";

/** Shop address from the admin settings, or the showroom address while the setting still holds the placeholder. */
export function storeAddress(s: Settings) {
  const a = (s.address || "").trim();
  return !a || /showroom address/i.test(a) ? FALLBACK_ADDRESS : a;
}

/** The shop as a local jewellery store (Google Search and Maps). */
export function storeLd(s: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    "@id": `${SITE}/#store`,
    name: BRAND,
    alternateName: "Kohinoor Jewellery Qatar",
    description: "925 sterling silver jewellery in Doha, Qatar: rings, earrings, necklaces, bracelets, anklets and sets, priced on today's silver rate.",
    url: SITE,
    logo: `${SITE}/icon.png`,
    image: `${SITE}/opengraph-image.jpg`,
    telephone: s.phone || undefined,
    email: s.email || undefined,
    priceRange: "QAR",
    currenciesAccepted: "QAR",
    address: { "@type": "PostalAddress", streetAddress: storeAddress(s), addressLocality: "Doha", addressCountry: "QA" },
    areaServed: { "@type": "Country", name: "Qatar" },
    contactPoint: s.whatsapp ? { "@type": "ContactPoint", telephone: `+${s.whatsapp}`, contactType: "customer service", availableLanguage: ["English", "Arabic"] } : undefined,
  };
}

/** Lets Google show a search box for the site in its results. */
export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    name: BRAND,
    url: SITE,
    publisher: { "@id": `${SITE}/#store` },
    potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${SITE}/shop?q={search_term_string}` }, "query-input": "required name=search_term_string" },
  };
}

/** Breadcrumb trail shown under the result in Google. Paths are relative to the site. */
export function breadcrumbLd(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })),
  };
}

/** The site's share image (WhatsApp, Facebook, Instagram link previews). */
export const SHARE_IMAGE = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Kohinoor Jewellery: 925 sterling silver jewellery, Gold Souq, Doha, Qatar" };

/** Link-preview details for a page. A page that sets its own preview loses the site defaults, so they are repeated here. */
export function og(path: string, extra: { title?: string; description?: string; images?: { url: string; alt?: string }[] } = {}) {
  return { siteName: BRAND, type: "website" as const, locale: "en_QA", url: path, ...extra, images: extra.images?.length ? extra.images : [SHARE_IMAGE] };
}

/** A <script type="application/ld+json"> body, safe to put in the page. */
export const ld = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
