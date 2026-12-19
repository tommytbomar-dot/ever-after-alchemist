import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight, Instagram, Globe } from "lucide-react";
import { BRAND_CONTACT } from "@/data/catalog";

const EXPLORE_LINKS = [
  { href: "/rentals", label: "Signature Rentals" },
  { href: "/experience-studio", label: "Audio & Styling Studio" },
  { href: "/pricing", label: "Pricing & Estimator" },
  { href: "/gallery", label: "Editorial Lookbook" },
  { href: "/about", label: "Why Choose Us" },
  { href: "/venues", label: "East Texas Venues" },
  { href: "/faq", label: "Frequently Asked Questions" },
];

const CLIENT_LINKS = [
  { href: "/reserve", label: "Reserve Your Date" },
  { href: "/portal", label: "Client Keepsake Portal" },
  { href: "/rental-policy", label: "Rental & Cancellation Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export function Footer() {
  return (
    <footer className="bg-[#171311] text-[#F8F3EB] border-t border-[#A68966]/25">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F8F3EB]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-4 group">
              <div className="relative h-16 w-16 rounded-full bg-[#FCFCF7] p-1 ring-1 ring-[#A68966]/60 overflow-hidden shrink-0">
                <Image
                  src={BRAND_CONTACT.logoPrimary}
                  alt="The Ever After Alchemist official emblem"
                  fill
                  sizes="64px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="font-display text-lg tracking-[0.12em] text-[#FCFCF7]">
                  The Ever After
                  <br />
                  Alchemist
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#C4A882] mt-1">
                  Luxury Event Atelier
                </p>
              </div>
            </Link>

            <p className="font-serif-editorial italic text-xl text-[#E5DFD3]/90 leading-relaxed max-w-sm">
              “Transforming meaningful moments into heirloom voices, timeless portraits, and effortless East Texas celebrations.”
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={BRAND_CONTACT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C4A882]/35 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#E5DFD3] hover:border-[#C4A882] hover:bg-[#C4A882]/10 transition-colors"
              >
                <Instagram className="h-3.5 w-3.5 text-[#C4A882]" />
                Instagram
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={BRAND_CONTACT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C4A882]/35 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#E5DFD3] hover:border-[#C4A882] hover:bg-[#C4A882]/10 transition-colors"
              >
                <Globe className="h-3.5 w-3.5 text-[#C4A882]" />
                Facebook
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={BRAND_CONTACT.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C4A882]/35 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#E5DFD3] hover:border-[#C4A882] hover:bg-[#C4A882]/10 transition-colors"
              >
                TikTok
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#C4A882] mb-5 font-semibold">
              Atelier
            </h3>
            <ul className="space-y-3 text-sm text-[#DAD6CA]">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FCFCF7] transition-colors inline-flex items-center gap-1.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#C4A882] mb-5 font-semibold">
              Client &amp; Policies
            </h3>
            <ul className="space-y-3 text-sm text-[#DAD6CA]">
              {CLIENT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FCFCF7] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-[#C4A882]/25 bg-[#221C19] p-4 text-xs text-[#DAD6CA]/85 space-y-1">
              <p className="text-[#C4A882] uppercase tracking-[0.16em] font-semibold">
                Booking Terms at a Glance
              </p>
              <p>50% retainer secures your date · Remaining 50% due 14 days prior · $0 processing fee.</p>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#C4A882] font-semibold">
              Concierge Inquiries
            </h3>
            <div className="space-y-3.5 text-sm text-[#E5DFD3]">
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="flex items-start gap-3 hover:text-[#FFFFFF] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#C4A882] mt-0.5 shrink-0" />
                <span>{BRAND_CONTACT.email}</span>
              </a>
              <a
                href={BRAND_CONTACT.phoneHref}
                className="flex items-start gap-3 hover:text-[#FFFFFF] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#C4A882] mt-0.5 shrink-0" />
                <span className="font-mono-tabular">{BRAND_CONTACT.phoneDisplay}</span>
              </a>
              <div className="flex items-start gap-3 text-[#DAD6CA]/90">
                <MapPin className="h-4 w-4 text-[#C4A882] mt-0.5 shrink-0" />
                <span>
                  Tyler &amp; East Texas
                  <span className="block text-xs text-[#DAD6CA]/65 mt-0.5">
                    Complimentary delivery within Zone 1 · Serving Lindale, Bullard, Longview, Canton, Athens, Palestine &amp; DFW
                  </span>
                </span>
              </div>
            </div>
            <p className="text-xs text-[#C4A882]/85 uppercase tracking-[0.14em]">
              Typical reply: {BRAND_CONTACT.responseSla}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DAD6CA]/65">
          <p>© {new Date().getFullYear()} The Ever After Alchemist. All rights reserved.</p>
          <p className="tracking-[0.12em] uppercase text-[10px] text-[#C4A882]/80">
            Crafted for Heirloom East Texas Celebrations
          </p>
        </div>
      </div>
    </footer>
  );
}
