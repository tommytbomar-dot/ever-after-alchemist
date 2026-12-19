"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, KeyRound, CalendarCheck } from "lucide-react";
import { BRAND_CONTACT } from "@/data/catalog";

const NAV_LINKS = [
  { href: "/rentals", label: "Rentals" },
  { href: "/experience-studio", label: "Studio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "Why Us" },
  { href: "/venues", label: "Venues" },
  { href: "/faq", label: "FAQs" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? "glass-ivory border-b border-[#DAD6CA]/80 py-2.5 shadow-[0_6px_28px_-14px_rgba(23,19,17,0.12)]"
            : "bg-gradient-to-b from-[#171311]/72 via-[#171311]/35 to-transparent py-4"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-5 md:px-8 flex items-center justify-between gap-4">
          {/* Brand Crest & Wordmark */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative h-11 w-11 md:h-12 md:w-12 rounded-full bg-[#FCFCF7] p-0.5 ring-1 ring-[#A68966]/55 shadow-sm overflow-hidden transition-transform duration-500 group-hover:scale-105">
              <Image
                src={BRAND_CONTACT.logoPrimary}
                alt="The Ever After Alchemist crest logo"
                fill
                sizes="48px"
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-display text-[13px] md:text-[15px] tracking-[0.14em] transition-colors duration-300 ${
                  scrolled || !isHome ? "text-[#2D2926]" : "text-[#FCFCF7]"
                }`}
              >
                Ever After Alchemist
              </span>
              <span
                className={`text-[9px] uppercase tracking-[0.26em] mt-1 transition-colors duration-300 ${
                  scrolled || !isHome ? "text-[#A68966]" : "text-[#D7C7B2]"
                }`}
              >
                Tyler &amp; East Texas
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[12px] uppercase tracking-[0.15em] font-medium transition-colors duration-300 py-1 ${
                    scrolled || !isHome
                      ? active
                        ? "text-[#6B1A1A]"
                        : "text-[#2D2926]/80 hover:text-[#6B1A1A]"
                      : active
                      ? "text-[#F8F3EB]"
                      : "text-[#FCFCF7]/85 hover:text-[#FFFFFF]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                        scrolled || !isHome ? "bg-[#6B1A1A]" : "bg-[#C4A882]"
                      }`}
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/portal"
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] font-medium border transition-all duration-300 ${
                scrolled || !isHome
                  ? "border-[#A68966]/60 text-[#2D2926] hover:border-[#6B1A1A] hover:text-[#6B1A1A] bg-[#F8F3EB]/70"
                  : "border-[#FCFCF7]/40 text-[#FCFCF7] hover:bg-[#FCFCF7]/15 backdrop-blur-sm"
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              Client Portal
            </Link>
            <Link
              href="/reserve"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] font-semibold transition-all duration-300 shadow-[0_8px_20px_-8px_rgba(107,26,26,0.65)] hover:-translate-y-0.5"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              Reserve Your Date
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`xl:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border transition-colors ${
              scrolled || !isHome
                ? "border-[#DAD6CA] text-[#2D2926] bg-[#FCFCF7]"
                : "border-[#FCFCF7]/40 text-[#FCFCF7] bg-[#171311]/35 backdrop-blur-sm"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 xl:hidden"
          >
            <div
              className="absolute inset-0 bg-[#171311]/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 right-0 bottom-0 w-full max-w-[340px] bg-[#FCFCF7] border-l border-[#DAD6CA] flex flex-col justify-between p-6 shadow-2xl overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#E5DFD3]">
                  <span className="font-display text-sm tracking-[0.14em] text-[#2D2926]">
                    Ever After Alchemist
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation drawer"
                    className="h-9 w-9 rounded-full border border-[#DAD6CA] flex items-center justify-center text-[#2D2926]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col divide-y divide-[#E5DFD3]/70">
                  {NAV_LINKS.map((link) => {
                    const active = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`py-4 font-display text-base tracking-[0.12em] flex items-center justify-between ${
                          active ? "text-[#6B1A1A]" : "text-[#2D2926]"
                        }`}
                      >
                        {link.label}
                        <span className="text-xs text-[#A68966] font-sans">→</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 space-y-3 border-t border-[#E5DFD3]">
                <Link
                  href="/portal"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#A68966] bg-[#F8F3EB] text-[#2D2926] py-3 text-xs uppercase tracking-[0.16em] font-medium"
                >
                  <KeyRound className="h-4 w-4 text-[#A68966]" />
                  Client Keepsake Portal
                </Link>
                <Link
                  href="/reserve"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6B1A1A] text-[#FCFCF7] py-3.5 text-xs uppercase tracking-[0.16em] font-semibold"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Reserve Your Date
                </Link>
                <div className="pt-3 text-center text-xs text-[#5E5A56] space-y-1">
                  <p>{BRAND_CONTACT.email}</p>
                  <p>{BRAND_CONTACT.phoneDisplay}</p>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
