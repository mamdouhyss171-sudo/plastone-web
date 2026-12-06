"use client";

import React, { useCallback, useState } from "react";
import { LanguageProvider } from "@/lib/i18n/context";
import type { AudienceTrack, Locale } from "@/lib/specs";
import { ScrollProgress } from "./ScrollProgress";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { MarqueeTicker } from "./MarqueeTicker";
import { ScrollytellingSection } from "./ScrollytellingSection";
import { AudienceSwitcher } from "./AudienceSwitcher";
import { ComparisonSection } from "./ComparisonSection";
import { ProjectCalculator, type QuoteDraft } from "./ProjectCalculator";
import { BrandStorySection } from "./BrandStorySection";
import { FaqSection } from "./FaqSection";
import { ConversionFooter } from "./ConversionFooter";
import { DatasheetModal } from "./DatasheetModal";

function PlastoneShell() {
  const [activeTrack, setActiveTrack] = useState<AudienceTrack>("b2b");
  const [quoteDraft, setQuoteDraft] = useState<QuoteDraft | null>(null);
  const [datasheetOpen, setDatasheetOpen] = useState(false);

  const scrollToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleHeroTrack = useCallback(
    (track: AudienceTrack) => {
      setActiveTrack(track);
      scrollToId("audience-tracks");
    },
    [scrollToId]
  );

  const handleRequestSampleForTrack = useCallback(
    (track: AudienceTrack) => {
      setActiveTrack(track);
      scrollToId("sample-form");
    },
    [scrollToId]
  );

  const handleRequestQuote = useCallback(
    (draft: QuoteDraft) => {
      setQuoteDraft(draft);
      setActiveTrack(
        draft.area >= 500 || draft.usage === "driveway" ? "b2b" : "b2c"
      );
      scrollToId("sample-form");
    },
    [scrollToId]
  );

  return (
    <div className="stone-grain min-h-screen bg-bg text-ink transition-colors duration-300">
      <ScrollProgress />
      <Navbar onRequestSample={() => scrollToId("sample-form")} />

      <main>
        <HeroSection onSelectTrack={handleHeroTrack} />
        <MarqueeTicker />
        <ScrollytellingSection />
        <AudienceSwitcher
          activeTrack={activeTrack}
          onChangeTrack={setActiveTrack}
          onOpenDatasheet={() => setDatasheetOpen(true)}
          onRequestSampleForTrack={handleRequestSampleForTrack}
          onJumpToCalculator={() => scrollToId("calculator")}
        />
        <ComparisonSection />
        <ProjectCalculator onRequestQuote={handleRequestQuote} />
        <BrandStorySection />
        <FaqSection />
      </main>

      <ConversionFooter
        selectedTrack={activeTrack}
        quoteDraft={quoteDraft}
        onClearQuoteDraft={() => setQuoteDraft(null)}
      />

      <DatasheetModal
        open={datasheetOpen}
        onClose={() => setDatasheetOpen(false)}
      />
    </div>
  );
}

export function PlastoneApp({
  initialLocale = "en",
}: {
  initialLocale?: Locale;
}) {
  return (
    <LanguageProvider initialLocale={initialLocale}>
      <PlastoneShell />
    </LanguageProvider>
  );
}
