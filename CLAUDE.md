# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static, offline-first PWA (Vite + React 19, no backend) for studying the Electrical Training Alliance apprenticeship aptitude test: Algebra & Functions (33 q / 46 min, no calculator) and Reading Comprehension (36 q / 51 min). All user data lives in `localStorage`. Nothing calls the network (`src/lib/tutor.ts` is a no-op placeholder for a future AI tutor).

## Commands

```bash
npm run dev                      # Vite dev server
npm test                         # Vitest: unit tests + question-bank + lesson checks
npx vitest run src/lib/plan.test.ts      # single test file
npx vitest run -t "name of test"         # single test by name
npm run verify                   # answer-key verification report for the question bank
npm run verify -- --file src/data/math/linear.json     # verify one math file
npm run verify -- --reading src/data/reading/p02.json  # verify one passage
npm run build                    # verify → tsc --noEmit → vite build (verify failures break the build)
npm run e2e                      # Playwright against `vite preview` on :4173 — run `npm run build` first
npx tsx scripts/lesson-overlap.ts        # lessons whose examples/Try-its duplicate bank questions
```

There is no lint script; `tsc --noEmit -p .` is the type check. Playwright has two projects: `mobile` (Pixel 7, all specs except `desktop.spec.ts`) and `desktop` (only `desktop.spec.ts`).

## Architecture

**Three content sources, all validated at test/build time:**

1. **Lessons**: Markdown in `src/content/lessons/<unit>/<NN>-<slug>.md`, with frontmatter (`id`, `unit`, `order`, `minutes`, optional `practice`) plus custom blocks `:::example`, `:::try` (with `answer:` / `verify:`), and `:::graph`. **The full format is in `src/content/README.md`; read it before writing lessons.** Units are registered in `src/content/units.ts`. `src/lib/lessons/parse.ts` is the single parser, used by the app, the Vite plugin, the tests and the scripts.
   - `src/content/lessonIndexPlugin.ts` is a Vite plugin that exposes `virtual:lesson-index`: the metadata and section ids/titles of every lesson, without bodies. `src/content/lessons.ts` combines it with a lazy `import.meta.glob(... '?raw')` so lesson bodies load on demand.
   - Read progress is stored per `lessonId#sectionId`, and the section id is a slug of the `##` heading. **Renaming or removing a published `##` heading silently resets learners' progress.** `tests/published-sections.test.ts` guards this against `tests/fixtures/published-sections.json`; add new section keys to that fixture once they're released.
   - `tests/lessons.test.ts` parses every lesson, renders all `$…$` with KaTeX, checks every `verify:` spec and compiles every graph line.
2. **Math question bank**: `src/data/math/<topic>.json`. **Reading**: `src/data/reading/pNN.json` (one passage with its questions per file). Both are validated by Zod schemas in `src/data/schema.ts`; types are in `src/data/types.ts`, and they are loaded eagerly in `src/data/bank.ts`.
   - Math questions carry a `VerifySpec` (`evaluate`, `solveLinear`, `inequality`, `system`, `quadraticRoots`, `series`, `compose`, `inverse`, `equivalent`). `src/lib/verify/` solves each one independently and checks that exactly one choice, the keyed one, matches. It also flags arithmetic too heavy for a no-calculator test. Lesson `verify:` specs use the same `VerifySpec` type.
   - Reading rules: each `evidence` string must be an exact substring of its passage, passages must be 250–450 words, and no answer letter may be over 35% of the keys.
3. **Graphs**: `:::graph` blocks in lessons and the `/graph` page. The expression parser is `src/lib/graph/expr.ts`, the block syntax is `src/lib/graph/model.ts`, and `src/components/graph/Graph.tsx` renders it.

**State**: one Zustand store (`src/store/useStore.ts`) persisted to `localStorage` under the key `aptitude-trainer`. `src/store/migrations.ts` holds `SCHEMA_VERSION` and `migrate()`. If you change the shape of `PersistedState` (`src/store/types.ts`), bump the version and add a migration step. JSON export/import goes through `src/lib/backup.ts`.

**Pure logic in `src/lib/`** (each file has a `.test.ts` beside it). Pages should call into this logic rather than reimplement it:
- `leitner.ts`: review boxes 1 → 3 → 7 → 14 days; two correct answers in a row at 14 days retires a question. Every attempt except warmups updates review cards.
- `plan.ts`: today's plan (next unread lesson, warmup, weakest areas, due reviews, a mock every 7 days, light review in the last 2 days).
- `mock.ts` / `mockSession.ts`: mock exam assembly, pacing and scoring. The in-progress mock (`activeMock`) is persisted so it survives a reload.
- `drill.ts`, `warmup.ts` (procedurally generated arithmetic), `stats.ts`.

**Routing**: `src/App.tsx` defines the routes; pages are lazy-loaded except Learn (`/`). Nav entries are in `src/components/nav-items.ts`, and the ⌘K menu is in `src/components/command-menu.tsx`. A new page needs all three.

## UI conventions (ioxosoftware standard)

- shadcn/ui, **`base-nova` style on Base UI (`@base-ui/react`), not Radix: there is no `asChild`.** For a link that looks like a button, apply `buttonVariants()` to a react-router `<Link>`. Polymorphic components use Base UI's `render` prop.
- shadcn primitives are in `src/components/ui/`. App-level wrappers (touch-sized `Button`, `Card`, `PageTitle`, `Pill`) are in `src/components/ui.tsx`.
- Tailwind v4 with monochrome OKLCH tokens in `src/index.css`. The only hues are the status tokens `success`, `error` and `warning`. Use `cn()` from `src/lib/utils.ts`.
- Design for mobile first: phones get a top bar and a bottom tab bar, and desktop gets a sidebar. Math is rendered with KaTeX via `src/components/MathText.tsx`.
- Path alias: `@` → `src/`.

## Deploy

Vercel, framework preset Vite, output `dist/`. `vercel.json` rewrites all routes to `index.html`.
