"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Infinity, RefreshCw, Shield } from "lucide-react";
import {
  CREDIT_PACKS,
  HAPPYWAN_CREDIT_RATES,
  PLAN_FEATURES,
  PRICING_PLANS,
  clipCreditCost,
  happywanSecondsFromCredits,
} from "@/lib/content";

type Tab = "plans" | "packs";

const YIELD_LENGTHS = [4, 10, 30] as const;

export function PricingView() {
  const [tab, setTab] = useState<Tab>("plans");

  return (
    <div className="pricing-page">
      <header className="pricing-hero">
        <p className="pricing-kicker">Credits · HappyWan only</p>
        <h1 className="display pricing-title">
          Simple credits.
          <br />
          <span className="text-[var(--accent-ink)]">Clear cost per second.</span>
        </h1>
        <p className="pricing-lead">
          Pay monthly for more credits per dollar, or buy a pack once and keep it. Failed renders
          return credits automatically.
        </p>

        <div className="rate-rail" aria-label="HappyWan credit rates">
          {HAPPYWAN_CREDIT_RATES.map((row) => (
            <div key={row.resolution} className="rate-tile">
              <div className="rate-res">{row.resolution}</div>
              <div className="rate-num">
                {row.creditsPerSecond}
                <span>cr/s</span>
              </div>
              <div className="rate-hint">2–45 s · sound on</div>
            </div>
          ))}
        </div>
      </header>

      <div className="billing-toggle" role="tablist" aria-label="Billing type">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "plans"}
          className="billing-tab"
          data-active={tab === "plans"}
          onClick={() => setTab("plans")}
        >
          <RefreshCw size={14} /> Monthly plans
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "packs"}
          className="billing-tab"
          data-active={tab === "packs"}
          onClick={() => setTab("packs")}
        >
          <Infinity size={14} /> One-time packs
        </button>
      </div>

      {tab === "plans" ? (
        <section className="plan-grid" aria-label="Monthly plans">
          {PRICING_PLANS.map((plan) => {
            const seconds720 = happywanSecondsFromCredits(plan.credits, "720p");
            return (
              <article
                key={plan.id}
                className="plan-card"
                data-popular={plan.popular}
              >
                {plan.popular ? <div className="plan-ribbon">Most popular</div> : null}
                <div className="plan-top">
                  <h2 className="plan-name">{plan.name}</h2>
                  <div className="plan-price">
                    <span className="plan-currency">$</span>
                    <span className="plan-amount">{plan.price.toFixed(2)}</span>
                    <span className="plan-period">/mo</span>
                  </div>
                  <p className="plan-note">Billed monthly · cancel any time</p>
                </div>

                <div className="plan-credits">
                  <strong>{plan.credits.toLocaleString()}</strong>
                  <span>credits / month</span>
                </div>
                <p className="plan-yield">≈ {seconds720}s of HappyWan at 720p</p>

                <div className="yield-row">
                  {YIELD_LENGTHS.map((len) => {
                    const cost = clipCreditCost(len, "720p");
                    const count = Math.floor(plan.credits / cost);
                    const each = count > 0 ? plan.price / count : 0;
                    return (
                      <div key={len} className="yield-chip">
                        <div className="yield-count">{count}×</div>
                        <div className="yield-meta">{len}s clips</div>
                        <div className="yield-each">${each.toFixed(2)} each</div>
                      </div>
                    );
                  })}
                </div>

                <ul className="plan-features">
                  {PLAN_FEATURES.map((f) => (
                    <li key={f}>
                      <Check size={14} className="plan-check" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                  <li>
                    <Check size={14} className="plan-check" aria-hidden />
                    <span>Unused plan credits do not roll over</span>
                  </li>
                </ul>

                <Link
                  href="/#studio"
                  className={plan.popular ? "btn btn-primary plan-cta" : "btn btn-ghost plan-cta"}
                >
                  Get {plan.name}
                </Link>
              </article>
            );
          })}
        </section>
      ) : (
        <section className="pack-grid" aria-label="One-time packs">
          <p className="pack-intro">
            Same three prices, fewer credits than the matching plan, and they never expire. Plan
            credits are spent first.
          </p>
          <div className="plan-grid">
            {CREDIT_PACKS.map((pack) => (
              <article key={pack.id} className="plan-card pack-card">
                <div className="plan-top">
                  <h2 className="plan-name">{pack.name}</h2>
                  <div className="plan-price">
                    <span className="plan-currency">$</span>
                    <span className="plan-amount">{pack.price.toFixed(2)}</span>
                  </div>
                  <p className="plan-note">One-time payment · never expires</p>
                </div>
                <div className="plan-credits">
                  <strong>{pack.credits.toLocaleString()}</strong>
                  <span>credits</span>
                </div>
                <p className="plan-yield">
                  ≈ {happywanSecondsFromCredits(pack.credits, "720p")}s at 720p
                </p>
                <ul className="plan-features">
                  <li>
                    <Check size={14} className="plan-check" aria-hidden />
                    <span>Works with every HappyWan mode</span>
                  </li>
                  <li>
                    <Check size={14} className="plan-check" aria-hidden />
                    <span>Failed renders refunded</span>
                  </li>
                  <li>
                    <Shield size={14} className="plan-check" aria-hidden />
                    <span>Credits stay until you use them</span>
                  </li>
                </ul>
                <Link href="/#studio" className="btn btn-ghost plan-cta">
                  Buy {pack.name}
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="pricing-section">
        <div className="section-head">
          <h2 className="display">Clip cost cheat sheet</h2>
          <p>Credits = seconds × rate for the resolution you pick.</p>
        </div>
        <div className="cost-matrix">
          <div className="cost-matrix-head">
            <span>Length</span>
            <span>480p</span>
            <span>720p</span>
            <span>1080p</span>
          </div>
          {([5, 15, 30, 45] as const).map((len) => (
            <div key={len} className="cost-matrix-row">
              <span className="cost-len">{len}s</span>
              <span>{clipCreditCost(len, "480p")}</span>
              <span>{clipCreditCost(len, "720p")}</span>
              <span>{clipCreditCost(len, "1080p")}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pricing-section">
        <div className="section-head">
          <h2 className="display">What each plan covers at 720p</h2>
          <p>Quick yield view using the 15 credits/second rate.</p>
        </div>
        <div className="cover-grid">
          {PRICING_PLANS.map((plan) => (
            <div key={plan.id} className="cover-card">
              <div className="cover-name">
                {plan.name}
                <span>${plan.price.toFixed(2)}/mo</span>
              </div>
              <div className="cover-stats">
                <div>
                  <strong>{plan.credits.toLocaleString()}</strong>
                  <span>credits</span>
                </div>
                <div>
                  <strong>{happywanSecondsFromCredits(plan.credits, "720p")}s</strong>
                  <span>video</span>
                </div>
                <div>
                  <strong>{Math.floor(plan.credits / clipCreditCost(4, "720p"))}</strong>
                  <span>4s tests</span>
                </div>
                <div>
                  <strong>{Math.floor(plan.credits / clipCreditCost(30, "720p"))}</strong>
                  <span>30s takes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pricing-section pricing-faq">
        <h2 className="display">Questions about credits</h2>
        <div className="faq-stack">
          {[
            {
              q: "Will my credits work with HappyWan?",
              a: "Yes. HappyWan costs 8 / 15 / 29 credits a second at 480p / 720p / 1080p for 2–45 seconds with sound. A 5-second 720p clip is 75 credits. Failed renders are refunded.",
            },
            {
              q: "Monthly plan or one-time pack?",
              a: "Same three prices, different shape. A plan renews each month and gives roughly 20–25% more credits per dollar. A pack is paid once and never expires. Regular creators save with a plan; occasional users are better with a pack.",
            },
            {
              q: "Can I try it for free?",
              a: "There is no free tier. New accounts get 10 starter credits and 15% off the first pack for 3 days after signup. The smallest purchase is a $9.90 pack.",
            },
            {
              q: "What happens to unused plan credits?",
              a: "They lapse when the plan renews. Pack credits do not lapse. Plan credits are used first.",
            },
            {
              q: "A render failed. Do I lose the credits?",
              a: "No. Failed jobs return credits automatically and show as refunded in My Jobs.",
            },
          ].map((item) => (
            <details key={item.q} className="pricing-faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
