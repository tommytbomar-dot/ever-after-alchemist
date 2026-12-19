import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { TRAVEL_ZONES } from "@/data/catalog";
import { EAST_TEXAS_VENUES, PLANNER_CHECKLIST } from "@/data/venues";
import type { VenuePartner } from "@/lib/types";
import {
  BrassDivider,
  EyebrowLabel,
  RevealBlock,
} from "@/components/ui/MotionPrimitives";
import { PlannerPartnerForm } from "@/components/content/PlannerPartnerForm";

export const metadata: Metadata = {
  title: "East Texas Venues & Travel Zones",
  description:
    "Explore 10 verified East Texas wedding venues across Tyler, Bullard, Lindale, Arp, Longview, Canton, Jacksonville, and Palestine, plus our Planner Technical Checklist.",
};

const ZONE_GROUPS: {
  id: string;
  zoneKey: VenuePartner["zone"];
  title: string;
  feeSummary: string;
  towns: string;
  driveTime: string;
}[] = [
  {
    id: "zone-1",
    zoneKey: "Zone 1",
    title: "Zone 1 · Core East Texas",
    feeSummary: "Complimentary Delivery & Setup",
    towns: "Tyler, Bullard, Lindale, Arp, Whitehouse, Flint",
    driveTime: "≤ 30 min from Tyler",
  },
  {
    id: "zone-2",
    zoneKey: "Zone 2",
    title: "Zone 2 · Primary Regional",
    feeSummary: "+$75 Round-Trip Travel",
    towns: "Longview, Canton, Jacksonville, Gilmer, Gladewater",
    driveTime: "30–45 min from Tyler",
  },
  {
    id: "zone-3",
    zoneKey: "Zone 3",
    title: "Zone 3 · Extended East Texas",
    feeSummary: "+$135 Round-Trip Travel",
    towns: "Athens, Palestine, Harleton, Nacogdoches, Kilgore",
    driveTime: "45–60 min from Tyler",
  },
];

export default function VenuesPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-[#F8F3EB] border-b border-[#DAD6CA] pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="max-w-3xl space-y-5">
            <EyebrowLabel>Service Area &amp; Partnerships</EyebrowLabel>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] text-[#2D2926] leading-[1.08] tracking-[0.06em]">
              Across the Vineyards, Estates &amp; Courtyards of East Texas
            </h1>
            <p className="font-serif-editorial italic text-2xl text-[#6B1A1A] leading-snug">
              Ten verified properties matched with ideal placement notes and
              transparent travel fees from Tyler.
            </p>
            <p className="text-[15.5px] text-[#5E5A56] leading-relaxed max-w-[64ch]">
              Delivery, level placement, styling curation, and teardown are
              complimentary within Zone 1. Extended travel fees across Zones 2–4
              are always quoted plainly before you sign.
            </p>
          </div>

          {/* Zone Jump Navigation Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRAVEL_ZONES.map((zone) => {
              const targetHref =
                zone.id === "zone-4" ? "#zone-4-destination" : `#${zone.id}`;
              return (
                <a
                  key={zone.id}
                  href={targetHref}
                  className="group bg-[#FCFCF7] border border-[#DAD6CA] hover:border-[#6B1A1A] p-5 transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#7D6345]">
                        {zone.driveTime}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#A68966] group-hover:text-[#6B1A1A] group-hover:translate-x-0.5 transition-all"
                        strokeWidth={1.6}
                      />
                    </div>
                    <h2 className="font-display text-base text-[#2D2926] group-hover:text-[#6B1A1A] transition-colors">
                      {zone.label}
                    </h2>
                    <p className="text-xs text-[#5E5A56] leading-relaxed">
                      {zone.towns}
                    </p>
                  </div>
                  <p className="pt-2 border-t border-[#E5DFD3] font-mono-tabular text-[11px] font-medium text-[#6B1A1A]">
                    {zone.feeLabel}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Venues Grouped by Travel Zone 1–3 */}
      <section className="bg-[#FCFCF7] py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 space-y-20 md:space-y-24">
          {ZONE_GROUPS.map((group) => {
            const venuesInZone = EAST_TEXAS_VENUES.filter(
              (venue) => venue.zone === group.zoneKey
            );

            return (
              <div
                key={group.id}
                id={group.id}
                className="scroll-mt-28 space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DAD6CA] pb-6">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-block rounded-full bg-[#F6ECEC] border border-[#6B1A1A]/20 px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#6B1A1A]">
                        {group.feeSummary}
                      </span>
                      <span className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#7D6345]">
                        {group.driveTime}
                      </span>
                    </div>
                    <h2 className="font-display text-3xl sm:text-[34px] text-[#2D2926]">
                      {group.title}
                    </h2>
                    <p className="text-sm text-[#5E5A56]">{group.towns}</p>
                  </div>

                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#5E5A56]">
                    {String(venuesInZone.length).padStart(2, "0")} Verified
                    Venues
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
                  {venuesInZone.map((venue, idx) => (
                    <RevealBlock
                      key={venue.id}
                      delay={idx * 0.05}
                      className="group bg-[#F8F3EB] border border-[#DAD6CA] hover:border-[#A68966] transition-colors flex flex-col"
                    >
                      <div className="p-2.5 pb-0">
                        <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#E5DFD3]">
                          <Image
                            src={venue.image}
                            alt={`${venue.name} wedding venue aesthetic in ${venue.city}`}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                            <span className="rounded-full bg-[#FCFCF7]/95 border border-[#DAD6CA] px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#2D2926]">
                              {venue.zone}
                            </span>
                            <span className="rounded-full bg-[#171311]/85 px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#D7C7B2]">
                              {venue.distanceFromTyler}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-6">
                        <div className="space-y-4">
                          <div className="space-y-1">
                            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#7D6345]">
                              {venue.style}
                            </p>
                            <h3 className="font-display text-2xl text-[#2D2926]">
                              {venue.name}
                            </h3>
                            <p className="inline-flex items-center gap-1.5 text-xs text-[#5E5A56]">
                              <MapPin
                                className="h-3.5 w-3.5 text-[#A68966] shrink-0"
                                strokeWidth={1.5}
                              />
                              <span>
                                {venue.city} · {venue.address}
                              </span>
                            </p>
                          </div>

                          <p className="text-sm text-[#5E5A56] leading-relaxed">
                            {venue.description}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#DAD6CA] text-xs">
                            <div className="flex items-start gap-2">
                              <Users
                                className="h-3.5 w-3.5 text-[#6B1A1A] mt-0.5 shrink-0"
                                strokeWidth={1.5}
                              />
                              <div>
                                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#7D6345]">
                                  Capacity
                                </p>
                                <p className="text-[#2D2926] mt-0.5">
                                  {venue.capacity}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start gap-2">
                              <Clock
                                className="h-3.5 w-3.5 text-[#6B1A1A] mt-0.5 shrink-0"
                                strokeWidth={1.5}
                              />
                              <div>
                                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#7D6345]">
                                  Drive from Tyler
                                </p>
                                <p className="text-[#2D2926] mt-0.5">
                                  {venue.distanceFromTyler}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2.5 bg-[#FCFCF7] border border-[#DAD6CA] p-4 text-xs">
                            <div>
                              <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#7D6345]">
                                Recommended Booth Placement
                              </span>
                              <p className="text-[#2D2926] mt-0.5 leading-relaxed">
                                {venue.recommendedPlacement}
                              </p>
                            </div>
                            <div className="pt-2 border-t border-[#E5DFD3] flex items-start gap-2">
                              <Sparkles
                                className="h-3.5 w-3.5 text-[#A68966] mt-0.5 shrink-0"
                                strokeWidth={1.5}
                              />
                              <div>
                                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#7D6345]">
                                  Best Pairing
                                </span>
                                <p className="text-[#6B1A1A] font-medium mt-0.5">
                                  {venue.bestPairing}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="pt-2">
                          <Link
                            href="/reserve"
                            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#6B1A1A] border-b border-[#A68966] pb-1 hover:border-[#6B1A1A] transition-colors"
                          >
                            Check Date for {venue.name}
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              strokeWidth={1.6}
                            />
                          </Link>
                        </div>
                      </div>
                    </RevealBlock>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Zone 4 Destination Callout */}
          <RevealBlock
            className="scroll-mt-28 bg-[#171311] text-[#F8F3EB] border border-[#C4A882]/35 p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div id="zone-4-destination" className="space-y-2 max-w-2xl scroll-mt-32">
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#C4A882]">
                Zone 4 · DFW Bridge &amp; Destination
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#FCFCF7]">
                Terrell, Rockwall, Dallas, Fort Worth &amp; Shreveport
              </h3>
              <p className="text-sm text-[#DAD6CA] leading-relaxed">
                Select destination celebrations beyond 60 minutes from Tyler are
                welcomed from $250 custom round-trip freight, confirmed plainly
                in writing based on exact mileage and venue access hours.
              </p>
            </div>
            <Link
              href="/reserve"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#C4A882] text-[#FCFCF7] hover:bg-[#C4A882] hover:text-[#171311] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors"
            >
              Request Destination Quote
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </RevealBlock>
        </div>
      </section>

      {/* Planner & Venue Technical Checklist */}
      <section className="bg-[#F2F0E9] border-y border-[#DAD6CA] py-20 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealBlock className="lg:col-span-4 space-y-4">
              <EyebrowLabel>Technical Readiness</EyebrowLabel>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] leading-tight">
                Planner &amp; Venue Technical Checklist
              </h2>
              <BrassDivider className="max-w-[140px]" />
              <p className="text-[15px] text-[#5E5A56] leading-relaxed">
                Share these five quick specifications with your venue director
                or day-of coordinator so load-in, lighting, and audio capture
                unfold effortlessly.
              </p>
            </RevealBlock>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PLANNER_CHECKLIST.map((item, idx) => (
                <RevealBlock
                  key={item.label}
                  delay={idx * 0.05}
                  className={`bg-[#FCFCF7] border border-[#DAD6CA] p-6 space-y-2.5 ${
                    idx === PLANNER_CHECKLIST.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
                      Spec {String(idx + 1).padStart(2, "0")}
                    </span>
                    <CheckCircle2
                      className="h-4 w-4 text-[#6B1A1A]"
                      strokeWidth={1.6}
                    />
                  </div>
                  <h3 className="font-display text-lg text-[#2D2926]">
                    {item.label}
                  </h3>
                  <p className="text-sm text-[#5E5A56] leading-relaxed">
                    {item.detail}
                  </p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Preferred Planner Partner Inquiry */}
      <section
        id="planner-partner"
        className="scroll-mt-24 bg-[#F8F3EB] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12 space-y-10">
          <RevealBlock className="max-w-2xl space-y-4">
            <EyebrowLabel>Preferred Partners</EyebrowLabel>
            <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] leading-tight">
              For East Texas Planners, Coordinators &amp; Venues
            </h2>
            <p className="text-[15.5px] text-[#5E5A56] leading-relaxed">
              We collaborate with wedding planners, floral artists, and venue
              directors who prize reliability and restraint. Preferred partners
              receive 24-hour written quote replies, 48-hour courtesy soft-holds
              on prime dates, and venue-specific placement notes for referred
              couples.
            </p>
          </RevealBlock>

          <PlannerPartnerForm />
        </div>
      </section>
    </div>
  );
}
