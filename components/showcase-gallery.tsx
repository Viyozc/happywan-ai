"use client";

import { Play } from "lucide-react";
import { SAMPLE_CLIPS, SAMPLE_CREDIT } from "@/lib/samples";

export function ShowcaseGallery() {
  return (
    <section id="showcase" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="chip mb-3">Get inspired</div>
          <h2 className="display text-3xl font-semibold sm:text-4xl">AI-created sample clips</h2>
          <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
            Short cinematic plates (about 5 seconds each) to preview motion, camera, and atmosphere
            before you generate with HappyWan.
          </p>
        </div>
        <p className="text-xs text-[var(--text-muted)] sm:max-w-xs sm:text-right">{SAMPLE_CREDIT}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_CLIPS.map((clip) => (
          <article key={clip.id} className="sample-card group panel overflow-hidden">
            <div className="relative aspect-video overflow-hidden bg-black">
              <video
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                src={clip.src}
                muted
                loop
                playsInline
                preload="metadata"
                onMouseEnter={(e) => {
                  void e.currentTarget.play().catch(() => undefined);
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.pause();
                  e.currentTarget.currentTime = 0;
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90" />
              <div className="absolute left-3 top-3 chip bg-black/40">
                <Play size={12} /> {clip.duration}
              </div>
            </div>
            <div className="space-y-2 p-4">
              <h3 className="font-semibold">{clip.title}</h3>
              <p className="line-clamp-2 text-sm leading-6 text-[var(--text-muted)]">{clip.prompt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
