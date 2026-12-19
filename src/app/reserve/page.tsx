import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck, Clock, Sparkles } from "lucide-react";
import { EyebrowLabel } from "@/components/ui/MotionPrimitives";
import { ReservationWizard } from "@/components/booking/ReservationWizard";

export const metadata: Metadata = {
  title: "Reserve Your Date & Check Live Availability",
  description:
    "Check open wedding and event dates across Tyler and East Texas, review your transparent 50% retainer estimate, and request a reservation hold with The Ever After Alchemist.",
};

function ReserveFallback() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-6">
        <div className="h-20 rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/70 animate-pulse" />
        <div className="h-[420px] rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/70 animate-pulse" />
        <div className="h-64 rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/70 animate-pulse" />
      </div>
      <div className="lg:col-span-4">
        <div className="h-[420px] rounded-sm border border-[#DAD6CA] bg-[#171311]/90 animate-pulse" />
      </div>
    </div>
  );
}

export default function ReservePage() {
  return (
    <div className="bg-[#FCFCF7] pt-24 sm:pt-28 pb-20">
      <section className="mx-auto max-w-[1380px] px-5 md:px-8">
        <div className="pb-10 mb-10 border-b border-[#DAD6CA] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[700px]">
            <EyebrowLabel>Date Check &amp; Reservation Request</EyebrowLabel>
            <h1 className="font-display text-4xl sm:text-5xl text-[#2D2926] mt-3 leading-[1.08]">
              Request Your Celebration Date
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5E5A56]">
              Select an open date, confirm your collection and East Texas venue details, and submit your request. No payment is collected today — our concierge responds in writing within 24 hours with your official agreement.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#5E5A56] shrink-0 print:hidden">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#A68966]" aria-hidden="true" />
              $0 Processing Fee
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#A68966]" aria-hidden="true" />
              24-Hour Reply
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#A68966]" aria-hidden="true" />
              50% Retainer Split
            </span>
          </div>
        </div>

        <Suspense fallback={<ReserveFallback />}>
          <ReservationWizard />
        </Suspense>
      </section>
    </div>
  );
}
