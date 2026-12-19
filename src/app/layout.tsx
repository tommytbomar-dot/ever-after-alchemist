import type { Metadata } from "next";
import { Aboreto, Cormorant_Garamond, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BRAND_CONTACT } from "@/data/catalog";

const aboreto = Aboreto({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-aboreto",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const instrument = Instrument_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const rawSiteUrl = (
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.everafteralchemist.com"
).replace(/\/$/, "");
const fullSiteUrl = `${rawSiteUrl}${basePath}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${fullSiteUrl}/`),
  title: {
    default: "The Ever After Alchemist | Luxury Wedding & Event Rentals · East Texas",
    template: "%s | The Ever After Alchemist",
  },
  description:
    "Tyler & East Texas luxury wedding rentals featuring an authentic cream British telephone booth, vintage audio guestbook, and gilded Magic Mirror photo booth with white-glove delivery.",
  keywords: [
    "luxury wedding rentals East Texas",
    "Tyler TX wedding rentals",
    "vintage telephone booth rental Texas",
    "audio guestbook Tyler TX",
    "Magic Mirror photo booth East Texas",
    "The Ever After Alchemist",
    "The Villa Tyler wedding rentals",
    "Kiepersol wedding rentals",
    "High Hill Farm wedding rentals",
  ],
  openGraph: {
    title: "The Ever After Alchemist | Luxury Wedding & Event Rentals",
    description:
      "Vintage cream British telephone booth, rotary audio guestbook & curated East Texas event keepsakes — explore the interactive Experience Studio, live quote estimator & Client Portal.",
    url: `${fullSiteUrl}/`,
    siteName: "The Ever After Alchemist",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${fullSiteUrl}/images/og-share.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "The Ever After Alchemist cream vintage British telephone booth at golden hour",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Ever After Alchemist | East Texas Luxury Event Rentals",
    description:
      "Authentic vintage cream telephone booth, rotary audio guestbook & white-glove styling across Tyler, Longview, Lindale, Canton & East Texas.",
    images: [`${fullSiteUrl}/images/og-share.jpg`],
  },
  icons: {
    icon: `${basePath}/brand/logo-primary.png`,
    apple: `${basePath}/brand/logo-primary.png`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BRAND_CONTACT.name,
    description:
      "Luxury wedding and event rentals in Tyler & East Texas featuring a cream vintage British telephone booth, vintage rotary audio guestbook, and Magic Mirror photo booth.",
    url: "https://www.everafteralchemist.com",
    email: BRAND_CONTACT.email,
    telephone: "+1-214-466-3979",
    image: "https://www.everafteralchemist.com/images/hero-cream-booth.png",
    logo: "https://www.everafteralchemist.com/brand/logo-primary.png",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tyler",
      addressRegion: "TX",
      addressCountry: "US",
    },
    areaServed: [
      "Tyler, TX",
      "Bullard, TX",
      "Lindale, TX",
      "Arp, TX",
      "Longview, TX",
      "Canton, TX",
      "Jacksonville, TX",
      "Athens, TX",
      "Palestine, TX",
      "Dallas–Fort Worth, TX",
    ],
    priceRange: "$$",
    sameAs: [
      BRAND_CONTACT.socials.instagram,
      BRAND_CONTACT.socials.facebook,
      BRAND_CONTACT.socials.tiktok,
    ],
  };

  return (
    <html
      lang="en"
      className={`${aboreto.variable} ${cormorant.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[#FCFCF7] text-[#2D2926] antialiased grain-overlay flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
