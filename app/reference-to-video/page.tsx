import type { Metadata } from "next";
import { ToolShell } from "@/components/tool-shell";
import { VideoStudio } from "@/components/video-studio";
import { REFERENCE_LIMITS } from "@/lib/constants";
import { absoluteUrl } from "@/lib/site";
import { getToolSeo } from "@/lib/tool-seo";

const seo = getToolSeo("r2v");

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

export default function ReferenceToVideoPage() {
  return (
    <ToolShell seo={seo}>
      <VideoStudio
        initialMode="r2v"
        title="References → Video"
        subtitle={`Up to ${REFERENCE_LIMITS.images} images, ${REFERENCE_LIMITS.videos} videos, and ${REFERENCE_LIMITS.audio} audio clips.`}
        requireUpload
        accept="image/*,video/*,audio/*"
        maxFiles={REFERENCE_LIMITS.total}
      />
    </ToolShell>
  );
}
