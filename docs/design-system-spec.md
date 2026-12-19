# Design System & Architecture Specification — The Ever After Alchemist

**Document Owner:** Agent 7 — Frontier UI/UX & System Architect  
**Status:** Build-Ready Specification (Phase 2 Blueprint)  
**Date:** December 19, 2026  
**Target Stack:** Next.js 15 (App Router) · React 19 · TypeScript (`strict: true`) · Tailwind CSS v4 · Framer Motion · Zod  
**Target Domain:** `https://www.everafteralchemist.com` (Tyler & East Texas Luxury Wedding & Event Rentals)  
**Verified Contact:** `events@everafteralchemist.com` · `+1 (214) 466-3979` · `https://www.instagram.com/everafteralchemist` · `https://www.facebook.com/EverAfterAlchemist/` · `https://www.tiktok.com/@everafteralchemist?lang=en`

> **Evidence Grounding:** Every decision in this specification synthesizes all five Phase 1 research deliverables:
> - [`rea-audit-report.md`](./rea-audit-report.md) — Live Wix site defects, authentic brand assets, color variables, typography, legal policies (`Last Updated: August 13, 2026`)
> - [`benchmarks-1-5-audio.md`](./benchmarks-1-5-audio.md) — After The Tone, FêteFone, At The Beep, The Audio Guestbook Co., LifeOnRecord
> - [`benchmarks-6-10-booths.md`](./benchmarks-6-10-booths.md) — MirMir, Booth by Bryant, Pixilated, BoothByMail, The Gala Photobooth / Luxe Booth
> - [`benchmarks-11-15-luxury-rentals.md`](./benchmarks-11-15-luxury-rentals.md) — Found Rental Co., Theoni Collection, Casa de Perrin, borrowed BLU, Archive Rentals
> - [`benchmarks-16-20-texas-market.md`](./benchmarks-16-20-texas-market.md) — P.O.S.H. Couture, Perch Event Décor, Coral Lane, Marquee/EventWorks, Curated Events & 14 verified East Texas venues

---

## 0. Architectural Mandate & Phase 1 Synthesis

### 0.1 Core Defects Eliminated from Live Wix Site

| Live Defect (from REA Audit) | Architectural Resolution in Rebuild |
|---|---|
| `1.01–1.87 MB` raw HTML, `54–71` `<script>` tags, `915–942` Wix refs | Zero-Wix Next.js 15 App Router SSR/SSG; target `< 90 KB` compressed initial HTML |
| Blank `/about` route in sitemap (no `<main>`, `330` chars) | Full editorial `/about` route (*Why Choose Us & Craft Ethos*) with East Texas story |
| Auto-generated slugs `/blank`, `/blank-1`, `/inquiry-services-page` (AI copy) | Semantic routes (`/reserve`, `/rental-policy`, `/terms`) + permanent `308` redirects; AI copy deleted |
| Booth (`$350`/`$500`) priced identically to Forevermore Collection (`$350`/`$500`) | Single source-of-truth catalog (`src/data/catalog.ts`) with explicit **Retail Value vs. Bundle Savings** callout (`Save $150` / `Save $175` — complimentary Audio Guestbook inclusion) |
| Magic Mirror flagged unavailable yet bundled & bookable | Strict `availabilityStatus: "waitlist"` enum driving disabled instant-hold, **Join Waitlist** badges, and dynamic bundle disclosures across `/rentals`, `/pricing`, `/experience-studio`, and `/reserve` |
| Dead Wix `Log In` button in header | Replaced with real **Client Vault** (`/portal`) with booking status tracker, Alchemy processing stages, sample demo vault (`EAA-DEMO-2026`), playable audio clips, transcripts, and Side A/B vinyl sequencer |
| Insecure `http://` Instagram link & `"Alchemis-logo"` / `"ChatGPT Image..."` alt text | HTTPS-only social links with explicit `aria-label`s; clean descriptive alt text enforced via typed data layer |
| `2.6 MB` PNGs & `logo-crest.png` JPEG mislabeled as PNG | Optimized AVIF/WebP asset pipeline under `public/brand/` (`< 120 KB` hero/cards; proper MIME types) |
| `0` or `136` `<h1>` tags, `AFter` typo, `Website: events@...` in Terms | Strict single-`<h1>` layout contract, clean editorial copy pass, `Email:` label fixed, `LocalBusiness`/`Service`/`FAQPage` JSON-LD |
| Zero audio demo, quote estimator, availability check, gallery, venues | Interactive **Experience Studio** (Soundboard + Quote Estimator + Live Mirror Overlay Previewer), live `/api/availability` calendar, Editorial Lookbook `/gallery`, 14-venue `/venues` directory |
| No CSP or `X-Frame-Options` headers | Explicit security header policy in `next.config.ts` |

### 0.2 Competitive "Surpass" Pillars Adopted

1. **Audio Guestbook Leaders (Sites 1–5):** Named heirloom collections, **playable voicemail soundboard**, **keepsake upsell ladder** (`$0` Digital Vault → `$65` Walnut/Linen Keepsake Box + Brass USB + QR Card → `$89` Tabletop Heirloom Speaker → `$179` Custom 12" Vinyl → `$249` Printed Book + Vinyl Collector's Box), **48-hr digital vault SLA** with studio-grade noise isolation included free, **Alchemy Status Tracker**, searchable transcripts, and **Side A/B vinyl sequencer** in `/portal`.
2. **Photo & Mirror Booth Leaders (Sites 6–10):** Editorial portrait authority (MirMir), **Velvet Rope Priority Waitlist** for the Magic Mirror (Booth by Bryant scarcity turned digital), zero-friction interactive configurator & **live Magic Mirror Monogram Overlay Previewer** (Pixilated/Luxe), upfront venue-readiness specs (footprint, power, Wi-Fi/offline), and corporate/planner readiness notes (`$2M COI` requestable + Vendor Spec Sheet).
3. **Luxury Rental Ateliers (Sites 11–15):** **Provenance & Patina spec cards** (SKU, `W×D×H` dimensions, materials, origin story, transparent price band), hospitality-first **Care & Styling Stewardship Tiers** (*Essential Delivery → White-Glove Placement → Full Styling & Day-Of Attendant*), and **Shoppable Vignette Storyboards** in `/gallery`.
4. **Texas Market & East Texas Venues (Sites 16–20):** Verified **14-venue directory** mapped to **Travel Zones 1–4** from Tyler, TX (with explicit exclusion of nonexistent *The Springs in Tyler/Longview* and closed *Castle on the Lake*), transparent zone minimums/fees, and **Coral Lane–style venue-partner lookbook positioning**.

---

## 1. Authentic Brand Design Tokens

### 1.1 Color System & Tailwind CSS v4 `@theme` Block

Put the following verbatim in `src/app/globals.css`. **Never introduce off-brand neon colors, pure `#000000`, pure `#FFFFFF`, or arbitrary Tailwind default blues/greens.**

```css
@import "tailwindcss";

@theme inline {
  /* ── Brand Core: Oxblood Burgundy ───────────────────────────── */
  --color-oxblood: #6B1A1A;
  --color-oxblood-hover: #4E1111;
  --color-oxblood-dark: #3B0C0C;
  --color-oxblood-tint: #F6ECEC;

  /* ── Brand Accent: Antique Champagne Brass ──────────────────── */
  --color-brass: #A68966;
  --color-brass-light: #C4A882;
  --color-brass-border: #D7C7B2;
  /* Accessible dark bronze ONLY for small body/eyebrow text (<24px) on light surfaces */
  --color-brass-text: #7A6042;

  /* ── Neutral Surfaces (Light Grounds) ───────────────────────── */
  --color-ivory: #FCFCF7;       /* Porcelain Ivory — primary canvas */
  --color-parchment: #F8F3EB;   /* Warm Parchment — alternate band / card */
  --color-linen: #F2F0E9;       /* Alabaster Linen — recessed panels / inputs */
  --color-sand: #E5DFD3;        /* Champagne Sand — hover states / pills */
  --color-divider: #DAD6CA;     /* Hairline architectural rules (1px) */

  /* ── Typography & Dark Grounds ──────────────────────────────── */
  --color-charcoal: #2D2926;    /* Espresso Charcoal — primary ink */
  --color-slate: #5E5A56;       /* Warm Slate — secondary / muted ink */
  --color-noir: #171311;        /* Velvet Noir — editorial dark sections / footer */

  /* ── Semantic Status (Palette-Harmonized) ───────────────────── */
  --color-status-available-bg: #EFECE3;
  --color-status-available-fg: #2D2926;
  --color-status-available-dot: #5E6B4F;   /* muted botanical olive (editorial sage) */
  --color-status-waitlist-bg: #F6ECEC;
  --color-status-waitlist-fg: #6B1A1A;
  --color-status-booked-bg: #E5DFD3;
  --color-status-booked-fg: #5E5A56;
  --color-status-error-bg: #F6ECEC;
  --color-status-error-fg: #4E1111;
  --color-status-error-border: #6B1A1A;

  /* ── Typography Families (bound by next/font/google) ────────── */
  --font-display: var(--font-aboreto), Georgia, serif;
  --font-serif: var(--font-cormorant-garamond), "Times New Roman", Georgia, serif;
  --font-sans: var(--font-instrument-sans), "Helvetica Neue", Arial, sans-serif;
  --font-mono: var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, monospace;

  /* ── Architectural Radii (Restrained Luxury) ────────────────── */
  --radius-none: 0px;
  --radius-sharp: 2px;
  --radius-soft: 4px;
  --radius-pill: 9999px;

  /* ── Subtle Elevation (Prefer Hairline Rules Over Shadows) ──── */
  --shadow-popover: 0 18px 48px -12px rgba(23, 19, 17, 0.14);
  --shadow-drawer: -12px 0 40px -16px rgba(23, 19, 17, 0.18);
  --shadow-header: 0 1px 0 0 #DAD6CA;

  /* ── Z-Index Scale ──────────────────────────────────────────── */
  --z-base: 0;
  --z-grain: 5;
  --z-sticky: 30;
  --z-header: 40;
  --z-drawer: 50;
  --z-modal: 60;
  --z-toast: 70;
}

/* Global editorial paper grain & smooth typography defaults */
html {
  background-color: #FCFCF7;
  color: #2D2926;
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}

.paper-grain::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: var(--z-grain);
  opacity: 0.028;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 256px 256px;
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}
```

### 1.2 Typography System & `next/font/google` Setup

Load all four fonts once in `src/app/layout.tsx` and attach CSS variables to `<html>`:

| Role | Font Family | Google Weights / Styles | CSS Variable | Usage Rules |
|---|---|---|---|---|
| **Display Editorial** | `Aboreto` | `400` (normal) | `--font-aboreto` | Uppercase tracked `H1`/`H2`, monogram titles, hero statements, section emblems. **Always `font-normal` (400)** — never apply faux bold. |
| **Editorial Italic Serif** | `Cormorant Garamond` | `300, 400, 500, 600` (normal + italic) | `--font-cormorant-garamond` | Italic accent clauses inside display headings, poetic pull-quotes, couple testimonials, vignette story subtitles, drop phrases. |
| **UI & Body Sans** | `Instrument Sans` | `400, 500, 600, 700` (normal) | `--font-instrument-sans` | Navigation, paragraphs, buttons, form controls, card descriptions, legal prose, FAQ answers. |
| **Tabular Mono** | `JetBrains Mono` | `400, 500` (normal) | `--font-jetbrains-mono` | Prices (`$350`), savings deltas, audio timestamps (`00:42 / 02:18`), reservation ref codes (`EAA-2026-4F9K`), SKUs, venue distances (`14 mi`), step numbers (`01 / 04`). Always paired with `tabular-nums`. |

#### Fluid Type Scale

| Token / Class | Family | Size (`clamp`) | Line Height | Tracking | Transform | Example |
|---|---|---|---|---|---|---|
| `text-hero` | `Aboreto` | `clamp(2.5rem, 5.8vw, 5.25rem)` | `1.06` | `0.09em` | `uppercase` | Hero headline (`H1`) |
| `text-display` | `Aboreto` | `clamp(1.9rem, 3.6vw, 3.25rem)` | `1.12` | `0.08em` | `uppercase` | Section titles (`H2`) |
| `text-title` | `Aboreto` | `clamp(1.35rem, 2vw, 1.85rem)` | `1.22` | `0.07em` | `uppercase` | Package / card heading (`H3`) |
| `text-editorial-quote` | `Cormorant Garamond` | `clamp(1.35rem, 2.3vw, 2rem)` | `1.38` | `0.01em` | `italic` | Poetic pull-quote / subhead |
| `text-editorial-lead` | `Cormorant Garamond` | `clamp(1.15rem, 1.5vw, 1.4rem)` | `1.45` | `0.01em` | `normal`/`italic` | Card story lead, hero subtitle |
| `text-body-lg` | `Instrument Sans` | `1.0625rem` (`17px`) | `1.65` | `0` | `normal` | Intro paragraphs (`max-w-[64ch]`) |
| `text-body` | `Instrument Sans` | `0.9375rem` (`15px`) | `1.65` | `0` | `normal` | Standard body & legal prose |
| `text-ui` | `Instrument Sans` | `0.8125rem` (`13px`) | `1.35` | `0.08em` | `uppercase` | Nav links, primary buttons |
| `text-eyebrow` | `JetBrains Mono` | `0.6875rem` (`11px`) | `1.4` | `0.18em` | `uppercase` | `01 · CURATED COLLECTION` |
| `text-data` | `JetBrains Mono` | `0.8125rem` (`13px`) | `1.4` | `0.02em` | `tabular-nums` | `$500 · 8 HRS · SKU EAA-TB01` |
| `text-micro` | `Instrument Sans` | `0.75rem` (`12px`) | `1.4` | `0.02em` | `normal` | Footnotes, helper text, policy cues |

### 1.3 Preserved Brand Assets & Optimization Spec

All four verified originals reside in `/home/tommy/.gemini/antigravity/scratch/ever-after-alchemist/public/brand/`. Builders must optimize them before production build (keeping original backups if needed outside `public/` or generating WebP/AVIF derivatives):

| Current File | Defect in Live Site | Rebuild Action & Target | Mandatory `alt` Text |
|---|---|---|---|
| `logo-primary.png` (`1389×1477`, 2.6 MB RGBA PNG) | Massive file weight; `"Ever-After-Alchemis-logo"` typo | Generate `logo-primary.webp` (`≤ 65 KB`, `600px` wide) & `logo-primary-nav.webp` (`≤ 18 KB`, `160px` wide) | `"The Ever After Alchemist monogram logo"` |
| `logo-crest.png` (`1536×1536`, 437 KB JPEG mislabeled `.png`) | Wrong MIME extension & file weight | Re-encode cleanly to `logo-crest.webp` (`≤ 55 KB`, `512×512`) and `favicon`/`apple-touch-icon` derivatives | `"The Ever After Alchemist antique brass crest seal"` |
| `ref-booth-cream.png` (`1085×1450`, 2.3 MB PNG) | Raw PNG weight; `"ChatGPT Image..."` alt text | Optimize to `booth-cream.avif` / `.webp` (`≤ 140 KB` hero, `≤ 75 KB` card, `sizes` responsive) | `"Vintage ivory telephone booth styled with florals for an East Texas wedding"` |
| `ref-booth-detail.png` (`1086×1448`, 2.3 MB PNG) | Raw PNG weight; UUID alt text | Optimize to `booth-detail.avif` / `.webp` (`≤ 120 KB`, `aspect-[3/4]`) | `"Detail view of The Ever After Alchemist rotary audio guestbook handset inside styled booth"` |

- **Iconography:** Strictly `lucide-react` thin-stroke (`strokeWidth={1.25}`) icons or bespoke monoline SVGs (`20px` default, `16px` inline) in `#A68966`, `#6B1A1A`, or `#2D2926`. **Zero Unicode emojis** anywhere in the UI.

### 1.4 Core Component Primitives

| Component | Styling & Behavior Contract |
|---|---|
| **Primary Button** | `bg-oxblood text-ivory hover:bg-oxblood-hover rounded-[2px] px-7 py-3.5 text-ui uppercase tracking-[0.14em] transition-colors duration-300` — min height `44px`. Disabled: `opacity-45 cursor-not-allowed`. |
| **Secondary Button (Light Ground)** | `border border-brass-border text-charcoal hover:border-oxblood hover:text-oxblood bg-transparent rounded-[2px] px-6 py-3.5 text-ui uppercase tracking-[0.14em]` |
| **Secondary Button (Dark Ground)** | `border border-brass-light/60 text-ivory hover:bg-brass-light hover:text-noir rounded-[2px] px-6 py-3.5 text-ui uppercase tracking-[0.14em]` |
| **Ghost Link CTA** | Inline `Instrument Sans` uppercase `12px`, `tracking-[0.14em]`, `border-b border-brass pb-1`, subtle right-arrow shift (`translate-x-1`) on hover. |
| **Editorial Surface Card** | `bg-parchment border border-divider rounded-none` (or `bg-ivory`), zero drop shadow, generous internal padding (`p-6 md:p-8`), hover shifts border subtly to `border-brass-border`. |
| **Provenance Spec Strip** | Hairline-divided 2×2 or 4-col mono metadata band (`SKU`, `Footprint`, `Power`, `Availability`) in `JetBrains Mono 11px` with `border-t border-b border-divider`. |
| **Status Pill** | `rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]` — *Available* (`#EFECE3`/`#2D2926` + sage dot), *Waitlist Only* (`#F6ECEC`/`#6B1A1A`), *Included Free* (`#F6ECEC`/`#6B1A1A` + `border border-oxblood/20`), *Booked* (`#E5DFD3`/`#5E5A56`). |
| **Form Field** | Flat editorial input: `bg-ivory border border-divider focus:border-oxblood rounded-[2px] h-12 px-4 text-body text-charcoal placeholder:text-slate/65`; label above in `JetBrains Mono 11px uppercase tracking-[0.14em] text-charcoal`; error text in `#6B1A1A` paired with `aria-invalid` and `aria-describedby`. |
| **Editorial Accordion** | Zero-box stack separated solely by `1px solid #DAD6CA` hairlines; plus/minus monoline brass SVG rotating `45deg` on expand (`[0.22, 1, 0.36, 1]`). |
| **Audio Waveform Bar** | Deterministic pseudo-peak or real Web Audio synthesizer bars (`2px` wide, `3px` gap, `#D7C7B2` unplayed → `#6B1A1A` played, `#A68966` hover scrub), play/pause circle button (`44×44px`), tabular timestamp `00:18 / 01:04`. |

---

## 2. Spatial & Editorial Rhythm

### 2.1 Grid, Spacing & Architectural Rules

- **Max Frame Widths:** Editorial full-bleed bands `100%`; Inner content frame `max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14`; Standard reading container `max-w-[1280px]`; Long-form legal/story prose `max-w-[760px]`.
- **12-Column Grid:** `grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-5 md:gap-7 lg:gap-8`.
- **Vertical Section Cadence:**
  - Alternating ground surfaces create effortless chapter breaks without heavy box shadows: `Ivory (#FCFCF7)` → `Parchment (#F8F3EB)` → `Ivory (#FCFCF7)` → `Velvet Noir (#171311)` (signature contrast chapter, e.g. Experience Studio teaser or Audio Soundboard) → `Linen (#F2F0E9)` → `Ivory (#FCFCF7)` → `Velvet Noir (#171311)` footer.
  - Section padding: `py-16 md:py-24 lg:py-32` (`64px` / `96px` / `128px`).
  - Hairline rules: `1px solid #DAD6CA` horizontal dividers separating editorial chapters, pricing matrix rows, and FAQ items; `1px solid #D7C7B2` for antique-brass framed accents and editorial portrait mats; `1px solid rgba(196, 168, 130, 0.25)` on `#171311` dark grounds.
- **Photography Framing:**
  - Hero editorial image: `aspect-[4/5]` mobile, `aspect-[3/4]` or full-height split `lg:min-h-[78vh]` desktop; `object-cover object-center`.
  - Rental cards: `aspect-[3/4]` portrait with optional `p-2.5 border border-divider bg-ivory` gallery-mat border.
  - Venue cards & gallery lookbooks: alternating `aspect-[4/5]` (vertical) and `aspect-[16/10]` (landscape estate), never stretched or cropped poorly across breakpoints.
  - Subtle hover image scale: `scale(1.03)` over `900ms` with `[0.22, 1, 0.36, 1]`, strictly clipped inside `overflow-hidden`.
- **Corner Radius Discipline:** Sharp museum framing (`0px`) for photographs, lookbook plates, and structural cards; hairline softened (`2px`) for interactive buttons, inputs, and modals; pills (`9999px`) reserved exclusively for status tags, live indicator dots, and circular play controls.

### 2.2 Sticky Glass Ivory Header & Global Footer

- **Header (`<SiteHeader />`):**
  - `position: sticky; top: 0; z-index: 40; height: 72px` desktop (`64px` mobile).
  - Background: `bg-ivory/88 backdrop-blur-md border-b border-divider` (becomes `bg-ivory/95` on scroll `> 24px`).
  - **Left:** Optimized `logo-primary-nav.webp` + `Aboreto` wordmark (linking to `/`).
  - **Center Nav (Desktop `lg+`, 5–6 crisp links):** `Rentals` (`/rentals`) · `Pricing` (`/pricing`) · `Studio` (`/experience-studio`) · `Gallery` (`/gallery`) · `Venues` (`/venues`) · `About` (`/about`).
  - **Right Actions:** Ghost link `Client Vault` (`/portal`, icon + label) + Primary Oxblood CTA `Reserve` (`/reserve`).
  - **Mobile (`< lg`):** Left brand mark, right `Reserve` compact link + hamburger toggle opening a full-height Parchment slide-over drawer (`focus-trapped`, `Esc` closes, shows all 13 primary/utility links + phone/email/social).
  - **Announcement Micro-Bar (Optional thin `32px` top strip, Velvet Noir `#171311`, `C4A882` / `FCFCF7` text):** `"Booking 2027 East Texas Weddings · Complimentary Delivery in Zone 1 (Tyler, Lindale, Bullard, Arp)"`. Dismissible or static non-intrusive.
- **Footer (`<SiteFooter />`):**
  - Ground: `bg-noir text-ivory` with top `1px solid rgba(196,168,130,0.3)` hairline rule.
  - 4 columns: Brand crest + East Texas positioning · Explore (`Rentals`, `Pricing`, `Experience Studio`, `Gallery`, `Venues`, `About`) · Client Care (`Reserve Your Date`, `Client Vault`, `FAQ`, `Rental Policy`, `Privacy Policy`, `Terms & Conditions`) · Direct Concierge (`events@everafteralchemist.com`, `+1 (214) 466-3979`, HTTPS social links with explicit `aria-label`s).
  - Bottom bar: `© 2026 The Ever After Alchemist. All rights reserved.` + East Texas towns served.

### 2.3 Restrained Luxury Motion Language (Framer Motion)

Put shared motion constants in `src/lib/motion.ts`:

```ts
export const EASE_ALCHEMIST = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  micro: 0.22,    // hovers, focus, pills
  ui: 0.38,       // accordions, tabs, drawers
  reveal: 0.72,   // editorial scroll reveals
  image: 0.9,     // photograph hover drift / ken burns
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;

export const fadeUpEditorial = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.reveal, ease: EASE_ALCHEMIST },
  },
};

export const staggerEditorial = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};
```

- **Global Wrapper:** Wrap app root in `<MotionConfig reducedMotion="user">`.
- **Rules:** Only animate `transform`, `opacity`, and `clip-path`. Keep vertical reveal drift restrained (`≤ 20px`). Use `AnimatePresence mode="wait"` for Experience Studio tab/step transitions and lightbox opens.
- **Strictly Forbidden:** Bouncy spring physics (`stiffness > 300`), aggressive parallax scroll hijacking, blinking/pulsing CTAs, infinite spinning ornaments, or confetti bursts.

### 2.4 Home Page (`/`) Editorial Narrative Arc

1. **Hero (Editorial Split, Ivory):** Left column eyebrow (`EAST TEXAS · TYLER, TX`), `Aboreto` `H1` + `Cormorant Garamond` italic tagline, dual CTAs (`Reserve Your Date` → `/reserve` + `Explore Studio` → `/experience-studio`), subtle proof line (`48-hr Digital Vault · Free Zone 1 Delivery · 50% Retainer to Lock`). Right column framed `booth-cream.webp` with subtle brass corner hairline rule and floating mono caption card (`Vintage Telephone Booth · From $350`).
2. **Signature Statement Band (Parchment):** Centered `Cormorant Garamond` italic manifesto addressing weddings, rehearsal dinners, and East Texas galas, flanked by `1px` brass rules.
3. **Interactive Audio Guestbook Preview (Velvet Noir):** Dark editorial chapter featuring a compact playable **3-sample Soundboard** (*"The Bride's Greeting"*, *"Grandmother's Blessing"*, *"Late-Night Best Man"*) with live waveform animation — solving the live site's `audio=0` gap immediately above the fold/mid-page.
4. **Curated Collection Trio (Ivory):** 3 architectural cards — *Vintage Telephone Booth*, *Vintage Audio Guestbook*, and *Magic Mirror Photo Booth* (`Waitlist Only` pill) — each linking to `/rentals` with transparent price bands and provenance specs.
5. **Featured Bundles & Value Clarity (Parchment):** Clean side-by-side spotlight on *The Forevermore Collection* (`Save $150 / $175` badge resolving the Wix pricing contradiction) and *The Ever After Experience* (Waitlist notice for Mirror component) → CTA to `/pricing`.
6. **Three-Step Ritual (Ivory):** `01 Reserve Your Date` · `02 White-Glove Setup` · `03 Receive Your Vault` (with 48-hr Alchemy Tracker preview linking to `/portal`).
7. **East Texas Venue Showcase & Testimonials (Linen):** Named verified venues (`The Villa Tyler`, `Kiepersol`, `High Hill Farm`, `Dove Hollow Estate`, `Bella Sera Ranch`) + curated couple quotes (editorial serif, clearly labeled realistic East Texas celebration quotes) → CTA to `/venues`.
8. **Final Concierge Callout (Oxblood Dark `#3B0C0C` or Velvet Noir):** Single focused invitation (`Aboreto` headline + `Check Your Date` CTA → `/reserve`).

---

## 3. Complete Route Map, File Ownership & Catalog Single Source of Truth

### 3.1 All 13 App Router Pages

| # | Route | Page File | Rendering | Unique `<title>` (`≤ 60 chars`) | Core Purpose & Key Features |
|---|---|---|---|---|---|
| 1 | `/` | `src/app/page.tsx` | SSG | `The Ever After Alchemist \| East Texas Wedding Rentals` | Flagship editorial narrative, hero, audio teaser, collection trio, bundles, venues |
| 2 | `/rentals` | `src/app/rentals/page.tsx` | SSG | `Curated Rentals \| The Ever After Alchemist` | Filterable collection (Category / Status / Collection), Provenance & Patina spec cards, dimensions, price bands, venue requirements |
| 3 | `/pricing` | `src/app/pricing/page.tsx` | SSG | `Packages & Pricing \| The Ever After Alchemist` | Transparent comparison matrix fixing Booth vs. Forevermore math, Care/Styling Tiers, Keepsake Upsell Ladder, Travel Zones 1–4 summary |
| 4 | `/experience-studio` | `src/app/experience-studio/page.tsx` | SSG + Client Islands | `Experience Studio \| The Ever After Alchemist` | 4-module interactive lab: (a) **Audio Guestbook Soundboard**, (b) **Instant Quote Estimator** (`4h`/`8h`, keepsakes, zone, care tier, 50% retainer), (c) **Live Magic Mirror Frame & Monogram Overlay Previewer**, (d) **Hand-Off to `/reserve`** |
| 5 | `/gallery` | `src/app/gallery/page.tsx` | SSG + Client Islands | `Editorial Lookbook & Gallery \| The Ever After Alchemist` | Filterable Lookbook (All / Audio Booth / Details / Styled Vignettes / Venues), keyboard-navigable Lightbox, "Load This Look" action linking to `/experience-studio` |
| 6 | `/about` | `src/app/about/page.tsx` | SSG | `Why Choose Us \| The Ever After Alchemist` | Replaces blank Wix `/about`: craft ethos, heritage hardware care, hospitality standards, white-glove East Texas team promise |
| 7 | `/venues` | `src/app/venues/page.tsx` | SSG + Client Filter | `East Texas Venues & Zones \| The Ever After Alchemist` | 14 verified active venues across Zones 1–4 (filter by Zone/Style/Capacity), distance from Tyler, transparent zone minimums, venue-partner inquiry CTA (`No` Springs Tyler/Longview, `No` Castle on the Lake) |
| 8 | `/faq` | `src/app/faq/page.tsx` | SSG + JSON-LD | `FAQ \| The Ever After Alchemist` | Categorized hairline accordions (Booking & Retainer, Delivery & Setup, Audio Guestbook, Magic Mirror Waitlist, Keepsakes & Vault, Weather & Cancellation) + `FAQPage` schema |
| 9 | `/reserve` | `src/app/reserve/page.tsx` | SSR/Dynamic + Client | `Reserve Your Date \| The Ever After Alchemist` | Live `/api/availability` date calendar, branch logic (**Open → Concierge Hold Inquiry** vs. **Magic Mirror / Booked → Priority Waitlist**), pre-populated quote from `/experience-studio`, Zod validation, confirmation receipt with ref code |
| 10 | `/portal` | `src/app/portal/page.tsx` | Dynamic + Client | `Client Vault \| The Ever After Alchemist` | Real interactive Memory Vault & Booking Tracker: lookup via Ref Code + Email (`POST /api/portal`), 1-click **"Preview Demo Vault"** (`EAA-DEMO-2026`), timeline tracker (Retainer → Setup → Alchemy Cleanup → Vault Ready), playable sample clips with waveform + transcripts, Side A/B Vinyl Sequencer (`20:00` max/side), payment summary |
| 11 | `/rental-policy` | `src/app/rental-policy/page.tsx` | SSG | `Rental & Cancellation Policy \| The Ever After Alchemist` | Clean semantic policy (`Last Updated: August 13, 2026`): 50% retainer, 14-day balance, 7-day release, cancellation window, 1 free reschedule, weather, damage deposit (5–7 business days), delivery/tax |
| 12 | `/privacy-policy` | `src/app/privacy-policy/page.tsx` | SSG | `Privacy Policy \| The Ever After Alchemist` | Clean semantic 11-section Privacy Policy, table of contents anchors, retention & rights |
| 13 | `/terms` | `src/app/terms/page.tsx` | SSG | `Terms & Conditions \| The Ever After Alchemist` | Clean semantic Terms (single `<h1>`, Texas governing law, fixed Section 21 `Email: events@everafteralchemist.com`) |

### 3.2 API Routes (3 Routes)

| Route | File | Allowed Methods | Responsibility |
|---|---|---|---|
| `/api/inquiries` | `src/app/api/inquiries/route.ts` | `POST` (`405` on others) | Validates booking inquiries, quote snapshots, Magic Mirror waitlist signups, and venue/planner inquiries via Zod; computes authoritative server-side estimate & 50% retainer; generates unique `EAA-YYYY-XXXX` ref code; persists to local JSON ledger (with pluggable storage adapter); returns `201 Created`. |
| `/api/availability` | `src/app/api/availability/route.ts` | `GET` (`405` on others) | Checks date/month & optional `itemId` availability; merges booked calendar + inquiry holds + hard catalog status (`magic-mirror-booth` → always `waitlist`); returns structured availability payload for `/reserve` & `/experience-studio`. |
| `/api/portal` | `src/app/api/portal/route.ts` | `POST`, `PATCH` (`405` on others) | `POST` authenticates/looks up a client reservation & Memory Vault (`refCode` + `email`, including safe public showcase `EAA-DEMO-2026` / `demo@everafteralchemist.com`). `PATCH` persists optional vinyl track order or custom greeting note edits (scoped to verified `refCode` + `email`, blocked/sandboxed on demo record or ephemeral state). |

### 3.3 Legacy Wix Permanent Redirects (`next.config.ts`)

```ts
async redirects() {
  return [
    { source: "/blank", destination: "/reserve", permanent: true },
    { source: "/blank-1", destination: "/rental-policy", permanent: true },
    { source: "/inquiry-services-page", destination: "/reserve", permanent: true },
    { source: "/terms-conditions", destination: "/terms", permanent: true },
  ];
}
```
> Returns HTTP `308 Permanent Redirect` (Next.js standard for `permanent: true`), preserving SEO equity and fixing every broken external/cached Wix link. Also ensure `src/app/sitemap.ts` lists **only the 13 canonical routes** and **excludes** all legacy Wix slugs.

### 3.4 Single Source of Truth — Catalog, Pricing Math & Contradiction Resolution

`src/data/catalog.ts` is the sole authority consumed by UI pages, the Experience Studio estimator, **and** `/api/inquiries` server-side recalculation (never trust client-submitted totals!).

#### Individual Rental Items

| ID / SKU | Name | Status | 4-Hr Rate | 8-Hr Rate | Retail Note / Resolution |
|---|---|---|---:|---:|---|
| `vintage-telephone-booth` / `EAA-TB01` | Vintage Telephone Booth | `available` | `$350` | `$500` | Booth architectural shell, brass signage & curated styling backdrop (Audio Guestbook included at no extra charge when upgraded to *The Forevermore Collection*). |
| `vintage-audio-guestbook` / `EAA-AG01` | Vintage Audio Guestbook *(Phone Only)* | `available` | `$150` | `$175` | Wireless refurbished rotary handset, studio noise isolation, unlimited messages, 48-hr digital Memory Vault & QR table card. |
| `magic-mirror-booth` / `EAA-MM01` | Magic Mirror Photo Booth | **`waitlist`** | `$350` | `$500` | **Waitlist / Coming Soon** — Priority drop enrollment only; excluded from instant reservation locks until launch. |

#### Curated Packages (Contradictions Explicitly Resolved)

| Package ID | Name | Status | Standalone Value (4h / 8h) | Bundle Price (4h / 8h) | Transparent Savings |
|---|---|---|---:|---:|---|
| `forevermore-collection` | The Forevermore Collection *(Booth + Audio Guestbook + Styled Signage)* | `available` | `$500` / `$675` | **`$350`** / **`$500`** | **Save `$150` (4 hr) / Save `$175` (8 hr)** — *Audio Guestbook included complimentary with booth booking!* |
| `ever-after-experience` | The Ever After Experience *(Booth + Audio Guestbook + Magic Mirror)* | **`waitlist`** | `$850` / `$1,175` | **`$650`** / **`$800`** | **Save `$200` (4 hr) / Save `$375` (8 hr)** — *Waitlist booking; locks Booth + Audio immediately upon request, Mirror subject to release.* |

#### Keepsake Upsell Ladder (From Audio Benchmarks Synthesis)

| Add-On ID | Name | Price | Description |
|---|---|---:|---|
| `digital-vault` | Digital Memory Vault *(Included)* | `$0` | 48-hr SLA, Dolby-class voice isolation, searchable transcripts, shareable playlist |
| `heirloom-box-usb` | Walnut & Linen Keepsake Box + Brass USB | `$65` | Engraved brass USB drive, linen presentation box, foil-printed QR keepsake card |
| `heirloom-speaker` | Tabletop Heirloom Audio Speaker | `$89` | Preloaded rechargeable brushed-brass speaker with physical playback controls |
| `custom-vinyl-12` | Custom 12" Pressed Vinyl Record | `$179` | 40-min capacity (Side A `20:00` / Side B `20:00`), custom photo jacket, mastered audio |
| `collectors-book-vinyl` | Printed Transcript Book + Vinyl Box | `$249` | Linen hardcover lyric/voicemail book + custom 12" vinyl + digital MP4 Reel pack |

#### Hospitality Care & Styling Tiers (From Rental Atelier Synthesis)

| Tier ID | Name | Upcharge | Scope |
|---|---|---:|---|
| `essential-setup` | Essential White-Glove Delivery | `$0` *(Included)* | Delivery, placement, soundcheck & scheduled teardown |
| `styled-concierge` | Styled Vignette & Custom Signage | `$75` | Floral/drape harmonization, custom monogram card, pre-event greeting script coach |
| `attendant-stewardship` | Dedicated On-Site Attendant | `$175` (4h) / `$275` (8h) | Active guest invitation, handset guidance, venue-sweep stewardship & teardown |

#### East Texas Travel Zones (Calibrated to `benchmarks-16-20-texas-market.md`)

| Zone | Drive / Distance from Tyler | Priority Towns | Travel Fee | Minimum Order |
|---|---|---|---:|---:|
| `zone-1` | `0–20 mi` / `≤ 30 min` | Tyler, Bullard, Lindale, Arp (*The Villa Tyler, Kiepersol, Eden of East Texas, 6S Ranch, High Hill Farm*) | **`$0` (Free)** | `$150` |
| `zone-2` | `25–42 mi` / `30–45 min` | Jacksonville, Gilmer, Longview, Canton (*The Legacy, Arabella Manor, Dove Hollow Estate, The Chateau of Longview, The G Ranch Venue*) | **`$45`** | `$350` |
| `zone-3` | `45–50 mi` / `45–60 min` | Athens, Palestine, Harleton (*Tara Vineyard, Bella Sera Ranch, Elmwood Gardens / Hummingbird Hollow, Enoch's Stomp*) | **`$95`** | `$500` |
| `zone-4` | `60–90 mi` / `60–90 min` | Terrell, Kaufman, Rockwall (*Chandelier Farms, The Springs Rockwall/Poetry Springs, The Emerson*) | **`$175` (Custom quote)** | `$800` |

> **Verified Venue Exclusion Guardrail:** Do **not** include *The Springs* as a Tyler/Longview venue (their closest locations are Rockwall/Terrell in Zone 4), and do **not** include *Castle on the Lake* (Jacksonville — ceased regular commercial events in 2021).

### 3.5 Repository Structure & File Ownership Matrix

```text
ever-after-alchemist/
├── next.config.ts                      # Security headers, image config, 4 permanent Wix redirects
├── tsconfig.json                       # strict: true, path alias "@/*" -> "./src/*"
├── postcss.config.mjs                  # @tailwindcss/postcss for Tailwind v4
├── package.json                        # Next 15, React 19, Framer Motion, Zod, lucide-react
├── public/
│   ├── brand/                          # Optimized WebP/AVIF logos & booth hero photography
│   ├── images/                         # Editorial gallery plates (named cleanly, no UUID/ChatGPT names)
│   └── audio/                          # Optional short synthesized/sample WAV/MP3 previews
├── data/
│   ├── inquiries.json                  # Runtime local ledger (gitignored in prod; fallback-safe)
│   └── availability-seed.json          # Seeded peak-season dates & holds
├── docs/                               # Phase 1 research + this design-system-spec.md
└── src/
    ├── app/
    │   ├── globals.css                 # Tailwind v4 @theme inline tokens + paper-grain utility
    │   ├── layout.tsx                  # next/font/google, <MotionConfig>, Header/Footer, JSON-LD
    │   ├── sitemap.ts                  # 13 canonical routes only
    │   ├── robots.ts                   # Allow /, disallow /api/
    │   ├── not-found.tsx               # Branded editorial 404 page
    │   ├── page.tsx                    # 1. Home
    │   ├── rentals/page.tsx            # 2. Rentals Catalog
    │   ├── pricing/page.tsx            # 3. Packages & Pricing
    │   ├── experience-studio/page.tsx  # 4. Studio (Soundboard + Estimator + Mirror Previewer)
    │   ├── gallery/page.tsx            # 5. Lookbook Gallery & Lightbox
    │   ├── about/page.tsx              # 6. About / Why Choose Us
    │   ├── venues/page.tsx             # 7. East Texas Venues & Travel Zones
    │   ├── faq/page.tsx                # 8. FAQ + FAQPage JSON-LD
    │   ├── reserve/page.tsx            # 9. Date Availability & Concierge Reserve / Waitlist
    │   ├── portal/page.tsx             # 10. Client Memory Vault & Booking Tracker
    │   ├── rental-policy/page.tsx      # 11. Rental & Cancellation Policy
    │   ├── privacy-policy/page.tsx     # 12. Privacy Policy
    │   ├── terms/page.tsx              # 13. Terms & Conditions
    │   └── api/
    │       ├── inquiries/route.ts      # POST /api/inquiries
    │       ├── availability/route.ts   # GET  /api/availability
    │       └── portal/route.ts         # POST / PATCH /api/portal
    ├── data/
    │   ├── catalog.ts                  # Single source of truth: items, packages, keepsakes, zones
    │   ├── venues.ts                   # 14 verified active East Texas venues + Zone metadata
    │   ├── gallery.ts                  # Editorial lookbook plates, vignettes & alt texts
    │   ├── faq.ts                      # Categorized FAQs (spelling fixed)
    │   ├── audio-samples.ts            # Soundboard clips + waveform peak arrays + transcripts
    │   ├── policies.ts                 # Structured legal text (Aug 13, 2026)
    │   └── demo-portal.ts              # Safe public showcase vault (EAA-DEMO-2026)
    ├── lib/
    │   ├── schemas.ts                  # Shared Zod schemas & inferred TypeScript types
    │   ├── pricing.ts                  # Pure quote calculator (retainer, bundle delta, zone min)
    │   ├── motion.ts                   # EASE_ALCHEMIST, DURATION, variants
    │   ├── store.ts                    # JSON ledger read/write adapter (serverless fallback safe)
    │   ├── audio-synth.ts              # Optional gentle Web Audio tone fallback for preview demos
    │   ├── seo.ts                      # Metadata helper + LocalBusiness/Service/FAQPage builders
    │   └── utils.ts                    # cn(), currency/date formatters, ref-code generator
    └── components/
        ├── layout/
        │   ├── SiteHeader.tsx          # Glass ivory sticky header + mobile drawer
        │   ├── SiteFooter.tsx          # Velvet Noir footer + HTTPS social links
        │   ├── AnnouncementBar.tsx     # Slim top strip
        │   └── SectionShell.tsx        # Consistent spacing, surface tones, hairline rules
        ├── ui/
        │   ├── Button.tsx              # Primary / Secondary / Ghost / Dark variants
        │   ├── StatusPill.tsx          # Available / Waitlist / Included / Booked
        │   ├── Accordion.tsx           # Hairline FAQ accordion
        │   ├── Reveal.tsx              # Framer Motion scroll reveal wrapper
        │   ├── BrassRule.tsx           # Architectural 1px hairline ornament
        │   └── WaveformPlayer.tsx      # Reusable audio preview bar w/ keyboard scrubbing
        ├── catalog/
        │   ├── RentalCard.tsx          # Provenance & Patina card
        │   ├── RentalsBrowser.tsx      # Category/Status/Collection filter grid
        │   └── PricingMatrix.tsx       # Side-by-side matrix w/ bundle savings highlight
        ├── studio/
        │   ├── StudioTabs.tsx          # Roving tabindex module switcher
        │   ├── AudioSoundboard.tsx     # Interactive greeting/guestbook sample studio
        │   ├── QuoteEstimator.tsx      # Live pricing, keepsake ladder, zone & 50% retainer
        │   └── MirrorPreviewer.tsx     # Live Magic Mirror frame, monogram & backdrop preview
        ├── gallery/
        │   ├── GalleryLookbook.tsx     # Filterable masonry/editorial grid
        │   └── LightboxModal.tsx       # Keyboard-accessible full-view plate + vignette CTA
        ├── venues/
        │   └── VenuesDirectory.tsx     # Zone 1–4 filterable cards + travel calculator cue
        ├── reserve/
        │   ├── AvailabilityCalendar.tsx # Interactive month picker calling GET /api/availability
        │   └── ReserveForm.tsx         # Multi-path Zod intake (Reserve / Waitlist / Planner)
        └── portal/
            ├── PortalLookup.tsx        # Ref Code + Email entry + 1-click Demo Vault button
            └── MemoryVaultView.tsx     # Alchemy timeline, player, transcripts, vinyl Side A/B
```

### 3.6 Security Headers & SEO Rules

**`next.config.ts` mandatory response headers:**
- `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; media-src 'self' blob: data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self';` (tighten `'unsafe-eval'` out in production build if possible)
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`

**Structured Data (JSON-LD via `src/lib/seo.ts`):**
- Global layout: `LocalBusiness` (`name: "The Ever After Alchemist"`, `areaServed` covering Tyler, Longview, Lindale, Bullard, Arp, Jacksonville, Gilmer, Canton, Athens, Palestine, Harleton, Terrell, `telephone: "+12144663979"`, `email: "events@everafteralchemist.com"`, `priceRange: "$$"`, `sameAs` with HTTPS Facebook/Instagram/TikTok).
- `/rentals` & `/pricing`: `Service` + `OfferCatalog` mirroring `src/data/catalog.ts`.
- `/faq`: `FAQPage` generated directly from `src/data/faq.ts`.

---

## 4. Data Schemas, API Contracts, Accessibility & Responsiveness

### 4.1 Shared Zod Validation Schemas (`src/lib/schemas.ts`)

```ts
import { z } from "zod";

export const AvailabilityStatusSchema = z.enum([
  "available",
  "limited",
  "booked",
  "waitlist",
  "blocked",
]);

export const DurationHoursSchema = z.union([z.literal(4), z.literal(8)]);

export const TravelZoneIdSchema = z.enum(["zone-1", "zone-2", "zone-3", "zone-4"]);

export const CareTierIdSchema = z.enum([
  "essential-setup",
  "styled-concierge",
  "attendant-stewardship",
]);

export const KeepsakeIdSchema = z.enum([
  "digital-vault",
  "heirloom-box-usb",
  "heirloom-speaker",
  "custom-vinyl-12",
  "collectors-book-vinyl",
]);

export const InquiryTypeSchema = z.enum([
  "reservation",
  "waitlist",
  "planner_trade",
  "corporate_coi",
]);

export const QuoteSelectionSchema = z.object({
  packageId: z.enum([
    "vintage-telephone-booth",
    "vintage-audio-guestbook",
    "forevermore-collection",
    "magic-mirror-booth",
    "ever-after-experience",
  ]),
  durationHours: DurationHoursSchema,
  keepsakeId: KeepsakeIdSchema.default("digital-vault"),
  careTierId: CareTierIdSchema.default("essential-setup"),
  zoneId: TravelZoneIdSchema.default("zone-1"),
  mirrorOverlayStyle: z.string().max(60).optional(),
  mirrorMonogram: z.string().max(40).optional(),
});

export const InquiryRequestSchema = z.object({
  inquiryType: InquiryTypeSchema.default("reservation"),
  clientName: z.string().trim().min(2, "Please share your full name.").max(120),
  partnerName: z.string().trim().max(120).optional(),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\-\s\d]{7,24}$/, "Please enter a valid phone number.")
    .max(24),
  eventDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD date format."),
  eventType: z.enum([
    "wedding",
    "rehearsal_dinner",
    "anniversary",
    "corporate_gala",
    "shower_milestone",
    "other",
  ]),
  guestCount: z.number().int().min(10).max(1500).optional(),
  venueName: z.string().trim().min(2, "Please enter a venue or city.").max(160),
  selection: QuoteSelectionSchema,
  notes: z.string().trim().max(1200).optional(),
  agreedToPolicy: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you understand quotes do not reserve a date until retainer.",
    }),
  }),
});

export const AvailabilityQuerySchema = z.object({
  month: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/)
    .optional(),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  itemId: z.string().max(60).optional(),
});

export const PortalLookupRequestSchema = z.object({
  refCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^EAA-[A-Z0-9]{4}-[A-Z0-9]{4}$/, "Enter a reference like EAA-DEMO-2026."),
  email: z.string().trim().email("Please enter the email on file."),
});

export const PortalPatchRequestSchema = PortalLookupRequestSchema.extend({
  greetingPromptNote: z.string().trim().max(500).optional(),
  vinylSideAOrder: z.array(z.string().max(60)).max(40).optional(),
  vinylSideBOrder: z.array(z.string().max(60)).max(40).optional(),
});
```

### 4.2 Exact API Contracts

All API routes return `Content-Type: application/json; charset=utf-8` and share a predictable error envelope:

```json
{
  "ok": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please review the highlighted fields.",
    "fieldErrors": {
      "email": ["Please enter a valid email address."]
    }
  }
}
```

#### A. `POST /api/inquiries`

**Purpose:** Submit a reservation hold inquiry, Magic Mirror priority waitlist enrollment, planner trade inquiry, or corporate COI request. The server **recalculates** all pricing from `src/data/catalog.ts` via `calculateQuote()`.

- **Request JSON:**
```json
{
  "inquiryType": "reservation",
  "clientName": "Clara Vance",
  "partnerName": "Julian Mercer",
  "email": "clara.vance@example.com",
  "phone": "(903) 555-0192",
  "eventDate": "2027-05-15",
  "eventType": "wedding",
  "guestCount": 180,
  "venueName": "The Villa Tyler",
  "selection": {
    "packageId": "forevermore-collection",
    "durationHours": 8,
    "keepsakeId": "custom-vinyl-12",
    "careTierId": "styled-concierge",
    "zoneId": "zone-1",
    "mirrorOverlayStyle": "classic-crest",
    "mirrorMonogram": "C & J · 05.15.27"
  },
  "notes": "Outdoor loggia courtyard under covered portico.",
  "agreedToPolicy": true
}
```

- **Success Response (`201 Created`):**
```json
{
  "ok": true,
  "data": {
    "refCode": "EAA-2027-4F9K",
    "inquiryType": "reservation",
    "status": "received",
    "submittedAt": "2026-12-19T22:50:12.400Z",
    "responseSla": "Within 24 business hours",
    "eventDate": "2027-05-15",
    "dateAvailability": "available",
    "estimate": {
      "packageName": "The Forevermore Collection",
      "packagePrice": 500,
      "standaloneValue": 675,
      "bundleSavings": 175,
      "keepsakeName": "Custom 12\" Pressed Vinyl Record",
      "keepsakePrice": 179,
      "careTierName": "Styled Vignette & Custom Signage",
      "careTierPrice": 75,
      "travelFee": 0,
      "zoneMinimum": 150,
      "meetsZoneMinimum": true,
      "subtotal": 754,
      "estimatedRetainer50Pct": 377,
      "balanceDueDate": "2027-05-01",
      "note": "Sales tax applied on final invoice unless tax-exempt. A quote does not reserve a date until written confirmation and 50% retainer."
    },
    "portalHint": "Track status anytime at /portal using your reference code and email."
  }
}
```

- **Status Codes:** `201 Created` · `400 Bad Request` (`VALIDATION_ERROR`) · `405 Method Not Allowed` · `422 Unprocessable Entity` (past event date) · `429 Too Many Requests` (optional rate limit) · `500 Internal Server Error`.

#### B. `GET /api/availability`

**Purpose:** Power the interactive availability calendar in `/reserve` and date readiness checks in `/experience-studio`. Supports either `?month=YYYY-MM` (returns full month map) or `?date=YYYY-MM-DD` (single date deep check). Optional `&itemId=...` enforces hard catalog overrides (`magic-mirror-booth` and `ever-after-experience` return `waitlist` status for every future date until launch).

- **Example Request:** `GET /api/availability?month=2027-05&itemId=forevermore-collection`
- **Success Response (`200 OK`):**
```json
{
  "ok": true,
  "data": {
    "month": "2027-05",
    "itemId": "forevermore-collection",
    "catalogStatus": "available",
    "timezone": "America/Chicago",
    "days": [
      { "date": "2027-05-01", "status": "booked", "peakSeason": true, "remainingSlots": 0, "note": "Fully reserved — waitlist open." },
      { "date": "2027-05-08", "status": "limited", "peakSeason": true, "remainingSlots": 1, "note": "Final booking slot remaining." },
      { "date": "2027-05-15", "status": "available", "peakSeason": true, "remainingSlots": 2, "note": null }
    ],
    "summary": {
      "availableCount": 26,
      "limitedCount": 2,
      "bookedCount": 3,
      "waitlistOnly": false
    },
    "updatedAt": "2026-12-19T22:50:12.400Z"
  }
}
```

- **Single-date Response (`?date=2027-05-15&itemId=magic-mirror-booth`, `200 OK`):**
```json
{
  "ok": true,
  "data": {
    "date": "2027-05-15",
    "itemId": "magic-mirror-booth",
    "status": "waitlist",
    "peakSeason": true,
    "remainingSlots": 0,
    "note": "Magic Mirror Photo Booth is currently on Priority Waitlist.",
    "alternatives": [
      {
        "itemId": "forevermore-collection",
        "name": "The Forevermore Collection",
        "status": "available",
        "startingAt": 350
      }
    ],
    "updatedAt": "2026-12-19T22:50:12.400Z"
  }
}
```

- **Status Codes:** `200 OK` · `400 Bad Request` (`INVALID_QUERY` — missing both `month` and `date` or bad format) · `405 Method Not Allowed`.

#### C. `POST /api/portal` (and `PATCH /api/portal`)

**Purpose:** Authenticate/lookup a client's booking tracker & Memory Vault. Always verify `refCode` + lowercase `email` match (return identical `404` message on mismatch to prevent enumeration). Supports a **public read-only/sandboxed demo vault** (`EAA-DEMO-2026` + `demo@everafteralchemist.com`) so couples can preview the full post-event experience live.

- **Request JSON (`POST /api/portal`):**
```json
{
  "refCode": "EAA-DEMO-2026",
  "email": "demo@everafteralchemist.com"
}
```

- **Success Response (`200 OK`):**
```json
{
  "ok": true,
  "data": {
    "isDemo": true,
    "refCode": "EAA-DEMO-2026",
    "coupleTitle": "Evelyn & Rowan",
    "eventDate": "2026-10-17",
    "venueName": "The Villa Tyler",
    "packageName": "The Forevermore Collection (8 Hrs)",
    "status": "vault_ready",
    "alchemyTimeline": [
      { "id": "inquiry", "label": "Inquiry Received", "state": "complete", "date": "2026-04-02" },
      { "id": "retainer", "label": "50% Retainer Confirmed", "state": "complete", "date": "2026-04-05" },
      { "id": "balance", "label": "Final Balance Settled", "state": "complete", "date": "2026-10-03" },
      { "id": "event", "label": "Celebration Captured", "state": "complete", "date": "2026-10-17" },
      { "id": "mastering", "label": "Audio Alchemy & Cleanup", "state": "complete", "date": "2026-10-18" },
      { "id": "vault", "label": "Memory Vault Delivered", "state": "complete", "date": "2026-10-19" }
    ],
    "paymentSummary": {
      "subtotal": 679,
      "retainerPaid": 339.5,
      "balanceDue": 0,
      "balanceDueDate": "2026-10-03",
      "damageDepositStatus": "Not required"
    },
    "vaultStats": {
      "totalMessages": 48,
      "totalDurationSec": 2180,
      "vinylCapacityPerSideSec": 1200,
      "vaultSla": "Delivered in 38 hrs"
    },
    "clips": [
      {
        "id": "clip-01",
        "title": "Couple's Outgoing Greeting",
        "callerName": "Evelyn & Rowan",
        "tag": "Greeting",
        "recordedAt": "17:12",
        "durationSec": 24,
        "side": "A",
        "audioUrl": null,
        "synthPreset": "warm-chord",
        "waveform": [18, 32, 48, 65, 58, 42, 71, 80, 52, 34, 44, 62, 55, 29, 20, 14],
        "transcript": "Thank you for celebrating with us beneath the loggia tonight. Leave us a toast, a piece of marriage advice, or a memory we can replay on our tenth anniversary."
      }
    ],
    "greetingPromptNote": "Warm, candlelit Italian villa reception — invite guests to share their favorite story about how they met us.",
    "deliverables": [
      { "id": "dl-mp3", "label": "Mastered MP3 Archive", "format": "ZIP · 48 tracks", "available": true },
      { "id": "dl-transcript", "label": "Searchable Transcript Book", "format": "PDF · Print-ready", "available": true },
      { "id": "dl-reel", "label": "Highlight MP4 Reel (9:16)", "format": "MP4 · Captioned", "available": true }
    ]
  }
}
```

- **`PATCH /api/portal` Response (`200 OK`):** Accepts `PortalPatchRequestSchema`, persists updates for real client records (or returns `"saved": true, "demoPreview": true` for `EAA-DEMO-2026` without mutating the shared demo fixture).
- **Error Status Codes:** `400 Bad Request` (`VALIDATION_ERROR`) · `404 Not Found` (`PORTAL_NOT_FOUND`: `"We could not match that reference code and email."`) · `405 Method Not Allowed`.

> **Persistence Note:** `src/lib/store.ts` writes to `data/inquiries.json` on local/Node runtimes and gracefully falls back to an in-memory map if the deployment filesystem is read-only (e.g., serverless preview). The interface is intentionally repository-patterned so Postgres/Neon can drop in later with zero changes to API schemas.

### 4.3 Accessibility Specification (WCAG 2.1 AA — Mathematically Verified)

#### Verified Contrast Matrix

| Foreground Token | Background Token | Computed Ratio | WCAG 2.1 Rating | Approved Usage |
|---|---|---:|---|---|
| Oxblood Burgundy `#6B1A1A` | Porcelain Ivory `#FCFCF7` | **11.41:1** | **AAA** (Normal & Large) | Buttons, links, headings, badges |
| Oxblood Hover `#4E1111` | Porcelain Ivory `#FCFCF7` | **14.45:1** | **AAA** | Hover states, error text |
| Oxblood Dark `#3B0C0C` | Porcelain Ivory `#FCFCF7` | **16.41:1** | **AAA** | High-contrast labels |
| Oxblood Burgundy `#6B1A1A` | Warm Parchment `#F8F3EB` | **10.63:1** | **AAA** | Card CTAs, accents |
| Oxblood Burgundy `#6B1A1A` | Alabaster Linen `#F2F0E9` | **10.30:1** | **AAA** | Recessed bands |
| Oxblood Burgundy `#6B1A1A` | Oxblood Tint `#F6ECEC` | **10.14:1** | **AAA** | Waitlist / Included pills |
| Espresso Charcoal `#2D2926` | Porcelain Ivory `#FCFCF7` | **14.01:1** | **AAA** | Primary body & headings |
| Espresso Charcoal `#2D2926` | Warm Parchment `#F8F3EB` | **13.05:1** | **AAA** | Card body copy |
| Velvet Noir `#171311` | Porcelain Ivory `#FCFCF7` | **17.94:1** | **AAA** | Display titles |
| Warm Slate `#5E5A56` | Porcelain Ivory `#FCFCF7` | **6.64:1** | **AA** (AAA-Large) | Secondary body, captions |
| Warm Slate `#5E5A56` | Warm Parchment `#F8F3EB` | **6.19:1** | **AA** (AAA-Large) | Card meta |
| Warm Slate `#5E5A56` | Champagne Sand `#E5DFD3` | **5.15:1** | **AA** | Pill muted text |
| Porcelain Ivory `#FCFCF7` | Velvet Noir `#171311` | **17.94:1** | **AAA** | Footer & dark band text |
| Brass Light `#C4A882` | Velvet Noir `#171311` | **8.15:1** | **AAA** | Dark-band eyebrows & accents |
| Brass Light `#C4A882` | Oxblood Dark `#3B0C0C` | **7.45:1** | **AAA** | Dark oxblood callout labels |
| Champagne Brass `#A68966` | Velvet Noir `#171311` | **5.62:1** | **AA** | Dark-band links & rules |
| Brass Light `#C4A882` | Oxblood Burgundy `#6B1A1A` | **5.19:1** | **AA** | Accents on oxblood buttons/bands |
| Champagne Brass `#A68966` | Porcelain Ivory `#FCFCF7` | **3.19:1** | **AA-Large / UI Only** | **⚠ NEVER use for small `<24px` body text on ivory!** Use ONLY for hairline borders, icons, ornaments, or `≥24px` display glyphs. |
| Brass Accessible Text `#7A6042` | Porcelain Ivory `#FCFCF7` | **5.70:1** | **AA** (AAA-Large) | Mandatory replacement when warm-bronze small text (`11px–15px`) is desired on `#FCFCF7` / `#F8F3EB` (`5.31:1`). |

#### Mandatory A11y Engineering Controls

1. **Focus Rings:** Never remove outlines without replacement. Global rule:
   - On light grounds: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood`
   - On dark (`#171311` / `#3B0C0C`) grounds: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-light`
2. **Skip Link:** First focusable element in `<body>`: `"Skip to main content"` (`sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-70 bg-oxblood text-ivory`).
3. **Reduced Motion:** Global `<MotionConfig reducedMotion="user">`; waveform playback falls back to static progress highlight with no oscillating transforms when `prefers-reduced-motion: reduce`.
4. **Keyboard Navigation Matrix:**
   - **Mobile Drawer & Gallery Lightbox:** Focus trap inside dialog, `Escape` closes, focus restores to triggering element. Lightbox supports `ArrowLeft` / `ArrowRight` plate cycling.
   - **Studio Tabs & Filter Bars:** `role="tablist"`, roving `tabindex`, `ArrowLeft` / `ArrowRight` switching, `aria-selected`.
   - **Accordions:** Native `<button aria-expanded aria-controls>` toggling semantic panel.
   - **Audio Waveform Player:** Play/Pause `<button>` (`Space`/`Enter`), scrub slider (`role="slider"`, `aria-valuemin="0"`, `aria-valuemax`, `aria-valuenow`, `ArrowLeft`/`ArrowRight` ±5s).
   - **Live Announcements:** `aria-live="polite"` regions on live Quote Estimator total updates, Availability Checker date lookup results, and Form Submission confirmations.
5. **Semantic Landmarks & Alt Hygiene:** Exactly one `<h1>` per route; `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, `<footer>`; explicit `aria-label` on all social icon links (`"Instagram"`, `"Facebook"`, `"TikTok"`).

### 4.4 Mobile Responsiveness Rules (`390px`, `768px`, `1440px`)

| Aspect | Mobile (`390px` base, `< 640px`) | Tablet (`768px`, `md`) | Desktop (`1440px`, `xl+`) |
|---|---|---|---|
| **Container Gutter** | `px-5` (`20px`) | `px-8` (`32px`) | `px-14` (`56px`), `max-w-[1440px]` |
| **Header** | `64px` height; Brand mark + compact `Reserve` + Menu drawer button | `68px` height; Brand + drawer (or condensed links) | `72px` height; Full 6-link center nav + `Client Vault` + `Reserve` CTA |
| **Hero Layout** | Single-column stack: editorial headline & CTAs *above* `aspect-[4/5]` photo | Single-col or balanced 50/50 split | Asymmetric 12-col split (`lg:col-span-6` / `lg:col-span-6`), `min-h-[76vh]` |
| **Grids (Rentals, Venues, Gallery)** | `1 col` (`gap-6`); filter pills scroll horizontally (`overflow-x-auto no-scrollbar`) with subtle edge fade | `2 cols` (`gap-6`) | `3 cols` (Rentals/Venues), `3–4 cols` alternating editorial Gallery |
| **Pricing Matrix** | Stacked cards with explicit feature lists + `Save $150/$175` header ribbon | 2-up package cards | Full hairline-ruled 3–4 column comparison matrix |
| **Experience Studio** | Single-column flow + **sticky bottom summary bar** (`bg-ivory/95 border-t border-divider`, height `68px`, safe-area `pb-[env(safe-area-inset-bottom)]`) showing Estimated Total + `Reserve →` | Stacked tabs + compact sticky summary panel | 12-col split (`lg:col-span-7` interactive controls / `lg:col-span-5` sticky Quote Receipt) |
| **Portal / Memory Vault** | Single-column clip cards, collapsible transcript drawer, stacked Side A / Side B lists | 2-column timeline + clip player | 12-col studio layout (`col-span-7` waveform & clips / `col-span-5` vinyl sequencer & timeline) |
| **Touch Targets** | Minimum **`44×44px`** on all buttons, nav triggers, calendar day cells, play controls, checkboxes | `≥ 44×44px` | `≥ 40px` desktop density (`44px` primary CTAs) |
| **Overflow Rule** | **Strict zero horizontal body overflow** (`overflow-x: clip` on wrapper, never masking layout bugs). Tables wrap in `overflow-x-auto` containers. | Zero horizontal overflow | Zero horizontal overflow |
| **Image `sizes` Attribute** | `100vw` | `50vw` | `33vw` cards / `50vw` hero |

---

## 5. Phase 3 Verification & QA Acceptance Checklist

Before marking the rebuild complete, verification agents must confirm:

- [ ] **Build & Types:** `npm run build` and `tsc --noEmit` succeed with zero errors and zero warnings breaking strictness.
- [ ] **Routes & Redirects:** All 13 canonical routes return `HTTP 200`; `/blank` → `/reserve`, `/blank-1` → `/rental-policy`, `/inquiry-services-page` → `/reserve`, `/terms-conditions` → `/terms` return permanent `308`.
- [ ] **API Contracts:**
  - `POST /api/inquiries` rejects invalid payloads with `400` + `fieldErrors`, computes totals server-side (ignoring tampered client prices), and returns `201` with `EAA-YYYY-XXXX`.
  - `GET /api/availability` returns structured monthly & single-date JSON; `magic-mirror-booth` always returns `status: "waitlist"`.
  - `POST /api/portal` validates `EAA-DEMO-2026` / `demo@everafteralchemist.com` (`200`), rejects mismatch with uniform `404`.
- [ ] **Pricing & Inventory Integrity:** *The Forevermore Collection* displays explicit `$150` / `$175` bundle savings vs. standalone value; *Magic Mirror Photo Booth* cannot be mistaken for instant-available inventory.
- [ ] **SEO & Hygiene:** Single `<h1>` on all 13 routes; zero `"AFter"`, `"Alchemis-logo"`, `"Unlimites"`, `"edition"`, `"unforgetable"`, `"before you event"`, `"ChatGPT Image"`, or `http://` Instagram strings anywhere in rendered HTML.
- [ ] **Security Headers:** CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS present on document responses.
- [ ] **Visual & Responsive Audit:** Browser screenshots captured at `390px`, `768px`, and `1440px` across Home, Pricing, Experience Studio, Reserve, and Portal — confirming zero overflow, loaded `Aboreto` / `Cormorant Garamond` / `Instrument Sans` / `JetBrains Mono` fonts, crisp photography, and balanced luxury editorial rhythm.
- [ ] **Accessibility:** Zero WCAG AA contrast violations (especially confirming `#A68966` is never used for small `<24px` text on light ivory), visible focus rings, keyboard modal/lightbox/tab operation, and reduced-motion respect.
- [ ] **Venue Accuracy:** *The Springs* is NOT listed in Tyler/Longview, and *Castle on the Lake* is NOT listed as an active venue.

---
*End of Specification — Ready for Phase 2 Scaffolding & Phase 3 Feature Construction.*
