import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone, ShieldCheck } from "lucide-react";
import { BRAND_CONTACT } from "@/data/catalog";
import { BrassDivider, EyebrowLabel } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Rental & Cancellation Policy",
  description:
    "Complete rental terms, 50% nonrefundable retainer, 14-day balance, 7-day release, free rescheduling, outdoor weather safety, and East Texas delivery policies.",
};

interface PolicySection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

const POLICY_SECTIONS: PolicySection[] = [
  {
    id: "reservation-and-booking",
    number: "01",
    title: "Reservation & Booking",
    paragraphs: [
      "A quote, estimate, message exchange, or online inquiry does not reserve an event date or place a hold on rental inventory. Availability remains open to other clients until a booking is formally confirmed.",
      "Your reservation becomes official only upon completion of all three of the following requirements:",
    ],
    bullets: [
      "Written booking confirmation issued by The Ever After Alchemist;",
      "Your acceptance of this Rental & Cancellation Policy and the applicable rental agreement; and",
      "Receipt of the required 50% nonrefundable reservation retainer calculated from the quoted rental total.",
    ],
  },
  {
    id: "nonrefundable-retainer",
    number: "02",
    title: "50% Nonrefundable Retainer",
    paragraphs: [
      "To secure your event date, equipment, and concierge delivery window, a 50% nonrefundable reservation retainer is due upon booking. This retainer removes your selected pieces from circulation for your celebration date and is credited in full toward your total rental balance.",
      "Except where explicitly stated otherwise under Company Cancellation or approved rescheduling, reservation retainers are strictly nonrefundable.",
    ],
  },
  {
    id: "remaining-balance",
    number: "03",
    title: "Remaining Balance & 7-Day Release",
    paragraphs: [
      "The remaining 50% balance of your rental total is due no later than 14 calendar days prior to your scheduled event date. Friendly courtesy reminders are sent ahead of the due date so planning remains effortless.",
    ],
    bullets: [
      "There is no separate late fee charged for a brief delay between day 14 and day 8.",
      "If the remaining balance remains unpaid at 7 calendar days prior to your event date, The Ever After Alchemist reserves the right to cancel the reservation and release all reserved equipment to other clients.",
      "In the event of cancellation for nonpayment at the 7-day threshold, the 50% reservation retainer is forfeited.",
    ],
  },
  {
    id: "customer-cancellations",
    number: "04",
    title: "Customer Cancellations",
    paragraphs: [
      "All customer cancellation requests must be submitted in writing to events@everafteralchemist.com. The effective date of cancellation is the calendar date written notice is received by our team.",
    ],
    bullets: [
      "More than 14 calendar days before the event: The 50% reservation retainer remains nonrefundable. Any additional amounts already paid above the retainer will be refunded, less any disclosed, nonrefundable third-party fees already incurred.",
      "14 calendar days or fewer before the event: All payments made are strictly nonrefundable, and the full remaining balance remains due as scheduled.",
    ],
  },
  {
    id: "rescheduling",
    number: "05",
    title: "One Free Rescheduling (Within 12 Months)",
    paragraphs: [
      "We understand that life and venue schedules can shift. Clients receive one complimentary rescheduling request per confirmed reservation under the following conditions:",
    ],
    bullets: [
      "The request must be submitted in writing at least 14 calendar days prior to the original event date.",
      "The new event date is subject to equipment and crew availability and must fall within 12 months of the original event date.",
      "Your original 50% reservation retainer transfers cleanly to the rescheduled date.",
      "If the updated date or collection carries a higher rental rate, the client is responsible for the difference. If the updated total is lower, the difference is not refunded as cash.",
    ],
  },
  {
    id: "weather-and-outdoor-safety",
    number: "06",
    title: "Weather & Outdoor Safety",
    paragraphs: [
      "Our cream vintage telephone booth and tabletop audio guestbook photograph gracefully outdoors when thoughtfully sheltered. For every outdoor installation, the client and venue must provide a safe, level, dry surface together with reliable protection from direct sun, rain, and wind.",
      "Guest, crew, and heirloom equipment safety always governs placement decisions. The Ever After Alchemist reserves the right, in its sole safety judgment, to relocate items indoors or beneath approved cover, postpone setup, or cancel outdoor placement during any of the following conditions:",
    ],
    bullets: [
      "Lightning, severe thunderstorms, hail, or approaching electrical weather;",
      "Unsafe wind gusts capable of destabilizing architectural panels or signage;",
      "Standing water, flooding, mud, or soft, unstable ground conditions; or",
      "Extreme temperatures or harsh conditions that pose a risk to guests, staff, or hardware.",
    ],
  },
  {
    id: "company-cancellation",
    number: "07",
    title: "Cancellation by Ever After Alchemist",
    paragraphs: [
      "In the rare event that The Ever After Alchemist must cancel a confirmed reservation due to unforeseen emergencies, sudden equipment failure, or unavoidable safety concerns, we will make reasonable efforts to provide a comparable replacement piece or an alternative event date.",
      "If neither a comparable replacement nor a rescheduled date is available or accepted, our sole liability is limited to a full refund of all amounts actually paid for the affected rental item. The Ever After Alchemist is not liable for indirect, incidental, or consequential damages.",
    ],
  },
  {
    id: "no-show-and-venue-access",
    number: "08",
    title: "No-Show & Venue Access",
    paragraphs: [
      "Smooth installation depends on timely site access. Clients are responsible for confirming accurate venue access details prior to event day so our crew can load in quietly before guests arrive.",
    ],
    bullets: [
      "Required details include gate codes, parking and load-in instructions, exact setup windows, stairs or elevator clearances, and access to reliable electrical power where lighting or signage is included.",
      "If our team is denied access, encounters an unsafe or unready setup space, or is unable to reach the client or designated venue contact upon arrival, resulting delays may reduce active rental time without refund.",
      "If the event is canceled on-site, abandoned, or treated as a no-show without advance written notice, all fees remain nonrefundable and the remaining balance stays due.",
    ],
  },
  {
    id: "overtime-and-extended-hours",
    number: "09",
    title: "Overtime & Extended Hours",
    paragraphs: [
      "Active rental coverage begins and ends at the scheduled hours confirmed on your booking summary. Extra coverage may be reserved in advance at $95 per hour so cocktail hour, dinner, dancing, and your grand exit are never rushed.",
      "Unscheduled day-of overtime requested on-site is subject to crew availability and prior confirmation before the scheduled closing hour, and is billed at $95 per hour (or the prorated terms reflected in your final rental agreement).",
    ],
  },
  {
    id: "damage-and-security-deposits",
    number: "10",
    title: "Damage & Security Deposits",
    paragraphs: [
      "Where required for a specific reservation, any refundable security or damage deposit will be disclosed plainly in your written quote before booking confirmation.",
    ],
    bullets: [
      "Ordinary wear and tear from respectful event use is always excluded from damage deductions.",
      "Following post-event return and studio inspection, any refundable deposit is returned within 5 to 7 business days.",
      "Documented repair or replacement costs for loss, theft, water exposure, vandalism, or damage beyond ordinary wear and tear may be deducted from the deposit or invoiced to the client where costs exceed the deposit amount.",
    ],
  },
  {
    id: "delivery-setup-and-pickup",
    number: "11",
    title: "Delivery, Setup & Pickup",
    paragraphs: [
      "White-glove delivery, level placement, styling curation, lighting calibration, and teardown pickup are included at no additional fee within our standard East Texas service area (Zone 1: Tyler, Bullard, Lindale, Arp, Whitehouse, and Flint).",
      "For venues outside Zone 1 — including Longview, Canton, Jacksonville, Athens, Palestine, Dallas–Fort Worth, and destination celebrations — any applicable flat travel fee is disclosed clearly inside your written quote before confirmation.",
    ],
  },
  {
    id: "payment-processing-and-sales-tax",
    number: "12",
    title: "Payment Processing Fee & Sales Tax",
    paragraphs: [
      "The Ever After Alchemist believes luxury hospitality should feel straightforward from first quote to final invoice.",
    ],
    bullets: [
      "$0 payment processing fee: We do not charge a separate payment processing fee on standard retainers or remaining balance payments.",
      "Texas sales tax: Applicable Texas state and local sales tax is added to invoices unless a valid Texas sales tax exemption certificate is submitted in writing prior to final invoicing.",
    ],
  },
];

const AT_A_GLANCE = [
  { label: "Reservation Retainer", value: "50% Nonrefundable" },
  { label: "Remaining Balance", value: "Due 14 Days Prior" },
  { label: "Free Reschedule", value: "1× Within 12 Months" },
  { label: "Processing Fee", value: "$0 on All Invoices" },
] as const;

export default function RentalPolicyPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#F8F3EB] border-b border-[#DAD6CA] pt-32 pb-14 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="max-w-3xl space-y-4">
            <EyebrowLabel>Client Care &amp; Legal Terms</EyebrowLabel>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] text-[#2D2926] leading-[1.08] tracking-[0.06em]">
              Rental &amp; Cancellation Policy
            </h1>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#7D6345]">
              Last Updated: August 13, 2026 · Clean Editorial Edition: December
              19, 2026
            </p>
            <p className="text-[15.5px] text-[#5E5A56] leading-relaxed max-w-[64ch]">
              Written plainly so couples, planners, and venue directors know
              exactly how reservations, retainers, rescheduling, weather
              contingencies, delivery, and deposits are handled by{" "}
              {BRAND_CONTACT.name}.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {AT_A_GLANCE.map((item) => (
              <div
                key={item.label}
                className="bg-[#FCFCF7] border border-[#DAD6CA] p-4 sm:p-5 space-y-1"
              >
                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#7D6345]">
                  {item.label}
                </p>
                <p className="font-display text-base sm:text-lg text-[#2D2926]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content with Sticky Desktop Table of Contents */}
      <section className="bg-[#FCFCF7] py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Desktop TOC */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="bg-[#F8F3EB] border border-[#DAD6CA] p-6">
                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345] mb-4">
                  Policy Directory · 12 Sections
                </p>
                <nav
                  aria-label="Rental policy sections"
                  className="space-y-1.5"
                >
                  {POLICY_SECTIONS.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-baseline gap-2.5 py-1 text-sm text-[#5E5A56] hover:text-[#6B1A1A] transition-colors"
                    >
                      <span className="font-mono-tabular text-[10px] text-[#7D6345] shrink-0">
                        {section.number}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="border border-[#DAD6CA] bg-[#FCFCF7] p-6 space-y-3 text-sm">
                <div className="flex items-center gap-2 text-[#6B1A1A]">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em]">
                    Questions Before Signing?
                  </span>
                </div>
                <p className="text-[#5E5A56] leading-relaxed">
                  Reach our Tyler concierge team for written clarification on
                  any clause before submitting your retainer.
                </p>
                <div className="space-y-1.5 pt-1 text-xs">
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    className="flex items-center gap-2 text-[#2D2926] hover:text-[#6B1A1A]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#A68966]" />
                    <span>{BRAND_CONTACT.email}</span>
                  </a>
                  <a
                    href={BRAND_CONTACT.phoneHref}
                    className="flex items-center gap-2 text-[#2D2926] hover:text-[#6B1A1A] font-mono-tabular"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#A68966]" />
                    <span>{BRAND_CONTACT.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Prose Sections */}
            <article className="lg:col-span-8 max-w-[740px] divide-y divide-[#DAD6CA]">
              {POLICY_SECTIONS.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 py-9 first:pt-0 space-y-4"
                >
                  <div className="space-y-1.5">
                    <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#7D6345]">
                      Section {section.number}
                    </span>
                    <h2 className="font-display text-2xl sm:text-[26px] text-[#2D2926] leading-snug">
                      {section.title}
                    </h2>
                  </div>

                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[15.5px] leading-[1.72] text-[#2D2926]/88"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2.5 pt-1 pl-5 list-disc marker:text-[#A68966]">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="text-[15px] leading-[1.68] text-[#5E5A56] pl-1"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Governing Law & Related Policies */}
              <div className="pt-10 space-y-6">
                <p className="text-sm text-[#5E5A56] leading-relaxed">
                  This Rental &amp; Cancellation Policy operates alongside our
                  Terms &amp; Conditions and Privacy Policy and is governed by
                  the laws of the State of Texas. All written notices should be
                  directed to{" "}
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    className="text-[#6B1A1A] underline decoration-[#A68966]/70 underline-offset-4"
                  >
                    {BRAND_CONTACT.email}
                  </a>
                  .
                </p>

                <BrassDivider />

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/reserve"
                    className="inline-flex items-center gap-2 rounded-[2px] bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                  >
                    Reserve Your Date
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                  <Link
                    href="/terms"
                    className="inline-flex items-center gap-2 rounded-[2px] border border-[#DAD6CA] hover:border-[#6B1A1A] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#2D2926] hover:text-[#6B1A1A] transition-colors"
                  >
                    Terms &amp; Conditions
                  </Link>
                  <Link
                    href="/privacy-policy"
                    className="inline-flex items-center gap-2 rounded-[2px] border border-[#DAD6CA] hover:border-[#6B1A1A] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#2D2926] hover:text-[#6B1A1A] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
