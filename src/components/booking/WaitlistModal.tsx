"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  CheckCircle2,
  Clock,
  Calendar,
  MapPin,
  Phone,
  Mail,
  User,
  Loader2,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { RENTAL_CATALOG, BRAND_CONTACT } from "@/data/catalog";
import { ATELIER_EASE } from "@/components/ui/MotionPrimitives";
import { submitInquiry } from "@/lib/clientApi";
import type { InquiryPayload } from "@/lib/types";

export interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackageId?: string;
  initialDate?: string;
}

const WAITLIST_PACKAGES = RENTAL_CATALOG.filter((item) => item.availability === "waitlist");

export function WaitlistModal({
  isOpen,
  onClose,
  initialPackageId,
  initialDate = "",
}: WaitlistModalProps) {
  const defaultPkg =
    WAITLIST_PACKAGES.find((p) => p.id === initialPackageId)?.id ??
    WAITLIST_PACKAGES[0]?.id ??
    "magic-mirror-booth";

  const [packageId, setPackageId] = useState<string>(defaultPkg);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState(initialDate);
  const [venue, setVenue] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const nextPkg =
        WAITLIST_PACKAGES.find((p) => p.id === initialPackageId)?.id ??
        WAITLIST_PACKAGES[0]?.id ??
        "magic-mirror-booth";
      setPackageId(nextPkg);
      if (initialDate) {
        setEventDate(initialDate);
      }
      setErrorMsg(null);
    }
  }, [isOpen, initialPackageId, initialDate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const selectedPackage = WAITLIST_PACKAGES.find((p) => p.id === packageId) ?? WAITLIST_PACKAGES[0];

  const handleClose = () => {
    onClose();
    window.setTimeout(() => {
      if (referenceId) {
        setReferenceId(null);
        setFullName("");
        setEmail("");
        setPhone("");
        setVenue("");
        setNotes("");
      }
      setErrorMsg(null);
    }, 280);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg("Please complete your full name, email address, and phone number.");
      return;
    }

    const payload: InquiryPayload = {
      type: "waitlist",
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      eventDate: eventDate.trim() || undefined,
      venue: venue.trim() || undefined,
      packageId,
      notes: notes.trim() || undefined,
    };

    setSubmitting(true);
    try {
      const data = await submitInquiry(payload);
      setReferenceId(data.referenceId);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to connect right now. Please try again or reach us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="waitlist-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#171311]/70 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.36, ease: ATELIER_EASE }}
            className="relative z-10 w-full max-w-[580px] max-h-[90vh] overflow-y-auto rounded-sm bg-[#FCFCF7] border border-[#DAD6CA] shadow-atelier-lg"
          >
            {/* Top accent line */}
            <div className="h-[3px] w-full bg-[#6B1A1A]" aria-hidden="true" />

            <div className="p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#7D6345] font-medium">
                    <Clock className="h-3.5 w-3.5 text-[#A68966]" aria-hidden="true" />
                    <span>Priority Waitlist</span>
                  </div>
                  <h2
                    id="waitlist-modal-title"
                    className="font-display text-xl sm:text-2xl text-[#2D2926] mt-2 leading-snug"
                  >
                    Returning Soon
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close waitlist modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DAD6CA] bg-[#F8F3EB] text-[#2D2926] hover:border-[#6B1A1A] hover:text-[#6B1A1A] transition-colors shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {referenceId ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: ATELIER_EASE }}
                  className="mt-6 rounded-sm border border-[#A68966]/50 bg-[#F8F3EB] p-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#6B1A1A] text-[#FCFCF7]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#7D6345] font-medium">
                    Waitlist Entry Confirmed
                  </p>
                  <h3 className="mt-1 font-display text-xl text-[#2D2926]">
                    You Are On The List
                  </h3>
                  <p className="mt-2 font-serif-editorial italic text-lg text-[#5E5A56]">
                    We will notify you 72 hours before {selectedPackage?.name ?? "this piece"} opens to the public calendar.
                  </p>

                  <div className="mt-5 inline-flex flex-col items-center rounded-sm border border-[#DAD6CA] bg-[#FCFCF7] px-6 py-3">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#5E5A56]">
                      Reference Number
                    </span>
                    <span className="font-mono-tabular text-lg font-medium text-[#6B1A1A] tracking-wider mt-0.5">
                      {referenceId}
                    </span>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-xs border-t border-[#DAD6CA] pt-4">
                    <div>
                      <dt className="uppercase tracking-[0.14em] text-[#7D6345]">Experience</dt>
                      <dd className="text-[#2D2926] font-medium mt-0.5">
                        {selectedPackage?.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.14em] text-[#7D6345]">Target Date</dt>
                      <dd className="font-mono-tabular text-[#2D2926] font-medium mt-0.5">
                        {eventDate || "Flexible / To be confirmed"}
                      </dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.14em] text-[#7D6345]">Confirmation Sent To</dt>
                      <dd className="text-[#2D2926] mt-0.5 truncate">{email}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.14em] text-[#7D6345]">Concierge Reply</dt>
                      <dd className="text-[#2D2926] mt-0.5">{BRAND_CONTACT.responseSla}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="rounded-sm bg-[#6B1A1A] px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-medium text-[#FCFCF7] hover:bg-[#4E1111] transition-colors"
                    >
                      Return to Page
                    </button>
                    <a
                      href="/reserve?package=forevermore-collection"
                      className="rounded-sm border border-[#A68966] bg-[#FCFCF7] px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-medium text-[#2D2926] hover:bg-[#E5DFD3] transition-colors"
                    >
                      Hold Forevermore Today
                    </a>
                  </div>
                </motion.div>
              ) : (
                <>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E5A56]">
                    Our Magic Mirror Photo Booth is currently undergoing concierge lighting and overlay refinements. Joining the Priority Waitlist costs nothing and provides 72-hour advance access before dates release publicly.
                  </p>

                  {/* Package selector */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {WAITLIST_PACKAGES.map((pkg) => {
                      const active = pkg.id === packageId;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setPackageId(pkg.id)}
                          className={`text-left rounded-sm border p-3.5 transition-all ${
                            active
                              ? "border-[#6B1A1A] bg-[#F6ECEC]/70"
                              : "border-[#DAD6CA] bg-[#F8F3EB]/60 hover:border-[#A68966]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.16em] font-medium text-[#6B1A1A]">
                              {pkg.category === "collection" ? "Full Suite" : "Mirror Only"}
                            </span>
                            {active && <Sparkles className="h-3.5 w-3.5 text-[#6B1A1A]" aria-hidden="true" />}
                          </div>
                          <p className="text-sm font-medium text-[#2D2926] mt-1">{pkg.name}</p>
                          <p className="font-mono-tabular text-xs text-[#5E5A56] mt-1">
                            From ${pkg.price4Hr} · 4 hrs / ${pkg.price8Hr} · 8 hrs
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="waitlist-fullName"
                        className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                      >
                        Full Name *
                      </label>
                      <div className="relative">
                        <User
                          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A68966]"
                          aria-hidden="true"
                        />
                        <input
                          id="waitlist-fullName"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Claire Bennett"
                          className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 pl-10 pr-3.5 py-2.5 text-sm text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="waitlist-email"
                          className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                        >
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail
                            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A68966]"
                            aria-hidden="true"
                          />
                          <input
                            id="waitlist-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="claire@example.com"
                            className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 pl-10 pr-3.5 py-2.5 text-sm text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="waitlist-phone"
                          className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone
                            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A68966]"
                            aria-hidden="true"
                          />
                          <input
                            id="waitlist-phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="(903) 555-0148"
                            className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 pl-10 pr-3.5 py-2.5 text-sm text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="waitlist-date"
                          className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                        >
                          Target Event Date
                        </label>
                        <div className="relative">
                          <Calendar
                            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A68966]"
                            aria-hidden="true"
                          />
                          <input
                            id="waitlist-date"
                            type="date"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 pl-10 pr-3.5 py-2.5 text-sm font-mono-tabular text-[#2D2926] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="waitlist-venue"
                          className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                        >
                          Venue / City
                        </label>
                        <div className="relative">
                          <MapPin
                            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A68966]"
                            aria-hidden="true"
                          />
                          <input
                            id="waitlist-venue"
                            type="text"
                            value={venue}
                            onChange={(e) => setVenue(e.target.value)}
                            placeholder="The Villa Tyler · Tyler, TX"
                            className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 pl-10 pr-3.5 py-2.5 text-sm text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-notes"
                        className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5A56] font-medium mb-1.5"
                      >
                        Optional Notes
                      </label>
                      <textarea
                        id="waitlist-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share whether you are also interested in reserving The Forevermore Collection now."
                        className="w-full rounded-sm border border-[#DAD6CA] bg-[#F2F0E9]/60 px-3.5 py-2.5 text-sm text-[#2D2926] placeholder:text-[#7E776E] focus:border-[#6B1A1A] focus:bg-[#FCFCF7] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-sm border border-[#6B1A1A]/40 bg-[#F6ECEC] px-3.5 py-2.5 text-xs text-[#4E1111]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#6B1A1A]" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#DAD6CA]">
                      <p className="text-[11px] text-[#5E5A56]">
                        Zero obligation. Reply within 24 hours from {BRAND_CONTACT.email}.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#6B1A1A] px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#FCFCF7] hover:bg-[#4E1111] disabled:opacity-60 transition-colors shrink-0"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Saving Spot</span>
                          </>
                        ) : (
                          <span>Join Priority Waitlist</span>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
