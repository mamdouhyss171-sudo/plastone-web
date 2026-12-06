"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { COMPARISON_METRICS, type ComparisonMetricId } from "@/lib/specs";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

export function ComparisonSection() {
  const { locale, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<ComparisonMetricId>("weight");

  const metricData =
    COMPARISON_METRICS.find((m) => m.id === selectedId) ??
    COMPARISON_METRICS[0];
  const metricCopy = t.compare.metrics[selectedId];
  const deltaBadge =
    locale === "ar" ? metricData.deltaBadgeAr : metricData.deltaBadgeEn;

  return (
    <section
      id="comparison"
      className="scroll-mt-20 border-t border-border bg-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-start">
          <span className="font-tech text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
            {t.compare.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
            {t.compare.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {t.compare.subtitle}
          </p>
        </div>

        {/* Interactive Photorealistic Before / After Comparison Slider */}
        <BeforeAfterSlider />

        {/* Clickable Stripe-style Metric Pills */}
        <div
          role="tablist"
          aria-label={t.compare.title}
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {COMPARISON_METRICS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`relative rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:px-5 sm:py-2.5 sm:text-sm ${
                  active
                    ? "border-transparent text-white"
                    : "border-border bg-surface text-muted hover:border-terracotta/40 hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="compare-pill-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-terracotta shadow-sm"
                  />
                )}
                <span className="relative z-10">
                  {t.compare.metrics[item.id].pill}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Bar Stage */}
        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-border bg-surface p-6 text-start shadow-architectural dark:shadow-architectural-dark sm:p-9 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
              <div>
                <h3 className="text-xl font-bold text-ink sm:text-2xl">
                  {metricCopy.pill}
                </h3>
                <span className="font-tech text-xs text-muted">
                  {metricCopy.unit}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-forest-soft px-3 py-1 text-xs font-bold text-forest">
                  {metricData.lowerIsBetter ? (
                    <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{deltaBadge}</span>
                </span>
                <span className="hidden rounded-full border border-border bg-bg px-2.5 py-1 text-[11px] font-medium text-muted sm:inline-block">
                  {metricData.lowerIsBetter
                    ? t.compare.betterLower
                    : t.compare.betterHigher}
                </span>
              </div>
            </div>

            {/* Animated Horizontal Comparison Bars */}
            <div className="mt-8 space-y-7">
              {/* PLASTONE Bar */}
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-forest" />
                    <span className="text-sm font-bold text-ink sm:text-base">
                      {t.compare.plastoneLabel}
                    </span>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`p-${selectedId}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="font-tech text-lg font-bold text-forest sm:text-2xl"
                      dir="ltr"
                    >
                      {metricCopy.plastoneDisplay}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="mt-3 h-5 w-full overflow-hidden rounded-full bg-bg p-1 ring-1 ring-inset ring-border">
                  <motion.div
                    initial={false}
                    animate={{ width: `${Math.max(metricData.plastoneBar, 6)}%` }}
                    transition={{
                      type: "spring",
                      stiffness: 190,
                      damping: 26,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-forest to-emerald-500 shadow-sm rtl:bg-gradient-to-l"
                  />
                </div>
              </div>

              {/* Traditional Cement Bar */}
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-muted/60" />
                    <span className="text-sm font-medium text-muted sm:text-base">
                      {t.compare.cementLabel}
                    </span>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`c-${selectedId}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="font-tech text-lg font-semibold text-muted sm:text-xl"
                      dir="ltr"
                    >
                      {metricCopy.cementDisplay}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="mt-3 h-5 w-full overflow-hidden rounded-full bg-bg p-1 ring-1 ring-inset ring-border">
                  <motion.div
                    initial={false}
                    animate={{ width: `${metricData.cementBar}%` }}
                    transition={{
                      type: "spring",
                      stiffness: 190,
                      damping: 26,
                    }}
                    className="h-full rounded-full bg-muted/45"
                  />
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs text-muted">{metricCopy.detail}</p>
          </div>

          {/* Sharp Engineering Takeaway Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-forest/25 bg-forest p-6 text-start text-white shadow-architectural dark:border-forest/35 dark:bg-surface dark:text-ink sm:p-8 lg:col-span-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-emerald-200 dark:bg-forest-soft dark:text-forest">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.compare.takeawayLabel}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`tk-${selectedId}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="font-tech mt-6 text-3xl font-bold tracking-tight text-white dark:text-forest">
                    {deltaBadge}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/88 dark:text-muted sm:text-base">
                    {metricCopy.takeaway}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 border-t border-white/15 pt-4 text-[11px] leading-relaxed text-white/70 dark:border-border dark:text-muted">
              {t.compare.labNote}
            </div>
          </div>
        </div>

        {/* Full Compact Overview Table (great for scannability & Google indexing) */}
        <div className="mt-8 overflow-x-auto rounded-3xl border border-border bg-surface shadow-sm">
          <table className="w-full min-w-[540px] border-collapse text-start text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border bg-bg/70 text-muted">
                <th className="px-5 py-3.5 text-start font-semibold">
                  {t.compare.tableHeaders.metric}
                </th>
                <th className="px-5 py-3.5 text-start font-semibold text-forest">
                  {t.compare.tableHeaders.plastone}
                </th>
                <th className="px-5 py-3.5 text-start font-semibold">
                  {t.compare.tableHeaders.cement}
                </th>
                <th className="px-5 py-3.5 text-end font-semibold">
                  {t.compare.tableHeaders.edge}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {COMPARISON_METRICS.map((row) => {
                const isSelected = row.id === selectedId;
                const copy = t.compare.metrics[row.id];
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-terracotta-soft/60"
                        : "hover:bg-bg/70"
                    }`}
                  >
                    <td className="px-5 py-3.5 font-semibold text-ink">
                      {copy.pill}
                    </td>
                    <td
                      className="font-tech px-5 py-3.5 font-bold text-forest"
                      dir="ltr"
                    >
                      {copy.plastoneDisplay}
                    </td>
                    <td className="font-tech px-5 py-3.5 text-muted" dir="ltr">
                      {copy.cementDisplay}
                    </td>
                    <td className="px-5 py-3.5 text-end">
                      <span className="inline-flex rounded-full bg-forest-soft px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                        {locale === "ar" ? row.deltaBadgeAr : row.deltaBadgeEn}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
