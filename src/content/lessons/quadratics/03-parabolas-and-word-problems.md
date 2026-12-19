---
id: quadratics-3
title: Parabolas, vertex, and word problems
unit: quadratics
order: 3
minutes: 14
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

> **Tip:** Questions about "the greatest height," "the maximum profit" or "the smallest value" are all vertex questions.

## Finding the vertex
The $x$-coordinate of the vertex is

$$x = -\frac{b}{2a}$$

Why: the vertex sits exactly halfway between the two roots, because the parabola is symmetric. The roots add up to $-\frac{b}{a}$ (from the last lesson), so halfway is half of that: $-\frac{b}{2a}$.

To get the **minimum or maximum value**, which is the $y$-coordinate, plug that $x$ back into the equation.

:::example Find the vertex of $y = 2x^2 - 12x + 7$.
$a = 2$, $b = -12$.

$x = -\frac{-12}{2 \cdot 2} = \frac{12}{4} = 3$.

$y = 2(3)^2 - 12(3) + 7 = 18 - 36 + 7 = -11$.

Vertex: $(3, -11)$. Since $a > 0$, this is a minimum: the smallest value of $y$ is $-11$.
:::

Some equations are already in **vertex form**, $y = a(x - h)^2 + k$. Then the vertex is simply $(h, k)$. For example, $y = (x - 3)^2 + 5$ has its vertex at $(3, 5)$, so its minimum value is $5$. That's because $(x - 3)^2$ is never negative, so the smallest it can be is $0$, at $x = 3$.

> **Trap:** In vertex form the sign of $h$ flips: $y = (x + 2)^2 - 1$ has vertex $(-2, -1)$, not $(2, -1)$.

:::try What is the minimum value of $y = x^2 + 8x + 10$?
answer: $-6$
verify: {"kind":"evaluate","expr":"x^2 + 8x + 10","vars":{"x":-4}}
$x = -\frac{8}{2} = -4$. Then $y = 16 - 32 + 10 = -6$.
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

> **Trap:** The negative root is often sitting in the answer choices, or the test offers the **other** dimension (the length when it asked for the width). Re-read what the question asked for before you pick.

:::try A cabinet top's length is 2 inches more than twice its width. Its area is 60 square inches. What is its length, in inches?
answer: $12$
verify: {"kind":"evaluate","expr":"2*((-1 + sqrt(1 + 120))/2) + 2"}
$w(2w + 2) = 60$, so $2w^2 + 2w - 60 = 0$. Divide by 2: $w^2 + w - 30 = 0$, so $(w + 6)(w - 5) = 0$ and $w = 5$. The length is $2(5) + 2 = 12$.
:::

:::try When each side of a square is increased by 3 inches, the new area is 64 square inches. What was the original side length?
answer: $5$
verify: {"kind":"evaluate","expr":"sqrt(64) - 3"}
$(s + 3)^2 = 64$, so $s + 3 = \pm 8$. That gives $s = 5$ or $s = -11$. A length can't be negative, so $s = 5$.
:::

## Key takeaways
- $a > 0$: parabola opens up, vertex is a minimum. $a < 0$: opens down, vertex is a maximum.
- Vertex: $x = -\frac{b}{2a}$, then plug in to get the max or min value.
- Vertex form $y = a(x - h)^2 + k$ has vertex $(h, k)$. Watch the sign of $h$.
- Height problems: highest point is the vertex; "hits the ground" means solve $h = 0$.
- Area problems: set up length $\times$ width, get it to $= 0$, factor, and reject negative or impossible answers.
