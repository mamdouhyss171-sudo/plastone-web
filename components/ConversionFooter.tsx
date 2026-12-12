"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Send,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { SITE_CONFIG, type AudienceTrack } from "@/lib/specs";
import type { QuoteDraft } from "./ProjectCalculator";
import { SocialIcon, type SocialKey } from "./SocialIcons";

interface ConversionFooterProps {
  selectedTrack: AudienceTrack;
  quoteDraft: QuoteDraft | null;
  onClearQuoteDraft: () => void;
}

export function ConversionFooter({
  selectedTrack,
  quoteDraft,
  onClearQuoteDraft,
}: ConversionFooterProps) {
  const { locale, t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [track, setTrack] = useState<AudienceTrack>(selectedTrack);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setTrack(selectedTrack);
  }, [selectedTrack]);

  const buildOrderMessage = (refCode?: string) => {
    const trackLabel = track === "b2b" ? "B2B (Project/Developer)" : "B2C (Home/Garden)";
    const quoteLine = quoteDraft
      ? locale === "ar"
        ? `\nالمساحة: ${quoteDraft.area.toLocaleString("en-US")} م² (${quoteDraft.usage === "driveway" ? "60 مم - سيارات" : "40 مم - حدائق وممرات"})`
        : `\nArea: ${quoteDraft.area.toLocaleString("en-US")} m² (${quoteDraft.usage === "driveway" ? "60 mm Heavy Driveway" : "40 mm Garden/Walkway"})`
      : "";
    return locale === "ar"
      ? `مرحبًا فريق PLASTONE 👋\nأرغب في طلب صندوق عينات / عرض سعر.${refCode ? `\nرقم الطلب: ${refCode}` : ""}${name.trim() ? `\nالاسم: ${name.trim()}` : ""}${phone.trim() ? `\nالهاتف: ${phone.trim()}` : ""}\nالفئة: ${trackLabel}${quoteLine}`
      : `Hello PLASTONE team 👋\nI would like to order a physical sample box / quotation.${refCode ? `\nRef: ${refCode}` : ""}${name.trim() ? `\nName: ${name.trim()}` : ""}${phone.trim() ? `\nPhone: ${phone.trim()}` : ""}\nTrack: ${trackLabel}${quoteLine}`;
  };

  const buildWhatsappHref = (refCode?: string) =>
    `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(buildOrderMessage(refCode))}`;

  const buildEmailHref = (refCode?: string) => {
    const subject =
      locale === "ar"
        ? `طلب عينات / عرض سعر PLASTONE${refCode ? ` (${refCode})` : ""}`
        : `PLASTONE Sample Box / Order Request${refCode ? ` (${refCode})` : ""}`;
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildOrderMessage(refCode))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError(t.footer.form.errName);
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8) {
      setError(t.footer.form.errPhone);
      return;
    }
    setError(null);
    const code = `PS-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setSubmittedRef(code);
  };

  return (
    <footer
      id="sample-form"
      className="scroll-mt-16 border-t border-border bg-surface pt-20 pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sample Box Conversion Banner */}
        <div className="grid gap-10 overflow-hidden rounded-3xl border border-border bg-bg p-6 shadow-architectural dark:shadow-architectural-dark sm:p-10 lg:grid-cols-12 lg:p-12">
          {/* Pitch & Box Contents */}
          <div className="flex flex-col justify-between text-start lg:col-span-6">
            <div>
              <span className="font-tech inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest">
                <Package className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.footer.eyebrow}</span>
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {t.footer.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {t.footer.subtitle}
              </p>

              <div className="mt-7">
                <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
                  {t.footer.boxIncludesTitle}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {t.footer.boxIncludes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Real Material-Bank Sample Box Visual */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface p-1.5 shadow-sm">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
                <Image
                  src="/images/sample-box-real.jpg"
                  alt={
                    locale === "ar"
                      ? "صندوق عينات بلاستون الفعلي يحتوي على عينات بلاط الإنترلوك السداسي والمتشابك"
                      : "PLASTONE architectural sample box holding cobalt hex, terracotta hex, and sage terrazzo puzzle paver samples"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* 3-Field Sample Request Form + Direct WhatsApp */}
          <div className="rounded-2xl border border-border bg-surface p-6 text-start shadow-sm sm:p-8 lg:col-span-6">
            <AnimatePresence mode="wait">
              {submittedRef ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full flex-col items-start justify-center py-6"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-soft text-forest">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-ink">
                    {t.footer.form.successTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t.footer.form.successBody}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-border bg-bg px-3.5 py-2 text-xs">
                    <span className="text-muted">{t.footer.form.refLabel}:</span>
                    <span
                      className="font-tech font-bold text-forest"
                      dir="ltr"
                    >
                      {submittedRef}
                    </span>
                  </div>

                  <div className="mt-6 flex w-full flex-col gap-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <a
                        href={buildWhatsappHref(submittedRef)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-[#0F1115] transition-all hover:brightness-105"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t.footer.form.whatsappAfter}</span>
                      </a>
                      <a
                        href={buildEmailHref(submittedRef)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white transition-all hover:brightness-110 dark:text-[#0F1115]"
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {locale === "ar" ? "إرسال عبر الإيميل" : "Send via Email"}
                        </span>
                      </a>
                    </div>
                    <div
                      className="font-tech flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-bg px-3.5 py-2 text-[11px] text-muted"
                      dir="ltr"
                    >
                      <span>WhatsApp / Tel: {SITE_CONFIG.phoneDisplay}</span>
                      <span>{SITE_CONFIG.contactEmail}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setName("");
                        setPhone("");
                      }}
                      className="w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-xs font-semibold text-ink hover:border-terracotta"
                    >
                      {t.footer.form.sendAnother}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Optional pre-filled calculator badge */}
                  {quoteDraft && (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-forest/30 bg-forest-soft px-3.5 py-2.5 text-xs text-forest">
                      <span>
                        <strong>{t.footer.form.projectBadgePrefix}</strong>{" "}
                        <span className="font-tech font-bold" dir="ltr">
                          {quoteDraft.area.toLocaleString("en-US")} m²
                        </span>{" "}
                        (
                        {quoteDraft.usage === "driveway" ? "60 mm" : "40 mm"})
                      </span>
                      <button
                        type="button"
                        onClick={onClearQuoteDraft}
                        aria-label={t.footer.form.clearProject}
                        className="rounded-md p-1 hover:bg-forest/15"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {/* Field 1: Name */}
                  <div>
                    <label
                      htmlFor="sample-name"
                      className="block text-xs font-bold text-ink"
                    >
                      {t.footer.form.nameLabel}
                    </label>
                    <input
                      id="sample-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.footer.form.namePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted/65 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                    />
                  </div>

                  {/* Field 2: WhatsApp / Phone */}
                  <div>
                    <label
                      htmlFor="sample-phone"
                      className="block text-xs font-bold text-ink"
                    >
                      {t.footer.form.phoneLabel}
                    </label>
                    <input
                      id="sample-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.footer.form.phonePlaceholder}
                      className="font-tech mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-3 text-start text-sm text-ink placeholder:text-muted/65 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                    />
                  </div>

                  {/* Field 3: Track (B2B or B2C) */}
                  <fieldset>
                    <legend className="block text-xs font-bold text-ink">
                      {t.footer.form.trackLabel}
                    </legend>
                    <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                      {(["b2b", "b2c"] as const).map((option) => {
                        const checked = track === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setTrack(option)}
                            aria-pressed={checked}
                            className={`rounded-xl border px-3.5 py-3 text-start text-xs font-semibold transition-all ${
                              checked
                                ? option === "b2b"
                                  ? "border-forest bg-forest-soft text-forest ring-2 ring-forest/20"
                                  : "border-terracotta bg-terracotta-soft text-terracotta ring-2 ring-terracotta/20"
                                : "border-border bg-bg text-muted hover:text-ink"
                            }`}
                          >
                            {option === "b2b"
                              ? t.footer.form.trackB2B
                              : t.footer.form.trackB2C}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {error && (
                    <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">
                      {error}
                    </p>
                  )}

                  {/* Submit + Direct WhatsApp & Email */}
                  <div className="space-y-2.5 pt-1">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:brightness-110 active:scale-[0.99]"
                    >
                      <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                      <span>{t.footer.form.submitBtn}</span>
                    </button>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <a
                        href={buildWhatsappHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest/35 bg-forest-soft px-4 py-3 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-white dark:hover:text-[#0F1115]"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {locale === "ar"
                            ? `واتساب (${SITE_CONFIG.phoneDisplay})`
                            : `WhatsApp (${SITE_CONFIG.phoneDisplay})`}
                        </span>
                      </a>
                      <a
                        href={buildEmailHref()}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg px-4 py-3 text-xs font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                        <span>
                          {locale === "ar"
                            ? "إرسال الطلب بالإيميل"
                            : "Order via Email"}
                        </span>
                      </a>
                    </div>
                  </div>

                  <p className="text-[11px] leading-relaxed text-muted">
                    {t.footer.form.privacyNote}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Dedicated Find Us / Contact Us Social Hub */}
        <div
          id="contact"
          className="mt-12 scroll-mt-24 rounded-3xl border border-border bg-bg p-6 text-start sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                {locale === "ar" ? "تواصل معنا · تابعنا" : "FIND US · CONTACT US"}
              </span>
              <h3 className="mt-1.5 text-xl font-bold text-ink sm:text-2xl">
                {locale === "ar"
                  ? "حسابات PLASTONE الرسمية"
                  : "Connect with PLASTONE everywhere"}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`tel:${SITE_CONFIG.phoneE164}`}
                className="font-tech inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-forest hover:text-forest"
                dir="ltr"
              >
                <Phone className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-tech inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                dir="ltr"
              >
                <Mail className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.socials.map((soc) => (
              <a
                key={soc.key}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-forest hover:shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-forest-soft text-forest transition-colors group-hover:bg-forest group-hover:text-white dark:group-hover:text-[#0F1115]">
                    <SocialIcon name={soc.key as SocialKey} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-ink">
                      {soc.name}
                    </div>
                    <div
                      className="font-tech truncate text-[10px] text-muted"
                      dir="ltr"
                    >
                      {soc.handle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-forest rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            ))}

            <a
              href={buildWhatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-emerald-500 hover:bg-[#25D366] hover:text-[#0F1115]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-[#0F1115]">
                  <SocialIcon name="whatsapp" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold">WhatsApp</div>
                  <div className="font-tech truncate text-[10px] opacity-85" dir="ltr">
                    {SITE_CONFIG.phoneDisplay}
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Bottom Architectural Footer Bar */}
        <div className="mt-14 grid gap-8 border-t border-border pt-10 text-start md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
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
                <div className="font-heading text-base font-bold tracking-[0.08em] text-forest">
                  {t.brand.name}
                </div>
                <div className="text-xs text-muted">{t.brand.tagline}</div>
              </div>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
              <span>{t.footer.locationLabel}</span>
            </p>
            <p className="mt-3 text-[11px] leading-relaxed text-muted/85">
              {t.footer.disclaimer}
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
              {t.footer.navTitle}
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-muted">
              <li>
                <a href="#process" className="hover:text-terracotta">
                  {t.nav.process}
                </a>
              </li>
              <li>
                <a href="#audience-tracks" className="hover:text-terracotta">
                  {t.nav.solutions}
                </a>
              </li>
              <li>
                <a href="#comparison" className="hover:text-terracotta">
                  {t.nav.compare}
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-terracotta">
                  {t.nav.calculator}
                </a>
              </li>
              <li>
                <a href="#values" className="hover:text-terracotta">
                  {t.nav.values}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
              {t.footer.connectTitle}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {SITE_CONFIG.socials.map((soc) => (
                <a
                  key={soc.key}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-forest hover:text-forest"
                >
                  {soc.name}
                </a>
              ))}
            </div>
            <div className="font-tech mt-4 flex flex-col gap-1.5 text-xs text-muted" dir="ltr">
              <a
                href={`tel:${SITE_CONFIG.phoneE164}`}
                className="inline-flex items-center gap-1.5 hover:text-forest"
              >
                <Phone className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-1.5 hover:text-terracotta"
              >
                <Mail className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-[11px] text-muted">
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
          <span className="font-tech" dir="ltr">
            EN / AR · RTL Ready
          </span>
        </div>
      </div>
    </footer>
  );
}
