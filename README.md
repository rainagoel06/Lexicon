# Lexicon — AI Text Intelligence Platform

An AI-powered text intelligence and language analytics workspace built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Radix UI** primitives, **Recharts**, and **Zustand**.

---

## Key Features

- **Unified Text Analyzer (`/analyzer`)** — Analyze any block of text in a single pass with real-time language detection as you type, plus sentiment, topic, spam, and text-processing cards.
- **Sentiment Analysis** — Classifies text as **Positive**, **Negative**, or **Neutral** with confidence scores, negation/intensifier handling, hidden signals, and matched-word evidence.
- **Topic Identification** — Detects the primary topic, domain keywords, multi-topic overlap signals, and score distribution across categories.
- **Spam Classification** — Scores messages as **Spam** or **Not Spam** using promotional phrase triggers, capitalization urgency, punctuation, URLs, and numeric pattern checks.
- **Real-Time Language Detection** — Identifies script families (Latin, Cyrillic, Devanagari, Han, Kana/Kanji, Hangul, Arabic, Greek) and 19 languages with live confidence badges.
- **Text Processing Pipeline** — Performs URL/noise cleaning, tokenization, stopword removal, lemmatization, keyword frequency extraction, step-by-step transformation diffs, and lexical statistics.
- **Batch Dataset Analyzer (`/dataset`)** — Upload `.csv`, `.xlsx`, or `.xls` files via PapaParse and SheetJS, select the target text column, batch-analyze up to 500 rows with progress tracking, visualize breakdowns via Recharts charts, and export results as CSV.
- **Analysis History (`/history`)** — Persisted locally via Zustand (`localStorage`) with full-text search, sentiment/spam filters, and detailed modal inspection.
- **Landing & Learning Workspace (`/`, `/login`)** — Editorial Espresso × Clay × Cream landing experience, interactive multi-language learning journey with stage quizzes, preferences modal (`8` target languages), and client-side authentication with quick demo access.

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                  # Landing page & language learning showcase
│   ├── login/page.tsx            # Sign in, sign up, and quick demo access
│   ├── analyzer/page.tsx         # Single-text unified NLP analyzer
│   ├── dataset/page.tsx          # Batch CSV / Excel dataset analyzer & charts
│   ├── history/page.tsx          # Searchable saved analysis history
│   ├── layout.tsx                # Root layout, auth guard & toast notifications
│   └── globals.css               # Design tokens & Tailwind v4 theme
├── components/
│   ├── analysis/                 # Sentiment, Topic, Spam, Processing, Language & Fingerprint cards
│   ├── auth/                     # Auth guard, modal, and user navigation menu
│   ├── charts/                   # Recharts visualizations (sentiment, topic, spam, activity)
│   ├── layout/                   # Sidebar, mobile navigation, and nav config
│   ├── learning/                 # Learning stages, progress card, quote card & quiz modal
│   ├── settings/                 # Language & auto-detect preferences modal
│   ├── shared/                   # EmptyState, PageHeader, ScoreRing
│   └── ui/                       # Hand-wired Radix UI + Tailwind primitives
└── lib/
    ├── api.ts                    # API abstraction layer (analyzeText, analyzeBatch)
    ├── nlp/                      # Local TypeScript NLP engine
    │   ├── index.ts              # Orchestrator (runFullAnalysis)
    │   ├── sentiment.ts          # Lexicon-based sentiment + negation/intensifiers
    │   ├── topic.ts              # Domain keyword topic classifier
    │   ├── spam.ts               # Heuristic & trigger-phrase spam detector
    │   ├── language.ts           # Script & stopword language detector
    │   ├── processing.ts         # Cleaning, tokenization, lemmatization & stats
    │   ├── fingerprint.ts        # FNV-1a stylistic DNA & readability profiler
    │   └── lexicons.ts           # Sentiment, stopword, topic & spam dictionaries
    ├── dataset.ts                # CSV / Excel file parser (PapaParse + SheetJS)
    ├── export.ts                 # CSV export utility
    ├── store.ts                  # Persisted analysis & dataset history store
    ├── auth-store.ts             # Persisted auth & demo account store
    ├── settings-store.ts         # Persisted language & learning progress store
    └── types.ts                  # Shared TypeScript interfaces
```

---

## Tech Stack

- **Framework:** Next.js 16.3 (App Router, Turbopack), React 19, TypeScript 5
- **Styling & UI:** Tailwind CSS v4, Radix UI primitives, Lucide Icons, Sonner toasts
- **State & Data:** Zustand (persisted `localStorage` stores), Recharts, PapaParse, SheetJS (`xlsx`)
- **Tooling:** ESLint 9 (`eslint-config-next`), TypeScript compiler (`tsc`)

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
npx tsc --noEmit # Type-check TypeScript files
```

---

## Connecting a Real ML Backend

All analysis currently runs through the local TypeScript NLP engine in `src/lib/nlp/` via `src/lib/api.ts`. To connect an external Python/FastAPI service:

1. Create `.env.local` and set:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   ```
2. Update `analyzeText` and `analyzeBatch` in `src/lib/api.ts` to `fetch` your `/analyze` and `/analyze/batch` endpoints returning objects matching `AnalysisResult` in `src/lib/types.ts`.
