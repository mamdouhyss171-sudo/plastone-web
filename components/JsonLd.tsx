import { SITE_CONFIG } from "@/lib/specs";

export function JsonLd() {
  const baseUrl = SITE_CONFIG.siteUrl;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PLASTONE",
    alternateName: "بلاستون",
    slogan: "Plastic. Reimagined as Stone.",
    url: baseUrl,
    logo: `${baseUrl}/images/plastone-logo-mark.png`,
    description:
      "Sustainable building materials brand manufacturing high-strength interlocking paving tiles from recycled plastic waste in Egypt for local and international markets.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cairo",
      addressCountry: "EG",
    },
    areaServed: ["EG", "MENA", "International"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: SITE_CONFIG.phoneE164,
      email: SITE_CONFIG.contactEmail,
      availableLanguage: ["English", "Arabic"],
    },
    sameAs: SITE_CONFIG.socials.map((s) => s.href),
  };

  // TODO: Replace with verified lab data & official pricing offers before launch
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "PLASTONE Recycled-Plastic Interlocking Paving Tiles",
    alternateName: "بلاط إنترلوك بلاستون من البلاستيك المعاد تدويره",
    description:
      "High-strength, marbled interlocking paving tiles engineered from recycled post-consumer plastic waste. Near-zero water absorption, up to 40% lighter than traditional cement interlock, UV stabilized for walkways, villas, resorts, and heavy driveways.",
    brand: {
      "@type": "Brand",
      name: "PLASTONE",
    },
    category: "Building Materials > Paving > Interlocking Pavers",
    material: "Recycled Polymer-Mineral Composite (HDPE/PP/LDPE + Mineral Stabilizers)",
    image: [
      `${baseUrl}/images/hero-cinematic-wide.jpg`,
      `${baseUrl}/images/commercial-plaza-wide.jpg`,
      `${baseUrl}/images/hero-editorial.jpg`,
      `${baseUrl}/images/after-plastone-luxury.jpg`,
      `${baseUrl}/images/sample-box-real.jpg`,
    ],
    color: [
      "Cobalt Ocean Swirl",
      "Terracotta Crimson",
      "Slate Storm Swirl",
      "Forest Terrazzo Lock",
      "Emerald Quartz",
    ],
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Water Absorption (Target)",
        value: "< 0.2%",
      },
      {
        "@type": "PropertyValue",
        name: "Compressive Strength (Target)",
        value: "42-48 MPa",
      },
      {
        "@type": "PropertyValue",
        name: "Thickness Options",
        value: "40 mm (Walkway), 60 mm (Heavy Driveway)",
      },
      {
        "@type": "PropertyValue",
        name: "Recycled Plastic Diverted",
        value: "19.5-29 kg per square meter",
      },
    ],
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EGP",
      lowPrice: "360",
      highPrice: "590",
      offerCount: "2",
      availability: "https://schema.org/PreOrder",
      url: `${baseUrl}/#sample-form`,
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PLASTONE",
    url: baseUrl,
    inLanguage: ["en", "ar"],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How is PLASTONE interlocking tile installed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "PLASTONE units are dry-laid over a compacted sub-base and bedding sand without wet cement mortar, and joint-locked with fine dry sand so individual tiles can be lifted for utility access.",
        },
      },
      {
        "@type": "Question",
        name: "What is PLASTONE made of and what is its test strength?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Iteration 3 composite formula combines 70% recycled plastic, 15% crushed ceramic, and 15% natural sand, recording 510.2 kN peak compressive load on an ADR Touch SOLO testing machine.",
        },
      },
      {
        "@type": "Question",
        name: "Does PLASTONE resist water, pool chlorine, oil, and stains?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The hydrophobic polymer matrix paired with low-porosity crushed ceramic targets under 0.2% water absorption, preventing white salt efflorescence and making oil or coffee spills easy to rinse off.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
