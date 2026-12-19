import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  HeartHandshake,
  Mic,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  BrassDivider,
  EyebrowLabel,
  RevealBlock,
} from "@/components/ui/MotionPrimitives";

const PILLARS = [
  {
    icon: Sparkles,
    number: "01",
    title: "Heirloom Presentation",
    description:
      "Porcelain-cream steelwork, warm LED signage, antique brass detailing, and restrained floral styling dressed to belong inside historic estates and candlelit vineyards.",
  },
  {
    icon: Mic,
    number: "02",
    title: "Archive-Grade Voice Capture",
    description:
      "Every rotary handset records locally with zero Wi-Fi dependence. Recordings are lightly warmth-balanced and delivered inside your private Digital Keepsake Vault.",
  },
  {
    icon: HeartHandshake,
    number: "03",
    title: "Transparent Stewardship",
    description:
      "Published rate cards, honest waitlist status, a 50% retainer to lock your date, and $0 payment processing fees. Clarity is treated as part of our hospitality.",
  },
  {
    icon: Truck,
    number: "04",
    title: "White-Glove East Texas Care",
    description:
      "Never a boxed parcel on a porch. Our own team delivers, levels, tests, styles, and collects every installation across Tyler and the surrounding piney woods.",
  },
] as const;

export function AlchemyPillars() {
  return (
    <section
      aria-labelledby="alchemy-pillars-heading"
      className="relative w-full bg-[#FCFCF7] py-20 md:py-28 lg:py-32 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 xl:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <RevealBlock>
              <EyebrowLabel>The Atelier Philosophy</EyebrowLabel>

              <h2
                id="alchemy-pillars-heading"
                className="mt-5 font-display text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.14] tracking-[0.06em] text-[#2D2926] uppercase"
              >
                Some Memories Deserve More Than a{" "}
                <span className="font-serif-editorial italic normal-case tracking-[0.01em] text-[#6B1A1A] font-normal text-[1.1em]">
                  Signature on Paper
                </span>
              </h2>

              <p className="mt-6 max-w-[58ch] text-[15px] md:text-[16px] leading-[1.75] text-[#5E5A56]">
                Photographs show how a room looked at sunset. A voice brings
                back the tremor in your grandfather&apos;s laugh, the hush
                before the toast, and the unguarded blessings spoken after
                dinner. We craft tactile, camera-ready pieces that invite your
                guests to linger and leave behind something you will replay on
                every anniversary.
              </p>
            </RevealBlock>

            <BrassDivider className="my-10" />

            {/* 4 Hairline Brass-Framed Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <RevealBlock key={pillar.title} delay={0.07 * index}>
                    <article className="h-full border border-[#D7C7B2]/80 bg-[#FCFCF7] hover:bg-[#F8F3EB]/75 hover:border-[#A68966] transition-colors duration-300 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A68966]/45 bg-[#F8F3EB] text-[#6B1A1A]">
                            <Icon className="h-4 w-4" strokeWidth={1.4} />
                          </span>
                          <span className="font-mono-tabular text-[11px] tracking-[0.2em] text-[#7D6345]">
                            {pillar.number}
                          </span>
                        </div>

                        <h3 className="font-display text-[15px] tracking-[0.09em] text-[#2D2926] uppercase">
                          {pillar.title}
                        </h3>

                        <p className="mt-2.5 text-[14px] leading-[1.68] text-[#5E5A56]">
                          {pillar.description}
                        </p>
                      </div>
                    </article>
                  </RevealBlock>
                );
              })}
            </div>

            <RevealBlock delay={0.28} className="mt-9">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 border-b border-[#A68966] pb-1.5 text-[12px] font-mono-tabular uppercase tracking-[0.18em] text-[#2D2926] hover:text-[#6B1A1A] hover:border-[#6B1A1A] transition-colors group"
              >
                Read Our Craft Story &amp; Standards
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#A68966] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#6B1A1A]"
                  strokeWidth={1.5}
                />
              </Link>
            </RevealBlock>
          </div>

          {/* Right Overlapping Magazine Collage Column */}
          <div className="lg:col-span-6 order-1 lg:order-2 lg:pl-6 xl:pl-10">
            <RevealBlock delay={0.12} className="relative">
              {/* Decorative brass corner rule behind collage */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -right-5 w-40 h-40 border-t border-r border-[#A68966]/55 pointer-events-none"
              />

              {/* Primary tall editorial image */}
              <div className="relative ml-auto w-full sm:w-[82%] p-2.5 border border-[#DAD6CA] bg-[#FCFCF7] shadow-atelier">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E5DFD3]">
                  <Image
                    src="/images/booth-neon-styling.png"
                    alt="Interior view of the cream vintage telephone booth showing warm LED script glow, brass fittings, and rotary handset"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Overlapping landscape vignette image */}
              <div className="relative -mt-16 sm:-mt-28 w-[84%] sm:w-[66%] p-2.5 border border-[#D7C7B2] bg-[#FCFCF7] shadow-atelier-lg z-10">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5DFD3]">
                  <Image
                    src="/images/audio-guestbook-phone.png"
                    alt="Weighted vintage rotary audio guestbook telephone resting on a marble pedestal beside brass taper candles"
                    fill
                    sizes="(max-width: 1024px) 84vw, 34vw"
                    className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-3 pb-1 px-1 flex items-center justify-between gap-3">
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#7D6345]">
                    Plate 01 · Rotary Sanctuary
                  </span>
                  <span className="font-serif-editorial italic text-[14px] text-[#2D2926]">
                    Ivory &amp; Antique Brass
                  </span>
                </div>
              </div>

              {/* Subtle editorial caption footer */}
              <div className="mt-6 sm:mt-8 sm:pl-4 flex items-center gap-4">
                <span className="h-[1px] w-10 bg-[#A68966]/70 shrink-0" aria-hidden="true" />
                <p className="font-serif-editorial italic text-[17px] leading-[1.45] text-[#5E5A56] max-w-[38ch]">
                  Acoustic warmth inside the booth preserves every whisper and
                  toast, even beside a lively reception band.
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
