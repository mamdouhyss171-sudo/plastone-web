"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Printer, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

interface DatasheetModalProps {
  open: boolean;
  onClose: () => void;
}

export function DatasheetModal({ open, onClose }: DatasheetModalProps) {
  const { t, dir } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const groups: Array<"mechanical" | "physical" | "sustainability"> = [
    "mechanical",
    "physical",
    "sustainability",
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="datasheet-modal-title"
          dir={dir}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            id="plastone-datasheet-printable"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-surface text-ink shadow-2xl"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface/95 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="flex items-center gap-3 text-start">
                <div className="relative h-9 w-8 shrink-0">
                  <Image
                    src="/images/plastone-logo-mark.png"
                    alt="PLASTONE"
                    fill
                    sizes="36px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <span className="font-tech block text-[10px] font-semibold tracking-widest text-terracotta">
                    {t.datasheet.docCode}
                  </span>
                  <h3
                    id="datasheet-modal-title"
                    className="text-base font-bold text-ink sm:text-lg"
                  >
                    {t.datasheet.title}
                  </h3>
                </div>
              </div>

              <div className="no-print flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-forest px-3.5 py-2 text-xs font-semibold text-white transition-all hover:brightness-110 dark:text-[#0F1115]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.datasheet.printBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.datasheet.closeBtn}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-bg text-ink hover:border-terracotta/50"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-6 p-5 text-start sm:p-7">
              <p className="text-sm text-muted">{t.datasheet.subtitle}</p>

              <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-ink">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <span>{t.datasheet.disclaimer}</span>
              </div>

              {groups.map((grp) => {
                const items = t.datasheet.rows.filter((r) => r.group === grp);
                return (
                  <div key={grp} className="overflow-hidden rounded-2xl border border-border">
                    <div className="bg-forest-soft px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-forest">
                      {t.datasheet.sections[grp]}
                    </div>
                    <div className="divide-y divide-border">
                      {items.map((row) => (
                        <div
                          key={row.param}
                          className="grid gap-1 px-4 py-3 text-xs sm:grid-cols-12 sm:items-center sm:gap-3"
                        >
                          <div className="font-medium text-ink sm:col-span-5">
                            {row.param}
                          </div>
                          <div
                            className="font-tech font-bold text-forest sm:col-span-3"
                            dir="ltr"
                          >
                            {row.plastone}
                          </div>
                          <div className="text-muted sm:col-span-4">
                            {row.standard}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

              <div className="border-t border-border pt-4 text-center text-[11px] text-muted">
                {t.datasheet.footerNote}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
