"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Car,
  CloudSun,
  Layers,
  Recycle,
  RotateCcw,
  Trees,
  Truck,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import {
  calculateProjectImpact,
  ENGINEERING_SPECS,
  type UsageMode,
} from "@/lib/specs";

export interface QuoteDraft {
  area: number;
  usage: UsageMode;
  tilesNeeded: number;
  plasticKg: number;
  weightSavedTons: number;
}

interface ProjectCalculatorProps {
  onRequestQuote: (draft: QuoteDraft) => void;
}

/** Smooth 60fps requestAnimationFrame counter without layout thrashing */
function AnimatedNumber({
  value,
  decimals = 0,
}: {
  value: number;
  decimals?: number;
}) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    if (start === end) return;
    const duration = 320;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = start + (end - start) * eased;
      setDisplay(next);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
        setDisplay(end);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span dir="ltr" className="font-tech">
      {display.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </span>
  );
}

const AREA_PRESETS = [100, 250, 500, 1500, 5000, 10000];

export function ProjectCalculator({ onRequestQuote }: ProjectCalculatorProps) {
  const { locale, t } = useLanguage();
  const [area, setArea] = useState<number>(250);
  const [inputVal, setInputVal] = useState<string>("250");
  const [usage, setUsage] = useState<UsageMode>("walkway");

  const stats = calculateProjectImpact(area, usage);
  const loadClassText =
    locale === "ar"
      ? ENGINEERING_SPECS[usage].loadClassAr
      : ENGINEERING_SPECS[usage].loadClassEn;

  const updateArea = (next: number) => {
    const clamped = Math.min(10000, Math.max(50, Math.round(next)));
    setArea(clamped);
    setInputVal(String(clamped));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^\d]/g, "");
    setInputVal(raw);
    const parsed = parseInt(raw, 10);
    if (!Number.isNaN(parsed) && parsed >= 50) {
      setArea(Math.min(10000, parsed));
    }
  };

  const handleInputBlur = () => {
    const parsed = parseInt(inputVal, 10);
    if (Number.isNaN(parsed)) {
      updateArea(250);
    } else {
      updateArea(parsed);
    }
  };

  const formattedArea = stats.area.toLocaleString("en-US");

  return (
    <section
      id="calculator"
      className="scroll-mt-20 border-t border-border bg-surface/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-start">
          <span className="font-tech text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
            {t.calculator.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
            {t.calculator.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {t.calculator.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="rounded-3xl border border-border bg-surface p-6 text-start shadow-architectural dark:shadow-architectural-dark sm:p-8 lg:col-span-5">
            {/* Area Input & Slider */}
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="area-numeric-input"
                className="text-sm font-bold text-ink"
              >
                {t.calculator.areaLabel}
              </label>
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-bg px-3 py-1.5 focus-within:border-terracotta">
                <input
                  id="area-numeric-input"
                  type="text"
                  inputMode="numeric"
                  dir="ltr"
                  value={inputVal}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  className="font-tech w-20 bg-transparent text-end text-base font-bold text-ink outline-none"
                />
                <span className="text-xs font-semibold text-muted">
                  {t.calculator.areaUnit}
                </span>
              </div>
            </div>

            <div className="mt-5">
              <input
                type="range"
                aria-label={t.calculator.areaLabel}
                min={50}
                max={10000}
                step={10}
                value={area}
                onChange={(e) => updateArea(Number(e.target.value))}
                className="plastone-range"
              />
              <div
                className="font-tech mt-2 flex justify-between text-[11px] text-muted"
                dir="ltr"
              >
                <span>50 m²</span>
                <span>2,500 m²</span>
                <span>5,000 m²</span>
                <span>10,000 m²</span>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="mt-4 flex flex-wrap gap-2">
              {AREA_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => updateArea(preset)}
                  className={`font-tech rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    area === preset
                      ? "border-terracotta bg-terracotta-soft text-terracotta"
                      : "border-border bg-bg text-muted hover:text-ink"
                  }`}
                  dir="ltr"
                >
                  {preset.toLocaleString("en-US")} m²
                </button>
              ))}
            </div>

            {/* Usage Selector */}
            <div className="mt-8">
              <div className="text-sm font-bold text-ink">
                {t.calculator.usageLabel}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {(["walkway", "driveway"] as const).map((mode) => {
                  const active = usage === mode;
                  const Icon = mode === "walkway" ? Trees : Car;
                  const title =
                    mode === "walkway"
                      ? t.calculator.walkwayLabel
                      : t.calculator.drivewayLabel;
                  const sub =
                    mode === "walkway"
                      ? t.calculator.walkwaySub
                      : t.calculator.drivewaySub;
                  const mm = ENGINEERING_SPECS[mode].thicknessMm;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setUsage(mode)}
                      aria-pressed={active}
                      className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-start transition-all ${
                        active
                          ? "border-forest bg-forest-soft ring-2 ring-forest/20"
                          : "border-border bg-bg hover:border-forest/40"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? "bg-forest text-white dark:text-[#0F1115]"
                              : "bg-surface text-muted"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-sm font-bold text-ink">
                            {title}
                          </div>
                          <div className="mt-0.5 text-xs text-muted">{sub}</div>
                        </div>
                      </div>
                      <span
                        className="font-tech shrink-0 rounded-full bg-surface px-2.5 py-1 text-[11px] font-bold text-ink ring-1 ring-border"
                        dir="ltr"
                      >
                        {mm} mm
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-border bg-bg/70 px-3.5 py-2.5 text-xs text-muted">
                <strong className="text-ink">{t.calculator.loadLabel}</strong>{" "}
                {loadClassText}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                updateArea(250);
                setUsage("walkway");
              }}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.calculator.secondaryCta}</span>
            </button>
          </div>

          {/* Live Counters & Dynamic CTA Column */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Tiles Needed */}
              <motion.div
                layout
                className="rounded-3xl border border-border bg-surface p-6 text-start shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-muted">
                    {t.calculator.results.tiles}
                  </span>
                  <Layers
                    className="h-4 w-4 text-terracotta"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
                  <AnimatedNumber value={stats.tilesNeeded} />
                </div>
                <p className="mt-2 text-xs text-muted">
                  {t.calculator.results.tilesSub}
                </p>
              </motion.div>

              {/* Plastic Diverted (kg + bottles) */}
              <motion.div
                layout
                className="rounded-3xl border border-forest/30 bg-forest p-6 text-start text-white shadow-sm dark:border-forest/40 dark:bg-surface dark:text-ink"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-emerald-200 dark:text-forest">
                    {t.calculator.results.plastic}
                  </span>
                  <Recycle
                    className="h-4 w-4 text-emerald-300 dark:text-forest"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3 flex items-baseline gap-1.5 text-3xl font-bold sm:text-4xl">
                  <AnimatedNumber value={stats.plasticKg} />
                  <span className="font-tech text-base font-semibold opacity-80">
                    kg
                  </span>
                </div>
                <p className="mt-2 text-xs text-white/85 dark:text-muted">
                  ≈{" "}
                  <strong className="font-tech text-emerald-200 dark:text-forest" dir="ltr">
                    {stats.bottlesDiverted.toLocaleString("en-US")}
                  </strong>{" "}
                  {t.calculator.results.bottlesSuffix}
                </p>
              </motion.div>

              {/* Transport Weight Saved */}
              <motion.div
                layout
                className="rounded-3xl border border-border bg-surface p-6 text-start shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-muted">
                    {t.calculator.results.weightSaved}
                  </span>
                  <Truck className="h-4 w-4 text-forest" aria-hidden="true" />
                </div>
                <div className="mt-3 flex items-baseline gap-1.5 text-3xl font-bold text-ink sm:text-4xl">
                  <AnimatedNumber value={stats.weightSavedTons} decimals={1} />
                  <span className="font-tech text-base font-semibold text-muted">
                    t
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted">
                  {t.calculator.results.weightSubPrefix}{" "}
                  <strong className="font-tech text-ink" dir="ltr">
                    {stats.truckTripsSaved}
                  </strong>{" "}
                  {t.calculator.results.weightSubSuffix}
                </p>
              </motion.div>

              {/* CO2e Offset */}
              <motion.div
                layout
                className="rounded-3xl border border-border bg-surface p-6 text-start shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-muted">
                    {t.calculator.results.co2}
                  </span>
                  <CloudSun
                    className="h-4 w-4 text-forest"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3 flex items-baseline gap-1.5 text-3xl font-bold text-forest sm:text-4xl">
                  <AnimatedNumber value={stats.co2SavedKg} />
                  <span className="font-tech text-base font-semibold opacity-80">
                    kg
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted">
                  {t.calculator.results.co2Sub}
                </p>
              </motion.div>
            </div>

            {/* Indicative Budget + Dynamic CTA Card */}
            <div className="flex flex-col justify-between gap-5 rounded-3xl border border-border bg-surface p-6 text-start shadow-architectural dark:shadow-architectural-dark sm:flex-row sm:items-center sm:p-7">
              <div>
                <div className="text-xs font-semibold text-muted">
                  {t.calculator.results.estimateRange}
                </div>
                <div
                  className="font-tech mt-1 text-xl font-bold text-ink sm:text-2xl"
                  dir="ltr"
                >
                  {stats.priceMinEgp.toLocaleString("en-US")} –{" "}
                  {stats.priceMaxEgp.toLocaleString("en-US")}{" "}
                  <span className="text-sm font-semibold text-muted">
                    {t.calculator.results.estimateCurrency}
                  </span>
                </div>
                <p className="mt-1 max-w-sm text-[11px] text-muted">
                  {t.calculator.results.estimateNote}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onRequestQuote({
                    area: stats.area,
                    usage,
                    tilesNeeded: stats.tilesNeeded,
                    plasticKg: stats.plasticKg,
                    weightSavedTons: stats.weightSavedTons,
                  })
                }
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-terracotta px-6 py-4 text-sm font-bold text-white shadow-lg transition-all hover:brightness-110 active:scale-[0.98]"
              >
                <span>
                  {t.calculator.ctaPrefix}{" "}
                  <span className="font-tech" dir="ltr">
                    {formattedArea}
                  </span>{" "}
                  {t.calculator.ctaSuffix}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
