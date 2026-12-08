import { SITE_SEO, absoluteUrl } from "@/lib/site";
import { GUIDE_LINKS } from "@/lib/content";
import { NAV_LINKS } from "@/lib/constants";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}#website`,
        url: absoluteUrl("/"),
        name: SITE_SEO.name,
        description: SITE_SEO.description,
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        name: "HappyWan AI Video Generator",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        description: SITE_SEO.description,
        url: absoluteUrl("/"),
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          description: "Billed per second of generated video by resolution",
        },
      },
      {
        "@type": "ItemList",
        name: "HappyWan tools and guides",
        itemListElement: [...NAV_LINKS, ...GUIDE_LINKS].map((link, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: link.label,
          url: absoluteUrl(link.href),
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
