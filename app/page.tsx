import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, AudioLines, Clapperboard, Timer } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { HeroBackground } from "@/components/hero-video";
import { ShowcaseGallery } from "@/components/showcase-gallery";
import { VideoStudio } from "@/components/video-studio";
import { FEATURES, REFERENCE_LIMITS, SITE } from "@/lib/constants";
import {
  CAPABILITIES,
  COMPARE_ROWS,
  GUIDE_LINKS,
  HOME_FAQ,
  SPECS_ROWS,
  STATS,
} from "@/lib/content";
import { SITE_SEO, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: SITE_SEO.titleDefault },
  description: SITE_SEO.description,
  alternates: { canonical: absoluteUrl("/") },
};

export default function HomePage() {
  return (
    <AppShell>
      <main>
        <section className="hero-shell">
          <HeroBackground />
          <div className="hero-content mx-auto max-w-5xl px-4 pb-14 pt-24 sm:px-6 sm:pb-16 sm:pt-28">
            <div className="chip mb-5 w-fit bg-black/35">
              <Clapperboard size={14} /> Live · Released {SITE_SEO.releasedAt} · Alibaba ATH
            </div>
            <h1 className="display max-w-4xl text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
              HappyWan AI Video Generator:{" "}
              <span className="grad-text">Up to 45 Seconds with Sound</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              HappyWan is Alibaba Cloud&apos;s Dec 2026 video model. Make 2–45 seconds with native
              audio from text, a first and last frame, or up to {REFERENCE_LIMITS.total} image,
              video and audio references — then edit or extend the clip.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#studio" className="btn btn-primary">
                Start generating <ArrowRight size={16} />
              </a>
              <Link href="/45-second-video" className="btn btn-ghost">
                45-second guide
              </Link>
              <a href="#showcase" className="btn btn-ghost">
                Watch samples
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <span className="chip bg-black/35">
                <Timer size={14} /> 2–45 s
              </span>
              <span className="chip bg-black/35">
                <AudioLines size={14} /> Native audio
              </span>
              <span className="chip bg-black/35">480p–1080p</span>
              <span className="chip bg-black/35">
                {REFERENCE_LIMITS.images} images · {REFERENCE_LIMITS.videos} videos ·{" "}
                {REFERENCE_LIMITS.audio} audio
              </span>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <div className="stat-strip">
            {STATS.map((stat) => (
              <div key={stat.label} className="panel px-4 py-4 text-center">
                <div className="display text-2xl font-semibold text-[var(--accent-ink)]">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wide text-[var(--text-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6" id="studio">
          <VideoStudio
            initialMode="r2v"
            title="Create with HappyWan"
            subtitle="Text to video, image to video, multimodal references, editing and extension in one studio."
            requireUpload={false}
            maxFiles={REFERENCE_LIMITS.total}
          />
        </section>

        <ShowcaseGallery />

        <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <h2 className="display text-3xl font-semibold sm:text-4xl">What HappyWan can make</h2>
          <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
            Capabilities confirmed by Alibaba Cloud&apos;s launch and Model Studio docs.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {CAPABILITIES.map((item) => (
              <article key={item.title} className="panel p-5">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <h2 className="display text-3xl font-semibold">What is HappyWan?</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[var(--text-muted)]">
            HappyWan is an all-in-one video generation model from Alibaba. Alibaba Cloud announced
            it on December 7, 2026 as the next-generation video model from ATH, listing{" "}
            <strong className="text-[var(--text)]">happywan</strong> and the faster{" "}
            <strong className="text-[var(--text)]">happywan-prime</strong> on Model Studio. The name
            joins Alibaba&apos;s Wan and HappyHorse lines. Searchers also write it Happy Wan;
            launch platforms often call it Wan 4.0 — a name Alibaba itself does not use.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {GUIDE_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="chip hover:text-[var(--text)]">
                {link.label}
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <h2 className="display text-3xl font-semibold">HappyWan specs</h2>
          <p className="mt-3 text-[var(--text-muted)]">
            Checked {SITE_SEO.checkedAt}. Sources: Alibaba Cloud launch post and Model Studio.
          </p>
          <div className="panel mt-5 overflow-x-auto px-2">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>HappyWan</th>
                </tr>
              </thead>
              <tbody>
                {SPECS_ROWS.map((row) => (
                  <tr key={row.item}>
                    <td className="font-medium text-[var(--text)]">{row.item}</td>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <h2 className="display text-3xl font-semibold">
            HappyWan next to Wan 3.0 and HappyHorse 1.1
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
            Biggest changes over Wan 3.0: length (45 s vs 30 s) and references (70 vs 20).
          </p>
          <div className="panel mt-5 overflow-x-auto px-2">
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
        </section>

        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <h2 className="display text-3xl font-semibold sm:text-4xl">Built for long-form scenes</h2>
          <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
            {SITE.name} focuses on HappyWan video — not a separate image suite.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="panel p-5">
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <h2 className="display text-3xl font-semibold">Frequently asked questions</h2>
          <div className="mt-4 panel px-5">
            {HOME_FAQ.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/reference-to-video" className="btn btn-primary">
              Open Reference To Video <ArrowRight size={16} />
            </Link>
            <Link href="/prompts" className="btn btn-ghost">
              Browse prompts
            </Link>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
