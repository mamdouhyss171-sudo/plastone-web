"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/context";

const ITEMS_EN = [
  { val: "510.2 kN", label: "ADR TOUCH SOLO TEST READOUT" },
  { val: "70 / 15 / 15", label: "PLASTIC · CERAMIC · SAND" },
  { val: "< 0.2%", label: "TARGET WATER ABSORPTION*" },
  { val: "−40%", label: "LIGHTER THAN CEMENT*" },
  { val: "5.4M TONS", label: "EGYPT ANNUAL PLASTIC WASTE" },
  { val: "R11", label: "WET ANTI-SLIP RELIEF*" },
  { val: "100%", label: "CLOSED-LOOP RECYCLABLE" },
];

const ITEMS_AR = [
  { val: "510.2 kN", label: "قراءة اختبار الضغط الفعلي" },
  { val: "70 / 15 / 15", label: "بلاستيك · سيراميك · رمل" },
  { val: "< 0.2%", label: "امتصاص شبه صفري للمياه*" },
  { val: "−40%", label: "أخف من الإنترلوك الأسمنتي*" },
  { val: "5.4M طن", label: "مخلفات البلاستيك سنويًا بمصر" },
  { val: "R11", label: "سطح مانع للانزلاق*" },
  { val: "100%", label: "قابل لإعادة التدوير بالكامل" },
];

export function MarqueeTicker() {
  const { locale } = useLanguage();
  const list = locale === "ar" ? ITEMS_AR : ITEMS_EN;

  return (
    <div
      aria-label={locale === "ar" ? "أبرز مواصفات بلاستون" : "Key PLASTONE specifications"}
      className="group relative overflow-hidden border-b border-border bg-surface py-4 text-ink"
      dir="ltr"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-0 z-10 w-20 bg-gradient-to-r from-surface to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 end-0 z-10 w-20 bg-gradient-to-l from-surface to-transparent"
      />

      <div className="marquee-track flex w-max items-center gap-12 group-hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-12">
            {list.map((item) => (
              <div
                key={`${dup}-${item.val}`}
                className="flex items-center gap-3 whitespace-nowrap"
                dir={locale === "ar" ? "rtl" : "ltr"}
              >
                <span
                  className="font-tech text-xs font-semibold tracking-wider text-forest"
                  dir="ltr"
                >
                  {item.val}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                  {item.label}
                </span>
                <span aria-hidden="true" className="ms-6 h-3 w-px bg-border" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
