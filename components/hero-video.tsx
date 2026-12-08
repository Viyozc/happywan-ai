"use client";

import { useEffect, useState } from "react";
import { HERO_BACKGROUND_SRC, HERO_FEATURED, SAMPLE_CREDIT } from "@/lib/samples";

export function HeroBackground() {
  return (
    <div className="hero-video-bg" aria-hidden>
      <video
        className="hero-video-el"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster=""
      >
        <source src={HERO_BACKGROUND_SRC} type="video/mp4" />
      </video>
      <div className="hero-video-veil" />
    </div>
  );
}

export function HeroFeaturedReel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % HERO_FEATURED.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const clip = HERO_FEATURED[active];

  return (
    <div className="panel relative min-h-[320px] overflow-hidden">
      {HERO_FEATURED.map((item, index) => (
        <video
          key={item.id}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
          style={{ opacity: index === active ? 1 : 0 }}
          src={item.src}
          autoPlay
          muted
          loop
          playsInline
          preload={index === 0 ? "auto" : "metadata"}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
      <div className="relative flex h-full min-h-[320px] flex-col justify-end p-5">
        <div className="chip mb-3 w-fit bg-black/35">AI showcase · {clip.duration}</div>
        <h3 className="display text-2xl font-semibold">{clip.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/75">{clip.prompt}</p>
        <div className="mt-4 flex gap-2">
          {HERO_FEATURED.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show ${item.title}`}
              className="h-1.5 flex-1 rounded-full bg-white/25"
              style={{
                background:
                  index === active
                    ? "linear-gradient(90deg, #fe2c55, #25f4ee)"
                    : undefined,
              }}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <p className="mt-3 text-[11px] text-white/45">{SAMPLE_CREDIT}</p>
      </div>
    </div>
  );
}
