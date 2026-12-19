# REA Forensic Site Audit — The Ever After Alchemist

**Target:** `https://www.everafteralchemist.com/`  
**Audit Date:** December 19, 2026  
**Auditor:** Agent 1 — REA Forensic Site Auditor  
**Platform Observed:** Wix Thunderbolt SSR behind Cloudflare (`server: cloudflare`, `x-wix-request-id` present)  
**Browser Runtime:** Chromium `158.0.8127.36` (controlled headless launch via REA `capture_browser_scenario`, 23,306 ms total duration, complete capture)

---

## 1. Executive Summary & Audit Scope

An evidence-backed forensic audit of all publicly listed pages of `https://www.everafteralchemist.com/` (10 routes discovered via `https://www.everafteralchemist.com/pages-sitemap.xml`, `lastmod: 2026-11-04`) was completed using REA browser scenario replay plus direct HTTP/DOM/asset verification.

While the business possesses **genuinely strong luxury brand DNA** (a cohesive warm-ivory/espresso/antique-brass/oxblood palette, distinctive monogram/crest logos, clear East Texas / Tyler TX wedding positioning, and thoughtful legal policies), its live Wix implementation exhibits **critical structural, pricing, content, SEO, accessibility, security, and performance defects** that actively erode trust and conversion:

- **1.01–1.87 MB raw HTML per page** (54–71 `<script>` tags, 629–686 KB inline JS, 338 KB–1.18 MB inline CSS, 915–942 Wix static/parastorage references) delivering as little as **330–2,794 visible characters** of marketing copy.
- **Abandoned / empty and auto-generated URLs indexed in sitemap**: `/about` renders an empty page (no `<main>` landmark, 330 header/footer chars only); `/blank` hosts the primary booking form; `/blank-1` hosts the Rental & Cancellation Policy; `/inquiry-services-page` exposes unedited AI-generated Wix template copy.
- **Direct pricing & inventory contradictions**: The **Vintage Telephone Booth** ($350 / $500) is priced identically to **The Forevermore Collection** (Booth + Audio Guestbook, $350 / $500), effectively pricing the $150/$175 guestbook at $0 when bundled without messaging it as a bundle discount. The **Magic Mirror Photo Booth** is flagged `"*photobooth Not available at this time"` on `/pricing`, yet remains bundled into **The Ever After Experience** ($650 / $800) and selectable in the `/blank` booking dropdown.
- **Unpolished copy & raw AI filenames**: Multiple spelling/grammar errors, raw `*` markdown-style asterisks, raw emoji icons, `"Alchemis-logo"` alt-text typo site-wide, `"ChatGPT Image Aug ..."` and UUID filenames exposed as `<img>` alt text, `"The Ever AFter Alchemist"` casing typo in every page's Wix internal title config, and `Website: events@everafteralchemist.com` in Terms & Conditions.
- **Zero luxury interactive proof**: No instant quote estimator, no live date availability calendar, no playable audio guestbook demo (`<audio>` = 0, `<video>` = 0), no event gallery, no testimonials, and no venue partnerships.

### REA Evidence Ledger

| Evidence ID | Type | Scope / Step |
|---|---|---|
| `ev_e27423ae425477a7971a9d80c72f13a6ff7bb0c2c3f8fb0b366fc95a730903cd` | Parent `capture_browser_scenario` | Full 16-step replay across 8 core routes (`completeness: "complete"`, `authority: "controlled-replay"`) |
| `ev_86661f7cd2a74f593a502e60e2aae1996a0aecb4d151ebc3c721860e689bea29` | `inspect_analysis_view` (`summary`) | Scenario summary, step status table, final accessibility tree (`/inquiry-services-page`, step 15) |
| `ev_99b6182adcf81e83c36e3a994ee458e067753083b1a97a6139fb839d94a76ff9` | `inspect_analysis_view` (`steps`) | All 16 step records (`step_index` 0–15), elapsed timings, sanitized URLs |
| `ev_b2be82d83cfa323b7cd1c235296ed2a1917ed1b7ce438e485873d0105e781c6c` | `inspect_analysis_view` (`text`/a11y) | Step 1 — Home `/` (4,330 bytes) |
| `ev_a87aaae720721fc2f283172f9babb4b54325ed8712a43d6844c9df8208f97b29` | `inspect_analysis_view` (`text`/a11y) | Step 3 — `/rentals` (5,580 bytes) |
| `ev_555e6916636df545e4cb6fb8eb8dfde61407fe8c2e7e857e6d12797632f65389` | `inspect_analysis_view` (`text`/a11y) | Step 5 — `/pricing` (6,563 bytes) |
| `ev_f07a944fbd324a0e17473323184a061c80f2348d077c67ae119c9bc191f795a7` | `inspect_analysis_view` (`text`/a11y) | Step 7 — `/about` (3,626 bytes; confirms empty body / no `<main>`) |
| `ev_814eb03817091aef8b89a2766351d78771c8867a38378a18ab9eb255930c00ff` | `inspect_analysis_view` (`text`/a11y) | Step 9 — `/faq` (4,763 bytes) |
| `ev_b510c5056e1bc628b390b0e93e57682a9ec9c5708f343602a25194755103fdd1` | `inspect_analysis_view` (`text`/a11y) | Step 11 — `/blank` (5,210 bytes) |
| `ev_ae72e536b2ec7f4398d89cc2e060e88c2c94812fdf56bd037ec7b50ddc2ad2a2` | `inspect_analysis_view` (`text`/a11y) | Step 13 — `/blank-1` (16,105 bytes) |

> **Scope note:** Observations distinguish controlled replay (REA accessibility captures) from direct HTTP/HTML inspection (Python `urllib`, PIL, `file`). Network bodies and response headers were excluded from the REA scenario capture (`network: false`) and collected separately via direct HTTP requests.

### Live Route Inventory & Raw Wix Bloat Metrics

All 10 sitemap routes return `HTTP 200`, `cache-control: public,max-age=0,must-revalidate`, `strict-transport-security: max-age=31556952`, `x-content-type-options: nosniff`, with **no `content-security-policy` and no `x-frame-options` header**.

| Route | Raw HTML | `<script>` (Inline JS) | `<style>` (Inline CSS) | Wix Static Refs | Visible Text | `<h1>` Count | Key Status |
|---|---:|---:|---:|---:|---:|---:|---|
| `/` | 1,521,459 B | 71 (686 KB) | 29 (755 KB) | 935 | 1,776 chars | 1 | Raw ChatGPT alt text, emojis, keyword-stuffed meta |
| `/rentals` | 1,398,466 B | 56 (631 KB) | 24 (402 KB) | 921 | 1,485 chars | **0** | Raw ChatGPT & UUID alt text, missing `<h1>` |
| `/pricing` | 1,573,179 B | 56 (642 KB) | 24 (457 KB) | 920 | 2,723 chars | **2** | Contradictory pricing, availability bug, typos |
| `/about` | 1,010,272 B | 54 (630 KB) | 21 (338 KB) | 915 | **330 chars** | **0** | **Completely blank body** (indexed in sitemap) |
| `/faq` | 1,523,870 B | 54 (630 KB) | 24 (809 KB) | 921 | 1,696 chars | 1 | Lowercase `<h1>`, typo `"before you event"` |
| `/blank` | 1,713,444 B | 71 (682 KB) | 31 (961 KB) | 942 | 767 chars | **0** | Auto-generated slug for primary Booking page |
| `/blank-1` | 1,037,703 B | 54 (630 KB) | 23 (353 KB) | 917 | 10,142 chars | 1 | Auto-generated slug for Rental Policy, raw `*` bullets |
| `/inquiry-services-page` | 1,873,256 B | 56 (640 KB) | 24 (1,177 KB) | 930 | 1,934 chars | 1 | **Raw AI template copy**, missing meta description |
| `/privacy-policy` | 1,044,281 B | 54 (631 KB) | 23 (359 KB) | 917 | 8,209 chars | 1 | Solid policy structure; heavy Wix wrapper |
| `/terms-conditions` | 1,049,001 B | 56 (629 KB) | 24 (357 KB) | 916 | 16,915 chars | **136** | Every paragraph tagged as `<h1>`; mislabeled email |

> `robots.txt` (677 B) allows `/` with Wix auto-generated comments and `Content-Signal: search=yes, ai-input=yes, ai-train=yes`; it blocks `PetalBot` and sets `Crawl-delay: 10` for `dotbot` and `AhrefsBot`.

---

## 2. Complete Defect Inventory

### A. Critical Severity

1. **Completely blank `/about` ("Why Choose Us") page in live sitemap**
   - **Evidence:** REA `ev_f07a944fbd324a0e17473323184a061c80f2348d077c67ae119c9bc191f795a7` shows **no `<main>` landmark** between `<banner>` and `<contentinfo>`; HTTP fetch returns 1.01 MB of HTML for only 330 visible characters (header + footer text).
   - **Impact:** Users and search engines landing on `/about` (`title: "Why Choose Us | Ever After Alchemist"`) hit an empty white canvas. Meanwhile, the navbar link `"Why Choose Us"` actually routes to `/#Our%20Story`, creating a broken orphaned route in `pages-sitemap.xml`.

2. **Broken / auto-generated slugs indexed publicly**
   - `/blank` — primary reservation form (`REQUEST YOUR DATE`, REA `ev_b510c5056e1bc628b390b0e93e57682a9ec9c5708f343602a25194755103fdd1`). Every `"RESERVE"` and `"REQUEST YOUR DATE"` button site-wide points to `/blank`.
   - `/blank-1` — legal `Rental & Cancellation Policy` (REA `ev_ae72e536b2ec7f4398d89cc2e060e88c2c94812fdf56bd037ec7b50ddc2ad2a2`).
   - `/inquiry-services-page` — orphaned page containing **unedited Wix AI template copy** (REA `ev_86661f7cd2a74f593a502e60e2aae1996a0aecb4d151ebc3c721860e689bea29`), e.g.: *"It streamlines the reservation process, offers real-time availability, and collects valuable customer information for follow-up... Designed to generate leads... Serves as a lead magnet for inquiries and bookings."* (Note: it falsely promises "real-time availability" and a "curated online gallery" that do not exist.)

3. **Pricing contradictions & unavailable inventory still sold in bundles/forms**
   - **Telephone Booth vs. Forevermore Collection pricing anomaly (`/pricing` HTML `<main>` & REA `ev_555e6916636df545e4cb6fb8eb8dfde61407fe8c2e7e857e6d12797632f65389`):**
     - `Vintage Telephone Booth` alone: **Up to 4 hrs `$350` | Up to 8 hrs `$500`**
     - `Vintage Audio Guestbook` (*Phone only*): **Up to 4 hrs `$150` | Up to 8 hrs `$175`**
     - `The Forevermore Collection` (Booth **+** Audio Guestbook + curated styling): **Up to 4 hrs `$350` | Up to 8 hrs `$500`** — identical price to the booth alone! Couples cannot tell whether the booth includes a phone or whether the bundle saves $150/$175.
   - **Magic Mirror Photo Booth availability contradiction:**
     - Marked `"*photobooth Not available at this time"` (incorrectly rendered as an `<h1>`!) under individual rentals on `/pricing` (`$350` / `$500`).
     - Yet **still included** in `The Ever After Experience` (`Vintage Telephone Booth + Vintage Audio Guestbook + Magic Mirror Photo Booth` at **4 hrs `$650` | 8 hrs `$800`**).
     - And **still selectable** as standalone `"Magic Mirror Photo Booth"` as well as `"Ever After Experience ~4hr"` / `"Ever After Experience ~8hr"` inside the `/blank` booking form dropdown.

### B. High Severity

4. **Insecure `http://` Instagram link site-wide**
   - Every page footer links to `http://www.instagram.com/everafteralchemist` (unencrypted HTTP), while Facebook and TikTok use `https://`. Confirmed across all 10 routes (`http_instagram: true`) and REA accessibility snapshots.

5. **Non-functional Wix `Log In` portal in global header**
   - Every page renders a `button "Log In"` in the top navigation bar even though there is no customer portal, client dashboard, booking tracker, or audio vault behind it — causing dead-end confusion for brides and planners.

6. **Severe HTML/JS/CSS bloat & image format/weight defects**
   - 1.01–1.87 MB HTML documents before external JS/images.
   - `logo-primary.png` is **2.6 MB** (1389×1477 RGBA PNG); `ref-booth-cream.png` is **2.3 MB**; `ref-booth-detail.png` is **2.3 MB**.
   - `logo-crest.png` is served by Wix CDN with `Content-Type: image/png` despite being **JPEG image data** (1536×1536 RGB JPEG, 437 KB).
   - Missing `Content-Security-Policy` and `X-Frame-Options` response headers.

7. **SEO & semantic heading failures**
   - **Internal page title typo** on every route (`"c1dmp","title":"The Ever AFter Alchemist"` — capital `F`).
   - **Homepage `<title>` (75 chars, truncated in SERPs):** `"The Ever After Alchemist | East Texas Wedding Rentals. luxury event rentals"` (period instead of separator, lowercase `"luxury event rentals"` tacked on).
   - **Homepage keyword-stuffed meta description (212 chars, over 160-char limit):** `"...Request a quote today.luxury event rentals "` (missing space after period, trailing space, appended keyword phrase).
   - **Missing meta description:** `/inquiry-services-page` has `meta_desc: null` and `og_desc: null`.
   - **Heading hierarchy failures:** `/rentals`, `/about`, and `/blank` have **0 `<h1>` tags**; `/pricing` has **2 `<h1>` tags** (second is `"*photobooth Not available at this time"`); `/terms-conditions` has **136 `<h1>` tags** (entire legal document formatted as `<h1>`!). `/faq` `<h1>` is all lowercase (`"frequently asked questions"`).
   - **Weak structured data:** Only minimal `WebSite` JSON-LD exists; no `LocalBusiness`, `EventRental` / `Service`, `Offer`, or `FAQPage` schema.

8. **Accessibility & exposed AI-generation filenames**
   - Site-wide logo `alt` & link text typo: **`"Ever-After-Alchemis-logo"`** (missing `t` in *Alchemist*) in both header and footer.
   - Raw AI/UUID filenames exposed in `<img>` alt text:
     - `/` hero: `"ChatGPT Image Aug 20, 2026, 10_18_33 AM.png"`
     - `/rentals`: `"ChatGPT Image Aug 9, 2026, 01_41_34 PM.png"` and `"ea81a934-8eb2-4213-9297-de65b3956c3f.png"`
   - All three Social Bar links have generic inaccessible text `"Social Bar item"` instead of `"Facebook"`, `"Instagram"`, `"TikTok"`.

### C. Medium Severity — Copy Typos & Raw Formatting

| Page | Observed Copy Defect | Correction Needed |
|---|---|---|
| `/pricing` | `"Unlimites guest messages"` | `"Unlimited guest messages"` |
| `/pricing` | `"A stunning edition to any celebration"` | `"A stunning addition to any celebration"` |
| `/pricing` | `"Ready to create something unforgetable?"` | `"Ready to create something unforgettable?"` |
| `/pricing` | `"WHATS INCLUDED"` (appears 3×, missing apostrophe; misplaced *below* the list for Audio Guestbook) | `"What's Included"` (consistently above list) |
| `/pricing` | Raw markdown asterisks: `"*Phone only*"`, `"*photobooth Not available at this time"` | Styled badge / status pill (`"Phone Only"`, `"Waitlist / Coming Soon"`) |
| `/faq` | `"...remaining balance due before you event."` | `"...remaining balance due before your event."` |
| `/faq` | `"frequently asked questions"` (all lowercase `<h1>`) | `"Frequently Asked Questions"` |
| `/faq` | `"We serve East Texas area and surrounding areas"` (awkward phrasing) | `"We serve the East Texas area and surrounding communities"` |
| `/` | `"all inclusive and hassle free"` | `"all-inclusive and hassle-free"` |
| `/` | Raw Unicode emoji icons (`❤`, `📞`, `✨`, `🚚`) + mixed casing (`"full-service setup"`, `"heartfelt messages"` vs `"Luxury Styling"`) | Crisp monoline gold/espresso SVG icons + consistent title casing |
| `/blank-1` | Raw `*` asterisk bullets in prose (`"*Ever After Alchemist..."`, `"*Extreme temperatures or weather*"`) | Proper semantic `<ul>`/`<li>` lists |
| `/terms-conditions` | Section 21: `"Website: events@everafteralchemist.com"` | `"Email: events@everafteralchemist.com"` |
| Site-wide | `"Ever-After-Alchemis-logo"` alt text; `"The Ever AFter Alchemist"` Wix config title | `"The Ever After Alchemist"` |

### D. Brand / Luxury Experience Gaps

- **No instant quote estimator / package builder:** Visitors must read text blocks, guess whether the Audio Guestbook is included with the Booth, and wait up to 24 hours for email reply.
- **No date availability check / interactive calendar:** Even though `/inquiry-services-page` falsely advertises "real-time availability," `/blank` only offers a blind date picker with no booked/available indicator.
- **No playable audio guestbook demo:** Zero `<audio>` or `<video>` tags exist on any page (`audio=0`, `video=0`). Visitors cannot *hear* sample greetings or guest messages — the core emotional selling point of an audio guestbook.
- **No real event gallery / lookbook:** Zero curated wedding photography carousel, lightbox, or styled venue setups (despite `/inquiry-services-page` claiming a "Gallery Portfolio Showcase").
- **No testimonials or East Texas venue partnerships:** Zero couple quotes, ratings, or featured venues (Tyler, Longview, Lindale, Kilgore, Bullard, Flint, etc.) to build regional luxury trust.
- **Intrusive third-party cookie dialog:** Usercentrics Consent Management banner covers significant mobile/desktop viewport immediately on navigation even with no analytics/marketing opt-in experience clearly explained.
- **Pricing page missing direct Forevermore / Ever After package visibility in initial accessibility scan / card layout clarity:** Package comparison is buried at the bottom of a flat vertical list without a clean side-by-side matrix or clear bundle savings badge.

---

## 3. Authentic Brand Assets Preserved

### Downloaded Brand & Reference Assets

All authentic assets were downloaded directly into `/home/tommy/.gemini/antigravity/scratch/ever-after-alchemist/public/brand/` and verified with `file` and Python `PIL`:

| Local File | Source URL | HTTP / Bytes | Verified Dimensions & Actual Format | Notes |
|---|---|---|---|---|
| `logo-primary.png` | `https://static.wixstatic.com/media/412bad_e1a43702db52459a99aa7feb649167ed~mv2.png` | 200 / 2,697,655 B (2.6 MB) | `1389×1477`, RGBA, PNG | Primary transparent logo — optimize to WebP/AVIF & smaller PNG in rebuild |
| `logo-crest.png` | `https://static.wixstatic.com/media/412bad_70783a1a802a48dca0445865b5f9b8e9~mv2.png` | 200 / 447,134 B (437 KB) | `1536×1536`, RGB, **JPEG** | Server sends `image/png` header for JPEG bytes — rename/re-encode cleanly |
| `ref-booth-cream.png` | `https://static.wixstatic.com/media/412bad_4f51df514c0c473680dd2565b088350b~mv2.png` | 200 / 2,352,941 B (2.3 MB) | `1085×1450`, RGB, PNG | **URL correction:** brief URL ending `...b5f9b8e9` returned `403 Forbidden`; live `/rentals` HTML supplied `...88350b` |
| `ref-booth-detail.png` | `https://static.wixstatic.com/media/412bad_bfe94e6c10b24a03a2704e2423757fe3~mv2.png` | 200 / 2,354,158 B (2.3 MB) | `1086×1448`, RGB, PNG | Booth detail reference photo — optimize heavily for web |

### Authentic Brand Color Palette (Extracted from Wix `--color_*` Variables)

| Token Role | Wix Var IDs | RGB | Hex |
|---|---|---|---|
| **Primary Cream / Ivory Ground** | `--color_0, 1, 11, 36, 50, 53, 56, 57, 60` | `rgb(252, 252, 247)` | `#FCFCF7` |
| **Soft Linen / Alabaster** | `--color_2, 6, 12, 16, 21, 26, 31, 38` | `rgb(242, 240, 233)` | `#F2F0E9` |
| **Warm Parchment** | `--color_44` | `rgb(248, 243, 235)` | `#F8F3EB` |
| **Champagne Sand** | `--color_43` | `rgb(229, 223, 211)` | `#E5DFD3` |
| **Warm Stone / Greige (Borders)** | `--color_3, 7, 13, 17, 22, 27, 32, 39, 54, 55, 63` | `rgb(218, 214, 202)` | `#DAD6CA` |
| **Antique Brass / Muted Gold (Accent)** | `--color_8, 18, 41, 48, 51, 58, 59, 61, 62` | `rgb(166, 137, 102)` | `#A68966` |
| **Oxblood / Vintage Burgundy (Signature Accent)** | `--color_23, 28, 33, 42` | `rgb(107, 26, 26)` | `#6B1A1A` |
| **Warm Taupe / Muted Body Ink** | `--color_4, 9, 14, 19, 24, 29, 34, 40` | `rgb(94, 90, 86)` | `#5E5A56` |
| **Espresso Charcoal (Primary Ink)** | `--color_5, 10, 15, 20, 25, 30, 35, 37, 45–47, 49, 52` | `rgb(45, 41, 38)` | `#2D2926` |

### Typography Observed in Live CSS

- **Display / Editorial Fonts Referenced:** `Aboreto` (40 refs — tracked classical uppercase serif aesthetic), `Madefor Display Bold` (8 refs, Wix default theme `--font_0,2–6`), `Instrument Sans` (58 refs)
- **Body / UI Fonts Referenced:** `IBM Plex Sans` (86 refs), `Madefor Text` (62 refs, `--font_7–9`), `DIN Next W01 Light` (6 refs, `--font_1,10`), fallbacks `Helvetica Neue`, `Arial`, `sans-serif`

### Verified Business Contact, Region & Social Handles

- **Brand Name:** The Ever After Alchemist (East Texas / Tyler, TX)
- **Email:** `events@everafteralchemist.com` (24-hour typical response)
- **Phone:** `+1 214 466 3979` (`tel:214-466-3979`)
- **Copyright:** `© 2026 The Ever After Alchemist. All rights reserved.`
- **Facebook:** `https://www.facebook.com/EverAfterAlchemist/`
- **Instagram (fixed to HTTPS):** `https://www.instagram.com/everafteralchemist` *(live site uses insecure `http://`)*
- **TikTok:** `https://www.tiktok.com/@everafteralchemist?lang=en`

### Legal Policies Summary (`Last Updated: August 13, 2026`)

- **Reservation & Retainer (`/blank-1`):** Quote/inquiry does not reserve a date. Official booking requires written confirmation + accepted rental agreement + **50% nonrefundable reservation retainer**.
- **Final Balance:** Due **14 calendar days** before event. Unpaid balance at **7 calendar days** before event may result in cancellation and release of items (retainer forfeited). No separate late fee.
- **Customer Cancellations:** Written notice required. **> 14 days out:** 50% retainer nonrefundable; additional amounts refunded minus disclosed third-party fees. **≤ 14 days out:** fully nonrefundable; full remaining balance still due.
- **Rescheduling:** **1 free reschedule** allowed if requested **≥ 14 days** prior, subject to availability, within **12 months** of original date (retainer transfers; higher price difference owed, lower price not refunded as cash).
- **Weather / Outdoors:** Safe, level surface + protection from direct sun, rain, wind required. Company may relocate indoors/covered, postpone, or cancel for lightning, severe thunderstorms, unsafe winds, flooding, extreme temps, or unstable ground.
- **Company Cancellation:** Reasonable effort for comparable replacement/reschedule; otherwise refund of amounts paid for affected rental. No indirect/consequential liability.
- **Damage / Security Deposit:** Refundable deposit (if required, disclosed in quote) returned **5–7 business days** post-event inspection. Ordinary wear and tear excluded.
- **Delivery, Payment & Tax:** Free delivery/setup/pickup in standard East Texas service area; travel fee disclosed outside area. No separate payment processing fee; sales tax applied unless exempt.
- **Governing Law (`/terms-conditions`):** State of **Texas**, courts of competent jurisdiction in Texas.
- **Privacy Policy (`/privacy-policy`):** 11 standard sections covering collection, use, sharing, protection, retention, cookies/analytics, user rights, third-party services, contact, children's privacy, and policy updates.

---

## 4. Recommendations Matrix (Defect → Frontier Rebuild Solution)

| # | Live Site Defect | Severity | Frontier Rebuild Solution |
|---|---|---|---|
| 1 | Empty `/about` page in sitemap | Critical | Build rich **Why Choose Us / Our Story** section + real `/about` route with East Texas craft narrative, founders' ethos, and venue standards |
| 2 | `/blank`, `/blank-1`, `/inquiry-services-page` slugs & AI copy | Critical | Replace with semantic routes (`/book`, `/policies`, `/rentals`, `/pricing`, `/faq`, `/privacy`, `/terms`); delete `/inquiry-services-page` completely; configure 301 redirects from legacy Wix slugs |
| 3 | Booth ($350/$500) = Forevermore ($350/$500) pricing contradiction | Critical | Clarify product boundaries & transparent math (e.g., clearly separate Booth shell vs. Phone-only Guestbook vs. Forevermore bundle savings, flagging actual retail value vs. bundle price) |
| 4 | Magic Mirror marked unavailable yet bundled & bookable | Critical | Implement single source-of-truth catalog status (`available` / `waitlist`) so unavailable items display a luxury **Join Waitlist** badge, disable instant checkout, and gracefully adjust bundle options |
| 5 | `http://` Instagram link | High | Enforce `https://www.instagram.com/everafteralchemist` across all components and add automated link checks |
| 6 | Non-functional Wix `Log In` button | High | Remove dead-end auth button from header until a real client portal/audio keepsake vault launches |
| 7 | 1.0–1.87 MB HTML bloat & 2.6 MB unoptimized PNGs / mislabeled JPEG | High | Rebuild on modern static/edge stack with zero Wix runtime; convert assets to responsive WebP/AVIF (`<120 KB` hero/cards, proper MIME types) and add CSP + `X-Frame-Options` headers |
| 8 | SEO defects (`AFter`, 75c title, 212c desc, 136 `<h1>`, missing desc) | High | Unique clean `<title>` (≤60c) & meta description (≤155c) per route, strict single `<h1>` hierarchy, full `LocalBusiness` + `Service` + `FAQPage` JSON-LD schema |
| 9 | Raw `"ChatGPT Image..."` / `"Alchemis-logo"` / `"Social Bar item"` a11y defects | High | Descriptive luxury alt text on every image, `"The Ever After Alchemist"` logo alt, explicit `aria-label` on social icons |
| 10 | Copy typos (`Unlimites`, `edition`, `unforgetable`, `before you event`, `WHATS INCLUDED`), raw `*`, emojis | Medium | Professional editorial copy pass, semantic HTML lists, bespoke thin-stroke brass/espresso SVG icons replacing all emojis, fix `Email:` label in Terms |
| 11 | No instant quote estimator | Luxury Gap | Interactive **Package & Quote Estimator** (duration 4h/8h, rental items, bundle auto-pricing, optional attendant, travel estimator, 50% retainer calculation) feeding directly into `/book` |
| 12 | No availability calendar | Luxury Gap | Interactive **Date Availability Check** widget on `/book` with instant feedback and clean inquiry handoff |
| 13 | Zero playable audio guestbook demo | Luxury Gap | Bespoke **Audio Guestbook Soundboard** with Web Audio / playable sample greetings & heartfelt guest message previews (styled with brass waveform visualizer) |
| 14 | Zero gallery / testimonials / venue trust | Luxury Gap | Editorial **Lookbook Gallery** with lightbox, curated couple testimonials, and East Texas venue service area map/list (Tyler, Longview, Lindale, Kilgore, Bullard, Flint) |
| 15 | Intrusive Usercentrics modal | Luxury Gap | Lightweight, non-blocking privacy preference notice aligned with the `#FCFCF7` / `#2D2926` palette (only loaded if third-party tracking is enabled) |

---
*End of Audit Report — All claims anchored to REA Evidence IDs and verified live HTTP/asset inspection.*
