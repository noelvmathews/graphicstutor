# ORTHOS — Engineering Graphics, line by line

A free, offline-capable study app: every construction is drawn **one line per click**, the camera follows the pencil,
and each stage explains *why*. Includes a landing page, onboarding, XP / levels / streaks / badges, daily challenge,
quizzes, notes, formula sheet, calculators and a progress dashboard.

## Run it
```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/ (any sub-folder / static host; installable + offline)
```

## What's inside
| Area | Where |
|------|-------|
| Pages: Home (landing → dashboard), Library, Study, Tools, Progress, Settings | `src/pages/` |
| Drawing engine & camera | `src/engine/`, `src/components/Canvas.tsx` |
| Questions (computed from dimensions) | `src/questions/` — `index.ts` lists the modules |
| Quizzes · formulas | `src/data/` |
| XP, levels, streaks, badges, daily challenge, backup | `src/state/store.ts` |
| Product name / tagline | `src/brand.ts` |

## Question bank
* **Module 1 — Projections of Points and Lines:** Q1 — Line PQ (TL = 60 mm, TVL = 50 mm, FVL = 39 mm, end P in VP and 10 mm below HP, 4th quadrant).

### Adding a question
Create `src/questions/<name>.ts` that returns a `Question` (see `q4.ts` — the shortest one — as a template):
declare stages with `S.stage(title, why)` and one `S.add(title, prims)` per click, with coordinates computed from the
given dimensions. Then add it to the module in `src/questions/index.ts` and (optionally) a 2-question quiz in
`src/data/quizzes.ts`. The viewer, XP, progress, export and library pick it up automatically.

## XP rules (editable in `src/state/store.ts`)
+1 per new line drawn in order · +30 finishing a question (80 % of lines drawn in sequence — jumping to “End” earns nothing) ·
+25 finishing in Practice mode · +10 per correct quiz answer (first try) · +40 daily challenge · +10 daily-goal bonus ·
+20 welcome. Level *n* starts at 50·(n−1)² XP.

## Privacy
No accounts, no tracking. Progress is stored in the browser (`localStorage`); export/import a backup in Settings.

## Accuracy note
Numbers are computed from the question's dimensions and match the worked answers in the course PDFs (e.g. Q3 TL = 65.0,
Q6 oP = 40.7, Q9 θ = 141.8°). Always compare with your own working and your instructor's conventions.
Q8 assumes the 45° plane starts 10 mm above the base on the left edge (as in the PDF figure) — change `zAt()` in `q8.ts` if your key differs.
