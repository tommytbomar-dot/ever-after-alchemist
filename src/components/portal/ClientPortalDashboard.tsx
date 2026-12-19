"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { fetchPortalState, savePortalPreferences } from "@/lib/clientApi";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Disc3,
  Download,
  FileAudio2,
  Headphones,
  KeyRound,
  Loader2,
  Lock,
  MapPin,
  Mic,
  Pause,
  Play,
  Receipt,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Truck,
  UserCheck,
  Volume2,
} from "lucide-react";
import {
  AUDIO_SAMPLES,
  FLOOR_STYLING_OPTIONS,
  GREETING_SCRIPT_PROMPTS,
  NEON_SIGN_OPTIONS,
  PHONE_FINISH_OPTIONS,
} from "@/data/audio-samples";
import { BRAND_CONTACT } from "@/data/catalog";
import type { AudioSample, PortalState, StylingOption } from "@/lib/types";
import { ATELIER_EASE, BrassDivider, EyebrowLabel } from "@/components/ui/MotionPrimitives";

const DEMO_REF = "EAA-2026-ROSE";

type PortalTab = "overview" | "styling" | "vault";

interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

interface ToastState {
  tone: "success" | "error";
  message: string;
}

function formatLongDate(isoDate: string): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return isoDate;
  }
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

function formatTimeStamp(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) {
    return "Recently updated";
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(parsed);
}

function formatSeconds(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const mins = Math.floor(clamped / 60);
  const rem = clamped % 60;
  return `${mins}:${String(rem).padStart(2, "0")}`;
}

function computeCountdown(eventDate: string): CountdownValues {
  const parts = eventDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  // Event day start in Tyler, TX (approx CDT UTC-5 -> 15:30 local = 20:30 UTC)
  const targetMs = Date.UTC(parts[0], parts[1] - 1, parts[2], 20, 30, 0);
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isPast: false };
}

function buildWaveformBars(seed: number, count = 34): number[] {
  const bars: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const waveA = Math.sin((i + 1) * 0.52 * seed);
    const waveB = Math.cos((i + 2) * 0.27 + seed * 1.4);
    const normalized = 0.28 + Math.abs(waveA * 0.45 + waveB * 0.27);
    bars.push(Math.min(1, Math.max(0.18, normalized)));
  }
  return bars;
}

function findOption(options: StylingOption[], id: string): StylingOption {
  return options.find((item) => item.id === id) ?? options[0];
}

export function ClientPortalDashboard() {
  const [referenceInput, setReferenceInput] = useState("");
  const [unlocking, setUnlocking] = useState(false);
  const [gateError, setGateError] = useState<string | null>(null);
  const [portal, setPortal] = useState<PortalState | null>(null);
  const [activeTab, setActiveTab] = useState<PortalTab>("overview");

  // Hydration-safe countdown
  const [countdown, setCountdown] = useState<CountdownValues | null>(null);

  // Editable styling preferences
  const [draftPrefs, setDraftPrefs] = useState<PortalState["preferences"] | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Audio Vault preview state
  const [playingSampleId, setPlayingSampleId] = useState<string | null>(null);
  const [playbackSec, setPlaybackSec] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const activeNodesRef = useRef<Array<{ stop: () => void }>>([]);
  const progressTimerRef = useRef<number | null>(null);
  const playbackStartRef = useRef<number>(0);

  const showToast = useCallback((next: ToastState) => {
    setToast(next);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const stopAudioPlayback = useCallback(() => {
    if (progressTimerRef.current !== null) {
      window.clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    for (const node of activeNodesRef.current) {
      try {
        node.stop();
      } catch {
        // Ignore already-stopped Web Audio nodes
      }
    }
    activeNodesRef.current = [];
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      void audioCtxRef.current.close().catch(() => {});
    }
    audioCtxRef.current = null;
    setPlayingSampleId(null);
    setPlaybackSec(0);
  }, []);

  useEffect(() => {
    return () => {
      stopAudioPlayback();
    };
  }, [stopAudioPlayback]);

  const playWarmChimeSample = useCallback(
    (sample: AudioSample) => {
      if (playingSampleId === sample.id) {
        stopAudioPlayback();
        return;
      }

      stopAudioPlayback();
      setPlayingSampleId(sample.id);
      setPlaybackSec(0);
      playbackStartRef.current = Date.now();

      // Synthesize a gentle warm rotary bell & harmonic chord preview using Web Audio API
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;

        if (AudioCtor) {
          const ctx = new AudioCtor();
          audioCtxRef.current = ctx;
          const now = ctx.currentTime;
          const master = ctx.createGain();
          master.gain.setValueAtTime(0.0001, now);
          master.gain.exponentialRampToValueAtTime(0.11, now + 0.08);
          master.gain.exponentialRampToValueAtTime(0.045, now + 1.8);
          master.gain.exponentialRampToValueAtTime(0.018, now + sample.durationSec - 1);
          master.gain.exponentialRampToValueAtTime(0.0001, now + sample.durationSec);
          master.connect(ctx.destination);

          // Soft vintage rotary welcome chime
          const chime = ctx.createOscillator();
          const chimeGain = ctx.createGain();
          chime.type = "sine";
          chime.frequency.setValueAtTime(sample.chordHz[0] * 2, now);
          chime.frequency.exponentialRampToValueAtTime(sample.chordHz[2] * 2, now + 0.14);
          chimeGain.gain.setValueAtTime(0.001, now);
          chimeGain.gain.exponentialRampToValueAtTime(0.35, now + 0.03);
          chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
          chime.connect(chimeGain);
          chimeGain.connect(master);
          chime.start(now);
          chime.stop(now + 1.2);
          activeNodesRef.current.push(chime);

          // Warm sustained harmonic bed mimicking intimate booth acoustics
          sample.chordHz.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const noteGain = ctx.createGain();
            osc.type = idx % 2 === 0 ? "sine" : "triangle";
            osc.frequency.setValueAtTime(freq, now + idx * 0.18);
            const peak = 0.22 / sample.chordHz.length;
            noteGain.gain.setValueAtTime(0.0001, now + idx * 0.18);
            noteGain.gain.exponentialRampToValueAtTime(peak, now + idx * 0.18 + 0.7);
            noteGain.gain.exponentialRampToValueAtTime(
              peak * 0.4,
              now + Math.max(2, sample.durationSec - 1.5)
            );
            noteGain.gain.exponentialRampToValueAtTime(0.0001, now + sample.durationSec);
            osc.connect(noteGain);
            noteGain.connect(master);
            osc.start(now + idx * 0.18);
            osc.stop(now + sample.durationSec);
            activeNodesRef.current.push(osc);
          });
        }
      } catch {
        // Progress bar & synchronized transcript still play gracefully if audio is blocked
      }

      progressTimerRef.current = window.setInterval(() => {
        const elapsed = (Date.now() - playbackStartRef.current) / 1000;
        if (elapsed >= sample.durationSec) {
          stopAudioPlayback();
          return;
        }
        setPlaybackSec(elapsed);
      }, 120);
    },
    [playingSampleId, stopAudioPlayback]
  );

  const loadPortal = useCallback(async (refToLoad: string) => {
    const cleaned = refToLoad.trim().toUpperCase();
    if (!cleaned) {
      setGateError("Please enter your booking reference number (for example, EAA-2026-ROSE).");
      return;
    }

    setUnlocking(true);
    setGateError(null);
    setSaveError(null);

    try {
      const payload = await fetchPortalState(cleaned);

      if (!payload) {
        setGateError(
          `No booking record matched reference "${cleaned}". Try demo reference EAA-2026-ROSE.`
        );
        return;
      }

      setPortal(payload);
      setDraftPrefs({ ...payload.preferences });
      setReferenceInput(payload.referenceId);
      setActiveTab("overview");
    } catch {
      setGateError("Unable to reach the Client Portal service right now. Please try again.");
    } finally {
      setUnlocking(false);
    }
  }, []);

  // Honor optional ?ref=... query param without requiring useSearchParams Suspense boundary
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const refParam = params.get("ref");
    if (refParam && refParam.trim()) {
      setReferenceInput(refParam.trim().toUpperCase());
      void loadPortal(refParam);
    }
  }, [loadPortal]);

  // Live event countdown once unlocked
  useEffect(() => {
    if (!portal) {
      setCountdown(null);
      return;
    }
    setCountdown(computeCountdown(portal.eventDate));
    const interval = window.setInterval(() => {
      setCountdown(computeCountdown(portal.eventDate));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [portal]);

  const isDirty = useMemo(() => {
    if (!portal || !draftPrefs) return false;
    return (
      draftPrefs.neonSignId !== portal.preferences.neonSignId ||
      draftPrefs.floorStylingId !== portal.preferences.floorStylingId ||
      draftPrefs.phoneFinishId !== portal.preferences.phoneFinishId ||
      draftPrefs.greetingScript !== portal.preferences.greetingScript ||
      draftPrefs.venueLoadInNote !== portal.preferences.venueLoadInNote
    );
  }, [portal, draftPrefs]);

  const optionalUpgradeTotal = useMemo(() => {
    if (!draftPrefs) return 0;
    const neon = findOption(NEON_SIGN_OPTIONS, draftPrefs.neonSignId);
    const floor = findOption(FLOOR_STYLING_OPTIONS, draftPrefs.floorStylingId);
    const phone = findOption(PHONE_FINISH_OPTIONS, draftPrefs.phoneFinishId);
    return neon.upcharge + floor.upcharge + phone.upcharge;
  }, [draftPrefs]);

  const handleSavePreferences = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!portal || !draftPrefs) return;

    const trimmedGreeting = draftPrefs.greetingScript.trim();
    if (!trimmedGreeting) {
      setSaveError("Please enter a custom greeting script before saving.");
      return;
    }

    setSaving(true);
    setSaveError(null);

    try {
      const payload = await savePortalPreferences(portal.referenceId, {
        neonSignId: draftPrefs.neonSignId,
        floorStylingId: draftPrefs.floorStylingId,
        phoneFinishId: draftPrefs.phoneFinishId,
        greetingScript: trimmedGreeting,
        venueLoadInNote: draftPrefs.venueLoadInNote.trim(),
      });

      if (!payload) {
        const message = "Could not save your preferences. Please try again.";
        setSaveError(message);
        showToast({ tone: "error", message });
        return;
      }

      setPortal(payload);
      setDraftPrefs({ ...payload.preferences });
      showToast({
        tone: "success",
        message: "Styling and greeting preferences saved to your atelier file.",
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Network error while saving preferences. Please try again.";
      setSaveError(message);
      showToast({ tone: "error", message });
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadArchive = () => {
    if (!portal) return;

    const activeNeon = findOption(NEON_SIGN_OPTIONS, portal.preferences.neonSignId);
    const activeFloor = findOption(FLOOR_STYLING_OPTIONS, portal.preferences.floorStylingId);
    const activePhone = findOption(PHONE_FINISH_OPTIONS, portal.preferences.phoneFinishId);

    const manifest = {
      archiveTitle: "The Ever After Alchemist — Digital Keepsake Archive Manifest",
      generatedAt: new Date().toISOString(),
      previewNotice:
        "Illustrative demo vault manifest featuring studio preview transcripts for reference Showcase booking.",
      booking: {
        referenceId: portal.referenceId,
        coupleNames: portal.coupleNames,
        eventType: portal.eventType,
        eventDate: portal.eventDate,
        venue: portal.venue,
        city: portal.city,
        packageName: portal.packageName,
        durationLabel: portal.durationLabel,
        status: portal.status,
      },
      stylingSelections: {
        neonSign: activeNeon.label,
        floorStyling: activeFloor.label,
        phoneFinish: activePhone.label,
        greetingScript: portal.preferences.greetingScript,
        venueLoadInNote: portal.preferences.venueLoadInNote,
      },
      recordings: AUDIO_SAMPLES.map((sample, index) => ({
        trackNumber: index + 1,
        id: sample.id,
        title: sample.title,
        caller: sample.caller,
        relation: sample.relation,
        eventTag: sample.eventTag,
        durationSeconds: sample.durationSec,
        durationLabel: sample.durationLabel,
        formatDeliveredPostEvent: ["WAV (24-bit Archival)", "MP3 (320 kbps Shareable)"],
        transcript: sample.cues,
      })),
    };

    const blob = new Blob([JSON.stringify(manifest, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `ever-after-keepsake-${portal.referenceId.toLowerCase()}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    showToast({
      tone: "success",
      message: `Downloaded keepsake manifest for ${portal.referenceId}.`,
    });
  };

  const handleLockPortal = () => {
    stopAudioPlayback();
    setPortal(null);
    setDraftPrefs(null);
    setSaveError(null);
    setGateError(null);
  };

  // Unlocked values
  const savedNeon = portal ? findOption(NEON_SIGN_OPTIONS, portal.preferences.neonSignId) : null;
  const savedFloor = portal ? findOption(FLOOR_STYLING_OPTIONS, portal.preferences.floorStylingId) : null;
  const savedPhone = portal ? findOption(PHONE_FINISH_OPTIONS, portal.preferences.phoneFinishId) : null;

  const previewNeon = draftPrefs ? findOption(NEON_SIGN_OPTIONS, draftPrefs.neonSignId) : null;
  const previewFloor = draftPrefs
    ? findOption(FLOOR_STYLING_OPTIONS, draftPrefs.floorStylingId)
    : null;
  const previewPhone = draftPrefs
    ? findOption(PHONE_FINISH_OPTIONS, draftPrefs.phoneFinishId)
    : null;

  return (
    <div className="relative">
      {/* Persistent Accessible Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="portal-toast"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: ATELIER_EASE }}
            role="status"
            aria-live="polite"
            className={`fixed bottom-6 right-5 left-5 sm:left-auto sm:max-w-sm z-50 rounded-xl border px-4 py-3.5 shadow-atelier-lg flex items-start gap-3 ${
              toast.tone === "success"
                ? "bg-[#171311] border-[#C4A882]/60 text-[#FCFCF7]"
                : "bg-[#6B1A1A] border-[#D7C7B2]/40 text-[#FCFCF7]"
            }`}
          >
            {toast.tone === "success" ? (
              <CheckCircle2 className="h-5 w-5 text-[#C4A882] shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="h-5 w-5 text-[#F8F3EB] shrink-0 mt-0.5" />
            )}
            <p className="text-sm leading-snug">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!portal ? (
          /* ── ACCESS GATE ─────────────────────────────────────────── */
          <motion.section
            key="portal-gate"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: ATELIER_EASE }}
            className="mx-auto max-w-[1160px] px-5 md:px-8 pb-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#DAD6CA] bg-[#FCFCF7] shadow-atelier-lg">
              {/* Editorial Portrait Side */}
              <div className="lg:col-span-5 relative bg-[#171311] text-[#FCFCF7] flex flex-col">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/images/couple-booth-moment.png"
                    alt="Bride and groom sharing a quiet moment inside the cream vintage telephone booth"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171311] via-[#171311]/35 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 space-y-3">
                    <EyebrowLabel light>Inside Your Portal</EyebrowLabel>
                    <p className="font-serif-editorial italic text-2xl md:text-[26px] leading-snug text-[#FCFCF7]">
                      Every timeline detail, styling selection, and recorded voice kept in one private sanctuary.
                    </p>
                  </div>
                </div>
                <div className="p-6 md:px-8 md:py-6 border-t border-[#C4A882]/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 text-xs text-[#E5DFD3]">
                  <div className="flex items-center gap-2.5">
                    <CalendarDays className="h-4 w-4 text-[#C4A882] shrink-0" />
                    <span>Live event countdown &amp; delivery windows</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Receipt className="h-4 w-4 text-[#C4A882] shrink-0" />
                    <span>Transparent retainer &amp; balance ledger</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mic className="h-4 w-4 text-[#C4A882] shrink-0" />
                    <span>Booth styling studio &amp; greeting script editor</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <FileAudio2 className="h-4 w-4 text-[#C4A882] shrink-0" />
                    <span>Digital Audio Keepsake Vault &amp; manifest export</span>
                  </div>
                </div>
              </div>

              {/* Reference Access Form Side */}
              <div className="lg:col-span-7 p-7 sm:p-10 md:p-12 flex flex-col justify-between bg-[#F8F3EB]/55">
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#A68966]/45 bg-[#FCFCF7] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#7D6345] font-medium">
                      <KeyRound className="h-3.5 w-3.5" />
                      Client Access Gate
                    </div>
                    <div className="relative h-11 w-11 rounded-full bg-[#FCFCF7] p-0.5 ring-1 ring-[#A68966]/45 overflow-hidden shrink-0">
                      <Image
                        src={BRAND_CONTACT.logoPrimary}
                        alt="The Ever After Alchemist monogram crest"
                        fill
                        sizes="44px"
                        className="object-contain p-0.5"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-display text-2xl sm:text-3xl text-[#2D2926] leading-tight">
                      Enter Your Booking Reference
                    </h2>
                    <p className="text-sm sm:text-[15px] text-[#5E5A56] leading-relaxed max-w-xl">
                      Use the private reference code from your reservation confirmation email to view your countdown, update booth styling and greeting scripts, or preview your keepsake vault.
                    </p>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void loadPortal(referenceInput);
                    }}
                    className="space-y-4 pt-1"
                  >
                    <div className="space-y-2">
                      <label
                        htmlFor="portal-reference-input"
                        className="block text-[11px] uppercase tracking-[0.18em] text-[#5E5A56] font-semibold"
                      >
                        Reservation Reference ID
                      </label>
                      <input
                        id="portal-reference-input"
                        type="text"
                        value={referenceInput}
                        onChange={(e) => {
                          setReferenceInput(e.target.value.toUpperCase());
                          if (gateError) setGateError(null);
                        }}
                        placeholder="EAA-2026-ROSE"
                        autoComplete="off"
                        spellCheck={false}
                        className="w-full rounded-xl border border-[#DAD6CA] bg-[#FCFCF7] px-4 py-3.5 text-base font-mono-tabular uppercase tracking-[0.14em] text-[#2D2926] placeholder:text-[#7E776E]/65 focus:border-[#6B1A1A] focus:outline-none transition-colors"
                      />
                    </div>

                    {gateError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#6B1A1A]/35 bg-[#F6ECEC] px-4 py-3 text-sm text-[#4E1111] flex items-start gap-2.5"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#6B1A1A]" />
                        <span>{gateError}</span>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={unlocking}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6B1A1A] hover:bg-[#4E1111] disabled:opacity-60 text-[#FCFCF7] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 shadow-[0_8px_22px_-10px_rgba(107,26,26,0.75)] cursor-pointer"
                      >
                        {unlocking ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <KeyRound className="h-4 w-4" />
                        )}
                        {unlocking ? "Opening Portal..." : "Open Client Portal"}
                      </button>
                    </div>
                  </form>

                  <BrassDivider />

                  {/* One-click Interactive Demo Showcase */}
                  <div className="rounded-xl border border-[#A68966]/45 bg-[#FCFCF7] p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#7D6345] font-semibold">
                        <Sparkles className="h-3.5 w-3.5 text-[#A68966]" />
                        Interactive Preview Portal
                      </span>
                      <span className="font-mono-tabular text-[11px] rounded-full bg-[#F2F0E9] border border-[#DAD6CA] px-2.5 py-0.5 text-[#2D2926]">
                        {DEMO_REF}
                      </span>
                    </div>
                    <p className="text-sm text-[#5E5A56] leading-relaxed">
                      Planning your celebration? Explore our live showcase booking for{" "}
                      <span className="text-[#2D2926] font-medium">Claire &amp; Hudson Morgan</span> at{" "}
                      <span className="text-[#2D2926] font-medium">The Villa Tyler</span> — complete with live styling persistence and the demo audio keepsake vault.
                    </p>
                    <button
                      type="button"
                      disabled={unlocking}
                      onClick={() => void loadPortal(DEMO_REF)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#6B1A1A] bg-[#F6ECEC] hover:bg-[#6B1A1A] text-[#6B1A1A] hover:text-[#FCFCF7] px-5 py-2.5 text-xs uppercase tracking-[0.15em] font-semibold transition-all duration-300 cursor-pointer"
                    >
                      Explore Demo Couple Portal ({DEMO_REF})
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5E5A56]">
                  <p>
                    Need your reference code? Write to{" "}
                    <a
                      href={`mailto:${BRAND_CONTACT.email}`}
                      className="text-[#6B1A1A] underline underline-offset-4 hover:text-[#4E1111]"
                    >
                      {BRAND_CONTACT.email}
                    </a>
                  </p>
                  <Link
                    href="/reserve"
                    className="inline-flex items-center gap-1.5 text-[#2D2926] hover:text-[#6B1A1A] font-medium uppercase tracking-[0.14em]"
                  >
                    Reserve Your Date
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.section>
        ) : (
          /* ── UNLOCKED CLIENT PORTAL ──────────────────────────────── */
          <motion.section
            key="portal-workspace"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: ATELIER_EASE }}
            className="mx-auto max-w-[1260px] px-5 md:px-8 pb-24 space-y-8"
          >
            {/* Booking Header Strip */}
            <div className="rounded-2xl overflow-hidden bg-[#171311] text-[#FCFCF7] border border-[#C4A882]/30 shadow-atelier-lg">
              <div className="p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="relative h-16 w-16 rounded-full bg-[#FCFCF7] p-1 ring-1 ring-[#C4A882]/70 overflow-hidden shrink-0">
                    <Image
                      src={BRAND_CONTACT.logoPrimary}
                      alt="The Ever After Alchemist crest"
                      fill
                      sizes="64px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6B1A1A] border border-[#C4A882]/40 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#FCFCF7] font-semibold">
                        <CheckCircle2 className="h-3 w-3 text-[#D7C7B2]" />
                        {portal.status}
                      </span>
                      <span className="font-mono-tabular text-xs rounded-full border border-[#C4A882]/40 bg-[#221C19] px-3 py-1 text-[#E5DFD3]">
                        {portal.referenceId}
                      </span>
                      {portal.referenceId === DEMO_REF && (
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#C4A882]">
                          Interactive Preview
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#FCFCF7] tracking-[0.06em]">
                      {portal.coupleNames}
                    </h2>
                    <p className="text-sm text-[#E5DFD3] flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#C4A882]" />
                        {portal.venue} · {portal.city}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-[#C4A882]" />
                        {formatLongDate(portal.eventDate)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-xl border border-[#C4A882]/25 bg-[#221C19] px-4 py-2.5 text-left">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#C4A882]">
                      Collection
                    </p>
                    <p className="text-sm text-[#FCFCF7] font-medium mt-0.5">
                      {portal.packageName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLockPortal}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C4A882]/45 hover:border-[#FCFCF7] hover:bg-[#FCFCF7]/10 px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#F8F3EB] transition-colors cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Switch Reference
                  </button>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="border-t border-[#C4A882]/20 bg-[#221C19]/90 px-3 sm:px-6 overflow-x-auto">
                <div
                  role="tablist"
                  aria-label="Client portal sections"
                  className="flex items-center gap-1 sm:gap-2 min-w-max"
                >
                  {(
                    [
                      { id: "overview", label: "Overview & Countdown", icon: CalendarDays },
                      { id: "styling", label: "Styling & Greeting Setup", icon: Sparkles },
                      { id: "vault", label: "Digital Audio Keepsake Vault", icon: Headphones },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-4 text-[11px] sm:text-xs uppercase tracking-[0.15em] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active ? "text-[#FCFCF7]" : "text-[#D7C7B2]/80 hover:text-[#FCFCF7]"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 ${active ? "text-[#C4A882]" : "text-[#A68966]"}`}
                        />
                        {tab.label}
                        {tab.id === "styling" && isDirty && (
                          <span
                            className="h-2 w-2 rounded-full bg-[#C4A882]"
                            aria-label="Unsaved changes"
                          />
                        )}
                        {active && (
                          <motion.span
                            layoutId="portal-tab-indicator"
                            className="absolute left-3 right-3 bottom-0 h-[2px] bg-[#C4A882]"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Tab Panels */}
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="tab-overview"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: ATELIER_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-7"
                >
                  {/* Left Column */}
                  <div className="lg:col-span-7 space-y-7">
                    {/* Live Countdown Card */}
                    <div className="rounded-2xl border border-[#DAD6CA] bg-[#F8F3EB] p-6 md:p-8 shadow-atelier">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                        <div className="space-y-1">
                          <EyebrowLabel>Celebration Countdown</EyebrowLabel>
                          <h3 className="font-display text-xl sm:text-2xl text-[#2D2926]">
                            Until Your Voices Fill The Courtyard
                          </h3>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCFCF7] border border-[#DAD6CA] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#5E5A56]">
                          <Clock className="h-3.5 w-3.5 text-[#A68966]" />
                          {portal.eventType}
                        </span>
                      </div>

                      {countdown?.isPast ? (
                        <div className="rounded-xl bg-[#FCFCF7] border border-[#DAD6CA] p-6 text-center space-y-2">
                          <p className="font-serif-editorial italic text-2xl text-[#6B1A1A]">
                            Your celebration has arrived — every voice is treasured forever.
                          </p>
                          <p className="text-sm text-[#5E5A56]">
                            Visit the Digital Audio Keepsake Vault tab to preview and export your archive manifest.
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                          {[
                            { label: "Days", value: countdown ? countdown.days : "--" },
                            { label: "Hours", value: countdown ? countdown.hours : "--" },
                            { label: "Minutes", value: countdown ? countdown.minutes : "--" },
                            { label: "Seconds", value: countdown ? countdown.seconds : "--" },
                          ].map((unit) => (
                            <div
                              key={unit.label}
                              className="rounded-xl bg-[#FCFCF7] border border-[#DAD6CA] px-4 py-5 text-center"
                            >
                              <p className="font-mono-tabular text-3xl sm:text-4xl text-[#2D2926] font-normal tracking-tight">
                                {typeof unit.value === "number"
                                  ? String(unit.value).padStart(2, "0")
                                  : unit.value}
                              </p>
                              <p className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-[#7D6345] font-semibold">
                                {unit.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Event Day Timeline */}
                    <div className="rounded-2xl border border-[#DAD6CA] bg-[#FCFCF7] p-6 md:p-8 shadow-atelier space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="space-y-1">
                          <EyebrowLabel>White-Glove Schedule</EyebrowLabel>
                          <h3 className="font-display text-xl sm:text-2xl text-[#2D2926]">
                            Event-Day Atelier Timeline
                          </h3>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#5E5A56]">
                          <UserCheck className="h-4 w-4 text-[#A68966]" />
                          {portal.assignedConcierge}
                        </span>
                      </div>

                      <div className="relative pl-6 border-l border-[#DAD6CA] space-y-6">
                        {[
                          {
                            title: "Delivery, Leveling & Styling",
                            time: portal.deliveryWindow,
                            detail:
                              "Our crew positions the cream booth, runs a private handset sound check, mounts your LED sign, and confirms outlet safety.",
                            icon: Truck,
                          },
                          {
                            title: "Active Celebration Window",
                            time: portal.durationLabel,
                            detail:
                              "Unlimited guest voice recordings captured locally with zero venue Wi-Fi required, alongside printed instruction signage.",
                            icon: Mic,
                          },
                          {
                            title: "Concierge Pickup & Archival Backup",
                            time: portal.pickupWindow,
                            detail:
                              "Quiet late-evening teardown and immediate dual-copy backup before your recordings move to studio warmth mastering.",
                            icon: ShieldCheck,
                          },
                        ].map((step) => {
                          const StepIcon = step.icon;
                          return (
                            <div key={step.title} className="relative">
                              <span
                                className="absolute -left-[33px] top-1 h-4 w-4 rounded-full bg-[#F8F3EB] border-2 border-[#6B1A1A]"
                                aria-hidden="true"
                              />
                              <div className="rounded-xl bg-[#F8F3EB]/65 border border-[#E5DFD3] p-4 space-y-1.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <h4 className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D2926]">
                                    <StepIcon className="h-4 w-4 text-[#A68966]" />
                                    {step.title}
                                  </h4>
                                  <span className="font-mono-tabular text-xs text-[#6B1A1A] font-medium">
                                    {step.time}
                                  </span>
                                </div>
                                <p className="text-sm text-[#5E5A56] leading-relaxed">
                                  {step.detail}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Saved Preferences Snapshot */}
                    {savedNeon && savedFloor && savedPhone && (
                      <div className="rounded-2xl border border-[#DAD6CA] bg-[#FCFCF7] p-6 md:p-8 shadow-atelier space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="space-y-1">
                            <EyebrowLabel>Current File Selections</EyebrowLabel>
                            <h3 className="font-display text-xl text-[#2D2926]">
                              Saved Styling &amp; Greeting
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveTab("styling")}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#A68966] bg-[#F8F3EB] hover:bg-[#6B1A1A] hover:border-[#6B1A1A] text-[#2D2926] hover:text-[#FCFCF7] px-4 py-2 text-[11px] uppercase tracking-[0.15em] font-semibold transition-colors cursor-pointer"
                          >
                            Edit Styling
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="rounded-xl bg-[#F2F0E9]/70 border border-[#E5DFD3] p-3.5">
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6345] font-semibold">
                              Interior LED Sign
                            </p>
                            <p className="mt-1 text-sm font-medium text-[#2D2926]">
                              {savedNeon.label}
                            </p>
                          </div>
                          <div className="rounded-xl bg-[#F2F0E9]/70 border border-[#E5DFD3] p-3.5">
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6345] font-semibold">
                              Floor Styling
                            </p>
                            <p className="mt-1 text-sm font-medium text-[#2D2926]">
                              {savedFloor.label}
                            </p>
                          </div>
                          <div className="rounded-xl bg-[#F2F0E9]/70 border border-[#E5DFD3] p-3.5">
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6345] font-semibold">
                              Rotary Handset
                            </p>
                            <p className="mt-1 text-sm font-medium text-[#2D2926]">
                              {savedPhone.label}
                            </p>
                          </div>
                        </div>

                        <blockquote className="rounded-xl border-l-2 border-[#A68966] bg-[#F8F3EB]/70 px-4 py-3 font-serif-editorial italic text-lg text-[#2D2926] leading-relaxed">
                          “{portal.preferences.greetingScript}”
                        </blockquote>
                        <p className="text-xs text-[#5E5A56]">
                          Last updated: <span className="font-mono-tabular">{formatTimeStamp(portal.updatedAt)}</span>
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Payment Ledger & Venue Card */}
                  <div className="lg:col-span-5 space-y-7">
                    {/* Payment Ledger */}
                    <div className="rounded-2xl border border-[#DAD6CA] bg-[#FCFCF7] p-6 md:p-8 shadow-atelier space-y-6">
                      <div className="space-y-1">
                        <EyebrowLabel>Transparent Investment</EyebrowLabel>
                        <h3 className="font-display text-xl sm:text-2xl text-[#2D2926]">
                          Payment Ledger
                        </h3>
                      </div>

                      <div className="divide-y divide-[#E5DFD3] text-sm">
                        <div className="py-3.5 flex items-center justify-between gap-4">
                          <div>
                            <p className="font-medium text-[#2D2926]">{portal.packageName}</p>
                            <p className="text-xs text-[#5E5A56]">
                              Includes complimentary Audio Guestbook
                            </p>
                          </div>
                          <span className="font-mono-tabular text-[#2D2926] font-medium">
                            {formatCurrency(portal.totalPrice)}
                          </span>
                        </div>

                        <div className="py-3.5 flex items-center justify-between gap-4">
                          <div>
                            <p className="font-medium text-[#2D2926]">50% Retainer Paid</p>
                            <span className="inline-flex items-center gap-1 mt-1 rounded-full bg-[#EFECE3] border border-[#DAD6CA] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#2D2926] font-semibold">
                              <Check className="h-3 w-3 text-[#5E6B4F]" />
                              Settled · Date Secured
                            </span>
                          </div>
                          <span className="font-mono-tabular text-[#2D2926] font-medium">
                            -{formatCurrency(portal.retainerPaid)}
                          </span>
                        </div>

                        <div className="py-3.5 flex items-center justify-between gap-4">
                          <div>
                            <p className="font-medium text-[#2D2926]">Payment Processing Fee</p>
                            <p className="text-xs text-[#5E5A56]">Always waived by our atelier</p>
                          </div>
                          <span className="font-mono-tabular text-[#2D2926]">$0.00</span>
                        </div>

                        <div className="pt-4 flex items-end justify-between gap-4">
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D6345] font-semibold">
                              Remaining Balance Due
                            </p>
                            <p className="text-xs text-[#5E5A56] mt-1">
                              Due {formatLongDate(portal.balanceDueDate)} (14 days prior)
                            </p>
                          </div>
                          <span className="font-mono-tabular text-2xl sm:text-3xl text-[#6B1A1A] font-medium">
                            {formatCurrency(portal.balanceDue)}
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl bg-[#F8F3EB] border border-[#E5DFD3] p-4 text-xs text-[#5E5A56] leading-relaxed space-y-1.5">
                        <p className="font-semibold uppercase tracking-[0.14em] text-[#2D2926]">
                          Peace-of-Mind Terms
                        </p>
                        <p>
                          One complimentary date reschedule is included when requested at least 14 calendar days before your celebration, subject to availability.
                        </p>
                      </div>
                    </div>

                    {/* Venue Image & Load-in Card */}
                    <div className="rounded-2xl overflow-hidden border border-[#DAD6CA] bg-[#FCFCF7] shadow-atelier">
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <Image
                          src="/images/east-texas-estate.png"
                          alt="Twilight East Texas estate courtyard illuminated with string lights and the cream telephone booth"
                          fill
                          sizes="(max-width: 1024px) 100vw, 480px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#171311]/75 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 text-[#FCFCF7]">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#D7C7B2]">
                            Venue Coordination
                          </p>
                          <p className="font-display text-lg tracking-[0.06em]">{portal.venue}</p>
                        </div>
                      </div>
                      <div className="p-6 space-y-3">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D6345] font-semibold">
                          Saved Load-In Instructions
                        </p>
                        <p className="text-sm text-[#5E5A56] leading-relaxed">
                          {portal.preferences.venueLoadInNote ||
                            "No special load-in notes recorded yet. Add gate codes, stairs, or outlet details inside the Styling & Greeting Setup tab."}
                        </p>
                        <Link
                          href="/rental-policy"
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#6B1A1A] hover:text-[#4E1111] pt-1"
                        >
                          Review Rental &amp; Weather Policy
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "styling" && draftPrefs && previewNeon && previewFloor && previewPhone && (
                <motion.div
                  key="tab-styling"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: ATELIER_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  {/* Live Booth Preview */}
                  <div className="lg:col-span-5">
                    <div className="lg:sticky lg:top-28 rounded-2xl overflow-hidden border border-[#DAD6CA] bg-[#171311] text-[#FCFCF7] shadow-atelier-lg">
                      <div className="relative aspect-[4/5] w-full overflow-hidden">
                        <Image
                          src="/images/booth-neon-styling.png"
                          alt="Interior detail of the cream British telephone booth with antique brass handset and warm LED lighting"
                          fill
                          sizes="(max-width: 1024px) 100vw, 460px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#171311] via-[#171311]/25 to-[#171311]/55" />

                        {/* Glowing LED Sign Mockup */}
                        <div className="absolute top-6 left-6 right-6 flex justify-center">
                          <div className="rounded-xl border border-[#FFF3D6]/30 bg-[#171311]/55 backdrop-blur-sm px-5 py-2.5 text-center">
                            <p
                              className="font-serif-editorial italic text-2xl sm:text-3xl tracking-wide"
                              style={{
                                color: previewNeon.accent ?? "#FFF3D6",
                                textShadow:
                                  "0 0 18px rgba(255, 240, 200, 0.72), 0 0 36px rgba(196, 168, 130, 0.45)",
                              }}
                            >
                              {previewNeon.neonText ?? previewNeon.label}
                            </p>
                          </div>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4">
                          <div className="flex flex-wrap gap-2">
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#171311]/75 border border-[#C4A882]/35 px-3 py-1.5 text-xs text-[#F8F3EB] backdrop-blur-sm">
                              <span
                                className="h-3 w-3 rounded-full border border-[#FCFCF7]/40"
                                style={{ backgroundColor: previewFloor.swatch ?? "#6B1A1A" }}
                                aria-hidden="true"
                              />
                              {previewFloor.label}
                            </span>
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#171311]/75 border border-[#C4A882]/35 px-3 py-1.5 text-xs text-[#F8F3EB] backdrop-blur-sm">
                              <span
                                className="h-3 w-3 rounded-full border border-[#FCFCF7]/40"
                                style={{ backgroundColor: previewPhone.swatch ?? "#EDE6D8" }}
                                aria-hidden="true"
                              />
                              {previewPhone.label}
                            </span>
                          </div>
                          <div className="rounded-xl bg-[#171311]/75 border border-[#C4A882]/25 p-4 backdrop-blur-sm">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#C4A882] mb-1.5">
                              Greeting Script Preview
                            </p>
                            <p className="font-serif-editorial italic text-base leading-relaxed text-[#FCFCF7]">
                              “{draftPrefs.greetingScript || "Draft your welcome message to hear how guests are greeted."}”
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Form */}
                  <form
                    onSubmit={handleSavePreferences}
                    className="lg:col-span-7 space-y-7 rounded-2xl border border-[#DAD6CA] bg-[#FCFCF7] p-6 sm:p-8 shadow-atelier"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E5DFD3]">
                      <div className="space-y-1">
                        <EyebrowLabel>Live Atelier Persistence</EyebrowLabel>
                        <h3 className="font-display text-2xl text-[#2D2926]">
                          Styling &amp; Greeting Setup
                        </h3>
                        <p className="text-sm text-[#5E5A56]">
                          Selections save directly to your reservation file and stay synced across visits.
                        </p>
                      </div>
                      {isDirty && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6ECEC] border border-[#6B1A1A]/30 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#6B1A1A] font-semibold">
                          Unsaved Changes
                        </span>
                      )}
                    </div>

                    {/* Neon Sign Selection */}
                    <fieldset className="space-y-3">
                      <legend className="text-[11px] uppercase tracking-[0.2em] text-[#7D6345] font-semibold">
                        01 · Interior LED Sign
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {NEON_SIGN_OPTIONS.map((option) => {
                          const selected = draftPrefs.neonSignId === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() =>
                                setDraftPrefs((prev) =>
                                  prev ? { ...prev, neonSignId: option.id } : prev
                                )
                              }
                              aria-pressed={selected}
                              className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                                selected
                                  ? "border-[#6B1A1A] bg-[#F6ECEC]/60 ring-1 ring-[#6B1A1A]/30"
                                  : "border-[#DAD6CA] bg-[#F8F3EB]/45 hover:border-[#A68966]"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-sm font-semibold text-[#2D2926]">
                                  {option.label}
                                </span>
                                <span
                                  className={`font-mono-tabular text-[11px] shrink-0 px-2 py-0.5 rounded-full ${
                                    option.included
                                      ? "bg-[#EFECE3] text-[#2D2926]"
                                      : "bg-[#6B1A1A] text-[#FCFCF7]"
                                  }`}
                                >
                                  {option.included ? "Included" : `+$${option.upcharge}`}
                                </span>
                              </div>
                              <p className="mt-1.5 text-xs text-[#5E5A56] leading-relaxed">
                                {option.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* Floor Styling Selection */}
                    <fieldset className="space-y-3">
                      <legend className="text-[11px] uppercase tracking-[0.2em] text-[#7D6345] font-semibold">
                        02 · Floor &amp; Threshold Styling
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {FLOOR_STYLING_OPTIONS.map((option) => {
                          const selected = draftPrefs.floorStylingId === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() =>
                                setDraftPrefs((prev) =>
                                  prev ? { ...prev, floorStylingId: option.id } : prev
                                )
                              }
                              aria-pressed={selected}
                              className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                                selected
                                  ? "border-[#6B1A1A] bg-[#F6ECEC]/60 ring-1 ring-[#6B1A1A]/30"
                                  : "border-[#DAD6CA] bg-[#F8F3EB]/45 hover:border-[#A68966]"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#2D2926]">
                                  <span
                                    className="h-4 w-4 rounded-full border border-[#2D2926]/20 shrink-0"
                                    style={{ backgroundColor: option.swatch ?? "#E5DFD3" }}
                                    aria-hidden="true"
                                  />
                                  {option.label}
                                </span>
                                <span
                                  className={`font-mono-tabular text-[11px] shrink-0 px-2 py-0.5 rounded-full ${
                                    option.included
                                      ? "bg-[#EFECE3] text-[#2D2926]"
                                      : "bg-[#6B1A1A] text-[#FCFCF7]"
                                  }`}
                                >
                                  {option.included ? "Included" : `+$${option.upcharge}`}
                                </span>
                              </div>
                              <p className="mt-1.5 text-xs text-[#5E5A56] leading-relaxed">
                                {option.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* Rotary Phone Finish */}
                    <fieldset className="space-y-3">
                      <legend className="text-[11px] uppercase tracking-[0.2em] text-[#7D6345] font-semibold">
                        03 · Rotary Phone Finish
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {PHONE_FINISH_OPTIONS.map((option) => {
                          const selected = draftPrefs.phoneFinishId === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() =>
                                setDraftPrefs((prev) =>
                                  prev ? { ...prev, phoneFinishId: option.id } : prev
                                )
                              }
                              aria-pressed={selected}
                              className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                                selected
                                  ? "border-[#6B1A1A] bg-[#F6ECEC]/60 ring-1 ring-[#6B1A1A]/30"
                                  : "border-[#DAD6CA] bg-[#F8F3EB]/45 hover:border-[#A68966]"
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span
                                  className="h-4 w-4 rounded-full border border-[#2D2926]/20 shrink-0"
                                  style={{ backgroundColor: option.swatch ?? "#EDE6D8" }}
                                  aria-hidden="true"
                                />
                                <span className="text-sm font-semibold text-[#2D2926] leading-tight">
                                  {option.label}
                                </span>
                              </div>
                              <p className="mt-2 text-xs text-[#5E5A56] leading-relaxed">
                                {option.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* Custom Greeting Script */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="greeting-script-textarea"
                          className="text-[11px] uppercase tracking-[0.2em] text-[#7D6345] font-semibold"
                        >
                          04 · Custom Voice Greeting Script
                        </label>
                        <span className="font-mono-tabular text-[11px] text-[#5E5A56]">
                          {draftPrefs.greetingScript.length} / 800
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {GREETING_SCRIPT_PROMPTS.map((prompt) => (
                          <button
                            key={prompt.label}
                            type="button"
                            onClick={() =>
                              setDraftPrefs((prev) =>
                                prev ? { ...prev, greetingScript: prompt.text } : prev
                              )
                            }
                            className="rounded-full border border-[#DAD6CA] bg-[#F8F3EB] hover:border-[#A68966] px-3 py-1 text-[11px] font-medium text-[#2D2926] transition-colors cursor-pointer"
                          >
                            Use “{prompt.label}”
                          </button>
                        ))}
                      </div>

                      <textarea
                        id="greeting-script-textarea"
                        rows={4}
                        maxLength={800}
                        value={draftPrefs.greetingScript}
                        onChange={(e) => {
                          setDraftPrefs((prev) =>
                            prev ? { ...prev, greetingScript: e.target.value } : prev
                          );
                          if (saveError) setSaveError(null);
                        }}
                        placeholder="Write the warm greeting guests will hear when they lift the rotary handset..."
                        className="w-full rounded-xl border border-[#DAD6CA] bg-[#FCFCF7] p-4 text-sm text-[#2D2926] leading-relaxed focus:border-[#6B1A1A] focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Venue Load-in Note */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="venue-loadin-textarea"
                          className="text-[11px] uppercase tracking-[0.2em] text-[#7D6345] font-semibold"
                        >
                          05 · Venue Load-In &amp; Placement Notes
                        </label>
                        <span className="font-mono-tabular text-[11px] text-[#5E5A56]">
                          {draftPrefs.venueLoadInNote.length} / 800
                        </span>
                      </div>
                      <textarea
                        id="venue-loadin-textarea"
                        rows={3}
                        maxLength={800}
                        value={draftPrefs.venueLoadInNote}
                        onChange={(e) =>
                          setDraftPrefs((prev) =>
                            prev ? { ...prev, venueLoadInNote: e.target.value } : prev
                          )
                        }
                        placeholder="Share courtyard gate codes, stairs, covered backup location, or coordinator contact details..."
                        className="w-full rounded-xl border border-[#DAD6CA] bg-[#FCFCF7] p-4 text-sm text-[#2D2926] leading-relaxed focus:border-[#6B1A1A] focus:outline-none transition-colors"
                      />
                    </div>

                    {optionalUpgradeTotal > 0 && (
                      <div className="rounded-xl border border-[#A68966]/55 bg-[#F8F3EB] px-4 py-3 text-xs text-[#2D2926] flex items-start gap-2.5">
                        <Sparkles className="h-4 w-4 text-[#A68966] shrink-0 mt-0.5" />
                        <p className="leading-relaxed">
                          Optional styling upgrades selected:{" "}
                          <strong className="font-mono-tabular">
                            +{formatCurrency(optionalUpgradeTotal)}
                          </strong>
                          . Our concierge confirms optional additions in writing before your 14-day final balance invoice.
                        </p>
                      </div>
                    )}

                    {saveError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#6B1A1A]/35 bg-[#F6ECEC] px-4 py-3 text-sm text-[#4E1111] flex items-start gap-2.5"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#6B1A1A]" />
                        <span>{saveError}</span>
                      </div>
                    )}

                    <div className="pt-4 border-t border-[#E5DFD3] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <p className="text-xs text-[#5E5A56]">
                        Last saved:{" "}
                        <span className="font-mono-tabular text-[#2D2926]">
                          {formatTimeStamp(portal.updatedAt)}
                        </span>
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          disabled={!isDirty || saving}
                          onClick={() => {
                            setDraftPrefs({ ...portal.preferences });
                            setSaveError(null);
                          }}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DAD6CA] hover:border-[#A68966] disabled:opacity-45 px-5 py-3 text-xs uppercase tracking-[0.15em] font-medium text-[#2D2926] transition-colors cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Reset
                        </button>
                        <button
                          type="submit"
                          disabled={saving}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6B1A1A] hover:bg-[#4E1111] disabled:opacity-65 text-[#FCFCF7] px-7 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-all shadow-[0_8px_22px_-10px_rgba(107,26,26,0.7)] cursor-pointer"
                        >
                          {saving ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Save className="h-4 w-4" />
                          )}
                          {saving ? "Saving Changes..." : "Save Preferences"}
                        </button>
                      </div>
                    </div>
                  </form>
                </motion.div>
              )}

              {activeTab === "vault" && (
                <motion.div
                  key="tab-vault"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: ATELIER_EASE }}
                  className="space-y-8"
                >
                  {/* Vault Header Showcase */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#DAD6CA] bg-[#F8F3EB] shadow-atelier">
                    <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto w-full overflow-hidden">
                      <Image
                        src="/images/keepsake-vinyl-box.png"
                        alt="Overhead view of cream marbled vinyl keepsake record beside an engraved walnut audio box"
                        fill
                        sizes="(max-width: 1024px) 100vw, 520px"
                        className="object-cover"
                      />
                    </div>
                    <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6B1A1A] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#FCFCF7] font-semibold">
                            <Disc3 className="h-3 w-3 text-[#D7C7B2]" />
                            Demo Vault Preview
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.16em] text-[#7D6345] font-medium">
                            Illustrative Studio Recordings
                          </span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl text-[#2D2926]">
                          Digital Audio Keepsake Vault
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#5E5A56] leading-relaxed max-w-2xl">
                          After your celebration, every guest recording is warmth-mastered and delivered here in archival WAV and shareable MP3 formats. Preview the interactive chime soundboard and transcripts below to experience how your private vault arrives.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#DAD6CA]">
                        <div className="text-xs text-[#5E5A56] space-y-0.5">
                          <p className="font-semibold text-[#2D2926]">
                            {AUDIO_SAMPLES.length} Preview Tracks · 1:48 Total Runtime
                          </p>
                          <p>Click any track to play a synthesized rotary chime &amp; transcript sync.</p>
                        </div>
                        <button
                          type="button"
                          onClick={handleDownloadArchive}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-6 py-3 text-xs uppercase tracking-[0.15em] font-semibold transition-all shadow-[0_8px_20px_-10px_rgba(107,26,26,0.75)] cursor-pointer shrink-0"
                        >
                          <Download className="h-4 w-4" />
                          Download Keepsake Archive (.json)
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Audio Track Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {AUDIO_SAMPLES.map((sample, index) => {
                      const isPlaying = playingSampleId === sample.id;
                      const currentSec = isPlaying ? playbackSec : 0;
                      const progressPct = Math.min(100, (currentSec / sample.durationSec) * 100);
                      const bars = buildWaveformBars(sample.waveformSeed);

                      let activeCueIndex = -1;
                      if (isPlaying) {
                        for (let i = 0; i < sample.cues.length; i += 1) {
                          if (currentSec >= sample.cues[i].timeSec) {
                            activeCueIndex = i;
                          }
                        }
                      }

                      return (
                        <article
                          key={sample.id}
                          className={`rounded-2xl border p-6 transition-all duration-300 flex flex-col gap-5 ${
                            isPlaying
                              ? "border-[#6B1A1A] bg-[#FCFCF7] shadow-atelier-lg"
                              : "border-[#DAD6CA] bg-[#FCFCF7] shadow-atelier"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono-tabular text-[11px] text-[#7D6345]">
                                  Track 0{index + 1}
                                </span>
                                <span className="text-[#DAD6CA]" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-[11px] uppercase tracking-[0.14em] text-[#5E5A56]">
                                  {sample.eventTag}
                                </span>
                              </div>
                              <h4 className="font-display text-xl text-[#2D2926]">
                                {sample.title}
                              </h4>
                              <p className="text-xs text-[#5E5A56]">
                                <span className="font-medium text-[#2D2926]">{sample.caller}</span> —{" "}
                                {sample.relation}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => playWarmChimeSample(sample)}
                              aria-label={
                                isPlaying
                                  ? `Pause ${sample.title}`
                                  : `Play chime preview for ${sample.title}`
                              }
                              className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                                isPlaying
                                  ? "bg-[#6B1A1A] text-[#FCFCF7] shadow-[0_8px_18px_-8px_rgba(107,26,26,0.7)]"
                                  : "bg-[#F8F3EB] border border-[#A68966] text-[#2D2926] hover:bg-[#6B1A1A] hover:border-[#6B1A1A] hover:text-[#FCFCF7]"
                              }`}
                            >
                              {isPlaying ? (
                                <Pause className="h-4 w-4" />
                              ) : (
                                <Play className="h-4 w-4 ml-0.5" />
                              )}
                            </button>
                          </div>

                          {/* Waveform Visualizer */}
                          <div className="rounded-xl bg-[#F8F3EB] border border-[#E5DFD3] px-4 py-3.5 space-y-2">
                            <div
                              className="flex items-end justify-between gap-[3px] h-10"
                              aria-hidden="true"
                            >
                              {bars.map((height, barIdx) => {
                                const barPct = ((barIdx + 1) / bars.length) * 100;
                                const filled = isPlaying && barPct <= progressPct;
                                return (
                                  <span
                                    key={barIdx}
                                    className={`flex-1 rounded-full transition-colors duration-150 ${
                                      filled ? "bg-[#6B1A1A]" : "bg-[#C4A882]/65"
                                    }`}
                                    style={{ height: `${Math.round(height * 100)}%` }}
                                  />
                                );
                              })}
                            </div>
                            <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#5E5A56]">
                              <span className="inline-flex items-center gap-1.5">
                                <Volume2 className="h-3.5 w-3.5 text-[#A68966]" />
                                {isPlaying ? formatSeconds(currentSec) : "0:00"}
                              </span>
                              <span>{sample.durationLabel}</span>
                            </div>
                          </div>

                          {/* Transcript Preview */}
                          <div className="space-y-2 border-t border-[#E5DFD3] pt-4">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7D6345] font-semibold">
                              Transcript Preview
                            </p>
                            <ul className="space-y-2">
                              {sample.cues.map((cue, cueIdx) => {
                                const activeCue = cueIdx === activeCueIndex;
                                return (
                                  <li
                                    key={cue.timeSec}
                                    className={`flex items-start gap-2.5 text-sm leading-relaxed rounded-lg px-2.5 py-1.5 transition-colors ${
                                      activeCue
                                        ? "bg-[#F6ECEC] text-[#2D2926] font-medium"
                                        : "text-[#5E5A56]"
                                    }`}
                                  >
                                    <span className="font-mono-tabular text-[11px] text-[#7D6345] pt-0.5 shrink-0">
                                      {formatSeconds(cue.timeSec)}
                                    </span>
                                    <span className={cue.text.startsWith("“") ? "font-serif-editorial italic text-[15px]" : "text-xs italic pt-0.5"}>
                                      {cue.text}
                                    </span>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>

                          <p className="text-xs text-[#5E5A56] mt-auto pt-2 border-t border-[#E5DFD3]/70">
                            {sample.note}
                          </p>
                        </article>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
