# Lexicon — AI Text Intelligence Platform

A premium, unified text-intelligence workspace built with Next.js (App Router), TypeScript, Tailwind CSS, hand-built shadcn/ui-style primitives, and Recharts.

## Features
- **Text Analyzer** — enter any text and get Sentiment, Topic, Spam, and Text Processing results together in one pass
- **Sentiment Analysis** — Positive / Negative / Neutral with confidence and matched-word evidence
- **Topic Identification** — primary topic, keywords, and a topic-distribution breakdown
- **Spam Classification** — Spam / Not Spam with probability and human-readable reasons
- **Text Processing** — cleaning, tokenization, stopword removal, lemmatization, keyword extraction, and full statistics
- **Dataset Analyzer** — upload a CSV/Excel file, pick the text column, batch-analyze up to 500 rows, view charts, export results as CSV
- **History** — every analysis is saved locally (localStorage) with search, filters, and a detail view
- **Dashboard** — KPIs, a 7-day activity chart, sentiment/topic breakdowns, and auto-generated insights

## Design
A minimal, elegant Espresso × Clay × Cream theme (`#3A302A #B9785D #EFE5D5 #7A746B #FFFDF8 #68745E`) — no blue/purple gradients, neon colors, glassmorphism, or generic AI clichés.

## Getting started
```bash
npm install
npm run dev
```
Then open http://localhost:3000.

## Connecting a real ML backend
All analysis currently runs through a local mock NLP engine (`src/lib/nlp/`) reached via `src/lib/api.ts`. To connect a real Python/FastAPI service:

1. Set `NEXT_PUBLIC_API_BASE_URL` in `.env.local` to your API's base URL.
2. In `src/lib/api.ts`, replace the bodies of `analyzeText` and `analyzeBatch` with `fetch` calls to your `/analyze` and `/analyze/batch` endpoints — the function signatures and return types (`AnalysisResult`, defined in `src/lib/types.ts`) already match what those endpoints should return, so no other code needs to change.

## Tech stack
Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Radix UI primitives (hand-wired, shadcn-style) · Recharts · Zustand (persisted store) · PapaParse + SheetJS (CSV/Excel parsing)
