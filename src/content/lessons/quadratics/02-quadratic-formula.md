---
id: quadratics-2
title: The quadratic formula and the discriminant
unit: quadratics
order: 2
minutes: 22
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

When $a$ is not $1$, the bottom is $2a$, and the top may not divide evenly. Then pull the common factor out of the top and cancel it with the bottom.

:::example Solve $2x^2 + 2x - 1 = 0$
$a = 2$, $b = 2$, $c = -1$.

Under the root: $2^2 - 4(2)(-1) = 4 + 8 = 12$, and $\sqrt{12} = 2\sqrt{3}$.

$$x = \frac{-2 \pm 2\sqrt{3}}{4}$$

The bottom is $2a = 4$. Both terms on top have a factor $2$, but $4$ does not divide them. Factor out the $2$ on top: $\frac{2(-1 \pm \sqrt{3})}{4}$. Cancel $2$ with $4$:

$$x = \frac{-1 \pm \sqrt{3}}{2}$$
:::

:::try Solve $x^2 - 2x - 2 = 0$
answer: $x = 1 \pm \sqrt{3}$
verify: {"kind":"quadraticRoots","a":1,"b":-2,"c":-2}
$b^2 - 4ac = 4 - 4(1)(-2) = 4 + 8 = 12$ and $\sqrt{12} = 2\sqrt{3}$. So $x = \frac{2 \pm 2\sqrt{3}}{2} = 1 \pm \sqrt{3}$.
:::

## The discriminant: how many solutions
The part under the root, $b^2 - 4ac$, is called the **discriminant**. You can't take the square root of a negative number (in real numbers), and $\pm 0$ is just $0$. So the discriminant tells you how many real solutions there are:

| $b^2 - 4ac$ is | Number of real solutions | Why |
| --- | --- | --- |
| positive | 2 | $\pm$ a positive root gives two different answers |
| zero | 1 | $\pm 0$ adds nothing, so both answers are the same |
| negative | 0 | no real square root of a negative |

If $a$, $b$ and $c$ are whole numbers and the discriminant is a **perfect square** ($0, 1, 4, 9, 16, \ldots$), the solutions are whole numbers or fractions, so the equation can be factored. If it is positive but not a perfect square, the two solutions have square roots in them.

:::example How many real solutions does $x^2 + 4x + 7 = 0$ have?
$b^2 - 4ac = 16 - 4(1)(7) = 16 - 28 = -12$.

Negative, so **no** real solutions.
:::

:::example For what value of $c$ does $x^2 - 12x + c = 0$ have exactly one solution?
Exactly one solution means the discriminant is zero.

$(-12)^2 - 4(1)(c) = 0$

$144 - 4c = 0$

$4c = 144$, so $c = 36$.

Check: $x^2 - 12x + 36 = (x - 6)^2$, a perfect square, with the single solution $x = 6$.
:::

Drag $c$ and watch the parabola $y = x^2 - 12x + c$ rise. Below $c = 36$ it crosses the $x$-axis twice (discriminant positive). At exactly $c = 36$ it just touches the axis at $x = 6$ (discriminant zero). Above 36 it never reaches the axis (discriminant negative): no real solutions.

:::graph Two, one or no solutions
y = x^2 - 12x + c
c = 32; range=20..44; step=1
window: -2..14, -6..8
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
Some questions ask only for the **sum** or the **product** of the solutions. You don't need to find the solutions at all (but the equation must be in standard form first):

$$\text{sum} = -\frac{b}{a} \qquad \text{product} = \frac{c}{a}$$

Why: if the solutions are $r$ and $s$, the equation is $a(x - r)(x - s) = 0$. Multiplying out gives $a\left(x^2 - (r + s)x + rs\right)$. Matching this with $ax^2 + bx + c$ shows $b = -a(r + s)$ and $c = a \cdot rs$.

:::example For $2x^2 - 8x + 3 = 0$, find the sum and the product of the solutions.
$a = 2$, $b = -8$, $c = 3$.

Sum: $-\frac{-8}{2} = 4$.

Product: $\frac{3}{2}$.
:::

You can push this further. The squares of the roots can be found from the sum and product, using $r^2 + s^2 = (r + s)^2 - 2rs$.

:::example The solutions of $x^2 - 9x + 14 = 0$ are $r$ and $s$. Find $r^2 + s^2$.
Sum $= -\frac{-9}{1} = 9$, product $= \frac{14}{1} = 14$.

Why the formula: $(r + s)^2 = r^2 + 2rs + s^2$, so $r^2 + s^2 = (r + s)^2 - 2rs$.

$r^2 + s^2 = 9^2 - 2(14) = 81 - 28 = 53$.

Check: the roots are $2$ and $7$, and $4 + 49 = 53$. ✓
:::

> **Tip:** The sign on the sum is the easy one to miss: sum $= -\frac{b}{a}$. For $x^2 - 9x + 14$, $b = -9$, so the sum is $+9$.

:::try What is the product of the solutions of $2x^2 + 7x - 10 = 0$?
answer: $-5$
verify: {"kind":"evaluate","expr":"-10/2"}
Product $= \frac{c}{a} = \frac{-10}{2} = -5$. The roots themselves are messy (the discriminant, $49 + 80 = 129$, is not a perfect square), which is exactly why the shortcut helps.
:::

:::try What is the sum of the solutions of $4x^2 - 12x - 7 = 0$?
answer: $3$
verify: {"kind":"evaluate","expr":"-(-12)/4"}
Sum $= -\frac{b}{a} = -\frac{-12}{4} = 3$. (The actual roots are $\frac{7}{2}$ and $-\frac{1}{2}$, which do add to $3$.)
:::

## Common mistakes
1. **Reading $a$, $b$, $c$ before standard form.** Wrong: for $x^2 = 3x + 4$, "$b = 3$, $c = 4$." Right: $x^2 - 3x - 4 = 0$, so $b = -3$ and $c = -4$.
2. **Botching $-b$ when $b$ is negative.** Wrong: $b = -6$, so $-b = -6$. Right: $-b = -(-6) = 6$.
3. **Squaring a negative wrong.** Wrong: $b = -5$, so $b^2 = -25$. Right: $(-5)^2 = 25$. $b^2$ is never negative.
4. **Dividing only part of the top.** Wrong: $\frac{6 \pm 4\sqrt{2}}{2} = 3 \pm 4\sqrt{2}$. Right: $3 \pm 2\sqrt{2}$.
5. **Using $2$ instead of $2a$ on the bottom.** Wrong: for $3x^2 + \ldots$, dividing by $2$. Right: the bottom is $2a = 6$.

## Test-level practice
:::try Use the quadratic formula to solve $3x^2 - 6x - 1 = 0$.
- **A.** $x = 1 \pm \frac{2\sqrt{3}}{3}$
- **B.** $x = 1 \pm 4\sqrt{3}$
- **C.** $x = -1 \pm \frac{2\sqrt{3}}{3}$
- **D.** $x = 6 \pm 4\sqrt{3}$
answer: $x = 1 \pm \frac{2\sqrt{3}}{3}$
verify: {"kind":"quadraticRoots","a":3,"b":-6,"c":-1}
$a = 3$, $b = -6$, $c = -1$. Discriminant: $36 - 4(3)(-1) = 36 + 12 = 48$. $\sqrt{48} = \sqrt{16 \cdot 3} = 4\sqrt{3}$.

$x = \frac{6 \pm 4\sqrt{3}}{6}$. Split into two fractions: $\frac{6}{6} \pm \frac{4\sqrt{3}}{6} = 1 \pm \frac{2\sqrt{3}}{3}$ (**A**).

If you chose B, you divided only the $6$ by $6$. If you chose C, you used $b$ instead of $-b$. If you chose D, you never divided by $2a$.

Shortcut: the two roots are centered at $-\frac{b}{2a} = 1$, which rules out C and D at once.
:::

:::try The equation $x^2 + kx + 9 = 0$, where $k > 0$, has exactly one real solution. What is that solution?
- **A.** $x = -3$
- **B.** $x = 3$
- **C.** $x = 6$
- **D.** $x = -6$
answer: $x = -3$
verify: {"kind":"quadraticRoots","a":1,"b":6,"c":9}
One solution means the discriminant is $0$: $k^2 - 4(1)(9) = 0$, so $k^2 = 36$ and $k = 6$ (positive). The equation is $x^2 + 6x + 9 = (x + 3)^2 = 0$, so $x = -3$ (**A**).

If you chose C, you answered with $k$, not the solution. If you chose B, you forgot that $(x + 3) = 0$ means $x = -3$.
:::

:::try The solutions of $x^2 - 6x + 4 = 0$ are $r$ and $s$. What is the value of $r^2 + s^2$?
- **A.** $20$
- **B.** $28$
- **C.** $32$
- **D.** $44$
answer: $28$
verify: {"kind":"evaluate","expr":"6^2 - 2*4"}
The roots ($3 \pm \sqrt{5}$) are messy, so use the shortcut. Sum $= -\frac{-6}{1} = 6$, product $= 4$.

$r^2 + s^2 = (r + s)^2 - 2rs = 36 - 8 = 28$ (**B**).

If you chose D, you added $2rs$ instead of subtracting it. If you chose C, you subtracted $rs$ only once. If you chose A, you used $(r + s)^2 - 4rs$, which is $(r - s)^2$.
:::

:::try What is the positive solution of $x^2 + 4x - 1 = 0$?
- **A.** $-2 + \sqrt{5}$
- **B.** $2 + \sqrt{5}$
- **C.** $-4 + 2\sqrt{5}$
- **D.** $-2 + 2\sqrt{5}$
answer: $-2 + \sqrt{5}$
verify: {"kind":"evaluate","expr":"-2 + sqrt(5)"}
Discriminant: $16 - 4(1)(-1) = 20$, and $\sqrt{20} = 2\sqrt{5}$. $x = \frac{-4 \pm 2\sqrt{5}}{2} = -2 \pm \sqrt{5}$.

Which is positive? $\sqrt{5}$ is a bit more than $2$ (since $\sqrt{4} = 2$), so $-2 + \sqrt{5}$ is a small positive number and $-2 - \sqrt{5}$ is negative. Answer **A**.

If you chose B, you dropped the minus in $-b$. If you chose C, you forgot to divide by $2$. If you chose D, you divided only the $-4$.
:::

## Key takeaways
- $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ solves any quadratic in standard form.
- Write $a$, $b$, $c$ with their signs, and compute $b^2 - 4ac$ first.
- Simplify radicals, then divide **every** term on top by the bottom.
- Discriminant $b^2 - 4ac$: positive means 2 solutions, zero means 1, negative means none.
- Sum of roots $= -\frac{b}{a}$, product $= \frac{c}{a}$.
