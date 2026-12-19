---
id: quadratics-1
title: Solving by factoring and square roots
unit: quadratics
order: 1
minutes: 13
practice: quadratics
---
A quadratic equation has an $x^2$ in it, and it usually has **two** answers. This lesson covers the two fastest ways to find them: factoring and taking square roots.

## What a quadratic equation is
A **quadratic equation** is one where the highest power of $x$ is $2$. Its **standard form** is

$$ax^2 + bx + c = 0$$

where $a$, $b$ and $c$ are numbers and $a$ is not $0$. For example, $x^2 - 9x + 20 = 0$ has $a = 1$, $b = -9$, $c = 20$.

A **solution** (also called a **root**) is a value of $x$ that makes the equation true. A quadratic can have two solutions, one, or none.

You can always check a solution by plugging it in. Is $x = 4$ a solution of $x^2 - 9x + 20 = 0$? $16 - 36 + 20 = 0$. Yes.

That same plug-in idea answers a common question type:

:::example If $x = 3$ is a solution of $x^2 + kx - 12 = 0$, what is $k$?
A solution makes the equation true, so put $x = 3$ in.

$9 + 3k - 12 = 0$

$3k - 3 = 0$

$k = 1$
:::

:::try If $x = 2$ is a solution of $x^2 + kx - 10 = 0$, what is $k$?
answer: $k = 3$
verify: {"kind":"solveLinear","equation":"4 + 2k - 10 = 0","variable":"k"}
$4 + 2k - 10 = 0$, so $2k = 6$ and $k = 3$.
:::

## The zero product property
The key fact: **if two numbers multiply to zero, at least one of them must be zero.** There is no other way to get a product of $0$.

So if $(x - 4)(x + 9) = 0$, then either $x - 4 = 0$ or $x + 9 = 0$. Set each factor equal to zero and solve each little equation.

:::example Solve $(x - 4)(x + 9) = 0$
$x - 4 = 0$ gives $x = 4$.

$x + 9 = 0$ gives $x = -9$.

$$x = 4 \text{ or } x = -9$$
:::

> **Trap:** The answers have the **opposite** sign of the number in the parentheses. $(x - 4)$ gives $x = 4$, not $-4$. A test will always offer the sign-flipped choice.

:::example Solve $(2x - 1)(x + 3) = 0$
$2x - 1 = 0$ gives $2x = 1$, so $x = \frac{1}{2}$.

$x + 3 = 0$ gives $x = -3$.
:::

:::try Solve $(x + 2)(x - 7) = 0$
answer: $x = -2$ and $x = 7$
verify: {"kind":"quadraticRoots","a":1,"b":-5,"c":-14}
$x + 2 = 0$ gives $-2$; $x - 7 = 0$ gives $7$.
:::

## Get it equal to zero first
The zero product property only works when one side is **zero**. So the method is:

1. Move everything to one side so the other side is $0$ (standard form).
2. Factor.
3. Set each factor equal to zero and solve.
4. (Optional but smart) Plug an answer back in to check.

:::example Solve $x^2 = 2x + 15$
Move everything left: $x^2 - 2x - 15 = 0$.

Factor: two numbers that multiply to $-15$ and add to $-2$ are $-5$ and $3$.

$(x - 5)(x + 3) = 0$

$x = 5$ or $x = -3$.

Check $x = 5$: $25 = 10 + 15$. ✓
:::

> **Trap:** Never set each factor equal to a number other than zero. From $x(x - 2) = 15$ you **cannot** say $x = 15$ or $x - 2 = 15$. Expand and move the $15$ over first.

When there is no constant term, factor out $x$:

:::example Solve $x^2 - 6x = 0$
Factor out the GCF $x$: $x(x - 6) = 0$.

$x = 0$ or $x = 6$.
:::

> **Trap:** Do not divide both sides by $x$. That throws away the solution $x = 0$. Factor instead.

:::try Solve $x^2 + 3x = 10$
answer: $x = -5$ and $x = 2$
verify: {"kind":"quadraticRoots","a":1,"b":3,"c":-10}
Standard form: $x^2 + 3x - 10 = 0$. Factor: $(x + 5)(x - 2) = 0$.
:::

:::try Solve $3x^2 = 12x$
answer: $x = 0$ and $x = 4$
verify: {"kind":"quadraticRoots","a":3,"b":-12,"c":0}
$3x^2 - 12x = 0$, so $3x(x - 4) = 0$. Then $3x = 0$ gives $x = 0$, and $x - 4 = 0$ gives $x = 4$.
:::

## Square-root method: x² = k gives ±
When the equation is just "something squared equals a number," skip factoring and take the square root of both sides.

The important part: **both** $7^2 = 49$ and $(-7)^2 = 49$. So $x^2 = 49$ has two solutions, $x = 7$ and $x = -7$. We write this as $x = \pm 7$ ("plus or minus 7").

How to do it:
1. Get the squared part alone on one side.
2. Take the square root of both sides and write $\pm$.
3. Solve the two resulting equations if needed.

:::example Solve $2x^2 = 50$
Divide by 2: $x^2 = 25$.

Square root: $x = \pm 5$.
:::

:::example Solve $(x - 3)^2 = 16$
The squared part is already alone. Square root: $x - 3 = \pm 4$.

Plus: $x - 3 = 4$, so $x = 7$.

Minus: $x - 3 = -4$, so $x = -1$.
:::

If the number is not a perfect square, leave a simplified root: $x^2 = 20$ gives $x = \pm\sqrt{20} = \pm 2\sqrt{5}$, because $20 = 4 \cdot 5$ and $\sqrt{4} = 2$.

> **Tip:** If the squared part equals a **negative** number, like $x^2 = -4$, there is no real solution. No real number squared is negative.

> **Trap:** Forgetting the $\pm$ is the classic mistake. A choice that lists only $x = 7$ for $x^2 = 49$ is incomplete.

:::try Solve $(x + 1)^2 = 9$
answer: $x = 2$ and $x = -4$
verify: {"kind":"quadraticRoots","a":1,"b":2,"c":-8}
$x + 1 = \pm 3$. Plus: $x = 2$. Minus: $x + 1 = -3$, so $x = -4$.
:::

:::try Solve $3x^2 - 75 = 0$
answer: $x = \pm 5$
verify: {"kind":"quadraticRoots","a":3,"b":0,"c":-75}
Add 75: $3x^2 = 75$. Divide by 3: $x^2 = 25$. So $x = \pm 5$.
:::

## Key takeaways
- Standard form is $ax^2 + bx + c = 0$. Most quadratics have two solutions.
- Zero product property: if $AB = 0$, then $A = 0$ or $B = 0$. So **one side must be zero** before you use it.
- Factor, set each factor to zero, and remember the answer's sign is opposite the number in the parentheses.
- Don't divide by $x$; factor it out, and keep the $x = 0$ solution.
- $x^2 = k$ gives $x = \pm\sqrt{k}$. Two answers, not one.
