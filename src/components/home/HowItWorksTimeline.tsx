import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Disc3,
  Mic,
  Palette,
} from "lucide-react";
import { EyebrowLabel, RevealBlock } from "@/components/ui/MotionPrimitives";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Select & Style",
    icon: Palette,
    summary:
      "Choose The Forevermore Collection or tabletop rotary guestbook, then preview warm LED scripts, floor runners, and handset finishes in our Experience Studio.",
    meta: "Online · 2 min",
  },
  {
    number: "02",
    title: "Hold Your Date",
    icon: CalendarCheck,
    summary:
      "Submit your date and venue for a written concierge reply within 24 hours. A 50% retainer officially locks your calendar, with $0 payment processing fees.",
    meta: "Balance due 14 days prior",
  },
  {
    number: "03",
    title: "Record Your Greeting",
    icon: Mic,
    summary:
      "Draft a heartfelt welcome using our wedding prompts and record it straight from your phone. We preload your voice before our crew arrives on site.",
    meta: "Wire-free & effortless",
  },
  {
    number: "04",
    title: "Relive Every Voice",
    icon: Disc3,
    summary:
      "We collect the installation after your celebration, warmth-master every recording, and deliver your private Digital Keepsake Vault — ready to press onto vinyl.",
    meta: "WAV & MP3 archive",
  },
] as const;

export function HowItWorksTimeline() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="relative w-full bg-[#FCFCF7] py-20 md:py-28 lg:py-32 border-t border-[#DAD6CA]/80"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-18">
          <div className="max-w-[640px]">
            <EyebrowLabel>White-Glove Process</EyebrowLabel>
            <h2
              id="how-it-works-heading"
              className="mt-5 font-display text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.14] tracking-[0.06em] text-[#2D2926] uppercase"
            >
              How Your{" "}
              <span className="font-serif-editorial italic normal-case tracking-[0.01em] text-[#6B1A1A] font-normal text-[1.1em]">
                Evening
              </span>{" "}
              Unfolds
            </h2>
          </div>

          <p className="max-w-[44ch] text-[15px] leading-[1.7] text-[#5E5A56]">
            Four unhurried chapters from your first style preview to the quiet
            morning you hear every toast back together.
          </p>
        </RevealBlock>

        {/* Connected Brass Timeline */}
        <div className="relative">
          {/* Horizontal desktop brass rule connecting medallions */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-[calc(12.5%)] right-[calc(12.5%)] h-[1px] bg-gradient-to-r from-[#A68966]/25 via-[#A68966]/75 to-[#A68966]/25"
          />

          {/* Vertical mobile brass rule */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-7 bottom-7 left-7 w-[1px] bg-gradient-to-b from-[#A68966]/70 via-[#A68966]/45 to-[#A68966]/20"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.number} className="relative pl-20 lg:pl-0">
                  <RevealBlock
                    delay={0.08 * index}
                    className="flex flex-col lg:items-center lg:text-center"
                  >
                    {/* Brass Medallion */}
                    <div className="absolute left-0 top-0 lg:static z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#A68966] bg-[#FCFCF7] shadow-[0_0_0_6px_#FCFCF7]">
                      <Icon
                        className="h-5 w-5 text-[#6B1A1A]"
                        strokeWidth={1.35}
                      />
                    </div>

                    <p className="mt-0 lg:mt-7 font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#7D6345]">
                      {step.number} · Step
                    </p>

                    <h3 className="mt-2 font-display text-[17px] tracking-[0.09em] text-[#2D2926] uppercase">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-[14px] leading-[1.7] text-[#5E5A56] max-w-[34ch] lg:mx-auto">
                      {step.summary}
                    </p>

                    <span className="mt-4 inline-flex items-center rounded-full border border-[#DAD6CA] bg-[#F8F3EB] px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#5E5A56]">
                      {step.meta}
                    </span>
                  </RevealBlock>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Bottom calm CTA strip */}
        <RevealBlock delay={0.28} className="mt-16 pt-8 border-t border-[#DAD6CA] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-serif-editorial italic text-[19px] text-[#2D2926]">
            Accepting a limited number of East Texas celebrations each weekend
            to ensure unhurried care.
          </p>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <Link
              href="/experience-studio"
              className="inline-flex items-center gap-2 text-[12px] font-mono-tabular uppercase tracking-[0.16em] text-[#2D2926] hover:text-[#6B1A1A] transition-colors"
            >
              Try the Studio
              <ArrowRight className="h-3.5 w-3.5 text-[#A68966]" strokeWidth={1.5} />
            </Link>
            <Link
              href="/reserve"
              className="inline-flex items-center gap-2 rounded-full bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-6 py-3 text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              Check Your Date
            </Link>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
