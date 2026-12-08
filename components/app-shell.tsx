import { SideNav } from "@/components/side-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function AppShell({
  children,
  showFooter = true,
}: {
  children: React.ReactNode;
  showFooter?: boolean;
}) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="app-body">
        <SideNav />
        <div className="app-main">
          {children}
          {showFooter ? <SiteFooter /> : null}
        </div>
      </div>
    </div>
  );
}
