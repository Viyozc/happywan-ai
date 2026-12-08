import { SITE } from "@/lib/constants";

/** Canonical site origin for sitemap / JSON-LD. Override with NEXT_PUBLIC_SITE_URL. */
export function siteOrigin() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://happywanai.site"
  );
}

export function absoluteUrl(path = "/") {
  const origin = siteOrigin();
  if (!path || path === "/") return `${origin}/`;
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export const SITE_SEO = {
  name: SITE.name,
  titleDefault: "HappyWan AI Video Generator: Up to 45 Seconds with Sound",
  description:
    "HappyWan (Wan 4.0) makes 2–45 second AI videos with native audio from text, first/last frames, or up to 70 image, video and audio references. Edit and extend supported.",
  checkedAt: "2026-12-08",
  releasedAt: "2026-12-07",
} as const;
