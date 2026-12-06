import type { ComparisonMetricId, Locale, PatternId } from "../specs";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogLocale: string;
  };
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    process: string;
    solutions: string;
    compare: string;
    calculator: string;
    values: string;
    requestSample: string;
    toggleTheme: string;
    switchLang: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    headlineEnd: string;
    subheadline: string;
    ctaB2B: string;
    ctaB2C: string;
    trustNote: string;
    badges: {
      water: { value: string; label: string };
      weight: { value: string; label: string };
      uv: { value: string; label: string };
    };
    previewCaption: string;
    thumbs: { id: string; label: string; src: string; alt: string }[];
  };
  scrolly: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepPrefix: string;
    steps: {
      number: string;
      tag: string;
      title: string;
      description: string;
      metricLabel: string;
      metricValue: string;
      image: string;
      imageAlt: string;
      bullets: string[];
    }[];
    lifecycleTitle: string;
    lifecycle: { num: string; title: string; desc: string }[];
    roadmapBadge: string;
    roadmapText: string;
  };
  tracks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabB2B: string;
    tabB2BSub: string;
    tabB2C: string;
    tabB2CSub: string;
    b2b: {
      badge: string;
      headline: string;
      body: string;
      specNotice: string;
      metrics: {
        label: string;
        value: string;
        sub: string;
        icon: "shield" | "truck" | "zap" | "leaf";
      }[];
      deliverablesTitle: string;
      deliverables: string[];
      downloadPdf: string;
      orderBoard: string;
      supplyCaption: string;
      marketBadge: string;
    };
    b2c: {
      badge: string;
      headline: string;
      body: string;
      colorLabel: string;
      patternLabel: string;
      patterns: Record<PatternId, string>;
      viewTile: string;
      viewScene: string;
      mosaicHint: string;
      comfortCards: {
        title: string;
        desc: string;
        stat: string;
        icon: "sun" | "droplets" | "sparkles" | "footprints";
      }[];
      galleryTitle: string;
      gallery: { src: string; title: string; place: string; alt: string }[];
      estimateCta: string;
    };
  };
  datasheet: {
    title: string;
    subtitle: string;
    docCode: string;
    disclaimer: string;
    printBtn: string;
    closeBtn: string;
    sections: {
      mechanical: string;
      physical: string;
      sustainability: string;
    };
    rows: {
      group: "mechanical" | "physical" | "sustainability";
      param: string;
      plastone: string;
      standard: string;
    }[];
    footerNote: string;
  };
  compare: {
    eyebrow: string;
    title: string;
    subtitle: string;
    plastoneLabel: string;
    cementLabel: string;
    takeawayLabel: string;
    labNote: string;
    betterLower: string;
    betterHigher: string;
    tableHeaders: {
      metric: string;
      plastone: string;
      cement: string;
      edge: string;
    };
    metrics: Record<
      ComparisonMetricId,
      {
        pill: string;
        unit: string;
        plastoneDisplay: string;
        cementDisplay: string;
        takeaway: string;
        detail: string;
      }
    >;
  };
  calculator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    areaLabel: string;
    areaUnit: string;
    usageLabel: string;
    walkwayLabel: string;
    walkwaySub: string;
    drivewayLabel: string;
    drivewaySub: string;
    thicknessBadge: string;
    loadLabel: string;
    results: {
      tiles: string;
      tilesSub: string;
      plastic: string;
      bottlesSuffix: string;
      weightSaved: string;
      weightSubPrefix: string;
      weightSubSuffix: string;
      co2: string;
      co2Sub: string;
      estimateRange: string;
      estimateCurrency: string;
      estimateNote: string;
    };
    ctaPrefix: string;
    ctaSuffix: string;
    secondaryCta: string;
  };
  story: {
    eyebrow: string;
    title: string;
    visionTitle: string;
    visionText: string;
    missionTitle: string;
    missionText: string;
    valuesTitle: string;
    values: { title: string; desc: string }[];
  };
  footer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    boxIncludesTitle: string;
    boxIncludes: string[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      trackLabel: string;
      trackB2B: string;
      trackB2C: string;
      projectBadgePrefix: string;
      clearProject: string;
      submitBtn: string;
      whatsappBtn: string;
      privacyNote: string;
      errName: string;
      errPhone: string;
      successTitle: string;
      successBody: string;
      refLabel: string;
      sendAnother: string;
      whatsappAfter: string;
    };
    navTitle: string;
    connectTitle: string;
    locationLabel: string;
    disclaimer: string;
    rights: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: "PLASTONE | Recycled-Plastic Interlocking Paving Tiles — Egypt & Global",
      description:
        "Plastic. Reimagined as Stone. High-strength, zero-absorption interlocking paving tiles engineered from recycled plastic waste for developers, contractors, villas, and outdoor spaces.",
      keywords: [
        "Plastone",
        "recycled plastic interlock",
        "eco paving tiles Egypt",
        "sustainable building materials",
        "plastic paving blocks",
        "landscape interlock tiles",
        "إنترلوك بلاستيك معاد تدويره",
        "بلاستون",
        "مواد بناء مستدامة مصر",
      ],
      ogLocale: "en_US",
    },
    brand: {
      name: "PLASTONE",
      tagline: "Plastic. Reimagined as Stone.",
    },
    nav: {
      process: "Process",
      solutions: "B2B / B2C",
      compare: "Compare",
      calculator: "Calculator",
      values: "About",
      requestSample: "Request Sample",
      toggleTheme: "Toggle color theme",
      switchLang: "Switch to Arabic",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      eyebrow: "SUSTAINABLE ARCHITECTURAL PAVING · EGYPT & GLOBAL",
      headlineStart: "Paving Reimagined. ",
      headlineAccent: "Stronger Than Concrete.",
      headlineEnd: " Built From Waste.",
      subheadline:
        "PLASTONE transforms post-consumer plastic waste into high-strength, marbled interlocking stone tiles — engineered for heavy commercial developments and sculpted for barefoot villa gardens.",
      ctaB2B: "For Projects & Developers (B2B)",
      ctaB2C: "For Homes & Gardens (B2C)",
      trustNote:
        "Unique marbled finishes · Target lab benchmarks marked transparently · Physical sample boxes ship across Egypt.",
      badges: {
        water: { value: "0%", label: "Water Absorption" },
        weight: { value: "−40%", label: "Lighter Than Cement" },
        uv: { value: "UV+", label: "Heat & Sun Stabilized" },
      },
      previewCaption: "Real Plastone swirled hex prototypes — Cobalt Ocean & Terracotta Crimson",
      thumbs: [
        {
          id: "hero",
          label: "Hex Pair",
          src: "/images/hero-editorial.jpg",
          alt: "PLASTONE cobalt ocean swirl and terracotta crimson hexagonal recycled-plastic interlocking tiles resting on limestone sand in golden-hour daylight",
        },
        {
          id: "patio",
          label: "Villa Path",
          src: "/images/after-plastone-luxury.jpg",
          alt: "Luxury Mediterranean villa garden walkway paved with hydrophobic PLASTONE hexagonal marbled interlock tiles",
        },
        {
          id: "pool",
          label: "Resort Deck",
          src: "/images/poolside-ocean-swirl.jpg",
          alt: "Curved resort landscape path paved with PLASTONE ocean-blue swirled interlocking tiles",
        },
        {
          id: "puzzle",
          label: "Puzzle Lock",
          src: "/images/b2b-puzzle-interlock.jpg",
          alt: "Close-up of PLASTONE speckled terrazzo sage, sand, and forest interlocking puzzle paving blocks",
        },
      ],
    },
    scrolly: {
      eyebrow: "FROM WASTE TO LOAD-BEARING",
      title: "How discarded plastic becomes structural stone.",
      subtitle:
        "Three precision engineering phases turn municipal polymer streams into dense, interlocking paving units that shrug off heat, water, and cracking.",
      stepPrefix: "PHASE",
      steps: [
        {
          number: "01",
          tag: "70 / 15 / 15 COMPOSITE MIX",
          title: "Recycled Plastic, Ceramic & Sand Formulation",
          description:
            "After three prototype iterations, pure plastic proved too soft for public spaces. Our winning matrix blends 70% recycled plastic with 15% crushed ceramic (for hardness, low weight & low absorption) and 15% sand — hot-compressed into a dense, void-free stone.",
          metricLabel: "Composite Mix Ratio",
          metricValue: "70% / 15% / 15%",
          image: "/images/process-factory-real.jpg",
          imageAlt: "Clean industrial recycling workshop with washed shredded blue HDPE polymer flakes beside a finished hexagonal PLASTONE paver and hydraulic compression press",
          bullets: [
            "70% recycled plastic — tackling Egypt's 5.4M tons/yr waste (UNIDO)",
            "15% crushed ceramic boosts scratch resistance & cuts unit weight",
            "15% natural sand locks cohesion with zero Portland cement clinker",
          ],
        },
        {
          number: "02",
          tag: "STRUCTURAL GEOMETRY",
          title: "Interlocking Load-Distribution Geometry",
          description:
            "Precision-molded hexagonal and puzzle edges lock neighboring tiles mechanically, transferring vertical wheel loads laterally across the entire bed so single units never sink, rock, or snap.",
          metricLabel: "Flexural Resilience",
          metricValue: "9.4 MPa*",
          image: "/images/b2b-puzzle-interlock.jpg",
          imageAlt: "Macro photograph of PLASTONE interlocking puzzle-shaped terrazzo pavers fitting tightly together",
          bullets: [
            "Dry-laid on standard compacted sand — zero wet mortar required",
            "35% faster installation than conventional heavy concrete blocks*",
            "Individual tiles lift cleanly for underground utility access",
          ],
        },
        {
          number: "03",
          tag: "CLIMATE & LOAD PROOF",
          title: "Extreme Weather & Heavy Load Proof",
          description:
            "Formulated specifically for high-UV Middle Eastern summers, coastal salinity, and poolside water exposure. The hydrophobic polymer body absorbs virtually no water and resists micro-cracking under thermal cycling.",
          metricLabel: "Service Temp Rating",
          metricValue: "Up to 65°C*",
          image: "/images/poolside-ocean-swirl.jpg",
          imageAlt: "Sunlit resort garden walkway paved with hydrophobic blue swirled PLASTONE interlock",
          bullets: [
            "R11 anti-slip relief texture stays grippy around wet pools",
            "Impervious to oil drips, coffee spills, moss, and chlorine",
            "Color-locked against fading under intense Egyptian sunlight",
          ],
        },
      ],
      lifecycleTitle: "PLASTONE 4-Stage Circular Lifecycle",
      lifecycle: [
        { num: "01", title: "Plastic Waste", desc: "Collecting post-consumer & industrial polymers" },
        { num: "02", title: "Processing", desc: "Sorting, shredding & mineral formulation" },
        { num: "03", title: "PLASTONE Interlock", desc: "Precision molding & structural compaction" },
        { num: "04", title: "Outdoor Applications", desc: "Walkways, villas, resorts & civic spaces" },
      ],
      roadmapBadge: "NEXT PHASE R&D",
      roadmapText: "Exploring integrated piezoelectric modules to convert pedestrian footsteps into clean electrical energy.",
    },
    tracks: {
      eyebrow: "DUAL-TRACK SOLUTIONS",
      title: "Tailored proof for every decision-maker.",
      subtitle:
        "Switch between engineering specifications for large-scale developments and finish curation for homes, villas, and cafés.",
      tabB2B: "For Projects & Developers",
      tabB2BSub: "B2B · Engineers & Contractors",
      tabB2C: "For Homes & Gardens",
      tabB2CSub: "B2C · Villas & Outdoor Cafés",
      b2b: {
        badge: "ENGINEERING & ESG SPECIFICATION",
        headline: "Lower freight costs. Faster site handovers. Measurable ESG credit.",
        body: "Designed for real estate developers, landscape architects, and municipal contractors who require dependable bulk supply, pattern consistency, and verifiable circular-economy impact.",
        specNotice:
          "Prototype compression readout (510.2 kN, 13.5 kN/s, ADR Touch SOLO) & 70/15/15 mix come from preliminary prototype testing. * Remaining metrics pending formal 2,000h UV, water & accredited batch certification.",
        metrics: [
          {
            label: "Peak Compression Test",
            value: "510.2 kN",
            sub: "Study reports 510 kg/cm² (std. 250–550)",
            icon: "shield",
          },
          {
            label: "Transport Weight Savings*",
            value: "−40%",
            sub: "Nearly double m² moved per flatbed truck",
            icon: "truck",
          },
          {
            label: "Installation Speed*",
            value: "+35%",
            sub: "Lighter handling reduces crew fatigue & breakage",
            icon: "zap",
          },
          {
            label: "ESG Carbon Diverted*",
            value: "1.8 kg CO₂e",
            sub: "Saved per interlocking tile vs. cement baseline",
            icon: "leaf",
          },
        ],
        deliverablesTitle: "What comes in a B2B specification pack",
        deliverables: [
          "Physical sample board with 40 mm & 60 mm interlocking cuts",
          "Pattern layout catalogue for walkways, plazas & vehicular zones",
          "Preliminary technical datasheet & maintenance guide",
          "Project-level plastic diversion certificate draft for ESG reports",
        ],
        downloadPdf: "Download Technical Datasheet (PDF)",
        orderBoard: "Request B2B Sample Board",
        supplyCaption: "Egypt & International Export · Custom Color Runs Available",
        marketBadge: "PILOT ORDERS OPEN",
      },
      b2c: {
        badge: "CURATED FINISHES & EVERYDAY COMFORT",
        headline: "One-of-a-kind stone marbling that turns any patio into a signature space.",
        body: "No two recycled-polymer veins are identical. Explore real PLASTONE colorways and interlocking patterns crafted for barefoot afternoons, outdoor cafés, and zero-headache maintenance.",
        colorLabel: "Select Colorway",
        patternLabel: "Select Pattern Geometry",
        patterns: {
          "hex-honeycomb": "Hex Honeycomb",
          "puzzle-lock": "Puzzle Interlock",
          "dual-blend": "Dual-Tone Blend",
        },
        viewTile: "Close-Up Tile",
        viewScene: "Real Installation",
        mosaicHint: "Live architectural pattern preview",
        comfortCards: [
          {
            title: "Barefoot-Friendly Surface",
            desc: "Polymer-mineral matrix conducts heat slower than dense dark basalt or concrete.",
            stat: "Lower feel",
            icon: "sun",
          },
          {
            title: "Wet-Area Non-Slip Grip",
            desc: "Organic high-relief texture keeps kids and guests steady around pools and gardens.",
            stat: "R11 Grip*",
            icon: "footprints",
          },
          {
            title: "Stain, Oil & Coffee Proof",
            desc: "Zero open pores — rinse away barbecue grease, coffee, or soil with a garden hose.",
            stat: "0.2% Uptake*",
            icon: "droplets",
          },
          {
            title: "No Moss, No Crumbling",
            desc: "Won't flake, chalk, or grow damp efflorescence like porous cement pavers.",
            stat: "40+ yr est.*",
            icon: "sparkles",
          },
        ],
        galleryTitle: "In Real Outdoor Spaces",
        gallery: [
          {
            src: "/images/patio-terracotta-cobalt.jpg",
            title: "Villa Garden Walkway",
            place: "Terracotta & Cobalt Hex Blend",
            alt: "Villa garden walkway paved with terracotta and cobalt hexagonal PLASTONE tiles",
          },
          {
            src: "/images/poolside-ocean-swirl.jpg",
            title: "Resort & Poolside Path",
            place: "Cobalt Ocean Swirl",
            alt: "Resort landscaped walkway featuring Cobalt Ocean Swirl PLASTONE tiles",
          },
          {
            src: "/images/cafe-terrace-slate.jpg",
            title: "Coastal Café Terrace",
            place: "Slate Storm Swirl",
            alt: "Outdoor seaside cafe terrace paved with Slate Storm Swirl PLASTONE tiles",
          },
        ],
        estimateCta: "Estimate Your Garden Area",
      },
    },
    datasheet: {
      title: "PLASTONE Technical Datasheet",
      subtitle: "Recycled Polymer-Mineral Interlocking Paving Units (PS-HEX & PS-PZL Series)",
      docCode: "DOC-TDS-2026-V1 · PRELIMINARY",
      disclaimer:
        "PRELIMINARY BENCHMARK NOTICE: All mechanical, thermal, and carbon figures below are target engineering values marked for replacement with accredited third-party laboratory test certificates prior to final project tendering.",
      printBtn: "Print / Save as PDF",
      closeBtn: "Close",
      sections: {
        mechanical: "Mechanical Performance",
        physical: "Dimensions & Physical Properties",
        sustainability: "Circular & Environmental Profile",
      },
      rows: [
        { group: "mechanical", param: "Peak Fracture Load (ADR Touch SOLO)", plastone: "510.2 kN (13.5 kN/s)", standard: "Prototype test · Mode 1 readout" },
        { group: "mechanical", param: "Reported Fracture Stress (Study)", plastone: "510 kg/cm² (~50 MPa)*", standard: "Std. interlock 250–550 kg/cm² (verify area)" },
        { group: "mechanical", param: "Composite Formulation (Iter. 3)", plastone: "70% Plastic · 15% Ceramic · 15% Sand", standard: "Optimized 3-stage prototype blend" },
        { group: "mechanical", param: "Flexural / Splitting Strength", plastone: "9.4 MPa*", standard: "EN 1338 Tensile Split (Target)" },
        { group: "mechanical", param: "Slip / Skid Resistance (Wet)", plastone: "R11 / PTV ≥ 45*", standard: "DIN 51130 / BS 7976 (Target)" },
        { group: "mechanical", param: "Abrasion Resistance", plastone: "≤ 14 mm*", standard: "EN 1338 Böhme Wheel (Target)" },
        { group: "physical", param: "Hexagonal Module (PS-HEX)", plastone: "220 × 190 × 40 / 60 mm", standard: "28 units / m² nominal" },
        { group: "physical", param: "Puzzle Module (PS-PZL)", plastone: "200 × 200 × 40 / 60 mm", standard: "25–28 units / m² nominal" },
        { group: "physical", param: "Unit Area Weight (40 / 60 mm)", plastone: "44 / 66 kg/m²*", standard: "~40–46% lighter than cement" },
        { group: "physical", param: "24h Water Absorption", plastone: "< 0.2% by mass*", standard: "ASTM C140 Hydrophobic (Target)" },
        { group: "physical", param: "UV & Thermal Stability", plastone: "Up to 65°C surface*", standard: "ISO 4892-2 Stabilized (Target)" },
        { group: "sustainability", param: "Recycled Plastic Content", plastone: "19.5 – 29.0 kg / m²*", standard: "Post-consumer HDPE / PP / LDPE" },
        { group: "sustainability", param: "Estimated CO₂e Reduction", plastone: "−68% vs. Cement*", standard: "~1.8 kg CO₂e saved / tile*" },
        { group: "sustainability", param: "End-of-Life Recyclability", plastone: "100% Re-grindable", standard: "Closed-loop remolding" },
      ],
      footerNote: "PLASTONE · Cairo, Egypt · plastone74@gmail.com · Plastic. Reimagined as Stone.",
    },
    compare: {
      eyebrow: "ENGINEERING COMPARISON",
      title: "Plastone vs. Traditional Cement Interlock",
      subtitle:
        "Select any performance metric below to compare target recycled-polymer composite behavior against conventional wet/dry-cast concrete pavers.",
      plastoneLabel: "PLASTONE Recycled Interlock",
      cementLabel: "Traditional Cement Interlock",
      takeawayLabel: "Engineering Takeaway",
      labNote: "* Target composite values marked with TODO pending certified third-party lab report.",
      betterLower: "Lower is better",
      betterHigher: "Higher is better",
      tableHeaders: {
        metric: "Metric",
        plastone: "PLASTONE*",
        cement: "Cement",
        edge: "Advantage",
      },
      metrics: {
        weight: {
          pill: "Weight",
          unit: "kg / m² (40 mm)",
          plastoneDisplay: "44 kg/m²",
          cementDisplay: "82 kg/m²",
          takeaway:
            "Cut freight truckload counts nearly in half, slash crane and labor strain, and dramatically reduce corner breakage during site unloading.",
          detail: "Based on nominal 40 mm walkway thickness; 60 mm driveway grade averages 66 vs. 128 kg/m².",
        },
        water: {
          pill: "Water Absorption",
          unit: "% by mass (24h)",
          plastoneDisplay: "0.2%",
          cementDisplay: "7.5%",
          takeaway:
            "Hydrophobic polymer bonding stops capillary water uptake — preventing white salt efflorescence, mold growth, oil stains, and damp sub-base heave.",
          detail: "Ideal for poolside decks, coastal humidity, garden irrigation zones, and café washing routines.",
        },
        lifespan: {
          pill: "Lifespan",
          unit: "Projected years",
          plastoneDisplay: "40+ yrs",
          cementDisplay: "15–20 yrs",
          takeaway:
            "Because through-body marbled polymers resist erosion, chemical salts, and spalling, total lifecycle replacement cost drops sharply over multi-decade estates.",
          detail: "Individual tiles remain 100% removable and re-grindable at end of service life.",
        },
        cracking: {
          pill: "Crack Resistance",
          unit: "Flexural MPa",
          plastoneDisplay: "9.4 MPa",
          cementDisplay: "3.8 MPa",
          takeaway:
            "Micro-ductility in the polymer matrix absorbs shock impacts and minor soil settlement instead of snapping into brittle, jagged concrete halves.",
          detail: "Greatly lowers site wastage during handling and heavy delivery-vehicle maneuvering.",
        },
        carbon: {
          pill: "Carbon Footprint",
          unit: "Relative CO₂e",
          plastoneDisplay: "32 idx (−68%)",
          cementDisplay: "100 idx",
          takeaway:
            "Eliminating high-temperature Portland cement clinker while diverting ~1,080+ plastic bottles per square meter creates an immediate, auditable ESG win.",
          detail: "Diversion factor scales up to ~1,610 equivalent 500 ml bottles per m² on 60 mm heavy-duty grade.",
        },
      },
    },
    calculator: {
      eyebrow: "PROJECT & IMPACT CALCULATOR",
      title: "Calculate tiles, plastic diverted & freight saved.",
      subtitle:
        "Slide or enter your exact paving area to size your order and quantify its real circular-economy impact in seconds.",
      areaLabel: "Project Paving Area",
      areaUnit: "m²",
      usageLabel: "Application & Load Grade",
      walkwayLabel: "Garden & Walkway",
      walkwaySub: "40 mm · Villas, Patios & Pools",
      drivewayLabel: "Heavy Driveway",
      drivewaySub: "60 mm · Cars, Parking & B2B",
      thicknessBadge: "mm thickness",
      loadLabel: "Target load rating:",
      results: {
        tiles: "Estimated Tiles Needed",
        tilesSub: "28 units / m² (add ~5% for edge cuts)",
        plastic: "Plastic Waste Diverted",
        bottlesSuffix: "equivalent 500 ml bottles",
        weightSaved: "Transport Weight Saved",
        weightSubPrefix: "vs. cement · ~",
        weightSubSuffix: "fewer 10-ton truckloads*",
        co2: "Est. CO₂e Offset*",
        co2Sub: "vs. standard cement paver baseline",
        estimateRange: "Indicative Budget Range*",
        estimateCurrency: "EGP",
        estimateNote: "Preliminary supply estimate pending final pattern, color & site location.",
      },
      ctaPrefix: "Get Quote for",
      ctaSuffix: "m²",
      secondaryCta: "Reset to 250 m²",
    },
    story: {
      eyebrow: "OUR PURPOSE & VALUES",
      title: "Built on circular design, engineered for permanence.",
      visionTitle: "Our Vision",
      visionText:
        "To become a leading name in sustainable paving solutions by transforming plastic waste into high-value paving products with innovative designs and distinctive colors, while contributing to a cleaner, greener, and more sustainable future.",
      missionTitle: "Our Mission",
      missionText:
        "To transform recycled plastic into premium-quality interlocking paving solutions through innovative manufacturing, sustainable resource utilization, and distinctive designs featuring unique, vibrant colors.",
      valuesTitle: "Six Core Values",
      values: [
        { title: "Sustainability", desc: "Circular resource life cycles and less landfill dependence." },
        { title: "Innovation", desc: "Advancing manufacturing to convert polymers into stone aesthetics." },
        { title: "Quality", desc: "Focus on structural integrity and consistency across every unit." },
        { title: "Responsibility", desc: "Accountability for ecological stewardship and community impact." },
        { title: "Continuous Improvement", desc: "Continuously refining production efficiency and material performance." },
        { title: "Design", desc: "Product design that brings stone aesthetics to every paving unit." },
      ],
    },
    footer: {
      eyebrow: "FEEL THE MATERIAL IN PERSON",
      title: "Order a Physical Sample Box",
      subtitle:
        "Inspect the weight, high-relief grip, and one-of-a-kind marbled stone texture directly on your project site or patio before placing a full order.",
      boxIncludesTitle: "Every sample box includes:",
      boxIncludes: [
        "Actual PLASTONE interlocking tile cuts (Cobalt, Terracotta & Slate)",
        "40 mm & 60 mm thickness edge profile comparison",
        "Colorways & interlocking pattern layout card",
        "Direct WhatsApp consultation with our technical team",
      ],
      form: {
        nameLabel: "Full Name",
        namePlaceholder: "e.g., Karim Hassan",
        phoneLabel: "WhatsApp / Phone Number",
        phonePlaceholder: "+20 10 0000 0000",
        trackLabel: "Select Your Track",
        trackB2B: "B2B — Project / Developer / Architect",
        trackB2C: "B2C — Home / Villa / Café Owner",
        projectBadgePrefix: "Attached estimate:",
        clearProject: "Remove",
        submitBtn: "Request Physical Sample Box",
        whatsappBtn: "Chat Directly on WhatsApp",
        privacyNote: "No spam. Our team replies within 1 business day to confirm shipping address & color picks.",
        errName: "Please enter your name (at least 2 characters).",
        errPhone: "Please enter a valid WhatsApp or phone number.",
        successTitle: "Sample request registered!",
        successBody: "Thank you. Send the instant WhatsApp confirmation below for priority dispatch, or wait for our team's call.",
        refLabel: "Request ID",
        sendAnother: "Submit another request",
        whatsappAfter: "Confirm via WhatsApp Now",
      },
      navTitle: "Explore",
      connectTitle: "Connect",
      locationLabel: "Cairo, Egypt · Egypt & Global Markets",
      disclaimer:
        "* Placeholder engineering benchmarks are clearly flagged for update upon final accredited laboratory certification.",
      rights: "PLASTONE. All rights reserved.",
    },
  },
  ar: {
    meta: {
      title: "بلاستون PLASTONE | إنترلوك مستدام من البلاستيك المعاد تدويره — مصر والعالم",
      description:
        "بلاستون — البلاستيك بمفهوم الحجر. بلاط إنترلوك عالي التحمل، مقاوم للماء والحرارة، مصنوع من البلاستيك المعاد تدويره للمطورين العقاريين والمقاولين والفلل والحدائق.",
      keywords: [
        "بلاستون",
        "Plastone",
        "إنترلوك بلاستيك معاد تدويره",
        "بلاط إنترلوك مستدام",
        "مواد بناء صديقة للبيئة مصر",
        "أرضيات حدائق وفيلات",
        "بديل الإنترلوك الأسمنتي",
        "recycled plastic interlock Egypt",
      ],
      ogLocale: "ar_EG",
    },
    brand: {
      name: "PLASTONE",
      tagline: "البلاستيك.. بمفهوم الحجر الطبيعي",
    },
    nav: {
      process: "التصنيع",
      solutions: "الشركات والأفراد",
      compare: "المقارنة",
      calculator: "الحاسبة",
      values: "عن بلاستون",
      requestSample: "اطلب عينة",
      toggleTheme: "تبديل المظهر الفاتح والداكن",
      switchLang: "Switch to English",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },
    hero: {
      eyebrow: "أرضيات معمارية مستدامة · مصر والأسواق الدولية",
      headlineStart: "إنترلوك بمفهوم جديد.. ",
      headlineAccent: "أقوى من الأسمنت،",
      headlineEnd: " ومصنوع من البلاستيك المعاد تدويره",
      subheadline:
        "بلاستون تحوّل مخلفات البلاستيك إلى بلاط إنترلوك حجري بتعريقات رخامية فريدة — مصمم هندسيًا لتحمّل المشاريع الكبرى، وبمظهر جمالي وملمس مريح لحدائق الفلل والكافيهات.",
      ctaB2B: "للمشاريع والمطورين (B2B)",
      ctaB2C: "للمنازل والحدائق (B2C)",
      trustNote:
        "أحيانًا تفصيلة واحدة بتفرق كل حاجة · شوف الخامات بنفسك واطلب صندوق العينات داخل مصر.",
      badges: {
        water: { value: "0%", label: "امتصاص للمياه" },
        weight: { value: "−40%", label: "أخف من الأسمنت" },
        uv: { value: "UV+", label: "مقاوم للشمس والحرارة" },
      },
      previewCaption: "نماذج بلاستون الحقيقية السداسية — أزرق كوبالت رخامي وتيراكوتا قرمزي",
      thumbs: [
        {
          id: "hero",
          label: "السداسي",
          src: "/images/hero-editorial.jpg",
          alt: "بلاط بلاستون السداسي من البلاستيك المعاد تدويره بلوني الأزرق الكوبالت والتيراكوتا القرمزي في ضوء الشمس الطبيعي",
        },
        {
          id: "patio",
          label: "حديقة فيلا",
          src: "/images/after-plastone-luxury.jpg",
          alt: "ممر حديقة فيلا فاخرة مرصوف بإنترلوك بلاستون السداسي المقاوم للماء بألوان الأزرق والتيراكوتا",
        },
        {
          id: "pool",
          label: "منتجع",
          src: "/images/poolside-ocean-swirl.jpg",
          alt: "ممر منتجع سياحي مرصوف بإنترلوك بلاستون الأزرق المموّج",
        },
        {
          id: "puzzle",
          label: "متشابك",
          src: "/images/b2b-puzzle-interlock.jpg",
          alt: "لقطة مقربة لبلاط بلاستون المتشابك بنقش التيرازو الأخضر والرملي",
        },
      ],
    },
    scrolly: {
      eyebrow: "من المخلفات إلى قوة التحمّل",
      title: "دي كانت بلاستيك مهمل.. ودلوقتي أرضية تعيش عشرات السنين.",
      subtitle:
        "ثلاث مراحل هندسية دقيقة تحوّل مخلفات البلاستيك إلى وحدات إنترلوك كثيفة ومترابطة تقاوم الحرارة والمياه والتشقق.",
      stepPrefix: "المرحلة",
      steps: [
        {
          number: "01",
          tag: "خلطة 70 / 15 / 15 المطوّرة",
          title: "مزيج البلاستيك والسيراميك المطحون والرمل",
          description:
            "بعد 3 تجارب تطويرية، أثبت البلاستيك وحده عدم كفاية الصلابة للمساحات العامة. الخلطة النهائية الناجحة تمزج 70% بلاستيك معاد تدويره + 15% سيراميك مطحون (للصلابة وخفة الوزن وقلة الامتصاص) + 15% رمل طبيعي، مكبوسة حراريًا في كتلة مصمتة.",
          metricLabel: "نسب الخلطة الفعلية",
          metricValue: "70% / 15% / 15%",
          image: "/images/process-factory-real.jpg",
          imageAlt: "خط تصنيع وإعادة تدوير بلاستون مع رقائق البلاستيك المغسولة وبلاطة سداسية ومكبس الكبس الحراري",
          bullets: [
            "70% بلاستيك مُدوّر للمساهمة في حل أزمة 5.4 مليون طن/سنة بمصر (UNIDO)",
            "15% سيراميك مطحون لرفع مقاومة الخدش وتقليل الوزن وامتصاص المياه",
            "15% رمل طبيعي لتماسك هيكلي عالٍ بدون أسمنت بورتلاندي",
          ],
        },
        {
          number: "02",
          tag: "الهندسة الإنشائية",
          title: "تصميم متشابك لتوزيع الأحمال",
          description:
            "الحواف السداسية والمتشابكة (Puzzle) المصبوبة بدقة تربط كل بلاطة بمحيطها ميكانيكيًا، فتوزّع أحمال العجلات والمشاة أفقيًا على كامل المساحة دون هبوط أو كسر مفاجئ.",
          metricLabel: "مقاومة الانحناء",
          metricValue: "9.4 MPa*",
          image: "/images/b2b-puzzle-interlock.jpg",
          imageAlt: "بلاط بلاستون المتشابك بحبيبات التيرازو متعاشق بدقة عالية",
          bullets: [
            "تركيب جاف على طبقة رمل مدموك بدون مونة أسمنتية",
            "سرعة تركيب أعلى بنسبة 35% مقارنة بالإنترلوك الأسمنتي الثقيل*",
            "سهولة فك وإعادة تركيب أي بلاطة عند صيانة المرافق",
          ],
        },
        {
          number: "03",
          tag: "اختبار المناخ والأحمال",
          title: "تحمّل الطقس القاسي والأحمال الثقيلة",
          description:
            "مصمم خصيصًا لتحمّل شمس الصيف القاسية في مصر والشرق الأوسط، ورطوبة المدن الساحلية ومحيط حمامات السباحة. البنية الكارهة للماء تمنع التآكل والتشقق الناتج عن التمدد الحراري.",
          metricLabel: "درجة تحمّل السطح",
          metricValue: "حتى 65°C*",
          image: "/images/poolside-ocean-swirl.jpg",
          imageAlt: "ممر منتجع مشمس مرصوف ببلاط بلاستون الأزرق المقاوم للماء",
          bullets: [
            "سطح محفور بدرجة مانعة للانزلاق R11 آمن مع المياه",
            "لا يتأثر ببقع الزيوت أو القهوة أو الكلور أو الطحالب",
            "ألوان محمية بمثبتات للأشعة فوق البنفسجية ضد البهتان",
          ],
        },
      ],
      lifecycleTitle: "دورة التصنيع الدائرية في بلاستون (4 مراحل)",
      lifecycle: [
        { num: "01", title: "مخلفات البلاستيك", desc: "تجميع البلاستيك الاستهلاكي والصناعي" },
        { num: "02", title: "المعالجة والفرز", desc: "فرز وتقطيع وتجهيز الخلطة المعدنية" },
        { num: "03", title: "إنترلوك PLASTONE", desc: "صب دقيق وكبس هيكلي عالي الكثافة" },
        { num: "04", title: "التطبيقات الخارجية", desc: "ممرات، فلل، منتجعات ومساحات عامة" },
      ],
      roadmapBadge: "تطوير المرحلة القادمة",
      roadmapText: "نعمل على تطوير نظام كهرضغطي (Piezoelectric) لتحويل خطوات المشاة فوق البلاط إلى طاقة كهربائية نظيفة.",
    },
    tracks: {
      eyebrow: "حلول مخصصة لكل جمهور",
      title: "المعلومات اللي تهمك.. سواء بتنفّذ مشروع أو بتجدد بيتك.",
      subtitle:
        "بدّل بسهولة بين المواصفات الهندسية وأثر الاستدامة للمشاريع، ومعاينة الألوان والنقشات للفلل والحدائق والكافيهات.",
      tabB2B: "للمشاريع والمطورين",
      tabB2BSub: "B2B · مهندسون ومقاولون",
      tabB2C: "للمنازل والحدائق",
      tabB2CSub: "B2C · فلل وكافيهات خارجية",
      b2b: {
        badge: "المواصفات الهندسية وأثر ESG",
        headline: "تكلفة نقل أقل.. تسليم أسرع في الموقع.. وأثر بيئي موثّق.",
        body: "مين أول مكتب ومطوّر هياخد تريند العمارة الخضراء في مشاريعه؟ نوفر للمطورين والمكاتب الاستشارية ومقاولي اللاندسكيب توريدًا منظمًا، خيارات ألوان مخصصة، ومواصفات شفافة جاهزة للاعتماد.",
        specNotice:
          "قراءة جهاز الضغط (510.2 kN بمعدل 13.5 kN/s على ADR Touch SOLO) وخلطة 70/15/15 من الاختبارات الأولية للنموذج التجريبي. * باقي القيم مستهدفة لحين اختبارات UV (2000 ساعة) والمياه المعتمدة.",
        metrics: [
          {
            label: "اختبار الضغط الفعلي",
            value: "510.2 kN",
            sub: "بالدراسة: 510 كجم/سم² (القياسي 250–550)",
            icon: "shield",
          },
          {
            label: "توفير وزن النقل*",
            value: "−40%",
            sub: "تقريبًا ضعف المساحة المحمّلة على نفس النقلة",
            icon: "truck",
          },
          {
            label: "سرعة التركيب*",
            value: "+35%",
            sub: "وزن أخف يقلل إجهاد العمالة ونسبة الهالك والكسر",
            icon: "zap",
          },
          {
            label: "وفر انبعاثات الكربون*",
            value: "1.8 kg CO₂e",
            sub: "توفير تقديري لكل بلاطة مقابل الأسمنت",
            icon: "leaf",
          },
        ],
        deliverablesTitle: "محتويات ملف اعتماد المشاريع (B2B)",
        deliverables: [
          "لوحة عينات فعلية بسُمك 40 مم و60 مم لاختبار الملمس والوزن",
          "كتالوج أنماط الرصف للممرات والساحات ومداخل السيارات",
          "النشرة الفنية الأولية وإرشادات التركيب والصيانة",
          "مسودة تقرير كمية البلاستيك المُدوّر لدعم تقارير الـ ESG",
        ],
        downloadPdf: "تحميل النشرة الفنية (PDF)",
        orderBoard: "اطلب لوحة عينات للمشروع",
        supplyCaption: "توريد داخل مصر والتصدير للخارج · ألوان خاصة للمشاريع الكبرى",
        marketBadge: "باب الطلبات التجريبية مفتوح",
      },
      b2c: {
        badge: "ألوان فريدة وراحة استخدام يومية",
        headline: "أرضيات تدوم أطول.. ومظهر رخامي فريد يخطف العين من أول نظرة.",
        body: "مفيش بلاطتين بنفس التعريقة بالظبط. جرّب ألوان ونقشات بلاستون الحقيقية وشوف إزاي بتحوّل حديقة الفيلا أو الكافيه لمساحة شيك وسهلة التنظيف من غير همّ الصيانة.",
        colorLabel: "اختار اللون",
        patternLabel: "اختار شكل الرصف",
        patterns: {
          "hex-honeycomb": "سداسي (خلية نحل)",
          "puzzle-lock": "متشابك (بازل)",
          "dual-blend": "مزيج لونين",
        },
        viewTile: "صورة البلاطة",
        viewScene: "شكل التركيب",
        mosaicHint: "معاينة تفاعلية لنمط التشابك",
        comfortCards: [
          {
            title: "مريح للمشي حافيًا",
            desc: "خليط البوليمر والمعادن بينقل الحرارة أبطأ من البازلت والأسمنت الداكن تحت الشمس.",
            stat: "حرارة أقل",
            icon: "sun",
          },
          {
            title: "آمن ضد الانزلاق مع المياه",
            desc: "نقش بارز طبيعي يحافظ على الثبات حول حمامات السباحة وممرات الري.",
            stat: "ثبات R11*",
            icon: "footprints",
          },
          {
            title: "مقاوم للبقع والزيوت والقهوة",
            desc: "مفيش مسام مفتوحة — اغسل آثار الشواء أو القهوة أو الأتربة بخرطوم مياه في ثواني.",
            stat: "0.2% امتصاص*",
            icon: "droplets",
          },
          {
            title: "بدون تمليح أو تفتّت",
            desc: "لا يُكوّن بودرة بيضاء ولا طحالب ولا تتكسر أطرافه زي البلاط الأسمنتي المسامي.",
            stat: "40+ سنة*",
            icon: "sparkles",
          },
        ],
        galleryTitle: "من أرض الواقع",
        gallery: [
          {
            src: "/images/patio-terracotta-cobalt.jpg",
            title: "ممر حديقة فيلا",
            place: "مزيج تيراكوتا وأزرق كوبالت سداسي",
            alt: "ممر حديقة فيلا مرصوف ببلاط بلاستون تيراكوتا وكوبالت سداسي",
          },
          {
            src: "/images/poolside-ocean-swirl.jpg",
            title: "محيط حمام سباحة ومنتجع",
            place: "أزرق كوبالت رخامي",
            alt: "ممر منتجع وحمام سباحة مرصوف ببلاط بلاستون الأزرق الرخامي",
          },
          {
            src: "/images/cafe-terrace-slate.jpg",
            title: "تراس كافيه ساحلي",
            place: "رمادي أردوازي مموّج",
            alt: "تراس كافيه على البحر مرصوف ببلاط بلاستون الرمادي الأردوازي",
          },
        ],
        estimateCta: "احسب تكلفة مساحتك الآن",
      },
    },
    datasheet: {
      title: "النشرة الفنية لبلاط PLASTONE",
      subtitle: "وحدات إنترلوك مركّبة من البوليمر المعاد تدويره والمعادن (PS-HEX & PS-PZL)",
      docCode: "DOC-TDS-2026-V1 · إصدار أولي",
      disclaimer:
        "تنويه هام: جميع الأرقام الميكانيكية والحرارية والبيئية أدناه هي قيم هندسية مستهدفة أولية لحين استبدالها بشهادات اختبارات معملية معتمدة قبل التعاقدات النهائية.",
      printBtn: "طباعة / حفظ كـ PDF",
      closeBtn: "إغلاق",
      sections: {
        mechanical: "الأداء الميكانيكي",
        physical: "الأبعاد والخواص الفيزيائية",
        sustainability: "الاستدامة والأثر البيئي",
      },
      rows: [
        { group: "mechanical", param: "أقصى حمل ضغط (ADR Touch SOLO)", plastone: "510.2 kN (13.5 kN/s)", standard: "اختبار العينة · قراءة Mode 1" },
        { group: "mechanical", param: "إجهاد الكسر بالدراسة", plastone: "510 kg/cm² (~50 MPa)*", standard: "القياسي 250–550 (يُراجع بمساحة العينة)" },
        { group: "mechanical", param: "تركيب الخلطة (المرحلة 3)", plastone: "70% بلاستيك · 15% سيراميك · 15% رمل", standard: "أفضل مزيج بعد 3 تجارب" },
        { group: "mechanical", param: "مقاومة الانحناء والانفلاق", plastone: "9.4 MPa*", standard: "EN 1338 (مستهدف)" },
        { group: "mechanical", param: "مقاومة الانزلاق (رطب)", plastone: "R11 / PTV ≥ 45*", standard: "DIN 51130 (مستهدف)" },
        { group: "mechanical", param: "مقاومة البري والاحتكاك", plastone: "≤ 14 mm*", standard: "EN 1338 Böhme (مستهدف)" },
        { group: "physical", param: "الوحدة السداسية (PS-HEX)", plastone: "220 × 190 × 40 / 60 mm", standard: "28 وحدة / م² تقريبًا" },
        { group: "physical", param: "الوحدة المتشابكة (PS-PZL)", plastone: "200 × 200 × 40 / 60 mm", standard: "25–28 وحدة / م² تقريبًا" },
        { group: "physical", param: "الوزن لكل متر مربع (40 / 60 مم)", plastone: "44 / 66 kg/m²*", standard: "أخف بـ 40–46% من الأسمنت" },
        { group: "physical", param: "امتصاص المياه خلال 24 ساعة", plastone: "< 0.2% بالوزن*", standard: "ASTM C140 (مستهدف)" },
        { group: "physical", param: "الثبات الحراري ومقاومة UV", plastone: "حتى 65°C للسطح*", standard: "ISO 4892-2 (مستهدف)" },
        { group: "sustainability", param: "كمية البلاستيك المعاد تدويره", plastone: "19.5 – 29.0 kg / m²*", standard: "HDPE / PP / LDPE معاد تدويره" },
        { group: "sustainability", param: "خفض انبعاثات الكربون التقديري", plastone: "−68% مقابل الأسمنت*", standard: "~1.8 كجم CO₂e لكل بلاطة*" },
        { group: "sustainability", param: "قابلية إعادة التدوير بنهاية العمر", plastone: "100% قابل لإعادة الفرم", standard: "إعادة تصنيع بدورة مغلقة" },
      ],
      footerNote: "PLASTONE · القاهرة، مصر · plastone74@gmail.com · البلاستيك بمفهوم الحجر.",
    },
    compare: {
      eyebrow: "مقارنة هندسية مباشرة",
      title: "بلاستون مقابل الإنترلوك الأسمنتي التقليدي",
      subtitle:
        "اضغط على أي معيار عشان تشوف الفرق بالأرقام بين إنترلوك البوليمر المعاد تدويره والإنترلوك الأسمنتي التقليدي.",
      plastoneLabel: "إنترلوك PLASTONE المعاد تدويره",
      cementLabel: "الإنترلوك الأسمنتي التقليدي",
      takeawayLabel: "الخلاصة الهندسية",
      labNote: "* قيم مركّبة مستهدفة لحين اعتماد نتائج الاختبارات المعملية النهائية.",
      betterLower: "الأقل أفضل",
      betterHigher: "الأعلى أفضل",
      tableHeaders: {
        metric: "المعيار",
        plastone: "بلاستون*",
        cement: "الأسمنتي",
        edge: "الميزة",
      },
      metrics: {
        weight: {
          pill: "الوزن",
          unit: "كجم / م² (40 مم)",
          plastoneDisplay: "44 kg/m²",
          cementDisplay: "82 kg/m²",
          takeaway:
            "قلّل عدد نقلات الشحن للنص تقريبًا، وخفّف مجهود العمالة، ووفّر نسبة الكسر والهالك اللي بتضيع أثناء التحميل والتنزيل في الموقع.",
          detail: "محسوب لسُمك 40 مم للممرات؛ وفئة 60 مم للمداخل الثقيلة 66 مقابل 128 كجم/م².",
        },
        water: {
          pill: "امتصاص المياه",
          unit: "% بالوزن (24 ساعة)",
          plastoneDisplay: "0.2%",
          cementDisplay: "7.5%",
          takeaway:
            "البنية الكارهة للماء تمنع تشرب الرطوبة نهائيًا — يعني لا تمليح أبيض، ولا طحالب، ولا بقع زيوت أو قهوة تتغلغل جوه البلاط.",
          detail: "مثالي لحمامات السباحة، الساحل الشمالي، مناطق الري اليومي، وتراسات الكافيهات.",
        },
        lifespan: {
          pill: "العمر الافتراضي",
          unit: "سنوات متوقعة",
          plastoneDisplay: "40+ سنة",
          cementDisplay: "15–20 سنة",
          takeaway:
            "لأن البلاطة مقاومة للتآكل والأملاح والتفتّت وبألوان داخل جسم المادة، بتقل تكلفة الصيانة والاستبدال بشكل ضخم على مدار عمر المشروع.",
          detail: "يمكن فك أي بلاطة بسهولة وإعادة تدويرها بنسبة 100% في نهاية عمرها.",
        },
        cracking: {
          pill: "مقاومة الكسر",
          unit: "انحناء MPa",
          plastoneDisplay: "9.4 MPa",
          cementDisplay: "3.8 MPa",
          takeaway:
            "المرونة المجهرية في البوليمر بتمتص الصدمات والهبوط الطفيف في التربة بدل ما البلاطة تنكسر نصّين فجأة زي الخرسانة الهشّة.",
          detail: "يقلل الهالك أثناء التركيب ومع حركة سيارات الخدمة داخل الكمبوندات.",
        },
        carbon: {
          pill: "البصمة الكربونية",
          unit: "انبعاثات نسبية",
          plastoneDisplay: "32 (−68%)",
          cementDisplay: "100 (أساس)",
          takeaway:
            "الاستغناء عن كلنكر الأسمنت عالي الانبعاثات مع إنقاذ أكثر من 1,080 زجاجة بلاستيك في كل متر مربع يمنح مشروعك ميزة بيئية وتسويقية حقيقية.",
          detail: "ترتفع الكمية المُدوّرة إلى ~1,610 زجاجة (500 مل) لكل م² في سُمك 60 مم.",
        },
      },
    },
    calculator: {
      eyebrow: "حاسبة المشروع والأثر البيئي",
      title: "احسب عدد البلاط، البلاستيك المُنقَذ، ووفر وزن النقل.",
      subtitle:
        "حرّك المؤشر أو اكتب مساحة مشروعك بدقة عشان تشوف الكمية التقديرية والأثر البيئي الفوري في ثواني.",
      areaLabel: "مساحة الرصف المطلوبة",
      areaUnit: "م²",
      usageLabel: "نوع الاستخدام ودرجة التحمّل",
      walkwayLabel: "حدائق وممرات",
      walkwaySub: "40 مم · فلل، تراسات ومسابح",
      drivewayLabel: "مداخل سيارات ثقيلة",
      drivewaySub: "60 مم · جراجات ومشاريع B2B",
      thicknessBadge: "مم سُمك",
      loadLabel: "قدرة التحمّل المستهدفة:",
      results: {
        tiles: "العدد التقديري للبلاط",
        tilesSub: "28 بلاطة / م² (يُنصح بإضافة ~5% للتقطيع)",
        plastic: "البلاستيك المعاد تدويره",
        bottlesSuffix: "زجاجة بلاستيك (500 مل) تقريبًا",
        weightSaved: "وزن النقل الموفَّر",
        weightSubPrefix: "مقابل الأسمنت · ~",
        weightSubSuffix: "نقلة شاحنة (10 طن) أقل*",
        co2: "وفر كربوني تقديري*",
        co2Sub: "مقارنة بالإنترلوك الأسمنتي التقليدي",
        estimateRange: "الميزانية التقديرية للتوريد*",
        estimateCurrency: "ج.م",
        estimateNote: "تقدير أولي قابل للتحديث حسب اللون والنقشة وموقع التسليم.",
      },
      ctaPrefix: "احصل على عرض سعر لـ",
      ctaSuffix: "م²",
      secondaryCta: "إعادة ضبط إلى 250 م²",
    },
    story: {
      eyebrow: "رؤيتنا وقيمنا",
      title: "بداية من مصر.. نحو عمارة خارجية أذكى وأنظف.",
      visionTitle: "رؤيتنا",
      visionText:
        "أن نصبح اسمًا رائدًا في حلول الرصف المستدام عبر تحويل مخلفات البلاستيك إلى منتجات عالية القيمة بتصاميم مبتكرة وألوان مميزة، والمساهمة في بناء مستقبل أنظف وأكثر خضرة واستدامة.",
      missionTitle: "رسالتنا",
      missionText:
        "تحويل البلاستيك المعاد تدويره إلى بلاط إنترلوك فائق الجودة عبر تصنيع مبتكر واستغلال مستدام للموارد وتصاميم جذابة بألوان نابضة بالحياة، مع تعزيز المسؤولية البيئية.",
      valuesTitle: "قيمنا الست الأساسية",
      values: [
        { title: "الاستدامة", desc: "دورات حياة دائرية للموارد وتقليل الاعتماد على مدافن المخلفات." },
        { title: "الابتكار", desc: "تطوير التصنيع لتحويل البوليمرات إلى جماليات الحجر الطبيعي." },
        { title: "الجودة", desc: "التركيز على المتانة الإنشائية وثبات المواصفات في كل بلاطة." },
        { title: "المسؤولية", desc: "الالتزام تجاه البيئة والأثر الإيجابي داخل المجتمع." },
        { title: "التطوير المستمر", desc: "تحسين كفاءة الإنتاج وأداء الخامات بشكل متواصل." },
        { title: "التصميم", desc: "تصميم معماري يمنح كل وحدة رصف حضورًا وهوية مميزة." },
      ],
    },
    footer: {
      eyebrow: "شوف الخامات بنفسك قبل القرار",
      title: "اطلب صندوق العينات الفعلي",
      subtitle:
        "جرّب الوزن والملمس المانع للانزلاق والتعريقات الرخامية على أرض مشروعك أو حديقتك قبل ما تطلب الكمية الكاملة.",
      boxIncludesTitle: "محتويات صندوق العينات:",
      boxIncludes: [
        "عينات حقيقية من بلاط PLASTONE (كوبالت، تيراكوتا، رمادي أردوازي)",
        "مقارنة فعلية بين سُمك 40 مم وسُمك 60 مم",
        "بطاقة الألوان وأنماط التشابك والتركيب",
        "استشارة سريعة عبر واتساب مع فريقنا الفني",
      ],
      form: {
        nameLabel: "الاسم الكامل",
        namePlaceholder: "مثال: كريم حسن",
        phoneLabel: "رقم الواتساب / الهاتف",
        phonePlaceholder: "010 0000 0000",
        trackLabel: "نوع الطلب",
        trackB2B: "B2B — مشروع / مطوّر / مهندس معماري",
        trackB2C: "B2C — منزل / فيلا / صاحب كافيه",
        projectBadgePrefix: "مرفق حساب المساحة:",
        clearProject: "إزالة",
        submitBtn: "اطلب صندوق العينات دلوقتي",
        whatsappBtn: "تواصل مباشرة عبر واتساب",
        privacyNote: "بدون أي رسائل مزعجة. يتواصل فريقنا خلال يوم عمل واحد لتأكيد العنوان والألوان.",
        errName: "من فضلك اكتب اسمك (حرفين على الأقل).",
        errPhone: "من فضلك اكتب رقم هاتف أو واتساب صحيح.",
        successTitle: "تم تسجيل طلب العينة بنجاح!",
        successBody: "شكرًا لتواصلك. تقدر تبعت تأكيد فوري على واتساب لأولوية الشحن أو تنتظر مكالمة فريقنا.",
        refLabel: "رقم الطلب",
        sendAnother: "إرسال طلب آخر",
        whatsappAfter: "تأكيد الطلب عبر واتساب الآن",
      },
      navTitle: "أقسام الموقع",
      connectTitle: "تواصل معنا",
      locationLabel: "القاهرة، مصر · السوق المصري والأسواق الدولية",
      disclaimer:
        "* القيم الهندسية الأولية مُعلّمة بوضوح لتحديثها فور اعتماد شهادات الاختبارات المعملية الرسمية.",
      rights: "PLASTONE. جميع الحقوق محفوظة.",
    },
  },
};
