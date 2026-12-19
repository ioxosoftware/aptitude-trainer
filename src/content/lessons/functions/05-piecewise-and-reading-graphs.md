---
id: functions-5
title: Piecewise functions and reading graphs from descriptions
unit: functions
order: 5
minutes: 24
practice: functions
---
Some functions follow different rules for different inputs, like a price that jumps after a limit. And many test questions describe a graph in words ("rises to a peak, then falls") instead of drawing it. This lesson covers both, plus the shape of exponential functions $y = a \cdot b^x$.

## What a piecewise function is
A **piecewise function** uses different formulas on different parts of its domain. It is written with a big brace, and each formula has a condition saying which inputs it is for:

$$f(x) = \begin{cases} 2x + 1 & \text{if } x < 3 \\ x^2 - 4 & \text{if } x \ge 3 \end{cases}$$

Read it as: "if the input is less than 3, use $2x + 1$; if it is 3 or more, use $x^2 - 4$." Each input uses **exactly one** piece, so this is still a function: one output per input.

To evaluate:
1. Look at the input and check the conditions, top to bottom.
2. Pick the **one** piece whose condition is true.
3. Plug into that piece only.

:::example For the $f$ above, find $f(1)$, $f(3)$ and $f(5)$.
$f(1)$: is $1 < 3$? Yes, so use the first piece. $f(1) = 2(1) + 1 = 3$.

$f(3)$: is $3 < 3$? No. Is $3 \ge 3$? Yes, so use the second piece. $f(3) = 3^2 - 4 = 5$.

$f(5)$: $5 \ge 3$, second piece. $f(5) = 25 - 4 = 21$.
:::

The input sitting exactly on the boundary is where people slip. Here $3$ belongs to the "$\ge$" piece, so $f(3) = 5$, not $2(3) + 1 = 7$.

In the graph, each piece carries its own restriction in braces, exactly like the cases in $f$: `{x < 3}` keeps the line left of the boundary and `{x >= 3}` keeps the curve from $3$ rightward. The two labeled points show the boundary: the line heads toward $(3, 7)$, but that point is not included; $f(3) = 5$ is the included point on the curve. Tap them to compare, and try editing a restriction.

:::graph Two pieces, one boundary
y = 2x + 1 {x < 3}
y = x^2 - 4 {x >= 3}
(3, 7); label=not included
(3, 5); label=f(3) = 5
window: -3..7, -6..24
:::

:::try For $g(x) = \begin{cases} 5 - x & \text{if } x \le 2 \\ 3x & \text{if } x > 2 \end{cases}$, what is $g(-4) + g(4)$?
answer: $21$
verify: {"kind":"evaluate","expr":"(5 - (-4)) + 3*4"}
$-4 \le 2$, so $g(-4) = 5 - (-4) = 9$. $4 > 2$, so $g(4) = 3(4) = 12$. The sum is $21$.
:::

:::try For the same $g$, what is $g(2)$?
answer: $3$
verify: {"kind":"evaluate","expr":"5 - 2"}
$2 \le 2$ is true, so use the first piece: $g(2) = 5 - 2 = 3$. (Using $3x$ would give $6$, but $2 > 2$ is false.)
:::

## Step functions and flat-rate pricing
Many real prices are piecewise. Two common patterns:

- **Flat rate up to a limit, then a charge per unit over the limit.** A phone plan costs \$30 for up to 5 GB, plus \$8 for each GB over 5.
- **Steps**: the price jumps at whole-number cutoffs, and any part of a unit counts as a full unit ("each hour **or part of an hour**").

Write the flat-rate plan as a piecewise function of $g$, the gigabytes used:

$$C(g) = \begin{cases} 30 & \text{if } 0 \le g \le 5 \\ 30 + 8(g - 5) & \text{if } g > 5 \end{cases}$$

The $g - 5$ counts only the gigabytes **over** the limit.

:::example Using the phone plan, find the cost for 9 GB, and the usage when the bill is \$86.
9 GB: $9 > 5$, so $C(9) = 30 + 8(9 - 5) = 30 + 32 = 62$. The bill is \$62.

Bill of \$86: that's more than \$30, so the second piece applies. Solve $30 + 8(g - 5) = 86$:

$$8(g - 5) = 56, \text{ so } g - 5 = 7 \text{ and } g = 12$$

12 GB. Check: $30 + 8 \cdot 7 = 86$. ✓
:::

The graph is flat at 30 up to 5 GB, then climbs 8 per GB: two pieces, each restricted to its own stretch of the x-axis. Tap the point to see $(9, 62)$, and notice the corner at $(5, 30)$ where the rule changes.

:::graph Flat rate, then a charge per GB
y = 30 {0 <= x <= 5}; label=plan cost
y = 30 + 8(x - 5) {x >= 5}
(9, 62)
window: 0..14, 0..100
:::

For **step** pricing, any started unit counts as a whole one, so round **up** before multiplying.

:::example A garage charges \$4 for the first hour or part of an hour, and \$2 for each additional hour or part of an hour. What does 3 hours 20 minutes cost?
The first hour costs \$4.

That leaves 2 hours 20 minutes. That is 2 full hours plus part of a third, so it counts as **3** additional hours: $3 \times 2 = 6$.

Total: $4 + 6 = 10$ dollars.

As a table:

| Time parked, $t$ hours | Cost |
| --- | --- |
| $0 < t \le 1$ | \$4 |
| $1 < t \le 2$ | \$6 |
| $2 < t \le 3$ | \$8 |
| $3 < t \le 4$ | \$10 |

3 hours 20 minutes falls in the last row: \$10.
:::

> **Trap:** Don't multiply by a fraction of a unit when the rule says "or part of." 2 hours 20 minutes of extra time is **3** charged hours, not $2\frac{1}{3}$.

:::try A plumber charges \$90 for the first hour and \$40 for each additional half hour or part of a half hour. What is the charge for a job that takes 2 hours 10 minutes?
answer: $210$
verify: {"kind":"evaluate","expr":"90 + 40*3"}
After the first hour, 1 hour 10 minutes remain. That is two full half hours plus 10 minutes of a third, so 3 half-hour charges: $3 \times 40 = 120$. Total: $90 + 120 = 210$ dollars.
:::

## Increasing, decreasing and constant
Read a graph from **left to right**, the way $x$ increases.

- A function is **increasing** on an interval if the graph goes **up** as you move right there.
- It is **decreasing** if the graph goes **down** as you move right.
- It is **constant** if the graph is **flat** (the output doesn't change).

The intervals are written with $x$-values, the inputs, such as "$-5 < x < -2$", not with the heights.

The highest output the function reaches is its **maximum value**; the lowest is its **minimum value**. "Maximum value" is a $y$-value; "where" it happens is an $x$-value.

:::example The graph of $f$ is made of straight segments joining $(-5, -3)$, $(-2, 3)$, $(1, 3)$ and $(5, -5)$, in that order, and nothing else. Describe it.
From $x = -5$ to $x = -2$ the height goes from $-3$ up to $3$: **increasing** on $-5 < x < -2$.

From $x = -2$ to $x = 1$ the height stays $3$: **constant** on $-2 < x < 1$.

From $x = 1$ to $x = 5$ the height goes from $3$ down to $-5$: **decreasing** on $1 < x < 5$.

Maximum value: $3$ (for every $x$ from $-2$ to $1$). Minimum value: $-5$, at $x = 5$. (The left end, $-3$, is not as low.)

$y$-intercept: $x = 0$ is in the flat part, so $f(0) = 3$.

$x$-intercepts: the graph crosses height $0$ once going up and once going down. The rising segment has slope $\frac{3 - (-3)}{-2 - (-5)} = \frac{6}{3} = 2$, so from $(-5, -3)$ it reaches $0$ after rising $3$, which takes $1.5$ units: $x = -3.5$. The falling segment has slope $\frac{-5 - 3}{5 - 1} = -2$, so from $(1, 3)$ it drops $3$ after $1.5$ units: $x = 2.5$.
:::

Here is that graph. Tap the grey dots on the axes to confirm the intercepts $(-3.5, 0)$, $(2.5, 0)$ and $(0, 3)$. (Each segment is its line equation restricted to its stretch of $x$, written in braces.)

:::graph A graph described in words
y = 2x + 7 {-5 <= x <= -2}
y = 3 {-2 <= x <= 1}
y = -2x + 5 {1 <= x <= 5}
(-5, -3)
(-2, 3)
(1, 3)
(5, -5)
window: -7..7, -7..6
:::

> **Tip:** A described graph is easy to sketch. Spend ten seconds plotting the given points and joining them; then read off what's asked.

:::try The graph of $h$ is made of straight segments joining $(0, 8)$, $(3, 2)$ and $(6, 2)$. On the first segment, at what value of $x$ is $h(x) = 4$?
answer: $x = 2$
verify: {"kind":"solveLinear","equation":"8 - 2x = 4"}
The first segment drops from 8 to 2 while $x$ goes from 0 to 3, so its slope is $\frac{2 - 8}{3 - 0} = -2$ and its rule is $h(x) = 8 - 2x$. Solve $8 - 2x = 4$: $x = 2$. (On the flat segment $h$ is always 2, never 4.)
:::

## Intercepts, maximum and minimum from a description
Some questions give facts about a function instead of a formula or a picture. Translate each fact:

| The question says | It means |
| --- | --- |
| $f(0) = 6$ | the $y$-intercept is $(0, 6)$ |
| $f(4) = 0$, or "4 is a zero of $f$" | the graph crosses or touches the $x$-axis at $(4, 0)$ |
| "$f$ has a minimum of $-9$ at $x = 1$" | the lowest point is $(1, -9)$ |
| $f(x) > 0$ | the graph is **above** the $x$-axis there |
| $f(x) < 0$ | the graph is **below** the $x$-axis there |
| "decreasing, then increasing" | a valley: the turning point is a minimum |
| "increasing, then decreasing" | a hill: the turning point is a maximum |

:::example A function $g$ has zeros at $x = -2$ and $x = 4$, $g(0) = -8$, and it decreases for $x < 1$ and increases for $x > 1$, with $g(1) = -9$. What is its minimum value, and for which $x$ is $g(x) < 0$?
Decreasing, then increasing, means a valley. The turning point is $(1, -9)$, so the minimum value is $-9$ (it happens at $x = 1$).

The graph comes down, crosses the axis at $x = -2$, bottoms out at $-9$, and comes back up through $x = 4$. Between the two zeros it is below the axis.

So $g(x) < 0$ for $-2 < x < 4$.

(This $g$ is $g(x) = x^2 - 2x - 8 = (x + 2)(x - 4)$: check $g(0) = -8$ and $g(1) = 1 - 2 - 8 = -9$. ✓)
:::

Here is that $g$. Tap the grey dots to read the zeros, the $y$-intercept and the minimum $(1, -9)$. The part of the U below the $x$-axis is exactly where $g(x) < 0$.

:::graph Reading facts off a graph
y = x^2 - 2x - 8
window: -6..8, -10..6
:::

> **Trap:** "What is the minimum value?" wants $-9$ (a height). "Where is the minimum?" wants $x = 1$. Both numbers are usually among the choices.

:::try For the same $g$, how many integers $x$ make $g(x) < 0$?
answer: $5$
verify: {"kind":"evaluate","expr":"4 - (-2) - 1"}
$g(x) < 0$ strictly between $-2$ and $4$. The integers are $-1, 0, 1, 2, 3$: five of them. The zeros $-2$ and $4$ themselves give $g = 0$, which is not less than 0.
:::

## Exponential functions: growth and decay
An **exponential function** has the variable in the exponent:

$$y = a \cdot b^x, \quad a \ne 0, \; b > 0, \; b \ne 1$$

Its shape is set by two numbers:

| Part | What it tells you | Why |
| --- | --- | --- |
| $a$ | the $y$-intercept $(0, a)$ | $b^0 = 1$, so $y = a \cdot 1 = a$ at $x = 0$ |
| $b > 1$ | **growth**: increasing everywhere (for $a > 0$) | multiplying by more than 1 each step |
| $0 < b < 1$ | **decay**: decreasing everywhere (for $a > 0$) | multiplying by less than 1 each step |

With $a > 0$, the outputs are **always positive**. The graph gets closer and closer to the $x$-axis on one side but never touches it, so there is no $x$-intercept.

Negative inputs are fine: $b^{-1} = \frac{1}{b}$ and $b^{-2} = \frac{1}{b^2}$.

:::example Make a table for $f(x) = 3 \cdot 2^x$ from $x = -2$ to $x = 3$.
$f(-2) = 3 \cdot \frac{1}{4} = \frac{3}{4}$

$f(-1) = 3 \cdot \frac{1}{2} = \frac{3}{2}$

$f(0) = 3 \cdot 1 = 3$ (the $y$-intercept, equal to $a$)

$f(1) = 6$, $f(2) = 12$, $f(3) = 24$.

Each step right **doubles** the output. Going left it halves, getting close to $0$ but never reaching it.
:::

:::example $f(x) = 80\left(\frac{1}{2}\right)^x$. Is it growth or decay? Find $f(3)$ and $f(-1)$.
$b = \frac{1}{2}$ is between 0 and 1, so it is decay: decreasing everywhere.

$f(3) = 80 \cdot \frac{1}{8} = 10$.

$f(-1) = 80 \cdot \left(\frac{1}{2}\right)^{-1} = 80 \cdot 2 = 160$. A negative exponent flips the fraction.
:::

:::example The graph of $y = a \cdot b^x$ passes through $(0, 4)$ and $(2, 36)$. Find $a$ and $b$.
The point at $x = 0$ gives $a$ directly: $a = 4$.

Then $36 = 4 \cdot b^2$, so $b^2 = 9$ and $b = 3$ (the base must be positive).

The function is $y = 4 \cdot 3^x$. Check: $4 \cdot 9 = 36$. ✓
:::

Drag $b$ above and below 1 to switch between growth and decay, and drag $a$ to move the $y$-intercept (tap it: it is always $(0, a)$). Notice the curve never crosses the $x$-axis.

:::graph Growth and decay
y = a * b^x
a = 3; range=1..6; step=1
b = 2; range=0.25..3; step=0.25
window: -6..6, -2..16
:::

> **Trap:** $a \cdot b^x$ is not $(ab)^x$. The exponent belongs to $b$ only. $3 \cdot 2^2 = 3 \cdot 4 = 12$, not $6^2 = 36$.

For growth by a percent (like "5% per year"), see the Modeling unit: that is the same function with $b = 1.05$.

:::try If $g(x) = 2 \cdot 3^x$, what is $g(3)$?
answer: $54$
verify: {"kind":"evaluate","expr":"2*3^3"}
$3^3 = 27$, then $2 \cdot 27 = 54$. (Not $6^3 = 216$.)
:::

:::try If $f(x) = 8\left(\frac{1}{2}\right)^x$, what is $f(-1)$?
answer: $16$
verify: {"kind":"evaluate","expr":"8*(1/2)^(-1)"}
$\left(\frac{1}{2}\right)^{-1} = 2$, so $f(-1) = 8 \cdot 2 = 16$. Going left on a decay graph, the outputs get **bigger**.
:::

## Common mistakes
1. **Using the wrong piece at the boundary.** For $f(x) = 2x + 1$ if $x < 3$, $x^2 - 4$ if $x \ge 3$: wrong: $f(3) = 7$. Right: $3 \ge 3$, so $f(3) = 9 - 4 = 5$.
2. **Not rounding up "or part of" units.** \$2 per extra hour or part, 2 h 20 min extra: wrong: $2\frac{1}{3} \times 2 = 4.67$. Right: 3 started hours, $3 \times 2 = 6$.
3. **Charging the whole amount instead of the overage.** \$30 covers 5 GB, \$8 per GB over; 9 GB: wrong: $30 + 8 \cdot 9 = 102$. Right: $30 + 8 \cdot 4 = 62$.
4. **Giving intervals in $y$-values, or the max's location instead of its value.** Wrong: "the maximum is $x = 1$." Right: "the maximum value is $3$, reached at $x = 1$."
5. **Computing $a \cdot b^x$ as $(ab)^x$.** Wrong: $3 \cdot 2^2 = 36$. Right: $3 \cdot 4 = 12$.

## Test-level practice
:::try Let $f(x) = \begin{cases} x^2 + 1 & \text{if } x < 0 \\ 3 - 2x & \text{if } 0 \le x < 4 \\ 7 & \text{if } x \ge 4 \end{cases}$. What is $f(-2) + f(4)$?
- **A.** $0$
- **B.** $12$
- **C.** $14$
- **D.** $5$
answer: $12$
verify: {"kind":"evaluate","expr":"((-2)^2 + 1) + 7"}
$-2 < 0$, so $f(-2) = (-2)^2 + 1 = 5$. $4 \ge 4$, so the third piece applies: $f(4) = 7$. Sum: $5 + 7 = 12$ (**B**).

If you chose A, you used the middle piece for $x = 4$: $3 - 8 = -5$, but that piece needs $x < 4$. If you chose C, you used the middle piece for $x = -2$: $3 + 4 = 7$. If you chose D, you found only $f(-2)$.
:::

:::try A courier charges \$12 for a package up to 2 pounds, plus \$3 for each additional pound or part of a pound. What is the charge for a 6.4-pound package?
- **A.** \$24
- **B.** \$25.20
- **C.** \$27
- **D.** \$31.20
answer: $27$
verify: {"kind":"evaluate","expr":"12 + 3*5"}
The weight over 2 pounds is $6.4 - 2 = 4.4$ pounds. That is 4 full pounds plus part of a fifth, so 5 charged pounds: $5 \times 3 = 15$. Total: $12 + 15 = 27$ dollars (**C**).

If you chose A, you dropped the partial pound (4 charges). If you chose B, you multiplied by $4.4$ instead of rounding up. If you chose D, you charged \$3 for all 6.4 pounds on top of the \$12.
:::

:::try The graph of $f$ is made of straight segments joining $(-5, -2)$, $(-1, 6)$, $(3, 6)$ and $(7, -4)$, in that order. Which statement is true?
- **A.** $f$ is increasing for $-1 < x < 3$.
- **B.** The maximum value of $f$ is $6$.
- **C.** $f$ is decreasing for $-5 < x < -1$.
- **D.** The minimum value of $f$ is $-2$.
answer: B — the highest height reached is 6
Sketch it: up from $(-5, -2)$ to $(-1, 6)$, flat to $(3, 6)$, down to $(7, -4)$.

The highest height anywhere is $6$, so **B** is true.

A is false: from $x = -1$ to $x = 3$ the height stays 6, so $f$ is constant there. C is false: from $-5$ to $-1$ the graph rises, so it is increasing. D is false: the right end, $(7, -4)$, is lower than $-2$; the minimum is $-4$.
:::

:::try The graph of $f(x) = a \cdot b^x$, with $b > 0$, passes through $(0, 6)$ and $(2, 54)$. What is $f(-1)$?
- **A.** $-18$
- **B.** $2$
- **C.** $18$
- **D.** $-2$
answer: $2$
verify: {"kind":"evaluate","expr":"6*3^(-1)"}
At $x = 0$ the output is $a$, so $a = 6$. Then $6b^2 = 54$, so $b^2 = 9$ and $b = 3$. Now $f(-1) = 6 \cdot 3^{-1} = \frac{6}{3} = 2$ (**B**).

If you chose A or D, you treated the negative exponent as making the answer negative; $3^{-1} = \frac{1}{3}$, which is positive. If you chose C, you computed $f(1)$ instead of $f(-1)$.
:::

## Key takeaways
- Piecewise: check the conditions, choose **one** piece, plug into that piece only. Watch which piece owns the boundary ($\le$ / $\ge$).
- Flat rate plus overage: charge only the units **over** the limit. "Or part of": round **up** to whole units.
- Increasing/decreasing/constant are read left to right and stated with $x$-intervals. Max/min **value** is a $y$-value.
- $f(x) > 0$ means above the $x$-axis; zeros are $x$-intercepts; $f(0)$ is the $y$-intercept.
- $y = a \cdot b^x$: $y$-intercept $a$; $b > 1$ growth, $0 < b < 1$ decay; outputs stay positive when $a > 0$; $b^{-1} = \frac{1}{b}$.
