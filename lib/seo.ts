import type { Metadata } from "next";
import { DICTIONARIES } from "./i18n/dictionaries";
import { SITE_CONFIG, type Locale } from "./specs";

export function buildMetadata(locale: Locale = "en", canonicalPath = "/"): Metadata {
  const dict = DICTIONARIES[locale];
  const baseUrl = SITE_CONFIG.siteUrl;
  const canonicalUrl = `${baseUrl}${canonicalPath === "/" ? "" : canonicalPath}`;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: dict.meta.title,
      template: `%s | ${SITE_CONFIG.brandName}`,
    },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    authors: [{ name: "PLASTONE Sustainable Building Materials" }],
    creator: "PLASTONE",
    publisher: "PLASTONE",
    category: "Sustainable Construction Materials",
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${baseUrl}/en`,
        ar: `${baseUrl}/ar`,
        "x-default": baseUrl,
      },
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: "PLASTONE — Plastic. Reimagined as Stone.",
      title: dict.meta.title,
      description: dict.meta.description,
      locale: dict.meta.ogLocale,
      alternateLocale: locale === "en" ? ["ar_EG"] : ["en_US"],
      images: [
        {
          url: "/images/hero-cinematic-wide.jpg",
          width: 1408,
          height: 768,
          alt: "Minimalist Egyptian luxury villa courtyard paved with beveled PLASTONE slate-cobalt and terracotta hexagonal interlocking stone tiles",
        },
        {
          url: "/images/commercial-plaza-wide.jpg",
          width: 1408,
          height: 768,
          alt: "Modern commercial plaza paved with PLASTONE speckled terrazzo interlocking puzzle blocks",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/images/hero-cinematic-wide.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: "/images/plastone-logo-mark.png",
      apple: "/images/plastone-logo-mark.png",
    },
  };
}
