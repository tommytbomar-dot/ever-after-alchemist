# REA Live Visual & Functional Verification Report — The Ever After Alchemist

**Target Verified:** Rebuilt Production Next.js 15.5.31 App (`http://127.0.0.1:3102`)  
**Baseline Compared:** Live Wix Thunderbolt Site (`https://www.everafteralchemist.com/`) from [rea-audit-report.md](file:///home/tommy/.gemini/antigravity/scratch/ever-after-alchemist/docs/rea-audit-report.md)  
**Verification Date:** December 19, 2026  
**Verifier:** Agent 15 — REA Live Visual & Functional Verifier  
**Browser Runtime:** Google Chrome / Chromium `158.0.8127.36` (controlled headless launch via REA `capture_browser_scenario`, owned temporary profile, clean shutdown confirmed)

---

## 1. Executive Summary

A full production build verification of the rebuilt **The Ever After Alchemist** Next.js application passed across **11 browser-replayed routes (Desktop `1440×900` + Mobile `390×844` on `/` and `/pricing`)**, **2 additional SSR legal routes (`/privacy-policy`, `/terms`)**, **4 legacy Wix permanent redirects (`HTTP 308`)**, **3 live API endpoints**, **12 image/brand assets (zero 404s)**, and **interactive UI state transitions** in the Experience Studio and Client Keepsake Portal.

### Headline Improvements (Before vs. After)
- **Raw HTML payload:** Cut by **85–97%** — from **1.01–1.87 MB** per page on Wix to **49–236 KB** per route on Next.js.
- **Browser replay speed:** Total time across all 4 controlled Chromium scenarios (**10.3 s combined across 11 routes + 2 interactive clicks**) vs. **23.3 s** for 8 Wix routes.
- **Semantic heading hierarchy:** Fixed from broken counts (`0`, `2`, and `136` `<h1>` tags on Wix) to **exactly 1 `<h1>` on all 13 sitemap routes**.
- **Orphaned & blank routes eliminated:** `/about` transformed from an empty canvas (`330` chars, no `<main>`) into a complete editorial page (`9,676` bytes a11y tree); `/blank`, `/blank-1`, `/inquiry-services-page`, and `/terms-conditions` permanently redirected (`HTTP 308`) to semantic destinations.
- **Pricing & inventory contradictions resolved:** Forevermore Collection clearly explains the complimentary Audio Guestbook value (**Save \$150–\$175**), and Magic Mirror Photo Booth + The Ever After Experience consistently carry **Returning Soon · Priority Waitlist** status rather than contradictory bookable states.
- **Zero legacy typos, exposed AI filenames, or insecure social links:** Grep across `src/` returned **0 hits** for all documented Wix defects, and all Instagram/Facebook/TikTok links use `https://`.

---

## 2. REA Evidence Ledger

### Phase 1 Baseline Evidence (Live Wix — `everafteralchemist.com`)

| Evidence ID | Type | Scope |
|---|---|---|
| `ev_e27423ae425477a7971a9d80c72f13a6ff7bb0c2c3f8fb0b366fc95a730903cd` | Parent `capture_browser_scenario` | 16-step live Wix replay across 8 routes (`23,306 ms`, `completeness: "complete"`) |
| `ev_86661f7cd2a74f593a502e60e2aae1996a0aecb4d151ebc3c721860e689bea29` | `inspect_analysis_view` (`summary`) | Summary + final a11y tree (`/inquiry-services-page`, step 15) |
| `ev_99b6182adcf81e83c36e3a994ee458e067753083b1a97a6139fb839d94a76ff9` | `inspect_analysis_view` (`steps`) | All 16 step records |
| `ev_b2be82d83cfa323b7cd1c235296ed2a1917ed1b7ce438e485873d0105e781c6c` | `inspect_analysis_view` (`text`/a11y) | Live `/` (step 1, 4,330 B) |
| `ev_a87aaae720721fc2f283172f9babb4b54325ed8712a43d6844c9df8208f97b29` | `inspect_analysis_view` (`text`/a11y) | Live `/rentals` (step 3, 5,580 B) |
| `ev_555e6916636df545e4cb6fb8eb8dfde61407fe8c2e7e857e6d12797632f65389` | `inspect_analysis_view` (`text`/a11y) | Live `/pricing` (step 5, 6,563 B) |
| `ev_f07a944fbd324a0e17473323184a061c80f2348d077c67ae119c9bc191f795a7` | `inspect_analysis_view` (`text`/a11y) | Live `/about` (step 7, 3,626 B; blank body / no `<main>`) |
| `ev_814eb03817091aef8b89a2766351d78771c8867a38378a18ab9eb255930c00ff` | `inspect_analysis_view` (`text`/a11y) | Live `/faq` (step 9, 4,763 B) |
| `ev_b510c5056e1bc628b390b0e93e57682a9ec9c5708f343602a25194755103fdd1` | `inspect_analysis_view` (`text`/a11y) | Live `/blank` (step 11, 5,210 B) |
| `ev_ae72e536b2ec7f4398d89cc2e060e88c2c94812fdf56bd037ec7b50ddc2ad2a2` | `inspect_analysis_view` (`text`/a11y) | Live `/blank-1` (step 13, 16,105 B) |

### Phase 4 Verification Evidence (Rebuilt Next.js — `http://127.0.0.1:3102`)

| Evidence ID | Type | Scope |
|---|---|---|
| `ev_f4a772b88cd55c3c508e42201e867f9835efa06154c9022e5b9e881efc8ca924` | Parent `capture_browser_scenario` | Desktop `1440×900` `/` (`1,063 ms`, `completeness: "complete"`) |
| `ev_12d6f4f49f3610f5e7f450959c24006609d09d29681715bdbf25d9a1f9bb9aa8` | `inspect_analysis_view` (`summary`) | Desktop `/` summary + final a11y tree (17,674 B) |
| `ev_561cd2622a109dba828ae06df0e1ea65686ff03bb1b0563aa770b236463183db` | Parent `capture_browser_scenario` | Desktop Batch A `1440×900`: `/rentals`, `/pricing`, `/experience-studio` + `Magic Mirror Overlay` tab click, `/gallery`, `/about` (`3,605 ms`, 12 steps, complete) |
| `ev_ca700b3f2c2d7a141169a6d710b10b1ad77f479cf98074dbbcfda399cb3cc6e8` | `inspect_analysis_view` (`summary`) | Batch A summary + final a11y tree (`/about`, 9,676 B) |
| `ev_b3edc1cc59bab0f809dc15b7ae5ab28e8093e10bdeb4bfe302a24de6e2666cd0` | `inspect_analysis_view` (`text`/a11y) | Batch A step 1 — `/rentals` (17,096 B) |
| `ev_90b19d78627ba83d4c56e6505945dc621371ac2fb32739c67b35389dd8441846` | `inspect_analysis_view` (`text`/a11y) | Batch A step 3 — `/pricing` (18,248 B) |
| `ev_ce9cfed90008912ea14e9ebb3e5813686150b6884a865b2de5ec7057392810a6` | `inspect_analysis_view` (`text`/a11y) | Batch A step 7 — `/experience-studio` post-click (`Magic Mirror Overlay` selected, 17,947 B) |
| `ev_4652198af6e5838f78d23a0bdf7678f8fd4b8e430229248054a5706529a0b035` | `inspect_analysis_view` (`text`/a11y) | Batch A step 9 — `/gallery` (8,893 B) |
| `ev_65eedeced0c308f18a30c6ebb29edb26c32f3313564e48db50c93818242d8350` | Parent `capture_browser_scenario` | Desktop Batch B `1440×900`: `/venues`, `/faq`, `/reserve`, `/portal` + `EAA-2026-ROSE` demo unlock, `/rental-policy` (`3,856 ms`, 12 steps, complete) |
| `ev_90218098f79fe2b3d684c29ca4e58f658dfce5bc8faea806a6f8fcec3c514839` | `inspect_analysis_view` (`summary`) | Batch B summary + final a11y tree (`/rental-policy`, 15,430 B) |
| `ev_d981d6aa197b6bf70433711310766eb4a308ec1d353938a3dfe5b08f18b48525` | `inspect_analysis_view` (`text`/a11y) | Batch B step 1 — `/venues` (19,331 B) |
| `ev_c27fbdcef176b89feae1c86c4f229ffb92ccfb04ed2a5488d0b7e3cd182444c0` | `inspect_analysis_view` (`text`/a11y) | Batch B step 3 — `/faq` (8,545 B) |
| `ev_b4d656035f81577028aa8248d80dc83df7886f600433b2e567dc765f1877a33f` | `inspect_analysis_view` (`text`/a11y) | Batch B step 5 — `/reserve` (9,857 B) |
| `ev_9a78c44e57c942a7fb685b4404f048d46020b0df5378e3d3f9dd6f103b998ff2` | `inspect_analysis_view` (`text`/a11y) | Batch B step 9 — `/portal` unlocked (`Claire & Hudson Morgan`, 7,523 B) |
| `ev_fffa531e3e139611160f67d7ee56cf19ace5be3879bbc06e357c9f763eb5e6e4` | Parent `capture_browser_scenario` | Mobile `390×844`: `/` and `/pricing` (`1,801 ms`, 4 steps, complete) |
| `ev_4a9cc9ca7408ed9adcfa659cfd89f983e1ead6fa8facd384fa7c69418f7ef3bd` | `inspect_analysis_view` (`summary`) | Mobile summary + final `/pricing` a11y tree (17,718 B) |
| `ev_f8785c0bf9548f396995402c02f7fce5309f660815ad7a7beaa32193a7d7164d` | `inspect_analysis_view` (`text`/a11y) | Mobile `/` (step 1, 17,007 B) |

> **Scope & Authority Note:** Browser observations above come from controlled headless Chromium replay (`authority: "controlled-replay"`) capturing accessibility trees and final DOM (`network` capture disabled inside REA scenarios). Route HTTP codes, HTML byte weights, `<title>` / `<meta>` tags, redirect `Location` headers, API JSON responses, asset MIME/sizes, and `src/` grep results were verified directly via Python `urllib`, `curl`, `file`, and `grep` against the running production server prior to shutdown.

---

## 3. Before (Wix Live) vs. After (Frontier Rebuild) Audit Scorecard

| # | Audit Dimension | Before — Live Wix (`everafteralchemist.com`) | After — Frontier Rebuild (`Next.js 15.5.31`) | Status |
|---|---|---|---|---|
| 1 | **`/about` Page** | Completely blank body, no `<main>`, 0 `<h1>`, 330 visible chars (`ev_f07a944fbd324a0e17473323184a061c80f2348d077c67ae119c9bc191f795a7`) | Full editorial story, 4 standards, 4 travel zones, 1 `<h1>`, 9,676 B a11y tree (`ev_ca700b3f2c2d7a141169a6d710b10b1ad77f479cf98074dbbcfda399cb3cc6e8`) | **FIXED** |
| 2 | **Auto-generated / AI-copy URLs** | `/blank` (booking, `ev_b510c505...`), `/blank-1` (policy, `ev_ae72e536...`), `/inquiry-services-page` (AI copy, `ev_86661f7c...`) | Replaced with `/reserve`, `/rental-policy`, `/rentals`, `/terms`; all 4 legacy Wix slugs return **`HTTP 308` permanent redirects** | **FIXED** |
| 3 | **Forevermore vs. Booth Pricing** | Both listed at \$350 / \$500 with zero explanation of bundle value (`ev_555e6916...`) | Explicit **Transparent Value Note** & **Save \$150–\$175** badge on `/`, `/pricing`, and quote estimator (`ev_90b19d78...`, `ev_12d6f4f4...`) | **FIXED** |
| 4 | **Magic Mirror Availability** | Flagged `"*photobooth Not available at this time"` (as an `<h1>`!) yet bundled & selectable (`ev_555e6916...`) | Consistent **Returning Soon · Priority Waitlist** badge across `/`, `/pricing`, `/experience-studio`, and `/rentals` (`ev_90b19d78...`, `ev_ce9cfed9...`) | **FIXED** |
| 5 | **Insecure Social Link** | Footer Instagram used unencrypted `http://www.instagram.com/everafteralchemist` | All 3 socials use **`https://`** with explicit accessible names (`Instagram`, `Facebook`, `TikTok`), zero `"Social Bar item"` labels | **FIXED** |
| 6 | **Dead-End `Log In` Button** | Global header `Log In` button led nowhere | Replaced with working **`Client Portal`** (`/portal`) with booking-ref lookup, live API backing, and one-click `EAA-2026-ROSE` demo (`ev_9a78c44e...`) | **FIXED** |
| 7 | **Raw HTML Payload** | `1,010,272` – `1,873,256 B` raw HTML per route (54–71 scripts) | `49,244` – `235,555 B` raw HTML per route (**85–97% smaller**) | **FIXED** |
| 8 | **Heading Hierarchy (`<h1>`)** | `/rentals` = 0, `/about` = 0, `/blank` = 0, `/pricing` = 2, `/terms-conditions` = **136**, `/faq` lowercase | **Exactly 1 proper title-case `<h1>`** on all 13 sitemap routes | **FIXED** |
| 9 | **Alt Text & Exposed Filenames** | `"Alchemis-logo"`, `"ChatGPT Image Aug..."`, `"ea81a934-..."` (`ev_b2be82d8...`, `ev_a87aaae7...`) | Descriptive editorial alt text on every image; `"The Ever After Alchemist crest logo"`; 0 raw AI/UUID filenames | **FIXED** |
| 10 | **Copy Typos & Formatting** | `Unlimites`, `stunning edition`, `unforgetable`, `before you event`, `WHATS INCLUDED`, raw `*`, emojis, `Website: events@` | All fixed (`before your event`, `Email: events@everafteralchemist.com`, semantic `<ul>`/`<li>`, Lucide monoline icons); 0 hits in `src/` | **FIXED** |
| 11 | **Instant Quote Estimator** | None | Interactive estimator on `/pricing` (4h/8h, package, Zones 1–4, 5 add-ons, overtime, 50% retainer / \$0 fee math) (`ev_90b19d78...`, `ev_4a9cc9ca...`) | **ADDED** |
| 12 | **Live Availability Calendar** | Blind date picker on `/blank` | Interactive availability calendar backed by `GET /api/availability?month=2027-04` (`ev_b4d65603...`) | **ADDED** |
| 13 | **Audio Guestbook Demo & Studio** | Zero `<audio>` / `<video>` elements | `/experience-studio` with Listening Room demos, transcripts, Booth Styling Atelier, `Magic Mirror Overlay` tab, Greeting Composer (`ev_ce9cfed9...`) | **ADDED** |
| 14 | **Gallery & East Texas Venues** | None | `/gallery` (8 curated editorial plates with category filters) & `/venues` (10+ East Texas venues & Zones 1–4) (`ev_4652198a...`, `ev_d981d6aa...`) | **ADDED** |
| 15 | **Security Headers & Asset Optimization** | No CSP / X-Frame-Options; 2.6 MB PNG; JPEG served with PNG header | Security headers still pending in `next.config.ts`/edge; assets serve cleanly (`HTTP 200`), optimization recommended post-launch (see §6) | **PARTIAL** |

---

## 4. Route-by-Route Verification Matrix

| Route | HTTP | HTML Bytes | `<h1>` (Count = 1) | Desktop `1440×900` REA Evidence | Mobile `390×844` | Interactive / Key Verified Content |
|---|---:|---:|---|---|---|---|
| `/` | 200 | 155,081 | `Every Love Story Deserves a Little Magic` | PASS (`ev_f4a772b8...` / `ev_12d6f4f4...`) | PASS (`ev_f8785c0b...`, `Open menu`) | 4h/8h toggle, Forevermore save badge, Magic Mirror waitlist, venue bar, illustrative client preview tabs |
| `/rentals` | 200 | 235,555 | `Signature Rentals & Heirloom Keepsakes` | PASS (`ev_b3edc1cc...`) | Responsive shared layout | Paired experiences + standalone specs, clean descriptive image alt text |
| `/pricing` | 200 | 142,797 | `Clarity Is Part of Our Craft` | PASS (`ev_90b19d78...`) | PASS (`ev_4a9cc9ca...`, `Open menu`) | Transparent Value Note, 5-tier comparison, interactive quote estimator, Zones 1–4, add-ons sheet |
| `/experience-studio` | 200 | 129,236 | `The Experience Studio` | PASS (`ev_ce9cfed9...`) | Responsive shared layout | Listening Room tab (`Grandmother's Blessing`), clicked **`Magic Mirror Overlay`** tab (`[selected]`, 125 ms) |
| `/gallery` | 200 | 80,691 | `Moments Framed in Ivory, Brass & Candlelight` | PASS (`ev_4652198a...`) | Responsive shared layout | `All 08` filter tab selected, 8 curated plates with editorial alt text |
| `/about` | 200 | 91,246 | `The Art of Event Alchemy` | PASS (`ev_ca700b3f...`) | Responsive shared layout | Founder ethos, 4 standards, Zones 1–4 overview (replaces blank Wix page) |
| `/venues` | 200 | 212,804 | `Across the Vineyards, Estates & Courtyards of East Texas` | PASS (`ev_d981d6aa...`) | Responsive shared layout | Zones 1–4 travel zones & East Texas venue directory |
| `/faq` | 200 | 81,502 | `Frequently Asked Questions` | PASS (`ev_c27fbdce...`) | Responsive shared layout | `All 13` tab selected, proper title-case `<h1>`, verified `"before your event"` in SSR HTML |
| `/reserve` | 200 | 49,244 | `Request Your Celebration Date` | PASS (`ev_b4d65603...`) | Responsive shared layout | Live availability calendar & inquiry handoff flow |
| `/portal` | 200 | 53,216 | `Client Keepsake Portal` | PASS (`ev_9a78c44e...`) | Responsive shared layout | Clicked **`Explore Demo Couple Portal (EAA-2026-ROSE)`** (368 ms) → unlocked **`Claire & Hudson Morgan`** at **`The Villa Tyler`** + Keepsake Vault |
| `/rental-policy` | 200 | 105,405 | `Rental & Cancellation Policy` | PASS (`ev_90218098...`) | Responsive shared layout | 12 structured policy sections, semantic `<ul>`/`<li>` lists, directory nav |
| `/privacy-policy` | 200 | 91,985 | `Privacy Policy` | SSR verified (`HTTP 200`) | Responsive shared layout | Clean metadata (`desc_len=155`), single `<h1>` |
| `/terms` | 200 | 94,437 | `Terms & Conditions` | SSR verified (`HTTP 200`) | Responsive shared layout | Fixed `Email: events@everafteralchemist.com` (was `Website:` on Wix), single `<h1>` |

---

## 5. Redirects, APIs, Sitemap & Asset Integrity

### Legacy Wix URL Redirects (All `HTTP 308 Permanent`)
- `/blank` → `HTTP 308` `Location: /reserve`
- `/blank-1` → `HTTP 308` `Location: /rental-policy`
- `/inquiry-services-page` → `HTTP 308` `Location: /rentals`
- `/terms-conditions` → `HTTP 308` `Location: /terms`

### API Endpoints Verified (`HTTP 200`)
- `GET /api/availability?month=2027-04` → `HTTP 200` (249 B JSON: `bookedCount: 2`, `heldCount: 1`)
- `GET /api/portal?ref=EAA-2026-ROSE` → `HTTP 200` (865 B JSON: `Claire & Hudson Morgan`, `The Villa Tyler`, `2027-04-17`)
- `GET /api/inquiries` → `HTTP 200` (51 B JSON: `{"ok":true,"count":0,"heldDates":[],"inquiries":[]}`)

### Crawl & Discovery
- `/robots.txt` → `HTTP 200` (137 B)
- `/sitemap.xml` → `HTTP 200` (2,307 B, **13 clean semantic URLs**, zero `/blank`, `/blank-1`, or `/inquiry-services-page`)

### Asset Integrity — Zero 404s (12 / 12 `HTTP 200`)

| Asset Path | HTTP | Size (Bytes) | Served `Content-Type` | Actual Format (`file`) |
|---|---:|---:|---|---|
| `/images/audio-guestbook-phone.png` | 200 | 704,959 | `image/png` | JPEG `1152×864` |
| `/images/booth-neon-styling.png` | 200 | 720,334 | `image/png` | JPEG `864×1152` |
| `/images/couple-booth-moment.png` | 200 | 846,133 | `image/png` | JPEG `864×1152` |
| `/images/east-texas-estate.png` | 200 | 957,077 | `image/png` | JPEG `1344×756` |
| `/images/editorial-gala-experience.png` | 200 | 712,705 | `image/png` | JPEG `1152×864` |
| `/images/hero-cream-booth.png` | 200 | 939,200 | `image/png` | JPEG `1344×756` |
| `/images/keepsake-vinyl-box.png` | 200 | 677,081 | `image/png` | JPEG `1152×864` |
| `/images/magic-mirror-booth.png` | 200 | 828,755 | `image/png` | JPEG `1152×864` |
| `/brand/logo-primary.png` | 200 | 2,697,655 | `image/png` | PNG RGBA `1389×1477` |
| `/brand/logo-crest.png` | 200 | 447,134 | `image/png` | JPEG `1536×1536` |
| `/brand/ref-booth-cream.png` | 200 | 2,352,941 | `image/png` | PNG RGB `1085×1450` |
| `/brand/ref-booth-detail.png` | 200 | 2,354,158 | `image/png` | PNG RGB `1086×1448` |

---

## 6. Honest Notes, Limitations & Pre-Launch Polish Recommendations

1. **Illustrative demo audio & preview testimonials:** The 4 Experience Studio audio clips (e.g., *"Grandmother's Blessing"*), the `EAA-2026-ROSE` demo booking (`Claire & Hudson Morgan`), and the 3 homepage reflection cards are explicitly labeled **"Illustrative Studio Demo"** / **"Illustrative Client Preview"**. They are cleanly structured for immediate swap once the owner supplies real guest recordings, approved couple testimonials, and live client event photos.
2. **Security response headers:** The local Next.js server does not yet emit `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, or `Strict-Transport-Security`. Adding `headers()` in [next.config.ts](file:///home/tommy/.gemini/antigravity/scratch/ever-after-alchemist/next.config.ts) (or at the hosting CDN layer) will close the remaining security-header gap from Phase 1.
3. **Image file-extension / compression hygiene:** `images: { unoptimized: true }` is set in `next.config.ts`. All 8 editorial images in `public/images/` and `public/brand/logo-crest.png` are JPEG bytes saved with `.png` extensions (browsers decode them cleanly and all return `HTTP 200`), and `public/brand/logo-primary.png` remains `2.69 MB`. Converting/renaming these to WebP/AVIF (or accurate `.jpg` + resized PNG logo) before production launch will further improve LCP and MIME accuracy.
4. **Meta description trimming:** Several route `<meta name="description">` tags are `161–208` characters (slightly above the ~155-character SERP display window); trimming them by a few words is an optional SEO polish.
5. **Cleanup confirmed:** Temporary verification server PID `1245368` was stopped cleanly, `/tmp/eaa-verify.pid` was removed, and port `3102` was confirmed closed (`NO LISTENER ON :3102`, `after_stop_http=000`).

---
*End of Verification Report — All claims grounded in Phase 1 & Phase 4 REA Evidence IDs and direct HTTP/asset/source verification.*
