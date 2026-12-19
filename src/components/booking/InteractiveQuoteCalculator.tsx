"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Check,
  Clock,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Gift,
  Info,
} from "lucide-react";
import { HEIRLOOM_ADDONS, RENTAL_CATALOG, TRAVEL_ZONES } from "@/data/catalog";
import { WaitlistModal } from "@/components/booking/WaitlistModal";
import { ATELIER_EASE } from "@/components/ui/MotionPrimitives";

export interface InteractiveQuoteCalculatorProps {
  initialPackageId?: string;
  initialDuration?: 4 | 8;
  initialZoneId?: string;
}

const currency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);

export function InteractiveQuoteCalculator({
  initialPackageId = "forevermore-collection",
  initialDuration = 4,
  initialZoneId = "zone-1",
}: InteractiveQuoteCalculatorProps) {
  const searchParams = useSearchParams();

  const resolvedInitPkg = useMemo(() => {
    const qp = searchParams.get("package");
    if (qp && RENTAL_CATALOG.some((r) => r.id === qp)) return qp;
    return initialPackageId;
  }, [searchParams, initialPackageId]);

  const resolvedInitDuration = useMemo<4 | 8>(() => {
    const qd = searchParams.get("duration");
    if (qd === "8") return 8;
    if (qd === "4") return 4;
    return initialDuration;
  }, [searchParams, initialDuration]);

  const resolvedInitZone = useMemo(() => {
    const qz = searchParams.get("zone");
    if (qz && TRAVEL_ZONES.some((z) => z.id === qz)) return qz;
    return initialZoneId;
  }, [searchParams, initialZoneId]);

  const [duration, setDuration] = useState<4 | 8>(resolvedInitDuration);
  const [packageId, setPackageId] = useState<string>(resolvedInitPkg);
  const [zoneId, setZoneId] = useState<string>(resolvedInitZone);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [additionalHours, setAdditionalHours] = useState<number>(0);
  const [waitlistOpen, setWaitlistOpen] = useState<boolean>(false);

  const selectedPackage =
    RENTAL_CATALOG.find((item) => item.id === packageId) ?? RENTAL_CATALOG[0];
  const selectedZone =
    TRAVEL_ZONES.find((zone) => zone.id === zoneId) ?? TRAVEL_ZONES[0];

  const isWaitlist = selectedPackage.availability === "waitlist";
  const packageSubtotal =
    duration === 4 ? selectedPackage.price4Hr : selectedPackage.price8Hr;
  const forevermoreSavings =
    selectedPackage.id === "forevermore-collection"
      ? duration === 4
        ? 150
        : 175
      : 0;

  const extraHourAddOn = HEIRLOOM_ADDONS.find((a) => a.id === "additional-hour");
  const toggleableAddOns = HEIRLOOM_ADDONS.filter((a) => a.id !== "additional-hour");

  const addOnLines = useMemo(() => {
    const lines: Array<{ id: string; name: string; qty: number; subtotal: number }> = [];
    for (const id of selectedAddOns) {
      const addon = toggleableAddOns.find((a) => a.id === id);
      if (addon) {
        lines.push({ id: addon.id, name: addon.name, qty: 1, subtotal: addon.price });
      }
    }
    if (additionalHours > 0 && extraHourAddOn) {
      lines.push({
        id: extraHourAddOn.id,
        name: `${extraHourAddOn.name}`,
        qty: additionalHours,
        subtotal: additionalHours * extraHourAddOn.price,
      });
    }
    return lines;
  }, [selectedAddOns, additionalHours, extraHourAddOn, toggleableAddOns]);

  const addOnsSubtotal = addOnLines.reduce((sum, l) => sum + l.subtotal, 0);
  const travelFee = selectedZone.fee;
  const estimatedTotal = packageSubtotal + addOnsSubtotal + travelFee;
  const retainerAmount = Math.round(estimatedTotal * 0.5 * 100) / 100;
  const balanceAmount = Math.round((estimatedTotal - retainerAmount) * 100) / 100;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const reserveHref = useMemo(() => {
    const params = new URLSearchParams();
    params.set("package", selectedPackage.id);
    params.set("duration", String(duration));
    params.set("zone", selectedZone.id);
    const addonTokens: string[] = [...selectedAddOns];
    for (let i = 0; i < additionalHours; i += 1) {
      addonTokens.push("additional-hour");
    }
    if (addonTokens.length > 0) {
      params.set("addons", addonTokens.join(","));
    }
    return `/reserve?${params.toString()}`;
  }, [selectedPackage.id, duration, selectedZone.id, selectedAddOns, additionalHours]);

  return (
    <div id="calculator" className="scroll-mt-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Interactive Controls */}
        <div className="lg:col-span-7 space-y-8">
          {/* Step 1: Duration toggle */}
          <div className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-5 sm:p-6 shadow-atelier">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#7D6345]">
                  01 · Rental Window
                </p>
                <h3 className="font-display text-lg sm:text-xl text-[#2D2926] mt-1">
                  Select Your Duration
                </h3>
              </div>

              <div
                className="inline-flex rounded-sm border border-[#DAD6CA] bg-[#F2F0E9] p-1 self-start sm:self-auto"
                role="radiogroup"
                aria-label="Rental duration"
              >
                {([4, 8] as const).map((hrs) => {
                  const active = duration === hrs;
                  return (
                    <button
                      key={hrs}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setDuration(hrs)}
                      className={`relative px-5 py-2 text-xs uppercase tracking-[0.16em] font-medium transition-colors rounded-[2px] ${
                        active ? "text-[#FCFCF7]" : "text-[#2D2926] hover:text-[#6B1A1A]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="quote-duration-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-[2px] bg-[#6B1A1A]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 font-mono-tabular">{hrs} Hours</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="mt-3 text-xs text-[#5E5A56]">
              {duration === 4
                ? "Ideal for cocktail hour through dinner and toasts, with optional extra hours below."
                : "Covers a full unhurried celebration from ceremony portraits through the final farewell."}
            </p>
          </div>

          {/* Step 2: Package selection */}
          <div className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-5 sm:p-6 shadow-atelier">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#7D6345]">
              02 · Collection or Piece
            </p>
            <h3 className="font-display text-lg sm:text-xl text-[#2D2926] mt-1">
              Choose Your Experience
            </h3>

            <div className="mt-4 space-y-3" role="radiogroup" aria-label="Rental package">
              {RENTAL_CATALOG.map((item) => {
                const active = item.id === packageId;
                const price = duration === 4 ? item.price4Hr : item.price8Hr;
                const waitlist = item.availability === "waitlist";

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPackageId(item.id)}
                    className={`w-full text-left rounded-sm border p-4 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      active
                        ? "border-[#6B1A1A] bg-[#F8F3EB] ring-1 ring-[#6B1A1A]/20"
                        : "border-[#DAD6CA] bg-[#FCFCF7] hover:border-[#A68966] hover:bg-[#F8F3EB]/50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          active
                            ? "border-[#6B1A1A] bg-[#6B1A1A] text-[#FCFCF7]"
                            : "border-[#A68966]/70 bg-[#FCFCF7]"
                        }`}
                        aria-hidden="true"
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-[#2D2926]">
                            {item.name}
                          </span>
                          {item.id === "forevermore-collection" && (
                            <span className="inline-flex items-center gap-1 rounded-sm bg-[#6B1A1A] px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#FCFCF7] font-medium">
                              <Gift className="h-2.5 w-2.5" aria-hidden="true" />
                              Save ${duration === 4 ? "150" : "175"}
                            </span>
                          )}
                          {waitlist && (
                            <span className="inline-flex items-center gap-1 rounded-sm border border-[#6B1A1A]/35 bg-[#F6ECEC] px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#6B1A1A] font-medium">
                              <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                              Priority Waitlist
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#5E5A56] mt-0.5">{item.subtitle}</p>
                      </div>
                    </div>

                    <div className="sm:text-right pl-8 sm:pl-0 shrink-0">
                      <span className="font-mono-tabular text-base font-medium text-[#2D2926]">
                        {currency(price)}
                      </span>
                      <span className="block font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#5E5A56]">
                        {duration} hrs
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Travel Zone */}
          <div className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-5 sm:p-6 shadow-atelier">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#7D6345]">
              03 · East Texas Travel Zone
            </p>
            <h3 className="font-display text-lg sm:text-xl text-[#2D2926] mt-1">
              Delivery &amp; Placement Location
            </h3>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Travel zone">
              {TRAVEL_ZONES.map((zone) => {
                const active = zone.id === zoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setZoneId(zone.id)}
                    className={`text-left rounded-sm border p-4 transition-all ${
                      active
                        ? "border-[#6B1A1A] bg-[#F8F3EB] ring-1 ring-[#6B1A1A]/20"
                        : "border-[#DAD6CA] bg-[#FCFCF7] hover:border-[#A68966]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-medium text-[#7D6345]">
                        <MapPin className="h-3.5 w-3.5 text-[#A68966]" aria-hidden="true" />
                        {zone.label.split(" · ")[0]}
                      </span>
                      <span className="font-mono-tabular text-xs font-medium text-[#6B1A1A]">
                        {zone.id === "zone-4"
                          ? "From $250"
                          : zone.fee === 0
                          ? "$0"
                          : `+$${zone.fee}`}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#2D2926] mt-1.5">
                      {zone.label.split(" · ")[1] ?? zone.label}
                    </p>
                    <p className="text-xs text-[#5E5A56] mt-1 leading-relaxed">{zone.towns}</p>
                    <p className="font-mono-tabular text-[10px] text-[#7D6345] mt-2">
                      {zone.driveTime}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Heirloom Add-Ons */}
          <div className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-5 sm:p-6 shadow-atelier">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#7D6345]">
              04 · Optional Finishing Touches
            </p>
            <h3 className="font-display text-lg sm:text-xl text-[#2D2926] mt-1">
              Heirloom Add-Ons
            </h3>

            <div className="mt-4 divide-y divide-[#DAD6CA] border-t border-b border-[#DAD6CA]">
              {toggleableAddOns.map((addon) => {
                const checked = selectedAddOns.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-start justify-between gap-4 py-4 px-2 cursor-pointer transition-colors ${
                      checked ? "bg-[#F8F3EB]/80" : "hover:bg-[#F8F3EB]/40"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddOn(addon.id)}
                        className="mt-1 h-4 w-4 rounded-[2px] border-[#A68966] text-[#6B1A1A] accent-[#6B1A1A]"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-[#2D2926]">
                            {addon.name}
                          </span>
                          {addon.badge && (
                            <span className="rounded-sm bg-[#E5DFD3] px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#2D2926] font-medium">
                              {addon.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#5E5A56] mt-1 leading-relaxed max-w-[52ch]">
                          {addon.description}
                        </p>
                        {addon.turnaround && (
                          <p className="font-mono-tabular text-[10px] text-[#7D6345] mt-1">
                            {addon.turnaround}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="font-mono-tabular text-sm font-medium text-[#2D2926] shrink-0">
                      +${addon.price}
                    </span>
                  </label>
                );
              })}

              {/* Additional Event Hour stepper */}
              {extraHourAddOn && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 px-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-[#2D2926]">
                        {extraHourAddOn.name}
                      </span>
                      <span className="font-mono-tabular text-xs text-[#7D6345]">
                        +${extraHourAddOn.price} / hour
                      </span>
                    </div>
                    <p className="text-xs text-[#5E5A56] mt-1 leading-relaxed max-w-[52ch]">
                      {extraHourAddOn.description}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-sm border border-[#DAD6CA] bg-[#F2F0E9] p-1 self-start sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => setAdditionalHours((h) => Math.max(0, h - 1))}
                      disabled={additionalHours === 0}
                      aria-label="Remove one additional hour"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#FCFCF7] text-[#2D2926] hover:bg-[#E5DFD3] disabled:opacity-40 transition-colors"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-16 text-center font-mono-tabular text-xs font-medium text-[#2D2926]">
                      {additionalHours} {additionalHours === 1 ? "hr" : "hrs"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdditionalHours((h) => Math.min(6, h + 1))}
                      disabled={additionalHours === 6}
                      aria-label="Add one additional hour"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#FCFCF7] text-[#2D2926] hover:bg-[#E5DFD3] disabled:opacity-40 transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Sticky Live Breakdown Panel */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <motion.div
            layout
            transition={{ duration: 0.35, ease: ATELIER_EASE }}
            className="rounded-sm border border-[#A68966]/55 bg-[#171311] text-[#FCFCF7] shadow-atelier-lg overflow-hidden"
          >
            <div className="h-[3px] w-full bg-[#C4A882]" aria-hidden="true" />
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#FCFCF7]/15">
                <div>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#D7C7B2]">
                    Instant Estimate
                  </p>
                  <h3 className="font-display text-xl text-[#FCFCF7] mt-1">
                    Your Quote Summary
                  </h3>
                </div>
                <span className="rounded-sm border border-[#C4A882]/40 bg-[#221C19] px-2.5 py-1 font-mono-tabular text-[11px] text-[#D7C7B2]">
                  {duration + additionalHours} Hrs Total
                </span>
              </div>

              {/* Line items */}
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-[#FCFCF7]">{selectedPackage.name}</p>
                    <p className="text-xs text-[#D7C7B2]/80 mt-0.5">
                      {duration}-hour window · delivery &amp; styling included
                    </p>
                  </div>
                  <span className="font-mono-tabular font-medium text-[#FCFCF7] shrink-0">
                    {currency(packageSubtotal)}
                  </span>
                </div>

                {/* Complimentary Audio Guestbook Savings Callout */}
                {forevermoreSavings > 0 && (
                  <div className="rounded-sm border border-[#C4A882]/45 bg-[#221C19] p-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Gift className="h-4 w-4 text-[#C4A882] shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-medium text-[#F8F3EB]">
                          Vintage Audio Guestbook
                        </p>
                        <p className="text-[11px] text-[#D7C7B2]">
                          Gifted complimentary with your booth
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-tabular text-xs font-medium text-[#C4A882] shrink-0">
                      Save ${forevermoreSavings}
                    </span>
                  </div>
                )}

                {addOnLines.map((line) => (
                  <div key={line.id} className="flex items-center justify-between gap-4 text-xs">
                    <span className="text-[#E5DFD3]">
                      {line.name}
                      {line.qty > 1 ? ` × ${line.qty}` : ""}
                    </span>
                    <span className="font-mono-tabular text-[#FCFCF7] shrink-0">
                      +{currency(line.subtotal)}
                    </span>
                  </div>
                ))}

                <div className="flex items-start justify-between gap-4 text-xs pt-2 border-t border-[#FCFCF7]/10">
                  <div>
                    <span className="text-[#E5DFD3]">
                      Travel — {selectedZone.label.split(" · ")[0]}
                    </span>
                    <span className="block text-[11px] text-[#D7C7B2]/70 mt-0.5">
                      {selectedZone.driveTime}
                    </span>
                  </div>
                  <span className="font-mono-tabular text-[#FCFCF7] shrink-0">
                    {selectedZone.id === "zone-4"
                      ? "From $250"
                      : travelFee === 0
                      ? "$0"
                      : `+${currency(travelFee)}`}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="mt-6 pt-5 border-t border-[#C4A882]/40">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#D7C7B2]">
                    Estimated Total{selectedZone.id === "zone-4" ? "*" : ""}
                  </span>
                  <span className="font-mono-tabular text-3xl text-[#FCFCF7] tracking-tight">
                    {selectedZone.id === "zone-4" ? `From ${currency(estimatedTotal)}` : currency(estimatedTotal)}
                  </span>
                </div>

                {/* Split Payment Breakdown */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-sm border border-[#FCFCF7]/15 bg-[#221C19] p-3">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#D7C7B2]">
                      50% Retainer Today
                    </p>
                    <p className="font-mono-tabular text-lg text-[#FCFCF7] mt-1">
                      {currency(retainerAmount)}
                    </p>
                    <p className="text-[10px] text-[#D7C7B2]/75 mt-0.5">
                      Locks your date upon signing
                    </p>
                  </div>
                  <div className="rounded-sm border border-[#FCFCF7]/15 bg-[#221C19] p-3">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#D7C7B2]">
                      50% Final Balance
                    </p>
                    <p className="font-mono-tabular text-lg text-[#FCFCF7] mt-1">
                      {currency(balanceAmount)}
                    </p>
                    <p className="text-[10px] text-[#D7C7B2]/75 mt-0.5">
                      Due 14 days before event
                    </p>
                  </div>
                </div>

                {/* $0 Processing Fee Guarantee */}
                <div className="mt-4 flex items-center gap-2.5 rounded-sm bg-[#6B1A1A]/35 border border-[#C4A882]/30 px-3.5 py-2.5 text-xs text-[#F8F3EB]">
                  <ShieldCheck className="h-4 w-4 text-[#C4A882] shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-mono-tabular font-medium">$0</strong> Payment Processing Fee · One complimentary reschedule with 14 days notice
                  </span>
                </div>

                {/* Primary CTA */}
                <div className="mt-6 space-y-3">
                  {isWaitlist ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setWaitlistOpen(true)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#C4A882] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#171311] hover:bg-[#D7C7B2] transition-colors"
                      >
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        <span>Join Priority Waitlist</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPackageId("forevermore-collection")}
                        className="w-full rounded-sm border border-[#FCFCF7]/25 px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[#F8F3EB] hover:border-[#C4A882] transition-colors"
                      >
                        Or Reserve Forevermore Now &amp; Note Upgrade
                      </button>
                    </>
                  ) : (
                    <Link
                      href={reserveHref}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#6B1A1A] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium text-[#FCFCF7] hover:bg-[#822222] transition-colors border border-[#C4A882]/35"
                    >
                      <span>Request This Quote &amp; Check Date</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <div className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-[#D7C7B2]/75">
                  <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#C4A882]" aria-hidden="true" />
                  <p>
                    Texas sales tax applies unless an exemption certificate is provided.
                    {selectedZone.id === "zone-4"
                      ? " *Zone 4 destination travel is confirmed in writing based on exact venue mileage."
                      : " No payment is collected until we confirm your date in writing within 24 hours."}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </aside>
      </div>

      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
        initialPackageId={isWaitlist ? selectedPackage.id : "magic-mirror-booth"}
      />
    </div>
  );
}
