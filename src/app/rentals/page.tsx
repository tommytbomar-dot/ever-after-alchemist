import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Gift,
  Maximize2,
  PlugZap,
  Ruler,
  ShieldCheck,
  Sparkles,
  Sun,
  Truck,
} from "lucide-react";
import { HEIRLOOM_ADDONS, RENTAL_CATALOG } from "@/data/catalog";
import { BrassDivider, EyebrowLabel, RevealBlock } from "@/components/ui/MotionPrimitives";
import type { RentalItem } from "@/lib/types";

export const metadata: Metadata = {
  title: "Signature Rentals & Heirloom Keepsakes",
  description:
    "Explore the Vintage Cream Telephone Booth, Audio Guestbook, Forevermore Collection, Magic Mirror waitlist, and heirloom keepsake add-ons in Tyler and East Texas.",
};

function RentalCard({ item, reversed = false }: { item: RentalItem; reversed?: boolean }) {
  const isWaitlist = item.availability === "waitlist";
  const isFeatured = item.availability === "featured-bundle";
  const isPortrait =
    item.image.includes("couple-booth-moment") || item.image.includes("booth-neon-styling");

  return (
    <article
      id={item.id}
      className="scroll-mt-28 rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] shadow-atelier overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Imagery Column */}
        <div
          className={`lg:col-span-5 relative bg-[#F2F0E9] ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div
            className={`relative w-full h-full ${
              isPortrait ? "aspect-[4/5] lg:aspect-auto lg:min-h-[540px]" : "aspect-[4/3] lg:aspect-auto lg:min-h-[500px]"
            }`}
          >
            <Image
              src={item.image}
              alt={`${item.name} — ${item.subtitle}`}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#171311]/45 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Status badge */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {isFeatured && (
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#6B1A1A] px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] font-medium text-[#FCFCF7] shadow-sm">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Most Requested · Best Value
                </span>
              )}
              {isWaitlist && (
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#171311]/88 backdrop-blur-sm border border-[#C4A882]/50 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] font-medium text-[#F8F3EB]">
                  <Clock className="h-3 w-3 text-[#C4A882]" aria-hidden="true" />
                  Returning Soon · Priority Waitlist
                </span>
              )}
              {!isFeatured && !isWaitlist && (
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#FCFCF7]/95 border border-[#A68966]/55 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] font-medium text-[#2D2926]">
                  Available Now
                </span>
              )}
            </div>

            {/* Bottom floating price pill */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
              <div className="rounded-sm bg-[#FCFCF7]/95 backdrop-blur-sm border border-[#DAD6CA] px-3.5 py-2">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#7D6345] font-medium">
                  4 Hours / 8 Hours
                </p>
                <p className="font-mono-tabular text-base font-medium text-[#2D2926]">
                  ${item.price4Hr} <span className="text-[#A68966]">/</span> ${item.price8Hr}
                </p>
              </div>
              {item.secondaryImage && (
                <div className="relative hidden sm:block h-16 w-16 rounded-sm overflow-hidden border border-[#FCFCF7]/80 shadow-md">
                  <Image
                    src={item.secondaryImage}
                    alt={`${item.name} interior detail`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Details Column */}
        <div
          className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
            reversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#7D6345]">
              {item.category === "collection" ? "Curated Collection" : "Signature Piece"} · {item.subtitle}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl text-[#2D2926] mt-2 leading-tight">
              {item.name}
            </h3>
            <p className="font-serif-editorial italic text-xl text-[#5E5A56] mt-2 leading-snug">
              {item.tagline}
            </p>

            {item.savingsBadge && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-sm border border-[#6B1A1A]/30 bg-[#F6ECEC] px-3.5 py-2 text-xs font-medium text-[#6B1A1A]">
                <Gift className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{item.savingsBadge}</span>
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[#5E5A56] max-w-[65ch]">
              {item.description}
            </p>

            {/* Included highlights */}
            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D6345] font-medium mb-3">
                What Is Included
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {item.included.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#2D2926] leading-relaxed">
                    <Check className="h-3.5 w-3.5 text-[#6B1A1A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expandable Architectural Specifications */}
            <details className="group mt-6 rounded-sm border border-[#DAD6CA] bg-[#F8F3EB]/70">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#2D2926] hover:text-[#6B1A1A] transition-colors">
                <span className="inline-flex items-center gap-2">
                  <Ruler className="h-3.5 w-3.5 text-[#A68966]" aria-hidden="true" />
                  Architectural Specifications &amp; Venue Readiness
                </span>
                <ChevronDown
                  className="h-4 w-4 text-[#A68966] transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-[#DAD6CA] px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <Maximize2 className="h-3.5 w-3.5 text-[#A68966] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="uppercase tracking-[0.14em] text-[#7D6345] font-medium">Footprint</p>
                    <p className="text-[#2D2926] mt-0.5">{item.specs.footprint}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Ruler className="h-3.5 w-3.5 text-[#A68966] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="uppercase tracking-[0.14em] text-[#7D6345] font-medium">Height</p>
                    <p className="text-[#2D2926] mt-0.5">{item.specs.height}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <PlugZap className="h-3.5 w-3.5 text-[#A68966] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="uppercase tracking-[0.14em] text-[#7D6345] font-medium">Power</p>
                    <p className="text-[#2D2926] mt-0.5">{item.specs.power}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Sun className="h-3.5 w-3.5 text-[#A68966] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="uppercase tracking-[0.14em] text-[#7D6345] font-medium">Setting</p>
                    <p className="text-[#2D2926] mt-0.5">{item.specs.setting}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <Truck className="h-3.5 w-3.5 text-[#A68966] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="uppercase tracking-[0.14em] text-[#7D6345] font-medium">Setup Window</p>
                    <p className="text-[#2D2926] mt-0.5">{item.specs.setupTime}</p>
                  </div>
                </div>
              </div>
            </details>

            {/* Ideal for chips */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#7D6345] mr-1">
                Well Suited For:
              </span>
              {item.idealFor.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm bg-[#F2F0E9] border border-[#DAD6CA] px-2.5 py-1 text-[11px] text-[#2D2926]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Note & Actions */}
          <div className="mt-7 pt-5 border-t border-[#DAD6CA]">
            {item.notes && (
              <p className="text-xs italic font-serif-editorial text-[#5E5A56] mb-4 leading-relaxed">
                {item.notes}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3">
              {isWaitlist ? (
                <Link
                  href={`/pricing?package=${item.id}#calculator`}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#171311] px-5 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#FCFCF7] hover:bg-[#6B1A1A] transition-colors"
                >
                  <span>Join Priority Waitlist</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href={`/reserve?package=${item.id}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#6B1A1A] px-5 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#FCFCF7] hover:bg-[#4E1111] transition-colors"
                >
                  <span>Request This Date</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}

              <Link
                href={`/pricing?package=${item.id}#calculator`}
                className="inline-flex items-center gap-2 rounded-sm border border-[#A68966] bg-[#FCFCF7] px-5 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#2D2926] hover:bg-[#F8F3EB] transition-colors"
              >
                <span>Estimate Quote</span>
              </Link>

              <Link
                href="/experience-studio"
                className="text-xs uppercase tracking-[0.15em] text-[#7D6345] hover:text-[#6B1A1A] underline underline-offset-4 ml-auto"
              >
                Preview in Studio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function RentalsPage() {
  const collections = RENTAL_CATALOG.filter((item) => item.category === "collection");
  const individuals = RENTAL_CATALOG.filter((item) => item.category === "individual");

  return (
    <div className="bg-[#FCFCF7] pt-24 sm:pt-28 pb-20">
      {/* Editorial Hero */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#DAD6CA]">
          <div className="lg:col-span-7">
            <EyebrowLabel>The Collection · Tyler &amp; East Texas</EyebrowLabel>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#2D2926] mt-4 leading-[1.08]">
              Signature Rentals &amp; Heirloom Keepsakes
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#5E5A56] max-w-[60ch]">
              Each piece in our atelier is offered in two unhurried durations — 4 hours for cocktail hour through dinner, or 8 hours for a full evening celebration — with transparent pricing, curated styling, and white-glove placement across East Texas.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/pricing#calculator"
                className="inline-flex items-center gap-2 rounded-sm bg-[#6B1A1A] px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#FCFCF7] hover:bg-[#4E1111] transition-colors"
              >
                <span>Build Instant Quote</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/reserve"
                className="inline-flex items-center gap-2 rounded-sm border border-[#A68966] bg-[#F8F3EB] px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#2D2926] hover:bg-[#E5DFD3] transition-colors"
              >
                <span>Check Date Availability</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full rounded-sm overflow-hidden border border-[#DAD6CA] shadow-atelier-lg">
              <Image
                src="/images/hero-cream-booth.png"
                alt="Cream vintage British telephone booth styled at golden hour in an East Texas garden estate"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Quiet jump nav */}
        <nav
          aria-label="Catalog sections"
          className="flex flex-wrap items-center justify-between gap-4 py-5 border-b border-[#DAD6CA]"
        >
          <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.16em]">
            <a href="#collections" className="text-[#2D2926] hover:text-[#6B1A1A] font-medium">
              01 · Curated Collections
            </a>
            <a href="#individual-pieces" className="text-[#2D2926] hover:text-[#6B1A1A] font-medium">
              02 · Individual Pieces
            </a>
            <a href="#heirloom-addons" className="text-[#2D2926] hover:text-[#6B1A1A] font-medium">
              03 · Heirloom Add-Ons
            </a>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-[#5E5A56]">
            <ShieldCheck className="h-4 w-4 text-[#A68966]" aria-hidden="true" />
            <span>50% retainer secures your date · $0 processing fee</span>
          </div>
        </nav>
      </section>

      {/* Curated Collections */}
      <section id="collections" className="scroll-mt-28 mx-auto max-w-[1380px] px-5 md:px-8 pt-16">
        <RevealBlock>
          <EyebrowLabel>01 · Curated Collections</EyebrowLabel>
          <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] mt-3">
            Paired Experiences for Complete Storytelling
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E5A56] max-w-[62ch]">
            Every telephone booth reservation includes our Vintage Audio Guestbook at zero added cost, giving your guests both a sculptural portrait sanctuary and a lasting voice archive.
          </p>
        </RevealBlock>

        <div className="mt-10 space-y-10">
          {collections.map((item, idx) => (
            <RevealBlock key={item.id} delay={idx * 0.06}>
              <RentalCard item={item} reversed={idx % 2 === 1} />
            </RevealBlock>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1380px] px-5 md:px-8 py-16">
        <BrassDivider />
      </div>

      {/* Individual Signature Rentals */}
      <section id="individual-pieces" className="scroll-mt-28 mx-auto max-w-[1380px] px-5 md:px-8">
        <RevealBlock>
          <EyebrowLabel>02 · Individual Signature Rentals</EyebrowLabel>
          <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] mt-3">
            Tailored Standalone Pieces
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E5A56] max-w-[62ch]">
            Select the statement piece that fits your venue floor plan, from our wire-free tabletop rotary handset to the full-length gilded Magic Mirror returning soon.
          </p>
        </RevealBlock>

        <div className="mt-10 space-y-10">
          {individuals.map((item, idx) => (
            <RevealBlock key={item.id} delay={idx * 0.06}>
              <RentalCard item={item} reversed={idx % 2 === 1} />
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* Heirloom Add-Ons */}
      <section
        id="heirloom-addons"
        className="scroll-mt-28 mt-20 bg-[#F8F3EB] border-y border-[#DAD6CA] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[#DAD6CA]">
            <div className="lg:col-span-6">
              <EyebrowLabel>03 · Heirloom Add-Ons</EyebrowLabel>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] mt-3">
                Tangible Keepsakes &amp; Finishing Touches
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5E5A56] max-w-[58ch]">
                Transform your digital voice vault into objects designed to live on your shelf and turntable for decades — or dress the booth with bespoke botanical installations, custom monogram neon, and dedicated reception hospitality.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden border border-[#DAD6CA] shadow-atelier">
                <Image
                  src="/images/keepsake-vinyl-box.png"
                  alt="Custom cream marbled vinyl record and engraved walnut audio keepsake box"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HEIRLOOM_ADDONS.map((addon) => (
              <div
                key={addon.id}
                className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-6 flex flex-col justify-between shadow-atelier"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
                      {addon.category}
                    </span>
                    <span className="font-mono-tabular text-base font-medium text-[#6B1A1A]">
                      +${addon.price}
                      {addon.priceUnit ? (
                        <span className="text-[10px] text-[#5E5A56] block text-right font-normal">
                          {addon.priceUnit}
                        </span>
                      ) : null}
                    </span>
                  </div>
                  <h3 className="font-display text-lg text-[#2D2926] mt-2 leading-snug">
                    {addon.name}
                  </h3>
                  {addon.badge && (
                    <span className="inline-block mt-2 rounded-sm bg-[#E5DFD3] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#2D2926] font-medium">
                      {addon.badge}
                    </span>
                  )}
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5E5A56]">
                    {addon.description}
                  </p>
                </div>

                {addon.turnaround && (
                  <p className="mt-4 pt-3 border-t border-[#DAD6CA] font-mono-tabular text-[11px] text-[#7D6345]">
                    {addon.turnaround}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-sm border border-[#A68966]/45 bg-[#171311] text-[#FCFCF7] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#D7C7B2]">
                Transparent Pricing · Zero Hidden Fees
              </p>
              <h3 className="font-display text-2xl sm:text-3xl mt-2">
                Ready to Build Your Celebration Estimate?
              </h3>
              <p className="text-sm text-[#D7C7B2]/85 mt-2 max-w-[54ch]">
                Compare 4-hour and 8-hour packages side by side, check East Texas travel zones, and calculate your exact 50% retainer in seconds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/pricing#calculator"
                className="inline-flex items-center gap-2 rounded-sm bg-[#C4A882] px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-[#171311] hover:bg-[#D7C7B2] transition-colors"
              >
                <span>Open Quote Calculator</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/reserve"
                className="inline-flex items-center gap-2 rounded-sm border border-[#FCFCF7]/30 px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#FCFCF7] hover:border-[#C4A882] transition-colors"
              >
                <span>Reserve Your Date</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
