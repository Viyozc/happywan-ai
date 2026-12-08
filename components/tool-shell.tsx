import { AppShell } from "@/components/app-shell";
import { ToolSeoSections } from "@/components/tool-seo";
import type { ToolSeoContent } from "@/lib/tool-seo";

export function ToolShell({
  children,
  seo,
  eyebrow,
  title,
  description,
}: {
  children: React.ReactNode;
  seo: ToolSeoContent;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <AppShell>
      <main className="tool-page">
        <section className="tool-hero">
          <div className="chip mb-4 w-fit">{eyebrow ?? seo.eyebrow}</div>
          <h1 className="display text-4xl font-semibold sm:text-5xl">{title ?? seo.title}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-[var(--text-muted)] sm:text-lg">
            {description ?? seo.description}
          </p>
        </section>

        <div className="tool-workspace">{children}</div>

        <ToolSeoSections seo={seo} />
      </main>
    </AppShell>
  );
}
