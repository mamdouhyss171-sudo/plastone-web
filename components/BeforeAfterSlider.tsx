"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export function BeforeAfterSlider() {
  const { locale } = useLanguage();
  const [percent, setPercent] = useState(54);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(94, Math.max(6, Math.round(ratio * 10) / 10)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const isAr = locale === "ar";

  return (
    <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-surface p-2.5 shadow-architectural dark:shadow-architectural-dark sm:p-3">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-2 pt-1 text-start">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-terracotta" />
          <span className="text-xs font-bold text-ink sm:text-sm">
            {isAr
              ? "مقارنة بصرية تفاعلية: اسحب الخط للمقارنة بعد سنوات من الاستخدام"
              : "Interactive Visual Proof: Drag to compare aged cement vs. PLASTONE"}
          </span>
        </div>
        <span className="font-tech text-[11px] font-semibold text-muted" dir="ltr">
          {Math.round(percent)}% / {Math.round(100 - percent)}%
        </span>
      </div>

      {/* Always LTR coordinate frame so pointer math & clip-path stay intuitive in both AR and EN */}
      <div
        ref={trackRef}
        dir="ltr"
        role="slider"
        tabIndex={0}
        aria-label={
          isAr
            ? "مقارنة بين بلاستون والإنترلوك الأسمنتي"
            : "Compare PLASTONE and traditional cement interlock"
        }
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={Math.round(percent)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPercent((p) => Math.max(6, p - 4));
          if (e.key === "ArrowRight") setPercent((p) => Math.min(94, p + 4));
        }}
        className="relative aspect-[16/9.4] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl bg-[#101614] touch-none"
      >
        {/* Base Layer (Right side): Aged Cement Interlock */}
        <Image
          src="/images/before-cement-cracked.jpg"
          alt={
            isAr
              ? "ممر فيلا بإنترلوك أسمنتي تقليدي متآكل ومتشقق مع بقع تمليح ورطوبة"
              : "Aged traditional grey cement interlock showing efflorescence, damp patch, and hairline cracks"
          }
          fill
          draggable={false}
          sizes="(max-width: 1024px) 100vw, 1180px"
          className="pointer-events-none object-cover"
        />

        {/* Top Clipped Layer (Left side): PLASTONE Hydrophobic Luxury Walkway */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <Image
            src="/images/after-plastone-luxury.jpg"
            alt={
              isAr
                ? "نفس الممر مرصوف بإنترلوك بلاستون السداسي المقاوم للماء بألوان الكوبالت والتيراكوتا"
                : "Luxury villa garden walkway paved with hydrophobic cobalt and terracotta PLASTONE hexagonal tiles"
            }
            fill
            draggable={false}
            sizes="(max-width: 1024px) 100vw, 1180px"
            className="object-cover"
          />
        </div>

        {/* Floating Corner Labels */}
        <div className="pointer-events-none absolute bottom-3 start-3 rounded-full border border-emerald-300/40 bg-forest/90 px-3.5 py-1.5 text-[11px] font-bold text-white shadow-lg backdrop-blur-md sm:text-xs">
          {isAr ? "PLASTONE · مقاوم للماء والكسر" : "PLASTONE · Hydrophobic & Zero Cracks"}
        </div>
        <div className="pointer-events-none absolute bottom-3 end-3 rounded-full border border-white/25 bg-black/72 px-3.5 py-1.5 text-[11px] font-semibold text-white/95 shadow-lg backdrop-blur-md sm:text-xs">
          {isAr ? "أسمنت تقليدي · تمليح ورطوبة" : "Traditional Cement · Cracks & Efflorescence"}
        </div>

        {/* Crisp Vertical Divider & Drag Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-[2.5px] -translate-x-1/2 bg-white shadow-[0_0_16px_rgba(0,0,0,0.65)]"
          style={{ left: `${percent}%` }}
        >
          <div
            className={`absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-terracotta text-white shadow-xl transition-transform ${
              dragging ? "scale-110" : "scale-100"
            }`}
          >
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </div>
    </div>
  );
}
