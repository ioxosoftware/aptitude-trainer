---
id: quadratics-3
title: Parabolas, vertex, and word problems
unit: quadratics
order: 3
minutes: 24
practice: quadratics
---
The graph of a quadratic is a U-shaped curve called a parabola. Its turning point answers every "maximum" and "minimum" question, and real-world quadratics (thrown balls, areas) are solved with the same tools you already have.

## The shape: parabolas
The graph of $y = ax^2 + bx + c$ is a **parabola**: a symmetric U shape.

- If $a$ is **positive**, it opens **up** like a cup. It has a lowest point, a **minimum**.
- If $a$ is **negative**, it opens **down** like a hill. It has a highest point, a **maximum**.
- The turning point (the bottom of the cup or the top of the hill) is called the **vertex**.
- The parabola is a mirror image on either side of a vertical line through the vertex, called the **axis of symmetry**.
- Where it crosses the $x$-axis ($y = 0$) are the **roots**, the solutions of $ax^2 + bx + c = 0$.
- Where it crosses the $y$-axis ($x = 0$) is the point $(0, c)$.

Try it: drag $a$ from positive to negative and the cup turns into a hill. Tap the grey dots for the vertex, the roots and the $y$-intercept; the $y$-intercept is always $(0, c)$. Raise $c$ far enough and the roots disappear.

:::graph The parts of a parabola
y = ax^2 + bx + c
a = 1; range=-3..3; step=0.5
b = -2; range=-6..6; step=1
c = -3; range=-8..8; step=1
window: -10..10, -8..6
:::

> **Tip:** Questions about "the greatest height," "the maximum profit" or "the smallest value" are all vertex questions.

You can sketch most of a parabola from its equation in four quick steps: the direction (sign of $a$), the $y$-intercept ($c$), the roots (factor), and the vertex (halfway between the roots).

:::example Describe the graph of $y = -x^2 + 2x + 8$.
**Direction.** $a = -1$ is negative, so it opens down and has a maximum.

**$y$-intercept.** Put $x = 0$: $y = 8$. The point is $(0, 8)$.

**Roots.** Set $y = 0$: $-x^2 + 2x + 8 = 0$. Multiply every term by $-1$ to make factoring easier: $x^2 - 2x - 8 = 0$, so $(x - 4)(x + 2) = 0$. The roots are $x = 4$ and $x = -2$.

**Axis and vertex.** The axis of symmetry is halfway between the roots: $x = \frac{4 + (-2)}{2} = 1$. The top of the hill is at $x = 1$: $y = -1 + 2 + 8 = 9$. Vertex $(1, 9)$, so the maximum value is $9$.
:::

Symmetry gives free points. Every point on one side of the axis has a mirror partner the same distance away on the other side, at the same height. In the example, $(0, 8)$ is 1 unit left of the axis $x = 1$, so $(2, 8)$ is on the graph too. Check: $-4 + 4 + 8 = 8$. ✓

:::try What is the $y$-intercept of $y = 3x^2 - 5x - 2$? Give the $y$-value.
answer: $-2$
verify: {"kind":"evaluate","expr":"3x^2-5x-2","vars":{"x":0}}
At $x = 0$ the $x^2$ and $x$ terms are $0$, so $y = c = -2$. The point is $(0, -2)$.
:::

:::try A parabola has axis of symmetry $x = 2$ and passes through $(-1, 5)$. Another point on it has $y = 5$. What is its $x$-coordinate?
answer: $5$
verify: {"kind":"evaluate","expr":"2 + (2 - (-1))"}
$-1$ is $3$ units left of the axis $x = 2$. Its mirror partner is $3$ units right: $x = 2 + 3 = 5$. So $(5, 5)$ is on the parabola.
:::

## Finding the vertex
The $x$-coordinate of the vertex is

$$x = -\frac{b}{2a}$$

Why: the vertex sits exactly halfway between the two roots, because the parabola is symmetric. The roots add up to $-\frac{b}{a}$ (from the last lesson), so halfway is half of that: $-\frac{b}{2a}$. (The formula works even for a parabola that never crosses the $x$-axis.)

To get the **minimum or maximum value**, which is the $y$-coordinate, plug that $x$ back into the equation.

:::example Find the vertex of $y = 2x^2 - 12x + 7$.
$a = 2$, $b = -12$.

$x = -\frac{-12}{2 \cdot 2} = \frac{12}{4} = 3$.

$y = 2(3)^2 - 12(3) + 7 = 18 - 36 + 7 = -11$.

Vertex: $(3, -11)$. Since $a > 0$, this is a minimum: the smallest value of $y$ is $-11$.
:::

Some equations are already in **vertex form**, $y = a(x - h)^2 + k$. Then the vertex is simply $(h, k)$. For example, $y = (x - 3)^2 + 5$ has its vertex at $(3, 5)$, so its minimum value is $5$. That's because $(x - 3)^2$ is never negative, so the smallest it can be is $0$, at $x = 3$.

> **Trap:** In vertex form the sign of $h$ flips: $y = (x + 2)^2 - 1$ has vertex $(-2, -1)$, not $(2, -1)$.

This graph starts as $y = (x + 2)^2 - 1$, which is $h = -2$ and $k = -1$; tap the vertex to see $(-2, -1)$. Drag $h$ and watch the vertex move right when $h$ is positive, the opposite of the sign you see in $(x - h)$. $k$ moves it up and down, and a negative $a$ turns it into a hill.

:::graph Moving the vertex
y = a(x - h)^2 + k
a = 1; range=-3..3; step=0.5
h = -2; range=-6..6; step=1
k = -1; range=-8..8; step=1
:::

:::example Find the vertex and the maximum value of $y = -2(x + 1)^2 + 7$.
Rewrite the inside to match $x - h$: $x + 1 = x - (-1)$, so $h = -1$. And $k = 7$.

Vertex: $(-1, 7)$.

$a = -2$ is negative, so the parabola opens down and the vertex is the **highest** point. The maximum value is $7$.

Why: $-2(x + 1)^2$ is never positive, so $y$ can never be more than $7$; it equals $7$ only at $x = -1$.
:::

:::try What is the minimum value of $y = x^2 - 10x + 18$?
answer: $-7$
verify: {"kind":"evaluate","expr":"x^2 - 10x + 18","vars":{"x":5}}
$x = -\frac{-10}{2(1)} = 5$. Then $y = 25 - 50 + 18 = -7$.
:::

:::try What is the maximum value of $y = -x^2 + 6x - 5$?
answer: $4$
verify: {"kind":"evaluate","expr":"-x^2 + 6x - 5","vars":{"x":3}}
$a = -1$, so it opens down and has a maximum. $x = -\frac{6}{2(-1)} = 3$. Then $y = -9 + 18 - 5 = 4$.
:::

## Projectile height problems
When something is thrown or launched straight up, its height is often given by an equation like

$$h = -16t^2 + vt + h_0$$

where $h$ is the height in feet, $t$ is the time in seconds, $v$ is the starting upward speed and $h_0$ is the starting height. You don't need to know where the formula comes from. The test gives it to you. The $-16t^2$ makes $a$ negative, so the graph is a hill.

Two questions come up:
- **When is it highest, and how high?** That is the vertex: $t = -\frac{b}{2a}$, then plug in.
- **When does it hit the ground?** Ground means height $0$: solve $h = 0$.

:::example A ball's height is $h = -16t^2 + 64t$. Find the maximum height and when it lands.
Vertex time: $t = -\frac{64}{2(-16)} = \frac{64}{32} = 2$ seconds.

Height then: $h = -16(4) + 64(2) = -64 + 128 = 64$ feet.

Landing: set $h = 0$. Factor out $-16t$: $-16t(t - 4) = 0$.

$t = 0$ (the moment it is thrown) or $t = 4$. It lands after $4$ seconds.
:::

> **Tip:** With no starting height, the peak is exactly halfway to landing time: up for 2 seconds, down for 2 seconds. That's the symmetry of the parabola again.

:::try A ball's height is $h = -16t^2 + 32t + 48$. After how many seconds does it hit the ground?
answer: $3$
verify: {"kind":"evaluate","expr":"(-32 - sqrt(32^2 + 4*16*48))/(2*(-16))"}
Set $h = 0$ and divide by $-16$: $t^2 - 2t - 3 = 0$. Factor: $(t - 3)(t + 1) = 0$. Time can't be negative, so $t = 3$.
:::

:::try For the same ball, $h = -16t^2 + 32t + 48$, what is its maximum height in feet?
answer: $64$
verify: {"kind":"evaluate","expr":"-16t^2 + 32t + 48","vars":{"t":1}}
$t = -\frac{32}{2(-16)} = 1$. Then $h = -16 + 32 + 48 = 64$.
:::

## Area problems and rejecting impossible answers
Area word problems turn into quadratics because area multiplies two lengths. The method:

1. Let $w$ (or $x$) be the unknown, and write every length in terms of it.
2. Write the area equation: length $\times$ width $=$ area.
3. Move everything to one side and factor (or use the formula).
4. **Throw out any answer that makes no sense**: a negative length, a negative time, a non-whole number of people.

:::example A rectangular pad is 3 feet longer than it is wide. Its area is 40 square feet. Find the width.
Width $= w$, length $= w + 3$.

$w(w + 3) = 40$

$w^2 + 3w - 40 = 0$

$(w + 8)(w - 5) = 0$

$w = -8$ or $w = 5$. A width can't be negative, so the width is $5$ feet. (Check: $5 \times 8 = 40$. ✓)
:::

The same idea works for number puzzles:

:::example The product of two consecutive positive integers is 132. Find the smaller one.
Call them $n$ and $n + 1$. Then $n(n + 1) = 132$.

$n^2 + n - 132 = 0$

Two numbers that multiply to $-132$ and add to $1$: $12$ and $-11$.

$(n + 12)(n - 11) = 0$, so $n = -12$ or $n = 11$.

"Positive" rules out $-12$. The answer is $11$ (and $11 \times 12 = 132$ ✓).
:::

Sometimes the problem gives two facts about the rectangle instead of a relationship. Turn one fact into an expression for the other side.

:::example A rectangle has a perimeter of 26 meters and an area of 40 square meters. How long is its longer side?
Perimeter: $2(L + W) = 26$, so $L + W = 13$ and $L = 13 - W$.

Area: $W(13 - W) = 40$.

Expand: $13W - W^2 = 40$. Move everything to one side: $W^2 - 13W + 40 = 0$.

Product $40$, sum $-13$: $-5$ and $-8$. So $(W - 5)(W - 8) = 0$ and $W = 5$ or $W = 8$.

The two answers are the two sides: $5$ and $8$ (check: $5 + 8 = 13$, $5 \times 8 = 40$). The longer side is $8$ meters.
:::

> **Trap:** The negative root is often sitting in the answer choices, or the test offers the **other** dimension (the length when it asked for the width). Re-read what the question asked for before you pick.

:::try A garden's length is 3 meters less than twice its width. Its area is 54 square meters. What is its length, in meters?
answer: $9$
verify: {"kind":"evaluate","expr":"2*((3 + sqrt(9 + 432))/4) - 3"}
$w(2w - 3) = 54$, so $2w^2 - 3w - 54 = 0$. AC: $2 \cdot (-54) = -108$; product $-108$, sum $-3$: $-12$ and $9$. Split: $2w^2 - 12w + 9w - 54 = 2w(w - 6) + 9(w - 6) = (2w + 9)(w - 6)$. So $w = 6$ (the other root, $-\frac{9}{2}$, is negative). The question asks for the **length**: $2(6) - 3 = 9$. Check: $6 \times 9 = 54$. ✓
:::

:::try When each side of a square is increased by 3 inches, the new area is 64 square inches. What was the original side length?
answer: $5$
verify: {"kind":"evaluate","expr":"sqrt(64) - 3"}
$(s + 3)^2 = 64$, so $s + 3 = \pm 8$. That gives $s = 5$ or $s = -11$. A length can't be negative, so $s = 5$.
:::

## Common mistakes
1. **Dropping the minus in the vertex formula.** Wrong: $y = x^2 - 6x + 2$ has vertex at $x = \frac{-6}{2} = -3$. Right: $x = -\frac{-6}{2} = 3$.
2. **Keeping the sign of $h$ in vertex form.** Wrong: $y = (x - 4)^2 + 1$ has vertex $(-4, 1)$. Right: $(4, 1)$.
3. **Answering the wrong coordinate.** "What is the maximum height?" wants the $y$-value (the height), not the time $t$ when it happens. "When is it highest?" wants $t$.
4. **Keeping an impossible root.** A width of $-8$ or a time of $-1$ second is not an answer; throw it out.
5. **Answering the other dimension.** If you solved for the width but the question asked for the length, one more step remains.

## Test-level practice
:::try A ball is thrown upward from a platform. Its height in feet after $t$ seconds is $h = -16t^2 + 48t + 6$. What is the greatest height the ball reaches, in feet?
- **A.** $1.5$
- **B.** $36$
- **C.** $42$
- **D.** $78$
answer: $42$
verify: {"kind":"evaluate","expr":"-16t^2 + 48t + 6","vars":{"t":1.5}}
Vertex time: $t = -\frac{48}{2(-16)} = \frac{48}{32} = 1.5$ seconds.

Height then: $(1.5)^2 = 2.25$, and $-16 \cdot 2.25 = -36$. So $h = -36 + 48(1.5) + 6 = -36 + 72 + 6 = 42$ feet (**C**).

If you chose A, you gave the time, not the height. If you chose D, you left out the $-16t^2$ term. If you chose B, you forgot the starting height of $6$.
:::

:::try A rectangular metal sheet is 10 inches by 6 inches. A strip $x$ inches wide is cut off one long side and a strip $x$ inches wide is cut off one short side, leaving a rectangle of $(10 - x)$ by $(6 - x)$ inches with area 32 square inches. What is $x$?
- **A.** $2$
- **B.** $4$
- **C.** $8$
- **D.** $14$
answer: $2$
verify: {"kind":"evaluate","expr":"(16 - sqrt(256 - 112))/2"}
$(10 - x)(6 - x) = 32$. Expand: $60 - 10x - 6x + x^2 = 32$, so $x^2 - 16x + 28 = 0$.

Product $28$, sum $-16$: $-2$ and $-14$. $(x - 2)(x - 14) = 0$, so $x = 2$ or $x = 14$.

You can't cut a 14-inch strip from a 6-inch side, so $x = 2$ (**A**). Check: $8 \times 4 = 32$. ✓

If you chose D, you kept the root that is impossible here.
:::

:::try What is the maximum value of $y = -3x^2 + 12x - 5$?
- **A.** $2$
- **B.** $7$
- **C.** $-5$
- **D.** $31$
answer: $7$
verify: {"kind":"evaluate","expr":"-3x^2 + 12x - 5","vars":{"x":2}}
$a = -3$, so the parabola opens down and has a maximum. Vertex: $x = -\frac{12}{2(-3)} = 2$.

$y = -3(2)^2 + 12(2) - 5 = -12 + 24 - 5 = 7$ (**B**).

If you chose A, you stopped at the $x$-coordinate. If you chose D, you computed $-3(2)^2$ as $+12$; the square happens first, then the $-3$. If you chose C, you gave the $y$-intercept.
:::

:::try A shop's daily profit, in dollars, is $P = -2x^2 + 40x - 150$, where $x$ is the price of its item in dollars. What is the greatest daily profit the shop can make?
- **A.** \$10
- **B.** \$50
- **C.** \$150
- **D.** \$250
answer: $50$
verify: {"kind":"evaluate","expr":"-2x^2 + 40x - 150","vars":{"x":10}}
Profit is greatest at the vertex: $x = -\frac{40}{2(-2)} = 10$.

$P = -2(100) + 40(10) - 150 = -200 + 400 - 150 = 50$. The greatest profit is \$50 (**B**).

If you chose A, you gave the best price, not the profit. If you chose D, you dropped the $-2x^2$ term.
:::

## Key takeaways
- $a > 0$: parabola opens up, vertex is a minimum. $a < 0$: opens down, vertex is a maximum.
- Vertex: $x = -\frac{b}{2a}$, then plug in to get the max or min value.
- Vertex form $y = a(x - h)^2 + k$ has vertex $(h, k)$. Watch the sign of $h$.
- Height problems: highest point is the vertex; "hits the ground" means solve $h = 0$.
- Area problems: set up length $\times$ width, get it to $= 0$, factor, and reject negative or impossible answers.
