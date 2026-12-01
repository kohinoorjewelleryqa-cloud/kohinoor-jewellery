import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Kohinoor Jewellery | 925 Sterling Silver Jewellery in Qatar", template: "%s | Kohinoor Jewellery Qatar" },
  description: "Shop 925 sterling silver rings, earrings, necklaces, bracelets and anklets online in Qatar, priced on today's silver rate. Visit us in the Gold Souq, Doha, or order for same-day delivery.",
  applicationName: "Kohinoor Jewellery",
  keywords: ["silver jewellery Qatar", "925 sterling silver Doha", "silver rings Qatar", "silver earrings Doha", "silver necklace Qatar", "silver bracelet Qatar", "anklets Qatar", "jewellery shop Gold Souq Doha", "silver rate Qatar", "Kohinoor Jewellery"],
  category: "shopping",
  openGraph: { siteName: "Kohinoor Jewellery", type: "website", locale: "en_QA" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Optional: the code from Google Search Console's "HTML tag" method, set in Vercel as GOOGLE_SITE_VERIFICATION.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
};
// No pinch or double-tap zoom on phones (the layout is built to fit every screen).
export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 1, userScalable: false, viewportFit: "cover", themeColor: "#0D1B36" };

const themeScript = `try{var t=localStorage.getItem("kj_theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Figtree:wght@400;500;600;700&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
