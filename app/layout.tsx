import type { Metadata } from "next";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/constants";
import { SITE_SEO, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: {
    default: SITE_SEO.titleDefault,
    template: `%s · ${SITE.name}`,
  },
  description: SITE_SEO.description,
  keywords: [
    "HappyWan",
    "Wan 4.0",
    "AI video generator",
    "45 second AI video",
    "text to video",
    "image to video",
    "Alibaba video model",
    "HappyWan Prime",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE_SEO.titleDefault,
    description: SITE_SEO.description,
    url: absoluteUrl("/"),
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_SEO.titleDefault,
    description: SITE_SEO.description,
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
