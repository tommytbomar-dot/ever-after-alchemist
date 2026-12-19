"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  Flower2,
  Frame,
  Phone,
  Sparkles,
  Type,
} from "lucide-react";
import {
  FLOOR_STYLING_OPTIONS,
  MIRROR_OVERLAY_OPTIONS,
  NEON_SIGN_OPTIONS,
  PHONE_FINISH_OPTIONS,
} from "@/data/audio-samples";
import { EyebrowLabel, ATELIER_EASE } from "@/components/ui/MotionPrimitives";

export interface StudioDraftState {
  durationHours: 4 | 8;
  neonId: string;
  customNeonText: string;
  floorId: string;
  phoneId: string;
  mirrorId: string;
  mirrorCoupleNames: string;
  mirrorEventDate: string;
  greetingScript: string;
}

const STUDIO_SYNC_EVENT = "eaa-studio-draft-update";
const STUDIO_STORAGE_KEY = "eaa_studio_draft";

function readInitialGreeting(): string {
  if (typeof window === "undefined") return "";
  try {
    const raw = window.sessionStorage.getItem(STUDIO_STORAGE_KEY);
    if (!raw) return "";
    const parsed = JSON.parse(raw) as Partial<StudioDraftState>;
    return typeof parsed.greetingScript === "string" ? parsed.greetingScript : "";
  } catch {
    return "";
  }
}

function broadcastDraft(patch: Partial<StudioDraftState>): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.sessionStorage.getItem(STUDIO_STORAGE_KEY);
    const current = raw ? (JSON.parse(raw) as Partial<StudioDraftState>) : {};
    const next = { ...current, ...patch };
    window.sessionStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent<Partial<StudioDraftState>>(STUDIO_SYNC_EVENT, { detail: next }));
  } catch {
    window.dispatchEvent(new CustomEvent<Partial<StudioDraftState>>(STUDIO_SYNC_EVENT, { detail: patch }));
  }
}

function buildNeonTextShadow(accentHex: string): string {
  return [
    `0 0 6px ${accentHex}`,
    `0 0 14px ${accentHex}D9`,
    `0 0 28px rgba(255, 214, 150, 0.72)`,
    `0 0 48px rgba(255, 190, 110, 0.42)`,
  ].join(", ");
}

export function BoothStylingAtelier() {
  const [previewMode, setPreviewMode] = useState<"booth" | "mirror">("booth");
  const [durationHours, setDurationHours] = useState<4 | 8>(4);
  const [neonId, setNeonId] = useState<string>(NEON_SIGN_OPTIONS[0].id);
  const [customNeonText, setCustomNeonText] = useState<string>("The Morgans");
  const [floorId, setFloorId] = useState<string>(FLOOR_STYLING_OPTIONS[1].id);
  const [phoneId, setPhoneId] = useState<string>(PHONE_FINISH_OPTIONS[0].id);
  const [mirrorId, setMirrorId] = useState<string>(MIRROR_OVERLAY_OPTIONS[0].id);
  const [mirrorCoupleNames, setMirrorCoupleNames] = useState<string>("Claire & Hudson");
  const [mirrorEventDate, setMirrorEventDate] = useState<string>("October 24, 2027");
  const [greetingScript, setGreetingScript] = useState<string>("");

  // Sync greeting written in GreetingScriptComposer
  useEffect(() => {
    setGreetingScript(readInitialGreeting());

    const handleSync = (event: Event) => {
      const custom = event as CustomEvent<Partial<StudioDraftState>>;
      if (custom.detail && typeof custom.detail.greetingScript === "string") {
        setGreetingScript(custom.detail.greetingScript);
      }
    };

    window.addEventListener(STUDIO_SYNC_EVENT, handleSync);
    return () => window.removeEventListener(STUDIO_SYNC_EVENT, handleSync);
  }, []);

  // Broadcast styling selections so GreetingScriptComposer carries them forward
  useEffect(() => {
    broadcastDraft({
      durationHours,
      neonId,
      customNeonText,
      floorId,
      phoneId,
      mirrorId,
      mirrorCoupleNames,
      mirrorEventDate,
    });
  }, [durationHours, neonId, customNeonText, floorId, phoneId, mirrorId, mirrorCoupleNames, mirrorEventDate]);

  const selectedNeon = useMemo(
    () => NEON_SIGN_OPTIONS.find((opt) => opt.id === neonId) ?? NEON_SIGN_OPTIONS[0],
    [neonId]
  );

  const selectedFloor = useMemo(
    () => FLOOR_STYLING_OPTIONS.find((opt) => opt.id === floorId) ?? FLOOR_STYLING_OPTIONS[0],
    [floorId]
  );

  const selectedPhone = useMemo(
    () => PHONE_FINISH_OPTIONS.find((opt) => opt.id === phoneId) ?? PHONE_FINISH_OPTIONS[0],
    [phoneId]
  );

  const selectedMirror = useMemo(
    () => MIRROR_OVERLAY_OPTIONS.find((opt) => opt.id === mirrorId) ?? MIRROR_OVERLAY_OPTIONS[0],
    [mirrorId]
  );

  const displayNeonText =
    selectedNeon.id === "custom-monogram"
      ? customNeonText.trim() || "The Morgans"
      : selectedNeon.neonText ?? selectedNeon.label;

  const basePrice = durationHours === 4 ? 350 : 500;
  const audioGuestbookSavings = durationHours === 4 ? 150 : 175;
  const upgradesTotal = selectedNeon.upcharge + selectedFloor.upcharge + selectedPhone.upcharge;
  const estimatedTotal = basePrice + upgradesTotal;
  const retainerAmount = Math.round(estimatedTotal * 0.5);

  const reserveHref = useMemo(() => {
    const params = new URLSearchParams();
    params.set("package", "forevermore-collection");
    params.set("duration", String(durationHours));
    params.set("neon", selectedNeon.id === "custom-monogram" ? displayNeonText : selectedNeon.id);
    params.set("floor", selectedFloor.id);
    params.set("phone", selectedPhone.id);
    params.set("mirror", selectedMirror.id);
    if (greetingScript.trim()) {
      params.set("greeting", greetingScript.trim());
    }
    return `/reserve?${params.toString()}`;
  }, [durationHours, selectedNeon.id, displayNeonText, selectedFloor.id, selectedPhone.id, selectedMirror.id, greetingScript]);

  const waitlistHref = useMemo(() => {
    const params = new URLSearchParams();
    params.set("package", "magic-mirror-booth");
    params.set("mirror", selectedMirror.id);
    if (mirrorCoupleNames.trim()) {
      params.set("notes", `Magic Mirror overlay preview: ${mirrorCoupleNames.trim()} (${mirrorEventDate.trim()})`);
    }
    return `/reserve?${params.toString()}`;
  }, [selectedMirror.id, mirrorCoupleNames, mirrorEventDate]);

  return (
    <section
      id="styling-atelier"
      aria-labelledby="styling-atelier-heading"
      className="bg-[#F8F3EB] text-[#2D2926] py-16 md:py-24 border-y border-[#DAD6CA] scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header + Mode Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#DAD6CA] pb-8">
          <div className="max-w-2xl space-y-4">
            <EyebrowLabel>02 · Booth Styling Atelier</EyebrowLabel>
            <h2
              id="styling-atelier-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.15] text-[#2D2926]"
            >
              Compose Your{" "}
              <span className="font-serif-editorial italic font-light normal-case tracking-normal text-[#6B1A1A]">
                Signature Look
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#5E5A56] leading-relaxed max-w-xl">
              Tailor the interior LED sign, threshold dressing, and rotary handset finish for The
              Forevermore Collection — or preview monogram overlays for our returning Magic Mirror.
            </p>
          </div>

          {/* Preview Mode Toggle */}
          <div
            className="inline-flex self-start lg:self-end border border-[#DAD6CA] bg-[#FCFCF7] p-1"
            role="tablist"
            aria-label="Choose installation preview"
          >
            <button
              type="button"
              role="tab"
              aria-selected={previewMode === "booth"}
              onClick={() => setPreviewMode("booth")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors ${
                previewMode === "booth"
                  ? "bg-[#2D2926] text-[#FCFCF7]"
                  : "text-[#5E5A56] hover:text-[#2D2926]"
              }`}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Telephone Booth
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={previewMode === "mirror"}
              onClick={() => setPreviewMode("mirror")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors ${
                previewMode === "mirror"
                  ? "bg-[#6B1A1A] text-[#FCFCF7]"
                  : "text-[#5E5A56] hover:text-[#2D2926]"
              }`}
            >
              <Frame className="h-3.5 w-3.5" aria-hidden="true" />
              Magic Mirror Overlay
            </button>
          </div>
        </div>

        {/* Main Split Layout: Live Preview + Selector Atelier */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column: Sticky Tall 4:5 Live Visual Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#C4A882]/60 bg-[#221C19] shadow-atelier-lg">
              <AnimatePresence mode="wait">
                {previewMode === "booth" ? (
                  <motion.div
                    key="booth-preview"
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.35, ease: ATELIER_EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src="/images/booth-neon-styling.png"
                      alt="Cream vintage British telephone booth interior showing warm walnut paneling, rotary handset, and curated styling"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                      priority
                    />

                    {/* Subtle walnut upper recess mask so live script LED reads crisply over the interior wall */}
                    <div
                      className="pointer-events-none absolute right-[13%] top-[9%] h-[23%] w-[37%] rounded-[2px]"
                      style={{
                        background:
                          "radial-gradient(ellipse at center, rgba(36, 20, 12, 0.90) 0%, rgba(44, 24, 14, 0.80) 56%, rgba(44, 24, 14, 0) 96%)",
                      }}
                      aria-hidden="true"
                    />

                    {/* Subtle bottom ambiance tint reflecting chosen floor swatch */}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 transition-all duration-500"
                      style={{
                        background: `linear-gradient(to top, ${selectedFloor.swatch ?? "#6B1A1A"}CC 0%, ${selectedFloor.swatch ?? "#6B1A1A"}40 45%, transparent 100%)`,
                      }}
                      aria-hidden="true"
                    />

                    {/* Optional floral cascade visual indicator glow */}
                    {selectedFloor.id === "floral-cascade" && (
                      <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 border border-[#D7C7B2]/60 bg-[#2D2926]/85 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#FCFCF7]">
                        <Flower2 className="h-3 w-3 text-[#C4A882]" aria-hidden="true" />
                        Bespoke Floral Cascade (+$175)
                      </div>
                    )}

                    {/* Top-right availability indicator */}
                    <div className="absolute right-3 top-3 border border-[#D7C7B2]/50 bg-[#171311]/75 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F8F3EB]">
                      Forevermore Preview
                    </div>

                    {/* Live Glowing Warm LED Script Neon Overlay inside the walnut booth wall */}
                    <div
                      className="pointer-events-none absolute right-[14.5%] top-[12.5%] flex h-[16%] w-[34%] items-center justify-center text-center px-1"
                      aria-live="polite"
                    >
                      <span
                        className="font-serif-editorial italic font-medium leading-[1.05] tracking-[0.01em] break-words select-none transition-all duration-300"
                        style={{
                          fontSize:
                            displayNeonText.length > 18
                              ? "clamp(0.95rem, 1.55vw, 1.25rem)"
                              : displayNeonText.length > 12
                              ? "clamp(1.1rem, 1.9vw, 1.45rem)"
                              : "clamp(1.25rem, 2.15vw, 1.65rem)",
                          color: selectedNeon.accent ?? "#FFF3D6",
                          textShadow: buildNeonTextShadow(selectedNeon.accent ?? "#FFF3D6"),
                        }}
                      >
                        {displayNeonText}
                      </span>
                    </div>

                    {/* Handset Finish Pill Tag */}
                    <div className="absolute bottom-14 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 border border-[#FCFCF7]/35 bg-[#171311]/82 backdrop-blur-md px-3 py-1.5 text-[11px] text-[#FCFCF7]">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-[#C4A882] shadow-inner shrink-0"
                          style={{ backgroundColor: selectedPhone.swatch ?? "#EDE6D8" }}
                          aria-hidden="true"
                        />
                        <span className="truncate max-w-[190px]">{selectedPhone.label}</span>
                      </div>
                    </div>

                    {/* Threshold / Floor Accent Swatch Bar */}
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-[#FCFCF7]/25 bg-[#171311]/88 backdrop-blur-md px-4 py-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="h-5 w-10 border border-[#C4A882]/80 shrink-0 transition-colors duration-300"
                          style={{ backgroundColor: selectedFloor.swatch ?? "#F2EFE8" }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-[9px] uppercase tracking-[0.22em] text-[#C4A882]">
                            Threshold Styling
                          </p>
                          <p className="text-xs text-[#FCFCF7] truncate">{selectedFloor.label}</p>
                        </div>
                      </div>
                      <span className="font-mono-tabular text-[11px] text-[#D7C7B2] shrink-0">
                        {selectedFloor.upcharge > 0 ? `+$${selectedFloor.upcharge}` : "Included"}
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="mirror-preview"
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.35, ease: ATELIER_EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src="/images/magic-mirror-booth.png"
                      alt="Ornate full-length gilded Magic Mirror photo booth inside a candlelit ballroom"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />

                    {/* Priority Waitlist Badge */}
                    <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 border border-[#C4A882]/60 bg-[#6B1A1A]/92 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#FCFCF7]">
                      <Sparkles className="h-3 w-3 text-[#D7C7B2]" aria-hidden="true" />
                      Returning Soon · Priority Waitlist
                    </div>

                    {/* Live Mock Couple Monogram & Date Overlay on the Gilded Mirror Glass */}
                    <div
                      className="pointer-events-none absolute left-[28%] right-[28%] top-[18%] bottom-[24%] flex items-center justify-center -rotate-[0.6deg]"
                      aria-live="polite"
                    >
                      {selectedMirror.id === "editorial-serif" && (
                        <div className="flex h-full w-full flex-col items-center justify-between border border-[#C4A882]/85 bg-[#171311]/35 p-4 text-center backdrop-blur-[1px]">
                          <div className="h-full w-full border border-[#FCFCF7]/45 px-3 py-5 flex flex-col items-center justify-between">
                            <span className="text-[8px] uppercase tracking-[0.28em] text-[#F8F3EB]/90">
                              The Celebration Of
                            </span>
                            <div className="space-y-2">
                              <p className="font-display text-sm sm:text-base text-[#FCFCF7] leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                                {mirrorCoupleNames.trim() || "Claire & Hudson"}
                              </p>
                              <div className="mx-auto h-[1px] w-10 bg-[#C4A882]" />
                            </div>
                            <span className="font-mono-tabular text-[9px] tracking-[0.18em] text-[#D7C7B2] uppercase">
                              {mirrorEventDate.trim() || "October 24, 2027"}
                            </span>
                          </div>
                        </div>
                      )}

                      {selectedMirror.id === "crest-heirloom" && (
                        <div className="relative flex h-full w-full flex-col items-center justify-between border-2 border-[#6B1A1A]/80 bg-[#F8F3EB]/20 p-4 text-center backdrop-blur-[1px]">
                          <span className="h-3 w-3 border-l-2 border-t-2 border-[#D7C7B2] absolute left-2 top-2" />
                          <span className="h-3 w-3 border-r-2 border-t-2 border-[#D7C7B2] absolute right-2 top-2" />
                          <span className="h-3 w-3 border-l-2 border-b-2 border-[#D7C7B2] absolute left-2 bottom-2" />
                          <span className="h-3 w-3 border-r-2 border-b-2 border-[#D7C7B2] absolute right-2 bottom-2" />

                          <span className="font-serif-editorial italic text-[11px] text-[#FCFCF7] drop-shadow">
                            Ever After Heirloom
                          </span>
                          <div className="bg-[#6B1A1A]/80 border border-[#C4A882]/60 px-3 py-3 w-full">
                            <p className="font-serif-editorial italic text-base sm:text-lg text-[#FCFCF7] leading-tight">
                              {mirrorCoupleNames.trim() || "Claire & Hudson"}
                            </p>
                            <p className="mt-1 text-[8px] uppercase tracking-[0.24em] text-[#D7C7B2]">
                              Tyler · East Texas
                            </p>
                          </div>
                          <span className="font-mono-tabular text-[9px] tracking-[0.16em] text-[#FCFCF7] drop-shadow">
                            {mirrorEventDate.trim() || "October 24, 2027"}
                          </span>
                        </div>
                      )}

                      {selectedMirror.id === "gala-minimal" && (
                        <div className="flex h-full w-full flex-col justify-end border border-[#FCFCF7]/40 bg-[#171311]/18 p-1.5">
                          <div className="bg-[#FCFCF7]/95 px-3 py-3 text-center text-[#2D2926] shadow-md">
                            <p className="font-display text-xs sm:text-sm tracking-[0.12em] leading-snug">
                              {mirrorCoupleNames.trim() || "Claire & Hudson"}
                            </p>
                            <p className="mt-1 font-mono-tabular text-[8px] uppercase tracking-[0.2em] text-[#5E5A56]">
                              {mirrorEventDate.trim() || "October 24, 2027"}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom overlay label bar */}
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-[#FCFCF7]/25 bg-[#171311]/88 backdrop-blur-md px-4 py-2.5">
                      <div className="min-w-0">
                        <p className="text-[9px] uppercase tracking-[0.22em] text-[#C4A882]">
                          Selected Photo Overlay
                        </p>
                        <p className="text-xs text-[#FCFCF7] truncate">{selectedMirror.label}</p>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#D7C7B2] shrink-0">
                        Custom Design
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Live Investment Summary Card */}
            <div className="border border-[#DAD6CA] bg-[#FCFCF7] p-5 sm:p-6 shadow-atelier space-y-4">
              <div className="flex items-center justify-between border-b border-[#DAD6CA] pb-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#7D6345] font-medium">
                    The Forevermore Collection
                  </p>
                  <p className="font-serif-editorial text-xl text-[#2D2926]">
                    Live Investment Estimate
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 bg-[#F6ECEC] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#6B1A1A] font-medium">
                  Save ${audioGuestbookSavings}
                </span>
              </div>

              <dl className="space-y-2 text-sm">
                <div className="flex items-baseline justify-between gap-2 text-[#2D2926]">
                  <dt>
                    Booth + Complimentary Audio Guestbook ({durationHours} hrs)
                  </dt>
                  <dd className="font-mono-tabular font-medium">${basePrice}</dd>
                </div>
                {selectedNeon.upcharge > 0 && (
                  <div className="flex items-baseline justify-between gap-2 text-[#5E5A56]">
                    <dt>Custom Neon Sign ({displayNeonText})</dt>
                    <dd className="font-mono-tabular">+${selectedNeon.upcharge}</dd>
                  </div>
                )}
                {selectedFloor.upcharge > 0 && (
                  <div className="flex items-baseline justify-between gap-2 text-[#5E5A56]">
                    <dt>{selectedFloor.label}</dt>
                    <dd className="font-mono-tabular">+${selectedFloor.upcharge}</dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-2 pt-3 mt-1 border-t border-[#DAD6CA]">
                  <dt className="text-xs uppercase tracking-[0.2em] text-[#2D2926] font-medium">
                    Estimated Total
                  </dt>
                  <dd className="font-mono-tabular text-2xl font-medium text-[#6B1A1A]">
                    ${estimatedTotal}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 text-xs text-[#5E5A56]">
                  <dt>50% retainer secures your date · $0 processing fee</dt>
                  <dd className="font-mono-tabular">${retainerAmount} due to hold</dd>
                </div>
              </dl>

              <p className="text-[11px] text-[#5E5A56] leading-relaxed">
                Standard delivery, styling, and pickup included within Core East Texas (Tyler,
                Bullard, Lindale, Arp, Whitehouse, Flint).
              </p>
            </div>
          </div>

          {/* Right Column: Tactile Luxury Selector Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step A: Rental Duration */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#2D2926] font-medium">
                  <Clock className="h-3.5 w-3.5 text-[#7D6345]" aria-hidden="true" />
                  1. Rental Window
                </h3>
                <span className="text-[11px] text-[#5E5A56]">Audio Guestbook included free</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {([4, 8] as const).map((hrs) => {
                  const active = durationHours === hrs;
                  const price = hrs === 4 ? 350 : 500;
                  const saveVal = hrs === 4 ? 150 : 175;
                  return (
                    <button
                      key={hrs}
                      type="button"
                      onClick={() => {
                        setDurationHours(hrs);
                        setPreviewMode("booth");
                      }}
                      className={`text-left border p-4 transition-all ${
                        active
                          ? "border-[#6B1A1A] bg-[#FCFCF7] shadow-atelier ring-1 ring-[#6B1A1A]/20"
                          : "border-[#DAD6CA] bg-[#FCFCF7]/65 hover:border-[#A68966]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif-editorial text-xl text-[#2D2926]">
                          {hrs} Hours
                        </span>
                        <span className="font-mono-tabular text-base font-medium text-[#6B1A1A]">
                          ${price}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#5E5A56]">
                        {hrs === 4
                          ? "Cocktail hour through reception"
                          : "Ceremony through grand exit"} · Save ${saveVal}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step B: Interior LED Neon Sign */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#2D2926] font-medium">
                  <Type className="h-3.5 w-3.5 text-[#7D6345]" aria-hidden="true" />
                  2. Interior LED Script Sign
                </h3>
                <span className="text-[11px] text-[#5E5A56]">3 included · 1 custom keepsake</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {NEON_SIGN_OPTIONS.map((opt) => {
                  const active = opt.id === neonId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setNeonId(opt.id);
                        setPreviewMode("booth");
                      }}
                      className={`text-left border p-4 transition-all ${
                        active
                          ? "border-[#6B1A1A] bg-[#FCFCF7] shadow-atelier ring-1 ring-[#6B1A1A]/20"
                          : "border-[#DAD6CA] bg-[#FCFCF7]/65 hover:border-[#A68966]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-serif-editorial text-lg text-[#2D2926] leading-snug">
                          {opt.label}
                        </span>
                        <span
                          className={`font-mono-tabular text-[11px] shrink-0 px-2 py-0.5 ${
                            opt.upcharge > 0
                              ? "bg-[#F6ECEC] text-[#6B1A1A]"
                              : "bg-[#F2F0E9] text-[#5E5A56]"
                          }`}
                        >
                          {opt.upcharge > 0 ? `+$${opt.upcharge}` : "Included"}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#5E5A56] leading-relaxed">
                        {opt.description}
                      </p>
                      {active && (
                        <div className="mt-2.5 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#6B1A1A] font-medium">
                          <Check className="h-3 w-3" aria-hidden="true" />
                          Selected for Booth
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Live custom neon text input when custom-monogram is chosen */}
              <AnimatePresence>
                {selectedNeon.id === "custom-monogram" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: ATELIER_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="border border-[#C4A882] bg-[#FCFCF7] p-4 space-y-2 mt-1">
                      <label
                        htmlFor="custom-neon-input"
                        className="block text-[11px] uppercase tracking-[0.2em] text-[#7D6345] font-medium"
                      >
                        Custom Neon Wording (Yours to Keep After the Event)
                      </label>
                      <input
                        id="custom-neon-input"
                        type="text"
                        maxLength={28}
                        value={customNeonText}
                        onChange={(e) => {
                          setCustomNeonText(e.target.value);
                          setPreviewMode("booth");
                        }}
                        placeholder="e.g., The Morgans"
                        className="w-full border border-[#DAD6CA] bg-[#F8F3EB] px-3.5 py-2.5 font-serif-editorial italic text-xl text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:outline-none"
                      />
                      <p className="text-[11px] text-[#5E5A56] flex justify-between">
                        <span>Preview updates live inside the walnut booth interior.</span>
                        <span className="font-mono-tabular">{customNeonText.length}/28</span>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step C: Floor & Threshold Styling */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#2D2926] font-medium">
                  <Flower2 className="h-3.5 w-3.5 text-[#7D6345]" aria-hidden="true" />
                  3. Floor &amp; Threshold Styling
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FLOOR_STYLING_OPTIONS.map((opt) => {
                  const active = opt.id === floorId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setFloorId(opt.id);
                        setPreviewMode("booth");
                      }}
                      className={`text-left border p-4 transition-all ${
                        active
                          ? "border-[#6B1A1A] bg-[#FCFCF7] shadow-atelier ring-1 ring-[#6B1A1A]/20"
                          : "border-[#DAD6CA] bg-[#FCFCF7]/65 hover:border-[#A68966]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="h-9 w-9 border border-[#A68966]/70 shrink-0 shadow-inner"
                          style={{ backgroundColor: opt.swatch ?? "#F2EFE8" }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-serif-editorial text-lg text-[#2D2926] truncate">
                              {opt.label}
                            </span>
                            <span
                              className={`font-mono-tabular text-[11px] shrink-0 px-2 py-0.5 ${
                                opt.upcharge > 0
                                  ? "bg-[#F6ECEC] text-[#6B1A1A]"
                                  : "bg-[#F2F0E9] text-[#5E5A56]"
                              }`}
                            >
                              {opt.upcharge > 0 ? `+$${opt.upcharge}` : "Included"}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#5E5A56] line-clamp-2">
                            {opt.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step D: Rotary Phone Finish */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#2D2926] font-medium">
                  <Phone className="h-3.5 w-3.5 text-[#7D6345]" aria-hidden="true" />
                  4. Rotary Handset Finish
                </h3>
                <span className="text-[11px] text-[#5E5A56]">All finishes included</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PHONE_FINISH_OPTIONS.map((opt) => {
                  const active = opt.id === phoneId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setPhoneId(opt.id);
                        setPreviewMode("booth");
                      }}
                      className={`text-left border p-3.5 transition-all ${
                        active
                          ? "border-[#6B1A1A] bg-[#FCFCF7] shadow-atelier ring-1 ring-[#6B1A1A]/20"
                          : "border-[#DAD6CA] bg-[#FCFCF7]/65 hover:border-[#A68966]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span
                          className="h-5 w-5 rounded-full border border-[#A68966] shrink-0"
                          style={{ backgroundColor: opt.swatch ?? "#EDE6D8" }}
                          aria-hidden="true"
                        />
                        {active && <Check className="h-3.5 w-3.5 text-[#6B1A1A] ml-auto" aria-hidden="true" />}
                      </div>
                      <p className="text-sm font-medium text-[#2D2926] leading-snug">{opt.label}</p>
                      <p className="mt-1 text-[11px] text-[#5E5A56] leading-snug">
                        {opt.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step E: Magic Mirror Overlay Preview Selector */}
            <div className="space-y-3 border-t border-[#DAD6CA] pt-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#2D2926] font-medium">
                  <Frame className="h-3.5 w-3.5 text-[#6B1A1A]" aria-hidden="true" />
                  5. Magic Mirror Photo Overlay
                </h3>
                <span className="border border-[#6B1A1A]/30 bg-[#F6ECEC] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] text-[#6B1A1A]">
                  Returning Soon · Priority Waitlist
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {MIRROR_OVERLAY_OPTIONS.map((opt) => {
                  const active = opt.id === mirrorId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setMirrorId(opt.id);
                        setPreviewMode("mirror");
                      }}
                      className={`text-left border p-3.5 transition-all ${
                        active
                          ? "border-[#6B1A1A] bg-[#FCFCF7] shadow-atelier ring-1 ring-[#6B1A1A]/20"
                          : "border-[#DAD6CA] bg-[#FCFCF7]/65 hover:border-[#A68966]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className="h-3 w-8 border border-[#A68966]/70"
                          style={{ backgroundColor: opt.swatch ?? "#A68966" }}
                          aria-hidden="true"
                        />
                        {active && <Check className="h-3.5 w-3.5 text-[#6B1A1A]" aria-hidden="true" />}
                      </div>
                      <p className="text-sm font-medium text-[#2D2926] leading-snug">{opt.label}</p>
                      <p className="mt-1 text-[11px] text-[#5E5A56] leading-snug">
                        {opt.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Couple monogram preview inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label
                    htmlFor="mirror-couple-input"
                    className="block text-[10px] uppercase tracking-[0.2em] text-[#5E5A56] mb-1.5"
                  >
                    Overlay Couple / Event Name
                  </label>
                  <input
                    id="mirror-couple-input"
                    type="text"
                    maxLength={32}
                    value={mirrorCoupleNames}
                    onChange={(e) => {
                      setMirrorCoupleNames(e.target.value);
                      setPreviewMode("mirror");
                    }}
                    placeholder="Claire & Hudson"
                    className="w-full border border-[#DAD6CA] bg-[#FCFCF7] px-3 py-2 text-sm text-[#2D2926] focus:border-[#6B1A1A] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mirror-date-input"
                    className="block text-[10px] uppercase tracking-[0.2em] text-[#5E5A56] mb-1.5"
                  >
                    Event Date Preview
                  </label>
                  <input
                    id="mirror-date-input"
                    type="text"
                    maxLength={28}
                    value={mirrorEventDate}
                    onChange={(e) => {
                      setMirrorEventDate(e.target.value);
                      setPreviewMode("mirror");
                    }}
                    placeholder="October 24, 2027"
                    className="w-full border border-[#DAD6CA] bg-[#FCFCF7] px-3 py-2 font-mono-tabular text-sm text-[#2D2926] focus:border-[#6B1A1A] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Primary & Secondary Reservation CTAs */}
            <div className="border border-[#C4A882]/60 bg-[#FCFCF7] p-5 sm:p-6 flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <Link
                  href={reserveHref}
                  className="inline-flex flex-1 items-center justify-center gap-2.5 bg-[#6B1A1A] px-6 py-4 text-xs uppercase tracking-[0.2em] text-[#FCFCF7] font-medium transition-colors hover:bg-[#4E1111] min-h-[50px]"
                >
                  <span>Send This Look to Quote &amp; Reserve</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5E5A56]">
                <span>
                  Carries your neon sign, floor styling, phone finish, mirror overlay
                  {greetingScript.trim() ? ", and greeting script" : ""} into Quote &amp; Reserve.
                </span>
                <Link
                  href={waitlistHref}
                  className="shrink-0 underline underline-offset-4 decoration-[#A68966] text-[#6B1A1A] hover:text-[#4E1111] font-medium"
                >
                  Join Magic Mirror Waitlist
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
