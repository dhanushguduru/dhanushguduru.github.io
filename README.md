<div align="center">

# Dhanush Guduru — Robotics, CAD & Software Lab

**Personal engineering portfolio, technical blog, open-source hardware archive, and MuJoCo WebAssembly simulation hub.**

[![Live Site](https://img.shields.io/badge/Live-dhanushguduru.github.io-0ea5e9?style=for-the-badge)](https://dhanushguduru.github.io/)
[![Deploy Pages](https://github.com/dhanushguduru/dhanushguduru.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/dhanushguduru/dhanushguduru.github.io/actions/workflows/deploy.yml)
[![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript&logoColor=fff)](https://www.typescriptlang.org/)
[![Vite 6](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=fff)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=flat-square)](LICENSE)

</div>

---

## Overview

This repository powers **[dhanushguduru.github.io](https://dhanushguduru.github.io/)**, showcasing open-source robotics builds, CAD/DFM methodology, firmware architecture notes, and direct launchers for client-side MuJoCo WebAssembly simulators.

### Key Capabilities

- **Dual Precision Theme** — Dark Telemetry Lab & Light Technical Journal modes persisted via `localStorage` with zero-flash initial hydration.
- **Global Command Palette (`Ctrl+K` / `⌘K`)** — Instant keyboard navigation across projects, technical articles, live MuJoCo simulators, and theme actions.
- **Interactive Live Physics Workbench** — Hero showcase switching live between the **ESP32 Self-Balancing Robot**, **8520 Micro Quadcopter**, and **MicroRover-4WD** with verified MuJoCo rollouts.
- **Technical Blog Reader** — Sticky desktop Table of Contents, scroll reading-progress bar, copyable code blocks, specification callouts, and structured comparison tables.
- **Zero-Config GitHub Pages CI/CD** — Automated typechecking, production bundling, SPA `404.html` fallback generation, and deployment via GitHub Actions.

---

## Repository Structure

```text
dhanushguduru.github.io/
├── .github/workflows/
│   ├── ci.yml                  # PR TypeScript & Vite build verification
│   └── deploy.yml              # GitHub Pages production build & deployment
├── public/
│   ├── favicon.svg             # Geometric DG // LAB mark
│   ├── robots.txt
│   ├── site.webmanifest
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── CommandPalette.tsx  # Ctrl+K / Cmd+K quick navigation modal
│   │   ├── Footer.tsx          # Multi-column lab footer
│   │   ├── Navbar.tsx          # Sticky header + mobile drawer + theme toggle
│   │   ├── ProjectCard.tsx     # Reusable hardware/software build card
│   │   └── ThemeContext.tsx    # Dark/light state provider
│   ├── data/
│   │   ├── posts.ts            # Technical blog articles & engineering tables
│   │   ├── projects.ts         # Hardware/software project specs, BOM & verification
│   │   └── site.ts             # Profile metadata, pipeline stages & stack matrix
│   ├── pages/
│   │   ├── AboutPage.tsx
│   │   ├── BlogPage.tsx
│   │   ├── BlogPostPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   ├── ProjectsPage.tsx
│   │   └── SimulationsPage.tsx
│   ├── App.tsx
│   ├── index.css               # Tailwind CSS v4 + design tokens
│   └── main.tsx
├── index.html                  # SEO, OpenGraph & zero-flash theme script
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Local Development

```bash
git clone https://github.com/dhanushguduru/dhanushguduru.github.io.git
cd dhanushguduru.github.io

npm install
npm run dev
```

### Verification Commands

```bash
npm run typecheck   # Strict TypeScript check (tsc -b --noEmit)
npm run build       # Typecheck + production Vite bundle into dist/
npm run preview     # Preview production build locally
```

---

## Authoring Content

- **Add a Project:** Append a `Project` object in [`src/data/projects.ts`](src/data/projects.ts) with metrics, gallery items, verification checks, key repository paths, and BOM rows.
- **Publish an Article:** Append a `BlogPost` object in [`src/data/posts.ts`](src/data/posts.ts) with `sections` (`paragraphs`, optional `code`, `callout`, and `table`).
- **Deploy:** Push to `main`; [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) automatically builds and publishes to GitHub Pages.

---

## License

Released under the [MIT License](LICENSE).
