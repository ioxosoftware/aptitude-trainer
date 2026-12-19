---
id: quadratics-5
title: Equations with radicals and fractions
unit: quadratics
order: 5
minutes: 22
practice: quadratics
---
Some equations hide a quadratic behind a square root or a fraction with $x$ in the bottom. You clear the root by squaring and the fractions by multiplying, and then you solve as usual. The catch: these moves can create "answers" that don't really work, so **checking is part of the method**, not an extra.

## Radical equations: isolate, then square
A **radical equation** has the variable under a square root, like $\sqrt{x - 2} = 5$. Squaring undoes a square root, because $\left(\sqrt{A}\right)^2 = A$. So the plan is:

1. **Isolate** the square root: get it alone on one side.
2. **Square both sides.**
3. Solve what's left.
4. **Check** every answer in the original equation.

Why isolate first? Because squaring a sum is not the sum of the squares. $(\sqrt{x} + 2)^2$ is **not** $x + 4$; it is $x + 4\sqrt{x} + 4$, which still has a root in it.

:::example Solve $\sqrt{x - 2} = 5$.
The root is already alone. Square both sides:

$$x - 2 = 25$$

$$x = 27$$

Check: $\sqrt{27 - 2} = \sqrt{25} = 5$. ✓
:::

:::example Solve $2\sqrt{x + 1} + 3 = 9$.
Isolate the root. Subtract $3$: $2\sqrt{x + 1} = 6$. Divide by $2$: $\sqrt{x + 1} = 3$.

Square both sides: $x + 1 = 9$, so $x = 8$.

Check: $2\sqrt{9} + 3 = 2(3) + 3 = 9$. ✓
:::

> **Tip:** A square root (the $\sqrt{\phantom{x}}$ symbol) always means the **non-negative** root. So if isolating gives $\sqrt{\text{something}} = -3$, stop: there is no solution.

The same steps work when there is a root on each side. Squaring removes both:

:::example Solve $\sqrt{3x - 1} = \sqrt{x + 7}$.
Square both sides: $3x - 1 = x + 7$.

$2x = 8$, so $x = 4$.

Check: $\sqrt{12 - 1} = \sqrt{11}$ and $\sqrt{4 + 7} = \sqrt{11}$. ✓
:::

:::try Solve $\sqrt{3x + 4} = 5$.
answer: $x = 7$
verify: {"kind":"solveLinear","equation":"sqrt(3x+4)=5"}
Square both sides: $3x + 4 = 25$. Subtract 4: $3x = 21$. So $x = 7$. Check: $\sqrt{21 + 4} = \sqrt{25} = 5$. ✓
:::

:::try Solve $\sqrt{x - 5} + 4 = 7$.
answer: $x = 14$
verify: {"kind":"solveLinear","equation":"sqrt(x-5)+4=7"}
Isolate: $\sqrt{x - 5} = 3$. Square: $x - 5 = 9$, so $x = 14$. Check: $\sqrt{9} + 4 = 7$. ✓
:::

## Extraneous solutions: why you must check
When the other side has an $x$ in it, squaring gives a quadratic. And squaring can **add** a false answer. Here's why: $3 = 3$ is true, but so is $(-3)^2 = 3^2$. Squaring can't tell $3$ from $-3$, so the squared equation accepts answers that make the original sides **opposites** instead of equal. A false answer like that is called an **extraneous solution**. You find it only by checking.

:::example Solve $\sqrt{x + 7} = x - 5$.
The root is alone. Square both sides. The right side is a binomial, so square it fully:

$$x + 7 = (x - 5)^2 = x^2 - 10x + 25$$

Move everything to one side:

$$0 = x^2 - 11x + 18$$

Factor: product $18$, sum $-11$: $-2$ and $-9$. So $(x - 2)(x - 9) = 0$, and $x = 2$ or $x = 9$.

Check $x = 9$: left $\sqrt{16} = 4$; right $9 - 5 = 4$. ✓

Check $x = 2$: left $\sqrt{9} = 3$; right $2 - 5 = -3$. ✗ The sides are opposites, not equal.

The only solution is $x = 9$.
:::

The solid curve is $y = \sqrt{x + 7}$ and the line is $y = x - 5$. Tap where they cross: only at $(9, 4)$. The dashed curve is $y = -\sqrt{x + 7}$, the "negative root" that squaring lets in; it meets the line at $(2, -3)$, which is exactly the extraneous answer.

:::graph Where the fake answer comes from
y = sqrt(x + 7)
y = x - 5
y = -sqrt(x + 7); dashed; label=negative root
window: -8..14, -8..8
:::

:::example Solve $\sqrt{2x + 3} = x$.
Square both sides: $2x + 3 = x^2$.

Standard form: $x^2 - 2x - 3 = 0$, so $(x - 3)(x + 1) = 0$ and $x = 3$ or $x = -1$.

Check $x = 3$: $\sqrt{9} = 3$. ✓

Check $x = -1$: $\sqrt{1} = 1$, but the right side is $-1$. ✗

Only $x = 3$ works.
:::

> **Trap:** The test loves to list "both" as a choice. If you solved a squared equation and got two answers, check both before choosing.

:::try Solve $\sqrt{x + 2} = x$.
answer: $x = 2$
verify: {"kind":"solveLinear","equation":"sqrt(x+2)=x"}
Square: $x + 2 = x^2$, so $x^2 - x - 2 = 0$ and $(x - 2)(x + 1) = 0$. Check $x = 2$: $\sqrt{4} = 2$. ✓ Check $x = -1$: $\sqrt{1} = 1 \ne -1$. ✗ So $x = 2$ only.
:::

## Rational equations: clear the fractions
A **rational equation** has fractions, often with $x$ in a denominator. The idea: multiply **every term** on both sides by the **least common denominator** (LCD), the smallest expression every denominator divides into. The fractions disappear, and you solve an ordinary equation.

Before you start, write down the **excluded values**: any $x$ that makes a denominator $0$. Those can never be answers.

:::example Solve $\frac{x}{3} + \frac{x}{4} = 7$.
No $x$ in a denominator, so nothing is excluded. The LCD of $3$ and $4$ is $12$. Multiply every term by $12$:

$$12 \cdot \frac{x}{3} + 12 \cdot \frac{x}{4} = 12 \cdot 7$$

$$4x + 3x = 84$$

$$7x = 84, \text{ so } x = 12$$

Check: $\frac{12}{3} + \frac{12}{4} = 4 + 3 = 7$. ✓
:::

:::example Solve $\frac{6}{x} + 1 = 4$.
Excluded: $x \ne 0$. The LCD is $x$. Multiply **every** term by $x$, including the $1$ and the $4$:

$$6 + x = 4x$$

$$6 = 3x, \text{ so } x = 2$$

$2$ is not excluded. Check: $\frac{6}{2} + 1 = 3 + 1 = 4$. ✓
:::

When the equation is one fraction equal to one fraction, **cross-multiply**: $\frac{A}{B} = \frac{C}{D}$ becomes $AD = BC$. (That's the same as multiplying both sides by $BD$.)

:::example Solve $\frac{3}{x - 2} = \frac{5}{x + 2}$.
Excluded: $x \ne 2$ and $x \ne -2$.

Cross-multiply: $3(x + 2) = 5(x - 2)$.

$$3x + 6 = 5x - 10$$

$$16 = 2x, \text{ so } x = 8$$

Check: $\frac{3}{6} = \frac{1}{2}$ and $\frac{5}{10} = \frac{1}{2}$. ✓
:::

:::try Solve $\frac{5}{x} - \frac{1}{2} = 2$.
answer: $x = 2$
verify: {"kind":"solveLinear","equation":"5/x-1/2=2"}
Excluded: $x \ne 0$. LCD $2x$. Multiply every term: $10 - x = 4x$, so $10 = 5x$ and $x = 2$. Check: $\frac{5}{2} - \frac{1}{2} = 2$. ✓
:::

## Excluded values and fractions that turn into quadratics
After clearing fractions, you may get an $x^2$. Solve the quadratic as usual, then **throw out any answer that is an excluded value**: it would put a $0$ in a denominator of the original equation.

:::example Solve $x + \frac{6}{x} = 5$.
Excluded: $x \ne 0$. Multiply every term by $x$:

$$x^2 + 6 = 5x$$

$$x^2 - 5x + 6 = 0, \text{ so } (x - 2)(x - 3) = 0$$

$x = 2$ or $x = 3$. Neither is excluded. Check $x = 2$: $2 + 3 = 5$ ✓. Check $x = 3$: $3 + 2 = 5$ ✓.
:::

:::example Solve $\frac{x^2}{x - 2} = \frac{4}{x - 2}$.
Excluded: $x \ne 2$. Multiply both sides by $x - 2$:

$$x^2 = 4, \text{ so } x = \pm 2$$

But $x = 2$ is excluded: it makes both denominators $0$, and $\frac{4}{0}$ means nothing. Throw it out.

The only solution is $x = -2$. Check: $\frac{4}{-4} = -1$ and $\frac{4}{-4} = -1$. ✓
:::

:::example Solve $1 + \frac{2}{x} = \frac{8}{x^2}$.
Excluded: $x \ne 0$. The LCD is $x^2$. Multiply every term by $x^2$:

$$x^2 + 2x = 8$$

$$x^2 + 2x - 8 = 0, \text{ so } (x + 4)(x - 2) = 0$$

$x = -4$ or $x = 2$, and both are allowed.

Check $x = 2$: $1 + 1 = 2$ and $\frac{8}{4} = 2$. ✓ Check $x = -4$: $1 - \frac{1}{2} = \frac{1}{2}$ and $\frac{8}{16} = \frac{1}{2}$. ✓
:::

> **Tip:** On a multiple-choice test you can often skip the algebra: plug each choice into the original equation. A choice that makes a denominator $0$ is out immediately.

:::try Solve $x - \frac{8}{x} = 2$.
answer: $x = 4$ and $x = -2$
verify: {"kind":"quadraticRoots","a":1,"b":-2,"c":-8}
Excluded: $x \ne 0$. Multiply by $x$: $x^2 - 8 = 2x$, so $x^2 - 2x - 8 = 0$ and $(x - 4)(x + 2) = 0$. Both work: $4 - 2 = 2$ ✓ and $-2 + 4 = 2$ ✓.
:::

:::try Solve $\frac{x^2}{x + 3} = \frac{9}{x + 3}$.
answer: $x = 3$
verify: {"kind":"solveLinear","equation":"x^2/(x+3)=9/(x+3)"}
Excluded: $x \ne -3$. Multiply by $x + 3$: $x^2 = 9$, so $x = \pm 3$. But $x = -3$ makes the denominators $0$, so it is thrown out. Only $x = 3$.
:::

## Common mistakes
1. **Squaring before isolating the root.** For $\sqrt{x} + 2 = 5$: wrong: $x + 4 = 25$, so $x = 21$. Right: $\sqrt{x} = 3$, so $x = 9$.
2. **Squaring a binomial as two squares.** Wrong: $(x - 5)^2 = x^2 + 25$. Right: $(x - 5)^2 = x^2 - 10x + 25$.
3. **Skipping the check.** For $\sqrt{x + 7} = x - 5$: wrong: $x = 2$ and $x = 9$. Right: $x = 2$ fails the check, so only $x = 9$.
4. **Multiplying only the fractions by the LCD.** For $\frac{6}{x} + 1 = 4$: wrong: $6 + 1 = 4x$. Right: every term gets multiplied: $6 + x = 4x$.
5. **Keeping an excluded value.** For $\frac{x^2}{x - 2} = \frac{4}{x - 2}$: wrong: $x = \pm 2$. Right: $x = 2$ makes a zero denominator, so only $x = -2$.

## Test-level practice
:::try What is the solution set of $\sqrt{x + 10} = x - 2$?
- **A.** $x = 6$
- **B.** $x = 6$ and $x = -1$
- **C.** $x = -1$
- **D.** $x = 1$ and $x = -6$
answer: $x = 6$
verify: {"kind":"solveLinear","equation":"sqrt(x+10)=x-2"}
Square both sides: $x + 10 = x^2 - 4x + 4$. Standard form: $x^2 - 5x - 6 = 0$, so $(x - 6)(x + 1) = 0$ and $x = 6$ or $x = -1$.

Check $x = 6$: $\sqrt{16} = 4$ and $6 - 2 = 4$. ✓ Check $x = -1$: $\sqrt{9} = 3$ but $-1 - 2 = -3$. ✗ So only $x = 6$ (**A**).

If you chose B, you skipped the check and kept the extraneous answer. If you chose C, you kept the wrong one of the two. If you chose D, you flipped the signs when reading the factors.
:::

:::try What is the solution of $\frac{4}{x - 1} = \frac{3}{x + 1}$?
- **A.** $-7$
- **B.** $7$
- **C.** $-1$
- **D.** $1$
answer: $-7$
verify: {"kind":"solveLinear","equation":"4/(x-1)=3/(x+1)"}
Excluded: $x \ne 1$ and $x \ne -1$. Cross-multiply: $4(x + 1) = 3(x - 1)$, so $4x + 4 = 3x - 3$ and $x = -7$ (**A**). Check: $\frac{4}{-8} = -\frac{1}{2}$ and $\frac{3}{-6} = -\frac{1}{2}$. ✓

If you chose B, you paired each numerator with its own denominator, $4(x - 1) = 3(x + 1)$; cross-multiplying pairs each numerator with the **other** denominator. If you chose C or D, those are the excluded values: each makes a denominator $0$.
:::

:::try Solve $\frac{3}{x} + \frac{x}{x + 2} = 1$.
- **A.** $x = -6$
- **B.** $x = 6$
- **C.** $x = -2$
- **D.** There is no solution.
answer: $x = -6$
verify: {"kind":"solveLinear","equation":"3/x+x/(x+2)=1"}
Excluded: $x \ne 0$ and $x \ne -2$. The LCD is $x(x + 2)$. Multiply every term:

$3(x + 2) + x \cdot x = x(x + 2)$, so $3x + 6 + x^2 = x^2 + 2x$.

The $x^2$ terms cancel: $3x + 6 = 2x$, so $x = -6$ (**A**). Check: $\frac{3}{-6} + \frac{-6}{-4} = -\frac{1}{2} + \frac{3}{2} = 1$. ✓

If you chose B, you made a sign slip moving $6$ across. If you chose C, that is an excluded value. If you chose D, you may have expected a quadratic and given up when the $x^2$ terms canceled; a linear equation is left, and it has an answer.
:::

:::try A number greater than 1 plus its reciprocal equals $\frac{10}{3}$. What is the number?
- **A.** $\frac{1}{3}$
- **B.** $3$
- **C.** $\frac{10}{3}$
- **D.** $9$
answer: $3$
verify: {"kind":"evaluate","expr":"(10 + sqrt(100 - 36))/6"}
The reciprocal of $x$ is $\frac{1}{x}$. So $x + \frac{1}{x} = \frac{10}{3}$, with $x \ne 0$. Multiply every term by the LCD $3x$: $3x^2 + 3 = 10x$, so $3x^2 - 10x + 3 = 0$.

AC method: $3 \cdot 3 = 9$; product $9$, sum $-10$: $-9$ and $-1$. Split: $3x^2 - 9x - x + 3 = 3x(x - 3) - 1(x - 3) = (3x - 1)(x - 3)$. So $x = \frac{1}{3}$ or $x = 3$.

The number is greater than 1, so it is $3$ (**B**). Check: $3 + \frac{1}{3} = \frac{10}{3}$. ✓

If you chose A, that is the other root, but it is less than 1. If you chose C, you gave the sum. If you chose D, you squared the answer.
:::

## Key takeaways
- Radical equations: isolate the root, square both sides, solve, then **check every answer** in the original.
- Squaring can add extraneous answers (ones that make the two sides opposites). A $\sqrt{\phantom{x}}$ is never negative.
- Rational equations: list excluded values (zero denominators) first, then multiply **every term** by the LCD, or cross-multiply when it's one fraction equal to another.
- If clearing gives $x^2$, solve the quadratic and throw out any excluded value.
