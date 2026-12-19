---
id: quadratics-2
title: The quadratic formula and the discriminant
unit: quadratics
order: 2
minutes: 14
practice: quadratics
---
Factoring is fast, but many quadratics don't factor with whole numbers. The quadratic formula solves **every** quadratic, and one piece of it, the discriminant, tells you how many solutions there are before you do any more work.

## The formula and how to use it
For any equation in standard form $ax^2 + bx + c = 0$:

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

Read it as: "negative $b$, plus or minus the square root of $b$ squared minus $4ac$, all over $2a$." The $\pm$ gives the two solutions.

Step by step:
1. Put the equation in standard form (one side $= 0$).
2. Write down $a$, $b$ and $c$, **including their signs**.
3. Compute the part under the root first: $b^2 - 4ac$.
4. Take its square root.
5. Plug into the formula and simplify both the $+$ and the $-$ versions.

:::example Solve $2x^2 + 5x - 3 = 0$
$a = 2$, $b = 5$, $c = -3$.

Under the root: $b^2 - 4ac = 25 - 4(2)(-3) = 25 + 24 = 49$.

$\sqrt{49} = 7$.

$$x = \frac{-5 \pm 7}{4}$$

Plus: $\frac{-5 + 7}{4} = \frac{2}{4} = \frac{1}{2}$.

Minus: $\frac{-5 - 7}{4} = \frac{-12}{4} = -3$.
:::

> **Trap:** When $c$ is negative, $-4ac$ becomes **plus**. Above, $-4(2)(-3) = +24$. Sign slips here cause most quadratic-formula mistakes. Also, $b^2$ is never negative: if $b = -6$, then $b^2 = 36$.

:::try Solve $2x^2 - 7x + 3 = 0$ with the formula.
answer: $x = 3$ and $x = \frac{1}{2}$
verify: {"kind":"quadraticRoots","a":2,"b":-7,"c":3}
$b^2 - 4ac = 49 - 24 = 25$, root $5$. $x = \frac{7 \pm 5}{4}$, which gives $\frac{12}{4} = 3$ and $\frac{2}{4} = \frac{1}{2}$.
:::

## When the answer has a radical
If $b^2 - 4ac$ is not a perfect square, the answer keeps a square root. You need to simplify it:

1. **Simplify the root.** Pull out the biggest perfect-square factor: $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$.
2. **Divide every term on top by the bottom** (only if all of them divide evenly).

:::example Solve $x^2 - 4x + 1 = 0$
$a = 1$, $b = -4$, $c = 1$.

Under the root: $(-4)^2 - 4(1)(1) = 16 - 4 = 12$.

$\sqrt{12} = 2\sqrt{3}$.

$$x = \frac{4 \pm 2\sqrt{3}}{2}$$

Divide **both** terms on top by 2:

$$x = 2 \pm \sqrt{3}$$
:::

> **Trap:** $\frac{4 \pm 2\sqrt{3}}{2}$ is **not** $4 \pm \sqrt{3}$. You must divide the $4$ by 2 as well. Every term on top gets divided.

:::try Solve $x^2 + 6x + 4 = 0$
answer: $x = -3 \pm \sqrt{5}$
verify: {"kind":"quadraticRoots","a":1,"b":6,"c":4}
$b^2 - 4ac = 36 - 16 = 20$ and $\sqrt{20} = 2\sqrt{5}$. So $x = \frac{-6 \pm 2\sqrt{5}}{2} = -3 \pm \sqrt{5}$.
:::

## The discriminant: how many solutions
The part under the root, $b^2 - 4ac$, is called the **discriminant**. You can't take the square root of a negative number (in real numbers), and $\pm 0$ is just $0$. So the discriminant tells you how many real solutions there are:

| $b^2 - 4ac$ is | Number of real solutions | Why |
| --- | --- | --- |
| positive | 2 | $\pm$ a positive root gives two different answers |
| zero | 1 | $\pm 0$ adds nothing, so both answers are the same |
| negative | 0 | no real square root of a negative |

If the discriminant is a positive **perfect square** ($1, 4, 9, 16, \ldots$), the equation also factors nicely with whole numbers or fractions.

:::example How many real solutions does $x^2 + 4x + 7 = 0$ have?
$b^2 - 4ac = 16 - 4(1)(7) = 16 - 28 = -12$.

Negative, so **no** real solutions.
:::

:::example For what value of $c$ does $x^2 - 10x + c = 0$ have exactly one solution?
Exactly one solution means the discriminant is zero.

$(-10)^2 - 4(1)(c) = 0$

$100 - 4c = 0$

$c = 25$

Check: $x^2 - 10x + 25 = (x - 5)^2$, a perfect square, with the single solution $x = 5$.
:::

:::try What is the discriminant of $2x^2 - 3x + 5 = 0$?
answer: $-31$
verify: {"kind":"evaluate","expr":"(-3)^2 - 4*2*5"}
$(-3)^2 - 4(2)(5) = 9 - 40 = -31$. It is negative, so this equation has no real solutions.
:::

:::try For what value of $k$ does $x^2 + 8x + k = 0$ have exactly one solution?
answer: $k = 16$
verify: {"kind":"solveLinear","equation":"64 - 4k = 0","variable":"k"}
Set the discriminant to zero: $64 - 4k = 0$, so $k = 16$. Then $x^2 + 8x + 16 = (x + 4)^2$.
:::

## Sum and product of roots shortcut
Some questions ask only for the **sum** or the **product** of the solutions. You don't need to find the solutions at all:

$$\text{sum} = -\frac{b}{a} \qquad \text{product} = \frac{c}{a}$$

Why: if the solutions are $r$ and $s$, the equation is $a(x - r)(x - s) = 0$. Multiplying out gives $a\left(x^2 - (r + s)x + rs\right)$. Matching this with $ax^2 + bx + c$ shows $b = -a(r + s)$ and $c = a \cdot rs$.

:::example For $2x^2 - 8x + 3 = 0$, find the sum and the product of the solutions.
$a = 2$, $b = -8$, $c = 3$.

Sum: $-\frac{-8}{2} = 4$.

Product: $\frac{3}{2}$.
:::

You can push this further. The squares of the roots can be found from the sum and product, using $r^2 + s^2 = (r + s)^2 - 2rs$.

:::example The solutions of $x^2 - 7x + 10 = 0$ are $r$ and $s$. Find $r^2 + s^2$.
Sum $= 7$, product $= 10$.

$r^2 + s^2 = 7^2 - 2(10) = 49 - 20 = 29$.

Check: the roots are $2$ and $5$, and $4 + 25 = 29$. ✓
:::

> **Tip:** The sign on the sum is the easy one to miss: sum $= -\frac{b}{a}$. For $x^2 - 7x + 10$, $b = -7$, so the sum is $+7$.

:::try What is the product of the solutions of $3x^2 + 5x - 12 = 0$?
answer: $-4$
verify: {"kind":"evaluate","expr":"-12/3"}
Product $= \frac{c}{a} = \frac{-12}{3} = -4$.
:::

:::try What is the sum of the solutions of $4x^2 - 12x - 7 = 0$?
answer: $3$
verify: {"kind":"evaluate","expr":"-(-12)/4"}
Sum $= -\frac{b}{a} = -\frac{-12}{4} = 3$. (The actual roots are $\frac{7}{2}$ and $-\frac{1}{2}$, which do add to $3$.)
:::

## Key takeaways
- $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ solves any quadratic in standard form.
- Write $a$, $b$, $c$ with their signs, and compute $b^2 - 4ac$ first.
- Simplify radicals, then divide **every** term on top by the bottom.
- Discriminant $b^2 - 4ac$: positive means 2 solutions, zero means 1, negative means none.
- Sum of roots $= -\frac{b}{a}$, product $= \frac{c}{a}$.
