"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Check, Cpu } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

interface StepCardProps {
  index: number;
  isActive: boolean;
  onActivate: (index: number) => void;
  prefix: string;
  step: {
    number: string;
    tag: string;
    title: string;
    description: string;
    metricLabel: string;
    metricValue: string;
    image: string;
    imageAlt: string;
    bullets: string[];
  };
}

function StepCard({
  index,
  isActive,
  onActivate,
  prefix,
  step,
}: StepCardProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-38% 0px -38% 0px" });

  useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  return (
    <article
      ref={ref}
      onClick={() => onActivate(index)}
      className={`cursor-pointer border-t py-8 text-start transition-all duration-300 last:border-b last:border-white/12 ${
        isActive
          ? "border-terracotta opacity-100"
          : "border-white/12 opacity-40 hover:opacity-75"
      }`}
    >
      <div className="font-tech flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold text-terracotta">
          {prefix} <span dir="ltr">{step.number} / 03</span> · {step.tag}
        </span>
        <span className="font-semibold text-emerald-400" dir="ltr">
          {step.metricValue}
        </span>
      </div>

      <h3 className="mt-3.5 text-xl font-semibold text-[#F6F4EF] sm:text-2xl">
        {step.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
        {step.description}
      </p>

      <ul className="mt-5 space-y-2">
        {step.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2.5 text-sm text-white/85"
          >
            <Check
              className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-400"
              aria-hidden="true"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Mobile inline image preview */}
      <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-white/12 lg:hidden">
        <Image
          src={step.image}
          alt={step.imageAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="mt-5 flex items-center justify-between pt-3 text-xs text-white/55">
        <span>{step.metricLabel}</span>
        <span className="font-tech font-semibold text-emerald-400" dir="ltr">
          {step.metricValue}
        </span>
      </div>
    </article>
  );
}

/** Lightweight GPU-accelerated SVG telemetry overlays per scrollytelling step */
function StepSvgDiagram({ activeStep }: { activeStep: number }) {
  if (activeStep === 0) {
    return (
      <svg viewBox="0 0 220 90" className="h-20 w-full" fill="none" aria-hidden="true">
        <motion.path
          d="M25 18 H195"
          stroke="currentColor"
          strokeWidth="3"
          className="text-terracotta"
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M110 4 V18 M104 12 L110 18 L116 12"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-terracotta"
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="36"
          y="46"
          width="148"
          height="26"
          rx="6"
          className="fill-emerald-400/25 stroke-emerald-300"
          strokeWidth="2"
          animate={{ scaleY: [1, 0.72, 1] }}
          style={{ transformOrigin: "110px 72px" }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <line x1="20" y1="74" x2="200" y2="74" stroke="white" strokeOpacity="0.5" strokeWidth="2" />
      </svg>
    );
  }

  if (activeStep === 1) {
    return (
      <svg viewBox="0 0 220 90" className="h-20 w-full" fill="none" aria-hidden="true">
        {/* Three interlocking hexagons sharing load vectors */}
        <polygon
          points="70,22 92,35 92,60 70,73 48,60 48,35"
          className="fill-white/10 stroke-white/70"
          strokeWidth="1.8"
        />
        <polygon
          points="110,22 132,35 132,60 110,73 88,60 88,35"
          className="fill-terracotta/30 stroke-terracotta"
          strokeWidth="2.2"
        />
        <polygon
          points="150,22 172,35 172,60 150,73 128,60 128,35"
          className="fill-white/10 stroke-white/70"
          strokeWidth="1.8"
        />
        {/* Animated vertical load arrow */}
        <motion.path
          d="M110 4 V24 M104 18 L110 24 L116 18"
          className="stroke-emerald-300"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Lateral shear arrows */}
        <motion.path
          d="M95 47 H74 M80 42 L74 47 L80 52 M125 47 H146 M140 42 L146 47 L140 52"
          className="stroke-emerald-300"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 90" className="h-20 w-full" fill="none" aria-hidden="true">
      {/* Water droplet bouncing off hydrophobic surface */}
      <motion.circle
        cx="72"
        cy="26"
        r="6"
        className="fill-sky-300"
        animate={{ cy: [18, 44, 24], cx: [72, 72, 54], opacity: [0.9, 1, 0] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.circle
        cx="148"
        cy="24"
        r="5"
        className="fill-amber-300"
        animate={{ scale: [1, 1.35, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <path
        d="M28 54 H192"
        className="stroke-emerald-300"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect
        x="34"
        y="58"
        width="152"
        height="18"
        rx="4"
        className="fill-emerald-400/20 stroke-white/50"
        strokeWidth="1.5"
      />
      <text
        x="110"
        y="71"
        textAnchor="middle"
        className="fill-white text-[9px] font-semibold"
        style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
      >
        HYDROPHOBIC · 0.2% MAX
      </text>
    </svg>
  );
}

export function ScrollytellingSection() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const current = t.scrolly.steps[activeStep] ?? t.scrolly.steps[0];

  return (
    <section
      id="process"
      className="relative scroll-mt-20 border-b border-white/12 bg-[#0E1512] py-20 text-[#F2F3F5] sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="font-tech mb-12 flex items-center justify-between border-b border-white/12 pb-4 text-[11px] uppercase tracking-[0.16em] text-white/55">
          <span>
            <strong className="text-terracotta">02</strong> / {t.scrolly.eyebrow}
          </span>
          <span>70 / 15 / 15 · 510.2 kN</span>
        </div>

        {/* Section Header */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="text-start lg:col-span-7">
            <h2 className="text-3xl font-semibold tracking-tight text-[#F6F4EF] sm:text-5xl">
              {t.scrolly.title}
            </h2>
          </div>
          <div className="text-start lg:col-span-5">
            <p className="text-sm leading-relaxed text-white/65 sm:text-base">
              {t.scrolly.subtitle}
            </p>
          </div>
        </div>

        {/* Sticky Visual + 3 Scrolling Steps */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Desktop Sticky Visual Panel */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
            <div className="overflow-hidden rounded-[3px] border border-white/15 bg-[#090E0C]">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#090E0C]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.number}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={current.image}
                      alt={current.imageAlt}
                      fill
                      sizes="560px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20"
                />

                {/* Top Progress Indicators */}
                <div className="absolute inset-x-5 top-5 flex items-center gap-2">
                  {t.scrolly.steps.map((s, idx) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-label={`${t.scrolly.stepPrefix} ${s.number}: ${s.title}`}
                      className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25"
                    >
                      <motion.div
                        className="h-full rounded-full bg-terracotta"
                        initial={false}
                        animate={{
                          width: idx <= activeStep ? "100%" : "0%",
                        }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                      />
                    </button>
                  ))}
                </div>

                {/* Bottom Animated Engineering SVG Overlay */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-black/55 p-4 text-white backdrop-blur-md">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-tech text-[11px] font-semibold tracking-wider text-emerald-300">
                      {t.scrolly.stepPrefix} {current.number} · {current.tag}
                    </span>
                    <span
                      className="font-tech rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold"
                      dir="ltr"
                    >
                      {current.metricValue}
                    </span>
                  </div>
                  <div className="mt-2">
                    <StepSvgDiagram activeStep={activeStep} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Scrolling Step Cards */}
          <div className="space-y-6 lg:col-span-6 lg:space-y-12">
            {t.scrolly.steps.map((step, idx) => (
              <StepCard
                key={step.number}
                index={idx}
                isActive={idx === activeStep}
                onActivate={setActiveStep}
                prefix={t.scrolly.stepPrefix}
                step={step}
              />
            ))}
          </div>
        </div>

        {/* Official PLASTONE 4-Stage Lifecycle Strip (from Slide 6) */}
        <div className="mt-20 pt-2">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5">
            <h3 className="font-tech text-start text-xs uppercase tracking-[0.14em] text-white/60">
              {t.scrolly.lifecycleTitle}
            </h3>
            <div className="inline-flex items-center gap-2 text-[11px] font-medium text-emerald-400">
              <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.scrolly.roadmapBadge}: {t.scrolly.roadmapText}</span>
            </div>
          </div>

          <div className="grid border-t border-white/12 sm:grid-cols-2 lg:grid-cols-4">
            {t.scrolly.lifecycle.map((stage, idx) => (
              <div
                key={stage.num}
                className={`border-b border-white/12 py-6 text-start lg:border-b-0 ${
                  idx < 3 ? "lg:border-e lg:border-white/12 lg:pe-6" : ""
                } ${idx > 0 ? "lg:ps-6" : ""}`}
              >
                <span
                  className="font-tech text-[11px] font-semibold text-terracotta"
                  dir="ltr"
                >
                  {stage.num}
                </span>
                <div className="mt-2 text-base font-semibold text-[#F6F4EF]">
                  {stage.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
