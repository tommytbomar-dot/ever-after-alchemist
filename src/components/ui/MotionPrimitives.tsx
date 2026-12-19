"use client";

import React from "react";
import { motion } from "framer-motion";

export const ATELIER_EASE = [0.22, 1, 0.36, 1] as const;

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  y = 22,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: ATELIER_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function EyebrowLabel({
  children,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`h-[1px] w-7 ${light ? "bg-[#C4A882]/70" : "bg-[#A68966]/75"}`}
        aria-hidden="true"
      />
      <span
        className={`text-[11px] uppercase tracking-[0.26em] font-medium ${
          light ? "text-[#D7C7B2]" : "text-[#A68966]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

export function BrassDivider({ className = "" }: { className?: string }) {
  return <div className={`brass-rule w-full ${className}`} aria-hidden="true" />;
}
