import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarSync,
  Check,
  Clock,
  CreditCard,
  Gift,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { HEIRLOOM_ADDONS, RENTAL_CATALOG, TRAVEL_ZONES } from "@/data/catalog";
import { BrassDivider, EyebrowLabel, RevealBlock } from "@/components/ui/MotionPrimitives";
import { InteractiveQuoteCalculator } from "@/components/booking/InteractiveQuoteCalculator";

export const metadata: Metadata = {
  title: "Transparent Pricing & Live Quote Estimator",
  description:
    "Clear 4-hour and 8-hour pricing for The Forevermore Collection, Vintage Telephone Booth, Audio Guestbook, heirloom add-ons, and East Texas travel zones. $0 processing fees.",
};

function CalculatorFallback() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 space-y-6">
        <div className="h-32 rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/70 animate-pulse" />
        <div className="h-80 rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/70 animate-pulse" />
        <div className="h-48 rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/70 animate-pulse" />
      </div>
      <div className="lg:col-span-5">
        <div className="h-[520px] rounded-sm border border-[#DAD6CA] bg-[#171311]/90 animate-pulse" />
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="bg-[#FCFCF7] pt-24 sm:pt-28 pb-20">
      {/* Header Band */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8">
        <div className="max-w-[780px]">
          <EyebrowLabel>Transparent Rate Card · Tyler &amp; East Texas</EyebrowLabel>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#2D2926] mt-4 leading-[1.08]">
            Clarity Is Part of Our Craft
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#5E5A56]">
            Published 4-hour and 8-hour rates, complimentary delivery across our core East Texas zone, flat regional travel fees, and zero payment processing fees — so you can plan your celebration with complete confidence.
          </p>
        </div>

        {/* Four Promises Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: CreditCard,
              title: "$0 Processing Fee",
              body: "No hidden card or service surcharges on ordinary reservations.",
            },
            {
              icon: ShieldCheck,
              title: "50% Retainer Split",
              body: "Half secures your date upon signing. Remaining 50% due 14 days prior.",
            },
            {
              icon: Truck,
              title: "Free Zone 1 Delivery",
              body: "White-glove delivery, styling, and pickup included in Tyler & nearby towns.",
            },
            {
              icon: CalendarSync,
              title: "Flexible Rescheduling",
              body: "One complimentary reschedule per booking with 14 days notice.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-sm border border-[#DAD6CA] bg-[#F8F3EB] p-5 flex items-start gap-3.5"
            >
              <Icon className="h-5 w-5 text-[#A68966] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-xs uppercase tracking-[0.15em] font-semibold text-[#2D2926]">
                  {title}
                </h2>
                <p className="text-xs text-[#5E5A56] mt-1 leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Transparent Resolution Callout */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8 mt-12">
        <div className="rounded-sm border border-[#6B1A1A]/30 bg-[#F6ECEC] p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6B1A1A] text-[#FCFCF7]">
              <Gift className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#6B1A1A]">
                Transparent Value Note
              </p>
              <h2 className="font-display text-xl sm:text-2xl text-[#2D2926] mt-1">
                Why The Forevermore Collection Matches the Booth Rate
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5A56] max-w-[68ch]">
                Every Vintage Cream Telephone Booth booking ($350 for 4 hrs / $500 for 8 hrs) includes our full Vintage Audio Guestbook at zero added cost — a $150 to $175 standalone value. We believe a telephone booth deserves voices inside it, so The Forevermore Collection gives you both for the exact same rate.
              </p>
            </div>
          </div>
          <Link
            href="/reserve?package=forevermore-collection"
            className="inline-flex items-center gap-2 rounded-sm bg-[#6B1A1A] px-5 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#FCFCF7] hover:bg-[#4E1111] transition-colors shrink-0"
          >
            <span>Reserve Forevermore</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Side-by-Side Comparison Cards */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8 mt-16">
        <RevealBlock>
          <EyebrowLabel>At-a-Glance Comparison</EyebrowLabel>
          <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] mt-3">
            4-Hour &amp; 8-Hour Collection Rates
          </h2>
        </RevealBlock>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RENTAL_CATALOG.map((item) => {
            const isForevermore = item.id === "forevermore-collection";
            const isWaitlist = item.availability === "waitlist";

            return (
              <div
                key={item.id}
                className={`rounded-sm border flex flex-col justify-between p-6 transition-all ${
                  isForevermore
                    ? "border-[#6B1A1A] bg-[#171311] text-[#FCFCF7] shadow-atelier-lg lg:row-span-1"
                    : "border-[#DAD6CA] bg-[#FCFCF7] text-[#2D2926] shadow-atelier"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-[24px]">
                    {isForevermore ? (
                      <span className="inline-flex items-center gap-1 rounded-sm bg-[#C4A882] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] font-semibold text-[#171311]">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Most Chosen
                      </span>
                    ) : isWaitlist ? (
                      <span className="inline-flex items-center gap-1 rounded-sm border border-[#6B1A1A]/35 bg-[#F6ECEC] px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-medium text-[#6B1A1A]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        Returning Soon · Waitlist
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-sm bg-[#F2F0E9] border border-[#DAD6CA] px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-medium text-[#5E5A56]">
                        Available Now
                      </span>
                    )}
                    <span
                      className={`font-mono-tabular text-[10px] uppercase tracking-[0.14em] ${
                        isForevermore ? "text-[#D7C7B2]" : "text-[#7D6345]"
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-xl mt-4 leading-snug ${
                      isForevermore ? "text-[#FCFCF7]" : "text-[#2D2926]"
                    }`}
                  >
                    {item.name}
                  </h3>
                  <p
                    className={`text-xs mt-1 ${
                      isForevermore ? "text-[#D7C7B2]" : "text-[#5E5A56]"
                    }`}
                  >
                    {item.subtitle}
                  </p>

                  {/* 4 hr & 8 hr rate boxes */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div
                      className={`rounded-sm border p-3 ${
                        isForevermore
                          ? "border-[#FCFCF7]/15 bg-[#221C19]"
                          : "border-[#DAD6CA] bg-[#F8F3EB]"
                      }`}
                    >
                      <span
                        className={`block text-[10px] uppercase tracking-[0.16em] ${
                          isForevermore ? "text-[#D7C7B2]" : "text-[#7D6345]"
                        }`}
                      >
                        4 Hours
                      </span>
                      <span className="font-mono-tabular text-2xl font-medium block mt-0.5">
                        ${item.price4Hr}
                      </span>
                    </div>
                    <div
                      className={`rounded-sm border p-3 ${
                        isForevermore
                          ? "border-[#C4A882]/40 bg-[#221C19]"
                          : "border-[#DAD6CA] bg-[#F8F3EB]"
                      }`}
                    >
                      <span
                        className={`block text-[10px] uppercase tracking-[0.16em] ${
                          isForevermore ? "text-[#C4A882]" : "text-[#7D6345]"
                        }`}
                      >
                        8 Hours
                      </span>
                      <span className="font-mono-tabular text-2xl font-medium block mt-0.5">
                        ${item.price8Hr}
                      </span>
                    </div>
                  </div>

                  {isForevermore && (
                    <div className="mt-3 rounded-sm border border-[#C4A882]/45 bg-[#6B1A1A]/50 px-3 py-2 text-xs text-[#F8F3EB] flex items-center gap-2">
                      <Gift className="h-3.5 w-3.5 text-[#C4A882] shrink-0" aria-hidden="true" />
                      <span>Includes Complimentary Audio Guestbook — Save $150–$175</span>
                    </div>
                  )}

                  {item.savingsBadge && !isForevermore && (
                    <p className="mt-3 text-xs font-medium text-[#6B1A1A]">
                      {item.savingsBadge}
                    </p>
                  )}

                  <ul className="mt-5 space-y-2">
                    {item.included.slice(0, 4).map((line) => (
                      <li
                        key={line}
                        className={`flex items-start gap-2 text-xs leading-relaxed ${
                          isForevermore ? "text-[#E5DFD3]" : "text-[#5E5A56]"
                        }`}
                      >
                        <Check
                          className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                            isForevermore ? "text-[#C4A882]" : "text-[#6B1A1A]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-current/15 flex flex-col gap-2">
                  {isWaitlist ? (
                    <a
                      href={`?package=${item.id}#calculator`}
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#171311] px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-medium text-[#FCFCF7] hover:bg-[#6B1A1A] transition-colors"
                    >
                      <span>Join Priority Waitlist</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={`/reserve?package=${item.id}`}
                      className={`inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors ${
                        isForevermore
                          ? "bg-[#C4A882] text-[#171311] hover:bg-[#D7C7B2]"
                          : "bg-[#6B1A1A] text-[#FCFCF7] hover:bg-[#4E1111]"
                      }`}
                    >
                      <span>Request This Date</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                  <Link
                    href={`/rentals#${item.id}`}
                    className={`text-center text-[11px] uppercase tracking-[0.15em] py-1 ${
                      isForevermore
                        ? "text-[#D7C7B2] hover:text-[#FCFCF7]"
                        : "text-[#7D6345] hover:text-[#6B1A1A]"
                    }`}
                  >
                    View Full Specs
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mx-auto max-w-[1380px] px-5 md:px-8 py-16">
        <BrassDivider />
      </div>

      {/* Interactive Quote Calculator */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8">
        <RevealBlock>
          <EyebrowLabel>Interactive Estimator</EyebrowLabel>
          <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] mt-3">
            Calculate Your Celebration Quote
          </h2>
          <p className="mt-3 mb-8 text-sm sm:text-base text-[#5E5A56] max-w-[64ch]">
            Toggle between 4-hour and 8-hour windows, select your East Texas travel zone, and add heirloom keepsakes to preview your exact retainer and 14-day balance before requesting a hold.
          </p>
        </RevealBlock>

        <Suspense fallback={<CalculatorFallback />}>
          <InteractiveQuoteCalculator />
        </Suspense>
      </section>

      {/* Heirloom Add-Ons Editorial Showcase */}
      <section className="mt-20 bg-[#F8F3EB] border-y border-[#DAD6CA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden border border-[#DAD6CA] shadow-atelier-lg">
                <Image
                  src="/images/keepsake-vinyl-box.png"
                  alt="Overhead view of custom pressed cream marbled vinyl record and engraved walnut audio keepsake box"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <EyebrowLabel>Post-Event Heirlooms &amp; Event Styling</EyebrowLabel>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] mt-3">
                Heirloom Add-Ons Rate Sheet
              </h2>
              <div className="mt-6 divide-y divide-[#DAD6CA] border-y border-[#DAD6CA]">
                {HEIRLOOM_ADDONS.map((addon) => (
                  <div
                    key={addon.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium text-[#2D2926]">{addon.name}</span>
                        {addon.turnaround && (
                          <span className="font-mono-tabular text-[10px] text-[#7D6345]">
                            · {addon.turnaround}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#5E5A56] mt-0.5 max-w-[56ch]">
                        {addon.description}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-sm font-medium text-[#6B1A1A] shrink-0">
                      +${addon.price}
                      {addon.priceUnit ? ` (${addon.priceUnit})` : ""}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* East Texas Travel Zones */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8 pt-16 sm:pt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#DAD6CA]">
          <div>
            <EyebrowLabel>East Texas Coverage</EyebrowLabel>
            <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] mt-3">
              Delivery &amp; Travel Zones
            </h2>
          </div>
          <Link
            href="/venues"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#6B1A1A] hover:underline underline-offset-4"
          >
            <span>Explore East Texas Venue Guide</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRAVEL_ZONES.map((zone) => (
            <div
              key={zone.id}
              className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-5 flex flex-col justify-between shadow-atelier"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#7D6345]">
                    <MapPin className="h-3.5 w-3.5 text-[#A68966]" aria-hidden="true" />
                    {zone.label.split(" · ")[0]}
                  </span>
                  <span className="font-mono-tabular text-xs font-medium text-[#6B1A1A]">
                    {zone.id === "zone-4" ? "From $250" : zone.fee === 0 ? "$0" : `+$${zone.fee}`}
                  </span>
                </div>
                <h3 className="font-display text-base text-[#2D2926] mt-3">
                  {zone.label.split(" · ")[1] ?? zone.label}
                </h3>
                <p className="text-xs text-[#2D2926] mt-2 leading-relaxed">{zone.towns}</p>
                <p className="text-xs text-[#5E5A56] mt-2 leading-relaxed">{zone.note}</p>
              </div>
              <p className="mt-4 pt-3 border-t border-[#DAD6CA] font-mono-tabular text-[11px] text-[#7D6345]">
                {zone.driveTime}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
