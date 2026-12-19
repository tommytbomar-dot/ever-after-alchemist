"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send, AlertCircle } from "lucide-react";
import { BRAND_CONTACT, TRAVEL_ZONES } from "@/data/catalog";
import { submitInquiry } from "@/lib/clientApi";
import type { InquiryPayload } from "@/lib/types";

interface PlannerFormState {
  fullName: string;
  studioName: string;
  email: string;
  phone: string;
  travelZoneId: string;
  venue: string;
  typicalGuestCount: string;
  notes: string;
}

const INITIAL_STATE: PlannerFormState = {
  fullName: "",
  studioName: "",
  email: "",
  phone: "",
  travelZoneId: "zone-1",
  venue: "",
  typicalGuestCount: "100–250 guests",
  notes: "",
};

export function PlannerPartnerForm() {
  const [form, setForm] = useState<PlannerFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof PlannerFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const updateField = <K extends keyof PlannerFormState>(
    field: K,
    value: PlannerFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof PlannerFormState, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Please enter your name.";
    }
    if (!form.studioName.trim()) {
      nextErrors.studioName = "Please share your planning studio or venue name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a reachable phone number.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError(null);

    const payload: InquiryPayload = {
      type: "planner-partner",
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      venue: form.venue.trim() || form.studioName.trim(),
      travelZoneId: form.travelZoneId,
      guestCount: form.typicalGuestCount,
      notes: [
        `Studio / Venue: ${form.studioName.trim()}`,
        form.notes.trim() ? `Collaboration Notes: ${form.notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join(" | "),
    };

    try {
      const data = await submitInquiry(payload);
      setSubmittedRef(data.referenceId);
      setForm(INITIAL_STATE);
    } catch {
      setSubmitError(
        `We could not reach our online ledger right now. Please write directly to ${BRAND_CONTACT.email} with the subject "Partner Inquiry" and we will reply within 24 hours.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="bg-[#FCFCF7] border border-[#A68966] p-8 md:p-10 space-y-5">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F6ECEC] text-[#6B1A1A]">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <div className="space-y-2">
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#7D6345]">
            Partnership Inquiry Received · {submittedRef}
          </p>
          <h3 className="font-display text-2xl md:text-3xl text-[#2D2926]">
            Thank You for Reaching Out
          </h3>
          <p className="text-[15px] text-[#5E5A56] leading-relaxed max-w-xl">
            Our East Texas concierge reviews every venue and planner
            introduction personally. Expect a written reply with placement spec
            sheets, 48-hour courtesy soft-hold details, and preferred partner
            terms within 24 hours.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="inline-flex items-center gap-2 rounded-[2px] border border-[#A68966] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#2D2926] hover:border-[#6B1A1A] hover:text-[#6B1A1A] transition-colors cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FCFCF7] border border-[#DAD6CA] p-6 md:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="partner-name"
            className="block font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#2D2926]"
          >
            Your Name <span className="text-[#6B1A1A]">*</span>
          </label>
          <input
            id="partner-name"
            type="text"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="Hannah Reynolds"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "partner-name-error" : undefined}
            className="w-full h-12 px-4 bg-[#F8F3EB]/60 border border-[#DAD6CA] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] rounded-[2px] text-[15px] text-[#2D2926] placeholder:text-[#5E5A56]/60 outline-none transition-colors"
          />
          {errors.fullName && (
            <p
              id="partner-name-error"
              className="text-xs text-[#6B1A1A]"
              role="alert"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Studio / Venue Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="partner-studio"
            className="block font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#2D2926]"
          >
            Studio or Venue Name <span className="text-[#6B1A1A]">*</span>
          </label>
          <input
            id="partner-studio"
            type="text"
            value={form.studioName}
            onChange={(e) => updateField("studioName", e.target.value)}
            placeholder="Rose & Pine Event Planning"
            aria-invalid={Boolean(errors.studioName)}
            aria-describedby={
              errors.studioName ? "partner-studio-error" : undefined
            }
            className="w-full h-12 px-4 bg-[#F8F3EB]/60 border border-[#DAD6CA] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] rounded-[2px] text-[15px] text-[#2D2926] placeholder:text-[#5E5A56]/60 outline-none transition-colors"
          />
          {errors.studioName && (
            <p
              id="partner-studio-error"
              className="text-xs text-[#6B1A1A]"
              role="alert"
            >
              {errors.studioName}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="partner-email"
            className="block font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#2D2926]"
          >
            Work Email <span className="text-[#6B1A1A]">*</span>
          </label>
          <input
            id="partner-email"
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="hello@yourstudio.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "partner-email-error" : undefined}
            className="w-full h-12 px-4 bg-[#F8F3EB]/60 border border-[#DAD6CA] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] rounded-[2px] text-[15px] text-[#2D2926] placeholder:text-[#5E5A56]/60 outline-none transition-colors"
          />
          {errors.email && (
            <p
              id="partner-email-error"
              className="text-xs text-[#6B1A1A]"
              role="alert"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label
            htmlFor="partner-phone"
            className="block font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#2D2926]"
          >
            Phone Number <span className="text-[#6B1A1A]">*</span>
          </label>
          <input
            id="partner-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="(903) 555-0148"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "partner-phone-error" : undefined}
            className="w-full h-12 px-4 bg-[#F8F3EB]/60 border border-[#DAD6CA] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] rounded-[2px] text-[15px] text-[#2D2926] placeholder:text-[#5E5A56]/60 outline-none transition-colors"
          />
          {errors.phone && (
            <p
              id="partner-phone-error"
              className="text-xs text-[#6B1A1A]"
              role="alert"
            >
              {errors.phone}
            </p>
          )}
        </div>

        {/* Primary Service Zone */}
        <div className="space-y-1.5">
          <label
            htmlFor="partner-zone"
            className="block font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#2D2926]"
          >
            Primary Travel Zone
          </label>
          <select
            id="partner-zone"
            value={form.travelZoneId}
            onChange={(e) => updateField("travelZoneId", e.target.value)}
            className="w-full h-12 px-4 bg-[#F8F3EB]/60 border border-[#DAD6CA] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] rounded-[2px] text-[15px] text-[#2D2926] outline-none transition-colors"
          >
            {TRAVEL_ZONES.map((zone) => (
              <option key={zone.id} value={zone.id}>
                {zone.label} ({zone.driveTime})
              </option>
            ))}
          </select>
        </div>

        {/* Typical Guest Count */}
        <div className="space-y-1.5">
          <label
            htmlFor="partner-guests"
            className="block font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#2D2926]"
          >
            Typical Celebration Size
          </label>
          <select
            id="partner-guests"
            value={form.typicalGuestCount}
            onChange={(e) => updateField("typicalGuestCount", e.target.value)}
            className="w-full h-12 px-4 bg-[#F8F3EB]/60 border border-[#DAD6CA] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] rounded-[2px] text-[15px] text-[#2D2926] outline-none transition-colors"
          >
            <option value="Under 100 guests">Intimate (Under 100 guests)</option>
            <option value="100–250 guests">Estate Standard (100–250 guests)</option>
            <option value="250–450+ guests">Grand Celebration (250–450+ guests)</option>
            <option value="Galas & Corporate">Galas &amp; Corporate Events</option>
          </select>
        </div>
      </div>

      {/* Primary Venue / Region */}
      <div className="space-y-1.5">
        <label
          htmlFor="partner-venue"
          className="block font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#2D2926]"
        >
          Frequent Venues or Upcoming Dates
        </label>
        <input
          id="partner-venue"
          type="text"
          value={form.venue}
          onChange={(e) => updateField("venue", e.target.value)}
          placeholder="e.g., The Villa Tyler, Kiepersol, Autumn 2027 styled shoot"
          className="w-full h-12 px-4 bg-[#F8F3EB]/60 border border-[#DAD6CA] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] rounded-[2px] text-[15px] text-[#2D2926] placeholder:text-[#5E5A56]/60 outline-none transition-colors"
        />
      </div>

      {/* Notes */}
      <div className="space-y-1.5">
        <label
          htmlFor="partner-notes"
          className="block font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#2D2926]"
        >
          How Can We Support Your Couples?
        </label>
        <textarea
          id="partner-notes"
          rows={4}
          value={form.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          placeholder="Tell us about your upcoming wedding season, styled editorial collaborations, COI documentation needs, or preferred vendor list opportunities..."
          className="w-full p-4 bg-[#F8F3EB]/60 border border-[#DAD6CA] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] rounded-[2px] text-[15px] text-[#2D2926] placeholder:text-[#5E5A56]/60 outline-none transition-colors resize-y"
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 bg-[#F6ECEC] border border-[#6B1A1A]/35 p-4 text-sm text-[#4E1111]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#6B1A1A]" />
          <p>{submitError}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#DAD6CA]">
        <p className="inline-flex items-center gap-2 text-xs text-[#5E5A56]">
          <Mail className="h-3.5 w-3.5 text-[#A68966]" strokeWidth={1.5} />
          Direct line:{" "}
          <a
            href={`mailto:${BRAND_CONTACT.email}`}
            className="text-[#2D2926] underline decoration-[#A68966]/70 underline-offset-4 hover:text-[#6B1A1A]"
          >
            {BRAND_CONTACT.email}
          </a>
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#6B1A1A] hover:bg-[#4E1111] disabled:opacity-55 disabled:cursor-not-allowed text-[#FCFCF7] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" strokeWidth={1.6} />
          {submitting ? "Sending Inquiry..." : "Request Partner Guide"}
        </button>
      </div>
    </form>
  );
}
