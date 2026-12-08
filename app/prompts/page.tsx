import type { Metadata } from "next";
import Link from "next/link";
import { ContentShell } from "@/components/content-shell";
import { PROMPT_STRUCTURE, PROMPT_TEMPLATES } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "HappyWan Prompts: Timed Beats, Sound and Templates",
  description:
    "How to write HappyWan prompts like a shot list — format, characters, camera, timed beats, sound and rules — plus ready templates for ads, drama, action and styles.",
  alternates: { canonical: absoluteUrl("/prompts") },
};

const groups = ["Ads", "Drama", "Action", "Style", "Frames"] as const;

export default function PromptsPage() {
  return (
    <ContentShell
      eyebrow="Guide · Prompts"
      title="HappyWan Prompts and Templates"
      description="A good HappyWan prompt reads like a shot list: what kind of film it is, who is in it, timed beats, where the camera goes, what we hear, and what to leave out."
    >
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          ["Templates", `${PROMPT_TEMPLATES.length}`],
          ["Prompt limit", "5,000 chars"],
          ["Negative prompt", "Write it in"],
          ["Sound", "On unless you say no"],
        ].map(([k, v]) => (
          <div key={k} className="panel p-4">
            <div className="text-xs uppercase tracking-wide text-[var(--text-muted)]">{k}</div>
            <div className="mt-1 font-semibold">{v}</div>
          </div>
        ))}
      </div>

      <h2>How to write a HappyWan prompt</h2>
      <p>
        Neither Alibaba nor major API hosts publish a single official template, but launch guides
        converge on the same order. Write top to bottom:
      </p>
      <div className="panel overflow-x-auto px-2">
        <table className="data-table">
          <thead>
            <tr>
              <th>Part</th>
              <th>What to write</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            {PROMPT_STRUCTURE.map((row) => (
              <tr key={row.part}>
                <td className="font-medium text-[var(--text)]">{row.part}</td>
                <td>{row.what}</td>
                <td>{row.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Rules that change how you write</h2>
      <ul>
        <li>
          <strong className="text-[var(--text)]">No negative prompt / seed.</strong> Put exclusions
          in the prompt text (&quot;no cuts&quot;, &quot;no on-screen text&quot;).
        </li>
        <li>
          <strong className="text-[var(--text)]">Sound is on by default.</strong> Name what you want
          to hear, or say &quot;no music&quot; / &quot;no dialogue&quot;.
        </li>
        <li>
          <strong className="text-[var(--text)]">Fill the length.</strong> A one-line prompt over 30
          seconds drifts — add beats or shorten the clip.
        </li>
        <li>
          <strong className="text-[var(--text)]">Quote spoken lines.</strong> Keep scene direction in
          English; put dialogue in its language inside quotes; add &quot;no subtitles&quot;.
        </li>
        <li>
          <strong className="text-[var(--text)]">With frames,</strong> describe motion and sound —
          not the picture you already uploaded.
        </li>
      </ul>

      {groups.map((group) => {
        const items = PROMPT_TEMPLATES.filter((t) => t.group === group);
        if (!items.length) return null;
        return (
          <section key={group}>
            <h2>{group}</h2>
            <div className="grid gap-4">
              {items.map((t) => (
                <article key={t.id} className="panel p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="m-0">{t.title}</h3>
                    <span className="chip">
                      {t.mode === "t2v" ? "Text to video" : "Image to video"} · {t.duration}s
                      {t.aspect ? ` · ${t.aspect}` : ""}
                    </span>
                  </div>
                  <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl bg-black/35 p-3 text-sm leading-6 text-[var(--text-muted)]">
                    {t.prompt}
                  </pre>
                  <Link
                    href={t.mode === "i2v" ? "/image-to-video" : "/text-to-video"}
                    className="btn btn-ghost mt-3 text-sm"
                  >
                    Open {t.mode === "i2v" ? "Image to Video" : "Text to Video"}
                  </Link>
                </article>
              ))}
            </div>
          </section>
        );
      })}

      <h2>FAQ</h2>
      <details className="faq-item panel px-4">
        <summary>What is the best prompt structure for HappyWan?</summary>
        <p>
          Format and length first, then each character once, look and camera, timed beats, sound,
          and rules last.
        </p>
      </details>
      <details className="faq-item panel mt-2 px-4">
        <summary>Do Wan 4.0 prompts work with HappyWan?</summary>
        <p>
          Yes. Platforms called HappyWan &quot;Wan 4.0&quot; before launch, so a Wan 4.0 prompt is a
          HappyWan prompt.
        </p>
      </details>
    </ContentShell>
  );
}
