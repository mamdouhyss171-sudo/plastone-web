"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Droplets,
  FileDown,
  Footprints,
  Home,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
  Truck,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import {
  TILE_SWATCHES,
  type AudienceTrack,
  type PatternId,
  type TileSwatch,
} from "@/lib/specs";

interface AudienceSwitcherProps {
  activeTrack: AudienceTrack;
  onChangeTrack: (track: AudienceTrack) => void;
  onOpenDatasheet: () => void;
  onRequestSampleForTrack: (track: AudienceTrack) => void;
  onJumpToCalculator: () => void;
}

const B2B_ICONS = {
  shield: ShieldCheck,
  truck: Truck,
  zap: Zap,
  leaf: Leaf,
};

const B2C_ICONS = {
  sun: Sun,
  footprints: Footprints,
  droplets: Droplets,
  sparkles: Sparkles,
};

/** Interactive GPU-lightweight SVG tiling mosaic reflecting chosen colorway + pattern */
function PatternMosaicPreview({
  swatch,
  pattern,
}: {
  swatch: TileSwatch;
  pattern: PatternId;
}) {
  const accentAlt = swatch.id === "terracotta-marble" ? "#23497B" : "#B0414B";

  if (pattern === "puzzle-lock") {
    const cells = [0, 1, 2, 3, 4, 5, 6, 7];
    return (
      <svg
        viewBox="0 0 240 120"
        className="h-24 w-full rounded-xl border border-border bg-bg"
        aria-hidden="true"
      >
        {cells.map((idx) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          const x = col * 60;
          const y = row * 60;
          const fill =
            (col + row) % 2 === 0 ? swatch.hexPrimary : swatch.hexSecondary;
          return (
            <g key={idx} transform={`translate(${x},${y})`}>
              <rect
                x="2"
                y="2"
                width="56"
                height="56"
                rx="6"
                fill={fill}
                stroke={swatch.hexVein}
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <circle
                cx="30"
                cy="2"
                r="7"
                fill={row === 0 ? fill : swatch.hexPrimary}
              />
              <circle cx="58" cy="30" r="7" fill={fill} />
              <circle cx="18" cy="22" r="1.5" fill={swatch.hexVein} fillOpacity="0.65" />
              <circle cx="40" cy="41" r="2" fill={swatch.hexVein} fillOpacity="0.55" />
              <circle cx="34" cy="18" r="1.2" fill={swatch.hexVein} fillOpacity="0.7" />
            </g>
          );
        })}
      </svg>
    );
  }

  // Hexagonal honeycomb or dual-tone blend
  const hexes: Array<{ cx: number; cy: number; alt: boolean }> = [];
  const r = 21;
  const dx = r * Math.sqrt(3);
  const dy = r * 1.5;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 8; col++) {
      const cx = col * dx + (row % 2 === 1 ? dx / 2 : 0) - 6;
      const cy = row * dy + 10;
      const alt =
        pattern === "dual-blend"
          ? (row + col) % 3 === 0
          : (row * 3 + col) % 4 === 0;
      hexes.push({ cx, cy, alt });
    }
  }

  const hexPoints = (cx: number, cy: number, rad: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const angle = ((60 * i - 30) * Math.PI) / 180;
      return `${(cx + rad * Math.cos(angle)).toFixed(1)},${(
        cy +
        rad * Math.sin(angle)
      ).toFixed(1)}`;
    }).join(" ");

  return (
    <svg
      viewBox="0 0 240 120"
      className="h-24 w-full rounded-xl border border-border bg-bg"
      aria-hidden="true"
    >
      {hexes.map((h, idx) => {
        const fill =
          pattern === "dual-blend" && h.alt
            ? accentAlt
            : h.alt
              ? swatch.hexSecondary
              : swatch.hexPrimary;
        return (
          <g key={idx}>
            <polygon
              points={hexPoints(h.cx, h.cy, r - 1.3)}
              fill={fill}
              stroke={swatch.hexVein}
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <path
              d={`M ${h.cx - 8} ${h.cy - 3} Q ${h.cx} ${h.cy - 9} ${h.cx + 7} ${h.cy + 2}`}
              stroke={swatch.hexVein}
              strokeOpacity="0.4"
              strokeWidth="1.3"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </svg>
  );
}

export function AudienceSwitcher({
  activeTrack,
  onChangeTrack,
  onOpenDatasheet,
  onRequestSampleForTrack,
  onJumpToCalculator,
}: AudienceSwitcherProps) {
  const { locale, t } = useLanguage();
  const [selectedSwatchId, setSelectedSwatchId] = useState(TILE_SWATCHES[0].id);
  const [selectedPattern, setSelectedPattern] =
    useState<PatternId>("hex-honeycomb");
  const [previewMode, setPreviewMode] = useState<"tile" | "scene">("tile");

  const activeSwatch =
    TILE_SWATCHES.find((s) => s.id === selectedSwatchId) ?? TILE_SWATCHES[0];

  const patternKeys: PatternId[] = [
    "hex-honeycomb",
    "puzzle-lock",
    "dual-blend",
  ];

  return (
    <section
      id="audience-tracks"
      className="scroll-mt-20 border-t border-border bg-surface/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Tactile Segmented Control */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl text-start">
            <span className="font-tech text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              {t.tracks.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
              {t.tracks.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {t.tracks.subtitle}
            </p>
          </div>

          {/* Segmented Control */}
          <div
            role="tablist"
            aria-label={t.tracks.eyebrow}
            className="grid w-full grid-cols-2 rounded-2xl border border-border bg-bg p-1.5 shadow-sm lg:w-auto lg:min-w-[420px]"
          >
            {(["b2b", "b2c"] as const).map((track) => {
              const isSelected = activeTrack === track;
              const Icon = track === "b2b" ? Building2 : Home;
              const label =
                track === "b2b" ? t.tracks.tabB2B : t.tracks.tabB2C;
              const sub =
                track === "b2b" ? t.tracks.tabB2BSub : t.tracks.tabB2CSub;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeTrack(track)}
                  className={`relative rounded-xl px-4 py-3 text-start transition-colors ${
                    isSelected ? "text-white dark:text-[#0F1115]" : "text-muted hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="audience-track-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className={`absolute inset-0 rounded-xl shadow-sm ${
                        track === "b2b" ? "bg-forest" : "bg-terracotta dark:text-white"
                      }`}
                    />
                  )}
                  <span
                    className={`relative z-10 flex items-center gap-2 text-xs font-bold sm:text-sm ${
                      isSelected && track === "b2c" ? "dark:text-white" : ""
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </span>
                  <span
                    className={`relative z-10 mt-0.5 block truncate text-[10px] sm:text-[11px] ${
                      isSelected
                        ? track === "b2c"
                          ? "text-white/85"
                          : "text-white/80 dark:text-[#0F1115]/80"
                        : "text-muted"
                    }`}
                  >
                    {sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Track Body */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {activeTrack === "b2b" ? (
              <motion.div
                key="b2b-panel"
                role="tabpanel"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-8 lg:grid-cols-12"
              >
                {/* Left Column: Engineering Specs & CTA */}
                <div className="rounded-3xl border border-border bg-surface p-6 text-start shadow-architectural dark:shadow-architectural-dark sm:p-9 lg:col-span-7">
                  <span className="font-tech inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1 text-[11px] font-semibold tracking-wider text-forest">
                    {t.tracks.b2b.badge}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold leading-snug text-ink sm:text-3xl">
                    {t.tracks.b2b.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {t.tracks.b2b.body}
                  </p>

                  {/* 4 Key B2B Metrics (// TODO: Replace with verified lab data) */}
                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    {t.tracks.b2b.metrics.map((metric) => {
                      const Icon = B2B_ICONS[metric.icon];
                      return (
                        <div
                          key={metric.label}
                          className="rounded-2xl border border-border bg-bg p-4 transition-colors hover:border-forest/40"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-muted">
                              {metric.label}
                            </span>
                            <Icon
                              className="h-4 w-4 shrink-0 text-forest"
                              aria-hidden="true"
                            />
                          </div>
                          <div
                            className="font-tech mt-2 text-2xl font-bold text-ink"
                            dir="ltr"
                          >
                            {metric.value}
                          </div>
                          <p className="mt-1 text-xs text-muted">{metric.sub}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* 70 / 15 / 15 Real Composite Formula Breakdown Bar */}
                  <div className="mt-6 rounded-2xl border border-border bg-bg p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-ink">
                      <span>
                        {locale === "ar"
                          ? "تركيب الخلطة المثبَت (النموذج الثالث)"
                          : "Optimized Prototype Formula (Iteration 3)"}
                      </span>
                      <span className="font-tech text-forest" dir="ltr">
                        70% / 15% / 15%
                      </span>
                    </div>
                    <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-surface ring-1 ring-border" dir="ltr">
                      <div className="h-full bg-forest" style={{ width: "70%" }} title="70% Recycled Plastic" />
                      <div className="h-full bg-terracotta" style={{ width: "15%" }} title="15% Crushed Ceramic" />
                      <div className="h-full bg-amber-500" style={{ width: "15%" }} title="15% Natural Sand" />
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-forest" />
                        {locale === "ar" ? "70% بلاستيك معاد تدويره" : "70% Recycled Plastic"}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-terracotta" />
                        {locale === "ar" ? "15% سيراميك مطحون" : "15% Crushed Ceramic"}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-amber-500" />
                        {locale === "ar" ? "15% رمل طبيعي" : "15% Natural Sand"}
                      </span>
                    </div>
                  </div>

                  {/* Deliverables checklist */}
                  <div className="mt-7 rounded-2xl border border-border bg-bg/70 p-5">
                    <h4 className="text-sm font-bold text-ink">
                      {t.tracks.b2b.deliverablesTitle}
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {t.tracks.b2b.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-muted sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button
                      type="button"
                      onClick={onOpenDatasheet}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-forest px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-110 active:scale-[0.98] dark:text-[#0F1115]"
                    >
                      <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.tracks.b2b.downloadPdf}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestSampleForTrack("b2b")}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-bg px-5 py-3.5 text-sm font-semibold text-ink transition-all hover:border-terracotta hover:text-terracotta"
                    >
                      <span>{t.tracks.b2b.orderBoard}</span>
                      <ArrowUpRight
                        className="h-4 w-4 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <p className="mt-4 text-[11px] text-muted">
                    {t.tracks.b2b.specNotice}
                  </p>
                </div>

                {/* Right Column: Real B2B Imagery */}
                <div className="flex flex-col gap-5 lg:col-span-5">
                  <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-2.5 shadow-sm">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                      <Image
                        src="/images/commercial-plaza-wide.jpg"
                        alt="Contemporary commercial business plaza paved with PLASTONE interlocking terrazzo puzzle paving blocks"
                        fill
                        sizes="(max-width: 1024px) 100vw, 520px"
                        className="object-cover"
                      />
                      <span className="font-tech absolute start-3 top-3 rounded-full bg-forest px-3 py-1 text-[10px] font-bold tracking-wider text-white dark:text-[#0F1115]">
                        {t.tracks.b2b.marketBadge}
                      </span>
                    </div>
                  </div>

                  <div className="relative flex-1 overflow-hidden rounded-3xl border border-border bg-surface p-2.5 shadow-sm">
                    <div className="relative aspect-[4/2.8] h-full min-h-[210px] overflow-hidden rounded-2xl bg-[#0b1324]">
                      <Image
                        src="/images/lab-test-510kn.jpg"
                        alt={
                          locale === "ar"
                            ? "شاشة جهاز اختبار الضغط ADR Touch SOLO تسجل 510.2 كيلو نيوتن لعينة بلاط بلاستون"
                            : "Real ELE ADR Touch SOLO compression test screen recording 510.2 kN at 13.5 kN/sec on PLASTONE prototype"
                        }
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                      <div className="absolute inset-x-4 bottom-4 text-start text-white">
                        <span className="font-tech text-[10px] font-semibold uppercase tracking-widest text-emerald-300" dir="ltr">
                          ADR TOUCH SOLO · 510.2 kN · 13.5 kN/s
                        </span>
                        <p className="mt-1 text-xs font-semibold sm:text-sm">
                          {locale === "ar"
                            ? "صورة فعلية لقراءة اختبار الضغط للنموذج التجريبي"
                            : "Actual prototype compression test readout"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="b2c-panel"
                role="tabpanel"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8"
              >
                {/* Interactive Colorway & Pattern Previewer */}
                <div className="grid gap-8 rounded-3xl border border-border bg-surface p-6 shadow-architectural dark:shadow-architectural-dark sm:p-9 lg:grid-cols-12">
                  {/* Visual Photo Stage */}
                  <div className="lg:col-span-6">
                    <div className="relative aspect-[4/3.6] overflow-hidden rounded-2xl border border-border bg-[#101614]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${activeSwatch.id}-${previewMode}`}
                          initial={{ opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="relative h-full w-full"
                        >
                          <Image
                            src={
                              previewMode === "tile"
                                ? activeSwatch.tileImage
                                : activeSwatch.sceneImage
                            }
                            alt={
                              locale === "ar"
                                ? activeSwatch.nameAr
                                : activeSwatch.nameEn
                            }
                            fill
                            sizes="(max-width: 1024px) 100vw, 540px"
                            className="object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>

                      {/* Close-up vs Real Scene toggle */}
                      <div className="absolute start-3 top-3 inline-flex rounded-full border border-white/20 bg-black/55 p-0.5 text-[11px] font-semibold text-white backdrop-blur-md">
                        <button
                          type="button"
                          onClick={() => setPreviewMode("tile")}
                          className={`rounded-full px-3 py-1 transition-colors ${
                            previewMode === "tile"
                              ? "bg-terracotta text-white"
                              : "text-white/80 hover:text-white"
                          }`}
                        >
                          {t.tracks.b2c.viewTile}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewMode("scene")}
                          className={`rounded-full px-3 py-1 transition-colors ${
                            previewMode === "scene"
                              ? "bg-terracotta text-white"
                              : "text-white/80 hover:text-white"
                          }`}
                        >
                          {t.tracks.b2c.viewScene}
                        </button>
                      </div>

                      {/* Swatch caption overlay */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 text-start text-white">
                        <div className="text-base font-bold">
                          {locale === "ar"
                            ? activeSwatch.nameAr
                            : activeSwatch.nameEn}
                        </div>
                        <div className="mt-0.5 text-xs text-white/80">
                          {locale === "ar"
                            ? activeSwatch.finishAr
                            : activeSwatch.finishEn}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Swatch Controls + Live Pattern SVG */}
                  <div className="flex flex-col justify-between text-start lg:col-span-6">
                    <div>
                      <span className="font-tech inline-flex items-center gap-2 rounded-full bg-terracotta-soft px-3 py-1 text-[11px] font-semibold tracking-wider text-terracotta">
                        {t.tracks.b2c.badge}
                      </span>
                      <h3 className="mt-4 text-2xl font-bold leading-snug text-ink sm:text-3xl">
                        {t.tracks.b2c.headline}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {t.tracks.b2c.body}
                      </p>

                      {/* Color Swatch Selector */}
                      <div className="mt-6">
                        <div className="text-xs font-bold uppercase tracking-wider text-muted">
                          {t.tracks.b2c.colorLabel}
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-2.5">
                          {TILE_SWATCHES.map((sw) => {
                            const active = sw.id === activeSwatch.id;
                            const swName =
                              locale === "ar" ? sw.nameAr : sw.nameEn;
                            return (
                              <button
                                key={sw.id}
                                type="button"
                                onClick={() => setSelectedSwatchId(sw.id)}
                                aria-pressed={active}
                                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                                  active
                                    ? "border-terracotta bg-terracotta-soft text-ink ring-2 ring-terracotta/25"
                                    : "border-border bg-bg text-muted hover:text-ink"
                                }`}
                              >
                                <span
                                  className="h-5 w-5 shrink-0 rounded-full border border-white/40 shadow-inner"
                                  style={{
                                    background: `linear-gradient(135deg, ${sw.hexPrimary} 0%, ${sw.hexSecondary} 62%, ${sw.hexVein} 100%)`,
                                  }}
                                />
                                <span>{swName}</span>
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-3 rounded-xl border border-border bg-bg px-3.5 py-2.5 text-xs text-muted">
                          <strong className="text-ink">
                            {locale === "ar"
                              ? activeSwatch.useCaseAr
                              : activeSwatch.useCaseEn}
                          </strong>{" "}
                          ·{" "}
                          {locale === "ar"
                            ? activeSwatch.albedoNoteAr
                            : activeSwatch.albedoNoteEn}
                        </div>
                      </div>

                      {/* Pattern Selector + SVG Preview */}
                      <div className="mt-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-muted">
                            {t.tracks.b2c.patternLabel}
                          </span>
                          <span className="text-[11px] text-muted">
                            {t.tracks.b2c.mosaicHint}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {patternKeys.map((pk) => (
                            <button
                              key={pk}
                              type="button"
                              onClick={() => setSelectedPattern(pk)}
                              aria-pressed={selectedPattern === pk}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                selectedPattern === pk
                                  ? "border-forest bg-forest text-white dark:text-[#0F1115]"
                                  : "border-border bg-bg text-muted hover:text-ink"
                              }`}
                            >
                              {t.tracks.b2c.patterns[pk]}
                            </button>
                          ))}
                        </div>
                        <div className="mt-3">
                          <PatternMosaicPreview
                            swatch={activeSwatch}
                            pattern={selectedPattern}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={onJumpToCalculator}
                        className="inline-flex items-center gap-2 rounded-2xl bg-terracotta px-5 py-3 text-sm font-semibold text-white transition-all hover:brightness-110 active:scale-[0.98]"
                      >
                        <span>{t.tracks.b2c.estimateCta}</span>
                        <ArrowUpRight
                          className="h-4 w-4 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestSampleForTrack("b2c")}
                        className="inline-flex items-center gap-2 rounded-2xl border border-border bg-bg px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-forest hover:text-forest"
                      >
                        <span>{t.nav.requestSample}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* 4 Everyday Comfort Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {t.tracks.b2c.comfortCards.map((card) => {
                    const Icon = B2C_ICONS[card.icon];
                    return (
                      <div
                        key={card.title}
                        className="rounded-2xl border border-border bg-surface p-5 text-start shadow-sm transition-all hover:-translate-y-0.5 hover:border-terracotta/40"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-terracotta-soft text-terracotta">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span
                            className="font-tech rounded-full bg-forest-soft px-2.5 py-0.5 text-[11px] font-bold text-forest"
                            dir="ltr"
                          >
                            {card.stat}
                          </span>
                        </div>
                        <h4 className="mt-4 text-sm font-bold text-ink">
                          {card.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                          {card.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Real Outdoor Spaces Mini Gallery */}
                <div>
                  <h4 className="text-start text-sm font-bold uppercase tracking-wider text-muted">
                    {t.tracks.b2c.galleryTitle}
                  </h4>
                  <div className="mt-3 grid gap-4 md:grid-cols-3">
                    {t.tracks.b2c.gallery.map((item) => (
                      <figure
                        key={item.title}
                        className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
                      >
                        <div className="relative aspect-[16/11] overflow-hidden">
                          <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 380px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <figcaption className="p-4 text-start">
                          <div className="text-sm font-bold text-ink">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-xs text-muted">
                            {item.place}
                          </div>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
