# Diwakar Nagar Portfolio

Interactive, motion-driven developer portfolio for **Diwakar Nagar** built with React 19, Vite, GSAP ScrollTrigger, Lenis, and Motion.

## Overview

- **Multi-Route Architecture**: Client-side routing for `/` (Home), `/work` (Work Archive), `/about` (Story, Off the Clock filmstrip, and Milestones), and `/contact` (Email and direct WhatsApp inquiry).
- **Choreographed Motion**: Preloader reveal on `/`, 3D-perspective `clip-path` page transitions with Motion, Lenis smooth wheel scrolling synced to `gsap.ticker`, parallax columns, and `prefers-reduced-motion` support throughout.
- **Selected Work & Modal**: 5-column desktop parallax masonry featuring 12 projects in [portfolioData.js](src/data/portfolioData.js), paired with [WorkModal.jsx](src/components/WorkModal.jsx) for keyboard/button cycling, clickable previews, and project inquiry handoff to `/contact`.
- **Worked With & Certifications Bento Grids**: Asymmetric 3-column bento grids for partner logos (`mask-image` accent hover) and 8 WebP credentials in `public/Certificates/` (grayscale by default, full color on hover/focus, click-to-inspect modal rendered via `createPortal`).
- **Off the Clock Filmstrip**: Continuous right-to-left ticker with pointer drag-to-browse support and hover deceleration on `/about`.

## Project Structure

```text
public/
  brand/          # Favicon, personal emblem, hero & about portraits (.webp)
  Certificates/   # Verified internship, NPTEL, AWS, GCP, DSA & Python certificates (.webp)
  docs/           # Downloadable resume PDF (Diwakar-Resume.pdf)
  images/         # Editorial photography for About & project tiles (.webp)
  logo/           # Partner & institution marks for Worked With (.webp)
  projects/       # Custom project showcase artwork (.webp)
src/
  components/     # Footer, Icons, MenuDrawer, Preloader, WordmarkSvg, WorkModal
  data/           # Centralized content & asset manifest (portfolioData.js)
  pages/          # Dedicated route views (WorkPage, AboutPage, ContactPage)
  sections/       # Homepage bands (Hero, Work, About, Services, Clients, Certifications, Values)
  styles/         # Design tokens, layout rules, and responsive breakpoints (index.css)
  App.jsx         # Route shell, Lenis smooth scroll & transition coordinator
  main.jsx        # Application entry point
```

## Tech Stack

- **Core**: React 19 (`react`, `react-dom`), Vite 8 (`vite`, `@vitejs/plugin-react`)
- **Motion & Scroll**: GSAP (`gsap` + `ScrollTrigger`), Lenis (`lenis`), Motion (`motion`)
- **UI & Telemetry**: Lucide Icons (`lucide-react`), Vercel Analytics (`@vercel/analytics`), Vercel Speed Insights (`@vercel/speed-insights`)

## Local Development

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Available scripts:

```bash
npm run dev       # Start local Vite dev server
npm run lint      # Run ESLint across the repository
npm run build     # Build optimized production bundle to dist/
npm run preview   # Preview the built production bundle locally
```

## License

**All Rights Reserved.** Copyright (c) 2026 Diwakar Nagar.

No one is permitted to copy, modify, redistribute, or deploy any source code, design, copy, or assets from this repository without explicit prior written permission. See [LICENSE.md](LICENSE.md) for full terms and enforcement details.
