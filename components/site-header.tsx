import Link from "next/link";
import { Clapperboard } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-50 border-b border-white/8 bg-[#0b0c0f]/85 backdrop-blur-xl">
      <div className="header-inner flex h-14 items-center justify-between gap-4 px-4 sm:px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#fe2c55,#ff0050)] text-white">
            <Clapperboard size={18} />
          </span>
          <span className="display text-xl font-semibold tracking-tight">{SITE.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.filter((l) => l.href !== "/jobs").map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm text-[var(--text-muted)] transition hover:bg-white/5 hover:text-[var(--text)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/jobs"
            className="hidden rounded-full px-3 py-2 text-sm text-[var(--text-muted)] transition hover:bg-white/5 hover:text-[var(--text)] sm:inline-flex"
          >
            My Jobs
          </Link>
          <Link href="/reference-to-video" className="btn btn-primary text-sm">
            Open Studio
          </Link>
        </div>
      </div>
    </header>
  );
}
