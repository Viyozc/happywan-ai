"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Clapperboard,
  Film,
  Images,
  ListVideo,
  Pencil,
  Sparkles,
  Timer,
  Type,
  Wallet,
} from "lucide-react";
import { SIDEBAR_GROUPS } from "@/lib/constants";

const ICONS: Record<string, ReactNode> = {
  "/reference-to-video": <Images size={15} />,
  "/image-to-video": <Film size={15} />,
  "/text-to-video": <Type size={15} />,
  "/video-editor": <Pencil size={15} />,
  "/45-second-video": <Timer size={15} />,
  "/prompts": <BookOpen size={15} />,
  "/wan-4": <Sparkles size={15} />,
  "/pricing": <Wallet size={15} />,
  "/jobs": <ListVideo size={15} />,
};

export function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="app-sidebar">
      <div className="mb-4 flex items-center gap-2 px-3 md:hidden">
        <Clapperboard size={16} className="text-[var(--accent-ink)]" />
        <span className="text-sm font-semibold">Tools</span>
      </div>
      {SIDEBAR_GROUPS.map((group) => (
        <div key={group.label} className="side-group">
          <div className="side-label">{group.label}</div>
          {group.items.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className="side-link"
                data-active={active}
              >
                {ICONS[item.href] ?? <Film size={15} />}
                {item.label}
              </Link>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
