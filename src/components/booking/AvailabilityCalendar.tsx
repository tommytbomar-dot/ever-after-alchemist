"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays, Loader2 } from "lucide-react";
import { BASE_BOOKED_DATES } from "@/data/catalog";
import { fetchAvailability } from "@/lib/clientApi";

type DayStatus = "available" | "held" | "booked";

export interface AvailabilityCalendarProps {
  selectedDate: string;
  onSelectDate: (isoDate: string) => void;
  className?: string;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function toMonthKey(year: number, monthIndex: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseInitialMonth(selectedDate: string): { year: number; monthIndex: number } {
  if (/^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) {
    const [y, m] = selectedDate.split("-").map(Number);
    if (y >= 2025 && m >= 1 && m <= 12) {
      return { year: y, monthIndex: m - 1 };
    }
  }
  const now = new Date();
  return { year: now.getFullYear(), monthIndex: now.getMonth() };
}

function formatReadableDate(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function AvailabilityCalendar({
  selectedDate,
  onSelectDate,
  className = "",
}: AvailabilityCalendarProps) {
  const [view, setView] = useState<{ year: number; monthIndex: number }>(() =>
    parseInitialMonth(selectedDate)
  );
  const [statusMap, setStatusMap] = useState<Record<string, DayStatus>>(() => ({
    ...BASE_BOOKED_DATES,
  }));
  const [loading, setLoading] = useState(false);
  const [sourceLabel, setSourceLabel] = useState<"live" | "baseline">("baseline");

  const monthKey = toMonthKey(view.year, view.monthIndex);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const controller = new AbortController();

    fetchAvailability(monthKey, controller.signal)
      .then((data) => {
        if (!active) return;

        const nextMap: Record<string, DayStatus> = { ...BASE_BOOKED_DATES };

        if (data.dates && typeof data.dates === "object") {
          for (const [dateStr, rawStatus] of Object.entries(data.dates)) {
            if (rawStatus === "booked") nextMap[dateStr] = "booked";
            else if (rawStatus === "held") nextMap[dateStr] = "held";
          }
        }

        setStatusMap(nextMap);
        setSourceLabel("live");
      })
      .catch((err) => {
        if (!active || (err instanceof DOMException && err.name === "AbortError")) return;
        setStatusMap({ ...BASE_BOOKED_DATES });
        setSourceLabel("baseline");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [monthKey]);

  const todayIso = useMemo(() => {
    const now = new Date();
    return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const cells = useMemo(() => {
    const firstWeekday = new Date(view.year, view.monthIndex, 1).getDay();
    const daysInMonth = new Date(view.year, view.monthIndex + 1, 0).getDate();
    const items: Array<{ day: number | null; iso?: string }> = [];

    for (let i = 0; i < firstWeekday; i += 1) {
      items.push({ day: null });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      items.push({ day: d, iso: toIsoDate(view.year, view.monthIndex, d) });
    }
    return items;
  }, [view.year, view.monthIndex]);

  const goPrevMonth = () => {
    setView((prev) =>
      prev.monthIndex === 0
        ? { year: prev.year - 1, monthIndex: 11 }
        : { year: prev.year, monthIndex: prev.monthIndex - 1 }
    );
  };

  const goNextMonth = () => {
    setView((prev) =>
      prev.monthIndex === 11
        ? { year: prev.year + 1, monthIndex: 0 }
        : { year: prev.year, monthIndex: prev.monthIndex + 1 }
    );
  };

  const monthStats = useMemo(() => {
    let booked = 0;
    let held = 0;
    for (const c of cells) {
      if (!c.iso) continue;
      if (statusMap[c.iso] === "booked") booked += 1;
      else if (statusMap[c.iso] === "held") held += 1;
    }
    return { booked, held };
  }, [cells, statusMap]);

  return (
    <div
      className={`rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] p-4 sm:p-6 shadow-atelier ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#DAD6CA]">
        <div>
          <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345] flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-[#A68966]" aria-hidden="true" />
            <span>
              {sourceLabel === "live" ? "Live Calendar Status" : "Atelier Schedule"}
            </span>
          </p>
          <h3 className="font-display text-lg sm:text-xl text-[#2D2926] mt-0.5">
            {MONTH_NAMES[view.monthIndex]} {view.year}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {loading && (
            <Loader2
              className="h-4 w-4 animate-spin text-[#A68966]"
              aria-label="Refreshing availability"
            />
          )}
          <button
            type="button"
            onClick={goPrevMonth}
            aria-label="Previous month"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#DAD6CA] bg-[#F8F3EB] text-[#2D2926] hover:border-[#6B1A1A] hover:text-[#6B1A1A] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNextMonth}
            aria-label="Next month"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#DAD6CA] bg-[#F8F3EB] text-[#2D2926] hover:border-[#6B1A1A] hover:text-[#6B1A1A] transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mt-4 mb-2" role="row">
        {WEEKDAYS.map((wd) => (
          <div
            key={wd}
            className="text-center font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#5E5A56] py-1"
          >
            {wd}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-1.5" role="grid" aria-label="Event date availability">
        {cells.map((cell, idx) => {
          if (!cell.day || !cell.iso) {
            return <div key={`empty-${idx}`} className="aspect-square" aria-hidden="true" />;
          }

          const iso = cell.iso;
          const isPast = iso < todayIso;
          const rawStatus: DayStatus = statusMap[iso] ?? "available";
          const isUnavailable = isPast || rawStatus === "booked" || rawStatus === "held";
          const isSelected = selectedDate === iso;

          let cellClasses =
            "bg-[#F8F3EB] border-[#DAD6CA] text-[#2D2926] hover:border-[#A68966] hover:bg-[#EFE9DC]";
          let statusAria = "Available";

          if (isPast) {
            cellClasses =
              "bg-[#F2F0E9]/60 border-transparent text-[#9B958C] cursor-not-allowed";
            statusAria = "Past date";
          } else if (rawStatus === "booked") {
            cellClasses =
              "bg-[#6B1A1A]/12 border-[#6B1A1A]/35 text-[#6B1A1A] cursor-not-allowed line-through decoration-[#6B1A1A]/60";
            statusAria = "Booked";
          } else if (rawStatus === "held") {
            cellClasses =
              "bg-[#C4A882]/22 border-[#A68966]/55 text-[#5D4931] cursor-not-allowed";
            statusAria = "Held";
          }

          if (isSelected) {
            cellClasses =
              "bg-[#6B1A1A] border-[#6B1A1A] text-[#FCFCF7] shadow-sm ring-1 ring-[#A68966] ring-offset-1 ring-offset-[#FCFCF7]";
            statusAria = "Selected";
          }

          return (
            <button
              key={iso}
              type="button"
              disabled={isUnavailable}
              onClick={() => onSelectDate(iso)}
              aria-pressed={isSelected}
              aria-label={`${formatReadableDate(iso)} — ${statusAria}`}
              className={`relative aspect-square rounded-sm border flex flex-col items-center justify-center transition-all text-xs sm:text-sm font-mono-tabular ${cellClasses}`}
            >
              <span className="leading-none">{cell.day}</span>
              {!isPast && !isSelected && rawStatus === "available" && (
                <span
                  className="mt-1 h-1 w-1 rounded-full bg-[#A68966]/70"
                  aria-hidden="true"
                />
              )}
              {!isPast && !isSelected && rawStatus === "held" && (
                <span
                  className="mt-1 h-1.5 w-1.5 rounded-full bg-[#A68966]"
                  aria-hidden="true"
                />
              )}
              {!isPast && !isSelected && rawStatus === "booked" && (
                <span
                  className="mt-1 h-1.5 w-1.5 rounded-full bg-[#6B1A1A]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend & Monthly summary */}
      <div className="mt-5 pt-4 border-t border-[#DAD6CA] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#5E5A56]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-[2px] border border-[#DAD6CA] bg-[#F8F3EB]" aria-hidden="true" />
            Available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-[2px] border border-[#A68966]/60 bg-[#C4A882]/30" aria-hidden="true" />
            Held ({monthStats.held})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-[2px] border border-[#6B1A1A]/40 bg-[#6B1A1A]/15" aria-hidden="true" />
            Booked ({monthStats.booked})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-[2px] bg-[#6B1A1A]" aria-hidden="true" />
            Selected
          </span>
        </div>

        <span className="text-[11px] italic font-serif-editorial text-[#5E5A56]">
          Written confirmation within 24 hours
        </span>
      </div>

      {selectedDate && (
        <div className="mt-3 rounded-sm border border-[#A68966]/45 bg-[#F8F3EB] px-3.5 py-2.5 flex items-center justify-between gap-3">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#7D6345] font-medium">
            Selected Date
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#2D2926]">
            {formatReadableDate(selectedDate)}
          </span>
        </div>
      )}
    </div>
  );
}
