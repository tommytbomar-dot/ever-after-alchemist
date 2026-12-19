import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone, Scale } from "lucide-react";
import { BRAND_CONTACT } from "@/data/catalog";
import { BrassDivider, EyebrowLabel } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Website terms, rental agreement incorporation, equipment care expectations, intellectual property, liability limitations, and Texas governing law for The Ever After Alchemist.",
};

interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance-of-terms",
    number: "01",
    title: "Acceptance of Terms",
    paragraphs: [
      "Welcome to The Ever After Alchemist. By browsing this website, requesting a quote, joining our Priority Waitlist, accessing the Client Keepsake Portal, or reserving rental equipment, you agree to be bound by these Terms & Conditions, together with our Rental & Cancellation Policy and Privacy Policy.",
      "If you do not agree with any provision of these terms, please refrain from using this website or submitting a reservation inquiry.",
    ],
  },
  {
    id: "services-and-availability",
    number: "02",
    title: "Services, Pricing & Waitlist Items",
    paragraphs: [
      "The Ever After Alchemist provides curated luxury event rentals — including our cream vintage British telephone booth, vintage rotary audio guestbook, and heirloom keepsakes — throughout Tyler and East Texas. Certain collections, such as the Magic Mirror Photo Booth and The Ever After Experience, may be marked as Priority Waitlist while studio refinements are underway.",
      "All published prices, durations, and travel zone estimates are subject to verification and formal written confirmation. Inquiries and online quotes do not lock event dates or guarantee inventory until accompanied by written confirmation, accepted agreements, and receipt of the 50% nonrefundable retainer.",
    ],
  },
  {
    id: "incorporated-rental-policy",
    number: "03",
    title: "Rental Agreement & Payment Terms",
    paragraphs: [
      "All confirmed reservations are governed by our Rental & Cancellation Policy, which is incorporated by reference into these Terms & Conditions. Key highlights include:",
    ],
    bullets: [
      "50% nonrefundable reservation retainer required to secure your event date;",
      "Remaining 50% balance due 14 calendar days prior to the event (subject to cancellation and release at 7 days prior if unpaid);",
      "One complimentary rescheduling request when submitted at least 14 days in advance within 12 months of the original date; and",
      "$0 payment processing fee on standard invoices, plus applicable Texas sales tax unless exempt.",
    ],
  },
  {
    id: "care-and-permitted-use",
    number: "04",
    title: "Care of Equipment & Venue Responsibilities",
    paragraphs: [
      "Clients agree to exercise reasonable care over all rented pieces throughout the scheduled rental window and to ensure guests treat vintage structures, brass hardware, rotary handsets, signage, and cables respectfully.",
    ],
    bullets: [
      "Rental pieces may not be moved, dragged, disassembled, or transported away from their installed location without approval from our crew.",
      "Outdoor placements require a flat, dry surface with shelter from rain, severe wind, standing water, and harsh direct sun.",
      "No tape, staples, adhesives, or unauthorized floral attachments may be affixed directly to lacquered or mirrored surfaces.",
      "Client is responsible for documenting accurate venue load-in rules, gate codes, and safe electrical access.",
    ],
  },
  {
    id: "audio-recordings-and-keepsakes",
    number: "05",
    title: "Audio Recordings & Heirloom Keepsakes",
    paragraphs: [
      "You retain personal ownership of the guest voice messages captured during your celebration. By utilizing the Vintage Audio Guestbook, you grant The Ever After Alchemist a limited, non-exclusive license to store, back up, balance audio levels, and manufacture physical keepsakes (such as custom pressed vinyl records or engraved walnut audio drives) strictly as needed to fulfill your order.",
      "We take careful precautions to preserve every recording locally and digitally; however, due to ambient venue acoustics, guest speaking volume, or unforeseen hardware interruption, The Ever After Alchemist cannot guarantee identical audio quality across every guest submission.",
    ],
  },
  {
    id: "intellectual-property",
    number: "06",
    title: "Intellectual Property",
    paragraphs: [
      "All original text, photography, brand crests, monogram artwork, website layout, styling guides, and editorial designs displayed on everafteralchemist.com are the property of The Ever After Alchemist or its licensors and are protected under United States copyright and trademark laws.",
      "You may not reproduce, republish, sell, or commercially redistribute site photography, copy, or brand assets without prior written consent.",
    ],
  },
  {
    id: "user-submissions",
    number: "07",
    title: "Inquiries & Submitted Materials",
    paragraphs: [
      "When you submit greeting scripts, venue notes, monogram text, or partnership inquiries through our website, you confirm that you have the right to share those materials and that they are accurate and lawful.",
    ],
  },
  {
    id: "limitation-of-liability",
    number: "08",
    title: "Limitation of Liability & Indemnification",
    paragraphs: [
      "To the fullest extent permitted under Texas law, The Ever After Alchemist shall not be liable for indirect, incidental, special, or consequential damages arising out of your use of this website or any event rental reservation.",
      "Our total aggregate liability for any confirmed rental claim shall not exceed the amount actually paid to The Ever After Alchemist for the affected rental item. Clients agree to indemnify and hold The Ever After Alchemist harmless from claims arising out of client or guest misuse, negligence, or failure to maintain safe venue conditions.",
    ],
  },
  {
    id: "force-majeure",
    number: "09",
    title: "Force Majeure & Safety Events",
    paragraphs: [
      "Neither party shall be held liable for delays or inability to perform caused by events beyond reasonable control, including severe Texas storms, lightning, flooding, natural disasters, utility failures, public emergencies, road closures, or venue evacuations. In such events, we will collaborate in good faith on covered relocation or rescheduling options under our Rental & Cancellation Policy.",
    ],
  },
  {
    id: "governing-law",
    number: "10",
    title: "Governing Law & Venue",
    paragraphs: [
      "These Terms & Conditions, together with all related rental policies and agreements, are governed by and construed in accordance with the laws of the State of Texas, without regard to conflict-of-law principles. Any dispute arising out of or relating to these terms shall be subject to courts of competent jurisdiction located in the State of Texas.",
    ],
  },
  {
    id: "modifications-and-severability",
    number: "11",
    title: "Modifications & Severability",
    paragraphs: [
      "We may revise these Terms & Conditions from time to time by posting updated language on this page with a revised effective date. If any single provision is determined to be unenforceable by a court of competent jurisdiction, the remaining provisions shall remain in full force and effect.",
    ],
  },
  {
    id: "contact-information",
    number: "12",
    title: "Contact Information",
    paragraphs: [
      "For questions regarding these Terms & Conditions, written cancellation notices, venue insurance certificates, or preferred partner inquiries, please contact us directly:",
    ],
    bullets: [
      "Business: The Ever After Alchemist (Tyler & East Texas)",
      "Email: events@everafteralchemist.com",
      "Phone: +1 (214) 466-3979",
      "Website: https://www.everafteralchemist.com",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#F8F3EB] border-b border-[#DAD6CA] pt-32 pb-14 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 space-y-5">
          <div className="max-w-3xl space-y-4">
            <EyebrowLabel>Legal Framework</EyebrowLabel>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] text-[#2D2926] leading-[1.08] tracking-[0.06em]">
              Terms &amp; Conditions
            </h1>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#7D6345]">
              Last Updated: August 13, 2026 · Governing Law: State of Texas
            </p>
            <p className="text-[15.5px] text-[#5E5A56] leading-relaxed max-w-[64ch]">
              Clear terms governing use of our website, heirloom equipment care,
              recorded keepsakes, liability limitations, and Texas jurisdiction
              for {BRAND_CONTACT.name}.
            </p>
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
                  Terms Directory · 12 Sections
                </p>
                <nav aria-label="Terms sections" className="space-y-1.5">
                  {TERMS_SECTIONS.map((section) => (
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
                  <Scale className="h-4 w-4" strokeWidth={1.5} />
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em]">
                    Legal Contact
                  </span>
                </div>
                <p className="text-[#5E5A56] leading-relaxed">
                  All formal notices, agreements, and legal questions may be
                  sent directly to our Tyler office:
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
              {TERMS_SECTIONS.map((section) => (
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

              <div className="pt-10 space-y-6">
                <BrassDivider />
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/rental-policy"
                    className="inline-flex items-center gap-2 rounded-[2px] bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                  >
                    Rental &amp; Cancellation Policy
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                  <Link
                    href="/privacy-policy"
                    className="inline-flex items-center gap-2 rounded-[2px] border border-[#DAD6CA] hover:border-[#6B1A1A] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#2D2926] hover:text-[#6B1A1A] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/faq"
                    className="inline-flex items-center gap-2 rounded-[2px] border border-[#DAD6CA] hover:border-[#6B1A1A] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#2D2926] hover:text-[#6B1A1A] transition-colors"
                  >
                    Frequently Asked Questions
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
