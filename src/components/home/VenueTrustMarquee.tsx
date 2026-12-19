import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const FEATURED_VENUES = [
  "The Villa Tyler",
  "Kiepersol",
  "High Hill Farm",
  "Eden of East Texas",
  "Dove Hollow Estate",
  "The Chateau of Longview",
  "The Legacy",
  "The G Ranch Venue",
  "Bella Sera Ranch",
  "Hummingbird Hollow",
] as const;

export function VenueTrustMarquee() {
  return (
    <section
      id="venue-trust"
      aria-label="East Texas wedding venues served"
      className="relative w-full bg-[#F8F3EB] border-b border-[#DAD6CA] overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-5 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="inline-flex items-center gap-3">
          <span className="h-[1px] w-6 bg-[#A68966]" aria-hidden="true" />
          <p className="font-mono-tabular text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#7D6345]">
            Styled For East Texas Estates, Vineyards &amp; Private Grounds
          </p>
        </div>

        <Link
          href="/venues"
          className="inline-flex items-center gap-1.5 text-[11px] font-mono-tabular uppercase tracking-[0.18em] text-[#2D2926] hover:text-[#6B1A1A] transition-colors w-fit"
        >
          View All Venues &amp; Travel Zones
          <ArrowUpRight className="h-3.5 w-3.5 text-[#A68966]" strokeWidth={1.5} />
        </Link>
      </div>

      {/* Smooth infinite horizontal marquee */}
      <div className="relative py-5 md:py-6 border-t border-[#DAD6CA]/70">
        {/* Soft parchment edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#F8F3EB] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#F8F3EB] to-transparent"
        />

        <div className="animate-marquee items-center">
          {/* Primary accessible track */}
          <ul className="flex items-center shrink-0">
            {FEATURED_VENUES.map((venue) => (
              <li
                key={venue}
                className="flex items-center shrink-0 px-6 sm:px-9"
              >
                <span className="font-display text-[14px] sm:text-[16px] tracking-[0.16em] text-[#2D2926]/85 whitespace-nowrap">
                  {venue}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-12 sm:ml-[4.5rem] h-1.5 w-1.5 rotate-45 bg-[#A68966]/70 shrink-0"
                />
              </li>
            ))}
          </ul>

          {/* Seamless duplicate track for continuous marquee loop */}
          <ul className="flex items-center shrink-0" aria-hidden="true">
            {FEATURED_VENUES.map((venue) => (
              <li
                key={`dup-${venue}`}
                className="flex items-center shrink-0 px-6 sm:px-9"
              >
                <span className="font-display text-[14px] sm:text-[16px] tracking-[0.16em] text-[#2D2926]/85 whitespace-nowrap">
                  {venue}
                </span>
                <span className="ml-12 sm:ml-[4.5rem] h-1.5 w-1.5 rotate-45 bg-[#A68966]/70 shrink-0" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
