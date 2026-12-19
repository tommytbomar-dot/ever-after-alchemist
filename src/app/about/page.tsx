import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  MapPin,
  ShieldCheck,
  Volume2,
} from "lucide-react";
import { BRAND_CONTACT, TRAVEL_ZONES } from "@/data/catalog";
import {
  BrassDivider,
  EyebrowLabel,
  RevealBlock,
} from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Why Choose Us & Craft Ethos",
  description:
    "Discover the craft, acoustic care, and East Texas hospitality behind The Ever After Alchemist — styled vintage telephone booths and heirloom audio guestbooks.",
};

const SIGNATURE_STANDARDS = [
  {
    number: "01",
    title: "Heirloom Aesthetic",
    icon: Award,
    description:
      "Porcelain ivory lacquer, antique brass hardware, warm lantern glow, and restrained floral framing. Every piece is prepared to harmonize beside limestone villas, candlelit barns, and black-tie ballrooms without plastic props or harsh screens.",
  },
  {
    number: "02",
    title: "Acoustic Warmth",
    icon: Volume2,
    description:
      "A weighted rotary handset captures real laughter, cadence, and quiet blessings locally — no venue Wi-Fi or mobile signal required. After your celebration, we gently balance each recording and arrange it inside your private Digital Keepsake Vault.",
  },
  {
    number: "03",
    title: "Effortless White-Glove Setup",
    icon: Compass,
    description:
      "Our East Texas team drives, levels, dresses, tests, and retrieves every installation ourselves. We arrive ahead of guest doors, coordinate quietly with your planner and venue manager, and return after the final farewell so you never lift a finger.",
  },
  {
    number: "04",
    title: "Transparent Value",
    icon: ShieldCheck,
    description:
      "Published pricing, honest inventory status, a $0 payment processing fee, and clear written terms leave zero room for guesswork. Every telephone booth rental includes the Vintage Audio Guestbook complimentary — saving $150 to $175.",
  },
] as const;

const ATELIER_PROMISES = [
  "Limited weekend bookings so every celebration receives unhurried preparation",
  "Written concierge reply within 24 hours from our Tyler, Texas team",
  "Complimentary delivery, setup, and teardown across Zone 1 East Texas",
  "50% nonrefundable retainer locks your date with 1 free reschedule within 12 months",
  "Digital Keepsake Vault archiving every guest message in WAV and MP3 formats",
] as const;

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Editorial Hero */}
      <section className="relative bg-[#F8F3EB] border-b border-[#DAD6CA] pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <EyebrowLabel>Our Story &amp; Standards</EyebrowLabel>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] text-[#2D2926] leading-[1.08] tracking-[0.06em]">
                The Art of Event Alchemy
              </h1>

              <p className="font-serif-editorial italic text-2xl sm:text-[27px] text-[#6B1A1A] leading-snug max-w-2xl">
                Turning fleeting reception voices and gathered portraits into
                tangible heirlooms framed in ivory and antique brass.
              </p>

              <p className="text-[16px] text-[#5E5A56] leading-relaxed max-w-[62ch]">
                The Ever After Alchemist began with a quiet conviction: the
                pieces guests gather around during a wedding should feel like
                part of the home you are building, never rented equipment tucked
                beside a wall. Rooted in Tyler and serving estates across East
                Texas, we tend a deliberately small collection so every handset,
                panel, brass hinge, and calligraphed sign arrives spotless and
                ready for the lens.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link
                  href="/rentals"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                >
                  Explore Our Rentals
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
                <Link
                  href="/reserve"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[#A68966] text-[#2D2926] hover:border-[#6B1A1A] hover:text-[#6B1A1A] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors"
                >
                  Request Your Date
                </Link>
              </div>
            </div>

            {/* Framed Brand Crest Emblem Plate */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[380px] bg-[#FCFCF7] border border-[#D7C7B2] p-8 md:p-10 text-center space-y-5 shadow-atelier">
                <div className="relative mx-auto w-44 sm:w-52 aspect-square">
                  <Image
                    src={BRAND_CONTACT.logoPrimary}
                    alt="The Ever After Alchemist antique gold crest emblem"
                    fill
                    sizes="220px"
                    className="object-contain"
                    priority
                  />
                </div>
                <BrassDivider />
                <div className="space-y-1">
                  <p className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#7D6345]">
                    Tyler &amp; East Texas
                  </p>
                  <p className="font-serif-editorial italic text-xl text-[#2D2926]">
                    Heirloom Event Atelier
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Story Split */}
      <section className="bg-[#FCFCF7] py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <RevealBlock className="lg:col-span-6">
              <div className="bg-[#F8F3EB] border border-[#DAD6CA] p-3">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#E5DFD3]">
                  <Image
                    src="/images/couple-booth-moment.png"
                    alt="Bride and groom sharing a private laugh inside the cream vintage telephone booth"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
              <p className="mt-3 font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#5E5A56]">
                The Forevermore Collection · Styled Interior Sanctuary
              </p>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-6 space-y-6">
              <EyebrowLabel>Founder Ethos</EyebrowLabel>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] leading-[1.14]">
                Some Memories Deserve More Than Ink on Paper
              </h2>
              <div className="space-y-4 text-[15.5px] leading-relaxed text-[#5E5A56]">
                <p>
                  Photographs reveal how a courtyard looked as twilight settled
                  over the pines. A voice brings back the tremor in your
                  grandmother&rsquo;s blessing, the pause before a best
                  friend&rsquo;s punchline, and the warmth of the people who
                  traveled to stand beside you.
                </p>
                <p>
                  We built The Ever After Alchemist to unite architectural
                  beauty with that emotional permanence. Rather than filling a
                  warehouse with dozens of generic backdrops, we invest in
                  restored silhouettes, tactile rotary hardware, thoughtful
                  lighting, and a calm client experience from inquiry to archive
                  delivery.
                </p>
                <p>
                  When a piece in our atelier is temporarily paused for studio
                  refinement — like our gilded Magic Mirror Photo Booth — we
                  communicate that plainly through a Priority Waitlist rather
                  than ever promising what is not yet ready for your evening.
                </p>
              </div>

              <div className="pt-4 border-t border-[#DAD6CA] grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-display text-2xl text-[#6B1A1A]">$0</p>
                  <p className="mt-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#5E5A56]">
                    Payment Processing Fee
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#6B1A1A]">24 Hr</p>
                  <p className="mt-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#5E5A56]">
                    Concierge Reply SLA
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#6B1A1A]">Zone 1</p>
                  <p className="mt-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#5E5A56]">
                    Free Delivery &amp; Setup
                  </p>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Four Signature Standards */}
      <section className="bg-[#F2F0E9] border-y border-[#DAD6CA] py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <RevealBlock className="max-w-2xl space-y-4 mb-14">
            <EyebrowLabel>Four Signature Standards</EyebrowLabel>
            <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] leading-tight">
              Fewer Pieces, Better Kept
            </h2>
            <p className="text-[15.5px] text-[#5E5A56] leading-relaxed">
              Every rental reservation is guided by the same quiet hospitality
              standards across East Texas.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SIGNATURE_STANDARDS.map((standard, idx) => {
              const Icon = standard.icon;
              return (
                <RevealBlock
                  key={standard.number}
                  delay={idx * 0.06}
                  className="bg-[#FCFCF7] border border-[#DAD6CA] p-7 md:p-9 space-y-4 hover:border-[#A68966] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#7D6345]">
                      Standard {standard.number}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D7C7B2] bg-[#F8F3EB] text-[#6B1A1A]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-[#2D2926]">
                    {standard.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#5E5A56]">
                    {standard.description}
                  </p>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* Honest East Texas Roots */}
      <section className="bg-[#171311] text-[#F8F3EB] py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <RevealBlock className="lg:col-span-7 space-y-4">
              <EyebrowLabel light>East Texas Roots</EyebrowLabel>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#FCFCF7] leading-[1.12]">
                Local Hands Across the Piney Woods
              </h2>
            </RevealBlock>
            <RevealBlock delay={0.08} className="lg:col-span-5">
              <p className="text-[15px] text-[#DAD6CA] leading-relaxed">
                We are not a shipped cardboard box arriving two days before your
                ceremony. Our own team operates out of Tyler, driving and
                placing every booth and rotary telephone throughout East Texas
                vineyards, historic villas, and family estates.
              </p>
            </RevealBlock>
          </div>

          <RevealBlock>
            <div className="border border-[#C4A882]/30 p-2.5 bg-[#221C19]">
              <div className="relative w-full aspect-[16/9] overflow-hidden">
                <Image
                  src="/images/east-texas-estate.png"
                  alt="Twilight vineyard estate courtyard in East Texas illuminated around the vintage cream telephone booth"
                  fill
                  sizes="(max-width: 1320px) 100vw, 1280px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {TRAVEL_ZONES.map((zone) => (
              <div
                key={zone.id}
                className="border-t border-[#C4A882]/35 pt-5 space-y-2"
              >
                <div className="flex items-center gap-2 text-[#C4A882]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em]">
                    {zone.driveTime}
                  </span>
                </div>
                <h3 className="font-display text-base text-[#FCFCF7]">
                  {zone.label}
                </h3>
                <p className="text-sm text-[#DAD6CA]/85 leading-relaxed">
                  {zone.towns}
                </p>
                <p className="font-mono-tabular text-[11px] text-[#C4A882]">
                  {zone.feeLabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise & Closing CTA */}
      <section className="bg-[#FCFCF7] py-20 md:py-28">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <RevealBlock className="bg-[#F8F3EB] border border-[#DAD6CA] p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <EyebrowLabel>Our Commitment</EyebrowLabel>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2D2926] leading-tight">
                We Would Be Honored to Hold a Place for Your Voices
              </h2>
              <p className="text-[15px] text-[#5E5A56] leading-relaxed">
                From your first inquiry through the closing send-off and archive
                delivery, every detail is handled calmly and documented clearly.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/reserve"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#6B1A1A] hover:bg-[#4E1111] text-[#FCFCF7] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                >
                  Reserve Your Date
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
                <Link
                  href="/venues"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[#A68966] text-[#2D2926] hover:border-[#6B1A1A] hover:text-[#6B1A1A] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors"
                >
                  Explore East Texas Venues
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[#DAD6CA] pt-8 lg:pt-0 lg:pl-10">
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345] mb-4">
                Included With Every Celebration
              </p>
              <ul className="space-y-3.5">
                {ATELIER_PROMISES.map((promise) => (
                  <li
                    key={promise}
                    className="flex items-start gap-3 text-sm text-[#2D2926] leading-relaxed"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-[#6B1A1A] mt-0.5 shrink-0"
                      strokeWidth={1.6}
                    />
                    <span>{promise}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
