import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { GUIDE_LINKS } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/8">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="display text-2xl font-semibold">{SITE.name}</div>
          <p className="mt-3 max-w-md text-sm leading-6 text-[var(--text-muted)]">
            {SITE.description}
          </p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Tools
          </div>
          <div className="flex flex-col gap-2 text-sm">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-[var(--accent-2)]">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Guides
          </div>
          <div className="flex flex-col gap-2 text-sm">
            {GUIDE_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-[var(--accent-2)]">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Models
          </div>
          <div className="flex flex-col gap-2 text-sm text-[var(--text-muted)]">
            <span>HappyWan</span>
            <span>HappyWan Prime</span>
            <span>Wan 4.0 (community name)</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/8 px-4 py-4 text-center text-xs text-[var(--text-muted)]">
        {SITE.name} is an independent creative tool and is not affiliated with Alibaba. HappyWan is
        a model by Alibaba Cloud Model Studio. Demo clips by AInVFX (CC BY 4.0). Specs checked
        2026-12-08.
      </div>
    </footer>
  );
}
