import type { Metadata } from "next";
import Link from "next/link";
import { ContentShell } from "@/components/content-shell";
import { COMPARE_ROWS, WAN_HISTORY } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wan 4.0 Is HappyWan: Release Status and Version History",
  description:
    "Wan 4.0 was released as HappyWan on December 7, 2026. How the name relates to Alibaba's Wan series, what changed from Wan 3.0, and whether it is open source.",
  alternates: { canonical: absoluteUrl("/wan-4") },
};

export default function Wan4Page() {
  return (
    <ContentShell
      eyebrow="Guide · Wan 4.0"
      title="Wan 4.0 and HappyWan: Release Status and the Name"
      description="The model people called Wan 4.0 was released on December 7, 2026 as HappyWan. Platforms say HappyWan is Wan 4.0; Alibaba's own launch uses only HappyWan."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="panel p-4">
          <div className="text-xs uppercase tracking-wide text-[var(--text-muted)]">Released as</div>
          <div className="mt-1 font-semibold">HappyWan, Dec 7, 2026</div>
        </div>
        <div className="panel p-4">
          <div className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
            &quot;Wan 4.0&quot; used by Alibaba?
          </div>
          <div className="mt-1 font-semibold">No</div>
        </div>
        <div className="panel p-4">
          <div className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
            Last open-weight Wan
          </div>
          <div className="mt-1 font-semibold">Wan 2.2 (Apache 2.0)</div>
        </div>
      </div>

      <h2>Is Wan 4.0 out?</h2>
      <p>
        Yes, under the name HappyWan. Alibaba Cloud released HappyWan on December 7, 2026 and lists
        it on Model Studio as <code>happywan</code> and <code>happywan-prime</code>. Launch
        platforms such as fal, Runway and Runware describe it as Wan 4.0, the successor to Wan 3.0.
        There is no separate product called &quot;Wan 4.0&quot;.
      </p>

      <h2>Where the Wan 4.0 name came from</h2>
      <p>
        In early December 2026, trackers linked Higgsfield Arena&apos;s anonymous &quot;Black
        Falcon&quot; leaderboard entry to an internal Wan 4.0 label, later renamed &quot;Happy
        Wan&quot;. Days later HappyWan launched. Alibaba itself never used &quot;Wan 4.0&quot; in
        the launch post — so treat it as the community and platform name for HappyWan.
      </p>

      <h2>Wan version history</h2>
      <div className="panel overflow-x-auto px-2">
        <table className="data-table">
          <thead>
            <tr>
              <th>Version</th>
              <th>Released</th>
              <th>Headline change</th>
              <th>Open weights</th>
            </tr>
          </thead>
          <tbody>
            {WAN_HISTORY.map((row) => (
              <tr key={row.version}>
                <td className="font-medium text-[var(--text)]">{row.version}</td>
                <td>{row.released}</td>
                <td>{row.change}</td>
                <td>{row.open}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Is Wan 4.0 (HappyWan) open source?</h2>
      <p>
        No. HappyWan launched as a hosted API only. Alibaba published no weights, code or licence.
        Wan 2.1 and Wan 2.2 remain the newest Wan models you can run on your own GPU.
      </p>

      <h2>What changed from Wan 3.0</h2>
      <ul>
        <li>
          <strong className="text-[var(--text)]">Length:</strong> Wan 3.0 stops at 30 seconds;
          HappyWan goes to 45 seconds in one pass.
        </li>
        <li>
          <strong className="text-[var(--text)]">References:</strong> up to 70 multimodal files vs
          about 20 on Wan 3.0.
        </li>
        <li>
          <strong className="text-[var(--text)]">Edit and extend:</strong> HappyWan can edit chosen
          segments and extend clips forward or backward.
        </li>
        <li>
          <strong className="text-[var(--text)]">Credits on this site:</strong> HappyWan is{" "}
          <Link href="/pricing">8 / 15 / 29 credits per second</Link> at 480p / 720p / 1080p.
        </li>
      </ul>

      <div className="panel overflow-x-auto px-2">
        <table className="data-table">
          <thead>
            <tr>
              <th></th>
              <th>HappyWan</th>
              <th>Wan 3.0</th>
              <th>HappyHorse 1.1</th>
            </tr>
          </thead>
          <tbody>
            {COMPARE_ROWS.map((row) => (
              <tr key={row.label}>
                <td className="font-medium text-[var(--text)]">{row.label}</td>
                <td>{row.happywan}</td>
                <td>{row.wan30}</td>
                <td>{row.happyhorse}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>FAQ</h2>
      <details className="faq-item panel px-4">
        <summary>Is Wan 4.0 the same as HappyWan?</summary>
        <p>
          Platforms say yes. Alibaba&apos;s announcement uses only HappyWan and credits ATH, so the
          Wan 4.0 link comes from platforms, not from Alibaba&apos;s product naming.
        </p>
      </details>
      <details className="faq-item panel mt-2 px-4">
        <summary>What is the latest Wan model?</summary>
        <p>
          HappyWan (Dec 7, 2026) if you count it as Wan 4.0 the way launch platforms do. The newest
          model Alibaba sells under the Wan name is Wan 3.0 (2–30 s).
        </p>
      </details>

      <p className="mt-8">
        <Link href="/text-to-video" className="btn btn-primary">
          Try HappyWan text to video
        </Link>
      </p>
    </ContentShell>
  );
}
