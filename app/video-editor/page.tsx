import type { Metadata } from "next";
import { ToolShell } from "@/components/tool-shell";
import { VideoStudio } from "@/components/video-studio";
import { absoluteUrl } from "@/lib/site";
import { getToolSeo } from "@/lib/tool-seo";

const seo = getToolSeo("edit");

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

export default function VideoEditorPage() {
  return (
    <ToolShell seo={seo}>
      <VideoStudio
        initialMode="edit"
        title="Edit / Extend"
        subtitle="Prompt-driven edits while preserving the rest of the clip. Switch mode to Extend in the studio tabs when needed."
        requireUpload
        accept="video/*"
        maxFiles={3}
      />
    </ToolShell>
  );
}
