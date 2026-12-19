---
id: polynomials-4
title: Dividing polynomials and matching coefficients
unit: polynomials
order: 4
minutes: 17
practice: polynomials
---
Two question types use the same multiplying and factoring skills in a new way: dividing a polynomial by something, and finding a missing number when two polynomials must be equal.

## Dividing by a single term
To divide a polynomial by one term (a **monomial**), divide **each** term on top by it. This works because a fraction with several terms on top splits into several fractions with the same bottom:

$$\frac{a + b - c}{d} = \frac{a}{d} + \frac{b}{d} - \frac{c}{d}$$

For each piece:
1. Divide the numbers (watch the signs).
2. Divide the variables by **subtracting exponents**: $\frac{x^5}{x^2} = x^{5-2} = x^3$. Any letter divided by itself is $1$: $\frac{x^2}{x^2} = 1$.

:::example Simplify $\dfrac{15x^4 - 10x^3 + 5x^2}{5x^2}$
Split: $\frac{15x^4}{5x^2} - \frac{10x^3}{5x^2} + \frac{5x^2}{5x^2}$.

First: $15 \div 5 = 3$ and $x^{4-2} = x^2$, so $3x^2$.

Second: $10 \div 5 = 2$ and $x^{3-2} = x$, so $-2x$.

Third: everything cancels, leaving $1$.

$$3x^2 - 2x + 1$$

Check by multiplying back: $5x^2(3x^2 - 2x + 1) = 15x^4 - 10x^3 + 5x^2$. ✓
:::

The same steps work with more than one letter. Treat each letter separately.

:::example Simplify $\dfrac{24a^4b^2 - 16a^2b^3}{8a^2b}$
First piece: $24 \div 8 = 3$, $a^{4-2} = a^2$, $b^{2-1} = b$. So $3a^2b$.

Second piece: $16 \div 8 = 2$, $a^{2-2} = a^0 = 1$ (the $a$ disappears), $b^{3-1} = b^2$. So $-2b^2$.

$$3a^2b - 2b^2$$
:::

> **Trap:** The last term in the first example became $1$, not $0$. A term that divides completely leaves a $1$ behind.

:::try Simplify $\dfrac{18x^3 + 12x^2 - 6x}{6x}$
answer: $3x^2 + 2x - 1$
verify: {"kind":"equivalent","expr":"(18x^3 + 12x^2 - 6x)/(6x)"}
$18x^3 \div 6x = 3x^2$, $12x^2 \div 6x = 2x$, and $-6x \div 6x = -1$. Check: $6x(3x^2 + 2x - 1) = 18x^3 + 12x^2 - 6x$. ✓
:::

## Dividing by a binomial: factor and cancel
To divide by a two-term expression like $(x + 2)$, factor the top. If $(x + 2)$ is one of its factors, it cancels with the bottom.

You may only cancel a **factor** (something multiplied), never a **term** (something added). In $\frac{(x + 2)(x + 3)}{x + 2}$ the whole $(x + 2)$ is a factor on top, so it cancels. In $\frac{x + 6}{x}$ nothing cancels: the $x$ on top is only one term of the sum.

:::example Simplify $\dfrac{x^2 + 5x + 6}{x + 2}$
Factor the top: two numbers with product $6$ and sum $5$ are $2$ and $3$, so $x^2 + 5x + 6 = (x + 2)(x + 3)$.

$$\frac{(x + 2)(x + 3)}{x + 2} = x + 3$$

(This holds for every $x$ except $x = -2$, where the original fraction would divide by zero.)
:::

:::example Simplify $\dfrac{2x^2 - 7x - 15}{x - 5}$
Factor the top with the AC method: $ac = -30$; product $-30$, sum $-7$: $-10$ and $3$.

$2x^2 - 10x + 3x - 15 = 2x(x - 5) + 3(x - 5) = (2x + 3)(x - 5)$.

Cancel $(x - 5)$:

$$2x + 3$$

Check: $(2x + 3)(x - 5) = 2x^2 - 10x + 3x - 15 = 2x^2 - 7x - 15$. ✓
:::

> **Tip:** With answer choices, you can skip the factoring: multiply the bottom by each choice and see which one gives the top. Division is just multiplication run backwards.

:::try Simplify $\dfrac{x^2 - 16}{x + 4}$
answer: $x - 4$
verify: {"kind":"equivalent","expr":"(x^2 - 16)/(x + 4)"}
The top is a difference of squares: $x^2 - 16 = (x + 4)(x - 4)$. Cancel $(x + 4)$ to get $x - 4$.
:::

## Matching coefficients
Some questions say two expressions are equal **for all values of $x$** and ask for a missing number. If two polynomials are equal for every $x$, then they are the same polynomial: the $x^2$ numbers match, the $x$ numbers match, and the constants match.

How to use it:
1. Multiply out the side with the unknown letter.
2. Group it as (number)$x^2$ + (number)$x$ + (number).
3. Set matching coefficients equal and solve. The constant terms are usually the quickest.
4. Check your value in a second coefficient.

:::example If $(x + 4)(x - a) = x^2 + x - 12$ for all $x$, find $a$.
Expand: $x^2 - ax + 4x - 4a = x^2 + (4 - a)x - 4a$.

Match the constants: $-4a = -12$, so $a = 3$.

Check the $x$ terms: $4 - a = 4 - 3 = 1$, and the right side has $1x$. ✓
:::

"Equal for all $x$" means the two graphs are the same curve. Drag $a$: only at $a = 3$ does the dashed curve sit exactly on the solid one. Notice the dashed curve always crosses the $y$-axis at $-4a$; matching that to $-12$ is the quick constant-term check.

:::graph Equal for every x
y = x^2 + x - 12; label=x^2 + x - 12
y = (x + 4)(x - a); dashed
a = 0; range=-5..5; step=1
window: -12..10, -13..3
:::

:::example If $(ax - 2)(x + 5) = 3x^2 + 13x - 10$ for all $x$, find $a$.
Expand: $ax^2 + 5ax - 2x - 10 = ax^2 + (5a - 2)x - 10$.

Match the $x^2$ terms: $a = 3$.

Check the $x$ terms: $5(3) - 2 = 13$. ✓ (The constants, $-10$ and $-10$, match too.)
:::

> **Tip:** Because the equation is true for **all** $x$, you can also plug in an easy value. With $x = 0$ in the first example: $(4)(-a) = -12$, so $a = 3$ straight away.

:::try If $(x + k)(x - 2) = x^2 + 5x - 14$ for all values of $x$, what is $k$?
answer: $k = 7$
verify: {"kind":"solveLinear","equation":"-2k = -14","variable":"k"}
Constants: $k \cdot (-2) = -14$, so $k = 7$. Check the middle: $(x + 7)(x - 2) = x^2 - 2x + 7x - 14 = x^2 + 5x - 14$. ✓
:::

## Common mistakes
1. **Dividing only the first term.** Wrong: $\frac{8x^2 + 4x}{4x} = 2x + 4x$. Right: $2x + 1$. Every term on top is divided.
2. **Canceling terms instead of factors.** Wrong: $\frac{x + 6}{x} = 6$. Right: it doesn't simplify (or split it: $1 + \frac{6}{x}$). Only cancel something that multiplies the whole top.
3. **Dividing exponents.** Wrong: $\frac{x^6}{x^2} = x^3$. Right: subtract them: $x^4$.
4. **Making a term vanish.** Wrong: $\frac{6x^2 - 3x}{3x} = 2x$. Right: $2x - 1$; the $\frac{3x}{3x}$ piece is $1$.
5. **Matching only one coefficient.** Always check the value in a second coefficient. If it fails, there is an arithmetic slip somewhere.

## Test-level practice
:::try Which expression is equivalent to $\dfrac{20x^4 - 8x^3 + 4x^2}{4x^2}$?
- **A.** $5x^2 - 2x$
- **B.** $5x^2 - 2x + 1$
- **C.** $5x^2 - 8x^3 + 4x^2$
- **D.** $5x^2 - 2x + 4$
answer: $5x^2 - 2x + 1$
verify: {"kind":"equivalent","expr":"(20x^4 - 8x^3 + 4x^2)/(4x^2)"}
$20x^4 \div 4x^2 = 5x^2$, $-8x^3 \div 4x^2 = -2x$, $4x^2 \div 4x^2 = 1$. Answer **B**.

If you chose A, you let the last term vanish instead of leaving $1$. If you chose C, you divided only the first term. If you chose D, you divided the $x^2$ away but forgot to divide the $4$.
:::

:::try If $(3x - 2)(x + k) = 3x^2 + 10x - 8$ for all values of $x$, what is the value of $k$?
- **A.** $-4$
- **B.** $\frac{10}{3}$
- **C.** $4$
- **D.** $8$
answer: $4$
verify: {"kind":"solveLinear","equation":"-2k = -8","variable":"k"}
Expand: $3x^2 + 3kx - 2x - 2k = 3x^2 + (3k - 2)x - 2k$.

Constants: $-2k = -8$, so $k = 4$. Check the middle: $3(4) - 2 = 10$. ✓ Answer **C**.

If you chose A, you dropped a minus sign. If you chose B, you set $3k = 10$ and forgot the $-2x$ from the inner product.
:::

:::try A rectangle has area $2x^2 + 9x - 5$ square units. Its length is $(x + 5)$ units. Which expression gives its width?
- **A.** $2x + 1$
- **B.** $2x - 1$
- **C.** $x - 1$
- **D.** $2x + 4$
answer: $2x - 1$
verify: {"kind":"equivalent","expr":"(2x^2 + 9x - 5)/(x + 5)"}
Width $= \frac{\text{area}}{\text{length}} = \frac{2x^2 + 9x - 5}{x + 5}$. Factor the top: $ac = -10$; product $-10$, sum $9$: $10$ and $-1$. $2x^2 + 10x - x - 5 = 2x(x + 5) - 1(x + 5) = (2x - 1)(x + 5)$. Cancel: width $= 2x - 1$ (**B**).

Fast check: multiply each choice by $(x + 5)$. Only $(2x - 1)(x + 5) = 2x^2 + 9x - 5$. Choice A gives $2x^2 + 11x + 5$.
:::

:::try For $x \neq 0$ and $x \neq 3$, which expression is equivalent to $\dfrac{x^2 - 9}{x - 3} + \dfrac{x^2 - 4x}{x}$?
- **A.** $2x - 1$
- **B.** $2x + 7$
- **C.** $2x - 7$
- **D.** $x^2 - 1$
answer: $2x - 1$
verify: {"kind":"equivalent","expr":"(x^2 - 9)/(x - 3) + (x^2 - 4x)/x"}
First fraction: $x^2 - 9 = (x + 3)(x - 3)$, so it simplifies to $x + 3$.

Second fraction: $x^2 - 4x = x(x - 4)$, so it simplifies to $x - 4$.

Add: $(x + 3) + (x - 4) = 2x - 1$ (**A**).

If you chose B, you got $x + 4$ for the second piece (a sign slip). If you chose C, you factored $x^2 - 9$ as $(x - 3)(x - 3)$.
:::

## Key takeaways
- Dividing by one term: divide **every** term on top; subtract exponents; a term that divides completely leaves $1$.
- Dividing by a binomial: factor the top and cancel the matching **factor**. Never cancel single terms of a sum.
- With answer choices, multiply the divisor by each choice to see which gives the original.
- "Equal for all $x$" means matching coefficients: same $x^2$ number, same $x$ number, same constant. Solve with one, check with another.
