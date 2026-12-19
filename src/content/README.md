# Course content format

Each lesson is one Markdown file: `src/content/lessons/<unit>/<NN>-<slug>.md`. Units are listed in `units.ts`.

```md
---
id: linear-1            # unique; <unit>-<n>
title: Solving linear equations
unit: linear            # must match an id in units.ts
order: 1                # position inside the unit
minutes: 12             # honest reading + try-it time
practice: linear        # optional: math topic id or "reading", adds a "Practice this" button
---
One or two intro sentences (not a section, can't be marked read).

## Section heading          ← every ## starts a section the learner marks as read
Paragraph text with inline math $3x + 5 = 20$. **Bold**, *italic*. A dollar sign is \$.

- bullet list
1. numbered list

| Rule | Example |
| --- | --- |
| $a^m \cdot a^n = a^{m+n}$ | $x^2 \cdot x^3 = x^5$ |

$$x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}$$

> **Tip:** one-line callouts (speed tricks, traps).

:::example Solve $3x + 5 = 20$
Worked steps, one per line or paragraph. Use display math $$…$$ for key lines.
:::

:::try What is $x$ if $2x - 3 = 11$?
answer: $x = 7$
verify: {"kind":"solveLinear","equation":"2x-3=11"}
Short explanation shown after the learner taps "Show answer".
:::
```

Interactive graphs (rendered by `src/components/graph/Graph.tsx`; full syntax in `src/lib/graph/model.ts`):

```md
:::graph Moving the vertex
y = a(x - h)^2 + k
a = 1; range=-3..3; step=0.5
h = 2; range=-6..6; step=1
(2, 5); label=P
y < -x + 4
window: -10..10, -10..10
:::
```
One line per entry: `y = …`, `f(x) = …` (reusable: `g(x) = f(x - 3)`), `x = 3`, `y < …` and `x >= …` (shaded), restrictions `y = 2x + 1 {x < 3}`, points, sliders
(`name = value; range=a..b; step=s`), options `; hidden`, `; dashed`, `; label=…`. Unknown letters become sliders.
Without `window:` the graph uses square units; with it, the window is kept exactly (axes may use different scales).
Introduce every graph with one sentence saying what to drag/tap and what to notice. Never put graphs in
"Test-level practice". `npm test` compiles every graph line.

Lines inside `:::try` **before** `answer:` are shown with the question (e.g. answer choices, a short passage);
lines **after** it are the explanation revealed by "Show answer".

Rules
- Section ids are slugs of the `##` heading. **Don't rename headings once published** — it resets the read mark for that section.
- `verify:` uses the same specs as the question bank (`src/data/types.ts` → `VerifySpec`) and is checked in `npm test`. Use it on every numeric "Try it".
- `npm test` also renders every `$…$` with KaTeX and fails on errors or unbalanced `$`.
