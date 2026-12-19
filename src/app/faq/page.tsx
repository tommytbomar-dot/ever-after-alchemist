import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FAQ_ITEMS } from "@/data/catalog";
import { FaqAccordion } from "@/components/content/FaqAccordion";
import {
  BrassDivider,
  EyebrowLabel,
  RevealBlock,
} from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Clear answers on booking retainers, East Texas delivery zones, outdoor weather safety, audio guestbook keepsakes, custom vinyl records, and Magic Mirror waitlist access.",
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Editorial Header */}
      <section className="bg-[#F8F3EB] border-b border-[#DAD6CA] pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-5">
            <EyebrowLabel>Help &amp; Guidance</EyebrowLabel>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] text-[#2D2926] leading-[1.08] tracking-[0.06em]">
              Frequently Asked Questions
            </h1>
            <p className="font-serif-editorial italic text-2xl text-[#6B1A1A] leading-snug">
              Plain answers so wedding planning feels calm from the very first
              inquiry.
            </p>
            <p className="text-[15.5px] text-[#5E5A56] leading-relaxed max-w-[60ch]">
              Browse by topic or search directly for retainers, weather backups,
              travel zones, power requirements, custom welcome greetings, or our
              Magic Mirror Priority Waitlist.
            </p>
          </div>
        </div>
      </section>

      {/* Searchable FAQ Accordion */}
      <section className="bg-[#FCFCF7] py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <FaqAccordion />
        </div>
      </section>

      {/* Bottom Navigation Strip */}
      <section className="bg-[#F2F0E9] border-t border-[#DAD6CA] py-16 md:py-20">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8 text-center">
          <RevealBlock className="space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl text-[#2D2926]">
              Ready to Review Dates &amp; Collections?
            </h2>
            <BrassDivider className="max-w-[200px] mx-auto" />
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/reserve"
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                Check Date Availability
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
              <Link
                href="/rental-policy"
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#A68966] text-[#2D2926] hover:border-[#6B1A1A] hover:text-[#6B1A1A] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors"
              >
                Rental &amp; Cancellation Policy
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
