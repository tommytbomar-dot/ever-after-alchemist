"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Disc3,
  Headphones,
  Sparkles,
} from "lucide-react";
import { HEIRLOOM_ADDONS, RENTAL_CATALOG } from "@/data/catalog";
import {
  ATELIER_EASE,
  EyebrowLabel,
  RevealBlock,
} from "@/components/ui/MotionPrimitives";

const FEATURED_IDS = [
  "forevermore-collection",
  "vintage-audio-guestbook",
  "magic-mirror-booth",
] as const;

const WAVEFORM_BARS = [
  24, 42, 68, 38, 86, 54, 94, 46, 72, 32, 88, 62, 40, 78, 96, 52, 34, 66, 48,
  82, 58, 30, 74, 44, 60, 28,
] as const;

export function SignatureShowcase() {
  const [duration, setDuration] = useState<4 | 8>(4);

  const featuredItems = useMemo(
    () =>
      FEATURED_IDS.map((id) =>
        RENTAL_CATALOG.find((item) => item.id === id)
      ).filter((item): item is NonNullable<typeof item> => Boolean(item)),
    []
  );

  const vinylAddon = HEIRLOOM_ADDONS.find(
    (addon) => addon.id === "pressed-vinyl-keepsake"
  );
  const walnutAddon = HEIRLOOM_ADDONS.find(
    (addon) => addon.id === "walnut-keepsake-box"
  );

  return (
    <section
      aria-labelledby="signature-showcase-heading"
      className="relative w-full bg-[#F8F3EB] py-20 md:py-28 lg:py-32 border-y border-[#DAD6CA]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Interactive Duration Toggle */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="max-w-[660px]">
            <EyebrowLabel>Signature Collection</EyebrowLabel>
            <h2
              id="signature-showcase-heading"
              className="mt-5 font-display text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.14] tracking-[0.06em] text-[#2D2926] uppercase"
            >
              Curated Pieces for{" "}
              <span className="font-serif-editorial italic normal-case tracking-[0.01em] text-[#6B1A1A] font-normal text-[1.1em]">
                Lasting Voices
              </span>
            </h2>
            <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.7] text-[#5E5A56]">
              Transparent published pricing with white-glove delivery included
              across Zone 1 East Texas. Select a rental window below to preview
              current rates.
            </p>
          </div>

          {/* 4-Hour / 8-Hour Editorial Toggle */}
          <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
            <span className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#7D6345]">
              Preview Celebration Window
            </span>
            <div
              role="group"
              aria-label="Rental duration toggle"
              className="inline-flex items-center rounded-full border border-[#D7C7B2] bg-[#FCFCF7] p-1"
            >
              {([4, 8] as const).map((hrs) => {
                const active = duration === hrs;
                return (
                  <button
                    key={hrs}
                    type="button"
                    onClick={() => setDuration(hrs)}
                    aria-pressed={active}
                    className={`relative rounded-full px-5 py-2 font-mono-tabular text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                      active
                        ? "text-[#FCFCF7]"
                        : "text-[#2D2926] hover:text-[#6B1A1A]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="duration-pill"
                        transition={{ duration: 0.32, ease: ATELIER_EASE }}
                        className="absolute inset-0 rounded-full bg-[#6B1A1A]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3" strokeWidth={1.6} />
                      {hrs} Hours
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealBlock>

        {/* Three Signature Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {featuredItems.map((item, idx) => {
            const isBundle = item.availability === "featured-bundle";
            const isWaitlist = item.availability === "waitlist";
            const activePrice = duration === 4 ? item.price4Hr : item.price8Hr;
            const standaloneNote = isBundle
              ? duration === 4
                ? "Save $150 vs. separate bookings"
                : "Save $175 vs. separate bookings"
              : null;

            return (
              <RevealBlock key={item.id} delay={0.08 * idx} className="h-full">
                <article
                  className={`group h-full flex flex-col bg-[#FCFCF7] transition-colors duration-300 ${
                    isBundle
                      ? "border border-[#6B1A1A]/45 shadow-atelier-lg"
                      : "border border-[#DAD6CA] hover:border-[#A68966] shadow-atelier"
                  }`}
                >
                  {/* Top Image Frame */}
                  <div className="p-2.5 pb-0">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5DFD3]">
                      <Image
                        src={item.image}
                        alt={`${item.name} — ${item.subtitle}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className={`object-cover object-center transition-transform duration-700 group-hover:scale-[1.04] ${
                          isWaitlist ? "saturate-[0.88]" : ""
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#171311]/55 via-transparent to-transparent"
                      />

                      {/* Honest Availability & Savings Badges */}
                      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-start justify-between gap-2">
                        {isBundle && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6B1A1A] text-[#FCFCF7] px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em] shadow-sm">
                            <Sparkles className="h-3 w-3" strokeWidth={1.6} />
                            Most Requested · Best Value
                          </span>
                        )}
                        {!isBundle && !isWaitlist && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCFCF7]/95 text-[#2D2926] border border-[#D7C7B2] px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em]">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#5E6B4F]"
                              aria-hidden="true"
                            />
                            Available Now
                          </span>
                        )}
                        {isWaitlist && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6ECEC]/95 text-[#6B1A1A] border border-[#6B1A1A]/30 px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em]">
                            Returning Soon · Priority Waitlist
                          </span>
                        )}
                      </div>

                      {isBundle && (
                        <div className="absolute bottom-3 left-3 right-3">
                          <span className="inline-block rounded-[2px] bg-[#171311]/85 backdrop-blur-sm border border-[#C4A882]/45 px-3 py-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#F8F3EB]">
                            Includes Complimentary Audio Guestbook · Save
                            $150–$175
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 flex flex-col p-6 md:p-7">
                    <div className="flex items-baseline justify-between gap-3 border-b border-[#E5DFD3] pb-4">
                      <div>
                        <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
                          {isBundle
                            ? "Signature Suite"
                            : isWaitlist
                            ? "Studio Upgrade in Progress"
                            : "Tabletop Edition"}
                        </p>
                        <h3 className="mt-1.5 font-display text-[19px] leading-snug tracking-[0.07em] text-[#2D2926] uppercase">
                          {item.name}
                        </h3>
                        <p className="mt-1 font-serif-editorial italic text-[16px] text-[#5E5A56]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Dynamic Price Readout */}
                    <div className="py-4 border-b border-[#E5DFD3] flex items-end justify-between gap-3">
                      <div>
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${item.id}-${duration}`}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.24, ease: ATELIER_EASE }}
                            className="flex items-baseline gap-2"
                          >
                            <span className="font-mono-tabular text-[28px] leading-none text-[#2D2926] tracking-tight">
                              ${activePrice}
                            </span>
                            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#5E5A56]">
                              / {duration} hrs
                            </span>
                          </motion.div>
                        </AnimatePresence>
                        {standaloneNote && (
                          <p className="mt-1.5 font-mono-tabular text-[11px] text-[#6B1A1A] font-medium">
                            {standaloneNote}
                          </p>
                        )}
                        {isWaitlist && (
                          <p className="mt-1.5 font-mono-tabular text-[11px] text-[#7D6345]">
                            Expected founding rate · $0 to join waitlist
                          </p>
                        )}
                        {!isBundle && !isWaitlist && (
                          <p className="mt-1.5 font-mono-tabular text-[11px] text-[#5E5A56]">
                            Ideal for intimate rooms &amp; welcome tables
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Description + Top Inclusions */}
                    <p className="mt-4 text-[14px] leading-[1.68] text-[#5E5A56]">
                      {item.tagline}
                    </p>

                    <ul className="mt-5 space-y-2.5 flex-1">
                      {item.included.slice(0, 4).map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#2D2926]/90"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A68966]"
                            strokeWidth={1.8}
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Card CTA */}
                    <div className="mt-7 pt-5 border-t border-[#E5DFD3] flex items-center justify-between gap-3">
                      <Link
                        href={
                          isWaitlist
                            ? `/reserve?type=waitlist&package=${item.id}`
                            : `/reserve?package=${item.id}&duration=${duration}`
                        }
                        className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors w-full ${
                          isBundle
                            ? "bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7]"
                            : isWaitlist
                            ? "border border-[#6B1A1A]/50 bg-[#F6ECEC]/70 hover:bg-[#6B1A1A] text-[#6B1A1A] hover:text-[#FCFCF7]"
                            : "border border-[#A68966] bg-[#FCFCF7] hover:bg-[#2D2926] text-[#2D2926] hover:text-[#FCFCF7]"
                        }`}
                      >
                        {isWaitlist ? "Join Priority Waitlist" : "Reserve This Collection"}
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>

        {/* Sleek Velvet Noir Teaser -> Experience Studio */}
        <RevealBlock delay={0.14} className="mt-14">
          <div className="relative overflow-hidden bg-[#171311] text-[#FCFCF7] border border-[#C4A882]/30 p-7 sm:p-10 lg:p-12 shadow-atelier-lg">
            {/* Subtle radial brass glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#A68966]/14 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-[#6B1A1A]/25 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <EyebrowLabel light>Interactive Atelier</EyebrowLabel>
                <h3 className="mt-4 font-display text-[clamp(1.45rem,2.6vw,2.25rem)] leading-[1.18] tracking-[0.06em] uppercase text-[#FCFCF7]">
                  Audio Listening Room &amp;{" "}
                  <span className="font-serif-editorial italic normal-case tracking-[0.01em] text-[#E5D4BD] font-light text-[1.12em]">
                    Booth Styling Atelier
                  </span>
                </h3>
                <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.7] text-[#E5DFD3]/85">
                  Step inside before you book. Sample illustrative studio voice
                  demos with live transcripts, preview interior LED script signs
                  and floor runners, and customize your couple greeting script.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href="/experience-studio"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#FCFCF7] hover:bg-[#F8F3EB] text-[#171311] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors"
                  >
                    <Headphones className="h-4 w-4 text-[#6B1A1A]" strokeWidth={1.6} />
                    Enter Experience Studio
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </Link>
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#D7C7B2]/80">
                    4 Demo Clips · Live Styling Preview
                  </span>
                </div>
              </div>

              {/* Architectural Brass Waveform Motif */}
              <div className="lg:col-span-5">
                <div className="border border-[#C4A882]/30 bg-[#221C19]/80 p-6">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#D7C7B2]">
                      Now Previewing · Demo Studio
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#C4A882]">
                      00:28
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex items-center justify-between gap-1 h-16"
                  >
                    {WAVEFORM_BARS.map((height, i) => (
                      <span
                        key={i}
                        style={{ height: `${height}%` }}
                        className={`w-[3px] rounded-full transition-colors ${
                          i < 11 ? "bg-[#C4A882]" : "bg-[#D7C7B2]/30"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#C4A882]/20 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-serif-editorial italic text-[18px] text-[#FCFCF7] leading-tight">
                        &ldquo;Grandmother&apos;s Blessing&rdquo;
                      </p>
                      <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#D7C7B2]/75 mt-1">
                        Illustrative Studio Demo · Estate Wedding
                      </p>
                    </div>
                    <Link
                      href="/experience-studio"
                      aria-label="Open the Audio Listening Room to play demo recordings"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C4A882]/60 text-[#FCFCF7] hover:bg-[#6B1A1A] hover:border-[#6B1A1A] transition-colors"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>

        {/* Keepsake Upsell Band featuring keepsake-vinyl-box.png */}
        <RevealBlock delay={0.18} className="mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#DAD6CA] bg-[#FCFCF7] shadow-atelier overflow-hidden">
            <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px] bg-[#E5DFD3]">
              <Image
                src="/images/keepsake-vinyl-box.png"
                alt="Overhead still life of a custom pressed cream marbled vinyl record beside an engraved walnut audio keepsake box"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2.5 text-[#7D6345] font-mono-tabular text-[11px] uppercase tracking-[0.22em]">
                <Disc3 className="h-4 w-4 text-[#A68966]" strokeWidth={1.4} />
                Post-Event Heirloom Editions
              </div>

              <h3 className="mt-4 font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.2] tracking-[0.06em] text-[#2D2926] uppercase">
                Turn Fleeting Toasts Into{" "}
                <span className="font-serif-editorial italic normal-case tracking-[0.01em] text-[#6B1A1A] font-normal text-[1.1em]">
                  Tangible Keepsakes
                </span>
              </h3>

              <p className="mt-3 max-w-[54ch] text-[14px] md:text-[15px] leading-[1.7] text-[#5E5A56]">
                Every rental includes your private Digital Keepsake Vault at no
                additional charge. When you are ready for something to hold,
                commission a custom 12-inch vinyl record or engraved walnut
                archive box after your wedding.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vinylAddon && (
                  <div className="border border-[#DAD6CA] bg-[#F8F3EB]/70 p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-[13px] tracking-[0.08em] text-[#2D2926] uppercase">
                        Pressed Vinyl
                      </span>
                      <span className="font-mono-tabular text-[13px] font-medium text-[#6B1A1A]">
                        +${vinylAddon.price}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-[1.55] text-[#5E5A56]">
                      12-inch cream marbled record inside a custom linen sleeve.
                      {vinylAddon.turnaround ? ` ${vinylAddon.turnaround}.` : ""}
                    </p>
                  </div>
                )}

                {walnutAddon && (
                  <div className="border border-[#DAD6CA] bg-[#F8F3EB]/70 p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-[13px] tracking-[0.08em] text-[#2D2926] uppercase">
                        Walnut Audio Box
                      </span>
                      <span className="font-mono-tabular text-[13px] font-medium text-[#6B1A1A]">
                        +${walnutAddon.price}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-[1.55] text-[#5E5A56]">
                      Engraved dark walnut box with brass archival USB drive.
                      {walnutAddon.turnaround ? ` ${walnutAddon.turnaround}.` : ""}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 border-b border-[#A68966] pb-1 text-[12px] font-mono-tabular uppercase tracking-[0.16em] text-[#2D2926] hover:text-[#6B1A1A] hover:border-[#6B1A1A] transition-colors"
                >
                  Explore Pricing &amp; Add-Ons
                  <ArrowRight className="h-3.5 w-3.5 text-[#A68966]" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/rentals"
                  className="inline-flex items-center gap-2 text-[12px] font-mono-tabular uppercase tracking-[0.16em] text-[#5E5A56] hover:text-[#6B1A1A] transition-colors"
                >
                  Full Collection Specs
                </Link>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
