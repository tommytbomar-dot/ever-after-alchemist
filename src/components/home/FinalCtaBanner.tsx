import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calculator,
  CalendarCheck,
  KeyRound,
} from "lucide-react";
import { EyebrowLabel, RevealBlock } from "@/components/ui/MotionPrimitives";

export function FinalCtaBanner() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative w-full overflow-hidden bg-[#171311] text-[#FCFCF7] py-24 md:py-32 lg:py-36"
    >
      {/* Atmospheric twilight estate photography */}
      <Image
        src="/images/east-texas-estate.png"
        alt="Twilight vineyard estate courtyard in East Texas illuminated with bistro lights and the cream vintage telephone booth"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Deep velvet noir scrim for high WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#171311]/92 via-[#171311]/74 to-[#171311]/68"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(107,26,26,0.28),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-[920px] px-5 sm:px-8 text-center">
        <RevealBlock>
          <div className="flex justify-center">
            <EyebrowLabel light>2026 &amp; 2027 East Texas Calendar</EyebrowLabel>
          </div>

          <h2
            id="final-cta-heading"
            className="mt-6 font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.12] tracking-[0.06em] text-[#FCFCF7] uppercase"
          >
            Hold a Place for{" "}
            <span className="font-serif-editorial italic normal-case tracking-[0.01em] text-[#E5D4BD] font-light text-[1.12em]">
              Every Voice
            </span>{" "}
            That Matters
          </h2>

          <p className="mt-6 max-w-[54ch] mx-auto text-[15px] sm:text-[17px] leading-[1.72] text-[#F2F0E9]/88">
            Whether you are planning an estate wedding at The Villa Tyler, a
            vineyard celebration at Kiepersol, or a black-tie gala across East
            Texas, we reply personally within 24 hours with written confirmation
            and a transparent quote.
          </p>

          {/* Primary CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/reserve"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-8 py-4 text-[12px] uppercase tracking-[0.18em] font-semibold transition-all duration-300 shadow-[0_14px_34px_-10px_rgba(107,26,26,0.75)] hover:-translate-y-0.5"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              Check Availability &amp; Reserve
            </Link>

            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-[#D7C7B2]/60 bg-[#171311]/40 hover:bg-[#FCFCF7]/14 hover:border-[#FCFCF7] text-[#FCFCF7] px-7 py-4 text-[12px] uppercase tracking-[0.18em] font-medium backdrop-blur-md transition-all duration-300"
            >
              <Calculator className="h-4 w-4 text-[#D7C7B2] shrink-0" strokeWidth={1.5} />
              Explore Quote Estimator
            </Link>
          </div>

          {/* Subtle Client Portal shortcut */}
          <div className="mt-10 pt-8 border-t border-[#FCFCF7]/15 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#D7C7B2]/80">
              Already Reserved Your Date?
            </span>
            <Link
              href="/portal"
              className="inline-flex items-center gap-2 text-[11px] font-mono-tabular uppercase tracking-[0.18em] text-[#FCFCF7] hover:text-[#E5D4BD] border-b border-[#C4A882]/60 pb-0.5 transition-colors group"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#C4A882]" strokeWidth={1.5} />
              Access Your Client Portal
              <ArrowRight
                className="h-3 w-3 text-[#C4A882] transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </Link>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
