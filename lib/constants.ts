export const SITE = {
  name: "HappyWan",
  tagline: "Alibaba's all-in-one AI video model",
  description:
    "Generate up to 45-second videos with native audio from text, images, or multimodal references — powered by HappyWan.",
} as const;

export const MODELS = [
  {
    id: "happywan",
    name: "HappyWan",
    desc: "All-in-one video generation up to 45s with native audio",
    badges: [
      ["new", "New"],
      ["hot", "Hot"],
      ["audio", "With Audio"],
    ] as [string, string][],
    /** Display rate at 720p; actual cost = seconds × rate by resolution. */
    credits: 15,
  },
  {
    id: "happywan-prime",
    name: "HappyWan Prime",
    desc: "Same quality as HappyWan, faster generation",
    badges: [
      ["hq", "Fast"],
      ["audio", "With Audio"],
    ] as [string, string][],
    credits: 18,
  },
] as const;

export type ModelId = (typeof MODELS)[number]["id"];

export const VIDEO_MODES = [
  { id: "r2v", label: "Multi Reference", href: "/reference-to-video" },
  { id: "i2v", label: "Image to Video", href: "/image-to-video" },
  { id: "t2v", label: "Text to Video", href: "/text-to-video" },
  { id: "edit", label: "Video Editor", href: "/video-editor" },
] as const;

export type VideoMode = (typeof VIDEO_MODES)[number]["id"] | "extend";

export const RESOLUTIONS = ["480p", "720p", "1080p"] as const;
export type Resolution = (typeof RESOLUTIONS)[number];

export const ASPECT_RATIOS = [
  { id: "adaptive", label: "Auto" },
  { id: "16:9", label: "16:9" },
  { id: "9:16", label: "9:16" },
  { id: "1:1", label: "1:1" },
  { id: "4:3", label: "4:3" },
  { id: "3:4", label: "3:4" },
  { id: "21:9", label: "21:9" },
] as const;

export const DURATION = {
  min: 2,
  max: 45,
  default: 5,
} as const;

export const REFERENCE_LIMITS = {
  images: 50,
  videos: 10,
  audio: 10,
  total: 70,
  maxAudioSeconds: 45,
  maxVideoSeconds: 45,
} as const;

export const NAV_LINKS = [
  { href: "/reference-to-video", label: "Reference To Video" },
  { href: "/image-to-video", label: "Image To Video" },
  { href: "/text-to-video", label: "Text To Video" },
  { href: "/video-editor", label: "Video Editor" },
  { href: "/jobs", label: "My Jobs" },
] as const;

/** Left sidebar groups — video-only (no image/music tools). */
export const SIDEBAR_GROUPS = [
  {
    label: "VIDEO",
    items: [
      { href: "/reference-to-video", label: "Reference To Video" },
      { href: "/image-to-video", label: "Image To Video" },
      { href: "/text-to-video", label: "Text To Video" },
      { href: "/video-editor", label: "Video Editor" },
    ],
  },
  {
    label: "GUIDES",
    items: [
      { href: "/45-second-video", label: "45-Second Video" },
      { href: "/prompts", label: "Prompts" },
      { href: "/wan-4", label: "Wan 4.0" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    label: "LIBRARY",
    items: [{ href: "/jobs", label: "My Jobs" }],
  },
] as const;

export const FEATURES = [
  {
    title: "Up to 45 seconds in one pass",
    text: "Generate a full scene as one continuous clip with shot changes and pacing already in place.",
  },
  {
    title: "Omni-modal references",
    text: "Attach up to 50 images, 10 videos, and 10 audio clips. Cast characters, place products, or bring a voiceover.",
  },
  {
    title: "Native audio",
    text: "Picture and sound generate together at up to 1080p, or switch audio off for a silent clip.",
  },
  {
    title: "Edit and extend",
    text: "Prompt a change to an existing clip and keep the rest intact, or extend from where it ends.",
  },
  {
    title: "First / last frame control",
    text: "Guide image-to-video with a first frame, last frame, or both for precise shot structure.",
  },
  {
    title: "HappyWan Prime",
    text: "Same capabilities as HappyWan with faster turnaround when you need speed.",
  },
] as const;

export const FAQ = [
  {
    q: "What is HappyWan?",
    a: "HappyWan is Alibaba's all-in-one video generation model released December 7, 2026. It creates 2–45 second videos with native audio from text, frames, or multimodal references.",
  },
  {
    q: "Is HappyWan the same as Wan 4.0?",
    a: "Launch platforms say yes — Wan 4.0 was the pre-release name. Alibaba's own docs call it only HappyWan and credit ATH.",
  },
  {
    q: "Is HappyWan open source?",
    a: "No. There are no public weights. Wan 2.1 and Wan 2.2 were open under Apache 2.0; HappyWan is hosted API only.",
  },
  {
    q: "What's the difference between HappyWan and HappyWan Prime?",
    a: "They produce the same video quality. HappyWan Prime generates faster.",
  },
  {
    q: "What can I attach as a reference?",
    a: "Up to 50 images, 10 video clips, and 10 audio clips (up to 45 seconds of audio total).",
  },
  {
    q: "How long can videos be?",
    a: "Any duration from 2 to 45 seconds per generation, at 480p, 720p, or 1080p.",
  },
] as const;

export const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;
export const ALLOWED_UPLOAD_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "video/mp4",
  "video/quicktime",
  "video/webm",
  "audio/mpeg",
  "audio/wav",
  "audio/mp4",
  "audio/x-wav",
] as const;
