# Aptitude Trainer

A personal study app for the Electrical Training Alliance (formerly NJATC) apprenticeship aptitude test:

| Section | Questions | Time |
|---|---|---|
| Algebra & Functions (no calculator) | 33 | 46 min |
| Reading Comprehension | 36 | 51 min |

Mobile-first, works offline (PWA), keeps all progress in `localStorage` on the device. No accounts, backend or analytics.

## Features

- **Learn (home screen)**: a 13-unit, 41-lesson course covering every math topic on the test, the reading question types, test strategy and test day. Each lesson is split into short sections, and you mark each section as read (or unread) at any time. The home screen shows overall progress and a "Continue" card, and every lesson has worked examples, "Try it" questions with hidden answers, and a "Practice this topic" link.
- **Plan**: countdown to the test date, study streak, and a plan built from your data. The plan puts your next unread lesson first, then a warmup, your 2 weakest areas, reviews that are due, a full mock every 7 days (on days −6 and −3 in the final week), and only light review in the last 2 days.
- **Practice**: topic drills (10/20 questions, by difficulty) with worked solutions, speed tips, an optional one-tap error type, and a per-question timer (target ~84 s).
- **Reading drills**: the passage and its questions side by side (stacked on a phone). After you answer, the sentence that proves the answer is highlighted.
- **Warmup**: 5 minutes of rapid-fire, procedurally generated no-calculator arithmetic, with your best score kept for each day.
- **Mock exam**: full timed simulation with a question grid, flags, warnings at 10 and 5 minutes, auto-submit, a skippable break, pace indicator, and results with missed questions and topic breakdown. It survives a page reload.
- **Review**: Leitner spaced repetition (1 → 3 → 7 → 14 days). Two correct answers in a row at the 14-day box retire a question. Includes a tally of your mistake types.
- **Stats**: accuracy and average time by topic and reading skill, mock score history, and mistake types.
- **More**: test date, daily minutes, theme, JSON export/import, resources.
- **Graphs**: a Desmos-style interactive graph in 23 lessons (38 graphs) and a standalone Graph page. Edit equations, drag sliders, tap for intercepts, turning points and intersections, and see a values table. It uses its own lightweight engine, so it works offline with no API key.
- Desktop keys: `1–4` / `A–D` answer, `Enter` check/next, `F` flag, `←/→` navigate (mock).

## UI stack (ioxosoftware standard)

Same UI conventions as the other ioxosoftware apps (capitalfinder, trading, platinum-programming-sales), on Vite instead of Next.js because this is a static, offline-capable PWA:

- **shadcn/ui, `base-nova` style, on Base UI** (`@base-ui/react`), not Radix: no `asChild`. A link styled as a button = `buttonVariants()` on a react-router `<Link>`; polymorphic components use Base UI's `render` prop. Components live in `src/components/ui/` and were copied from capitalfinder; `components.json` matches.
- **Tailwind v4** + `tw-animate-css` + `shadcn/tailwind.css`; `cn()` = clsx + tailwind-merge (`src/lib/utils.ts`); variants with class-variance-authority.
- **Monochrome OKLCH tokens** (`src/index.css`), radius 0.7rem, Geist / Geist Mono (bundled via @fontsource so it works offline). The only hues are status tokens: `success`, `error`, `warning` (answer feedback, read marks, evidence highlight).
- **lucide-react** icons, **sonner** toasts, **next-themes** (class strategy) for light/dark.
- App shell: sidebar with brand mark, ⌘K command menu (pages, all lessons, actions), theme toggle; phones get the standard top bar plus a bottom tab bar for one-handed use. Shared app-level wrappers (touch-sized `Button`, `Card`, `PageTitle`, `Pill`) are in `src/components/ui.tsx`.

## Commands

```bash
npm install
npm run dev        # local dev server
npm test           # unit tests + question-bank checks (Vitest)
npm run verify     # answer-key verification report (also runs in `npm run build`)
npm run build      # verify → type-check → production build in dist/
npm run e2e        # Playwright: full mock exam + export/import (builds must exist: run `npm run build` first)
```

## Course content

Lessons are Markdown files in `src/content/lessons/<unit>/`. The format is described in `src/content/README.md`. `npm test` parses every lesson, renders all of its math with KaTeX, and checks every "Try it" answer that has a `verify:` spec. A build-time index (`src/content/lessonIndexPlugin.ts`) lets the course overview load without downloading every lesson.

## Question bank

- Math: `src/data/math/<topic>.json`. Reading: `src/data/reading/pNN.json`. Both are validated with Zod (`src/data/schema.ts`).
- `scripts/verify-math.ts` solves each math question independently from its `verify` spec (evaluate, solveLinear, inequality, system, quadraticRoots, series, compose, inverse, equivalent). It then checks that the keyed choice equals that answer and that no other choice does. It also flags arithmetic too heavy for a no-calculator test, and it lists the questions with no spec so you can check them by hand.
- Reading checks: each `evidence` string must be an exact substring of its passage, passages must be 250–450 words, and no answer letter may be over 35% of the answers.
- Check a single file while writing: `npm run verify -- --file src/data/math/linear.json` or `npm run verify -- --reading src/data/reading/p02.json`.

## Deploy

This is a static site. On Vercel, use framework preset **Vite**, build command `npm run build`, and output directory `dist`. `vercel.json` rewrites routes to `index.html`.

## Code map

- `src/lib/`: pure logic with unit tests: `leitner.ts` (review schedule), `mock.ts` / `mockSession.ts` (assembly, pace, scoring), `plan.ts` (today's plan), `stats.ts`, `drill.ts`, `warmup.ts`, `backup.ts`, `verify/*`.
- `src/store/`: Zustand store persisted to `localStorage`, with `schemaVersion` and a `migrate()` hook.
- `src/lib/tutor.ts`: `Tutor` interface for a future AI tutor. v1 has only a no-op version; nothing calls the network.
