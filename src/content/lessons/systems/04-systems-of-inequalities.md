---
id: systems-4
title: Systems of inequalities and special systems
unit: systems
order: 4
minutes: 24
practice: systems
---
A system of inequalities asks for every point that satisfies two (or more) inequalities at once. On a graph that is the region where the shadings overlap. This lesson also shows how to tell, from the equations alone, when a system of equations has no solution or infinitely many.

## What a system of inequalities is
A **system of inequalities** is two or more inequalities that must all be true at the same time, such as

$$y > x - 1 \qquad y \le -x + 5$$

A point is a **solution of the system** only if it makes **every** inequality true. Passing one is not enough.

To check a point, substitute it into each inequality in turn. Stop as soon as one fails.

:::example Is $(1, 2)$ a solution of $y > x - 1$ and $y \le -x + 5$? What about $(4, 2)$?
$(1, 2)$, first inequality: is $2 > 1 - 1 = 0$? Yes. ✓
Second: is $2 \le -1 + 5 = 4$? Yes. ✓
Both are true, so $(1, 2)$ is a solution.

$(4, 2)$, first inequality: is $2 > 4 - 1 = 3$? No. ✗
One failure is enough: $(4, 2)$ is not a solution. (It happens to fail the second as well, since $2 \le -4 + 5 = 1$ is false, but you didn't need to check.)
:::

Unlike a system of equations, which usually has one solution, a system of inequalities usually has **infinitely many**: a whole region of points.

:::try Which point is a solution of the system $y \ge 2x - 1$ and $y < -x + 4$?
- **A.** $(0, 0)$
- **B.** $(2, 2)$
- **C.** $(-1, 5)$
- **D.** $(3, 1)$
answer: A — $(0, 0)$
A: $0 \ge -1$ ✓ and $0 < 4$ ✓. A solution.
B: $2 \ge 3$? ✗.
C: $5 \ge -3$ ✓, but $5 < 5$? ✗. The point is on the dashed boundary of the second inequality, so it doesn't count.
D: $1 \ge 5$? ✗.
:::

## Graphing the overlap
To graph a system of inequalities:

1. Graph each inequality: its boundary (solid or dashed) and its shaded side.
2. The solution is the region shaded by **all** of them: the **overlap**.

Where two boundary lines cross is a **corner** of the region. Find it the way you'd solve a system of equations: set the two boundaries equal. The corner is a solution only if **both** boundaries are solid there.

:::example Describe the solution region of $y \le x + 2$ and $y > -2x - 1$, and find its corner.
First inequality: solid line $y = x + 2$, shade below.

Second: dashed line $y = -2x - 1$, shade above.

The overlap is the wedge that is below the first line and above the second.

Corner: set the boundaries equal.

$$x + 2 = -2x - 1$$

$$3x = -3$$

$$x = -1$$

Then $y = -1 + 2 = 1$. The corner is $(-1, 1)$.

Is the corner itself a solution? First: $1 \le 1$ ✓. Second: $1 > -2(-1) - 1 = 1$? ✗. No, because the second boundary is dashed.

Check a point in the wedge, $(2, 0)$: $0 \le 4$ ✓ and $0 > -5$ ✓.
:::

Here is that system. The darker region, where both shadings overlap, is the solution. Tap the grey dot where the boundaries cross: $(-1, 1)$, the corner. Notice $(2, 0)$ lies inside the overlap.

:::graph Overlap of two half-planes
y <= x + 2
y > -2x - 1
(2, 0)
window: -8..8, -8..8
:::

:::try The solution region of $y \ge x - 3$ and $y \le -x + 5$ has one corner. Find it.
answer: $(4, 1)$
verify: {"kind":"system","eqs":["y = x - 3","y = -x + 5"],"ask":"pair"}
Set the boundaries equal: $x - 3 = -x + 5$, so $2x = 8$ and $x = 4$. Then $y = 4 - 3 = 1$. Both boundaries are solid ($\ge$ and $\le$), so the corner $(4, 1)$ is itself a solution: $1 \ge 1$ ✓ and $1 \le 1$ ✓.
:::

## Parallel boundaries: a strip or nothing
When the two boundary lines have the **same slope**, they never cross, so there is no corner. Two things can happen:

- The shadings point **toward each other**: the solution is a **strip** between the lines.
- The shadings point **away from each other**, so they never overlap: the system has **no solution**.

:::example Compare $y > 2x - 3$ with $y < 2x + 1$, and $y > 2x + 1$ with $y < 2x - 3$.
Both boundaries in each pair have slope 2, so they're parallel.

First pair: above the lower line ($b = -3$) and below the upper line ($b = 1$). The points between them work, for example $(0, 0)$: $0 > -3$ ✓, $0 < 1$ ✓. The solution is a strip.

Second pair: above the **upper** line and below the **lower** line at the same time. A point can't be above $2x + 1$ and below $2x - 3$, because $2x + 1$ is always 4 more than $2x - 3$. No solution.
:::

Drag $b$ (the top edge) below $a$ (the bottom edge) and watch the strip disappear: the two shadings stop overlapping, so the system has no solution.

:::graph A strip between parallel lines
y > 2x + a
y < 2x + b
a = -3; range=-6..6; step=1
b = 1; range=-6..6; step=1
window: -8..8, -8..8
:::

:::try Which system has **no** solution?
- **A.** $y > x + 1$ and $y < x + 4$
- **B.** $y > x + 4$ and $y < x + 1$
- **C.** $y > x + 1$ and $y > x + 4$
- **D.** $y < -x + 1$ and $y > x + 4$
answer: B — $y > x + 4$ and $y < x + 1$
In B, a point would have to be above $x + 4$ and below $x + 1$, but $x + 4$ is always higher. Impossible. A is a strip between the lines. C is everything above $y = x + 4$. In D the boundaries have different slopes, so they cross and the shadings overlap in a wedge, for example $(-3, 2)$: $2 < 4$ ✓ and $2 > 1$ ✓.
:::

## Setting up a system from a word problem
Real limits usually come in pairs: a budget and a count, hours and money. Each "at most" or "at least" becomes one inequality, and counts can't be negative, so $x \ge 0$ and $y \ge 0$ are understood too.

1. Name the two unknowns.
2. Write one inequality per limit. "At most" is $\le$; "at least" is $\ge$.
3. To test a plan, put its numbers into **every** inequality.
4. To find a "greatest" or "least" value, the best plan is usually on a boundary: turn the limits into equations and solve them together.

:::example A contractor buys LED fixtures at \$30 each and standard fixtures at \$20 each. She can buy at most 20 fixtures and spend at most \$500. Write the system. Is 8 LED and 10 standard allowed? 12 LED and 8 standard?
Let $x$ = LED fixtures and $y$ = standard fixtures.

$$x + y \le 20$$

$$30x + 20y \le 500$$

(and $x \ge 0$, $y \ge 0$.)

$(8, 10)$: $8 + 10 = 18 \le 20$ ✓, and $240 + 200 = 440 \le 500$ ✓. Allowed.

$(12, 8)$: $12 + 8 = 20 \le 20$ ✓, but $360 + 160 = 520 \le 500$? ✗. Over budget.

If she buys the full 20, how many can be LED? Solve the boundaries together: $x + y = 20$ gives $y = 20 - x$, so $30x + 20(20 - x) = 500$, $10x + 400 = 500$, $x = 10$. Ten LED and ten standard uses all \$500.
:::

The graph shows both limits ($x + y \le 20$ as $y \le 20 - x$, and the budget as $y \le 25 - 1.5x$). The window starts at 0 because counts can't be negative. Tap where the boundaries cross: $(10, 10)$. Notice $(8, 10)$ is inside the overlap, while $(12, 8)$ sits on the count line but above the budget line, so it is outside.

:::graph Two limits at once
y <= 20 - x; label=Count
y <= 25 - 1.5x; label=Budget
(8, 10)
(12, 8)
window: 0..20, 0..26
:::

:::try A worker splits time between two jobs. Job A pays \$15 an hour and job B pays \$25 an hour. She wants to work at least 30 hours in total and earn at least \$600. With $a$ hours at job A and $b$ hours at job B, which system describes her goals?
- **A.** $a + b \ge 30$ and $15a + 25b \ge 600$
- **B.** $a + b \le 30$ and $15a + 25b \ge 600$
- **C.** $a + b \ge 30$ and $25a + 15b \ge 600$
- **D.** $a + b \ge 30$ and $15a + 25b \le 600$
answer: A — $a + b \ge 30$ and $15a + 25b \ge 600$
Hours: "at least 30" is $a + b \ge 30$. Pay: \$15 per hour at A plus \$25 per hour at B, "at least \$600": $15a + 25b \ge 600$. B makes 30 a maximum, C swaps the pay rates, and D makes \$600 a maximum.
:::

:::try Using the contractor's limits above ($x + y \le 20$ and $30x + 20y \le 500$), suppose she buys exactly 18 fixtures. What is the greatest number that can be LED?
answer: $14$
verify: {"kind":"solveLinear","equation":"30x + 20(18 - x) = 500"}
With 18 fixtures, $y = 18 - x$. Budget: $30x + 20(18 - x) \le 500$, so $30x + 360 - 20x \le 500$, $10x \le 140$, $x \le 14$. Check: 14 LED and 4 standard cost $420 + 80 = 500$. ✓
:::

## Spotting no solution or infinitely many from the equations
Back to systems of **equations** for a moment. The Elimination lesson (section "No solution or infinitely many") shows how to find a missing $k$. Here is the fast way to *recognize* each case before doing any algebra: put both equations in $y = mx + b$ form and compare.

| Slopes | Intercepts | Lines | Number of solutions |
| --- | --- | --- | --- |
| Different | (anything) | Cross once | Exactly one |
| Same | Different | Parallel | None |
| Same | Same | Same line | Infinitely many |

Two lines can't cross exactly twice, so "two solutions" is never right for a linear system.

If you solve anyway, the algebra tells you too: everything cancels and you get a **false** statement like $0 = 6$ (no solution) or a **true** one like $0 = 0$ (infinitely many).

:::example How many solutions does each system have? (a) $y = 3x - 2$ and $6x - 2y = 4$; (b) $2x + 3y = 6$ and $4x + 6y = 18$; (c) $x - y = 1$ and $x + y = 7$.
(a) Solve the second for $y$: $-2y = -6x + 4$, so $y = 3x - 2$. Same slope, same intercept: the same line. **Infinitely many.**

(b) First: $3y = -2x + 6$, so $y = -\frac{2}{3}x + 2$. Second: $6y = -4x + 18$, so $y = -\frac{2}{3}x + 3$. Same slope, different intercepts: parallel. **None.** (By elimination: double the first to get $4x + 6y = 12$; subtracting from the second leaves $0 = 6$, false.)

(c) Slopes are 1 and $-1$, different. **Exactly one.** (Adding gives $2x = 8$, so the solution is $(4, 3)$.)
:::

:::try How many solutions does the system $y = -2x + 5$ and $4x + 2y = 10$ have?
- **A.** None
- **B.** Exactly one
- **C.** Exactly two
- **D.** Infinitely many
answer: D — infinitely many
Solve the second for $y$: $2y = -4x + 10$, so $y = -2x + 5$. That is the first equation exactly, so the two equations describe the same line, and every point on it is a solution. C is never possible for two straight lines.
:::

## Common mistakes
- **Checking only one inequality.** $(4, 2)$ passes $y \le -x + 7$ but fails $y > x - 1$ ($2 > 3$ is false). A solution of the system must pass **all** of them.
- **Counting a point on a dashed boundary.** For $y < -x + 4$, the point $(-1, 5)$ gives $5 < 5$, which is false. Dashed edges are not included.
- **Counting the corner when one edge is dashed.** A corner is in the solution only when both boundaries through it are solid.
- **Swapping "at least" and "at most."** "At least \$600" is $\ge 600$. "At most 20 fixtures" is $\le 20$.
- **Calling parallel lines "infinitely many."** Parallel (same slope, different intercept) means **no** solution. Only the *same* line gives infinitely many.
- **Reading $0 = 6$ as "$x = 0$."** When the letters cancel and a false statement is left, the system has no solution.

## Test-level practice
Solve by hand, the way the test requires. For point questions, check every inequality, and watch for points that land exactly on a boundary.

:::try Which point satisfies both $y < 3x + 2$ and $2x + y \ge 4$?
- **A.** $(0, 5)$
- **B.** $(1, 2)$
- **C.** $(2, 8)$
- **D.** $(1, 1)$
answer: B — $(1, 2)$
B: $2 < 3 + 2 = 5$ ✓, and $2 + 2 = 4 \ge 4$ ✓ (on the solid boundary, which counts).

If you chose A, you checked only the second inequality ($0 + 5 \ge 4$); the first fails, $5 < 2$ is false. If you chose C, you missed that $8 < 3(2) + 2 = 8$ is false, because the first boundary is dashed. If you chose D, you checked only the first; the second gives $2 + 1 = 3$, not at least 4.
:::

:::try The solution region of $y \le -x + 7$ and $y \ge 2x - 2$ has one corner point. What is it?
- **A.** $(3, 4)$
- **B.** $(4, 3)$
- **C.** $(9, -2)$
- **D.** $(0, 7)$
answer: $(3, 4)$
verify: {"kind":"system","eqs":["y = -x + 7","y = 2x - 2"],"ask":"pair"}
Set the boundaries equal: $-x + 7 = 2x - 2$. Add $x$ and add 2: $9 = 3x$, so $x = 3$. Then $y = -3 + 7 = 4$. Check in the other: $2(3) - 2 = 4$. ✓

If you chose B, you wrote the pair backwards. If you chose C, you stopped at $3x = 9$ and used $x = 9$ (then $y = -9 + 7 = -2$). If you chose D, you gave where the first boundary crosses the $y$-axis, not where the two boundaries cross.
:::

:::try A crew has at most 52 hours this week. Each rough-in takes 6 hours and each trim-out takes 4 hours. The crew must do at least 3 rough-ins. What is the greatest number of trim-outs it can schedule?
- **A.** $13$
- **B.** $9$
- **C.** $8$
- **D.** $5$
answer: $8$
verify: {"kind":"evaluate","expr":"floor((52 - 6*3)/4)"}
Let $r$ = rough-ins and $t$ = trim-outs: $6r + 4t \le 52$ and $r \ge 3$. To leave the most hours for trim-outs, do the fewest rough-ins allowed, $r = 3$: $18 + 4t \le 52$, so $4t \le 34$ and $t \le 8.5$. Trim-outs are whole, so round **down**: 8. Check: $18 + 32 = 50 \le 52$ ✓; 9 would need $18 + 36 = 54$ hours. ✗

If you chose A, you ignored the required rough-ins ($52 \div 4$). If you chose B, you rounded 8.5 up, which goes over the limit. If you chose D, you divided the 34 leftover hours by 6 instead of 4.
:::

:::try The system $3x - 6y = 12$ and $y = ax + b$ has infinitely many solutions. What is $a + b$?
- **A.** $-\frac{3}{2}$
- **B.** $\frac{5}{2}$
- **C.** $-\frac{5}{2}$
- **D.** $0$
answer: $-\frac{3}{2}$
verify: {"kind":"system","eqs":["0*x + y = (12 - 3*0)/(-6)","4x + y = (12 - 3*4)/(-6)"],"ask":"sum"}
Infinitely many solutions means both equations are the same line. Solve the first for $y$: $-6y = -3x + 12$, so $y = \frac{1}{2}x - 2$. So $a = \frac{1}{2}$ and $b = -2$, and $a + b = \frac{1}{2} - 2 = -\frac{3}{2}$.

If you chose B, you got $b = +2$ by not dividing the 12 by a *negative* 6. If you chose C, you got the slope's sign wrong, $a = -\frac{1}{2}$. If you chose D, you used the slope 2 (run over rise) with $b = -2$.
:::

## Key takeaways
- A solution of a system of inequalities must make **every** inequality true. Check them all.
- Graph each inequality; the solution is where all the shadings overlap.
- Corners come from setting the boundaries equal. A corner counts only if both of its boundaries are solid.
- Parallel boundaries give a strip between them, or no solution when the shadings point away from each other.
- Word problems: one inequality per limit, "at most" $\le$, "at least" $\ge$, counts not negative. Best plans sit on a boundary; round whole counts so the limit still holds.
- For equations: different slopes, one solution; same slope and different intercepts, none; same line, infinitely many.
