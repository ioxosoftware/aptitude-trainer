---
id: linear-4
title: Slope and equations of lines
unit: linear
order: 4
minutes: 15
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

:::try Which equation describes the line through $(1, 5)$ and $(3, 9)$?
answer: $y = 2x + 3$
verify: {"kind":"equivalent","expr":"2x + 3"}
Slope: $\frac{9 - 5}{3 - 1} = \frac{4}{2} = 2$. Use $(1, 5)$: $5 = 2(1) + b$, so $b = 3$. The line is $y = 2x + 3$. Check with the other point: $2(3) + 3 = 9$. ✓
:::

> **Tip:** On multiple choice, you can skip the algebra: plug both points into each answer choice. The right line works for both points.

## Standard form to slope
Lines are often written in **standard form**, $Ax + By = C$, such as $3x - 4y = 12$. To read the slope, solve for $y$ so the equation looks like $y = mx + b$.

:::example What is the slope of the line $3x - 4y = 12$?
Subtract $3x$ from both sides:

$$-4y = -3x + 12$$

Divide every term by $-4$:

$$y = \frac{3}{4}x - 3$$

The slope is $\frac{3}{4}$. (The $y$-intercept is $-3$.)
:::

> **Tip:** Shortcut for $Ax + By = C$: the slope is $-\frac{A}{B}$. For $3x - 4y = 12$, that is $-\frac{3}{-4} = \frac{3}{4}$. Use it to save time, but know where it comes from.

:::try What is the slope of the line $2x + 5y = 10$?
answer: $-\frac{2}{5}$
verify: {"kind":"evaluate","expr":"-2/5"}
Subtract $2x$: $5y = -2x + 10$. Divide by 5: $y = -\frac{2}{5}x + 2$. The slope is $-\frac{2}{5}$.
:::

## Parallel and perpendicular lines
**Parallel** lines never meet. They have the **same slope**.

**Perpendicular** lines cross at a right angle (a square corner). Their slopes are **negative reciprocals**: flip the fraction and change the sign. The two slopes multiply to $-1$.

| Slope of a line | Parallel slope | Perpendicular slope |
| --- | --- | --- |
| $2$ | $2$ | $-\frac{1}{2}$ |
| $\frac{2}{3}$ | $\frac{2}{3}$ | $-\frac{3}{2}$ |
| $-4$ | $-4$ | $\frac{1}{4}$ |

:::example Find the line parallel to $3x + y = 4$ that passes through $(2, 1)$
First get the slope. Solve for $y$: $y = -3x + 4$, so the slope is $-3$.

A parallel line has the same slope: $y = -3x + b$. Put in the point $(2, 1)$:

$$1 = -3(2) + b$$

$$1 = -6 + b$$

$$b = 7$$

The line is $y = -3x + 7$.
:::

> **Trap:** For perpendicular lines, do both steps: flip *and* change the sign. Students often do only one, getting $\frac{1}{2}$ or $-2$ instead of $-\frac{1}{2}$ for a slope of 2.

:::try What is the slope of a line perpendicular to $4x - 2y = 6$?
answer: $-\frac{1}{2}$
verify: {"kind":"evaluate","expr":"-1/2"}
Solve for $y$: $-2y = -4x + 6$, so $y = 2x - 3$. The slope is 2. Flip it to $\frac{1}{2}$ and change the sign: $-\frac{1}{2}$.
:::

## Key takeaways
- Slope is rise over run: $m = \frac{y_2 - y_1}{x_2 - x_1}$. Keep the points in the same order on top and bottom.
- In $y = mx + b$, $m$ is the slope and $b$ is where the line crosses the $y$-axis.
- To find $b$, plug a point into $y = mx + b$ and solve.
- To get the slope from $Ax + By = C$, solve for $y$ (or use $-\frac{A}{B}$).
- Parallel lines: same slope. Perpendicular lines: flip the fraction and change the sign.
