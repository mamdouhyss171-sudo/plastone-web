"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Locale } from "../specs";
import { DICTIONARIES, type Dictionary } from "./dictionaries";

interface LanguageContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  isRTL: boolean;
  t: Dictionary;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "plastone_locale";

export function LanguageProvider({
  initialLocale = "en",
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  // Sync <html lang dir> immediately whenever locale updates
  const applyHtmlAttributes = useCallback((next: Locale) => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    html.lang = next;
    html.dir = next === "ar" ? "rtl" : "ltr";
    html.setAttribute("data-locale", next);
  }, []);

  useEffect(() => {
    // Respect explicit route (/ar or /en) first; otherwise read stored preference on root /
    const pathname = window.location.pathname;
    if (pathname === "/ar" || pathname.startsWith("/ar/")) {
      setLocaleState("ar");
      applyHtmlAttributes("ar");
      return;
    }
    if (pathname === "/en" || pathname.startsWith("/en/")) {
      setLocaleState("en");
      applyHtmlAttributes("en");
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    if (qLang === "ar" || qLang === "en") {
      setLocaleState(qLang);
      applyHtmlAttributes(qLang);
      try {
        window.localStorage.setItem(STORAGE_KEY, qLang);
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
      return;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "en") {
        setLocaleState(saved);
        applyHtmlAttributes(saved);
        return;
      }
    } catch {
      // Ignore storage errors
    }
    applyHtmlAttributes(initialLocale);
  }, [initialLocale, applyHtmlAttributes]);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      applyHtmlAttributes(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      if (typeof window !== "undefined") {
        const hash = window.location.hash || "";
        const targetPath = next === "ar" ? "/ar" : "/en";
        if (window.location.pathname === "/ar" || window.location.pathname === "/en") {
          window.history.replaceState(null, "", `${targetPath}${hash}`);
        }
      }
    },
    [applyHtmlAttributes]
  );

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "ar" : "en");
  }, [locale, setLocale]);

  const value: LanguageContextValue = {
    locale,
    dir: locale === "ar" ? "rtl" : "ltr",
    isRTL: locale === "ar",
    t: DICTIONARIES[locale],
    setLocale,
    toggleLocale,
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
