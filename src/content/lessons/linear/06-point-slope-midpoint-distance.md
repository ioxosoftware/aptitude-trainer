---
id: linear-6
title: Writing equations of lines: point-slope, midpoint, and distance
unit: linear
order: 6
minutes: 28
practice: linear
---
The last lesson showed slope and $y = mx + b$. This one gives you a faster way to write a line from a point, shows how to move between the different forms a line can be written in, and adds two formulas for points: the midpoint (halfway between) and the distance (how far apart).

## Point-slope form
If you know a line's slope $m$ and one point on it, $(x_1, y_1)$, you can write the line straight away in **point-slope form**:

$$y - y_1 = m(x - x_1)$$

Why it works: take any other point $(x, y)$ on the line. The slope between it and $(x_1, y_1)$ must be $m$, so $\frac{y - y_1}{x - x_1} = m$. Multiply both sides by $(x - x_1)$ and you get point-slope form. It is the slope formula, rearranged.

To turn it into $y = mx + b$, distribute the slope and then move $y_1$ to the right side.

:::example Write the line with slope 4 through $(2, -3)$ in slope-intercept form
Here $m = 4$, $x_1 = 2$ and $y_1 = -3$. Put them in:

$$y - (-3) = 4(x - 2)$$

Subtracting a negative is adding:

$$y + 3 = 4(x - 2)$$

Distribute the 4 to both terms:

$$y + 3 = 4x - 8$$

Subtract 3 from both sides:

$$y = 4x - 11$$

Check with the point: $4(2) - 11 = 8 - 11 = -3$. ✓
:::

:::example Write the line with slope $-\frac{1}{2}$ through $(-4, 5)$ in slope-intercept form
Put in $m = -\frac{1}{2}$, $x_1 = -4$, $y_1 = 5$:

$$y - 5 = -\frac{1}{2}(x - (-4)) = -\frac{1}{2}(x + 4)$$

Distribute $-\frac{1}{2}$ to both terms. Note $-\frac{1}{2} \times 4 = -2$:

$$y - 5 = -\frac{1}{2}x - 2$$

Add 5 to both sides:

$$y = -\frac{1}{2}x + 3$$

Check: $-\frac{1}{2}(-4) + 3 = 2 + 3 = 5$. ✓
:::

> **Trap:** The point's coordinates go in with **minus signs**. So $y - 3 = 2(x + 1)$ passes through $(-1, 3)$, not $(1, 3)$: $x + 1$ is $x - (-1)$.

Drag $h$ and $k$ to move the point $(h, k)$; the line follows it. Then drag $m$: the line pivots around the point but never leaves it. That is what $y - k = m(x - h)$ promises.

:::graph A line through a fixed point
y = m(x - h) + k
m = 2; range=-4..4; step=0.5
h = 2; range=-6..6; step=1
k = -3; range=-6..6; step=1
(h, k); label=(h, k)
window: -10..10, -10..10
:::

:::try A line has slope $-3$ and passes through $(-1, 6)$. Write it in slope-intercept form.
answer: $y = -3x + 3$
verify: {"kind":"equivalent","expr":"-3(x - (-1)) + 6"}
Point-slope: $y - 6 = -3(x - (-1)) = -3(x + 1)$. Distribute: $y - 6 = -3x - 3$. Add 6: $y = -3x + 3$. Check: $-3(-1) + 3 = 3 + 3 = 6$. ✓
:::

## A line from two points
With two points, find the slope first, then use **either** point in point-slope form. Both points give the same line, so pick the one with friendlier numbers.

:::example Find the equation of the line through $(-2, 7)$ and $(4, -2)$
Slope: change in $y$ is $-2 - 7 = -9$; change in $x$ is $4 - (-2) = 6$.

$$m = \frac{-9}{6} = -\frac{3}{2}$$

Use the point $(4, -2)$:

$$y - (-2) = -\frac{3}{2}(x - 4)$$

$$y + 2 = -\frac{3}{2}x + 6$$

Subtract 2:

$$y = -\frac{3}{2}x + 4$$

Using the other point gives the same line: $y - 7 = -\frac{3}{2}(x + 2) = -\frac{3}{2}x - 3$, so $y = -\frac{3}{2}x + 4$. ✓
:::

Two special cases come up when the points share a coordinate:

| The two points | Example | The line |
| --- | --- | --- |
| Same $y$ value | $(-1, 6)$ and $(5, 6)$ | Horizontal: $y = 6$ (slope 0) |
| Same $x$ value | $(3, 1)$ and $(3, 8)$ | Vertical: $x = 3$ (slope undefined) |

A vertical line can't be written as $y = mx + b$, because its slope is undefined. Every point on it has the same $x$, so its equation is just $x = $ that number.

:::try Find the equation of the line through $(1, -4)$ and $(5, 4)$ in slope-intercept form.
answer: $y = 2x - 6$
verify: {"kind":"equivalent","expr":"(4 - (-4))/(5 - 1)*(x - 1) + (-4)"}
Slope: $\frac{4 - (-4)}{5 - 1} = \frac{8}{4} = 2$. Use $(1, -4)$: $y + 4 = 2(x - 1) = 2x - 2$. Subtract 4: $y = 2x - 6$. Check the other point: $2(5) - 6 = 4$. ✓
:::

## Parallel and perpendicular lines through a point
To write a line parallel or perpendicular to a given line through a given point:

1. Find the slope of the given line (solve for $y$ if it is in standard form).
2. Parallel: keep that slope. Perpendicular: flip it and change the sign.
3. Put the new slope and the given point into point-slope form.

:::example Find the line through $(4, -1)$ perpendicular to $2x - 3y = 6$
Slope of the given line. Solve for $y$: $-3y = -2x + 6$, so $y = \frac{2}{3}x - 2$. The slope is $\frac{2}{3}$.

Perpendicular slope: flip and change the sign, $-\frac{3}{2}$.

Point-slope with $(4, -1)$:

$$y + 1 = -\frac{3}{2}(x - 4)$$

$$y + 1 = -\frac{3}{2}x + 6$$

$$y = -\frac{3}{2}x + 5$$

Check the point: $-\frac{3}{2}(4) + 5 = -6 + 5 = -1$. ✓
:::

Horizontal and vertical lines follow their own rule. A line perpendicular to a horizontal line is vertical, and the other way round.

:::example Find the line through $(2, -5)$ perpendicular to $y = 4$, and the line through $(6, 1)$ parallel to $x = -3$
$y = 4$ is horizontal, so a perpendicular line is vertical. A vertical line through $(2, -5)$ has every $x$ equal to 2: the line is $x = 2$.

$x = -3$ is vertical, so a parallel line is also vertical. Through $(6, 1)$ it is $x = 6$.
:::

:::try Find the line through $(-2, 1)$ parallel to $3x - y = 7$. Write it in slope-intercept form.
answer: $y = 3x + 7$
verify: {"kind":"equivalent","expr":"3x + 7"}
Solve the given line for $y$: $-y = -3x + 7$, so $y = 3x - 7$, slope 3. Parallel keeps slope 3: $y - 1 = 3(x + 2) = 3x + 6$, so $y = 3x + 7$. Check: $3(-2) + 7 = 1$. ✓ (Same slope as the given line, different intercept, so the lines really are parallel and not the same line.)
:::

## Converting between forms
The same line can be written three common ways. Answer choices often use a different form from the one you found, so you need to move between them.

| Form | Looks like | Good for |
| --- | --- | --- |
| Slope-intercept | $y = mx + b$ | Reading slope and $y$-intercept |
| Point-slope | $y - y_1 = m(x - x_1)$ | Writing a line from a point and a slope |
| Standard | $Ax + By = C$ | Finding both intercepts fast |

Standard form is usually written with whole numbers and a positive $A$. To get there, clear fractions (multiply every term by the denominator), then put the $x$ and $y$ terms on the left.

:::example Write $y = -\frac{2}{3}x + 4$ in standard form
Multiply every term by 3 to clear the fraction:

$$3y = -2x + 12$$

Add $2x$ to both sides:

$$2x + 3y = 12$$

Check with a point on the original line, $(0, 4)$: $2(0) + 3(4) = 12$. ✓
:::

:::example Write $y - 1 = \frac{1}{2}(x - 6)$ in standard form
Multiply every term on both sides by 2:

$$2y - 2 = x - 6$$

Get the $x$ and $y$ terms on the left and the number on the right. Subtract $x$ and add 2:

$$-x + 2y = -4$$

Multiply every term by $-1$ so the $x$ term is positive:

$$x - 2y = 4$$

Check with the point $(6, 1)$: $6 - 2(1) = 4$. ✓
:::

> **Tip:** To check whether two equations are the same line, find two points on one (say $x = 0$ and one other easy $x$) and test them in the other. If both points work, it's the same line.

:::try Which equation describes the same line as $y = \frac{3}{4}x - 2$?
- **A.** $3x - 4y = 8$
- **B.** $3x + 4y = 8$
- **C.** $4x - 3y = 8$
- **D.** $3x - 4y = -8$
answer: A — $3x - 4y = 8$
Multiply every term by 4: $4y = 3x - 8$. Subtract $3x$: $-3x + 4y = -8$. Multiply by $-1$: $3x - 4y = 8$. Check with $(0, -2)$, which is on the original line: $0 - 4(-2) = 8$. ✓ Choice D gets the sign of the 8 wrong (the point $(0, -2)$ gives $8$, not $-8$); B and C fail the same test.
:::

## Intercepts
- The **$y$-intercept** is where the line crosses the $y$-axis. Every point there has $x = 0$, so set $x = 0$ and solve for $y$.
- The **$x$-intercept** is where the line crosses the $x$-axis. Every point there has $y = 0$, so set $y = 0$ and solve for $x$.

Standard form makes this fast. Setting one letter to 0 makes its term disappear (this is sometimes called the **cover-up method**: cover one term with your thumb and solve what's left).

:::example Find both intercepts of $2x - 5y = 20$
$x$-intercept: set $y = 0$. Then $2x = 20$, so $x = 10$. The point is $(10, 0)$.

$y$-intercept: set $x = 0$. Then $-5y = 20$, so $y = -4$. The point is $(0, -4)$.

Two points are enough to draw a line, so you can sketch it from these. Its slope is $\frac{-4 - 0}{0 - 10} = \frac{-4}{-10} = \frac{2}{5}$.
:::

Tap the grey dots where the line crosses the axes. They are the two intercepts from the example, $(10, 0)$ and $(0, -4)$. ($2x - 5y = 20$ is drawn as $y = 0.4x - 4$, the same line.)

:::graph Intercepts of 2x − 5y = 20
y = 0.4x - 4; label=2x − 5y = 20
window: -4..14, -8..4
:::

You can go the other way too. If you know the intercepts, you know two points.

:::example A line crosses the $x$-axis at 6 and the $y$-axis at $-4$. Find its equation.
The points are $(6, 0)$ and $(0, -4)$. Slope:

$$m = \frac{-4 - 0}{0 - 6} = \frac{-4}{-6} = \frac{2}{3}$$

The $y$-intercept is given: $b = -4$. So the line is $y = \frac{2}{3}x - 4$. Check $(6, 0)$: $\frac{2}{3}(6) - 4 = 4 - 4 = 0$. ✓
:::

:::try Where does the line $4x - 3y = 24$ cross the $x$-axis?
answer: $x = 6$
verify: {"kind":"solveLinear","equation":"4x - 3*0 = 24"}
On the $x$-axis $y = 0$, so $4x = 24$ and $x = 6$. The line crosses at $(6, 0)$. (Its $y$-intercept is $-3y = 24$, $y = -8$. Don't mix the two up.)
:::

## The midpoint formula
The **midpoint** of a segment is the point exactly halfway between its two endpoints. Halfway between two numbers is their **average**, so average the $x$ values and average the $y$ values:

$$M = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)$$

:::example Find the midpoint of $(-3, 8)$ and $(5, 2)$
Average the $x$ values: $\frac{-3 + 5}{2} = \frac{2}{2} = 1$.

Average the $y$ values: $\frac{8 + 2}{2} = \frac{10}{2} = 5$.

The midpoint is $(1, 5)$.
:::

:::try Find the midpoint of $(-6, 1)$ and $(2, -7)$.
answer: $(-2, -3)$
verify: {"kind":"system","eqs":["2x = -6 + 2","2y = 1 + (-7)"],"ask":"pair"}
$x$: $\frac{-6 + 2}{2} = \frac{-4}{2} = -2$. $y$: $\frac{1 + (-7)}{2} = \frac{-6}{2} = -3$. The midpoint is $(-2, -3)$.
:::

A harder question gives you the midpoint and **one** endpoint and asks for the other. Think of it as a walk: the step from the known endpoint to the midpoint, taken once more, lands on the other endpoint.

:::example $M(4, -1)$ is the midpoint of segment $AB$, and $A$ is $(1, 3)$. Find $B$.
From $A$ to $M$: $x$ goes from 1 to 4 (up 3) and $y$ goes from 3 to $-1$ (down 4).

Take the same step again from $M$: $x$ goes $4 + 3 = 7$ and $y$ goes $-1 - 4 = -5$. So $B = (7, -5)$.

Check with the formula: $\frac{1 + 7}{2} = 4$ ✓ and $\frac{3 + (-5)}{2} = -1$ ✓.

(Algebra version: $\frac{1 + x}{2} = 4$ gives $x = 7$, and $\frac{3 + y}{2} = -1$ gives $y = -5$. Shortcut: other endpoint $= 2M - A$.)
:::

:::try One endpoint of a segment is $(2, 5)$ and its midpoint is $(-1, 3)$. What is the other endpoint?
- **A.** $(0.5, 4)$
- **B.** $(-4, 1)$
- **C.** $(-3, -2)$
- **D.** $(0, 11)$
answer: $(-4, 1)$
verify: {"kind":"system","eqs":["x + 2 = 2*(-1)","y + 5 = 2*3"],"ask":"pair"}
From $(2, 5)$ to $(-1, 3)$: $x$ goes down 3, $y$ goes down 2. Step again: $(-1 - 3, 3 - 2) = (-4, 1)$. Check: $\frac{2 + (-4)}{2} = -1$ ✓, $\frac{5 + 1}{2} = 3$ ✓.

If you chose A, you averaged the two points you were given (that's the midpoint of the *wrong* segment). If you chose C, you found the step $M - A$ but didn't add it to $M$. If you chose D, you computed $2M + A$ instead of $2M - A$.
:::

## The distance formula
The **distance** between two points is the length of the straight segment joining them. It comes from the **Pythagorean theorem**: in a right triangle with legs $a$ and $b$ and longest side (the **hypotenuse**) $c$,

$$a^2 + b^2 = c^2$$

Between two points, the run (change in $x$) and the rise (change in $y$) are the two legs of a right triangle, and the segment is the hypotenuse. So

$$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$

:::example Find the distance between $(1, 2)$ and $(7, 10)$
Run: $7 - 1 = 6$. Rise: $10 - 2 = 8$.

$$d = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$$
:::

The picture shows that triangle. The dashed lines are the legs: 6 across from $(1, 2)$ to the corner $(7, 2)$, then 8 up to $(7, 10)$. The solid line through the two points holds the hypotenuse, which is 10 long.

:::graph The distance is a hypotenuse
y = 4x/3 + 2/3; label=Through A and B
y = 2; dashed
x = 7; dashed
(1, 2); label=A
(7, 10); label=B
(7, 2); label=Corner
window: -1..13, -1..12
:::

:::example Find the distance between $(-2, 5)$ and $(3, -7)$
Run: $3 - (-2) = 5$. Rise: $-7 - 5 = -12$.

Squaring removes the negative: $(-12)^2 = 144$.

$$d = \sqrt{5^2 + (-12)^2} = \sqrt{25 + 144} = \sqrt{169} = 13$$
:::

Test questions with no calculator usually use **Pythagorean triples**, whole-number right triangles. Knowing them saves time:

| Legs | Hypotenuse | Also scaled |
| --- | --- | --- |
| 3 and 4 | 5 | 6, 8, 10 · 9, 12, 15 |
| 5 and 12 | 13 | 10, 24, 26 |
| 8 and 15 | 17 | |

If the numbers aren't a triple, simplify the square root by pulling out a perfect square. From $(0, 0)$ to $(2, 4)$: $d = \sqrt{4 + 16} = \sqrt{20} = \sqrt{4 \times 5} = 2\sqrt{5}$.

> **Trap:** $\sqrt{36 + 64}$ is **not** $6 + 8$. Add the squares first, then take one square root: $\sqrt{100} = 10$, not 14.

:::try What is the distance between $(-1, -2)$ and $(11, 3)$?
answer: $13$
verify: {"kind":"evaluate","expr":"sqrt((11 - (-1))^2 + (3 - (-2))^2)"}
Run: $11 - (-1) = 12$. Rise: $3 - (-2) = 5$. $d = \sqrt{144 + 25} = \sqrt{169} = 13$. (A 5-12-13 triangle.)
:::

:::try What is the distance between $(2, 1)$ and $(5, 4)$? Simplify the square root.
answer: $3\sqrt{2}$
verify: {"kind":"evaluate","expr":"sqrt((5 - 2)^2 + (4 - 1)^2)"}
Run 3, rise 3. $d = \sqrt{9 + 9} = \sqrt{18} = \sqrt{9 \times 2} = 3\sqrt{2}$.
:::

## Common mistakes
- **Wrong signs in point-slope.** Slope 2 through $(-1, 3)$: wrong $y - 3 = 2(x - 1)$. Right: $y - 3 = 2(x - (-1)) = 2(x + 1)$.
- **Distributing to only one term.** $y + 3 = 4(x - 2)$: wrong $y + 3 = 4x - 2$. Right: $y + 3 = 4x - 8$.
- **Subtracting in the midpoint formula.** Midpoint of $(2, 6)$ and $(8, 10)$: wrong $\left(\frac{8 - 2}{2}, \frac{10 - 6}{2}\right) = (3, 2)$. Right: $\left(\frac{2 + 8}{2}, \frac{6 + 10}{2}\right) = (5, 8)$.
- **Adding the legs instead of using squares.** From $(0, 0)$ to $(3, 4)$: wrong $3 + 4 = 7$. Right: $\sqrt{9 + 16} = 5$.
- **Squaring a negative wrong.** $(-12)^2 = 144$, not $-144$. A distance is never negative.
- **Mixing up the intercepts.** For $4x - 3y = 24$, the $x$-intercept is 6 (set $y = 0$), the $y$-intercept is $-8$ (set $x = 0$).

## Test-level practice
These combine two or three steps. Write each step down, and check your final line with the given point.

:::try Which equation describes the line through $(-3, 4)$ that is perpendicular to the line through $(1, 2)$ and $(5, 8)$?
- **A.** $y = -\frac{2}{3}x + 2$
- **B.** $y = \frac{3}{2}x + \frac{17}{2}$
- **C.** $y = -\frac{2}{3}x + 6$
- **D.** $y = \frac{2}{3}x + 6$
answer: $y = -\frac{2}{3}x + 2$
verify: {"kind":"equivalent","expr":"-(5 - 1)/(8 - 2)*(x - (-3)) + 4"}
Slope of the given line: $\frac{8 - 2}{5 - 1} = \frac{6}{4} = \frac{3}{2}$. Perpendicular slope: $-\frac{2}{3}$. Point-slope through $(-3, 4)$: $y - 4 = -\frac{2}{3}(x + 3) = -\frac{2}{3}x - 2$, so $y = -\frac{2}{3}x + 2$. Check: $-\frac{2}{3}(-3) + 2 = 2 + 2 = 4$. ✓

If you chose B, you wrote the *parallel* line. If you chose C, you used $(x - 3)$ instead of $(x + 3)$ for the point $x = -3$. If you chose D, you flipped the slope but didn't change its sign.
:::

:::try A segment has endpoints $P(-4, 7)$ and $Q(8, -9)$. How long is $PQ$?
- **A.** $28$
- **B.** $20$
- **C.** $4\sqrt{17}$
- **D.** $400$
answer: $20$
verify: {"kind":"evaluate","expr":"sqrt((8 - (-4))^2 + (-9 - 7)^2)"}
Run: $8 - (-4) = 12$. Rise: $-9 - 7 = -16$. $d = \sqrt{144 + 256} = \sqrt{400} = 20$. (A 3-4-5 triangle scaled by 4: 12, 16, 20.)

If you chose A, you added the legs, $12 + 16$. If you chose D, you forgot the square root. If you chose C, you computed the run as $8 - 4 = 4$, dropping the negative sign: $\sqrt{16 + 256} = \sqrt{272} = 4\sqrt{17}$.
:::

:::try $M(1, -2)$ is the midpoint of segment $AB$, and $A$ is $(-5, 2)$. What is the slope of line $AB$?
- **A.** $-\frac{3}{2}$
- **B.** $\frac{2}{3}$
- **C.** $-2$
- **D.** $-\frac{2}{3}$
answer: $-\frac{2}{3}$
verify: {"kind":"evaluate","expr":"(-2 - 2)/(1 - (-5))"}
$M$ lies on segment $AB$, so the slope from $A$ to $M$ is the slope of the whole line. No need to find $B$: $\frac{-2 - 2}{1 - (-5)} = \frac{-4}{6} = -\frac{2}{3}$. (If you do find $B$: $B = (7, -6)$, and $\frac{-6 - 2}{7 - (-5)} = \frac{-8}{12} = -\frac{2}{3}$, the same.)

If you chose A, you put the run over the rise. If you chose B, you mixed the order of the points (top from $A$ to $M$, bottom from $M$ to $A$). If you chose C, you divided $M$'s own coordinates, $\frac{-2}{1}$, which is the slope of a line through the origin, not through $A$.
:::

:::try Line $\ell$ passes through $(2, -1)$ and is parallel to $3x + 2y = 6$. Where does $\ell$ cross the $x$-axis?
- **A.** $x = \frac{4}{3}$
- **B.** $x = 2$
- **C.** $x = -\frac{4}{3}$
- **D.** $x = \frac{7}{2}$
answer: $x = \frac{4}{3}$
verify: {"kind":"solveLinear","equation":"(-3/2)(x - 2) - 1 = 0"}
Slope of $3x + 2y = 6$: $2y = -3x + 6$, so $y = -\frac{3}{2}x + 3$, slope $-\frac{3}{2}$. Line $\ell$: $y + 1 = -\frac{3}{2}(x - 2) = -\frac{3}{2}x + 3$, so $y = -\frac{3}{2}x + 2$. On the $x$-axis $y = 0$: $\frac{3}{2}x = 2$, so $x = \frac{4}{3}$.

If you chose B, you either found the $x$-intercept of the *given* line ($3x = 6$) or gave $\ell$'s $y$-intercept, which is also 2. If you chose C, you made a sign slip in the last step. If you chose D, you used the perpendicular slope $\frac{2}{3}$.
:::

## Key takeaways
- Point-slope form: $y - y_1 = m(x - x_1)$. The point's coordinates go in with minus signs; distribute $m$ to both terms.
- From two points: slope first, then point-slope with either point. Same $x$ values give a vertical line $x = c$; same $y$ values give $y = c$.
- Parallel: same slope. Perpendicular: flip and change sign. Perpendicular to horizontal is vertical.
- Standard form $Ax + By = C$: clear fractions, $x$ and $y$ on the left. Find intercepts by setting the other letter to 0.
- Midpoint: average the $x$'s and average the $y$'s. Missing endpoint: repeat the step from the endpoint to the midpoint.
- Distance: $\sqrt{\text{run}^2 + \text{rise}^2}$. Watch for 3-4-5, 5-12-13 and 8-15-17 triangles.
