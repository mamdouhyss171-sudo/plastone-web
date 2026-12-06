"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  Compass,
  HeartHandshake,
  Leaf,
  Lightbulb,
  Palette,
  RefreshCw,
  Target,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

const VALUE_ICONS = [
  Leaf,
  Lightbulb,
  Award,
  HeartHandshake,
  RefreshCw,
  Palette,
];

export function BrandStorySection() {
  const { locale, t } = useLanguage();
  const isAr = locale === "ar";
  const iterations = isAr
    ? [
        {
          n: "01",
          tag: "التجربة الأولى",
          title: "100% بلاستيك معاد تدويره",
          desc: "حققت مظهرًا جماليًا مميزًا لكنها لم تمنح الصلابة والأمان الكافي للمساحات العامة.",
          status: "مرحلية",
        },
        {
          n: "02",
          tag: "التجربة الثانية",
          title: "استبدال كامل للركام بالبلاستيك",
          desc: "أدى ارتفاع نسبة البلاستيك لضعف التماسك وتفتت العينة — مما قاد لإعادة تصميم الرابط.",
          status: "مرحلية",
        },
        {
          n: "03",
          tag: "الخلطة المعتمدة",
          title: "70% بلاستيك · 15% سيراميك · 15% رمل",
          desc: "إضافة السيراميك المطحون رفعت الصلابة وخفّضت الوزن وامتصاص المياه وسجلت 510.2 kN.",
          status: "النموذج الفائز",
        },
      ]
    : [
        {
          n: "01",
          tag: "Iteration One",
          title: "100% Recycled Plastic",
          desc: "Delivered striking surface marbling, yet lacked structural rigidity for public walkways.",
          status: "Early study",
        },
        {
          n: "02",
          tag: "Iteration Two",
          title: "Full Aggregate Replacement",
          desc: "Replacing all conventional aggregate with plastic granules weakened mixture cohesion.",
          status: "Early study",
        },
        {
          n: "03",
          tag: "Winning Matrix",
          title: "70% Plastic · 15% Ceramic · 15% Sand",
          desc: "Crushed ceramic boosts hardness, reduces weight and uptake, reaching 510.2 kN peak load.",
          status: "Final blend",
        },
      ];

  return (
    <section
      id="values"
      className="scroll-mt-20 border-b border-border bg-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="font-tech mb-12 flex items-center justify-between border-b border-border pb-4 text-[11px] uppercase tracking-[0.16em] text-muted">
          <span>
            <strong className="text-terracotta">06</strong> / {t.story.eyebrow}
          </span>
          <span>PROTOTYPE R&amp;D · EGYPT</span>
        </div>

        <div className="max-w-3xl text-start">
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            {t.story.title}
          </h2>
        </div>

        {/* 3-Iteration Engineering R&D Evolution (from user's research study) */}
        <div className="mt-12 grid border-y border-border md:grid-cols-3">
          {iterations.map((it, idx) => (
            <div
              key={it.n}
              className={`py-8 text-start ${
                idx < 2 ? "border-b border-border md:border-b-0 md:border-e md:pe-7" : ""
              } ${idx > 0 ? "md:ps-7" : ""}`}
            >
              <div className="font-tech flex items-center justify-between text-[11px]">
                <span className={idx === 2 ? "text-terracotta font-semibold" : "text-muted"}>
                  {it.n} · {it.tag}
                </span>
                <span className={idx === 2 ? "text-forest font-semibold" : "text-muted"}>
                  {it.status}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-ink">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.desc}</p>
            </div>
          ))}
        </div>

        {/* Vision & Mission from official PLASTONE deck (Slides 8-9) */}
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="text-start"
          >
            <div className="inline-flex items-center gap-2 text-forest">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span className="font-tech text-[11px] font-semibold uppercase tracking-[0.14em]">
                {t.story.visionTitle}
              </span>
            </div>
            <p className="mt-3 text-lg leading-relaxed text-ink sm:text-xl">
              {t.story.visionText}
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="text-start"
          >
            <div className="inline-flex items-center gap-2 text-terracotta">
              <Target className="h-4 w-4" aria-hidden="true" />
              <span className="font-tech text-[11px] font-semibold uppercase tracking-[0.14em]">
                {t.story.missionTitle}
              </span>
            </div>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {t.story.missionText}
            </p>
          </motion.article>
        </div>

        {/* 6 Core Values Grid (Slide 10) */}
        <div className="mt-14">
          <h3 className="font-tech text-start text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            {t.story.valuesTitle}
          </h3>
          <div className="mt-4 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {t.story.values.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <div
                  key={val.title}
                  className="flex items-start gap-3.5 border-b border-border py-6 pe-6 text-start"
                >
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-border bg-surface text-forest">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-ink">{val.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
          <span>
            {isAr
              ? "بيانات اختبار أولية للنموذج التجريبي · الاعتماد المعملي للدفعات الإنتاجية جارٍ استكماله."
              : "Preliminary prototype benchmark data · Batch lab certification in progress."}
          </span>
          <span className="font-tech" dir="ltr">
            5.4M TONS/YR · UNIDO 2022
          </span>
        </div>
      </div>
    </section>
  );
}
