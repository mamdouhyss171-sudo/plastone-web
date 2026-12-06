"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { AudienceTrack } from "@/lib/specs";

interface HeroSectionProps {
  onSelectTrack: (track: AudienceTrack) => void;
}

const SCENES = [
  {
    id: "courtyard",
    src: "/images/hero-cinematic-wide.jpg",
    labelEn: "01 / Villa Courtyard",
    labelAr: "01 / ساحة فيلا",
    altEn:
      "Minimalist Egyptian luxury villa courtyard at blue hour paved with beveled slate-cobalt and terracotta PLASTONE hexagonal tiles",
    altAr:
      "ساحة فيلا مصرية عصرية مرصوفة ببلاط بلاستون السداسي بلوني الأزرق الأردوازي والتيراكوتا",
  },
  {
    id: "plaza",
    src: "/images/commercial-plaza-wide.jpg",
    labelEn: "02 / Business Plaza",
    labelAr: "02 / بلازا تجارية",
    altEn:
      "Contemporary commercial business-park plaza paved with speckled sage and sand terrazzo PLASTONE puzzle pavers",
    altAr:
      "ساحة مشروع تجاري حديث مرصوفة ببلاط بلاستون المتشابك بحبيبات التيرازو الخضراء والرملية",
  },
  {
    id: "macro",
    src: "/images/hero-editorial.jpg",
    labelEn: "03 / Material Study",
    labelAr: "03 / دراسة الخامة",
    altEn:
      "Natural-light close-up of beveled cobalt ocean-blue and terracotta crimson marbled hexagonal PLASTONE interlocking stones",
    altAr:
      "لقطة مقربة في ضوء الشمس الطبيعي لبلاط بلاستون السداسي بلوني الكوبالت والتيراكوتا",
  },
] as const;

const CYCLE_MS = 6200;

export function HeroSection({ onSelectTrack }: HeroSectionProps) {
  const { locale, t } = useLanguage();
  const [sceneIdx, setSceneIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % SCENES.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  const isAr = locale === "ar";
  const current = SCENES[sceneIdx];

  const ledgerItems = isAr
    ? [
        { val: "510.2 kN", lbl: "قراءة جهاز الضغط ADR Touch SOLO" },
        { val: "70 / 15 / 15", lbl: "بلاستيك · سيراميك مطحون · رمل" },
        { val: "< 0.2%", lbl: "امتصاص المياه المستهدف*" },
        { val: "−40%", lbl: "أخف من الأسمنت التقليدي*" },
      ]
    : [
        { val: "510.2 kN", lbl: "ADR Touch SOLO test readout" },
        { val: "70 / 15 / 15", lbl: "Plastic · Crushed Ceramic · Sand" },
        { val: "< 0.2%", lbl: "Target water absorption*" },
        { val: "−40%", lbl: "Lighter than cement interlock*" },
      ];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#0B100D] pt-28 text-[#F6F4EF]"
    >
      {/* Full-Bleed Architectural Background with Parallax & Slow Ken Burns */}
      <motion.div
        style={{ y: mediaY }}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.05, ease: "easeInOut" },
              scale: { duration: 6.5, ease: [0.16, 1, 0.3, 1] },
            }}
            className="absolute inset-0"
          >
            <Image
              src={current.src}
              alt={isAr ? current.altAr : current.altEn}
              fill
              priority={sceneIdx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Refined Architectural Directional Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090D0B]/60 via-[#090D0B]/25 to-[#090D0B]/92"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090D0B]/48 via-transparent to-transparent rtl:bg-gradient-to-l"
      />

      {/* Monumental Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pb-10 sm:px-8 sm:pb-14 lg:px-12">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="text-start lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-tech mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#F6F4EF]/80"
            >
              <span className="h-px w-7 bg-terracotta" />
              <span>{t.hero.eyebrow}</span>
            </motion.div>

            <h1 className="max-w-[17ch] text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F6F4EF] sm:text-6xl lg:text-[4.8rem] rtl:leading-[1.18] rtl:font-bold">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  {t.hero.headlineStart}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[#E9A183]"
                >
                  {t.hero.headlineAccent}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  {t.hero.headlineEnd}
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="text-start lg:col-span-5"
          >
            <p className="max-w-md text-sm font-light leading-relaxed text-[#F6F4EF]/82 sm:text-base">
              {t.hero.subheadline}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectTrack("b2b")}
                className="group inline-flex items-center gap-2.5 rounded-[2px] bg-[#F6F4EF] px-6 py-3.5 text-xs font-semibold tracking-wide text-[#111417] transition-all hover:bg-terracotta hover:text-white sm:text-sm"
              >
                <span>{t.hero.ctaB2B}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onSelectTrack("b2c")}
                className="inline-flex items-center gap-2 rounded-[2px] border border-white/40 bg-white/5 px-6 py-3.5 text-xs font-semibold tracking-wide text-[#F6F4EF] backdrop-blur-md transition-colors hover:border-white hover:bg-white/15 sm:text-sm"
              >
                <span>{t.hero.ctaB2C}</span>
              </button>
            </div>

            {/* Minimal Filmstrip Scene Switcher */}
            <div className="mt-7 flex flex-wrap gap-5 border-t border-white/15 pt-3.5">
              {SCENES.map((sc, idx) => {
                const active = idx === sceneIdx;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSceneIdx(idx)}
                    aria-pressed={active}
                    className={`font-tech relative pb-1.5 text-[11px] transition-opacity ${
                      active ? "opacity-100" : "opacity-50 hover:opacity-85"
                    }`}
                  >
                    <span>{isAr ? sc.labelAr : sc.labelEn}</span>
                    {active && (
                      <motion.span
                        key={`line-${sceneIdx}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-terracotta rtl:origin-right"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hairline Architectural Telemetry Ledger */}
      <div className="relative z-10 border-t border-white/15 bg-[#090D0B]/35 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1380px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">
          {ledgerItems.map((item, idx) => (
            <div
              key={item.val}
              className={`py-4 text-start sm:py-5 ${
                idx < 3 ? "lg:border-e lg:border-white/12 lg:pe-6" : ""
              } ${idx > 0 ? "lg:ps-6" : ""} ${
                idx % 2 === 0 ? "border-e border-white/12 pe-4 lg:border-e" : "ps-4 lg:ps-6"
              } ${idx < 2 ? "border-b border-white/12 lg:border-b-0" : ""}`}
            >
              <div className="font-tech text-lg font-medium text-[#F6F4EF] sm:text-xl" dir="ltr">
                {item.val}
              </div>
              <div className="mt-0.5 text-[11px] text-[#F6F4EF]/65">
                {item.lbl}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
