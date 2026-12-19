import type { AddOnItem, FaqItem, GalleryItem, RentalItem, TravelZone } from "@/lib/types";

export const BRAND_CONTACT = {
  name: "The Ever After Alchemist",
  shortName: "Ever After Alchemist",
  region: "Tyler & East Texas",
  email: "events@everafteralchemist.com",
  phoneDisplay: "+1 (214) 466-3979",
  phoneHref: "tel:+12144663979",
  responseSla: "Within 24 hours",
  socials: {
    instagram: "https://www.instagram.com/everafteralchemist",
    facebook: "https://www.facebook.com/EverAfterAlchemist/",
    tiktok: "https://www.tiktok.com/@everafteralchemist",
  },
  logoPrimary: "/brand/logo-primary.png",
  logoCrest: "/brand/logo-crest.png",
} as const;

export const RENTAL_CATALOG: RentalItem[] = [
  {
    id: "forevermore-collection",
    slug: "forevermore-collection",
    name: "The Forevermore Collection",
    subtitle: "Vintage Telephone Booth + Audio Guestbook",
    category: "collection",
    availability: "featured-bundle",
    badge: "Most Requested · Best Value",
    savingsBadge: "Includes Complimentary Audio Guestbook — Save $150–$175",
    price4Hr: 350,
    price8Hr: 500,
    tagline: "An architectural cream British telephone booth transformed into a private sanctuary for timeless voice keepsakes.",
    description:
      "Our signature heirloom pairing unites the iconic cream vintage-style telephone booth with our full Vintage Audio Guestbook experience, custom LED interior sign, curated floor styling, instructional signage, and white-glove delivery throughout East Texas. Because every booth rental deserves voices inside it, the Audio Guestbook is included at zero additional cost.",
    image: "/images/couple-booth-moment.png",
    secondaryImage: "/images/booth-neon-styling.png",
    included: [
      "Authentic cream vintage British-style telephone booth",
      "Full Vintage Audio Guestbook rotary phone experience",
      "Personalized pre-recorded couple greeting",
      "Unlimited guest voice messages & digital keepsake vault",
      "Your choice of warm interior LED sign & styled flooring",
      "Calligraphy instructional plaque for effortless guest flow",
      "Complimentary delivery, setup & teardown in standard East Texas zone",
    ],
    specs: {
      footprint: "38 in × 38 in base (allow 5 ft × 5 ft for door swing)",
      height: "8 ft 2 in architectural profile",
      power: "Single standard 110V outlet (for LED & ambient lantern)",
      setting: "Indoor or sheltered, level outdoor terrace",
      setupTime: "60–75 minutes prior to guest arrival",
    },
    idealFor: ["Estate Weddings", "Vineyard Receptions", "Anniversary Soirées", "Bridal Showers"],
    notes: "To preserve fair value for every couple, the Audio Guestbook ($150–$175 value) is gifted complimentary with every booth booking.",
  },
  {
    id: "vintage-telephone-booth",
    slug: "vintage-telephone-booth",
    name: "Vintage Telephone Booth",
    subtitle: "Cream British-Style Statement Piece",
    category: "individual",
    availability: "available",
    badge: "Available Now",
    price4Hr: 350,
    price8Hr: 500,
    tagline: "A timeless cream architectural silhouette built for editorial portraits and unforgettable entrances.",
    description:
      "Styled in warm porcelain ivory with antique brass detailing, our vintage-style telephone booth serves as both a breathtaking venue centerpiece and a sheltered portrait alcove. Select your preferred interior LED script sign and curated floor dressing to harmonize seamlessly with your floral palette.",
    image: "/images/hero-cream-booth.png",
    secondaryImage: "/images/booth-neon-styling.png",
    included: [
      "Vintage cream British-style telephone booth",
      "Your choice of glowing interior LED sign",
      "Curated floor & threshold styling options",
      "Framed instructional signage",
      "Complimentary delivery, installation & pickup in standard service area",
    ],
    specs: {
      footprint: "38 in × 38 in base (5 ft × 5 ft clearance recommended)",
      height: "8 ft 2 in",
      power: "Single standard 110V outlet (LED & warm lantern)",
      setting: "Indoor or level, weather-protected outdoor patio",
      setupTime: "45–60 minutes",
    },
    idealFor: ["Cocktail Hours", "Styled Editorial Shoots", "Grand Ballroom Entries", "Corporate Activations"],
    notes: "Note: The Forevermore Collection offers this same booth bundled with the Vintage Audio Guestbook at the exact same rate ($350 / $500).",
  },
  {
    id: "vintage-audio-guestbook",
    slug: "vintage-audio-guestbook",
    name: "Vintage Audio Guestbook",
    subtitle: "Tabletop Rotary Telephone · Phone Only",
    category: "individual",
    availability: "available",
    badge: "Available Now",
    price4Hr: 150,
    price8Hr: 175,
    tagline: "Skip the forgotten paper guestbook. Keep the laughter, toasts, and trembling voices forever.",
    description:
      "Designed for intimate receptions, welcome dinners, and estates with tight floor plans, our tabletop rotary audio guestbook invites loved ones to lift the weighted handset, hear your personal welcome greeting, and leave heartfelt messages delivered in crisp digital master files you will replay on every anniversary.",
    image: "/images/audio-guestbook-phone.png",
    included: [
      "Heirloom vintage rotary audio guestbook telephone",
      "Personalized couple greeting recording",
      "Unlimited guest voice messages",
      "Digital keepsake archive of all guest recordings",
      "Styled table signage instructing guests how to leave a message",
      "Delivery, setup & pickup within our standard East Texas area",
    ],
    specs: {
      footprint: "Tabletop placement (18 in × 14 in minimum surface)",
      height: "10 in rotary silhouette",
      power: "Self-contained rechargeable battery (12+ hr runtime)",
      setting: "Indoor or shaded outdoor greeting table",
      setupTime: "20 minutes",
    },
    idealFor: ["Welcome Dinners", "Intimate Elopements", "Milestone Birthdays", "Baby & Bridal Showers"],
  },
  {
    id: "magic-mirror-booth",
    slug: "magic-mirror-booth",
    name: "Magic Mirror Photo Booth",
    subtitle: "Interactive Full-Length Gilded Mirror",
    category: "individual",
    availability: "waitlist",
    badge: "Returning Soon · Priority Waitlist",
    price4Hr: 350,
    price8Hr: 500,
    tagline: "Old-world gilded glamour meets responsive touchscreen photography and instant digital sharing.",
    description:
      "Our full-length Magic Mirror brings flattering studio lighting, custom monogrammed photo overlays, and instant digital gallery delivery inside an ornate mirror silhouette worthy of black-tie receptions. Currently undergoing luxury studio enhancements — join our Priority Waitlist for early 2027 release dates and preferred founding pricing.",
    image: "/images/magic-mirror-booth.png",
    included: [
      "Full-length interactive Magic Mirror photo booth",
      "Bespoke custom photo overlay matching your invitation suite",
      "Unlimited, instant digital photos delivered to guests",
      "Delivery, setup & teardown in standard East Texas service area",
      "Optional on-site concierge attendant (+$125)",
    ],
    specs: {
      footprint: "6 ft × 8 ft interactive photo zone",
      height: "6 ft ornate mirror frame",
      power: "Dedicated 110V / 15A outlet within 20 ft",
      setting: "Indoor climate-controlled reception space",
      setupTime: "60 minutes",
    },
    idealFor: ["Black-Tie Weddings", "Charity Galas", "Corporate Brand Events", "Proms & Milestone Nights"],
    notes: "Magic Mirror bookings are temporarily paused while we complete our concierge hardware upgrade. Waitlist couples receive 72-hour advance access before dates open publicly.",
  },
  {
    id: "ever-after-experience",
    slug: "ever-after-experience",
    name: "The Ever After Experience",
    subtitle: "Full Atelier Suite · Booth + Audio + Magic Mirror",
    category: "collection",
    availability: "waitlist",
    badge: "Priority Waitlist · Full Suite",
    savingsBadge: "Bundle Value — Save $200 vs. Individual Rates",
    price4Hr: 650,
    price8Hr: 800,
    tagline: "The complete interactive sanctuary — nostalgic voice recordings beside luminous black-tie mirror portraits.",
    description:
      "Our flagship suite transforms your entire reception into an effortless storytelling experience. Guests step inside the cream Vintage Telephone Booth to record private voice blessings, then strike a pose before the gilded Magic Mirror with bespoke reception overlays. Join the Priority Waitlist or request a custom consultation for upcoming dates.",
    image: "/images/editorial-gala-experience.png",
    secondaryImage: "/images/east-texas-estate.png",
    included: [
      "Cream Vintage British-style Telephone Booth",
      "Vintage Audio Guestbook with digital keepsake vault",
      "Full-length Magic Mirror Photo Booth with custom overlays",
      "Full-service installation, threshold styling & lighting curation",
      "Optional dedicated guest experience attendant (+$125)",
      "Priority concierge coordination with your venue & planner",
    ],
    specs: {
      footprint: "Two curated lounges (5 ft × 5 ft booth + 6 ft × 8 ft mirror)",
      height: "Up to 8 ft 2 in",
      power: "Two standard 110V circuits recommended",
      setting: "Indoor ballroom or covered estate pavilion",
      setupTime: "90–120 minutes prior to doors",
    },
    idealFor: ["Full-Weekend Estate Weddings", "Luxury Galas", "Executive Summits", "Grand Anniversaries"],
    notes: "Because this suite includes the Magic Mirror Photo Booth, availability follows our Magic Mirror Priority Waitlist schedule. Reserve The Forevermore Collection now and upgrade seamlessly once released.",
  },
];

export const HEIRLOOM_ADDONS: AddOnItem[] = [
  {
    id: "pressed-vinyl-keepsake",
    name: "Custom Pressed Vinyl Record",
    category: "keepsake",
    price: 145,
    badge: "Heirloom Favorite",
    description:
      "Your wedding voice messages mastered and pressed onto a 12-inch cream marbled vinyl record inside a custom linen sleeve printed with your names and date.",
    image: "/images/keepsake-vinyl-box.png",
    turnaround: "Ships 6–8 weeks post-event",
  },
  {
    id: "walnut-keepsake-box",
    name: "Engraved Walnut Audio Box",
    category: "keepsake",
    price: 85,
    description:
      "Hand-finished dark walnut keepsake box with brass clasp housing a brushed-gold archival USB drive containing every WAV & MP3 guest recording.",
    image: "/images/keepsake-vinyl-box.png",
    turnaround: "Ships 2–3 weeks post-event",
  },
  {
    id: "bespoke-floral-cascade",
    name: "Bespoke Floral Booth Cascade",
    category: "styling",
    price: 175,
    description:
      "Custom silk & preserved botanical installation framing the cream telephone booth crown in your wedding palette of ivory, blush, champagne, or oxblood.",
    image: "/images/hero-cream-booth.png",
  },
  {
    id: "concierge-attendant",
    name: "Dedicated Guest Experience Attendant",
    category: "service",
    price: 125,
    priceUnit: "flat / 4 hrs",
    description:
      "A poised, formal-attired Ever After concierge on-site throughout cocktail hour and reception to warmly invite guests, reset styling, and keep audio crystal clear.",
  },
  {
    id: "custom-monogram-neon",
    name: "Custom Monogram Neon Sign",
    category: "styling",
    price: 110,
    badge: "Yours to Keep",
    description:
      "Bespoke warm-white LED script sign crafted with your family surname or monogram, mounted inside the booth during the event and gifted to you afterward.",
  },
  {
    id: "additional-hour",
    name: "Additional Event Hour",
    category: "service",
    price: 95,
    priceUnit: "per hour",
    description:
      "Extend your rental window beyond 4 hours (or past 8 hours for after-parties) with seamless late-evening concierge teardown.",
  },
];

export const TRAVEL_ZONES: TravelZone[] = [
  {
    id: "zone-1",
    label: "Zone 1 · Core East Texas",
    towns: "Tyler, Bullard, Lindale, Arp, Whitehouse, Flint",
    driveTime: "≤ 30 min from Tyler",
    fee: 0,
    feeLabel: "Complimentary Delivery & Setup",
    note: "Includes white-glove delivery, level placement, styling, and same-night or next-morning pickup.",
  },
  {
    id: "zone-2",
    label: "Zone 2 · Primary Regional",
    towns: "Longview, Canton, Jacksonville, Gilmer, Gladewater",
    driveTime: "30–45 min from Tyler",
    fee: 75,
    feeLabel: "+$75 round-trip travel",
    note: "Flat regional concierge fee covering dedicated transport crew and setup window.",
  },
  {
    id: "zone-3",
    label: "Zone 3 · Extended East Texas",
    towns: "Athens, Palestine, Harleton, Nacogdoches, Kilgore",
    driveTime: "45–60 min from Tyler",
    fee: 135,
    feeLabel: "+$135 round-trip travel",
    note: "Ideal for weekend estate buyouts and vineyard celebrations.",
  },
  {
    id: "zone-4",
    label: "Zone 4 · DFW Bridge & Destination",
    towns: "Terrell, Rockwall, Dallas, Fort Worth, Shreveport, Austin",
    driveTime: "60+ min from Tyler",
    fee: 250,
    feeLabel: "From $250 custom quote",
    note: "Final destination freight confirmed in writing based on exact mileage and venue access hours.",
  },
];

export const BASE_BOOKED_DATES: Record<string, "booked" | "held"> = {
  "2026-12-26": "booked",
  "2026-12-31": "booked",
  "2027-01-16": "booked",
  "2027-01-23": "held",
  "2027-02-13": "booked",
  "2027-02-20": "booked",
  "2027-02-27": "held",
  "2027-03-06": "booked",
  "2027-03-20": "booked",
  "2027-03-27": "held",
  "2027-04-03": "booked",
  "2027-04-17": "booked",
  "2027-04-24": "held",
  "2027-05-08": "booked",
  "2027-05-15": "booked",
  "2027-05-22": "booked",
  "2027-06-05": "held",
  "2027-06-12": "booked",
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-duration",
    category: "Booking & Retainer",
    question: "How long is each rental?",
    answer:
      "Our standard rentals are offered in 4-hour and 8-hour windows, with additional event hours available at $95/hour so your installation aligns effortlessly with cocktail hour, dinner, dancing, and your grand exit.",
  },
  {
    id: "faq-retainer",
    category: "Booking & Retainer",
    question: "Do you require a deposit to reserve our wedding date?",
    answer:
      "Yes. A 50% nonrefundable reservation retainer officially secures your date, equipment, and concierge window alongside your signed rental agreement. Your retainer is applied directly toward your total rental balance.",
  },
  {
    id: "faq-balance",
    category: "Booking & Retainer",
    question: "When is the remaining balance due, and are there processing fees?",
    answer:
      "The remaining 50% balance is due 14 calendar days before your event. We send friendly advance reminders, and Ever After Alchemist never charges a separate payment-processing fee on ordinary transactions.",
  },
  {
    id: "faq-reschedule",
    category: "Booking & Retainer",
    question: "What if our wedding date changes?",
    answer:
      "We allow one complimentary rescheduling request per reservation when submitted at least 14 calendar days prior to the original event date, subject to availability. Your original 50% retainer transfers to any available date within 12 months.",
  },
  {
    id: "faq-forevermore",
    category: "Booking & Retainer",
    question: "Why is The Forevermore Collection the same price as the Vintage Telephone Booth alone?",
    answer:
      "We believe an heirloom cream telephone booth feels most magical when guests can actually lift the receiver and leave their voices inside it. Because of that, we gift our Vintage Audio Guestbook ($150–$175 standalone value) complimentary with every telephone booth booking — giving you transparent value with zero hidden upsells.",
  },
  {
    id: "faq-setup",
    category: "Delivery & Setup",
    question: "Do you handle delivery, styling, and teardown?",
    answer:
      "Always. Every booking includes white-glove delivery, level placement, styling curation, lighting calibration, and full pickup after your celebration so you, your family, and your planner never lift a finger.",
  },
  {
    id: "faq-travel",
    category: "Delivery & Setup",
    question: "How far outside Tyler and East Texas do you travel?",
    answer:
      "Delivery, setup, and teardown are complimentary within our Core East Texas zone (Tyler, Bullard, Lindale, Arp, Whitehouse, and Flint). We proudly serve Longview, Canton, Jacksonville, Athens, Palestine, DFW, and Shreveport with transparent flat regional travel fees quoted upfront before you book.",
  },
  {
    id: "faq-power",
    category: "Delivery & Setup",
    question: "What space and power does the Vintage Telephone Booth require?",
    answer:
      "The booth sits on a 38 in × 38 in footprint (we recommend a 5 ft × 5 ft clear zone for comfortable door swing) and stands 8 ft 2 in tall. It requires one standard 110V outlet for its glowing LED sign and ambient lantern. Our tabletop Vintage Audio Guestbook runs completely wire-free on a 12+ hour battery.",
  },
  {
    id: "faq-outdoor",
    category: "Outdoor & Weather",
    question: "Can the telephone booth be placed outdoors?",
    answer:
      "Yes! Our booth looks extraordinary on vineyard terraces, garden courtyards, and stone patios when placed on a safe, level surface with protection from rain, severe wind, standing water, and harsh direct midday sun.",
  },
  {
    id: "faq-rain",
    category: "Outdoor & Weather",
    question: "What happens if rain or severe weather affects our outdoor setup?",
    answer:
      "Guest, crew, and heirloom equipment safety always comes first. Whenever weather threatens lightning, high winds, flooding, or rain, we collaborate immediately with your venue coordinator to relocate indoors or beneath a covered pavilion. Couples planning outdoor setups should designate an indoor backup location in advance.",
  },
  {
    id: "faq-audio-delivery",
    category: "Audio Keepsakes",
    question: "How do we receive our guests' voice messages after the wedding?",
    answer:
      "Every guest recording is carefully backed up, lightly warmth-mastered to minimize room echo, and delivered via your private Digital Keepsake Vault inside the Client Portal — with unlimited downloads in archival WAV and shareable MP3 formats. Heirloom vinyl pressings and engraved walnut boxes are also available as optional keepsakes.",
  },
  {
    id: "faq-greeting",
    category: "Audio Keepsakes",
    question: "Can we record our own custom welcome greeting?",
    answer:
      "Yes — and we encourage it! In the Client Portal or Experience Studio, you can draft your greeting script using our wedding prompts, then record it straight from your phone before the wedding. When guests lift the rotary receiver, they hear your voices first before the gentle chime prompts them to leave their message.",
  },
  {
    id: "faq-mirror",
    category: "Magic Mirror & Waitlist",
    question: "When will the Magic Mirror Photo Booth and Ever After Experience be available?",
    answer:
      "Our Magic Mirror Photo Booth is temporarily paused while we complete concierge lighting and overlay upgrades. Joining the Priority Waitlist costs nothing, places you first in line for newly opened 2027 dates, and allows you to lock in The Forevermore Collection right away with a seamless upgrade option later.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Golden Hour Courtyard Sanctuary",
    venueLabel: "Styled Editorial · Tyler, TX",
    category: "Telephone Booth",
    image: "/images/hero-cream-booth.png",
    aspect: "landscape",
    stylingTags: ["Cream K6 Booth", "Ivory Garden Roses", "Warm Lantern Glow"],
    caption: "Porcelain ivory steelwork nestled among travertine, olive branches, and candlelit ranunculus at dusk.",
  },
  {
    id: "gal-2",
    title: "Just Married Whispers",
    venueLabel: "Estate Evening Portrait · East Texas",
    category: "Weddings",
    image: "/images/couple-booth-moment.png",
    aspect: "portrait",
    stylingTags: ["Forevermore Collection", "Rotary Handset", "Twilight Setup"],
    caption: "A stolen private moment between cocktail hour and dinner — capturing the voices of everyone who gathered.",
  },
  {
    id: "gal-3",
    title: "The Heirloom Rotary Still Life",
    venueLabel: "Welcome Table Vignette · Bullard, TX",
    category: "Audio Guestbook",
    image: "/images/audio-guestbook-phone.png",
    aspect: "landscape",
    stylingTags: ["Phone Only", "Brass Taper Holders", "Oxblood Silk Ribbon"],
    caption: "An effortless tabletop centerpiece pairing weighted vintage brass mechanics with deckle-edge cotton stationery.",
  },
  {
    id: "gal-4",
    title: "Interior Glow & Brass Detail",
    venueLabel: "Atelier Close-Up · Lindale, TX",
    category: "Telephone Booth",
    image: "/images/booth-neon-styling.png",
    aspect: "portrait",
    stylingTags: ["Warm LED Script", "Walnut Paneling", "Velvet Threshold"],
    caption: "Acoustic warmth inside the booth makes every toast sound intimate, even beside a lively reception band.",
  },
  {
    id: "gal-5",
    title: "Gilded Black-Tie Reflection",
    venueLabel: "Grand Ballroom Concept · Coming Soon",
    category: "Magic Mirror",
    image: "/images/magic-mirror-booth.png",
    aspect: "landscape",
    stylingTags: ["Magic Mirror", "Priority Waitlist", "Custom Overlay"],
    caption: "Full-length gilded brass presence crafted to blend seamlessly beneath crystal chandeliers.",
  },
  {
    id: "gal-6",
    title: "Pressed Keepsakes & Silk",
    venueLabel: "Post-Event Vault Upgrade",
    category: "Audio Guestbook",
    image: "/images/keepsake-vinyl-box.png",
    aspect: "landscape",
    stylingTags: ["Marbled Vinyl +$145", "Walnut Audio Box +$85", "Archival WAV"],
    caption: "Tangible heirlooms pressed from your celebration's voices, designed to sit beside your wedding album for decades.",
  },
  {
    id: "gal-7",
    title: "Vineyard Twilight Reception",
    venueLabel: "East Texas Estate Setting",
    category: "Weddings",
    image: "/images/east-texas-estate.png",
    aspect: "landscape",
    stylingTags: ["Bistro Lights", "Champagne Tower", "Zone 1 Free Delivery"],
    caption: "Illuminated against the pines of East Texas, drawing guests organically across the courtyard after sunset.",
  },
  {
    id: "gal-8",
    title: "Candlelit Evening Gala",
    venueLabel: "Private Soirée & Corporate Hosting",
    category: "Galas & Milestones",
    image: "/images/editorial-gala-experience.png",
    aspect: "landscape",
    stylingTags: ["Attendant Included", "Black-Tie Service", "Custom Branding"],
    caption: "High-touch guest hospitality built for charity galas, executive celebrations, and landmark anniversaries.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Every single guest stopped in their tracks when they saw the cream booth under the twinkle lights. Hearing my grandmother's laugh on the audio vault the morning after our wedding moved us both to tears.",
    couple: "Claire & Hudson M.",
    venue: "The Villa Tyler",
    season: "Autumn Wedding · Illustrative Client Preview",
    packageUsed: "The Forevermore Collection",
  },
  {
    quote:
      "As a planner, white-glove logistics matter just as much as beauty. They arrived early, leveled the booth on stone effortlessly, matched our floral ribbon, and tore down silently after the send-off.",
    couple: "Hannah R., Lead Planner",
    venue: "High Hill Farm · Arp, TX",
    season: "Illustrative Planner Preview",
    packageUsed: "Preferred Partner Coordination",
  },
  {
    quote:
      "We only had room for a welcome table at our vineyard rehearsal dinner, and the rotary audio guestbook stole the entire night. Worth ten times a traditional paper book.",
    couple: "Lauren & Daniel K.",
    venue: "Kiepersol · Tyler, TX",
    season: "Illustrative Client Preview",
    packageUsed: "Vintage Audio Guestbook",
  },
];
