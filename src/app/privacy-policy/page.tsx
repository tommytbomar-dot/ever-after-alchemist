import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone, ShieldCheck } from "lucide-react";
import { BRAND_CONTACT } from "@/data/catalog";
import { BrassDivider, EyebrowLabel } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How The Ever After Alchemist collects, uses, safeguards, and retains reservation details, contact information, and audio guestbook recordings across Texas.",
};

interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "information-we-collect",
    number: "01",
    title: "Information We Collect",
    paragraphs: [
      "When you submit a reservation inquiry, join our Priority Waitlist, contact us as a preferred planner partner, or access the Client Keepsake Portal, we collect only the information needed to serve your celebration thoughtfully:",
    ],
    bullets: [
      "Contact details including your name, email address, and telephone number;",
      "Event details including your celebration date, venue location, travel zone, guest count, and selected rental collections;",
      "Styling preferences such as interior LED sign choice, floor dressing, rotary phone finish, and custom welcome greeting scripts;",
      "Post-event audio recordings and digital keepsake files captured voluntarily by guests during your celebration; and",
      "Technical session data such as browser type, viewport size, and basic navigation logs used strictly to keep the site reliable and secure.",
    ],
  },
  {
    id: "how-we-use-information",
    number: "02",
    title: "How We Use Your Information",
    paragraphs: [
      "The Ever After Alchemist uses collected information solely to deliver, personalize, and support your event rental experience:",
    ],
    bullets: [
      "Responding to availability inquiries and providing transparent written quotes within 24 hours;",
      "Preparing rental agreements, invoices, delivery windows, and venue placement coordination;",
      "Operating your Vintage Audio Guestbook, mastering guest recordings, and delivering your Digital Keepsake Vault or optional vinyl/walnut heirlooms;",
      "Managing Priority Waitlist notifications for upcoming Magic Mirror Photo Booth release dates; and",
      "Maintaining accurate business, tax, and insurance records required under Texas and federal law.",
    ],
  },
  {
    id: "sharing-and-disclosure",
    number: "03",
    title: "Sharing & Disclosure",
    paragraphs: [
      "We never sell, rent, or trade your personal information or guest voice recordings to advertisers or data brokers. We share information only where essential to fulfill your celebration:",
    ],
    bullets: [
      "With trusted service providers supporting invoicing, encrypted cloud storage, email delivery, and custom keepsake production (such as pressed vinyl pressing partners when ordered);",
      "With your designated wedding planner or venue coordinator solely for load-in scheduling, safety, and placement logistics; and",
      "Where required by law, court order, or valid legal process in the State of Texas.",
    ],
  },
  {
    id: "data-protection",
    number: "04",
    title: "How We Protect Your Data",
    paragraphs: [
      "We apply reasonable administrative, physical, and technical safeguards designed to protect personal records and guest audio recordings from unauthorized access, alteration, or disclosure. Client Keepsake Vault downloads and inquiry submissions are handled over encrypted HTTPS connections, and access to archived recordings is restricted to authorized team members.",
      "While no online transmission can guarantee absolute security, we continually review our practices to uphold the privacy and trust of every couple we serve.",
    ],
  },
  {
    id: "retention-period",
    number: "05",
    title: "Data & Audio Retention",
    paragraphs: [
      "Reservation inquiries, executed rental agreements, and accounting records are retained for the period reasonably necessary to fulfill your event, administer warranties or disputes, and comply with Texas tax and business recordkeeping laws.",
      "Digital Audio Guestbook recordings are preserved in our backup archive for a courtesy period following final vault delivery so you may safely download and duplicate your files. You may request permanent deletion of your archived audio files after you have confirmed receipt of your keepsake copies.",
    ],
  },
  {
    id: "cookies-and-analytics",
    number: "06",
    title: "Cookies & Site Preferences",
    paragraphs: [
      "Our website minimizes unnecessary tracking scripts and avoids intrusive pop-up banners. Essential cookies or local browser storage may be used solely to remember your session preferences, protect forms against abuse, and ensure interactive previews inside the Experience Studio function smoothly.",
      "You may adjust or disable cookies inside your browser settings at any time; certain convenience preferences may not persist between visits when storage is disabled.",
    ],
  },
  {
    id: "your-privacy-rights",
    number: "07",
    title: "Your Privacy Rights",
    paragraphs: [
      "Residents of Texas and other jurisdictions may contact us at any time regarding personal information we maintain about you. Subject to applicable legal obligations, you may request to:",
    ],
    bullets: [
      "Review or receive a copy of the personal contact details associated with your inquiry or booking;",
      "Correct inaccurate names, email addresses, venue details, or event records;",
      "Unsubscribe from Priority Waitlist announcements or optional studio updates; or",
      "Request deletion of non-essential records or archived guest voice recordings once your event concludes.",
    ],
  },
  {
    id: "third-party-links",
    number: "08",
    title: "Third-Party Websites & Services",
    paragraphs: [
      "Our website links to external social platforms — including Instagram, Facebook, and TikTok — as well as East Texas venue resources. Those third-party websites operate independently under their own privacy policies. We encourage you to review their terms before sharing personal information externally.",
    ],
  },
  {
    id: "childrens-privacy",
    number: "09",
    title: "Children's Privacy",
    paragraphs: [
      "Our website and reservation services are intended for adults planning weddings, private celebrations, and corporate events. We do not knowingly collect personal contact information directly from children under the age of 13. If you believe a child has submitted personal details through our site, please notify us so we may promptly remove the record.",
    ],
  },
  {
    id: "policy-updates",
    number: "10",
    title: "Updates to This Policy",
    paragraphs: [
      "We may update this Privacy Policy periodically to reflect new keepsake offerings, Client Portal improvements, or changes in Texas privacy requirements. Any revised version will display an updated revision date at the top of this page.",
    ],
  },
  {
    id: "contact-privacy",
    number: "11",
    title: "Contact Information",
    paragraphs: [
      "To submit a privacy request, ask about audio archive handling, or clarify any portion of this policy, please contact The Ever After Alchemist in writing or by telephone:",
    ],
    bullets: [
      "Business: The Ever After Alchemist (Tyler & East Texas)",
      "Email: events@everafteralchemist.com",
      "Phone: +1 (214) 466-3979",
      "Governing Jurisdiction: State of Texas",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#F8F3EB] border-b border-[#DAD6CA] pt-32 pb-14 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 space-y-5">
          <div className="max-w-3xl space-y-4">
            <EyebrowLabel>Trust &amp; Stewardship</EyebrowLabel>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] text-[#2D2926] leading-[1.08] tracking-[0.06em]">
              Privacy Policy
            </h1>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#7D6345]">
              Last Updated: August 13, 2026 · Effective Jurisdiction: State of
              Texas
            </p>
            <p className="text-[15.5px] text-[#5E5A56] leading-relaxed max-w-[64ch]">
              Your celebration details and the recorded voices of your loved
              ones deserve quiet care and strict confidentiality. This policy
              explains how {BRAND_CONTACT.name} handles personal information.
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
                  Contents · 11 Sections
                </p>
                <nav
                  aria-label="Privacy policy sections"
                  className="space-y-1.5"
                >
                  {PRIVACY_SECTIONS.map((section) => (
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
                    Privacy Concierge
                  </span>
                </div>
                <p className="text-[#5E5A56] leading-relaxed">
                  For access, correction, or deletion requests regarding your
                  records or audio keepsakes:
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
              {PRIVACY_SECTIONS.map((section) => (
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
                    href="/terms"
                    className="inline-flex items-center gap-2 rounded-[2px] border border-[#DAD6CA] hover:border-[#6B1A1A] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#2D2926] hover:text-[#6B1A1A] transition-colors"
                  >
                    Terms &amp; Conditions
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
