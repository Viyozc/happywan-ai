import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { GUIDE_LINKS } from "@/lib/content";

export function ContentShell({
  children,
  eyebrow,
  title,
  description,
  checkedAt = "2026-12-08",
}: {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  checkedAt?: string;
}) {
  return (
    <AppShell>
      <main className="tool-page">
        <section className="tool-hero">
          <div className="chip mb-4 w-fit">{eyebrow}</div>
          <h1 className="display text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-[var(--text-muted)] sm:text-lg">
            {description}
          </p>
          <p className="mt-4 text-xs text-[var(--text-muted)]">
            Facts checked: {checkedAt}
          </p>
        </section>

        <article className="prose-content mx-auto max-w-3xl">{children}</article>

        <nav className="mx-auto mt-14 max-w-3xl border-t border-white/8 pt-8">
          <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            More guides
          </div>
          <div className="flex flex-wrap gap-2">
            {GUIDE_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="chip hover:text-[var(--text)]">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </main>
    </AppShell>
  );
}
