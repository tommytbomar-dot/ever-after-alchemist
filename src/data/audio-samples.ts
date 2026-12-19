import type { AudioSample, StylingOption } from "@/lib/types";

export const AUDIO_SAMPLES: AudioSample[] = [
  {
    id: "sample-grandmother",
    title: "Grandmother's Blessing",
    caller: "Eleanor",
    relation: "Bride's Grandmother",
    eventTag: "Demo Recording · Estate Wedding",
    durationSec: 28,
    durationLabel: "0:28",
    note: "Illustrative studio demo showing the warmth and emotional pacing of an unscripted family blessing.",
    chordHz: [261.63, 329.63, 392.0, 493.88],
    waveformSeed: 1.3,
    cues: [
      { timeSec: 0, text: "[soft rotary click & warm welcome chime]" },
      { timeSec: 3, text: "“Oh sweetheart, you looked like you stepped right out of an old film tonight…”" },
      { timeSec: 10, text: "“Fifty-two years ago your grandfather promised to keep dancing with me in the kitchen.”" },
      { timeSec: 18, text: "“Hold tight to that kind of joy. We love you both endlessly.”" },
      { timeSec: 24, text: "[gentle laugh · soft handset cradle tone]" },
    ],
  },
  {
    id: "sample-best-man",
    title: "Midnight Courtyard Toast",
    caller: "Marcus & Devon",
    relation: "Best Man & Groomsman",
    eventTag: "Demo Recording · Cocktail Hour",
    durationSec: 24,
    durationLabel: "0:24",
    note: "Illustrative studio demo capturing candid late-evening humor that never fits inside a paper margin.",
    chordHz: [220.0, 277.18, 329.63, 440.0],
    waveformSeed: 2.7,
    cues: [
      { timeSec: 0, text: "[vintage bell shimmer · distant string quartet]" },
      { timeSec: 3, text: "“Okay, official statement for the vinyl record: we are keeping this classy.”" },
      { timeSec: 9, text: "“Hudson, I have never seen you smile like you did when those doors opened.”" },
      { timeSec: 16, text: "“May your marriage be louder than this dance floor and twice as fun.”" },
    ],
  },
  {
    id: "sample-sisters",
    title: "To Our Baby Sister",
    caller: "Natalie",
    relation: "Maid of Honor",
    eventTag: "Demo Recording · Golden Hour",
    durationSec: 30,
    durationLabel: "0:30",
    note: "Illustrative studio demo reflecting the intimate quiet inside our sound-softened telephone booth.",
    chordHz: [293.66, 369.99, 440.0, 554.37],
    waveformSeed: 3.9,
    cues: [
      { timeSec: 0, text: "[warm acoustic swell · rotary beep]" },
      { timeSec: 4, text: "“I slipped into this little cream booth to tell you without losing my mascara…”" },
      { timeSec: 12, text: "“Thank you for giving our whole family a day that feels like pure candlelight.”" },
      { timeSec: 21, text: "“Promise me you'll replay this on your tenth anniversary with a glass of champagne.”" },
    ],
  },
  {
    id: "sample-parents",
    title: "First Dance Reflection",
    caller: "Thomas & Margaret",
    relation: "Parents of the Groom",
    eventTag: "Demo Recording · Vineyard Reception",
    durationSec: 26,
    durationLabel: "0:26",
    note: "Illustrative studio demo demonstrating heirloom warmth suited for vinyl pressing.",
    chordHz: [246.94, 311.13, 369.99, 493.88],
    waveformSeed: 5.1,
    cues: [
      { timeSec: 0, text: "[warm chime · handset lifted]" },
      { timeSec: 4, text: "“Watching the two of you laugh beneath those East Texas oaks was unforgettable.”" },
      { timeSec: 12, text: "“Welcome officially to our family, Claire. Our house is always full for you.”" },
      { timeSec: 20, text: "“Here is to every ordinary Tuesday being just as sweet as tonight.”" },
    ],
  },
];

export const NEON_SIGN_OPTIONS: StylingOption[] = [
  {
    id: "better-together",
    label: "Better Together",
    description: "Warm-white calligraphic LED script — timeless and luminous in portraits.",
    neonText: "Better Together",
    accent: "#FFF3D6",
    included: true,
    upcharge: 0,
  },
  {
    id: "leave-a-message",
    label: "Leave a Message",
    description: "Classic editorial prompt inviting every guest to lift the rotary handset.",
    neonText: "Leave a Message",
    accent: "#FFE8C8",
    included: true,
    upcharge: 0,
  },
  {
    id: "after-the-tone",
    label: "Speak After The Tone",
    description: "Minimal romantic glow with subtle retro charm for dusk celebrations.",
    neonText: "After The Tone",
    accent: "#FFF8EB",
    included: true,
    upcharge: 0,
  },
  {
    id: "custom-monogram",
    label: "Custom Surname / Monogram",
    description: "Bespoke warm-white neon crafted for your celebration — yours to keep afterward.",
    neonText: "The Morgans",
    accent: "#FFEED4",
    included: false,
    upcharge: 110,
  },
];

export const FLOOR_STYLING_OPTIONS: StylingOption[] = [
  {
    id: "ivory-travertine",
    label: "Ivory Linen & Florals",
    description: "Soft alabaster runner paired with delicate ivory rose accents.",
    swatch: "#F2EFE8",
    included: true,
    upcharge: 0,
  },
  {
    id: "heirloom-oxblood",
    label: "Oxblood Velvet Runner",
    description: "Rich burgundy heritage velvet grounding the cream booth with dramatic warmth.",
    swatch: "#6B1A1A",
    included: true,
    upcharge: 0,
  },
  {
    id: "champagne-persian",
    label: "Antique Champagne Rug",
    description: "Low-pile muted gold and cream vintage weave for vineyard & ranch estates.",
    swatch: "#C4A882",
    included: true,
    upcharge: 0,
  },
  {
    id: "floral-cascade",
    label: "Bespoke Floral Cascade",
    description: "Full botanical arch draping ivory roses, olive stems, and oxblood ranunculus.",
    swatch: "#8E4B49",
    included: false,
    upcharge: 175,
  },
];

export const PHONE_FINISH_OPTIONS: StylingOption[] = [
  {
    id: "cream-brass",
    label: "Porcelain Cream & Brass",
    description: "Our signature heirloom finish harmonizing perfectly with the booth interior.",
    swatch: "#EDE6D8",
    included: true,
    upcharge: 0,
  },
  {
    id: "velvet-noir",
    label: "Black-Tie Noir & Gold",
    description: "Classic mid-century lacquer for tuxedo receptions and moody ballrooms.",
    swatch: "#26211F",
    included: true,
    upcharge: 0,
  },
  {
    id: "champagne-blush",
    label: "Soft Pearl & Rose Brass",
    description: "Romantic satin pearl handset tailored for garden ceremonies.",
    swatch: "#DFC8C0",
    included: true,
    upcharge: 0,
  },
];

export const MIRROR_OVERLAY_OPTIONS: StylingOption[] = [
  {
    id: "editorial-serif",
    label: "Editorial Monogram Frame",
    description: "Hairline antique gold border with Aboreto wedding typography & event date.",
    swatch: "#A68966",
    included: true,
    upcharge: 0,
  },
  {
    id: "crest-heirloom",
    label: "Botanical Crest Border",
    description: "Delicate engraved laurel flourish inspired by fine cotton letterpress suites.",
    swatch: "#6B1A1A",
    included: true,
    upcharge: 0,
  },
  {
    id: "gala-minimal",
    label: "Minimal Noir Print",
    description: "Crisp gallery-white bottom margin with classic black-tie serif spacing.",
    swatch: "#2D2926",
    included: true,
    upcharge: 0,
  },
];

export const GREETING_SCRIPT_PROMPTS = [
  {
    label: "Warm & Romantic",
    text: "Welcome to our favorite night. We're so grateful you're here to celebrate with us. After the tone, leave your favorite memory, a blessing for our marriage, or advice we'll treasure forever.",
  },
  {
    label: "Playful & Late-Night",
    text: "Hey friend — you made it to the booth! Tell us how we met, share your boldest prediction for our next ten years, or leave a toast loud enough for us to hear on our first anniversary.",
  },
  {
    label: "Short & Classic",
    text: "Thank you for gathering with us tonight. Please leave a message after the tone — we cannot wait to hear your voice long after the music ends.",
  },
];
