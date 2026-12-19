---
id: quadratics-4
title: Completing the square and vertex form
unit: quadratics
order: 4
minutes: 22
practice: quadratics
---
Completing the square turns any quadratic into "something squared equals a number." That one move solves equations that don't factor, and it rewrites $y = ax^2 + bx + c$ in vertex form so you can read the maximum or minimum straight off the page.

## Why perfect squares are easy
A **perfect square trinomial** is what you get when you square a binomial (a two-term group):

$$(x + d)^2 = x^2 + 2dx + d^2$$

Look at the pattern. The middle number is $2d$, and the last number is $d^2$. So if you know the middle number, you can work out the last one: **take half of the middle number, then square it.**

| Start with | Half of the middle number | Square it | Perfect square |
| --- | --- | --- | --- |
| $x^2 + 6x$ | $3$ | $9$ | $x^2 + 6x + 9 = (x + 3)^2$ |
| $x^2 - 10x$ | $-5$ | $25$ | $x^2 - 10x + 25 = (x - 5)^2$ |
| $x^2 + 3x$ | $\frac{3}{2}$ | $\frac{9}{4}$ | $x^2 + 3x + \frac{9}{4} = \left(x + \frac{3}{2}\right)^2$ |

Notice the sign inside the parentheses matches the sign of the middle term, and the number added is always **positive** (a square is never negative).

Why bother? Because a squared expression is easy to solve and easy to read. $(x + 3)^2 = 16$ is a one-step square-root problem, and $(x + 3)^2$ is smallest (zero) exactly at $x = -3$.

:::example What number must be added to $x^2 - 16x$ to make a perfect square trinomial? Write the result as a square.
The middle number is $-16$. Half of it is $-8$.

Square it: $(-8)^2 = 64$.

So add $64$: $x^2 - 16x + 64 = (x - 8)^2$.

Check by multiplying out: $(x - 8)(x - 8) = x^2 - 8x - 8x + 64 = x^2 - 16x + 64$. ✓
:::

:::try What value of $c$ makes $x^2 - 14x + c$ a perfect square trinomial?
answer: $49$
verify: {"kind":"evaluate","expr":"(-14/2)^2"}
Half of $-14$ is $-7$, and $(-7)^2 = 49$. So $x^2 - 14x + 49 = (x - 7)^2$.
:::

## Completing the square to solve
Here is the method for an equation $x^2 + bx + c = 0$ (the number in front of $x^2$ is $1$):

1. Move the constant to the right side: $x^2 + bx = -c$.
2. Add $\left(\frac{b}{2}\right)^2$ to **both** sides. (Adding the same number to both sides keeps the equation balanced.)
3. Write the left side as a square: $\left(x + \frac{b}{2}\right)^2$.
4. Take the square root of both sides, with $\pm$.
5. Solve the two small equations.

:::example Solve $x^2 + 6x - 7 = 0$ by completing the square.
Move the $-7$: $x^2 + 6x = 7$.

Half of $6$ is $3$, and $3^2 = 9$. Add $9$ to both sides:

$$x^2 + 6x + 9 = 7 + 9$$

$$(x + 3)^2 = 16$$

Square root: $x + 3 = \pm 4$.

Plus: $x + 3 = 4$, so $x = 1$. Minus: $x + 3 = -4$, so $x = -7$.

Check $x = 1$: $1 + 6 - 7 = 0$. ✓ (This one also factors as $(x + 7)(x - 1)$, which is a good way to trust the method.)
:::

The method really pays off when the quadratic does **not** factor:

:::example Solve $x^2 - 4x - 3 = 0$.
Move the $-3$: $x^2 - 4x = 3$.

Half of $-4$ is $-2$, and $(-2)^2 = 4$. Add $4$ to both sides:

$$(x - 2)^2 = 7$$

Square root: $x - 2 = \pm\sqrt{7}$.

$$x = 2 \pm \sqrt{7}$$

The quadratic formula gives the same thing: $\frac{4 \pm \sqrt{16 + 12}}{2} = \frac{4 \pm 2\sqrt{7}}{2} = 2 \pm \sqrt{7}$.
:::

> **Trap:** Add $\left(\frac{b}{2}\right)^2$ to **both** sides. Adding $9$ on the left only, in the first example, would give $(x + 3)^2 = 7$ and two wrong answers.

:::try Solve $x^2 + 8x + 3 = 0$ by completing the square.
answer: $x = -4 \pm \sqrt{13}$
verify: {"kind":"quadraticRoots","a":1,"b":8,"c":3}
Move the 3: $x^2 + 8x = -3$. Half of 8 is 4, and $4^2 = 16$. Add 16 to both sides: $(x + 4)^2 = 13$. So $x + 4 = \pm\sqrt{13}$ and $x = -4 \pm \sqrt{13}$.
:::

## When a is not 1 or b is odd
The method needs the number in front of $x^2$ to be $1$. If it isn't, **divide every term by $a$ first**. If $b$ is odd, half of $b$ is a fraction; that is fine, just keep it as a fraction.

:::example Solve $2x^2 - 12x + 10 = 0$.
Divide every term by $2$: $x^2 - 6x + 5 = 0$.

Move the $5$: $x^2 - 6x = -5$.

Half of $-6$ is $-3$, and $(-3)^2 = 9$. Add $9$ to both sides:

$$(x - 3)^2 = 4$$

Square root: $x - 3 = \pm 2$, so $x = 5$ or $x = 1$.

Check $x = 5$: $2(25) - 60 + 10 = 50 - 60 + 10 = 0$. ✓
:::

:::example Solve $x^2 + 3x - 4 = 0$ by completing the square.
Move the $-4$: $x^2 + 3x = 4$.

Half of $3$ is $\frac{3}{2}$, and $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$. Add it to both sides. On the right, write $4$ as $\frac{16}{4}$:

$$\left(x + \frac{3}{2}\right)^2 = \frac{16}{4} + \frac{9}{4} = \frac{25}{4}$$

Square root: $x + \frac{3}{2} = \pm\frac{5}{2}$.

Plus: $x = \frac{5}{2} - \frac{3}{2} = 1$. Minus: $x = -\frac{5}{2} - \frac{3}{2} = -4$.

(Factoring agrees: $(x + 4)(x - 1) = 0$.)
:::

> **Tip:** On a no-calculator test, completing the square is fastest when $b$ is even and $a = 1$. When $b$ is odd or $a$ is awkward, the quadratic formula is usually less work. Both always give the same answers.

:::try Solve $3x^2 + 6x - 9 = 0$ by completing the square.
answer: $x = 1$ and $x = -3$
verify: {"kind":"quadraticRoots","a":3,"b":6,"c":-9}
Divide by 3: $x^2 + 2x - 3 = 0$. Move the $-3$: $x^2 + 2x = 3$. Add $1$: $(x + 1)^2 = 4$. So $x + 1 = \pm 2$, giving $x = 1$ or $x = -3$.
:::

## Converting to vertex form
**Vertex form** is $y = a(x - h)^2 + k$, and its vertex is $(h, k)$. To get there from $y = x^2 + bx + c$, complete the square **on one side only**: add $\left(\frac{b}{2}\right)^2$ and immediately subtract it again, so the value doesn't change.

:::example Write $y = x^2 - 8x + 10$ in vertex form.
Half of $-8$ is $-4$, and $(-4)^2 = 16$. Add and subtract $16$:

$$y = (x^2 - 8x + 16) - 16 + 10$$

The group is a perfect square:

$$y = (x - 4)^2 - 6$$

Vertex: $(4, -6)$. Check with $x = -\frac{b}{2a} = \frac{8}{2} = 4$: $y = 16 - 32 + 10 = -6$. ✓
:::

When $a$ is not $1$, factor $a$ out of the $x^2$ and $x$ terms first. The number you add inside the parentheses gets **multiplied by $a$**, so that is what you must subtract outside.

:::example Write $y = 2x^2 + 12x + 7$ in vertex form.
Factor $2$ out of the first two terms:

$$y = 2(x^2 + 6x) + 7$$

Inside, half of $6$ is $3$ and $3^2 = 9$. Add $9$ inside the parentheses. Because of the $2$ in front, that really adds $2 \cdot 9 = 18$, so subtract $18$ outside:

$$y = 2(x^2 + 6x + 9) - 18 + 7$$

$$y = 2(x + 3)^2 - 11$$

Vertex: $(-3, -11)$. Check: $x = -\frac{12}{2 \cdot 2} = -3$ and $y = 2(9) - 36 + 7 = -11$. ✓
:::

:::example Write $y = -x^2 + 4x + 1$ in vertex form and give its maximum value.
Factor $-1$ out of the first two terms. Careful: the $+4x$ becomes $-4x$ inside:

$$y = -(x^2 - 4x) + 1$$

Half of $-4$ is $-2$ and $(-2)^2 = 4$. Adding $4$ inside really adds $-1 \cdot 4 = -4$, so add $4$ outside to balance:

$$y = -(x^2 - 4x + 4) + 4 + 1 = -(x - 2)^2 + 5$$

$a = -1$ is negative, so the vertex $(2, 5)$ is the highest point. The maximum value is $5$. Check: $-(2)^2 + 4(2) + 1 = -4 + 8 + 1 = 5$. ✓
:::

The graph shows $y = x^2 + bx + c$ with the point $\left(-\frac{b}{2}, c - \left(\frac{b}{2}\right)^2\right)$, the vertex that completing the square predicts. It starts at the first example: tap the lowest point and it reads $(4, -6)$. Drag $b$ and $c$ and notice the labeled point always sits exactly on the bottom of the U. (On the test you do this by hand; the graph shows why it works.)

:::graph Completing the square finds the vertex
y = x^2 + bx + c
b = -8; range=-10..10; step=1
c = 10; range=-10..20; step=1
(-b/2, c - (b/2)^2); label=vertex
window: -10..12, -12..14
:::

:::try Write $y = x^2 + 10x + 18$ in vertex form.
answer: $y = (x + 5)^2 - 7$
verify: {"kind":"equivalent","expr":"x^2+10x+18"}
Half of 10 is 5, and $5^2 = 25$. $y = (x^2 + 10x + 25) - 25 + 18 = (x + 5)^2 - 7$. The vertex is $(-5, -7)$.
:::

## Reading the maximum or minimum from vertex form
Vertex form tells you the extreme value at a glance. In $y = a(x - h)^2 + k$:

- $(x - h)^2$ is never negative, and it equals $0$ only at $x = h$.
- If $a > 0$, the term $a(x - h)^2$ can only **add** to $k$. So $k$ is the **minimum** value, reached at $x = h$, and the range is $y \ge k$.
- If $a < 0$, the term can only **subtract** from $k$. So $k$ is the **maximum** value, reached at $x = h$, and the range is $y \le k$.

Vertex form also gives the $x$-intercepts quickly: set $y = 0$ and use the square-root method.

:::example For $y = 3(x - 1)^2 - 12$, find the minimum value and the $x$-intercepts.
$a = 3 > 0$, so the vertex $(1, -12)$ is the lowest point. The minimum value is $-12$, at $x = 1$.

$x$-intercepts: set $y = 0$.

$$3(x - 1)^2 - 12 = 0$$

$$3(x - 1)^2 = 12, \text{ so } (x - 1)^2 = 4$$

$x - 1 = \pm 2$, so $x = 3$ or $x = -1$. The intercepts sit $2$ units on each side of $x = 1$: that's the symmetry of the parabola.
:::

:::example A shop's weekly profit, in dollars, is $P = -5(x - 12)^2 + 720$, where $x$ is the price of its product in dollars. What price gives the greatest profit, and what is that profit?
$a = -5 < 0$, so the vertex is the highest point. Vertex: $(12, 720)$.

The best price is \$12, and the greatest weekly profit is \$720.

Read the question carefully: "what price" wants $h = 12$; "what profit" wants $k = 720$.
:::

Drag $a$ below. The vertex stays at $(1, -12)$ while the U gets wider or narrower, so $a$ never changes where the max or min is, only whether it is a max or a min. Make $a$ negative and the minimum turns into a maximum.

:::graph a changes the width, not the vertex
y = a(x - 1)^2 - 12
a = 3; range=-3..3; step=0.5
window: -8..10, -20..8
:::

:::try What is the smallest value of $y = 2(x + 3)^2 + 5$?
answer: $5$
verify: {"kind":"evaluate","expr":"2(x+3)^2+5","vars":{"x":-3}}
$a = 2 > 0$, so the vertex $(-3, 5)$ is the lowest point. The smallest value is $k = 5$, at $x = -3$.
:::

## Common mistakes
1. **Adding the square to one side only.** Wrong: $x^2 + 6x = 7$ becomes $(x + 3)^2 = 7$. Right: add $9$ to both sides, $(x + 3)^2 = 16$.
2. **Adding half of $b$, or $b^2$, instead of $\left(\frac{b}{2}\right)^2$.** For $x^2 + 10x$: wrong: add $5$ or $100$. Right: add $25$.
3. **Forgetting the factor $a$ when converting.** Wrong: $2(x^2 + 6x + 9) - 9 + 7$. Right: the $9$ inside is worth $18$, so $2(x^2 + 6x + 9) - 18 + 7 = 2(x + 3)^2 - 11$.
4. **Reading the sign of $h$ straight off.** Wrong: $y = (x + 5)^2 - 7$ has vertex $(5, -7)$. Right: $(-5, -7)$.
5. **Forgetting $\pm$ when solving.** Wrong: $(x - 2)^2 = 7$ gives $x = 2 + \sqrt{7}$ only. Right: $x = 2 \pm \sqrt{7}$.

## Test-level practice
:::try Which equation is $y = x^2 - 6x + 11$ written in vertex form?
- **A.** $y = (x - 3)^2 + 2$
- **B.** $y = (x + 3)^2 + 2$
- **C.** $y = (x - 3)^2 + 11$
- **D.** $y = (x - 3)^2 + 20$
answer: $y = (x - 3)^2 + 2$
verify: {"kind":"equivalent","expr":"x^2-6x+11"}
Half of $-6$ is $-3$, and $(-3)^2 = 9$. Add and subtract 9: $y = (x^2 - 6x + 9) - 9 + 11 = (x - 3)^2 + 2$ (**A**).

If you chose B, you put the wrong sign inside: $(x + 3)^2$ has middle term $+6x$. If you chose C, you added 9 but never subtracted it, which changes the function. If you chose D, you added 9 to the 11 instead of subtracting it.
:::

:::try Solve $x^2 - 10x + 18 = 0$ by completing the square.
- **A.** $x = 5 \pm \sqrt{7}$
- **B.** $x = -5 \pm \sqrt{7}$
- **C.** $x = 5 \pm \sqrt{43}$
- **D.** $x = 5 \pm 7$
answer: $x = 5 \pm \sqrt{7}$
verify: {"kind":"quadraticRoots","a":1,"b":-10,"c":18}
Move the 18: $x^2 - 10x = -18$. Half of $-10$ is $-5$ and $(-5)^2 = 25$. Add 25 to both sides: $(x - 5)^2 = 7$. So $x - 5 = \pm\sqrt{7}$ and $x = 5 \pm \sqrt{7}$ (**A**).

If you chose B, you flipped the sign: $(x - 5)^2 = 7$ means $x = 5 \pm \dots$. If you chose C, you moved 18 to the right as $+18$ instead of $-18$, getting $(x - 5)^2 = 43$. If you chose D, you dropped the square root: $\pm\sqrt{7}$, not $\pm 7$.
:::

:::try What is the maximum value of $y = -2x^2 + 8x + 3$?
- **A.** $2$
- **B.** $7$
- **C.** $11$
- **D.** $-5$
answer: $11$
verify: {"kind":"evaluate","expr":"-2x^2+8x+3","vars":{"x":2}}
Factor $-2$ out of the first two terms: $y = -2(x^2 - 4x) + 3$. Inside, add 4 to complete the square; that is worth $-2 \cdot 4 = -8$, so add 8 outside: $y = -2(x - 2)^2 + 8 + 3 = -2(x - 2)^2 + 11$. Since $a < 0$, the maximum is $11$ (**C**). Check: $-2(4) + 16 + 3 = 11$. ✓

If you chose A, you gave the $x$-coordinate of the vertex. If you chose B, you added only 4 outside, forgetting the factor $-2$. If you chose D, you subtracted 8 instead of adding it.
:::

:::try The graph of $y = x^2 + bx + c$ has its vertex at $(3, -5)$. What is the value of $c$?
- **A.** $-5$
- **B.** $4$
- **C.** $14$
- **D.** $-6$
answer: $4$
verify: {"kind":"evaluate","expr":"(x-3)^2-5","vars":{"x":0}}
Since the number in front of $x^2$ is 1, the vertex form is $y = (x - 3)^2 - 5$. Multiply out: $x^2 - 6x + 9 - 5 = x^2 - 6x + 4$. So $c = 4$ (**B**). (Quick check: $c$ is the $y$-intercept, and $(0 - 3)^2 - 5 = 4$.)

If you chose A, you used the vertex's $y$-value as $c$; that is only true when the vertex is on the $y$-axis. If you chose C, you computed $9 - (-5)$. If you chose D, you found $b$ instead of $c$.
:::

## Key takeaways
- To complete the square on $x^2 + bx$, add $\left(\frac{b}{2}\right)^2$: then $x^2 + bx + \left(\frac{b}{2}\right)^2 = \left(x + \frac{b}{2}\right)^2$.
- To solve: move the constant, add $\left(\frac{b}{2}\right)^2$ to **both** sides, square-root with $\pm$. Divide by $a$ first if $a \ne 1$.
- To convert to vertex form: add and subtract $\left(\frac{b}{2}\right)^2$ on the same side; with $a \ne 1$, the inside number is worth $a$ times as much outside.
- In $y = a(x - h)^2 + k$: vertex $(h, k)$; $a > 0$ means minimum $k$, $a < 0$ means maximum $k$, both at $x = h$.
