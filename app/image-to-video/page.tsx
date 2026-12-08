import type { Metadata } from "next";
import { ToolShell } from "@/components/tool-shell";
import { VideoStudio } from "@/components/video-studio";
import { absoluteUrl } from "@/lib/site";
import { getToolSeo } from "@/lib/tool-seo";

const seo = getToolSeo("i2v");

export const metadata: Metadata = {
  title: seo.metaTitle,
  description: seo.metaDescription,
  alternates: { canonical: absoluteUrl(seo.slug) },
  openGraph: {
    title: seo.metaTitle,
    description: seo.metaDescription,
    url: absoluteUrl(seo.slug),
    type: "website",
  },
};

export default function ImageToVideoPage() {
  return (
    <ToolShell seo={seo}>
      <VideoStudio
        initialMode="i2v"
        title="Image → Video"
        subtitle="Start from a still. Guide motion with prompt and optional end frame."
        requireUpload
        accept="image/*"
        maxFiles={2}
      />
    </ToolShell>
  );
}
