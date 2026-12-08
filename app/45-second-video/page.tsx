import type { Metadata } from "next";
import Link from "next/link";
import { ContentShell } from "@/components/content-shell";
import { LENGTH_COMPARE, clipCreditCost } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "45 Second AI Video Generator: One Take with HappyWan",
  description:
    "HappyWan generates up to 45 seconds of AI video in one pass with sound and multi-shot storytelling. How to script beats, what it costs, and how it compares to 30-second models.",
  alternates: { canonical: absoluteUrl("/45-second-video") },
};

export default function FortyFiveSecondPage() {
  return (
    <ContentShell
      eyebrow="Guide · 45-second video"
      title="45-Second AI Video Generator"
      description="HappyWan makes up to 45 seconds of video in a single generation — several shots and a soundtrack — so a whole ad, scene or short story comes out in one piece."
    >
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          ["Longest take", "45 s in one pass"],
          ["Sound", "With the picture"],
          ["Resolution", "480p–1080p"],
          ["Typical wait", "Minutes, not seconds"],
        ].map(([k, v]) => (
          <div key={k} className="panel p-4">
            <div className="text-xs uppercase tracking-wide text-[var(--text-muted)]">{k}</div>
            <div className="mt-1 font-semibold">{v}</div>
          </div>
        ))}
      </div>

      <h2>Which AI video generator makes 45-second videos?</h2>
      <p>
        HappyWan, released December 7, 2026, generates up to 45 seconds in one pass — which Alibaba
        calls a world first for AI video models. Other popular models stop at 30 seconds or less,
        so longer pieces were usually stitched from short clips.
      </p>
      <div className="panel overflow-x-auto px-2">
        <table className="data-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Longest single generation</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {LENGTH_COMPARE.map((row) => (
              <tr key={row.model}>
                <td className="font-medium text-[var(--text)]">{row.model}</td>
                <td>{row.longest}</td>
                <td>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>How much does a 45-second AI video cost?</h2>
      <p>
        On this site HappyWan is billed in credits: <strong>8 / 15 / 29 per second</strong> at 480p /
        720p / 1080p. A 45-second 720p clip is 675 credits (fits in the 700-credit Starter pack at
        $9.90). See <Link href="/pricing">pricing</Link> for plans and packs. Failed renders are
        refunded.
      </p>
      <div className="panel overflow-x-auto px-2">
        <table className="data-table">
          <thead>
            <tr>
              <th>Length</th>
              <th>480p</th>
              <th>720p</th>
              <th>1080p</th>
            </tr>
          </thead>
          <tbody>
            {([15, 30, 45] as const).map((len) => (
              <tr key={len}>
                <td className="font-medium text-[var(--text)]">{len} s</td>
                <td>{clipCreditCost(len, "480p")} credits</td>
                <td>{clipCreditCost(len, "720p")} credits</td>
                <td>{clipCreditCost(len, "1080p")} credits</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>How to script 45 seconds in one prompt</h2>
      <ul>
        <li>Open with the format and length, e.g. &quot;A 45-second nature documentary sequence&quot;.</li>
        <li>Describe characters once, with what must not change (face, clothes, props).</li>
        <li>
          One beat per line with time ranges: &quot;0–8 s: …&quot;, &quot;8–16 s: …&quot;. Four to
          eight beats is easier to hold than twenty.
        </li>
        <li>Give the story one turn near the middle and end on a held shot.</li>
        <li>Say how it is cut: continuous take vs hard cuts between shots.</li>
        <li>Name the soundtrack — or say &quot;no music&quot; / &quot;no dialogue&quot;.</li>
      </ul>

      <h2>What can go wrong in a 45-second take?</h2>
      <ul>
        <li>Unplanned cuts or subject jumps late in the file — trim the last clean frame.</li>
        <li>Long speeches tend to degrade after ~15 seconds; spread lines across shots.</li>
        <li>Small invented product details — name the product exactly and what must not change.</li>
        <li>Longer waits than short clips; leave the tab and check My Jobs later.</li>
        <li>No seed: a cheap draft will not match the final render frame-for-frame.</li>
      </ul>

      <h2>Longer than 45 seconds</h2>
      <p>
        For a minute or more, generate two takes and join them. Save the last frame of the first
        clip and use it as the first frame of the next in{" "}
        <Link href="/image-to-video">image to video</Link>, or use HappyWan&apos;s extend mode in
        the <Link href="/video-editor">video editor</Link>.
      </p>

      <h2>FAQ</h2>
      <details className="faq-item panel px-4">
        <summary>Can AI generate a 45-second video in one go?</summary>
        <p>
          Yes. HappyWan generates up to 45 seconds in one pass with several shots and sound. Set
          duration to 45 in the studio.
        </p>
      </details>
      <details className="faq-item panel mt-2 px-4">
        <summary>What AI can generate 60-second videos?</summary>
        <p>
          As of December 2026, HappyWan stops at 45 seconds in one pass. For 60 seconds, make two
          clips and bridge them with last-frame → first-frame.
        </p>
      </details>

      <p className="mt-8 flex flex-wrap gap-3">
        <Link href="/#studio" className="btn btn-primary">
          Open studio at 45s
        </Link>
        <Link href="/prompts" className="btn btn-ghost">
          Prompt templates
        </Link>
      </p>
    </ContentShell>
  );
}
