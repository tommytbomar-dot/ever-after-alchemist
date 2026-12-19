"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/catalog";
import {
  ATELIER_EASE,
  BrassDivider,
  EyebrowLabel,
  RevealBlock,
} from "@/components/ui/MotionPrimitives";

export function TestimonialsChapter() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((current) => (current - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((current) => (current + 1) % total);
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative w-full bg-[#F2F0E9] py-20 md:py-28 lg:py-32 border-t border-[#DAD6CA]"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
        <RevealBlock className="text-center">
          <div className="flex justify-center">
            <EyebrowLabel>Illustrative Client Previews</EyebrowLabel>
          </div>
          <h2 id="testimonials-heading" className="sr-only">
            Illustrative East Texas Client and Planner Reflections
          </h2>
          <p className="mt-3 font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
            Representative stories depicting typical East Texas celebrations
          </p>
        </RevealBlock>

        <BrassDivider className="my-10 md:my-12" />

        {/* Quote Stage */}
        <div className="relative min-h-[260px] sm:min-h-[240px] flex flex-col items-center justify-center text-center">
          <Quote
            aria-hidden="true"
            className="h-8 w-8 text-[#A68966]/70 mb-6"
            strokeWidth={1.25}
          />

          <AnimatePresence mode="wait">
            <motion.figure
              key={active.couple}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.42, ease: ATELIER_EASE }}
              className="w-full"
            >
              <blockquote className="font-serif-editorial italic text-[clamp(1.45rem,2.75vw,2.25rem)] leading-[1.42] text-[#2D2926] max-w-[44ch] mx-auto">
                &ldquo;{active.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-8 flex flex-col items-center gap-2">
                <span className="font-display text-[14px] tracking-[0.16em] text-[#6B1A1A] uppercase">
                  {active.couple}
                </span>
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#5E5A56]">
                  {active.venue} · {active.packageUsed}
                </span>
                <span className="inline-flex items-center rounded-full border border-[#D7C7B2] bg-[#FCFCF7]/80 px-3 py-0.5 font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#7D6345] mt-1">
                  {active.season}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Accessible Controls */}
        <div className="mt-10 md:mt-12 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous client preview"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#A68966]/70 bg-[#FCFCF7]/75 text-[#2D2926] hover:bg-[#6B1A1A] hover:border-[#6B1A1A] hover:text-[#FCFCF7] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>

          <div className="flex items-center gap-3" role="tablist" aria-label="Choose client preview">
            {TESTIMONIALS.map((entry, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={entry.couple}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View preview ${idx + 1} from ${entry.couple}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isSelected
                      ? "w-8 bg-[#6B1A1A]"
                      : "w-2 bg-[#A68966]/45 hover:bg-[#A68966]"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next client preview"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#A68966]/70 bg-[#FCFCF7]/75 text-[#2D2926] hover:bg-[#6B1A1A] hover:border-[#6B1A1A] hover:text-[#FCFCF7] transition-colors"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <p className="mt-4 text-center font-mono-tabular text-[11px] tracking-[0.2em] text-[#7D6345]">
          0{activeIndex + 1} / 0{total}
        </p>
      </div>
    </section>
  );
}
