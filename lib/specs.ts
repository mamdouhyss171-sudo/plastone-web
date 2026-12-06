export type Locale = "en" | "ar";
export type AudienceTrack = "b2b" | "b2c";
export type UsageMode = "walkway" | "driveway";
export type PatternId = "hex-honeycomb" | "puzzle-lock" | "dual-blend";

export type ComparisonMetricId =
  | "weight"
  | "water"
  | "lifespan"
  | "cracking"
  | "carbon";

export interface ComparisonMetricData {
  id: ComparisonMetricId;
  // Bar fill percentages (0-100) tuned visually to show engineering gap clearly
  plastoneBar: number;
  cementBar: number;
  // Whether lower numeric value is better (affects badge indicator)
  lowerIsBetter: boolean;
  // TODO: Replace with verified lab data
  plastoneRaw: string;
  cementRaw: string;
  deltaBadgeEn: string;
  deltaBadgeAr: string;
}

// TODO: Replace with verified lab data (all engineering specs below are target estimates pending certified lab testing)
export const SITE_CONFIG = {
  brandName: "PLASTONE",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://plastone-web.vercel.app",
  // TODO: Replace with official verified WhatsApp business number (international format, digits only)
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "201000000000",
  contactEmail: "plastone74@gmail.com",
  locationEn: "Cairo, Egypt · Serving Egypt & International Markets",
  locationAr: "القاهرة، مصر · نخدم السوق المصري والأسواق الدولية",
  socials: [
    {
      name: "Facebook",
      handle: "PLASTONE Page",
      href: "https://www.facebook.com/profile.php?id=61594544256505",
      key: "facebook",
    },
    {
      name: "TikTok",
      handle: "@plastone74",
      href: "https://www.tiktok.com/@plastone74",
      key: "tiktok",
    },
    {
      name: "LinkedIn",
      handle: "company/plastone20",
      href: "https://www.linkedin.com/company/plastone20/",
      key: "linkedin",
    },
  ],
} as const;

// Prototype lab data from PLASTONE engineering study (ADR Touch SOLO, 13.5 kN/s)
// Note: Verify kN-to-MPa conversion using exact loaded specimen area before final commercial certificate.
// TODO: Replace remaining uncertified metrics (flexural, slip, UV 2000h, carbon, EGP pricing) with accredited lab data
export const ENGINEERING_SPECS = {
  compressiveLoadKn: "510.2 kN", // Real ADR Touch SOLO test readout (Mode 1, 13.5 kN/sec)
  compressiveStressStudy: "510 kg/cm² (~50 MPa)", // Reported in research study vs. 250–550 kg/cm² benchmark
  compressiveStrengthMpa: "510.2 kN",
  formula: {
    plasticPct: 70,
    ceramicPct: 15,
    sandPct: 15,
  },
  egyptPlasticWasteMT: "5.4M tons/yr", // UNIDO 2022 cited in PLASTONE study
  egyptRecycledPct: "10–15%",
  waterAbsorptionPct: "< 0.2%", // TODO: Replace with verified lab data (formal water test pending)
  weightReductionPct: "40%",
  installSpeedBoostPct: "+35%",
  maxServiceTempC: "65°C",
  uvRating: "2,000h UV Test Target",
  slipRatingWet: "R11 / PTV ≥ 45",
  flexuralStrengthMpa: "9.4 MPa",
  abrasionResistance: "≤ 14 mm (Böhme)",
  dimensionsHexMm: "220 × 190 × 40 / 60 mm",
  dimensionsPuzzleMm: "200 × 200 × 40 / 60 mm",
  co2SavedPerTileKg: 1.8,
  // Calculator physical constants (per 1 m²) — TODO: Replace with verified lab data
  walkway: {
    thicknessMm: 40,
    tilesPerSqm: 28,
    plasticKgPerSqm: 19.5,
    bottleWeightGrams: 18, // Standard 500 ml PET/HDPE equivalent
    plastoneKgPerSqm: 44,
    cementKgPerSqm: 82,
    loadClassEn: "Pedestrian, Villa Patio & Garden (up to 3.5 t/m²)",
    loadClassAr: "مشاة، حدائق وفيلات (حتى 3.5 طن/م²)",
    indicativePriceMinEgp: 360, // TODO: Replace with verified commercial pricing
    indicativePriceMaxEgp: 440,
  },
  driveway: {
    thicknessMm: 60,
    tilesPerSqm: 28,
    plasticKgPerSqm: 29.0,
    bottleWeightGrams: 18,
    plastoneKgPerSqm: 66,
    cementKgPerSqm: 128,
    loadClassEn: "Heavy Driveway, Parking & Commercial (up to 12 t/m²)",
    loadClassAr: "مداخل سيارات، جراجات ومشاريع تجارية (حتى 12 طن/م²)",
    indicativePriceMinEgp: 490, // TODO: Replace with verified commercial pricing
    indicativePriceMaxEgp: 590,
  },
} as const;

// TODO: Replace with verified lab data
export const COMPARISON_METRICS: ComparisonMetricData[] = [
  {
    id: "weight",
    plastoneBar: 54,
    cementBar: 96,
    lowerIsBetter: true,
    plastoneRaw: "44 kg/m²",
    cementRaw: "82 kg/m²",
    deltaBadgeEn: "−46% lighter",
    deltaBadgeAr: "أخف بنسبة 46%",
  },
  {
    id: "water",
    plastoneBar: 4,
    cementBar: 86,
    lowerIsBetter: true,
    plastoneRaw: "0.2%",
    cementRaw: "7.5%",
    deltaBadgeEn: "Near-zero uptake",
    deltaBadgeAr: "امتصاص شبه صفري",
  },
  {
    id: "lifespan",
    plastoneBar: 92,
    cementBar: 46,
    lowerIsBetter: false,
    plastoneRaw: "40+ yrs",
    cementRaw: "15–20 yrs",
    deltaBadgeEn: "2× service life",
    deltaBadgeAr: "ضعف العمر الافتراضي",
  },
  {
    id: "cracking",
    plastoneBar: 94,
    cementBar: 38,
    lowerIsBetter: false,
    plastoneRaw: "9.4 MPa",
    cementRaw: "3.8 MPa",
    deltaBadgeEn: "2.5× impact flex",
    deltaBadgeAr: "2.5× مقاومة للكسر",
  },
  {
    id: "carbon",
    plastoneBar: 26,
    cementBar: 95,
    lowerIsBetter: true,
    plastoneRaw: "−68% CO₂e",
    cementRaw: "Baseline",
    deltaBadgeEn: "Circular waste",
    deltaBadgeAr: "تدوير دائري للبلاستيك",
  },
];

export interface TileSwatch {
  id: string;
  hexPrimary: string;
  hexSecondary: string;
  hexVein: string;
  tileImage: string;
  sceneImage: string;
  nameEn: string;
  nameAr: string;
  finishEn: string;
  finishAr: string;
  useCaseEn: string;
  useCaseAr: string;
  albedoNoteEn: string;
  albedoNoteAr: string;
}

export const TILE_SWATCHES: TileSwatch[] = [
  {
    id: "cobalt-swirl",
    hexPrimary: "#23497B",
    hexSecondary: "#4B7BB2",
    hexVein: "#C8DAF0",
    tileImage: "/images/hero-editorial.jpg",
    sceneImage: "/images/after-plastone-luxury.jpg",
    nameEn: "Cobalt Ocean Swirl",
    nameAr: "أزرق كوبالت رخامي",
    finishEn: "High-relief marbled polymer stone",
    finishAr: "نقش حجري رخامي بارز مانع للانزلاق",
    useCaseEn: "Pool decks, coastal resorts & statement walkways",
    useCaseAr: "محيط حمامات السباحة، المنتجعات الساحلية والممرات الفاخرة",
    albedoNoteEn: "Low thermal gain under direct sun",
    albedoNoteAr: "احتفاظ حراري أقل تحت الشمس المباشرة",
  },
  {
    id: "terracotta-marble",
    hexPrimary: "#9E3642",
    hexSecondary: "#D95D39",
    hexVein: "#E9B5AC",
    tileImage: "/images/tile-terracotta-hex.jpg",
    sceneImage: "/images/patio-terracotta-cobalt.jpg",
    nameEn: "Terracotta Crimson",
    nameAr: "تيراكوتا قرمزي",
    finishEn: "Warm striated recycled-stone grain",
    finishAr: "ملمس حجري دافئ بتعريقات طبيعية",
    useCaseEn: "Villa gardens, courtyard patios & pergola lounges",
    useCaseAr: "حدائق الفيلات، الساحات الداخلية وجلسات البرجولات",
    albedoNoteEn: "Rich earthy warmth, UV color-locked",
    albedoNoteAr: "لون دافئ ثابت مقاوم للأشعة فوق البنفسجية",
  },
  {
    id: "slate-storm",
    hexPrimary: "#4A596B",
    hexSecondary: "#7A8CA1",
    hexVein: "#D5DFE9",
    tileImage: "/images/tile-slate-hand.jpg",
    sceneImage: "/images/cafe-terrace-slate.jpg",
    nameEn: "Slate Storm Swirl",
    nameAr: "رمادي أردوازي مموّج",
    finishEn: "Architectural carved matte texture",
    finishAr: "ملمس معماري مطفي محفور",
    useCaseEn: "Outdoor cafés, contemporary driveways & plazas",
    useCaseAr: "الكافيهات الخارجية، المداخل العصرية والساحات",
    albedoNoteEn: "Hides dust, coffee & tire marks effortlessly",
    albedoNoteAr: "يُخفي الأتربة وبقع القهوة وآثار الإطارات بسهولة",
  },
  {
    id: "forest-terrazzo",
    hexPrimary: "#42634F",
    hexSecondary: "#C6A467",
    hexVein: "#E5DFD2",
    tileImage: "/images/b2b-puzzle-interlock.jpg",
    sceneImage: "/images/b2b-puzzle-interlock.jpg",
    nameEn: "Forest Terrazzo Lock",
    nameAr: "تيرازو غابات متشابك",
    finishEn: "Speckled stone-aggregate puzzle block",
    finishAr: "بلاط متشابك بحبيبات تيرازو طبيعية",
    useCaseEn: "Commercial compounds, heavy drives & parks",
    useCaseAr: "الكمبوندات التجارية، الممرات الثقيلة والحدائق العامة",
    albedoNoteEn: "Light-reflecting aggregate keeps surfaces cool",
    albedoNoteAr: "حبيبات فاتحة تعكس الحرارة لسطح أهدأ",
  },
  {
    id: "emerald-quartz",
    hexPrimary: "#1B4332",
    hexSecondary: "#5A8E6B",
    hexVein: "#F2F4ED",
    tileImage: "/images/tile-emerald-marble.jpg",
    sceneImage: "/images/patio-terracotta-cobalt.jpg",
    nameEn: "Emerald Quartz",
    nameAr: "زمرد كوارتز",
    finishEn: "Translucent flecked mineral-polymer blend",
    finishAr: "مزيج بوليمر معدني ببريق زمردي",
    useCaseEn: "Boutique entrances, landscape accents & borders",
    useCaseAr: "مداخل البوتيك، لمسات اللاندسكيب والإطارات الزخرفية",
    albedoNoteEn: "High solar reflectance on cream base",
    albedoNoteAr: "انعكاس شمسي مرتفع على قاعدة كريمية فاتحة",
  },
];

export interface CalculatorResult {
  area: number;
  thicknessMm: number;
  tilesNeeded: number;
  plasticKg: number;
  bottlesDiverted: number;
  weightSavedTons: number;
  co2SavedKg: number;
  truckTripsSaved: number;
  priceMinEgp: number;
  priceMaxEgp: number;
}

export function calculateProjectImpact(
  area: number,
  usage: UsageMode
): CalculatorResult {
  const safeArea = Math.min(10000, Math.max(50, Math.round(area || 50)));
  const spec = ENGINEERING_SPECS[usage];
  const tilesNeeded = Math.round(safeArea * spec.tilesPerSqm);
  const plasticKg = Math.round(safeArea * spec.plasticKgPerSqm);
  const bottlesDiverted = Math.round((plasticKg * 1000) / spec.bottleWeightGrams);
  const weightSavedKg = safeArea * (spec.cementKgPerSqm - spec.plastoneKgPerSqm);
  const weightSavedTons = Number((weightSavedKg / 1000).toFixed(1));
  const co2SavedKg = Math.round(tilesNeeded * ENGINEERING_SPECS.co2SavedPerTileKg);
  const truckTripsSaved = Math.max(1, Math.round(weightSavedTons / 10));
  const priceMinEgp = Math.round(safeArea * spec.indicativePriceMinEgp);
  const priceMaxEgp = Math.round(safeArea * spec.indicativePriceMaxEgp);

  return {
    area: safeArea,
    thicknessMm: spec.thicknessMm,
    tilesNeeded,
    plasticKg,
    bottlesDiverted,
    weightSavedTons,
    co2SavedKg,
    truckTripsSaved,
    priceMinEgp,
    priceMaxEgp,
  };
}
