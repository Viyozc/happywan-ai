import { REFERENCE_LIMITS } from "@/lib/constants";

export const STATS = [
  { value: "45 s", label: "in one generation" },
  { value: "70", label: "references at most" },
  { value: "1080p", label: "top resolution" },
  { value: "1 pass", label: "picture and sound" },
] as const;

export const CAPABILITIES = [
  {
    title: "A complete story in one 45-second take",
    text: "Alibaba calls HappyWan the first video model to make 45 seconds in a single generation. Use the length for a story arc with shot changes — not one stretched shot.",
  },
  {
    title: "Up to 70 references for one scene",
    text: `Attach up to ${REFERENCE_LIMITS.images} images, ${REFERENCE_LIMITS.videos} videos and ${REFERENCE_LIMITS.audio} audio clips. Cast characters, block camera moves, or bring a voiceover into one generation.`,
  },
  {
    title: "Live action, animation and graphic styles",
    text: "The same model handles photoreal scenes and stylised ones — flat retro palettes, ink wash, claymation, or motion-graphics looks.",
  },
  {
    title: "Edit a finished clip by timestamp",
    text: "Name a time range or an element and only that part changes. Keep the dance, camera and beat while swapping style or props.",
  },
  {
    title: "Dialogue in dozens of languages",
    text: "Speech, music and effects generate with the picture. Lip movement follows the spoken language when you quote lines clearly.",
  },
  {
    title: "First / last frame control",
    text: "Guide image-to-video with a first frame, last frame, or both for precise openings and endings.",
  },
] as const;

export const SPECS_ROWS = [
  {
    item: "Modes",
    value:
      "Text to video; first frame, last frame or both; reference to video; editing; extending forward or backward",
  },
  { item: "Clip length", value: "2 to 45 seconds in one pass" },
  { item: "Resolution", value: "480p, 720p, 1080p" },
  {
    item: "References",
    value: `Up to ${REFERENCE_LIMITS.total}: up to ${REFERENCE_LIMITS.images} images, ${REFERENCE_LIMITS.videos} videos and ${REFERENCE_LIMITS.audio} audio clips`,
  },
  {
    item: "Sound",
    value: "Dialogue, background music and effects generated with the picture",
  },
  {
    item: "Languages",
    value: "Dozens of languages and dialects (platforms report 30+)",
  },
  {
    item: "Versions",
    value: "happywan (standard) and happywan-prime (faster, same capabilities)",
  },
  {
    item: "Open weights",
    value: "None published; hosted API only",
  },
] as const;

export const COMPARE_ROWS = [
  {
    label: "Clip length",
    happywan: "2–45 s",
    wan30: "2–30 s",
    happyhorse: "3–15 s",
  },
  {
    label: "Resolution",
    happywan: "480p / 720p / 1080p",
    wan30: "480p / 720p / 1080p",
    happyhorse: "480p / 720p / 1080p",
  },
  {
    label: "References",
    happywan: "Up to 70 (image, video, audio)",
    wan30: "Up to 20 + document/web",
    happyhorse: "Up to 9 images",
  },
  {
    label: "Edit and extend",
    happywan: "Yes",
    wan30: "No",
    happyhorse: "Edit",
  },
  {
    label: "Credits / s (1080p on this site)",
    happywan: "29 credits",
    wan30: "17 credits",
    happyhorse: "—",
  },
] as const;

export const LENGTH_COMPARE = [
  { model: "HappyWan", longest: "45 s", note: "Alibaba Cloud" },
  { model: "Seedance 2.5", longest: "30 s", note: "Public listings" },
  { model: "Wan 3.0", longest: "30 s", note: "Alibaba Cloud" },
  { model: "HappyHorse 1.1", longest: "15 s", note: "Alibaba Cloud" },
] as const;

/** HappyWan credit rates — same strategy as happywanvid.com */
export const HAPPYWAN_CREDIT_RATES = [
  { resolution: "480p", creditsPerSecond: 8 },
  { resolution: "720p", creditsPerSecond: 15 },
  { resolution: "1080p", creditsPerSecond: 29 },
] as const;

export const PRICE_ROWS = HAPPYWAN_CREDIT_RATES.map((row) => ({
  resolution: row.resolution,
  perSecond: `${row.creditsPerSecond} credits`,
  creditsHint: `${row.creditsPerSecond}/s`,
}));

export const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: 9.9,
    credits: 850,
    popular: false,
    blurb: "About 56 seconds of HappyWan 720p a month",
  },
  {
    id: "creator",
    name: "Creator",
    price: 29.9,
    credits: 2600,
    popular: true,
    blurb: "About 173 seconds of HappyWan 720p a month",
  },
  {
    id: "studio",
    name: "Studio",
    price: 59.9,
    credits: 5300,
    popular: false,
    blurb: "About 353 seconds of HappyWan 720p a month",
  },
] as const;

/** One-time packs: same price points, fewer credits, never expire. */
export const CREDIT_PACKS = [
  { id: "starter-pack", name: "Starter pack", price: 9.9, credits: 700 },
  { id: "creator-pack", name: "Creator pack", price: 29.9, credits: 2100 },
  { id: "studio-pack", name: "Studio pack", price: 59.9, credits: 4200 },
] as const;

export const PLAN_FEATURES = [
  "HappyWan at 8 / 15 / 29 credits per second (480p / 720p / 1080p)",
  "Text, image and reference to video",
  "Edit and extend modes",
  "Renders start right away",
  "Failed renders refunded automatically",
] as const;

export function happywanSecondsFromCredits(
  credits: number,
  resolution: "480p" | "720p" | "1080p" = "720p",
) {
  const rate =
    HAPPYWAN_CREDIT_RATES.find((r) => r.resolution === resolution)?.creditsPerSecond ?? 15;
  return Math.floor(credits / rate);
}

export function clipCreditCost(
  seconds: number,
  resolution: "480p" | "720p" | "1080p",
) {
  const rate =
    HAPPYWAN_CREDIT_RATES.find((r) => r.resolution === resolution)?.creditsPerSecond ?? 15;
  return seconds * rate;
}

export const WAN_HISTORY = [
  { version: "Wan 2.1", released: "Feb 2025", change: "First open Wan video model", open: "Yes" },
  { version: "Wan 2.2", released: "Jul 2025", change: "Mixture-of-experts video", open: "Yes" },
  { version: "Wan 2.5", released: "Sep 2025", change: "Video with matching audio", open: "No" },
  { version: "Wan 2.6", released: "Dec 2025", change: "Multi-shot clips", open: "No" },
  { version: "Wan 2.7", released: "2026", change: "Clips up to 15 s", open: "No" },
  { version: "Wan 3.0", released: "Aug 2026", change: "2–30 s, docs/web input", open: "No" },
  {
    version: 'HappyWan ("Wan 4.0")',
    released: "Dec 7, 2026",
    change: "2–45 s, up to 70 refs, edit & extend",
    open: "No",
  },
] as const;

export const PROMPT_STRUCTURE = [
  {
    part: "Format and length",
    what: "The kind of film and how long it runs",
    example: "A 30-second perfume commercial",
  },
  {
    part: "Characters",
    what: "Each person once, with what must not change",
    example: "Mia, 28, short black hair, green raincoat",
  },
  {
    part: "Look and camera",
    what: "Style, light, lens, camera moves with a start and end",
    example: "35 mm film, dusk light, slow push-in from wide to close-up",
  },
  {
    part: "Timed beats",
    what: "One line per shot with its time range (past ~8 s)",
    example: "0–6 s: … 6–12 s: …",
  },
  {
    part: "Sound",
    what: "Dialogue in quotes with language, effects, music or silence",
    example: "She says in Spanish: '¿Dónde estabas?'",
  },
  {
    part: "Rules",
    what: "What to leave out, and how shots are joined",
    example: "Hard cuts only. No subtitles. No logos.",
  },
] as const;

export type PromptTemplate = {
  id: string;
  title: string;
  group: string;
  mode: "t2v" | "i2v";
  duration: number;
  aspect?: string;
  prompt: string;
};

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: "perfume",
    title: "Perfume launch, vertical",
    group: "Ads",
    mode: "t2v",
    duration: 8,
    aspect: "9:16",
    prompt:
      "An 8-second vertical perfume commercial. Soft dusk light on a glass bottle. 0–3 s: bottle on marble, slow orbit. 3–6 s: mist drifts across frame. 6–8 s: logo hold, no on-screen text. Soft ambient music, no dialogue. No logos until the final beat.",
  },
  {
    id: "skincare",
    title: "Skincare, three shots",
    group: "Ads",
    mode: "t2v",
    duration: 15,
    prompt:
      "A 15-second skincare ad. Clean daylight studio. 0–5 s: close-up of serum drop onto skin. 5–10 s: hands apply cream, soft focus background. 10–15 s: product packshot facing camera. Soft whoosh SFX, no dialogue, no subtitles.",
  },
  {
    id: "food-delivery",
    title: "Food delivery story ad",
    group: "Ads",
    mode: "t2v",
    duration: 30,
    prompt:
      "A 30-second food-delivery story ad. Warm evening city. 0–8 s: rider weaves through traffic with insulated bag. 8–16 s: door opens, steam rises from noodles. 16–24 s: friends laugh at a small table. 24–30 s: app phone held up, soft smile. Upbeat music, short laugh SFX, no logos.",
  },
  {
    id: "argument",
    title: "Two-person argument",
    group: "Drama",
    mode: "t2v",
    duration: 15,
    prompt:
      "A 15-second indoor drama. Two people in a kitchen. 0–5 s: she says in English: 'You were late again.' 5–10 s: he replies: 'Traffic was impossible.' 10–15 s: silence, rain on the window, camera slowly pushes in. Hard cuts. No subtitles.",
  },
  {
    id: "cafe",
    title: "Bilingual café meeting",
    group: "Drama",
    mode: "t2v",
    duration: 12,
    prompt:
      "A 12-second café scene. Soft afternoon light. 0–6 s: she says in Mandarin: '我们几点开始？' 6–12 s: he answers in English: 'In ten minutes.' Cups steam between them. Quiet café ambience, no music, no subtitles.",
  },
  {
    id: "rooftop",
    title: "Rooftop chase, continuous take",
    group: "Action",
    mode: "t2v",
    duration: 30,
    prompt:
      "A 30-second continuous rooftop chase, one take, no cuts. Night city neon. Runner in black jacket leaps a gap at 12 s, ducks under a pipe at 20 s, stops at the edge at 28–30 s looking down. Handheld follow-cam. Wind and distant traffic, no dialogue.",
  },
  {
    id: "city-walk",
    title: "City walk, 45 s checkpoints",
    group: "Action",
    mode: "t2v",
    duration: 45,
    prompt:
      "A 45-second documentary-style city walk. Golden hour. Character: young woman, red scarf, denim jacket — scarf must stay identical. 0–10 s: exit subway, wide shot. 10–20 s: cross busy street, tracking. 20–30 s: close-up of scarf in wind. 30–40 s: enter park path. 40–45 s: held shot on skyline. Soft footsteps and city murmur. Hard cuts between beats. No logos.",
  },
  {
    id: "anime",
    title: "Hand-drawn anime",
    group: "Style",
    mode: "t2v",
    duration: 12,
    prompt:
      "A 12-second hand-drawn anime clip. Cel shading, soft rim light. Girl with short blue hair turns toward a train window as cherry blossoms blow past. Gentle piano, no dialogue. One continuous take.",
  },
  {
    id: "clay",
    title: "Claymation kitchen",
    group: "Style",
    mode: "t2v",
    duration: 10,
    prompt:
      "A 10-second claymation scene. Stop-motion look, visible fingerprints on clay. Tiny chef flips a pancake at 4 s; it lands perfectly at 7 s. Playful xylophone, no dialogue.",
  },
  {
    id: "day-night",
    title: "Day to night, same place",
    group: "Frames",
    mode: "i2v",
    duration: 10,
    prompt:
      "Animate from the first frame (day) to the last frame (night) in 10 seconds. Keep composition locked. Clouds race, lights flick on, subtle camera drift. Soft wind SFX, no dialogue. Do not describe the picture — only motion and sound.",
  },
];

export const GUIDE_LINKS = [
  { href: "/45-second-video", label: "45-Second Video" },
  { href: "/prompts", label: "Prompts" },
  { href: "/wan-4", label: "Wan 4.0" },
  { href: "/pricing", label: "Pricing" },
  { href: "/release-date", label: "Release Date" },
] as const;

export const HOME_FAQ = [
  {
    q: "Is HappyWan released?",
    a: "Yes. Alibaba Cloud released HappyWan on December 7, 2026 (00:00 December 8, Beijing time). It is on Model Studio and QwenCloud as happywan and happywan-prime.",
  },
  {
    q: "Is HappyWan the same as Wan 4.0?",
    a: "Launch platforms (fal, Runway, Runware) say yes — Wan 4.0 was the pre-release name. Alibaba's own docs call it only HappyWan and credit ATH. See the Wan 4.0 page.",
  },
  {
    q: "Is HappyWan open source?",
    a: "No. There are no public weights or licence. Wan 2.1 and Wan 2.2 were open under Apache 2.0; every later Alibaba video model is API-only.",
  },
  {
    q: "How long can videos be?",
    a: "Any duration from 2 to 45 seconds per generation, at 480p, 720p, or 1080p, with optional native audio.",
  },
  {
    q: "What can I attach as a reference?",
    a: `Up to ${REFERENCE_LIMITS.images} images, ${REFERENCE_LIMITS.videos} video clips, and ${REFERENCE_LIMITS.audio} audio clips (up to 45 seconds of audio total).`,
  },
  {
    q: "What's the difference between HappyWan and HappyWan Prime?",
    a: "Same capabilities and quality. HappyWan Prime generates faster.",
  },
] as const;
