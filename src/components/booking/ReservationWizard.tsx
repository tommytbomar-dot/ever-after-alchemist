"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Gift,
  KeyRound,
  Loader2,
  MapPin,
  Minus,
  Plus,
  Printer,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BRAND_CONTACT,
  HEIRLOOM_ADDONS,
  RENTAL_CATALOG,
  TRAVEL_ZONES,
} from "@/data/catalog";
import {
  FLOOR_STYLING_OPTIONS,
  MIRROR_OVERLAY_OPTIONS,
  NEON_SIGN_OPTIONS,
  PHONE_FINISH_OPTIONS,
} from "@/data/audio-samples";
import { AvailabilityCalendar } from "@/components/booking/AvailabilityCalendar";
import { WaitlistModal } from "@/components/booking/WaitlistModal";
import { ATELIER_EASE } from "@/components/ui/MotionPrimitives";
import { submitInquiry } from "@/lib/clientApi";
import type { InquiryPayload } from "@/lib/types";

const currency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);

const STEPS = [
  { id: 1, title: "Date & Experience", short: "01" },
  { id: 2, title: "Event & Heirloom Add-Ons", short: "02" },
  { id: 3, title: "Contact & Request Hold", short: "03" },
] as const;

function lookupLabel(options: Array<{ id: string; label: string }>, raw?: string | null): string {
  if (!raw) return "";
  return options.find((opt) => opt.id === raw)?.label ?? raw;
}

function parseAddOnsParam(raw: string | null): { ids: string[]; extraHours: number } {
  if (!raw) return { ids: [], extraHours: 0 };
  const tokens = raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const idSet = new Set<string>();
  let extraHours = 0;

  for (const token of tokens) {
    if (token.startsWith("additional-hour:")) {
      const count = Number.parseInt(token.split(":")[1] ?? "0", 10);
      if (Number.isFinite(count) && count > 0) extraHours += count;
    } else if (token === "additional-hour") {
      extraHours += 1;
    } else if (HEIRLOOM_ADDONS.some((a) => a.id === token)) {
      idSet.add(token);
    }
  }

  return { ids: Array.from(idSet), extraHours: Math.min(6, extraHours) };
}

function formatReadableDate(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "Not selected";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

interface ConfirmationSnapshot {
  referenceId: string;
  eventDate: string;
  packageName: string;
  durationHours: 4 | 8;
  additionalHours: number;
  zoneLabel: string;
  venue: string;
  startTime: string;
  endTime: string;
  guestCount: string;
  fullName: string;
  email: string;
  phone: string;
  estimatedTotal: number;
  retainerAmount: number;
  balanceAmount: number;
  addOnLabels: string[];
  studioSummary: Array<{ label: string; value: string }>;
  createdAt: string;
}

export function ReservationWizard() {
  const searchParams = useSearchParams();

  const initialPackageId = useMemo(() => {
    const qp = searchParams.get("package");
    if (qp && RENTAL_CATALOG.some((p) => p.id === qp)) return qp;
    return "forevermore-collection";
  }, [searchParams]);

  const initialDuration = useMemo<4 | 8>(() => {
    const qd = searchParams.get("duration");
    return qd === "8" ? 8 : 4;
  }, [searchParams]);

  const initialZoneId = useMemo(() => {
    const qz = searchParams.get("zone");
    if (qz && TRAVEL_ZONES.some((z) => z.id === qz)) return qz;
    return "zone-1";
  }, [searchParams]);

  const initialAddOnsParsed = useMemo(
    () => parseAddOnsParam(searchParams.get("addons")),
    [searchParams]
  );

  const studioConfig = useMemo(() => {
    const neon = searchParams.get("neon");
    const floor = searchParams.get("floor");
    const phone = searchParams.get("phone");
    const mirror = searchParams.get("mirror");
    const greeting = searchParams.get("greeting");
    if (!neon && !floor && !phone && !mirror && !greeting) return null;
    return {
      neonSign: neon || undefined,
      floorStyling: floor || undefined,
      phoneFinish: phone || undefined,
      mirrorOverlay: mirror || undefined,
      greetingScript: greeting || undefined,
    };
  }, [searchParams]);

  const studioSummary = useMemo(() => {
    if (!studioConfig) return [];
    const items: Array<{ label: string; value: string }> = [];
    if (studioConfig.neonSign) {
      items.push({
        label: "Interior LED Sign",
        value: lookupLabel(NEON_SIGN_OPTIONS, studioConfig.neonSign),
      });
    }
    if (studioConfig.floorStyling) {
      items.push({
        label: "Floor Styling",
        value: lookupLabel(FLOOR_STYLING_OPTIONS, studioConfig.floorStyling),
      });
    }
    if (studioConfig.phoneFinish) {
      items.push({
        label: "Handset Finish",
        value: lookupLabel(PHONE_FINISH_OPTIONS, studioConfig.phoneFinish),
      });
    }
    if (studioConfig.mirrorOverlay) {
      items.push({
        label: "Mirror Overlay",
        value: lookupLabel(MIRROR_OVERLAY_OPTIONS, studioConfig.mirrorOverlay),
      });
    }
    if (studioConfig.greetingScript) {
      items.push({ label: "Greeting Draft", value: studioConfig.greetingScript });
    }
    return items;
  }, [studioConfig]);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [eventDate, setEventDate] = useState<string>("");
  const [packageId, setPackageId] = useState<string>(initialPackageId);
  const [duration, setDuration] = useState<4 | 8>(initialDuration);
  const [zoneId, setZoneId] = useState<string>(initialZoneId);

  const [venue, setVenue] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("16:30");
  const [endTime, setEndTime] = useState<string>(initialDuration === 8 ? "00:30" : "20:30");
  const [guestCount, setGuestCount] = useState<string>("100–150 guests");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(initialAddOnsParsed.ids);
  const [additionalHours, setAdditionalHours] = useState<number>(initialAddOnsParsed.extraHours);
  const [priorityMirrorUpgrade, setPriorityMirrorUpgrade] = useState<boolean>(false);

  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>(studioConfig?.greetingScript ?? "");
  const [policyAccepted, setPolicyAccepted] = useState<boolean>(false);

  const [stepError, setStepError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [confirmation, setConfirmation] = useState<ConfirmationSnapshot | null>(null);
  const [waitlistOpen, setWaitlistOpen] = useState<boolean>(false);
  const [summaryCopied, setSummaryCopied] = useState<boolean>(false);

  const handleCopySummary = async () => {
    if (!confirmation) return;
    const lines = [
      `The Ever After Alchemist — Reservation Request`,
      `Reference: ${confirmation.referenceId}`,
      `Date: ${formatReadableDate(confirmation.eventDate)}`,
      `Package: ${confirmation.packageName} (${confirmation.durationHours} hrs${
        confirmation.additionalHours > 0 ? ` + ${confirmation.additionalHours} hr` : ""
      })`,
      `Time: ${confirmation.startTime} – ${confirmation.endTime} · ${confirmation.guestCount}`,
      `Venue: ${confirmation.venue} (${confirmation.zoneLabel})`,
      `Estimated Total: ${currency(confirmation.estimatedTotal)}`,
      `50% Retainer Due Upon Signing: ${currency(confirmation.retainerAmount)}`,
      `Remaining 50% (14 Days Prior): ${currency(confirmation.balanceAmount)}`,
    ];
    if (confirmation.addOnLabels.length > 0) {
      lines.push(`Add-Ons: ${confirmation.addOnLabels.join(", ")}`);
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setSummaryCopied(true);
      window.setTimeout(() => setSummaryCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = lines.join("\n");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand("copy");
        setSummaryCopied(true);
        window.setTimeout(() => setSummaryCopied(false), 2400);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const selectedPackage =
    RENTAL_CATALOG.find((p) => p.id === packageId) ?? RENTAL_CATALOG[0];
  const selectedZone = TRAVEL_ZONES.find((z) => z.id === zoneId) ?? TRAVEL_ZONES[0];
  const isWaitlistPackage = selectedPackage.availability === "waitlist";

  const extraHourAddOn = HEIRLOOM_ADDONS.find((a) => a.id === "additional-hour");
  const toggleableAddOns = HEIRLOOM_ADDONS.filter((a) => a.id !== "additional-hour");

  const packageSubtotal =
    duration === 4 ? selectedPackage.price4Hr : selectedPackage.price8Hr;
  const forevermoreSavings =
    selectedPackage.id === "forevermore-collection"
      ? duration === 4
        ? 150
        : 175
      : 0;

  const addOnLines = useMemo(() => {
    const lines: Array<{ id: string; name: string; qty: number; subtotal: number }> = [];
    for (const id of selectedAddOns) {
      const addon = toggleableAddOns.find((a) => a.id === id);
      if (addon) lines.push({ id: addon.id, name: addon.name, qty: 1, subtotal: addon.price });
    }
    if (additionalHours > 0 && extraHourAddOn) {
      lines.push({
        id: extraHourAddOn.id,
        name: extraHourAddOn.name,
        qty: additionalHours,
        subtotal: additionalHours * extraHourAddOn.price,
      });
    }
    return lines;
  }, [selectedAddOns, additionalHours, extraHourAddOn, toggleableAddOns]);

  const addOnsSubtotal = addOnLines.reduce((sum, l) => sum + l.subtotal, 0);
  const estimatedTotal = packageSubtotal + addOnsSubtotal + selectedZone.fee;
  const retainerAmount = Math.round(estimatedTotal * 0.5 * 100) / 100;
  const balanceAmount = Math.round((estimatedTotal - retainerAmount) * 100) / 100;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleNextStep = () => {
    setStepError(null);
    if (step === 1) {
      if (isWaitlistPackage) {
        setStepError(
          "This package is currently on our Priority Waitlist. Please join the waitlist or select an available collection to request a hold."
        );
        return;
      }
      if (!eventDate) {
        setStepError("Please select an available date on the calendar to continue.");
        return;
      }
      setStep(2);
      window.scrollTo({ top: 120, behavior: "smooth" });
      return;
    }

    if (step === 2) {
      if (!venue.trim()) {
        setStepError("Please enter your venue name or city so we can confirm travel logistics.");
        return;
      }
      setStep(3);
      window.scrollTo({ top: 120, behavior: "smooth" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStepError(null);

    if (isWaitlistPackage) {
      setWaitlistOpen(true);
      return;
    }
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setStepError("Please complete your full name, email address, and phone number.");
      return;
    }
    if (!policyAccepted) {
      setStepError(
        "Please acknowledge the 50% retainer, 14-day balance, and rental policy terms before submitting."
      );
      return;
    }

    const addOnIds: string[] = [...selectedAddOns];
    for (let i = 0; i < additionalHours; i += 1) {
      addOnIds.push("additional-hour");
    }

    const noteParts: string[] = [];
    if (priorityMirrorUpgrade) {
      noteParts.push("Priority Magic Mirror Upgrade requested when released.");
    }
    if (notes.trim()) {
      noteParts.push(notes.trim());
    }

    const payload: InquiryPayload = {
      type: "reservation",
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      eventDate,
      startTime: startTime || undefined,
      endTime: endTime || undefined,
      venue: venue.trim(),
      travelZoneId: selectedZone.id,
      guestCount: guestCount || undefined,
      packageId: selectedPackage.id,
      durationHours: duration,
      addOnIds: addOnIds.length > 0 ? addOnIds : undefined,
      estimatedTotal,
      retainerAmount,
      studioConfig: studioConfig
        ? {
            ...studioConfig,
            greetingScript: studioConfig.greetingScript?.slice(0, 800),
          }
        : undefined,
      notes: noteParts.length > 0 ? noteParts.join(" ").slice(0, 2000) : undefined,
    };

    setSubmitting(true);
    try {
      const data = await submitInquiry(payload);
      const refId = data.referenceId;

      setConfirmation({
        referenceId: refId,
        eventDate,
        packageName: selectedPackage.name,
        durationHours: duration,
        additionalHours,
        zoneLabel: selectedZone.label,
        venue: venue.trim(),
        startTime,
        endTime,
        guestCount,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        estimatedTotal,
        retainerAmount,
        balanceAmount,
        addOnLabels: addOnLines.map((l) => (l.qty > 1 ? `${l.name} × ${l.qty}` : l.name)),
        studioSummary,
        createdAt: data.inquiry?.createdAt ?? new Date().toISOString(),
      });
      window.scrollTo({ top: 80, behavior: "smooth" });
    } catch (err) {
      setStepError(
        err instanceof Error
          ? err.message
          : "Unable to connect right now. Please try again or reach us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  /* ── Confirmation View ── */
  if (confirmation) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: ATELIER_EASE }}
        className="mx-auto max-w-[820px] rounded-sm border border-[#A68966]/65 bg-[#FCFCF7] shadow-atelier-lg overflow-hidden print:shadow-none print:border-[#2D2926]"
      >
        <div className="h-[4px] w-full bg-[#6B1A1A]" aria-hidden="true" />
        <div className="p-7 sm:p-10">
          <div className="text-center pb-7 border-b border-[#DAD6CA]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#6B1A1A] text-[#FCFCF7]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-4 font-mono-tabular text-[11px] uppercase tracking-[0.24em] text-[#7D6345]">
              Reservation Hold Request Received
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] mt-2">
              Thank You, {confirmation.fullName.split(" ")[0]}
            </h2>
            <p className="mt-3 font-serif-editorial italic text-xl text-[#5E5A56] max-w-[50ch] mx-auto">
              Our concierge will confirm your date, venue placement window, and agreement in writing within 24 hours.
            </p>

            <div className="mt-6 inline-flex flex-col items-center rounded-sm border border-[#A68966]/60 bg-[#F8F3EB] px-8 py-3.5">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#7D6345]">
                Booking Reference ID
              </span>
              <span className="font-mono-tabular text-2xl font-medium text-[#6B1A1A] tracking-wider mt-1">
                {confirmation.referenceId}
              </span>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6345] font-medium">
                  Experience Reserved
                </p>
                <p className="text-[#2D2926] font-medium mt-1">{confirmation.packageName}</p>
                <p className="text-xs text-[#5E5A56]">
                  {confirmation.durationHours} hrs
                  {confirmation.additionalHours > 0
                    ? ` + ${confirmation.additionalHours} additional hr${
                        confirmation.additionalHours > 1 ? "s" : ""
                      }`
                    : ""}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6345] font-medium">
                  Event Date &amp; Hours
                </p>
                <p className="text-[#2D2926] font-medium mt-1">
                  {formatReadableDate(confirmation.eventDate)}
                </p>
                <p className="font-mono-tabular text-xs text-[#5E5A56]">
                  {confirmation.startTime} – {confirmation.endTime} · {confirmation.guestCount}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6345] font-medium">
                  Venue &amp; Travel Zone
                </p>
                <p className="text-[#2D2926] font-medium mt-1">{confirmation.venue}</p>
                <p className="text-xs text-[#5E5A56]">{confirmation.zoneLabel}</p>
              </div>
            </div>

            <div className="rounded-sm border border-[#DAD6CA] bg-[#F8F3EB] p-5 space-y-3">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6345] font-medium">
                Estimated Investment Summary
              </p>
              <div className="flex justify-between text-sm border-b border-[#DAD6CA] pb-2.5">
                <span className="text-[#5E5A56]">Estimated Total</span>
                <span className="font-mono-tabular font-medium text-[#2D2926]">
                  {currency(confirmation.estimatedTotal)}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#5E5A56]">50% Retainer Due Upon Signing</span>
                <span className="font-mono-tabular font-medium text-[#6B1A1A]">
                  {currency(confirmation.retainerAmount)}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#5E5A56]">Remaining 50% (14 Days Prior)</span>
                <span className="font-mono-tabular text-[#2D2926]">
                  {currency(confirmation.balanceAmount)}
                </span>
              </div>
              <p className="pt-2 border-t border-[#DAD6CA] text-[11px] text-[#5E5A56]">
                $0 payment processing fee. No payment has been charged yet.
              </p>
            </div>
          </div>

          {(confirmation.addOnLabels.length > 0 || confirmation.studioSummary.length > 0) && (
            <div className="mt-6 pt-6 border-t border-[#DAD6CA] grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              {confirmation.addOnLabels.length > 0 && (
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6345] font-medium mb-2">
                    Selected Heirloom Add-Ons
                  </p>
                  <ul className="space-y-1 text-[#2D2926]">
                    {confirmation.addOnLabels.map((label) => (
                      <li key={label} className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#6B1A1A]" aria-hidden="true" />
                        <span>{label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {confirmation.studioSummary.length > 0 && (
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6345] font-medium mb-2">
                    Experience Studio Look
                  </p>
                  <ul className="space-y-1 text-[#2D2926]">
                    {confirmation.studioSummary.map((item) => (
                      <li key={item.label}>
                        <span className="text-[#5E5A56]">{item.label}:</span> {item.value}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-[#DAD6CA] flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
            <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 rounded-sm border border-[#A68966] bg-[#FCFCF7] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium text-[#2D2926] hover:bg-[#F8F3EB] transition-colors w-full sm:w-auto justify-center"
              >
                {summaryCopied ? (
                  <>
                    <Check className="h-4 w-4 text-[#6B1A1A]" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#A68966]" aria-hidden="true" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium text-[#2D2926] hover:bg-[#F8F3EB] transition-colors w-full sm:w-auto justify-center"
              >
                <Printer className="h-4 w-4 text-[#A68966]" aria-hidden="true" />
                <span>Print Summary</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link
                href="/portal"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#6B1A1A] px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-medium text-[#FCFCF7] hover:bg-[#4E1111] transition-colors"
              >
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Client Portal</span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-sm border border-[#DAD6CA] bg-[#F2F0E9] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium text-[#2D2926] hover:bg-[#E5DFD3] transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] text-[#5E5A56]">
            Questions or venue timeline updates? Reach our concierge at{" "}
            <a href={`mailto:${BRAND_CONTACT.email}`} className="text-[#6B1A1A] underline underline-offset-2">
              {BRAND_CONTACT.email}
            </a>{" "}
            or {BRAND_CONTACT.phoneDisplay}.
          </p>
        </div>
      </motion.div>
    );
  }

  /* ── Active 3-Step Wizard ── */
  return (
    <div>
      {/* Studio Look Carried Over Badge */}
      {studioSummary.length > 0 && (
        <div className="mb-8 rounded-sm border border-[#A68966]/55 bg-[#F8F3EB] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#6B1A1A] font-medium">
              <Sparkles className="h-3.5 w-3.5 text-[#A68966]" aria-hidden="true" />
              Styled Look Carried From Experience Studio
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {studioSummary
                .filter((s) => s.label !== "Greeting Draft")
                .map((s) => (
                  <span
                    key={s.label}
                    className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] px-2.5 py-1 text-xs text-[#2D2926]"
                  >
                    <span className="text-[#7D6345]">{s.label}:</span> {s.value}
                  </span>
                ))}
            </div>
          </div>
          <Link
            href="/experience-studio"
            className="text-xs uppercase tracking-[0.15em] text-[#6B1A1A] hover:underline underline-offset-4 shrink-0"
          >
            Edit Styling
          </Link>
        </div>
      )}

      {/* Progress Stepper */}
      <nav aria-label="Reservation progress" className="mb-8">
        <ol className="grid grid-cols-3 gap-2 sm:gap-4">
          {STEPS.map((s) => {
            const isCurrent = step === s.id;
            const isCompleted = step > s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (isCompleted) {
                      setStepError(null);
                      setStep(s.id);
                    }
                  }}
                  disabled={!isCompleted && !isCurrent}
                  className={`w-full text-left rounded-sm border p-3 sm:p-4 transition-all ${
                    isCurrent
                      ? "border-[#6B1A1A] bg-[#FCFCF7] shadow-atelier"
                      : isCompleted
                      ? "border-[#A68966] bg-[#F8F3EB] cursor-pointer hover:border-[#6B1A1A]"
                      : "border-[#DAD6CA] bg-[#F2F0E9]/60 opacity-75 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-tabular text-[11px] uppercase tracking-[0.18em] ${
                        isCurrent || isCompleted ? "text-[#6B1A1A] font-medium" : "text-[#5E5A56]"
                      }`}
                    >
                      Step {s.short}
                    </span>
                    {isCompleted && (
                      <Check className="h-4 w-4 text-[#6B1A1A]" aria-hidden="true" />
                    )}
                  </div>
                  <p
                    className={`mt-1 text-xs sm:text-sm font-medium leading-snug ${
                      isCurrent ? "text-[#2D2926]" : "text-[#5E5A56]"
                    }`}
                  >
                    {s.title}
                  </p>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Wizard Form Steps */}
        <div className="lg:col-span-7 xl:col-span-8">
          <form onSubmit={handleSubmit} noValidate>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="wizard-step-1"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.28, ease: ATELIER_EASE }}
                  className="space-y-7"
                >
                  {/* Calendar */}
                  <div>
                    <h2 className="font-display text-2xl text-[#2D2926]">
                      Select Your Celebration Date
                    </h2>
                    <p className="text-sm text-[#5E5A56] mt-1 mb-4">
                      Choose any available date below. Held and booked dates are disabled automatically from our schedule.
                    </p>
                    <AvailabilityCalendar
                      selectedDate={eventDate}
                      onSelectDate={(iso) => {
                        setEventDate(iso);
                        setStepError(null);
                      }}
                    />
                  </div>

                  {/* Package Picker */}
                  <div className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-5 sm:p-6 shadow-atelier">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#DAD6CA]">
                      <div>
                        <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
                          Experience Selection
                        </p>
                        <h3 className="font-display text-xl text-[#2D2926] mt-0.5">
                          Package &amp; Window
                        </h3>
                      </div>

                      <div className="inline-flex rounded-sm border border-[#DAD6CA] bg-[#F2F0E9] p-1 self-start sm:self-auto">
                        {([4, 8] as const).map((hrs) => (
                          <button
                            key={hrs}
                            type="button"
                            onClick={() => {
                              setDuration(hrs);
                              setEndTime(hrs === 8 ? "00:30" : "20:30");
                            }}
                            className={`px-4 py-1.5 text-xs font-mono-tabular uppercase tracking-[0.14em] rounded-[2px] transition-colors ${
                              duration === hrs
                                ? "bg-[#6B1A1A] text-[#FCFCF7]"
                                : "text-[#2D2926] hover:text-[#6B1A1A]"
                            }`}
                          >
                            {hrs} Hrs
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {RENTAL_CATALOG.map((pkg) => {
                        const active = pkg.id === packageId;
                        const waitlist = pkg.availability === "waitlist";
                        const price = duration === 4 ? pkg.price4Hr : pkg.price8Hr;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => {
                              setPackageId(pkg.id);
                              setStepError(null);
                            }}
                            className={`w-full text-left rounded-sm border p-3.5 transition-all flex items-center justify-between gap-3 ${
                              active
                                ? "border-[#6B1A1A] bg-[#F8F3EB]"
                                : "border-[#DAD6CA] bg-[#FCFCF7] hover:border-[#A68966]"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                  active
                                    ? "border-[#6B1A1A] bg-[#6B1A1A] text-[#FCFCF7]"
                                    : "border-[#A68966]"
                                }`}
                                aria-hidden="true"
                              >
                                {active && <Check className="h-2.5 w-2.5" />}
                              </span>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-medium text-[#2D2926]">
                                    {pkg.name}
                                  </span>
                                  {pkg.id === "forevermore-collection" && (
                                    <span className="rounded-sm bg-[#6B1A1A] px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#FCFCF7]">
                                      Save ${duration === 4 ? "150" : "175"}
                                    </span>
                                  )}
                                  {waitlist && (
                                    <span className="rounded-sm bg-[#F6ECEC] border border-[#6B1A1A]/35 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#6B1A1A]">
                                      Waitlist
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-[#5E5A56] mt-0.5">{pkg.subtitle}</p>
                              </div>
                            </div>
                            <span className="font-mono-tabular text-sm font-medium text-[#2D2926] shrink-0">
                              {currency(price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {isWaitlistPackage && (
                      <div className="mt-4 rounded-sm border border-[#6B1A1A]/40 bg-[#F6ECEC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="text-xs leading-relaxed text-[#4E1111]">
                          <p className="font-semibold uppercase tracking-[0.14em] flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            Returning Soon · Priority Waitlist
                          </p>
                          <p className="mt-1">
                            Join the Priority Waitlist for {selectedPackage.name}, or switch to The Forevermore Collection now to lock in your date with a seamless upgrade option later.
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setWaitlistOpen(true)}
                            className="rounded-sm bg-[#6B1A1A] px-4 py-2 text-[11px] uppercase tracking-[0.15em] font-medium text-[#FCFCF7] hover:bg-[#4E1111] transition-colors"
                          >
                            Join Waitlist
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setPackageId("forevermore-collection");
                              setPriorityMirrorUpgrade(true);
                              setStepError(null);
                            }}
                            className="rounded-sm border border-[#6B1A1A]/40 bg-[#FCFCF7] px-4 py-1.5 text-[10px] uppercase tracking-[0.13em] font-medium text-[#2D2926] hover:bg-[#F8F3EB] transition-colors"
                          >
                            Switch to Forevermore
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Travel Zone */}
                  <div className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-5 sm:p-6 shadow-atelier">
                    <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
                      Delivery Region
                    </p>
                    <h3 className="font-display text-xl text-[#2D2926] mt-0.5 mb-4">
                      East Texas Travel Zone
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {TRAVEL_ZONES.map((zone) => {
                        const active = zone.id === zoneId;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() => setZoneId(zone.id)}
                            className={`text-left rounded-sm border p-3.5 transition-all ${
                              active
                                ? "border-[#6B1A1A] bg-[#F8F3EB]"
                                : "border-[#DAD6CA] bg-[#FCFCF7] hover:border-[#A68966]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#7D6345]">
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
                            <p className="text-xs font-medium text-[#2D2926] mt-1">
                              {zone.label.split(" · ")[1] ?? zone.label}
                            </p>
                            <p className="text-[11px] text-[#5E5A56] mt-0.5">{zone.towns}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="wizard-step-2"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.28, ease: ATELIER_EASE }}
                  className="space-y-6"
                >
                  <div className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-5 sm:p-7 shadow-atelier space-y-5">
                    <div>
                      <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
                        Event Details
                      </p>
                      <h2 className="font-display text-2xl text-[#2D2926] mt-1">
                        Venue &amp; Schedule
                      </h2>
                    </div>

                    <div>
                      <label
                        htmlFor="reserve-venue"
                        className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                      >
                        Venue Name &amp; City *
                      </label>
                      <div className="relative">
                        <MapPin
                          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A68966]"
                          aria-hidden="true"
                        />
                        <input
                          id="reserve-venue"
                          type="text"
                          required
                          value={venue}
                          onChange={(e) => setVenue(e.target.value)}
                          placeholder="The Villa Tyler · Tyler, TX"
                          className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 pl-10 pr-3.5 py-2.5 text-sm text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="reserve-start"
                          className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                        >
                          Preferred Start
                        </label>
                        <input
                          id="reserve-start"
                          type="time"
                          value={startTime}
                          onChange={(e) => setStartTime(e.target.value)}
                          className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 px-3 py-2.5 text-sm font-mono-tabular text-[#2D2926] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="reserve-end"
                          className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                        >
                          Preferred End
                        </label>
                        <input
                          id="reserve-end"
                          type="time"
                          value={endTime}
                          onChange={(e) => setEndTime(e.target.value)}
                          className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 px-3 py-2.5 text-sm font-mono-tabular text-[#2D2926] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="reserve-guests"
                          className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                        >
                          Estimated Guests
                        </label>
                        <div className="relative">
                          <Users
                            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A68966] pointer-events-none"
                            aria-hidden="true"
                          />
                          <select
                            id="reserve-guests"
                            value={guestCount}
                            onChange={(e) => setGuestCount(e.target.value)}
                            className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 pl-9 pr-3 py-2.5 text-sm text-[#2D2926] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none"
                          >
                            <option value="Under 50 guests">Under 50 guests</option>
                            <option value="50–100 guests">50–100 guests</option>
                            <option value="100–150 guests">100–150 guests</option>
                            <option value="150–250 guests">150–250 guests</option>
                            <option value="250+ guests">250+ guests</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {selectedPackage.id === "forevermore-collection" && (
                      <label className="flex items-start gap-3 rounded-sm border border-[#A68966]/45 bg-[#F8F3EB] p-3.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={priorityMirrorUpgrade}
                          onChange={(e) => setPriorityMirrorUpgrade(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-[#6B1A1A]"
                        />
                        <span className="text-xs text-[#2D2926] leading-relaxed">
                          <strong className="font-medium">Add Priority Mirror Upgrade Note:</strong>{" "}
                          Notify me first if the Magic Mirror Photo Booth returns before my date so I may upgrade to The Ever After Experience smoothly.
                        </span>
                      </label>
                    )}
                  </div>

                  {/* Heirloom Add-Ons */}
                  <div className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-5 sm:p-7 shadow-atelier">
                    <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
                      Optional Keepsakes &amp; Styling
                    </p>
                    <h3 className="font-display text-xl text-[#2D2926] mt-1">
                      Heirloom Add-Ons
                    </h3>

                    <div className="mt-4 divide-y divide-[#DAD6CA] border-y border-[#DAD6CA]">
                      {toggleableAddOns.map((addon) => {
                        const checked = selectedAddOns.includes(addon.id);
                        return (
                          <label
                            key={addon.id}
                            className={`flex items-start justify-between gap-4 py-3.5 px-2 cursor-pointer transition-colors ${
                              checked ? "bg-[#F8F3EB]/80" : "hover:bg-[#F8F3EB]/40"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleAddOn(addon.id)}
                                className="mt-1 h-4 w-4 accent-[#6B1A1A]"
                              />
                              <div>
                                <span className="text-sm font-medium text-[#2D2926]">
                                  {addon.name}
                                </span>
                                <p className="text-xs text-[#5E5A56] mt-0.5 leading-relaxed">
                                  {addon.description}
                                </p>
                              </div>
                            </div>
                            <span className="font-mono-tabular text-sm font-medium text-[#6B1A1A] shrink-0">
                              +${addon.price}
                            </span>
                          </label>
                        );
                      })}

                      {extraHourAddOn && (
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5 px-2">
                          <div>
                            <span className="text-sm font-medium text-[#2D2926]">
                              {extraHourAddOn.name} (+${extraHourAddOn.price}/hr)
                            </span>
                            <p className="text-xs text-[#5E5A56] mt-0.5">
                              {extraHourAddOn.description}
                            </p>
                          </div>
                          <div className="inline-flex items-center gap-2 rounded-sm border border-[#DAD6CA] bg-[#F2F0E9] p-1 self-start sm:self-auto shrink-0">
                            <button
                              type="button"
                              onClick={() => setAdditionalHours((h) => Math.max(0, h - 1))}
                              disabled={additionalHours === 0}
                              aria-label="Remove one additional hour"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] bg-[#FCFCF7] text-[#2D2926] disabled:opacity-40"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-12 text-center font-mono-tabular text-xs font-medium text-[#2D2926]">
                              {additionalHours} hr
                            </span>
                            <button
                              type="button"
                              onClick={() => setAdditionalHours((h) => Math.min(6, h + 1))}
                              disabled={additionalHours === 6}
                              aria-label="Add one additional hour"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] bg-[#FCFCF7] text-[#2D2926] disabled:opacity-40"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="wizard-step-3"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.28, ease: ATELIER_EASE }}
                  className="rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-5 sm:p-7 shadow-atelier space-y-5"
                >
                  <div>
                    <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
                      Final Step
                    </p>
                    <h2 className="font-display text-2xl text-[#2D2926] mt-1">
                      Contact &amp; Request Date Hold
                    </h2>
                    <p className="text-xs text-[#5E5A56] mt-1">
                      No payment is collected on this screen. We confirm availability in writing within 24 hours before issuing your retainer agreement.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="reserve-fullName"
                      className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                    >
                      Full Name(s) *
                    </label>
                    <input
                      id="reserve-fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Claire & Hudson Morgan"
                      className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 px-3.5 py-2.5 text-sm text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="reserve-email"
                        className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="reserve-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="claire@example.com"
                        className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 px-3.5 py-2.5 text-sm text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="reserve-phone"
                        className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                      >
                        Mobile Phone *
                      </label>
                      <input
                        id="reserve-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(903) 555-0192"
                        className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 px-3.5 py-2.5 text-sm text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reserve-notes"
                      className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                    >
                      Greeting Script, Load-In Details, or Questions
                    </label>
                    <textarea
                      id="reserve-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share indoor/outdoor placement details, planner contact, or custom audio greeting ideas."
                      className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 px-3.5 py-2.5 text-sm text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none resize-none"
                    />
                  </div>

                  {/* Inline payment terms reminder */}
                  <div className="rounded-sm border border-[#A68966]/50 bg-[#F8F3EB] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="uppercase tracking-[0.14em] text-[#7D6345] block">
                        50% Retainer
                      </span>
                      <span className="font-mono-tabular text-base font-medium text-[#6B1A1A]">
                        {currency(retainerAmount)}
                      </span>
                    </div>
                    <div>
                      <span className="uppercase tracking-[0.14em] text-[#7D6345] block">
                        Balance (14 Days Prior)
                      </span>
                      <span className="font-mono-tabular text-base font-medium text-[#2D2926]">
                        {currency(balanceAmount)}
                      </span>
                    </div>
                    <div>
                      <span className="uppercase tracking-[0.14em] text-[#7D6345] block">
                        Processing Fee
                      </span>
                      <span className="font-mono-tabular text-base font-medium text-[#2D2926]">
                        $0
                      </span>
                    </div>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={policyAccepted}
                      onChange={(e) => setPolicyAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#6B1A1A]"
                    />
                    <span className="text-xs leading-relaxed text-[#5E5A56]">
                      I understand that a 50% nonrefundable retainer secures my date upon signing the agreement, the remaining 50% balance is due 14 calendar days prior to the event with $0 payment processing fee, and I have reviewed the{" "}
                      <Link href="/rental-policy" className="text-[#6B1A1A] underline underline-offset-2">
                        Rental Policy
                      </Link>{" "}
                      and{" "}
                      <Link href="/terms" className="text-[#6B1A1A] underline underline-offset-2">
                        Terms
                      </Link>
                      .
                    </span>
                  </label>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Inline error banner */}
            {stepError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-sm border border-[#6B1A1A]/45 bg-[#F6ECEC] px-4 py-3 text-xs text-[#4E1111]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#6B1A1A]" />
                <span>{stepError}</span>
              </div>
            )}

            {/* Step Navigation Buttons */}
            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-5 border-t border-[#DAD6CA]">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setStepError(null);
                    setStep((prev) => (prev === 3 ? 2 : 1));
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#A68966] bg-[#FCFCF7] px-5 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#2D2926] hover:bg-[#F8F3EB] transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous Step</span>
                </button>
              ) : (
                <Link
                  href="/pricing#calculator"
                  className="text-xs uppercase tracking-[0.15em] text-[#7D6345] hover:text-[#6B1A1A] text-center sm:text-left"
                >
                  Back to Pricing Calculator
                </Link>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#6B1A1A] px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium text-[#FCFCF7] hover:bg-[#4E1111] transition-colors"
                >
                  <span>Continue to Step 0{step + 1}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#6B1A1A] px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium text-[#FCFCF7] hover:bg-[#4E1111] disabled:opacity-60 transition-colors"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Submitting Request</span>
                    </>
                  ) : (
                    <>
                      <span>Request Date Hold</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right: Persistent Summary Rail */}
        <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
          <div className="rounded-sm border border-[#A68966]/55 bg-[#171311] text-[#FCFCF7] shadow-atelier-lg overflow-hidden">
            <div className="h-[3px] w-full bg-[#C4A882]" aria-hidden="true" />
            <div className="p-6">
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#D7C7B2]">
                Live Reservation Summary
              </p>
              <h3 className="font-display text-xl mt-1">{selectedPackage.name}</h3>
              <p className="text-xs text-[#D7C7B2]/80 mt-0.5">
                {duration} hrs{additionalHours > 0 ? ` + ${additionalHours} extra hr` : ""}
              </p>

              <div className="mt-4 pt-4 border-t border-[#FCFCF7]/15 space-y-2.5 text-xs">
                <div className="flex items-center gap-2 text-[#E5DFD3]">
                  <Calendar className="h-3.5 w-3.5 text-[#C4A882] shrink-0" aria-hidden="true" />
                  <span>{eventDate ? formatReadableDate(eventDate) : "Select a date in Step 01"}</span>
                </div>
                <div className="flex items-center gap-2 text-[#E5DFD3]">
                  <MapPin className="h-3.5 w-3.5 text-[#C4A882] shrink-0" aria-hidden="true" />
                  <span>{venue.trim() || selectedZone.label}</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#FCFCF7]/15 space-y-2.5 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#E5DFD3]">
                    {selectedPackage.name} ({duration} hrs)
                  </span>
                  <span className="font-mono-tabular text-[#FCFCF7]">
                    {currency(packageSubtotal)}
                  </span>
                </div>

                {forevermoreSavings > 0 && (
                  <div className="flex items-center justify-between gap-2 rounded-sm bg-[#221C19] border border-[#C4A882]/35 px-2.5 py-2 text-[#C4A882]">
                    <span className="inline-flex items-center gap-1.5">
                      <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                      Complimentary Audio Guestbook
                    </span>
                    <span className="font-mono-tabular">Save ${forevermoreSavings}</span>
                  </div>
                )}

                {addOnLines.map((line) => (
                  <div key={line.id} className="flex justify-between gap-2">
                    <span className="text-[#D7C7B2]">
                      {line.name}
                      {line.qty > 1 ? ` × ${line.qty}` : ""}
                    </span>
                    <span className="font-mono-tabular text-[#FCFCF7]">
                      +{currency(line.subtotal)}
                    </span>
                  </div>
                ))}

                <div className="flex justify-between gap-2">
                  <span className="text-[#D7C7B2]">
                    Travel ({selectedZone.label.split(" · ")[0]})
                  </span>
                  <span className="font-mono-tabular text-[#FCFCF7]">
                    {selectedZone.id === "zone-4"
                      ? "From $250"
                      : selectedZone.fee === 0
                      ? "$0"
                      : `+${currency(selectedZone.fee)}`}
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#C4A882]/40">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#D7C7B2]">
                    Estimated Total
                  </span>
                  <span className="font-mono-tabular text-2xl text-[#FCFCF7]">
                    {selectedZone.id === "zone-4"
                      ? `From ${currency(estimatedTotal)}`
                      : currency(estimatedTotal)}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5 text-[11px]">
                  <div className="rounded-sm bg-[#221C19] border border-[#FCFCF7]/10 p-2.5">
                    <span className="text-[#D7C7B2] block">50% Retainer</span>
                    <span className="font-mono-tabular text-sm text-[#FCFCF7] mt-0.5 block">
                      {currency(retainerAmount)}
                    </span>
                  </div>
                  <div className="rounded-sm bg-[#221C19] border border-[#FCFCF7]/10 p-2.5">
                    <span className="text-[#D7C7B2] block">14-Day Balance</span>
                    <span className="font-mono-tabular text-sm text-[#FCFCF7] mt-0.5 block">
                      {currency(balanceAmount)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-[11px] text-[#F8F3EB]">
                  <ShieldCheck className="h-4 w-4 text-[#C4A882] shrink-0" aria-hidden="true" />
                  <span>$0 processing fee · Reply within 24 hrs</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
        initialPackageId={isWaitlistPackage ? selectedPackage.id : "magic-mirror-booth"}
        initialDate={eventDate}
      />
    </div>
  );
}
