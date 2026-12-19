"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck,
  ChevronDown,
  Clock,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { BRAND_CONTACT } from "@/data/catalog";
import { ATELIER_EASE } from "@/components/ui/MotionPrimitives";

const HERO_STATS = [
  {
    icon: Truck,
    label: "Zone 1 · Free Delivery",
    detail: "Tyler, Bullard, Lindale & Arp",
  },
  {
    icon: ShieldCheck,
    label: "50% Retainer · $0 Fees",
    detail: "No payment processing fees",
  },
  {
    icon: Clock,
    label: "24-Hour Concierge Reply",
    detail: "Written confirmation & quote",
  },
] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Welcome to The Ever After Alchemist"
      className="relative min-h-[92svh] w-full overflow-hidden bg-[#171311] text-[#FCFCF7] flex flex-col justify-between"
    >
      {/* Full-bleed atmospheric photography with slow subtle Ken Burns drift */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.01 }}
        animate={prefersReducedMotion ? { scale: 1 } : { scale: 1.07 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 22,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "reverse",
              }
        }
      >
        <Image
          src="/images/hero-cream-booth.png"
          alt="Porcelain cream vintage British telephone booth styled for an East Texas garden estate wedding at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Layered velvet noir scrims for effortless contrast across left & bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171311]/90 via-[#171311]/62 to-[#171311]/18"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#171311]/92 via-[#171311]/20 to-[#171311]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(107,26,26,0.22),transparent_55%)]"
      />

      {/* Primary Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-32 pb-12 md:pt-40 md:pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-[740px]">
          {/* Delicate crest eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: ATELIER_EASE }}
            className="inline-flex items-center gap-3.5 mb-7"
          >
            <div className="relative h-8 w-8 rounded-full bg-[#FCFCF7]/95 p-0.5 ring-1 ring-[#C4A882]/70 overflow-hidden shrink-0">
              <Image
                src={BRAND_CONTACT.logoPrimary}
                alt="The Ever After Alchemist monogram seal"
                fill
                sizes="32px"
                className="object-contain p-0.5"
              />
            </div>
            <span className="h-[1px] w-7 bg-[#C4A882]/75" aria-hidden="true" />
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.24em] text-[#D7C7B2]">
              Tyler &amp; East Texas · Heirloom Event Atelier
            </span>
          </motion.div>

          {/* Poetic display headline mixing Aboreto + italic Cormorant Garamond */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: ATELIER_EASE }}
            className="font-display text-[clamp(2.35rem,5.4vw,4.85rem)] leading-[1.08] tracking-[0.06em] text-[#FCFCF7] uppercase"
          >
            Every{" "}
            <span className="font-serif-editorial italic normal-case tracking-[0.01em] text-[#E5D4BD] font-light text-[1.12em]">
              Love Story
            </span>{" "}
            Deserves a Little Magic
          </motion.h1>

          {/* Refined editorial subcopy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.82, delay: 0.18, ease: ATELIER_EASE }}
            className="mt-7 max-w-[58ch] text-[15px] sm:text-[17px] leading-[1.7] text-[#F2F0E9]/90 font-normal"
          >
            An authentic porcelain-cream British telephone booth, weighted
            rotary audio guestbook, and archival keepsakes curated for weddings,
            vineyards, and private estates across East Texas. Delivered, styled,
            and gathered with quiet white-glove care.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.82, delay: 0.28, ease: ATELIER_EASE }}
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4"
          >
            <Link
              href="/reserve"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-7 py-4 text-[12px] uppercase tracking-[0.18em] font-semibold transition-all duration-300 shadow-[0_14px_32px_-10px_rgba(107,26,26,0.7)] hover:-translate-y-0.5"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              Reserve Your Date
            </Link>

            <Link
              href="/experience-studio"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#D7C7B2]/55 bg-[#171311]/35 hover:bg-[#FCFCF7]/14 hover:border-[#FCFCF7]/80 text-[#FCFCF7] px-7 py-4 text-[12px] uppercase tracking-[0.18em] font-medium backdrop-blur-md transition-all duration-300"
            >
              Enter Experience Studio
              <ArrowUpRight className="h-4 w-4 text-[#D7C7B2] shrink-0" strokeWidth={1.6} />
            </Link>
          </motion.div>

          {/* Quiet pricing transparency note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.42, ease: ATELIER_EASE }}
            className="mt-6 font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#D7C7B2]/85"
          >
            Collections from $150 · Forevermore Booth &amp; Audio Suite $350 (4 hrs) / $500 (8 hrs)
          </motion.p>
        </div>
      </div>

      {/* Bottom ambient editorial stats bar & scroll cue */}
      <div className="relative z-10 w-full border-t border-[#FCFCF7]/15 bg-[#171311]/45 backdrop-blur-md">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 lg:gap-12 flex-1">
            {HERO_STATS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C4A882]/40 text-[#D7C7B2]">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.4} />
                  </span>
                  <div className="leading-snug">
                    <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#FCFCF7]">
                      {item.label}
                    </p>
                    <p className="text-[12px] text-[#D7C7B2]/80 mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <a
            href="#venue-trust"
            aria-label="Scroll to explore East Texas venues and collections"
            className="hidden lg:inline-flex items-center gap-2.5 text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-[#D7C7B2] hover:text-[#FCFCF7] transition-colors shrink-0 group"
          >
            <span>Explore</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D7C7B2]/40 group-hover:border-[#FCFCF7]/80 transition-colors">
              <ChevronDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                strokeWidth={1.5}
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
