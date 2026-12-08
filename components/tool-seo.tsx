import Link from "next/link";
import {
  Clapperboard,
  Layers,
  Megaphone,
  Mic2,
  PenTool,
  ShoppingBag,
  Sparkles,
  UserRound,
} from "lucide-react";
import type { ToolSeoContent, ToolUseCase } from "@/lib/tool-seo";
import { absoluteUrl } from "@/lib/site";

const USE_CASE_ICONS: Record<ToolUseCase["icon"], typeof Sparkles> = {
  cart: ShoppingBag,
  ad: Megaphone,
  user: UserRound,
  film: Clapperboard,
  pen: PenTool,
  layers: Layers,
  mic: Mic2,
  spark: Sparkles,
};

function StepArrow() {
  return (
    <svg className="tool-step-arrow" viewBox="0 0 90 30" width="90" aria-hidden>
      <path
        d="M4 20 C 30 8, 55 26, 84 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M78 10l8 3-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FeatureMedia({
  media,
}: {
  media: ToolSeoContent["features"][number]["media"];
}) {
  if (media.kind === "video") {
    return (
      <div className="tool-feature-media">
        <video src={media.src} muted playsInline loop autoPlay preload="metadata" aria-label={media.alt} />
      </div>
    );
  }
  return (
    <div className="tool-feature-media">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={media.src} alt={media.alt} loading="lazy" />
    </div>
  );
}

export function ToolSeoJsonLd({ seo }: { seo: ToolSeoContent }) {
  const pageUrl = absoluteUrl(seo.slug);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo.metaTitle,
        description: seo.metaDescription,
        isPartOf: { "@id": `${absoluteUrl("/")}#website` },
        inLanguage: "en",
        dateModified: "2026-12-08",
      },
      {
        "@type": "HowTo",
        name: `How to use HappyWan ${seo.title}`,
        description: seo.answer,
        totalTime: "PT5M",
        step: seo.steps.map((step, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: step.title,
          text: step.text,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: seo.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ToolSeoSections({ seo }: { seo: ToolSeoContent }) {
  return (
    <div className="tool-seo" aria-label={`${seo.title} guide`}>
      <ToolSeoJsonLd seo={seo} />

      <section className="tool-seo-block">
        <h2 className="tool-seo-h2">
          What is <span className="grad-text">{seo.title}</span>?
        </h2>
        <p className="tool-seo-sub">{seo.whatText}</p>
        <p className="sr-only">{seo.answer}</p>
      </section>

      <section className="tool-seo-block">
        <h2 className="tool-seo-h2">{seo.featuresTitle}</h2>
        <p className="tool-seo-sub">{seo.featuresSub}</p>
        <div className="tool-feature-list">
          {seo.features.map((feature, i) => (
            <article
              key={feature.title}
              className="tool-feature-row"
              data-reverse={i % 2 === 1}
            >
              <FeatureMedia media={feature.media} />
              <div className="tool-feature-copy">
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tool-seo-block">
        <h2 className="tool-seo-h2">{seo.chartTitle}</h2>
        <div className="tool-chart" role="table" aria-label={seo.chartTitle}>
          {seo.chartRows.map((row) => (
            <div key={row.label} className="tool-chart-row" role="row">
              <span role="cell">{row.label}</span>
              <strong role="cell">{row.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="tool-seo-block">
        <h2 className="tool-seo-h2">{seo.stepsTitle}</h2>
        <p className="tool-seo-sub">{seo.stepsSub}</p>
        <div className="tool-steps">
          {seo.steps.map((step, i) => (
            <div key={step.title} className="tool-steps-item">
              <div className="tool-step">
                <div className="tool-step-num">{i + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              {i < seo.steps.length - 1 ? <StepArrow /> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="tool-seo-block">
        <h2 className="tool-seo-h2">{seo.useCasesTitle}</h2>
        <p className="tool-seo-sub">{seo.useCasesSub}</p>
        <div className="tool-uc-grid">
          {seo.useCases.map((item) => {
            const Icon = USE_CASE_ICONS[item.icon];
            return (
              <article key={item.title} className="tool-uc-card">
                <div className="tool-uc-icon">
                  <Icon size={19} strokeWidth={1.6} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="tool-seo-block">
        <h2 className="tool-seo-h2">{seo.faqTitle}</h2>
        <p className="tool-seo-sub">{seo.faqSub}</p>
        <div className="tool-faq-list">
          {seo.faq.map((item) => (
            <details key={item.q} className="tool-faq-item">
              <summary>
                {item.q}
                <span className="tool-faq-x" aria-hidden>
                  +
                </span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="tool-cta-panel">
        <Sparkles className="tool-cta-spark" size={22} />
        <h2>{seo.ctaTitle}</h2>
        <p>{seo.ctaSub}</p>
        <Link href={seo.ctaHref} className="btn btn-primary tool-cta-btn">
          {seo.ctaLabel}
        </Link>
      </section>
    </div>
  );
}
