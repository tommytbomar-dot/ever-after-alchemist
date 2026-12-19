import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GalleryLookbook } from "@/components/content/GalleryLookbook";
import {
  BrassDivider,
  EyebrowLabel,
  RevealBlock,
} from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Editorial Lookbook & Gallery",
  description:
    "Browse curated vignettes featuring our cream vintage British telephone booth, rotary audio guestbook, gilded Magic Mirror, and East Texas estate setups.",
};

export default function GalleryPage() {
  return (
    <div className="w-full">
      {/* Editorial Header */}
      <section className="bg-[#F8F3EB] border-b border-[#DAD6CA] pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-5">
            <EyebrowLabel>Editorial Lookbook</EyebrowLabel>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] text-[#2D2926] leading-[1.08] tracking-[0.06em]">
              Moments Framed in Ivory, Brass &amp; Candlelight
            </h1>
            <p className="font-serif-editorial italic text-2xl text-[#6B1A1A] leading-snug">
              Curated vignettes, styled details, and timeless twilight settings
              across East Texas.
            </p>
            <p className="text-[15.5px] text-[#5E5A56] leading-relaxed max-w-[60ch]">
              Filter by installation or celebration style, select any plate to
              open the fullscreen lookbook view with keyboard navigation, and
              note the styling touches that resonate with your venue.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lookbook Grid */}
      <section className="bg-[#FCFCF7] py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <GalleryLookbook />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#F2F0E9] border-t border-[#DAD6CA] py-20 md:py-24">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8 text-center">
          <RevealBlock className="space-y-6">
            <EyebrowLabel className="justify-center">
              Bring This Look to Your Venue
            </EyebrowLabel>
            <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] leading-tight">
              Tailored to Your Floral Palette &amp; Architecture
            </h2>
            <BrassDivider className="max-w-xs mx-auto" />
            <p className="text-[15.5px] text-[#5E5A56] leading-relaxed max-w-xl mx-auto">
              Every Forevermore Collection booking includes your choice of warm
              interior LED sign, styled floor dressing, and white-glove
              placement throughout East Texas.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/reserve"
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                Book This Look
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
              <Link
                href="/venues"
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#A68966] text-[#2D2926] hover:border-[#6B1A1A] hover:text-[#6B1A1A] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors"
              >
                View East Texas Venues
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
