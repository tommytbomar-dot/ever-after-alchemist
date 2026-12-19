"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Check,
  Clock,
  Copy,
  Feather,
  RotateCcw,
} from "lucide-react";
import { GREETING_SCRIPT_PROMPTS } from "@/data/audio-samples";
import { EyebrowLabel } from "@/components/ui/MotionPrimitives";
import { VintageAudioEngine, formatTimeMMSS } from "@/lib/vintageAudioEngine";
import type { StudioDraftState } from "@/components/studio/BoothStylingAtelier";

const STUDIO_SYNC_EVENT = "eaa-studio-draft-update";
const STUDIO_STORAGE_KEY = "eaa_studio_draft";

function estimateSpokenSeconds(text: string): { words: number; seconds: number; chars: number } {
  const trimmed = text.trim();
  if (!trimmed) return { words: 0, seconds: 0, chars: 0 };
  const words = trimmed.split(/\s+/).filter(Boolean).length;
  // Unhurried warm reception pace (~135 words/min = 2.25 words/sec) + 2s chime lead-in
  const seconds = Math.max(2, Math.round(words / 2.25) + 2);
  return { words, seconds, chars: trimmed.length };
}

function getPacingGuidance(seconds: number): { label: string; tone: "ideal" | "short" | "long" } {
  if (seconds === 0) return { label: "Draft your welcome prompt", tone: "short" };
  if (seconds < 10) return { label: "Brief & crisp", tone: "short" };
  if (seconds <= 28) return { label: "Ideal guestbook length (10–28s)", tone: "ideal" };
  return { label: "Consider trimming slightly for guest flow", tone: "long" };
}

function readStoredStudioDraft(): Partial<StudioDraftState> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STUDIO_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<StudioDraftState>) : {};
  } catch {
    return {};
  }
}

function broadcastGreeting(greetingScript: string): void {
  if (typeof window === "undefined") return;
  try {
    const current = readStoredStudioDraft();
    const next = { ...current, greetingScript };
    window.sessionStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent<Partial<StudioDraftState>>(STUDIO_SYNC_EVENT, { detail: next }));
  } catch {
    window.dispatchEvent(
      new CustomEvent<Partial<StudioDraftState>>(STUDIO_SYNC_EVENT, {
        detail: { greetingScript },
      })
    );
  }
}

export function GreetingScriptComposer() {
  const chimeEngineRef = useRef<VintageAudioEngine | null>(null);
  const [selectedPromptLabel, setSelectedPromptLabel] = useState<string>(
    GREETING_SCRIPT_PROMPTS[0].label
  );
  const [coupleSignature, setCoupleSignature] = useState<string>("Claire & Hudson");
  const [scriptText, setScriptText] = useState<string>(GREETING_SCRIPT_PROMPTS[0].text);
  const [copied, setCopied] = useState(false);
  const [chimeActive, setChimeActive] = useState(false);
  const [studioDraft, setStudioDraft] = useState<Partial<StudioDraftState>>({});

  useEffect(() => {
    const initial = readStoredStudioDraft();
    setStudioDraft(initial);
    if (typeof initial.greetingScript === "string" && initial.greetingScript.trim()) {
      setScriptText(initial.greetingScript);
    }

    const handleSync = (event: Event) => {
      const custom = event as CustomEvent<Partial<StudioDraftState>>;
      if (custom.detail) {
        setStudioDraft((prev) => ({ ...prev, ...custom.detail }));
      }
    };

    window.addEventListener(STUDIO_SYNC_EVENT, handleSync);
    return () => {
      window.removeEventListener(STUDIO_SYNC_EVENT, handleSync);
      chimeEngineRef.current?.dispose();
      chimeEngineRef.current = null;
    };
  }, []);

  useEffect(() => {
    broadcastGreeting(scriptText);
  }, [scriptText]);

  const metrics = useMemo(() => estimateSpokenSeconds(scriptText), [scriptText]);
  const pacing = useMemo(() => getPacingGuidance(metrics.seconds), [metrics.seconds]);

  const handleSelectPrompt = useCallback((label: string, text: string) => {
    setSelectedPromptLabel(label);
    setScriptText(text);
    setCopied(false);
  }, []);

  const handleCopyScript = useCallback(async () => {
    const content = scriptText.trim();
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy via temporary textarea
      const el = document.createElement("textarea");
      el.value = content;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      } catch {
        setCopied(false);
      }
      document.body.removeChild(el);
    }
  }, [scriptText]);

  const handleTestChime = useCallback(async () => {
    if (!chimeEngineRef.current) {
      chimeEngineRef.current = new VintageAudioEngine();
    }
    setChimeActive(true);
    await chimeEngineRef.current.playPickupChime(0.8);
    window.setTimeout(() => setChimeActive(false), 950);
  }, []);

  const reserveHref = useMemo(() => {
    const params = new URLSearchParams();
    params.set("package", "forevermore-collection");
    params.set("duration", String(studioDraft.durationHours ?? 4));

    const neonChoice =
      studioDraft.neonId === "custom-monogram"
        ? studioDraft.customNeonText?.trim() || "The Morgans"
        : studioDraft.neonId ?? "better-together";
    params.set("neon", neonChoice);
    params.set("floor", studioDraft.floorId ?? "heirloom-oxblood");
    params.set("phone", studioDraft.phoneId ?? "cream-brass");
    params.set("mirror", studioDraft.mirrorId ?? "editorial-serif");
    if (scriptText.trim()) {
      params.set("greeting", scriptText.trim());
    }
    return `/reserve?${params.toString()}`;
  }, [studioDraft, scriptText]);

  return (
    <section
      id="greeting-composer"
      aria-labelledby="greeting-composer-heading"
      className="bg-[#FCFCF7] text-[#2D2926] py-16 md:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl space-y-4 border-b border-[#DAD6CA] pb-8">
          <EyebrowLabel>03 · Greeting Script Composer</EyebrowLabel>
          <h2
            id="greeting-composer-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.15] text-[#2D2926]"
          >
            Write the First Voice{" "}
            <span className="font-serif-editorial italic font-light normal-case tracking-normal text-[#6B1A1A]">
              Your Guests Hear
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#5E5A56] leading-relaxed">
            When loved ones lift the rotary handset inside the booth, your personal greeting plays
            first before the gentle tone. Start from a house prompt or craft your own note, then
            carry it directly into your reservation request.
          </p>
        </div>

        {/* Two-Column Studio Workspace */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column: Prompt Pills + Editable Script */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1-Click Prompt Pills */}
            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#7D6345] font-medium">
                Start From a Curated Prompt
              </p>
              <div className="flex flex-wrap gap-2.5">
                {GREETING_SCRIPT_PROMPTS.map((prompt) => {
                  const isActive = selectedPromptLabel === prompt.label && scriptText === prompt.text;
                  return (
                    <button
                      key={prompt.label}
                      type="button"
                      onClick={() => handleSelectPrompt(prompt.label, prompt.text)}
                      className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                        isActive
                          ? "border-[#6B1A1A] bg-[#6B1A1A] text-[#FCFCF7]"
                          : "border-[#DAD6CA] bg-[#F8F3EB] text-[#2D2926] hover:border-[#A68966]"
                      }`}
                    >
                      <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                      {prompt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Couple / Host Signature */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="greeting-signature"
                  className="block text-[11px] uppercase tracking-[0.2em] text-[#5E5A56] mb-1.5"
                >
                  Card Signature / Couple Names
                </label>
                <input
                  id="greeting-signature"
                  type="text"
                  maxLength={36}
                  value={coupleSignature}
                  onChange={(e) => setCoupleSignature(e.target.value)}
                  placeholder="Claire & Hudson"
                  className="w-full border border-[#DAD6CA] bg-[#F8F3EB] px-3.5 py-2.5 text-sm text-[#2D2926] focus:border-[#6B1A1A] focus:outline-none"
                />
              </div>

              <div className="flex flex-col justify-end">
                <button
                  type="button"
                  onClick={() => void handleTestChime()}
                  className={`inline-flex items-center justify-center gap-2 border px-4 py-2.5 text-xs uppercase tracking-[0.18em] transition-all min-h-[42px] ${
                    chimeActive
                      ? "border-[#6B1A1A] bg-[#F6ECEC] text-[#6B1A1A]"
                      : "border-[#A68966] bg-[#FCFCF7] text-[#2D2926] hover:bg-[#F8F3EB]"
                  }`}
                >
                  <Bell className={`h-3.5 w-3.5 ${chimeActive ? "animate-bounce" : "text-[#7D6345]"}`} aria-hidden="true" />
                  {chimeActive ? "Chime Playing..." : "Test Pickup Chime Cue"}
                </button>
              </div>
            </div>

            {/* Editable Greeting Textarea */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="greeting-script-textarea"
                  className="text-[11px] uppercase tracking-[0.2em] text-[#5E5A56]"
                >
                  Your Welcome Greeting Script
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setScriptText(GREETING_SCRIPT_PROMPTS[0].text);
                    setSelectedPromptLabel(GREETING_SCRIPT_PROMPTS[0].label);
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#7D6345] hover:text-[#6B1A1A] transition-colors"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset Prompt
                </button>
              </div>

              <textarea
                id="greeting-script-textarea"
                rows={5}
                value={scriptText}
                onChange={(e) => {
                  setScriptText(e.target.value);
                  setCopied(false);
                }}
                placeholder="Write a warm welcome message your guests will hear when they lift the rotary receiver..."
                className="w-full resize-y border border-[#DAD6CA] bg-[#F8F3EB] p-4 sm:p-5 font-serif-editorial text-xl sm:text-[22px] leading-relaxed text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:outline-none"
              />

              {/* Live Metrics Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border border-[#DAD6CA] bg-[#F2F0E9] px-4 py-3 text-xs">
                <div className="flex flex-wrap items-center gap-5 font-mono-tabular text-[#2D2926]">
                  <span>
                    <strong className="font-medium">{metrics.words}</strong>{" "}
                    <span className="font-sans text-[#5E5A56]">words</span>
                  </span>
                  <span>
                    <strong className="font-medium">{metrics.chars}</strong>{" "}
                    <span className="font-sans text-[#5E5A56]">characters</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#6B1A1A] font-medium">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />~{formatTimeMMSS(metrics.seconds)} spoken
                  </span>
                </div>
                <span
                  className={`text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 border ${
                    pacing.tone === "ideal"
                      ? "border-[#A68966]/50 bg-[#FCFCF7] text-[#2D2926]"
                      : pacing.tone === "long"
                      ? "border-[#6B1A1A]/40 bg-[#F6ECEC] text-[#6B1A1A]"
                      : "border-[#DAD6CA] bg-[#FCFCF7] text-[#5E5A56]"
                  }`}
                >
                  {pacing.label}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => void handleCopyScript()}
                disabled={!scriptText.trim()}
                className="inline-flex items-center justify-center gap-2 border border-[#2D2926] bg-[#FCFCF7] px-5 py-3.5 text-xs uppercase tracking-[0.18em] text-[#2D2926] font-medium transition-colors hover:bg-[#F2F0E9] disabled:opacity-40 disabled:cursor-not-allowed min-h-[48px]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#6B1A1A]" aria-hidden="true" />
                    Copied to Clipboard
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Script
                  </>
                )}
              </button>

              <Link
                href={reserveHref}
                className="inline-flex flex-1 items-center justify-center gap-2.5 bg-[#6B1A1A] px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#FCFCF7] font-medium transition-colors hover:bg-[#4E1111] min-h-[48px]"
              >
                <span>Carry Script &amp; Styling to Reserve</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Live "Voicemail Welcome Card" Preview */}
          <div className="lg:col-span-5">
            <div className="relative border border-[#C4A882] bg-[#F8F3EB] p-2.5 shadow-atelier-lg">
              <div className="border border-[#DAD6CA] bg-[#FCFCF7] px-6 py-8 sm:px-9 sm:py-10 text-center flex flex-col items-center justify-between min-h-[380px]">
                {/* Top Card Ornament */}
                <div className="space-y-3 w-full">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#7D6345] font-medium">
                    Voicemail Welcome Card · Live Preview
                  </p>
                  <div className="mx-auto h-[1px] w-14 bg-[#C4A882]" aria-hidden="true" />
                </div>

                {/* Quote Body */}
                <div className="my-8 space-y-5 w-full">
                  <p className="font-serif-editorial italic text-2xl sm:text-[26px] leading-[1.42] text-[#2D2926] break-words">
                    {scriptText.trim()
                      ? `“${scriptText.trim()}”`
                      : "“Begin typing your welcome greeting to preview how it reads inside the booth.”"}
                  </p>

                  {coupleSignature.trim() && (
                    <p className="font-display text-sm tracking-[0.2em] text-[#6B1A1A] uppercase">
                      — {coupleSignature.trim()}
                    </p>
                  )}
                </div>

                {/* Bottom Rotary Instruction & Spoken Runtime */}
                <div className="w-full pt-5 border-t border-[#DAD6CA] space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#5E5A56]">
                    Lift Receiver · Wait for Chime · Leave a Message
                  </p>
                  <div className="flex items-center justify-center gap-3 font-mono-tabular text-[11px] text-[#7D6345]">
                    <span>Est. Greeting {formatTimeMMSS(metrics.seconds)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{metrics.words} words</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-[#5E5A56]">
              After booking, you will record this script right from your phone inside your Client
              Portal before your celebration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
