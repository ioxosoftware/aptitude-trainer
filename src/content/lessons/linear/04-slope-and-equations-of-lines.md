---
id: linear-4
title: Slope and equations of lines
unit: linear
order: 4
minutes: 28
practice: linear
---
A linear equation with two variables draws a straight line. The test asks you to find slopes, write the equation of a line, and spot parallel and perpendicular lines, all by hand.

## Points and what slope means
A **point** is written $(x, y)$: first how far across (the $x$ value), then how far up (the $y$ value). The point $(4, 11)$ is 4 across and 11 up.

The **slope** of a line tells you how steep it is. It is the **rise over the run**: how much $y$ changes when $x$ goes up by 1. A slope of 3 means every step of 1 to the right, the line goes up 3.

| Slope | What the line does |
| --- | --- |
| Positive | Goes up from left to right |
| Negative | Goes down from left to right |
| Zero | Flat (horizontal), like $y = 5$ |
| Undefined | Straight up and down (vertical), like $x = 2$ |

The bigger the slope's size (ignoring its sign), the steeper the line. A slope of $-4$ is steeper than a slope of 2.

Slope is a **rate of change**: how many units $y$ changes for each 1 unit of $x$. In a word problem it has units, like dollars per hour or gallons per minute, and you can find it from any two pairs of values.

:::example A plumber's bill is \$95 for a 1-hour job and \$215 for a 4-hour job. The bill grows at a steady rate. What is the slope, and what does it mean?
Treat the pairs as points (hours, dollars): $(1, 95)$ and $(4, 215)$.

Rise (change in dollars): $215 - 95 = 120$.

Run (change in hours): $4 - 1 = 3$.

$$m = \frac{120}{3} = 40$$

The slope is 40 dollars per hour: each extra hour adds \$40 to the bill.
:::

A table works the same way. When $x$ goes up by the same step each row, $y$ must change by the same amount each row for the points to lie on a line.

:::example Find the slope from the table: $x = 0, 2, 4$ gives $y = 1, 7, 13$
Each row, $x$ goes up 2 and $y$ goes up 6 ($7 - 1 = 6$, $13 - 7 = 6$).

$$m = \frac{6}{2} = 3$$

Divide by the step in $x$. The slope is 3, not 6.
:::

:::try A table shows $x = 1, 3, 5$ and $y = 10, 6, 2$. What is the slope of the line through these points?
answer: $-2$
verify: {"kind":"evaluate","expr":"(6 - 10)/(3 - 1)"}
Each row, $x$ goes up 2 and $y$ goes down 4. Slope: $\frac{-4}{2} = -2$. The line falls from left to right.
:::

## Slope from two points
Given two points, the slope is the change in $y$ divided by the change in $x$:

$$m = \frac{y_2 - y_1}{x_2 - x_1}$$

The letter $m$ is the usual name for slope. The small 1 and 2 just label "first point" and "second point."

:::example Find the slope of the line through $(2, 3)$ and $(5, 12)$
Change in $y$: $12 - 3 = 9$. Change in $x$: $5 - 2 = 3$.

$$m = \frac{9}{3} = 3$$
:::

:::example Find the slope of the line through $(-1, 4)$ and $(3, -4)$
Change in $y$: $-4 - 4 = -8$.

Change in $x$: $3 - (-1) = 3 + 1 = 4$.

$$m = \frac{-8}{4} = -2$$

The slope is negative, so the line goes down from left to right.
:::

> **Trap:** Start with the same point on top and bottom. If you do $y_2 - y_1$ on top, you must do $x_2 - x_1$ on the bottom. Mixing the order flips the sign of your answer.

:::try What is the slope of the line through $(-2, 1)$ and $(2, 9)$?
answer: $2$
verify: {"kind":"evaluate","expr":"(9 - 1)/(2 - (-2))"}
Change in $y$: $9 - 1 = 8$. Change in $x$: $2 - (-2) = 4$. Slope: $\frac{8}{4} = 2$.
:::

## Slope-intercept form: $y = mx + b$
The most useful way to write a line is

$$y = mx + b$$

- $m$ is the slope.
- $b$ is the **$y$-intercept**: the $y$ value where the line crosses the vertical axis (where $x = 0$).

So $y = 3x - 1$ has slope 3 and crosses the $y$-axis at $-1$.

Drag $m$ and $b$ below. Notice that $m$ only tilts the line and $b$ only slides it up and down: the line always crosses the $y$-axis at $b$. Set $m$ to 0 for a flat line, or make it negative and watch the line fall from left to right.

:::graph y = mx + b
y = mx + b
m = 3; range=-5..5; step=0.5
b = -1; range=-8..8; step=1
:::

To write the equation of a line, you need $m$ and $b$. If you know the slope and one point, put the point's $x$ and $y$ into $y = mx + b$ and solve for $b$.

:::example A line has slope 3 and passes through $(2, 5)$. Find its equation.
Start with $y = 3x + b$. Put in $x = 2$ and $y = 5$:

$$5 = 3(2) + b$$

$$5 = 6 + b$$

Subtract 6:

$$b = -1$$

The line is $y = 3x - 1$.
:::

If you are given two points, find the slope first, then use either point to find $b$.

:::example Find the equation of the line through $(-3, 5)$ and $(3, 1)$
Slope: change in $y$ is $1 - 5 = -4$; change in $x$ is $3 - (-3) = 6$.

$$m = \frac{-4}{6} = -\frac{2}{3}$$

Put the point $(3, 1)$ into $y = -\frac{2}{3}x + b$. Choosing the point whose $x$ is a multiple of 3 keeps the arithmetic whole:

$$1 = -\frac{2}{3}(3) + b$$

$$1 = -2 + b$$

$$b = 3$$

The line is $y = -\frac{2}{3}x + 3$. Check with the other point: $-\frac{2}{3}(-3) + 3 = 2 + 3 = 5$. ✓
:::

:::try Which equation describes the line through $(1, 5)$ and $(3, 9)$?
answer: $y = 2x + 3$
verify: {"kind":"equivalent","expr":"2x + 3"}
Slope: $\frac{9 - 5}{3 - 1} = \frac{4}{2} = 2$. Use $(1, 5)$: $5 = 2(1) + b$, so $b = 3$. The line is $y = 2x + 3$. Check with the other point: $2(3) + 3 = 9$. ✓
:::

> **Tip:** On multiple choice, you can skip the algebra: plug both points into each answer choice. The right line works for both points.

The **$x$-intercept** is where the line crosses the horizontal axis. Every point on that axis has $y = 0$, so set $y = 0$ and solve for $x$. For $y = 2x - 6$: $0 = 2x - 6$, so $x = 3$. The line crosses the $x$-axis at $(3, 0)$. Don't mix it up with the $y$-intercept, $-6$.

Tap the grey dots where $y = 2x - 6$ crosses the axes: $(3, 0)$ on the $x$-axis and $(0, -6)$ on the $y$-axis.

:::graph Two intercepts
y = 2x - 6
window: -6..10, -9..3
:::

## Standard form to slope
Lines are often written in **standard form**, $Ax + By = C$, such as $3x - 4y = 12$. To read the slope, solve for $y$ so the equation looks like $y = mx + b$.

:::example What is the slope of the line $3x - 4y = 12$?
Subtract $3x$ from both sides:

$$-4y = -3x + 12$$

Divide every term by $-4$:

$$y = \frac{3}{4}x - 3$$

The slope is $\frac{3}{4}$. (The $y$-intercept is $-3$.)
:::

> **Tip:** Shortcut for $Ax + By = C$ (with $B$ not zero): the slope is $-\frac{A}{B}$. For $3x - 4y = 12$, that is $-\frac{3}{-4} = \frac{3}{4}$. Use it to save time, but know where it comes from.

:::try What is the slope of the line $2x + 5y = 10$?
answer: $-\frac{2}{5}$
verify: {"kind":"evaluate","expr":"-2/5"}
Subtract $2x$: $5y = -2x + 10$. Divide by 5: $y = -\frac{2}{5}x + 2$. The slope is $-\frac{2}{5}$.
:::

Watch the signs when the $y$ term is negative. You divide **every** term by that negative number.

:::example What are the slope and $y$-intercept of $-4x - 2y = 10$?
Add $4x$ to both sides:

$$-2y = 4x + 10$$

Divide every term by $-2$:

$$y = -2x - 5$$

The slope is $-2$ and the $y$-intercept is $-5$. Shortcut check: $-\frac{A}{B} = -\frac{-4}{-2} = -2$. ✓
:::

> **Tip:** If $B = 0$ (no $y$ term), as in $3x = 12$, the line is vertical: $x = 4$, slope undefined. If $A = 0$ (no $x$ term), as in $2y = 8$, it is horizontal: $y = 4$, slope 0.

## Parallel and perpendicular lines
**Parallel** lines never meet. They have the **same slope**.

**Perpendicular** lines cross at a right angle (a square corner). Their slopes are **negative reciprocals**: flip the fraction and change the sign. The two slopes multiply to $-1$.

| Slope of a line | Parallel slope | Perpendicular slope |
| --- | --- | --- |
| $2$ | $2$ | $-\frac{1}{2}$ |
| $\frac{2}{3}$ | $\frac{2}{3}$ | $-\frac{3}{2}$ |
| $-4$ | $-4$ | $\frac{1}{4}$ |

One exception: a horizontal line (slope 0) and a vertical line (undefined slope) are perpendicular, but their slopes can't be multiplied. So $y = 3$ is perpendicular to $x = -1$.

:::example Find the line parallel to $3x + y = 4$ that passes through $(2, 1)$
First get the slope. Solve for $y$: $y = -3x + 4$, so the slope is $-3$.

A parallel line has the same slope: $y = -3x + b$. Put in the point $(2, 1)$:

$$1 = -3(2) + b$$

$$1 = -6 + b$$

$$b = 7$$

The line is $y = -3x + 7$.
:::

> **Trap:** For perpendicular lines, do both steps: flip *and* change the sign. Students often do only one, getting $\frac{1}{2}$ or $-2$ instead of $-\frac{1}{2}$ for a slope of 2.

Drag $m$ and watch the two lines stay at a square corner for every slope. The dashed line's slope is always $-\frac{1}{m}$: flipped *and* sign-changed. At $m = 2$ the other slope is $-\frac{1}{2}$.

:::graph Perpendicular slopes
y = mx; label=Slope m
y = -x/m; dashed; label=Slope -1/m
m = 2; range=-4..4; step=0.5
window: -6..6, -5..5
:::

:::try What is the slope of a line perpendicular to $4x - 2y = 6$?
answer: $-\frac{1}{2}$
verify: {"kind":"evaluate","expr":"-1/2"}
Solve for $y$: $-2y = -4x + 6$, so $y = 2x - 3$. The slope is 2. Flip it to $\frac{1}{2}$ and change the sign: $-\frac{1}{2}$.
:::

## Common mistakes
- **Mixing the order of the points.** Through $(1, 2)$ and $(4, 11)$: wrong $\frac{11 - 2}{1 - 4} = -3$. Right: $\frac{11 - 2}{4 - 1} = 3$. Top and bottom must start from the same point.
- **Putting run over rise.** Wrong: $\frac{x_2 - x_1}{y_2 - y_1}$. Right: change in $y$ on top. Memory hook: you rise up before you run along.
- **Reading the slope from standard form without solving for $y$.** For $2x + 5y = 10$, the slope is not 2. Solve for $y$: $y = -\frac{2}{5}x + 2$, so the slope is $-\frac{2}{5}$.
- **Doing half of the perpendicular rule.** Perpendicular to slope $\frac{3}{4}$: wrong $\frac{4}{3}$ (flipped only) or $-\frac{3}{4}$ (sign only). Right: $-\frac{4}{3}$.
- **Confusing zero and undefined slope.** $y = 5$ is flat, slope 0. $x = 5$ is vertical, slope undefined (the run is 0, and you can't divide by 0).

## Test-level practice
These combine two or three steps, the way the hardest line questions do. Write each step down.

:::try Which equation describes the line perpendicular to $2x + 3y = 6$ that passes through $(4, 1)$?
- **A.** $y = -\frac{2}{3}x + \frac{11}{3}$
- **B.** $y = \frac{3}{2}x - 5$
- **C.** $y = -\frac{3}{2}x + 7$
- **D.** $y = \frac{2}{3}x - \frac{5}{3}$
answer: $y = \frac{3}{2}x - 5$
verify: {"kind":"equivalent","expr":"1.5x - 5"}
Solve the given line for $y$: $3y = -2x + 6$, so $y = -\frac{2}{3}x + 2$ and its slope is $-\frac{2}{3}$. Perpendicular slope: flip and change sign, $\frac{3}{2}$. Put in $(4, 1)$: $1 = \frac{3}{2}(4) + b = 6 + b$, so $b = -5$. The line is $y = \frac{3}{2}x - 5$.

If you chose A, you found the *parallel* line. If you chose C, you flipped the fraction but kept the negative sign. If you chose D, you changed the sign but didn't flip.
:::

:::try A line passes through $(1, -1)$ and $(3, 5)$. Where does it cross the $x$-axis?
- **A.** $x = -\frac{4}{3}$
- **B.** $x = -4$
- **C.** $x = 3$
- **D.** $x = \frac{4}{3}$
answer: $x = \frac{4}{3}$
verify: {"kind":"solveLinear","equation":"(5 - (-1))/(3 - 1) * (x - 1) + (-1) = 0"}
Slope: $\frac{5 - (-1)}{3 - 1} = \frac{6}{2} = 3$. Use $(1, -1)$: $-1 = 3(1) + b$, so $b = -4$ and the line is $y = 3x - 4$. On the $x$-axis $y = 0$: $0 = 3x - 4$, so $x = \frac{4}{3}$.

If you chose B, you gave the $y$-intercept, $-4$. If you chose A, you made a sign slip solving $0 = 3x - 4$. If you chose C, you gave the slope.
:::

:::try A line through $(-2, 3)$ and $(6, k)$ has slope $\frac{3}{4}$. What is $k$?
- **A.** $-3$
- **B.** $6$
- **C.** $9$
- **D.** $3$
answer: $9$
verify: {"kind":"solveLinear","equation":"(k - 3)/(6 - (-2)) = 3/4","variable":"k"}
Slope formula: $\frac{k - 3}{6 - (-2)} = \frac{k - 3}{8}$. Set it equal to $\frac{3}{4}$: $\frac{k - 3}{8} = \frac{3}{4}$. Multiply both sides by 8: $k - 3 = 6$, so $k = 9$. Check: $\frac{9 - 3}{8} = \frac{6}{8} = \frac{3}{4}$. ✓

If you chose B, you stopped at $k - 3 = 6$, or you used $6 - 2 = 4$ for the run. If you chose A, you mixed the order of the points ($\frac{k - 3}{-2 - 6}$), getting $k - 3 = -6$. If you chose D, you wrote $k + 3$ on top.
:::

:::try Line $\ell$ has equation $5x - 2y = 10$. What is the $y$-intercept of the line parallel to $\ell$ that passes through $(2, -1)$?
- **A.** $-6$
- **B.** $-5$
- **C.** $4$
- **D.** $-\frac{9}{5}$
answer: $-6$
verify: {"kind":"evaluate","expr":"-1 - (5/2)*2"}
Solve for $y$: $-2y = -5x + 10$, so $y = \frac{5}{2}x - 5$ and the slope is $\frac{5}{2}$. The parallel line has the same slope: $-1 = \frac{5}{2}(2) + b = 5 + b$, so $b = -6$.

If you chose B, you gave the $y$-intercept of $\ell$ itself, not of the new line. If you chose C, you used slope $-\frac{5}{2}$ (the $-\frac{A}{B}$ shortcut with a sign slip). If you chose D, you flipped the slope to $\frac{2}{5}$ (run over rise).
:::

## Key takeaways
- Slope is rise over run: $m = \frac{y_2 - y_1}{x_2 - x_1}$. Keep the points in the same order on top and bottom.
- In $y = mx + b$, $m$ is the slope and $b$ is where the line crosses the $y$-axis.
- To find $b$, plug a point into $y = mx + b$ and solve. To find the $x$-intercept, set $y = 0$.
- To get the slope from $Ax + By = C$, solve for $y$ (or use $-\frac{A}{B}$).
- Parallel lines: same slope. Perpendicular lines: flip the fraction and change the sign.
