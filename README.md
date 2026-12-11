# MIC German Academy

Web application for **München International College (MIC) German Academy**, featuring German exam preparation (`A1`, `A2`, and `B1` across **Goethe**, **telc**, and **ÖSD**) and a structured 3-month German language programme.

## Features

- **Announcement Banner & Sticky Navigation:** Top announcement bar with responsive sticky navbar, mobile drawer menu, and quick-action buttons for course registration and free lesson booking.
- **Interactive Exam Selector:** Choose target CEFR level (`A1`, `A2`, `B1`) and exam provider (`Goethe`, `telc`, `ÖSD`) to view exam format, duration, and passing thresholds.
- **4-Skill Curriculum Breakdown:** Expandable preparation cards for Listening (*Hören*), Reading (*Lesen*), Writing (*Schreiben*), and Speaking (*Sprechen*) tailored to the selected level and provider.
- **Academic Pathways & Admissions:** Compare the **3-Month German Programme** and **2-Month Exam Preparation** tracks, plus step-by-step admissions guidance.
- **Exam Partners Marquee:** Slim light marquee band above the footer highlighting Goethe-Zertifikat, telc Deutsch, and ÖSD tracks with pause-on-hover and reduced-motion support.
- **Admissions & WhatsApp Modal:** Multi-mode modal for course registration, free lesson booking, direct admissions enquiries, and WhatsApp quick messages (with official WhatsApp branding and `localStorage` confirmation receipts).
- **Self-Contained Local Assets:** Brand logo, favicon, and editorial photographs are stored locally (`public/assets/aistudio/` and `src/assets/images/`) and copied into `dist/` for reliable loading on mobile and static hosting.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4

## Project Structure

```text
├── public/assets/aistudio/   # Brand logo and favicon assets
├── src/
│   ├── assets/images/        # Bundled editorial photography
│   ├── components/           # Page sections, modal, resilient image & icons
│   ├── data/academyData.ts   # Levels, providers, skills, and schedules
│   ├── App.tsx
│   └── index.css             # Tailwind v4 theme tokens & marquee animation
├── index.html                # Metadata, Google Fonts, and favicon links
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

Type-check and build for production:

```bash
npm run lint
npm run build
```

## Cloudflare Pages Deployment

- **Framework preset:** `Vite` (or `None`)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/`
- **Environment variables:** None required

