import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { VenueTrustMarquee } from "@/components/home/VenueTrustMarquee";
import { AlchemyPillars } from "@/components/home/AlchemyPillars";
import { SignatureShowcase } from "@/components/home/SignatureShowcase";
import { HowItWorksTimeline } from "@/components/home/HowItWorksTimeline";
import { TestimonialsChapter } from "@/components/home/TestimonialsChapter";
import { FinalCtaBanner } from "@/components/home/FinalCtaBanner";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const rawSiteUrl = (
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.everafteralchemist.com"
).replace(/\/$/, "");
const fullSiteUrl = `${rawSiteUrl}${basePath}`;

export const metadata: Metadata = {
  title: "The Ever After Alchemist | East Texas Heirloom Event Rentals",
  description:
    "Every love story deserves a little magic. Authentic cream British telephone booth, vintage rotary audio guestbook, and white-glove wedding rentals across Tyler & East Texas.",
  alternates: {
    canonical: `${fullSiteUrl}/`,
  },
  openGraph: {
    title: "The Ever After Alchemist | East Texas Heirloom Event Rentals",
    description:
      "Vintage cream telephone booth, rotary audio guestbook, and archival keepsakes handcrafted for weddings, vineyards, and estates across Tyler & East Texas.",
    url: `${fullSiteUrl}/`,
    images: [
      {
        url: `${fullSiteUrl}/images/og-share.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Porcelain cream vintage British telephone booth styled for an East Texas wedding at golden hour",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VenueTrustMarquee />
      <AlchemyPillars />
      <SignatureShowcase />
      <HowItWorksTimeline />
      <TestimonialsChapter />
      <FinalCtaBanner />
    </>
  );
}
