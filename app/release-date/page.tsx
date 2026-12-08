import type { Metadata } from "next";
import Link from "next/link";
import { ContentShell } from "@/components/content-shell";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "HappyWan Release Date: December 7, 2026",
  description:
    "HappyWan launched on Alibaba Cloud on December 7, 2026 at 16:00 UTC (December 8 Beijing time). Timeline, model IDs, and where you can run it.",
  alternates: { canonical: absoluteUrl("/release-date") },
};

export default function ReleaseDatePage() {
  return (
    <ContentShell
      eyebrow="Guide · Release date"
      title="HappyWan Release Date"
      description="Alibaba Cloud released HappyWan on December 7, 2026. Here is the timeline, the model IDs, and how it relates to the Wan 4.0 nickname."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="panel p-4">
          <div className="text-xs uppercase tracking-wide text-[var(--text-muted)]">Released</div>
          <div className="mt-1 font-semibold">Dec 7, 2026 · 16:00 UTC</div>
        </div>
        <div className="panel p-4">
          <div className="text-xs uppercase tracking-wide text-[var(--text-muted)]">Beijing</div>
          <div className="mt-1 font-semibold">Dec 8, 2026 · 00:00</div>
        </div>
        <div className="panel p-4">
          <div className="text-xs uppercase tracking-wide text-[var(--text-muted)]">Maker</div>
          <div className="mt-1 font-semibold">Alibaba · ATH</div>
        </div>
      </div>

      <h2>Is HappyWan released?</h2>
      <p>
        Yes. Alibaba Cloud announced HappyWan on December 7, 2026 and listed{" "}
        <code>happywan</code> and <code>happywan-prime</code> on Model Studio and QwenCloud the
        same day. API hosts and creative apps (fal, Runway, Magnific, Runware, Kie and others)
        opened access around the same window.
      </p>

      <h2>Timeline (launch week)</h2>
      <ul>
        <li>
          <strong className="text-[var(--text)]">Early Dec 2026:</strong> community trackers linked
          an anonymous arena model to a &quot;Wan 4.0&quot; / &quot;Happy Wan&quot; label.
        </li>
        <li>
          <strong className="text-[var(--text)]">Dec 7, 2026:</strong> Alibaba Cloud launches
          HappyWan officially as the next-generation ATH video model.
        </li>
        <li>
          <strong className="text-[var(--text)]">Same day:</strong> platforms publish HappyWan
          endpoints and often note the Wan 4.0 pre-release name.
        </li>
      </ul>

      <h2>What launched</h2>
      <ul>
        <li>Clip length 2–45 seconds, 480p / 720p / 1080p</li>
        <li>Text, first/last frame, reference-to-video, edit and extend modes</li>
        <li>Up to 70 omni-modal references</li>
        <li>Native dialogue, music and effects</li>
        <li>Two hosted versions: standard and Prime (faster)</li>
      </ul>

      <h2>FAQ</h2>
      <details className="faq-item panel px-4">
        <summary>When is the Wan 4.0 release date?</summary>
        <p>
          Wan 4.0 came out as HappyWan on December 7, 2026. Alibaba has not released a product
          literally named Wan 4.0. Details on the <Link href="/wan-4">Wan 4.0 page</Link>.
        </p>
      </details>

      <p className="mt-8 flex flex-wrap gap-3">
        <Link href="/#studio" className="btn btn-primary">
          Generate with HappyWan
        </Link>
        <Link href="/wan-4" className="btn btn-ghost">
          Wan 4.0 explained
        </Link>
      </p>
    </ContentShell>
  );
}
