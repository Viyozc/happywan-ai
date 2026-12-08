import type { Metadata } from "next";
import { ToolShell } from "@/components/tool-shell";
import { VideoStudio } from "@/components/video-studio";
import { absoluteUrl } from "@/lib/site";
import { getToolSeo } from "@/lib/tool-seo";

const seo = getToolSeo("t2v");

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

export default function TextToVideoPage() {
  return (
    <ToolShell seo={seo}>
      <VideoStudio
        initialMode="t2v"
        title="Text → Video"
        subtitle="No uploads required. Prompt-only generation with HappyWan or HappyWan Prime."
        requireUpload={false}
      />
    </ToolShell>
  );
}
