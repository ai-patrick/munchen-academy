# MIC German Academy

Web application for **München International College (MIC) German Academy**, featuring German exam preparation (A1, A2, and B1 across Goethe, telc, and ÖSD) and a structured 3-month German language programme.

## Features

- **Interactive Exam Selector:** Choose target CEFR level (`A1`, `A2`, `B1`) and exam provider (`Goethe`, `telc`, `ÖSD`) to view exam format, duration, and passing thresholds.
- **4-Skill Curriculum Breakdown:** Explore level-specific preparation notes for Listening (*Hören*), Reading (*Lesen*), Writing (*Schreiben*), and Speaking (*Sprechen*).
- **Academic Pathways:** Compare the **3-Month German Programme** and **2-Month Exam Preparation** tracks.
- **Admissions & Free Lesson Booking:** Multi-mode admissions modal for course registration, free introductory lesson scheduling, direct admissions enquiries, and WhatsApp quick messages with session confirmation records.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4

## Local Development

```bash
npm install
npm run dev
```

Build for production or type-check:

```bash
npm run lint
npm run build
```

## Cloudflare Pages Deployment

- **Framework preset:** `Vite` (or `None`)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/`
