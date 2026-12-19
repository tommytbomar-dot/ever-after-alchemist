"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Mail,
  Phone,
  Plus,
  Search,
  X,
} from "lucide-react";
import { BRAND_CONTACT, FAQ_ITEMS } from "@/data/catalog";
import type { FaqItem } from "@/lib/types";
import { ATELIER_EASE } from "@/components/ui/MotionPrimitives";

type FaqFilter = "All" | FaqItem["category"];

const FAQ_CATEGORIES: FaqFilter[] = [
  "All",
  "Booking & Retainer",
  "Delivery & Setup",
  "Outdoor & Weather",
  "Audio Keepsakes",
  "Magic Mirror & Waitlist",
];

export function FaqAccordion() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<FaqFilter>("All");
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        item.question.toLowerCase().includes(normalized) ||
        item.answer.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized)
      );
    });
  }, [query, activeCategory]);

  const handleReset = () => {
    setQuery("");
    setActiveCategory("All");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Main Search, Filters & Accordion */}
      <div className="lg:col-span-8 space-y-8">
        {/* Live Search Bar */}
        <div className="relative">
          <label htmlFor="faq-search" className="sr-only">
            Search frequently asked questions
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7D6345]"
            strokeWidth={1.6}
          />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search retainers, outdoor setup, travel zones, vinyl keepsakes..."
            className="w-full h-13 pl-11 pr-11 bg-[#F8F3EB] border border-[#DAD6CA] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] rounded-[2px] text-[15px] text-[#2D2926] placeholder:text-[#5E5A56]/75 transition-colors outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5E5A56] hover:text-[#6B1A1A] hover:bg-[#E5DFD3]/70 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter questions by topic"
          className="flex flex-wrap gap-2"
        >
          {FAQ_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? FAQ_ITEMS.length
                : FAQ_ITEMS.filter((f) => f.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] font-medium transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? "text-[#FCFCF7]"
                    : "border border-[#DAD6CA] bg-[#FCFCF7] text-[#2D2926] hover:border-[#A68966] hover:text-[#6B1A1A]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="faq-category-pill"
                    transition={{ duration: 0.32, ease: ATELIER_EASE }}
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
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between border-b border-[#DAD6CA] pb-3">
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#5E5A56]">
            {filteredFaqs.length}{" "}
            {filteredFaqs.length === 1 ? "Answer" : "Answers"} Displayed
          </p>
          {(query || activeCategory !== "All") && (
            <button
              type="button"
              onClick={handleReset}
              className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#6B1A1A] hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Accordion List */}
        {filteredFaqs.length > 0 ? (
          <div className="divide-y divide-[#DAD6CA] border-b border-[#DAD6CA]">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      id={`faq-trigger-${faq.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="w-full py-5 md:py-6 flex items-start justify-between gap-5 text-left group cursor-pointer"
                    >
                      <div className="space-y-1.5">
                        <span className="inline-block font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#7D6345]">
                          {String(idx + 1).padStart(2, "0")} · {faq.category}
                        </span>
                        <span className="block font-display text-lg md:text-[20px] text-[#2D2926] leading-snug group-hover:text-[#6B1A1A] transition-colors">
                          {faq.question}
                        </span>
                      </div>

                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.28, ease: ATELIER_EASE }}
                        className="mt-2 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D7C7B2] text-[#7D6345] group-hover:border-[#6B1A1A] group-hover:text-[#6B1A1A] transition-colors"
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.5} />
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${faq.id}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: ATELIER_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-6 md:pr-14 text-[15px] leading-relaxed text-[#5E5A56] max-w-[66ch]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#F8F3EB] border border-[#DAD6CA] p-10 text-center space-y-4">
            <p className="font-display text-xl text-[#2D2926]">
              No matching answers found
            </p>
            <p className="text-sm text-[#5E5A56] max-w-md mx-auto">
              Try searching a shorter keyword like &ldquo;retainer&rdquo;,
              &ldquo;vinyl&rdquo;, &ldquo;outdoor&rdquo;, or reach out directly
              to our East Texas concierge.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-[2px] border border-[#6B1A1A] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#6B1A1A] hover:bg-[#6B1A1A] hover:text-[#FCFCF7] transition-colors cursor-pointer"
            >
              Show All Questions
            </button>
          </div>
        )}
      </div>

      {/* Sticky Concierge Contact Card */}
      <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
        <div className="bg-[#171311] text-[#F8F3EB] border border-[#A68966]/35 p-7 md:p-8 space-y-6">
          <div className="space-y-2">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#C4A882]">
              Direct Concierge
            </p>
            <h2 className="font-display text-2xl text-[#FCFCF7] leading-snug">
              Still Planning a Quiet Detail?
            </h2>
            <p className="text-sm text-[#DAD6CA] leading-relaxed">
              Every celebration venue carries its own layout, acoustics, and
              timeline. Write to us with your venue name and date for a calm,
              tailored answer.
            </p>
          </div>

          <div className="brass-rule w-full" aria-hidden="true" />

          <div className="space-y-3.5 text-sm">
            <a
              href={`mailto:${BRAND_CONTACT.email}`}
              className="flex items-center gap-3 text-[#F8F3EB] hover:text-[#C4A882] transition-colors"
            >
              <Mail
                className="h-4 w-4 text-[#C4A882] shrink-0"
                strokeWidth={1.5}
              />
              <span className="break-all">{BRAND_CONTACT.email}</span>
            </a>
            <a
              href={BRAND_CONTACT.phoneHref}
              className="flex items-center gap-3 text-[#F8F3EB] hover:text-[#C4A882] transition-colors"
            >
              <Phone
                className="h-4 w-4 text-[#C4A882] shrink-0"
                strokeWidth={1.5}
              />
              <span className="font-mono-tabular">
                {BRAND_CONTACT.phoneDisplay}
              </span>
            </a>
            <div className="flex items-center gap-3 text-[#DAD6CA]">
              <Clock
                className="h-4 w-4 text-[#C4A882] shrink-0"
                strokeWidth={1.5}
              />
              <span>Reply SLA: {BRAND_CONTACT.responseSla}</span>
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <Link
              href="/reserve"
              className="w-full inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-5 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              Request Your Date
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
            <Link
              href="/rental-policy"
              className="w-full inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#C4A882]/50 text-[#F8F3EB] hover:bg-[#C4A882]/15 px-5 py-3 text-xs uppercase tracking-[0.16em] transition-colors"
            >
              Read Full Rental Policy
            </Link>
          </div>
        </div>

        <div className="bg-[#F8F3EB] border border-[#DAD6CA] p-6 space-y-2.5">
          <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
            Policies at a Glance
          </p>
          <ul className="space-y-1.5 text-sm text-[#5E5A56]">
            <li>50% nonrefundable retainer locks your date</li>
            <li>Remaining balance due 14 calendar days prior</li>
            <li>1 free reschedule requested at least 14 days out</li>
            <li>$0 payment processing fee on all invoices</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
