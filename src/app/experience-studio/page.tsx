import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Disc3, Feather, Headphones, Sliders } from "lucide-react";
import { AudioListeningRoom } from "@/components/studio/AudioListeningRoom";
import { BoothStylingAtelier } from "@/components/studio/BoothStylingAtelier";
import { GreetingScriptComposer } from "@/components/studio/GreetingScriptComposer";
import { BrassDivider, EyebrowLabel, RevealBlock } from "@/components/ui/MotionPrimitives";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const rawSiteUrl = (
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.everafteralchemist.com"
).replace(/\/$/, "");
const fullSiteUrl = `${rawSiteUrl}${basePath}`;

export const metadata: Metadata = {
  title: "Experience Studio | Interactive Audio & Booth Atelier",
  description:
    "Step inside The Ever After Alchemist Experience Studio. Sample ambient rotary audio guestbook demos, style your cream telephone booth and Magic Mirror overlay, and compose your custom wedding greeting script.",
  openGraph: {
    title: "Experience Studio | The Ever After Alchemist",
    description:
      "Listen to studio audio guestbook previews, customize LED neon signs and floor styling live, and write your couple greeting script before reserving your East Texas date.",
    url: `${fullSiteUrl}/experience-studio/`,
    images: [
      {
        url: `${fullSiteUrl}/images/booth-neon-styling.png`,
        width: 1024,
        height: 1280,
        alt: "The Ever After Alchemist cream vintage telephone booth interior styling preview",
      },
    ],
  },
};

const STUDIO_CHAPTERS = [
  {
    num: "01",
    label: "Listening Room",
    detail: "Ambient audio demos & synced transcripts",
    href: "#listening-room",
    icon: Headphones,
  },
  {
    num: "02",
    label: "Booth Styling Atelier",
    detail: "Neon script, flooring, phone & mirror overlays",
    href: "#styling-atelier",
    icon: Sliders,
  },
  {
    num: "03",
    label: "Greeting Composer",
    detail: "Prompt writer & live welcome card preview",
    href: "#greeting-composer",
    icon: Feather,
  },
] as const;

export default function ExperienceStudioPage() {
  return (
    <div className="w-full">
      {/* Studio Editorial Hero */}
      <section className="relative bg-[#171311] text-[#FCFCF7] pt-14 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-[#C4A882]/20">
        {/* Subtle brass radial ambient */}
        <div
          className="pointer-events-none absolute -top-32 left-1/3 h-[28rem] w-[28rem] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(196,168,130,0.4) 0%, rgba(107,26,26,0.22) 55%, transparent 75%)",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <EyebrowLabel light>Tyler &amp; East Texas · Interactive Atelier</EyebrowLabel>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.1] text-[#FCFCF7]">
                The Experience{" "}
                <span className="font-serif-editorial italic font-light normal-case tracking-normal text-[#D7C7B2]">
                  Studio
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#D7C7B2]/90 leading-relaxed max-w-xl">
                Before your celebration arrives, step inside our private studio to hear the warmth
                of our rotary guestbook, dress The Forevermore Collection in your wedding palette,
                and draft the very first greeting your guests will hear.
              </p>

              {/* Studio Chapter Quick Jump Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {STUDIO_CHAPTERS.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <a
                      key={chapter.num}
                      href={chapter.href}
                      className="group border border-[#C4A882]/25 bg-[#221C19]/80 p-4 transition-all duration-300 hover:border-[#C4A882]/75 hover:bg-[#2A221E]"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono-tabular text-[11px] text-[#C4A882]">
                          {chapter.num}
                        </span>
                        <Icon
                          className="h-3.5 w-3.5 text-[#D7C7B2]/75 group-hover:text-[#C4A882] transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#FCFCF7] font-medium flex items-center justify-between">
                        <span>{chapter.label}</span>
                        <ArrowDownRight
                          className="h-3.5 w-3.5 text-[#C4A882] opacity-70 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </p>
                      <p className="mt-1 text-[11px] text-[#D7C7B2]/75 leading-snug">
                        {chapter.detail}
                      </p>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Hero Editorial Still-Life Frame */}
            <div className="lg:col-span-5">
              <div className="relative border border-[#C4A882]/45 bg-[#221C19] p-2 shadow-atelier-lg">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/audio-guestbook-phone.png"
                    alt="Vintage porcelain cream rotary audio guestbook telephone styled on travertine with brass taper candles and ivory roses"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="flex items-center justify-between px-3 pt-3 pb-1 text-[10px] uppercase tracking-[0.22em] text-[#D7C7B2]/85">
                  <span>Heirloom Rotary Handset</span>
                  <span className="inline-flex items-center gap-1.5 text-[#C4A882]">
                    <Disc3 className="h-3 w-3" aria-hidden="true" />
                    Included With Booth
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 · Audio Listening Room (Velvet Noir) */}
      <AudioListeningRoom />

      {/* 02 · Interactive Booth & Magic Mirror Styling Atelier (Warm Parchment) */}
      <BoothStylingAtelier />

      {/* 03 · Greeting Script Composer (Porcelain Ivory) */}
      <GreetingScriptComposer />

      {/* Closing Keepsake Heirloom Invitation Band (Alabaster Linen) */}
      <section className="bg-[#F2F0E9] border-t border-[#DAD6CA] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <BrassDivider className="mb-14" />
          <RevealBlock>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <EyebrowLabel>Beyond the Evening</EyebrowLabel>
                <h2 className="font-display text-3xl sm:text-4xl font-normal leading-[1.15] text-[#2D2926]">
                  Turn Your Celebration Into{" "}
                  <span className="font-serif-editorial italic font-light normal-case tracking-normal text-[#6B1A1A]">
                    Pressed Vinyl &amp; Walnut
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#5E5A56] leading-relaxed max-w-xl">
                  Every Forevermore Collection and Audio Guestbook booking includes your private
                  Digital Keepsake Vault with unlimited archival WAV and MP3 downloads. For couples
                  who want a tactile centerpiece on the bookshelf, add a custom 12-inch cream
                  marbled vinyl record (+$145) or engraved walnut keepsake box (+$85) when reserving
                  your date.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    href="/reserve?package=forevermore-collection"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#6B1A1A] px-6 py-4 text-xs uppercase tracking-[0.2em] text-[#FCFCF7] font-medium transition-colors hover:bg-[#4E1111]"
                  >
                    <span>Reserve Your Date</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/rentals"
                    className="inline-flex items-center justify-center gap-2.5 border border-[#2D2926] bg-[#FCFCF7] px-6 py-4 text-xs uppercase tracking-[0.2em] text-[#2D2926] font-medium transition-colors hover:bg-[#E5DFD3]"
                  >
                    <span>Explore All Collections</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
                <div className="col-span-7 border border-[#DAD6CA] bg-[#FCFCF7] p-2 shadow-atelier">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src="/images/keepsake-vinyl-box.png"
                      alt="Custom cream marbled vinyl record in a linen sleeve beside an engraved dark walnut audio keepsake box"
                      fill
                      sizes="(max-width: 1024px) 58vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="col-span-5 border border-[#DAD6CA] bg-[#FCFCF7] p-2 shadow-atelier">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src="/images/couple-booth-moment.png"
                      alt="Bride and groom sharing a candid moment inside the cream vintage British telephone booth"
                      fill
                      sizes="(max-width: 1024px) 42vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
