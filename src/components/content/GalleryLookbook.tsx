"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import { GALLERY_ITEMS } from "@/data/catalog";
import type { GalleryItem } from "@/lib/types";
import { ATELIER_EASE } from "@/components/ui/MotionPrimitives";

type GalleryFilter = "All" | GalleryItem["category"];

const CATEGORIES: GalleryFilter[] = [
  "All",
  "Weddings",
  "Telephone Booth",
  "Audio Guestbook",
  "Magic Mirror",
  "Galas & Milestones",
];

function getAspectClass(aspect: GalleryItem["aspect"]): string {
  if (aspect === "portrait") return "aspect-[4/5]";
  if (aspect === "square") return "aspect-square";
  return "aspect-[4/3]";
}

export function GalleryLookbook() {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem =
    selectedIndex !== null && filteredItems[selectedIndex]
      ? filteredItems[selectedIndex]
      : null;

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
      if (event.key === "ArrowLeft") handlePrev();
      if (event.key === "ArrowRight") handleNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  return (
    <div className="w-full">
      {/* Category Filter Bar */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-[#DAD6CA] pb-6 mb-10 md:mb-14">
        <div
          role="tablist"
          aria-label="Filter gallery by collection"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.14em] font-medium transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? "text-[#FCFCF7]"
                    : "text-[#2D2926] border border-[#DAD6CA] bg-[#FCFCF7] hover:border-[#A68966] hover:text-[#6B1A1A]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    transition={{ duration: 0.35, ease: ATELIER_EASE }}
                    className="absolute inset-0 rounded-full bg-[#6B1A1A]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{category}</span>
                  <span
                    className={`font-mono-tabular text-[10px] ${
                      isActive ? "text-[#D7C7B2]" : "text-[#7D6345]"
                    }`}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#5E5A56] shrink-0">
          Showing {String(filteredItems.length).padStart(2, "0")} of{" "}
          {String(GALLERY_ITEMS.length).padStart(2, "0")} Plates
        </p>
      </div>

      {/* Editorial Masonry Grid */}
      <motion.div
        layout
        className="columns-1 md:columns-2 lg:columns-3 gap-6 md:gap-8 space-y-6 md:space-y-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.04,
                ease: ATELIER_EASE,
              }}
              className="break-inside-avoid group bg-[#F8F3EB] border border-[#DAD6CA] hover:border-[#A68966] transition-colors duration-300"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Inspect ${item.title} in full view`}
                className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1A1A] focus-visible:ring-offset-2"
              >
                <div className="p-2.5 pb-0">
                  <div
                    className={`relative w-full overflow-hidden bg-[#E5DFD3] ${getAspectClass(
                      item.aspect
                    )}`}
                  >
                    <Image
                      src={item.image}
                      alt={`${item.title} — ${item.venueLabel}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-[#171311]/0 group-hover:bg-[#171311]/25 transition-colors duration-500 flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCFCF7]/95 text-[#2D2926] px-4 py-2 text-[10px] uppercase tracking-[0.16em] font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-atelier">
                        <ZoomIn className="h-3.5 w-3.5 text-[#6B1A1A]" />
                        View Plate
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5 md:p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#7D6345]">
                      Plate {String(idx + 1).padStart(2, "0")} · {item.category}
                    </span>
                    <Sparkles
                      className="h-3.5 w-3.5 text-[#A68966] shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-display text-lg md:text-[19px] text-[#2D2926] leading-snug group-hover:text-[#6B1A1A] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[12px] uppercase tracking-[0.14em] text-[#5E5A56]">
                    {item.venueLabel}
                  </p>

                  <p className="text-sm text-[#5E5A56] leading-relaxed">
                    {item.caption}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.stylingTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#DAD6CA] bg-[#FCFCF7] px-2.5 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-[#5E5A56]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Editorial Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: ATELIER_EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171311]/92 backdrop-blur-md p-4 md:p-8"
            onClick={handleClose}
          >
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.34, ease: ATELIER_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-[1160px] max-h-[92vh] overflow-y-auto bg-[#FCFCF7] border border-[#A68966]/45 shadow-atelier-lg grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DAD6CA] bg-[#FCFCF7]/95 text-[#2D2926] hover:border-[#6B1A1A] hover:text-[#6B1A1A] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>

              {/* Image Column */}
              <div className="lg:col-span-7 bg-[#171311] relative flex items-center justify-center min-h-[300px]">
                <div
                  className={`relative w-full ${
                    activeItem.aspect === "portrait"
                      ? "aspect-[4/5] max-h-[78vh] mx-auto"
                      : "aspect-[4/3] lg:aspect-[16/12]"
                  }`}
                >
                  <Image
                    src={activeItem.image}
                    alt={`${activeItem.title} — ${activeItem.venueLabel}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-center"
                    priority
                  />
                </div>

                {/* Prev / Next Controls over Image */}
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous plate"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#171311]/75 border border-[#C4A882]/50 text-[#FCFCF7] hover:bg-[#6B1A1A] hover:border-[#6B1A1A] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next plate"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#171311]/75 border border-[#C4A882]/50 text-[#FCFCF7] hover:bg-[#6B1A1A] hover:border-[#6B1A1A] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </>
                )}
              </div>

              {/* Editorial Details Column */}
              <div className="lg:col-span-5 p-6 md:p-9 flex flex-col justify-between gap-8 bg-[#FCFCF7]">
                <div className="space-y-5 pr-8 lg:pr-6">
                  <div className="flex items-center gap-3">
                    <span className="h-[1px] w-6 bg-[#A68966]" aria-hidden="true" />
                    <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#7D6345]">
                      Plate {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                      {String(filteredItems.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div>
                    <span className="inline-block rounded-full bg-[#F6ECEC] border border-[#6B1A1A]/15 px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#6B1A1A] mb-3">
                      {activeItem.category}
                    </span>
                    <h2 className="font-display text-2xl md:text-[28px] text-[#2D2926] leading-tight">
                      {activeItem.title}
                    </h2>
                    <p className="mt-2 font-serif-editorial italic text-lg text-[#5E5A56]">
                      {activeItem.venueLabel}
                    </p>
                  </div>

                  <div className="brass-rule w-full" aria-hidden="true" />

                  <p className="text-[15px] text-[#2D2926]/90 leading-relaxed">
                    {activeItem.caption}
                  </p>

                  <div>
                    <p className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#7D6345] mb-2.5">
                      Featured Styling Notes
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeItem.stylingTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#DAD6CA] bg-[#F8F3EB] px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[#2D2926]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-5 border-t border-[#DAD6CA]">
                  <Link
                    href="/reserve"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                  >
                    Book This Look
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>

                  <div className="flex items-center justify-between text-[11px] text-[#5E5A56]">
                    <span className="font-mono-tabular uppercase tracking-[0.12em]">
                      Use ← / → keys to browse
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous image"
                        className="px-2.5 py-1 border border-[#DAD6CA] hover:border-[#6B1A1A] hover:text-[#6B1A1A] transition-colors uppercase tracking-[0.12em] cursor-pointer"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next image"
                        className="px-2.5 py-1 border border-[#DAD6CA] hover:border-[#6B1A1A] hover:text-[#6B1A1A] transition-colors uppercase tracking-[0.12em] cursor-pointer"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
