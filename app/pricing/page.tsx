import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { PricingView } from "@/components/pricing-view";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "HappyWan Video Pricing: Credits by Resolution",
  description:
    "HappyWan costs 8 credits a second at 480p, 15 at 720p and 29 at 1080p. Monthly plans from $9.90 or one-time packs that never expire. Failed renders are refunded.",
  alternates: { canonical: absoluteUrl("/pricing") },
};

export default function PricingPage() {
  return (
    <AppShell>
      <main>
        <PricingView />
      </main>
    </AppShell>
  );
}
