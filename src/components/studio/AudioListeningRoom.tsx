"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Disc3,
  Headphones,
  Pause,
  Phone,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AUDIO_SAMPLES } from "@/data/audio-samples";
import { EyebrowLabel, ATELIER_EASE } from "@/components/ui/MotionPrimitives";
import { VintageAudioEngine, formatTimeMMSS } from "@/lib/vintageAudioEngine";
import type { AudioSample } from "@/lib/types";

const WAVEFORM_BAR_COUNT = 52;

function buildWaveformBars(seed: number): number[] {
  const bars: number[] = [];
  for (let i = 0; i < WAVEFORM_BAR_COUNT; i += 1) {
    const t = i / (WAVEFORM_BAR_COUNT - 1);
    const envelope = Math.sin(t * Math.PI) * 0.65 + 0.35;
    const primary = Math.abs(Math.sin(i * 0.42 + seed * 2.1));
    const harmonic = Math.abs(Math.cos(i * 0.91 + seed * 3.7)) * 0.45;
    const raw = (primary * 0.62 + harmonic * 0.38) * envelope;
    bars.push(Math.max(0.16, Math.min(1, raw)));
  }
  return bars;
}

function getActiveCueIndex(sample: AudioSample, elapsedSec: number): number {
  let active = 0;
  for (let i = 0; i < sample.cues.length; i += 1) {
    if (elapsedSec >= sample.cues[i].timeSec) {
      active = i;
    } else {
      break;
    }
  }
  return active;
}

export function AudioListeningRoom() {
  const engineRef = useRef<VintageAudioEngine | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [visualLevel, setVisualLevel] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [audioSupported, setAudioSupported] = useState(true);

  const activeSample = AUDIO_SAMPLES[activeIndex] ?? AUDIO_SAMPLES[0];

  const waveformBars = useMemo(
    () => buildWaveformBars(activeSample.waveformSeed),
    [activeSample.waveformSeed]
  );

  const activeCueIndex = useMemo(
    () => getActiveCueIndex(activeSample, elapsedSec),
    [activeSample, elapsedSec]
  );

  const progressRatio = activeSample.durationSec > 0
    ? Math.max(0, Math.min(1, elapsedSec / activeSample.durationSec))
    : 0;

  useEffect(() => {
    const engine = new VintageAudioEngine();
    engineRef.current = engine;
    setAudioSupported(engine.supported);

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const startPlayback = useCallback(
    async (sample: AudioSample, startAtSec: number) => {
      const engine = engineRef.current;
      if (!engine) return;

      const effectiveVol = isMuted ? 0 : volume;
      setIsPlaying(true);

      await engine.play({
        chordHz: sample.chordHz,
        durationSec: sample.durationSec,
        startAtSec,
        volume: effectiveVol,
        onTick: (sec, level) => {
          setElapsedSec(sec);
          setVisualLevel(level);
        },
        onEnded: () => {
          setIsPlaying(false);
          setElapsedSec(sample.durationSec);
          setVisualLevel(0);
        },
      });
    },
    [isMuted, volume]
  );

  const handleTogglePlay = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;

    if (isPlaying) {
      engine.pause();
      setIsPlaying(false);
      setVisualLevel(0);
      return;
    }

    const restartAt = elapsedSec >= activeSample.durationSec - 0.3 ? 0 : elapsedSec;
    if (restartAt === 0) {
      setElapsedSec(0);
    }
    void startPlayback(activeSample, restartAt);
  }, [activeSample, elapsedSec, isPlaying, startPlayback]);

  const handleSelectTrack = useCallback(
    (index: number, autoPlay: boolean) => {
      const nextIndex = (index + AUDIO_SAMPLES.length) % AUDIO_SAMPLES.length;
      const nextSample = AUDIO_SAMPLES[nextIndex];
      const engine = engineRef.current;
      if (engine) {
        engine.stop();
      }
      setActiveIndex(nextIndex);
      setElapsedSec(0);
      setVisualLevel(0);

      if (autoPlay) {
        void startPlayback(nextSample, 0);
      } else {
        setIsPlaying(false);
      }
    },
    [startPlayback]
  );

  const handleSeekRatio = useCallback(
    (ratio: number) => {
      const clamped = Math.max(0, Math.min(1, ratio));
      const targetSec = clamped * activeSample.durationSec;
      setElapsedSec(targetSec);
      engineRef.current?.seek(targetSec);
    },
    [activeSample.durationSec]
  );

  const handleSeekToTime = useCallback(
    (timeSec: number) => {
      const target = Math.max(0, Math.min(activeSample.durationSec, timeSec));
      setElapsedSec(target);
      if (isPlaying) {
        engineRef.current?.seek(target);
      } else {
        void startPlayback(activeSample, target);
      }
    },
    [activeSample, isPlaying, startPlayback]
  );

  const handleWaveformClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = (event.clientX - rect.left) / rect.width;
      handleSeekRatio(ratio);
    },
    [handleSeekRatio]
  );

  const handleWaveformKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const step = 2 / activeSample.durationSec;
      if (event.key === "ArrowRight" || event.key === "ArrowUp") {
        event.preventDefault();
        handleSeekRatio(progressRatio + step);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
        event.preventDefault();
        handleSeekRatio(progressRatio - step);
      } else if (event.key === "Home") {
        event.preventDefault();
        handleSeekRatio(0);
      } else if (event.key === "End") {
        event.preventDefault();
        handleSeekRatio(1);
      }
    },
    [activeSample.durationSec, handleSeekRatio, progressRatio]
  );

  const handleVolumeChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const next = parseFloat(event.target.value);
      setVolume(next);
      setIsMuted(next === 0);
      engineRef.current?.setVolume(next);
    },
    []
  );

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      engineRef.current?.setVolume(nextMuted ? 0 : volume);
      return nextMuted;
    });
  }, [volume]);

  const handleRestart = useCallback(() => {
    setElapsedSec(0);
    if (isPlaying) {
      void startPlayback(activeSample, 0);
    } else {
      engineRef.current?.seek(0);
    }
  }, [activeSample, isPlaying, startPlayback]);

  return (
    <section
      id="listening-room"
      aria-labelledby="listening-room-heading"
      className="relative bg-[#171311] text-[#FCFCF7] py-16 md:py-24 overflow-hidden scroll-mt-20"
    >
      {/* Subtle candlelit atmospheric glow */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(196,168,130,0.45) 0%, rgba(107,26,26,0.22) 55%, transparent 75%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(107,26,26,0.5) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#C4A882]/20 pb-8 md:pb-10">
          <div className="max-w-2xl space-y-4">
            <EyebrowLabel light>01 · The Listening Lounge</EyebrowLabel>
            <h2
              id="listening-room-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.15] text-[#FCFCF7]"
            >
              Hear How the Room Sounds{" "}
              <span className="font-serif-editorial italic font-light normal-case tracking-normal text-[#D7C7B2]">
                After the Toast
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#D7C7B2]/85 leading-relaxed max-w-xl">
              Lift a sample recording from our cream telephone booth. Each preview pairs a gentle
              vintage chime and warm analog Web Audio ambiance with a live synced transcript.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-[#C4A882]/35 bg-[#221C19] px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-[#D7C7B2]">
              <Headphones className="h-3.5 w-3.5 text-[#C4A882]" aria-hidden="true" />
              Illustrative Studio Demo
            </span>
          </div>
        </div>

        {/* Main Studio Console Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Track Selector List */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C4A882] mb-4">
              Select a Studio Preview
            </p>
            <div className="space-y-3" role="tablist" aria-label="Illustrative audio guestbook demos">
              {AUDIO_SAMPLES.map((sample, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectTrack(index, isPlaying || isSelected)}
                    className={`w-full text-left border transition-all duration-300 p-4 sm:p-5 group focus-visible:outline-[#C4A882] ${
                      isSelected
                        ? "border-[#C4A882]/75 bg-[#241E1B] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.65)]"
                        : "border-[#C4A882]/18 bg-[#1D1815]/70 hover:border-[#C4A882]/45 hover:bg-[#221C19]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className={`h-1.5 w-1.5 rounded-full transition-colors ${
                              isSelected
                                ? isPlaying
                                  ? "bg-[#C4A882] animate-pulse"
                                  : "bg-[#C4A882]"
                                : "bg-[#C4A882]/35 group-hover:bg-[#C4A882]/70"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="text-[10px] uppercase tracking-[0.22em] text-[#D7C7B2]/80">
                            Illustrative Studio Demo
                          </span>
                        </div>
                        <p className="font-serif-editorial text-xl font-medium text-[#FCFCF7] truncate">
                          {sample.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#D7C7B2]/80">
                          {sample.caller} · {sample.relation}
                        </p>
                      </div>
                      <span className="font-mono-tabular text-xs text-[#C4A882] shrink-0 pt-1">
                        {sample.durationLabel}
                      </span>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-[#C4A882]/12 flex items-center justify-between text-[11px] text-[#D7C7B2]/70">
                      <span>{sample.eventTag.replace("Demo Recording · ", "")}</span>
                      <span className="inline-flex items-center gap-1 uppercase tracking-[0.18em] text-[#C4A882]">
                        {isSelected && isPlaying ? "Playing" : "Listen"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Turntable Console + Waveform + Live Transcript */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Turntable & Controls Card */}
            <div className="border border-[#C4A882]/28 bg-[#1E1916] p-5 sm:p-8 shadow-atelier-lg">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                {/* Spinning Vinyl / Rotary Dial Visual */}
                <div className="md:col-span-5 flex flex-col items-center justify-center">
                  <div className="relative flex h-52 w-52 sm:h-56 sm:w-56 items-center justify-center">
                    {/* Soft brass ambient ring */}
                    <div
                      className={`absolute inset-0 rounded-full border transition-all duration-700 ${
                        isPlaying
                          ? "border-[#C4A882]/55 scale-105 shadow-[0_0_45px_rgba(196,168,130,0.18)]"
                          : "border-[#C4A882]/20 scale-100"
                      }`}
                      aria-hidden="true"
                    />

                    {/* Vinyl Disc */}
                    <div
                      className="relative h-44 w-44 sm:h-48 sm:w-48 rounded-full border border-[#3B332E] shadow-[0_18px_36px_rgba(0,0,0,0.55)]"
                      style={{
                        background:
                          "repeating-radial-gradient(circle at center, #1C1816 0px, #1C1816 3px, #27211E 4px, #191513 5px)",
                        animation: "spin 12s linear infinite",
                        animationPlayState: isPlaying ? "running" : "paused",
                      }}
                    >
                      {/* Vinyl specular sheen */}
                      <div
                        className="absolute inset-0 rounded-full opacity-25 pointer-events-none"
                        style={{
                          background:
                            "conic-gradient(from 30deg, transparent 0deg, rgba(252,252,247,0.35) 35deg, transparent 70deg, transparent 180deg, rgba(252,252,247,0.28) 215deg, transparent 255deg)",
                        }}
                        aria-hidden="true"
                      />

                      {/* Cream Heirloom Center Label */}
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#A68966] bg-[#F8F3EB] text-[#2D2926] text-center px-2">
                        <span className="text-[7px] uppercase tracking-[0.22em] text-[#6B1A1A] font-medium">
                          Ever After
                        </span>
                        <span className="font-serif-editorial italic text-[11px] leading-tight mt-0.5 line-clamp-1">
                          {activeSample.caller.split(" ")[0]}
                        </span>
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#171311] border border-[#A68966]" />
                      </div>
                    </div>

                    {/* Antique Rotary Dial / Tonearm Indicator */}
                    <div
                      className="absolute -right-1 top-3 flex flex-col items-center transition-transform duration-700 origin-top"
                      style={{
                        transform: isPlaying ? "rotate(22deg)" : "rotate(4deg)",
                      }}
                      aria-hidden="true"
                    >
                      <div className="h-5 w-5 rounded-full border border-[#C4A882] bg-[#2D2926] flex items-center justify-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C4A882]" />
                      </div>
                      <div className="h-24 w-[3px] bg-gradient-to-b from-[#C4A882] via-[#A68966] to-[#D7C7B2] rounded-full shadow-md" />
                      <div className="h-4 w-3 rounded-sm bg-[#C4A882] border border-[#171311]" />
                    </div>
                  </div>

                  {/* Subtle rotary status label */}
                  <div className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#D7C7B2]/80">
                    <Phone className="h-3 w-3 text-[#C4A882]" aria-hidden="true" />
                    <span>{isPlaying ? "Handset Lifted · Ambient Playing" : "Handset Cradled · Ready"}</span>
                  </div>
                </div>

                {/* Track Details, Waveform Scrubber & Transport */}
                <div className="md:col-span-7 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 bg-[#6B1A1A]/75 border border-[#C4A882]/30 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] text-[#FCFCF7]">
                        <Disc3 className="h-3 w-3" aria-hidden="true" />
                        Studio Demo
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#C4A882]">
                        {activeSample.relation}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#FCFCF7] leading-tight">
                      {activeSample.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#D7C7B2]/85 leading-relaxed">
                      {activeSample.note}
                    </p>
                  </div>

                  {/* Interactive Waveform Scrubber */}
                  <div className="space-y-2.5">
                    <div
                      role="slider"
                      tabIndex={0}
                      aria-label={`Playback position for ${activeSample.title}`}
                      aria-valuemin={0}
                      aria-valuemax={activeSample.durationSec}
                      aria-valuenow={Math.round(elapsedSec)}
                      aria-valuetext={`${formatTimeMMSS(elapsedSec)} of ${activeSample.durationLabel}`}
                      onClick={handleWaveformClick}
                      onKeyDown={handleWaveformKeyDown}
                      className="group relative flex h-20 w-full cursor-pointer items-center gap-[3px] rounded-sm border border-[#C4A882]/20 bg-[#171311]/90 px-3 py-3 transition-colors hover:border-[#C4A882]/45 focus-visible:outline-[#C4A882]"
                    >
                      {waveformBars.map((baseHeight, idx) => {
                        const barPos = idx / (waveformBars.length - 1);
                        const isPassed = barPos <= progressRatio;
                        const distanceFromHead = Math.abs(barPos - progressRatio);
                        const breathe = isPlaying
                          ? 1 +
                            visualLevel *
                              0.28 *
                              Math.sin(elapsedSec * 5 + idx * 0.65) *
                              (distanceFromHead < 0.25 ? 1.15 : 0.45)
                          : 1;
                        const heightPct = Math.max(14, Math.min(98, baseHeight * 88 * breathe));

                        return (
                          <span
                            key={idx}
                            className={`flex-1 rounded-full transition-[background-color,height] duration-150 ${
                              isPassed
                                ? "bg-gradient-to-t from-[#A68966] to-[#E5D3B6]"
                                : "bg-[#D7C7B2]/25 group-hover:bg-[#D7C7B2]/38"
                            }`}
                            style={{ height: `${heightPct}%` }}
                            aria-hidden="true"
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between font-mono-tabular text-xs text-[#D7C7B2]/90">
                      <span>{formatTimeMMSS(elapsedSec)}</span>
                      <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#D7C7B2]/65">
                        Click waveform to seek
                      </span>
                      <span>{activeSample.durationLabel}</span>
                    </div>
                  </div>

                  {/* Transport & Volume Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#C4A882]/15">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => handleSelectTrack(activeIndex - 1, isPlaying)}
                        aria-label="Previous audio sample"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C4A882]/30 text-[#D7C7B2] transition-colors hover:border-[#C4A882] hover:bg-[#2A221E] hover:text-[#FCFCF7]"
                      >
                        <SkipBack className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        aria-label={isPlaying ? "Pause demo playback" : "Play demo playback"}
                        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C4A882] text-[#171311] shadow-[0_8px_24px_rgba(196,168,130,0.28)] transition-all duration-300 hover:bg-[#D7C7B2] hover:scale-105 active:scale-95"
                      >
                        {isPlaying ? (
                          <Pause className="h-5 w-5 fill-current" />
                        ) : (
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectTrack(activeIndex + 1, isPlaying)}
                        aria-label="Next audio sample"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C4A882]/30 text-[#D7C7B2] transition-colors hover:border-[#C4A882] hover:bg-[#2A221E] hover:text-[#FCFCF7]"
                      >
                        <SkipForward className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={handleRestart}
                        aria-label="Restart sample from beginning"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C4A882]/20 text-[#D7C7B2]/80 transition-colors hover:border-[#C4A882]/60 hover:text-[#FCFCF7]"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Volume Slider */}
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleToggleMute}
                        aria-label={isMuted ? "Unmute studio audio" : "Mute studio audio"}
                        className="flex h-9 w-9 items-center justify-center rounded-full text-[#D7C7B2] hover:bg-[#2A221E] hover:text-[#FCFCF7] transition-colors"
                      >
                        {isMuted || volume === 0 ? (
                          <VolumeX className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.01}
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        aria-label="Studio volume"
                        className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-[#3B332E] accent-[#C4A882]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Synced Emotional Transcript */}
            <div className="border border-[#C4A882]/22 bg-[#1B1613] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#C4A882]/15">
                <div className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C4A882]" aria-hidden="true" />
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#C4A882]">
                    Live Synced Transcript
                  </span>
                </div>
                <span className="text-[11px] text-[#D7C7B2]/70">
                  Select any line to jump to that moment
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={activeSample.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: ATELIER_EASE }}
                  className="mt-5 space-y-3"
                >
                  {activeSample.cues.map((cue, idx) => {
                    const isCurrent = idx === activeCueIndex && (isPlaying || elapsedSec > 0);
                    const isPast = elapsedSec >= cue.timeSec && (isPlaying || elapsedSec > 0);
                    const isStageNote = cue.text.startsWith("[");

                    return (
                      <li key={`${activeSample.id}-${cue.timeSec}`}>
                        <button
                          type="button"
                          onClick={() => handleSeekToTime(cue.timeSec)}
                          className={`w-full text-left flex items-start gap-4 px-3 py-2.5 border-l-2 transition-all duration-500 ${
                            isCurrent
                              ? "border-[#C4A882] bg-[#26201C] text-[#FCFCF7]"
                              : isPast
                              ? "border-[#C4A882]/40 bg-transparent text-[#D7C7B2]/85 hover:bg-[#221C19]"
                              : "border-transparent bg-transparent text-[#D7C7B2]/45 hover:text-[#D7C7B2]/80 hover:bg-[#221C19]/60"
                          }`}
                        >
                          <span className="font-mono-tabular text-[11px] text-[#C4A882] pt-1 shrink-0 w-10">
                            {formatTimeMMSS(cue.timeSec)}
                          </span>
                          <span
                            className={`text-sm sm:text-base leading-relaxed transition-opacity duration-500 ${
                              isStageNote
                                ? "font-sans italic text-xs sm:text-sm tracking-wide text-[#C4A882]/90"
                                : "font-serif-editorial text-lg sm:text-[21px] leading-snug"
                            }`}
                          >
                            {cue.text}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              </AnimatePresence>
            </div>

            {/* Honest Ambient Demo Disclosure Caption */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1 text-xs text-[#D7C7B2]/75 leading-relaxed">
              <p>
                These four previews are ambient studio demos synthesized live in your browser to
                illustrate the warmth and pacing of the Listening Room before real wedding voice
                recordings are uploaded to each couple&apos;s private Digital Keepsake Vault.
              </p>
              {!audioSupported && (
                <span className="shrink-0 border border-[#C4A882]/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#D7C7B2]">
                  Visual transcript mode
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
