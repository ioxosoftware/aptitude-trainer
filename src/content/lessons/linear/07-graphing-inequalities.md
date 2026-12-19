---
id: linear-7
title: Graphing inequalities in two variables
unit: linear
order: 7
minutes: 24
practice: linear
---
An inequality like $y < 2x + 1$ has two letters, so its solutions are points, not single numbers. On a graph they fill a whole region on one side of a line. This lesson shows how to draw that region, how to read one, and how to write one from words.

## Solutions with two variables
A **solution** of an inequality in $x$ and $y$ is an ordered pair $(x, y)$ that makes it true. To check a point, put its $x$ and $y$ into the inequality and see whether the statement is true.

Unlike an equation, which is true only for points *on* a line, an inequality is true for a whole **half-plane**: every point on one side of a line (and sometimes the line itself).

:::example Which of $(1, 5)$, $(3, 0)$ and $(2, 1)$ are solutions of $y \ge -x + 3$?
$(1, 5)$: is $5 \ge -1 + 3$? That is $5 \ge 2$. True, so it is a solution. ✓

$(3, 0)$: is $0 \ge -3 + 3$? That is $0 \ge 0$. True, because "or equal" is allowed. It is a solution. ✓ (This point is exactly on the line $y = -x + 3$.)

$(2, 1)$: is $1 \ge -2 + 3$? That is $1 \ge 1$. True again, also on the line. ✓

Try one more, $(0, 0)$: is $0 \ge 3$? False, so $(0, 0)$ is **not** a solution.
:::

The inequality can come in any form, such as $2x + y \le 5$. You check a point the same way: substitute both numbers and compare.

:::try Which point is a solution of $2x + y \le 5$?
- **A.** $(3, 0)$
- **B.** $(1, 4)$
- **C.** $(-1, 6)$
- **D.** $(2, 2)$
answer: C — $(-1, 6)$
A: $6 + 0 = 6$, and $6 \le 5$ is false. B: $2 + 4 = 6$, false. C: $-2 + 6 = 4$, and $4 \le 5$ is true. ✓ D: $4 + 2 = 6$, false. A point with a big $y$ can still work when its $x$ is negative.
:::

## The boundary line: solid or dashed
Every two-variable linear inequality has a **boundary line**: the line you get by changing the inequality symbol to $=$. The boundary splits the plane into two halves. The solutions are all on one side.

Whether the boundary itself counts depends on the symbol:

| Symbol | Points on the line | Draw the line |
| --- | --- | --- |
| $<$ or $>$ | Not solutions | **Dashed** |
| $\le$ or $\ge$ | Solutions | **Solid** |

A dashed line means "up to this line, but not on it," just like an open circle on a number line. A solid line is like a filled-in circle.

:::example Is $(4, 3)$ a solution of $y \le \frac{1}{2}x + 1$? Of $y < \frac{1}{2}x + 1$?
Put $x = 4$ into the right side: $\frac{1}{2}(4) + 1 = 2 + 1 = 3$. So the point is exactly on the boundary.

For $y \le \frac{1}{2}x + 1$: $3 \le 3$ is true. It **is** a solution, and the line is solid.

For $y < \frac{1}{2}x + 1$: $3 < 3$ is false. It is **not** a solution, and the line is dashed.
:::

Here is $y \le \frac{1}{2}x + 1$ with the point $(4, 3)$ on its solid boundary. Edit the first line so it reads y < x/2 + 1 (delete the = sign) and watch the boundary turn dashed. The shading doesn't move; only the edge changes.

:::graph Solid or dashed edge
y <= x/2 + 1
(4, 3); label=On the line
window: -8..8, -6..6
:::

:::try For $3x - y > 6$: is the boundary solid or dashed, and is $(2, 0)$ a solution?
- **A.** Solid, and $(2, 0)$ is a solution
- **B.** Solid, and $(2, 0)$ is not a solution
- **C.** Dashed, and $(2, 0)$ is a solution
- **D.** Dashed, and $(2, 0)$ is not a solution
answer: D — dashed, and $(2, 0)$ is not a solution
The symbol is $>$ with no "or equal," so the boundary is dashed. Check the point: $3(2) - 0 = 6$, and $6 > 6$ is false. The point is on the boundary line, and a dashed boundary doesn't count.
:::

## Which side to shade
There are two reliable ways to decide which side of the boundary holds the solutions.

**Method 1: solve for $y$.** Once the inequality reads $y > \ldots$ or $y \ge \ldots$, shade **above** the line. Once it reads $y < \ldots$ or $y \le \ldots$, shade **below**. This only works when $y$ is alone on the left with no minus sign in front of it.

**Method 2: test a point.** Pick a point that is not on the line; $(0, 0)$ is easiest when the line doesn't pass through it. If the point makes the inequality true, shade its side. If false, shade the other side.

Using both is a good check.

:::example Which side should be shaded for $2x + 3y < 6$?
Method 1: solve for $y$. Subtract $2x$: $3y < -2x + 6$. Divide by positive 3 (no flip): $y < -\frac{2}{3}x + 2$. The symbol is $<$, so shade **below** a dashed line.

Method 2: test $(0, 0)$ in the original: $0 + 0 < 6$ is true. So shade the side containing the origin. The origin is below the line (the line crosses the $y$-axis at 2, above 0). Both methods agree. ✓
:::

Be careful when solving for $y$ means dividing by a negative. The symbol flips, and so does the side you shade.

:::example Which side should be shaded for $4x - 2y \ge 8$?
Subtract $4x$: $-2y \ge -4x + 8$. Divide by $-2$ and **flip**: $y \le 2x - 4$. Shade **below** a solid line.

Check with $(0, 0)$ in the original: $0 - 0 \ge 8$ is false. So the origin's side is *not* shaded. The origin is above the line (which crosses the $y$-axis at $-4$), so the shading is below. ✓

If you forgot the flip, you'd shade above, the exact opposite region.
:::

The graph shows $y \le 2x - 4$. The test point $(0, 0)$ is outside the shading, matching "false." Tap the grey dots on the boundary to see its intercepts, $(2, 0)$ and $(0, -4)$.

:::graph Test point outside the region
y <= 2x - 4
(0, 0); label=Test point
window: -8..8, -8..6
:::

Now drag $m$ and $b$. However the line tilts, $y > mx + b$ keeps its shading above the line. "Above" means "larger $y$ for the same $x$."

:::graph Greater than shades above
y > mx + b
m = 1; range=-4..4; step=0.5
b = 1; range=-6..6; step=1
window: -8..8, -8..8
:::

:::try Which describes the graph of $x - 3y > 9$?
- **A.** Dashed line, shaded above
- **B.** Dashed line, shaded below
- **C.** Solid line, shaded above
- **D.** Solid line, shaded below
answer: B — dashed line, shaded below
Subtract $x$: $-3y > -x + 9$. Divide by $-3$ and flip: $y < \frac{1}{3}x - 3$. The symbol $<$ means a dashed line with shading below. Check $(0, 0)$ in the original: $0 > 9$ is false, and the origin is above the line (its $y$-intercept is $-3$), so the shading is below. ✓ If you chose A, you forgot to flip when dividing by $-3$.
:::

## Horizontal and vertical boundaries
Some inequalities have only one letter but are drawn on an $xy$-graph.

- $y > 2$: the boundary $y = 2$ is a horizontal dashed line. Every point **above** it has a $y$ value bigger than 2, so shade above.
- $y \le -1$: solid horizontal line at $y = -1$, shade below.
- $x \ge 3$: the boundary $x = 3$ is a **vertical** solid line. Points with $x$ bigger than 3 are to the **right**, so shade right.
- $x < -2$: dashed vertical line at $x = -2$, shade **left**.

For vertical boundaries, "greater" means right and "less" means left, the same as on a number line.

:::example Describe the graph of $-2x > 6$ on the $xy$-plane.
Divide by $-2$ and flip: $x < -3$.

The boundary is the vertical line $x = -3$, dashed because of $<$. Shade everything to the **left** of it. The value of $y$ doesn't matter at all: $(-5, 100)$ and $(-5, -100)$ are both solutions, because only $x$ is checked.
:::

:::try A graph shows a dashed vertical line through $(4, 0)$ with everything to its left shaded. Which inequality does it show?
answer: $x < 4$
verify: {"kind":"inequality","inequality":"x < 4"}
Vertical line at $x = 4$. Left means smaller $x$. Dashed means 4 itself is not included. So $x < 4$.
:::

## Reading an inequality from a graph
To go from a picture to an inequality, read it in three steps:

1. **Boundary line.** Find two points on it, get the slope, and write $y = mx + b$.
2. **Edge.** Solid means $\le$ or $\ge$. Dashed means $<$ or $>$.
3. **Side.** Shaded above means $y >$ or $y \ge$. Shaded below means $y <$ or $y \le$. Check with a shaded point.

:::example A dashed line passes through $(0, -2)$ and $(3, 4)$, and the region above it is shaded. Which inequality does it show?
Slope: $\frac{4 - (-2)}{3 - 0} = \frac{6}{3} = 2$. The line crosses the $y$-axis at $-2$, so the boundary is $y = 2x - 2$.

Dashed, so no "or equal." Shaded above, so $>$:

$$y > 2x - 2$$

Check a shaded point. $(0, 0)$ is above the line (0 is more than $-2$): is $0 > 2(0) - 2 = -2$? True. ✓
:::

Here is that graph. Tap the two points to confirm they are on the boundary, and notice the origin sits inside the shading.

:::graph Reading the region
y > 2x - 2
(0, -2)
(3, 4)
window: -6..6, -6..6
:::

:::try A solid line passes through $(0, 3)$ and $(2, -1)$. The side containing the origin is shaded. Which inequality does it show?
- **A.** $y \le -2x + 3$
- **B.** $y < -2x + 3$
- **C.** $y \ge -2x + 3$
- **D.** $y \le -\frac{1}{2}x + 3$
answer: A — $y \le -2x + 3$
Slope: $\frac{-1 - 3}{2 - 0} = \frac{-4}{2} = -2$, and $b = 3$, so the boundary is $y = -2x + 3$. Solid means "or equal." The origin is shaded and $0 \le 3$ is true, so the symbol is $\le$ (the origin is below the line). B has a dashed edge, C shades the wrong side, and D has run over rise for the slope.
:::

## Writing an inequality from words
Word problems with two unknowns and a limit give a two-variable inequality. Use the same word clues as before:

| Words | Symbol |
| --- | --- |
| at most, no more than, cannot exceed, maximum | $\le$ |
| at least, no less than, minimum | $\ge$ |
| more than | $>$ |
| less than, fewer than | $<$ |

Build the left side the way you built "how much" equations: price times count for each item, added.

:::example Hot dogs cost \$3 and sodas cost \$2. You have at most \$24 to spend. Write an inequality, and decide whether 4 hot dogs and 6 sodas, or 5 hot dogs and 5 sodas, is affordable.
Let $h$ = hot dogs and $s$ = sodas. Cost: $3h + 2s$. "At most \$24" means $\le$:

$$3h + 2s \le 24$$

$(4, 6)$: $3(4) + 2(6) = 12 + 12 = 24$, and $24 \le 24$ is true. Affordable (it uses every dollar).

$(5, 5)$: $3(5) + 2(5) = 15 + 10 = 25$, and $25 \le 24$ is false. Not affordable.
:::

On the graph, $x$ counts hot dogs and $y$ counts sodas ($3h + 2s \le 24$ is drawn as $y \le 12 - 1.5x$). Only the part in the corner where both counts are 0 or more makes sense, so the window shows just that. Notice $(4, 6)$ sits on the solid edge and $(5, 5)$ is just outside.

:::graph Budget region
y <= 12 - 1.5x
(4, 6); label=4 hot dogs, 6 sodas
(5, 5); label=5 and 5
window: 0..10, 0..14
:::

:::try A van can carry at most 1,200 pounds. Boxes of conduit weigh 40 pounds each and spools of cable weigh 60 pounds each. With $c$ boxes and $s$ spools, which inequality describes a load the van can carry?
- **A.** $40c + 60s \le 1200$
- **B.** $40c + 60s < 1200$
- **C.** $40c + 60s \ge 1200$
- **D.** $60c + 40s \le 1200$
answer: A — $40c + 60s \le 1200$
Weight of the boxes: $40c$. Weight of the spools: $60s$. "At most" includes exactly 1,200, so $\le$. B leaves out a load of exactly 1,200 pounds; C is "at least"; D attaches each weight to the wrong item.
:::

## Common mistakes
- **Solid vs dashed swapped.** $y < x + 2$ gets a **dashed** line; $y \le x + 2$ gets a solid one. The "or equal" bar under the symbol means the line is included.
- **Forgetting the flip changes the side.** $-y < x$ is $y > -x$ (divide by $-1$, flip): shade above, not below.
- **Reading above/below before $y$ is alone.** In $2x - y \ge 4$ the symbol is $\ge$, but the shading is *below*: solving gives $y \le 2x - 4$.
- **Using a test point that is on the line.** $(0, 0)$ is on $y < 3x$, so it tells you nothing. Use $(1, 0)$ instead: $0 < 3$ is true, so shade the side containing $(1, 0)$.
- **Mixing up left and right for vertical lines.** $x > 1$ is shaded to the right of $x = 1$, not above.

## Test-level practice
No graphs here, just like the test. Sketch the boundary on scrap paper if it helps, then test points.

:::try Which point is **not** a solution of $y \ge -\frac{1}{2}x + 4$?
- **A.** $(2, 3)$
- **B.** $(-4, 6)$
- **C.** $(6, 0)$
- **D.** $(0, 5)$
answer: C — $(6, 0)$
Check each by putting $x$ into the right side.
A: $-1 + 4 = 3$, and $3 \ge 3$ is true (on the solid boundary). B: $2 + 4 = 6$, and $6 \ge 6$ is true. C: $-3 + 4 = 1$, and $0 \ge 1$ is **false**. D: $0 + 4 = 4$, and $5 \ge 4$ is true.

If you chose A or B, you treated a point on the boundary as outside. With $\ge$ the line is solid, so those points count.
:::

:::try A graph shows a dashed line through $(-2, 0)$ and $(0, 3)$, and the side containing the origin is shaded. Which inequality is graphed?
- **A.** $y > \frac{3}{2}x + 3$
- **B.** $y < \frac{3}{2}x + 3$
- **C.** $y \le \frac{3}{2}x + 3$
- **D.** $y < \frac{2}{3}x + 3$
answer: B — $y < \frac{3}{2}x + 3$
Slope: $\frac{3 - 0}{0 - (-2)} = \frac{3}{2}$; $y$-intercept 3. Boundary: $y = \frac{3}{2}x + 3$. Dashed: no "or equal." The origin is shaded: $0$ compared with $3$ is $0 < 3$, so the symbol is $<$.

If you chose A, you shaded the side away from the origin. If you chose C, you missed that the line is dashed. If you chose D, you put run over rise.
:::

:::try Which describes the graph of $6x - 2y \le 10$?
- **A.** Solid line with slope 3 and $y$-intercept $-5$, shaded above
- **B.** Solid line with slope 3 and $y$-intercept $-5$, shaded below
- **C.** Dashed line with slope 3 and $y$-intercept $-5$, shaded above
- **D.** Solid line with slope $-3$ and $y$-intercept $5$, shaded below
answer: A — solid line, slope 3, intercept $-5$, shaded above
Subtract $6x$: $-2y \le -6x + 10$. Divide by $-2$ and flip: $y \ge 3x - 5$. Solid (because of "or equal"), slope 3, $y$-intercept $-5$, shaded above. Check $(0, 0)$ in the original: $0 \le 10$ is true, and the origin is above the line, so the shading is above. ✓

If you chose B, you forgot to flip. If you chose C, you lost the "or equal" when flipping ($\le$ flips to $\ge$, not $>$). If you chose D, you dropped the minus sign in front of $2y$ (writing $2y \le -6x + 10$, which gives $y \le -3x + 5$).
:::

:::try A shop has at most 40 labor hours a week. A panel upgrade takes 5 hours and a service call takes 2 hours. If 4 panel upgrades are scheduled, what is the greatest number of service calls that still fits?
- **A.** $20$
- **B.** $10$
- **C.** $8$
- **D.** $18$
answer: $10$
verify: {"kind":"evaluate","expr":"(40 - 5*4)/2"}
Let $p$ = upgrades and $s$ = service calls: $5p + 2s \le 40$. Put in $p = 4$: $20 + 2s \le 40$, so $2s \le 20$ and $s \le 10$. The greatest number is 10. Check: $5(4) + 2(10) = 40$, exactly the limit. ✓

If you chose A, you forgot to subtract the upgrade hours ($40 \div 2$). If you chose C, you found the most upgrades with no service calls ($40 \div 5$). If you chose D, you subtracted 4 hours instead of $5 \times 4 = 20$.
:::

## Key takeaways
- A solution of a two-variable inequality is a point $(x, y)$; check it by substituting both numbers.
- Boundary: change the symbol to $=$. Dashed for $<$ and $>$, solid for $\le$ and $\ge$.
- With $y$ alone: $>$ shades above, $<$ shades below. Dividing by a negative flips the symbol *and* the side.
- Test point: if $(0, 0)$ makes it true, shade the origin's side. Never use a point on the line.
- $x > c$ shades right of a vertical line; $y > c$ shades above a horizontal line.
- "At most" is $\le$, "at least" is $\ge$. Price times count for each item on the left.
