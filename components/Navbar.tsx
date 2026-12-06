"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

interface NavbarProps {
  onRequestSample: () => void;
}

export function Navbar({ onRequestSample }: NavbarProps) {
  const { locale, setLocale, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#process", label: t.nav.process },
    { href: "#audience-tracks", label: t.nav.solutions },
    { href: "#comparison", label: t.nav.compare },
    { href: "#calculator", label: t.nav.calculator },
    { href: "#values", label: t.nav.values },
    { href: "#faq", label: locale === "ar" ? "الأسئلة" : "FAQ" },
    { href: "#contact", label: locale === "ar" ? "تواصل" : "Find Us" },
  ];

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-bg/90 text-ink backdrop-blur-xl"
          : "border-b border-white/15 bg-gradient-to-b from-black/55 to-transparent text-[#F6F4EF]"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12"
      >
        {/* Official PLASTONE Logo */}
        <a href="#top" className="group flex shrink-0 items-center gap-3">
          <div className="relative h-9 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/plastone-logo-mark.png"
              alt="PLASTONE Logo"
              fill
              sizes="36px"
              priority
              className="object-contain"
            />
          </div>
          <div className="flex flex-col text-start">
            <span className="font-heading text-[15px] font-bold leading-none tracking-[0.2em]">
              {t.brand.name}
            </span>
            <span className="mt-1 hidden text-[10px] leading-none opacity-70 sm:block">
              {t.brand.tagline}
            </span>
          </div>
        </a>

        {/* Minimal Architectural Underline Links */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline py-1 text-[13px] font-medium opacity-80 transition-opacity hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label={t.nav.switchLang}
            className={`inline-flex overflow-hidden rounded-[2px] border text-[11px] font-semibold ${
              scrolled ? "border-border" : "border-white/25"
            }`}
          >
            {(["ar", "en"] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={active}
                  className={`px-2.5 py-1.5 uppercase transition-colors ${
                    active
                      ? scrolled
                        ? "bg-ink text-bg"
                        : "bg-[#F6F4EF] text-[#0E1512]"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={t.nav.toggleTheme}
            className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded-[2px] border opacity-85 transition-opacity hover:opacity-100 ${
              scrolled ? "border-border" : "border-white/25"
            }`}
          >
            {mounted ? (
              isDark ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )
            ) : (
              <span className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onRequestSample}
            className={`hidden rounded-[2px] px-4 py-2 text-xs font-semibold tracking-wide transition-colors hover:bg-terracotta hover:text-white sm:inline-flex ${
              scrolled
                ? "bg-ink text-bg"
                : "bg-[#F6F4EF] text-[#111417]"
            }`}
          >
            {t.nav.requestSample}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded-[2px] border lg:hidden ${
              scrolled ? "border-border" : "border-white/25"
            }`}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-bg text-ink lg:hidden"
          >
            <div className="mx-auto flex max-w-[1380px] flex-col px-5 py-4 sm:px-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border py-3 text-start text-sm font-medium"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onRequestSample();
                }}
                className="mt-4 w-full rounded-[2px] bg-terracotta py-3 text-sm font-semibold text-white"
              >
                {t.nav.requestSample}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
