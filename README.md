# PLASTONE — Plastic. Reimagined as Stone.

Production-ready, SEO-optimized, bilingual (**Arabic RTL / English LTR**), dual-theme (**Light "Architectural Daylight" / Dark "Industrial Slate"**) Next.js 14 App Router web application for **PLASTONE** sustainable recycled-plastic interlocking paving tiles.

## Features
- **Next.js 14 App Router + TypeScript** with Server Component routes (`/`, `/en`, `/ar`), dynamic `sitemap.ts`, `robots.ts`, full OpenGraph / Twitter metadata, canonical alternates, and Schema.org `Organization` + `Product` JSON-LD.
- **Bilingual AR (RTL) / EN (LTR)** instant navbar toggle dynamically updating `<html lang dir>` using **100% Tailwind CSS logical properties** (`ms-`, `me-`, `ps-`, `pe-`, `text-start`, `text-end`, `start-`, `end-`).
- **Dual Theme System (`next-themes`)** with custom CSS variables and zero hydration flicker.
- **Authentic Brand Assets** extracted directly from the official PLASTONE presentation deck (`public/images/`).
- **GPU-Accelerated Framer Motion** (60fps, zero heavy WebGL):
  1. Sticky Glassmorphic Navbar (`AR | EN`, Sun/Moon theme toggle, Sample CTA)
  2. Dual-Track Hero (B2B & B2C direct entry CTAs + floating engineering badges)
  3. 3-Step Apple-Style Scrollytelling ("From Waste to Load-Bearing") + 4-stage lifecycle
  4. Interactive B2B / B2C Segmented Switcher (with printable/downloadable Technical Datasheet & real Tile Color/Pattern previewer)
  5. Stripe-Style Interactive Comparison ("Plastone vs. Traditional Cement Interlock")
  6. Dual-Mode Project & Impact Calculator (`50 m² – 10,000 m²`, live counters, plastic bottles diverted, tons saved, dynamic quote CTA)
  7. Vision, Mission & 6 Core Values + Conversion Footer & Sample Request Form with direct WhatsApp integration.

## Quick Start (Local Development)

Requires **Node.js 18.17+** (or Node.js 20 LTS):

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) (or `/en`, `/ar`).

### Instant Zero-Install Preview
Open `preview.html` directly in any modern browser (Chrome, Edge, Safari) to preview all visuals, animations, Arabic/English RTL mirroring, Light/Dark themes, comparison bars, and calculator immediately without installing Node.js.

## Deploy to Vercel
1. Push this directory to GitHub / GitLab / Bitbucket.
2. Import the repository in [Vercel](https://vercel.com).
3. Optionally set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` and `NEXT_PUBLIC_WHATSAPP_NUMBER=201000000000`.
4. Deploy — Next.js App Router, `sitemap.xml`, `robots.txt`, and image optimization work out of the box.

## Engineering Data Note
Placeholder engineering specifications and cost ranges are marked with `// TODO: Replace with verified lab data` inside `lib/specs.ts` and `lib/i18n/dictionaries.ts`. Update them with certified laboratory test reports before commercial publication.
