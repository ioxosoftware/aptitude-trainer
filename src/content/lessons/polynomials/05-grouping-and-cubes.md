---
id: polynomials-5
title: Factoring by grouping, and sums and differences of cubes
unit: polynomials
order: 5
minutes: 24
practice: polynomials
---
Two more factoring tools finish the kit: grouping, for expressions with four terms, and the cube patterns, for two perfect cubes. With them and the earlier lessons you can factor almost anything the test can ask, often in several steps.

## Factoring by grouping: four terms
You have already used grouping as the last step of the AC method. When an expression arrives with **four terms**, grouping is usually the first thing to try.

The idea: pair the terms up, pull a GCF out of each pair, and hope both pairs leave the **same parentheses** behind. Then that shared parentheses is a common factor of the whole thing.

Steps:
1. Group the first two terms and the last two terms.
2. Take the GCF out of each group.
3. If the two parentheses match, pull that parentheses out as a factor.
4. Check by multiplying back.

Why it works: $x^2(x + 3) + 2(x + 3)$ is "$x^2$ copies of $(x + 3)$ plus 2 more copies of $(x + 3)$", which is $(x^2 + 2)$ copies of $(x + 3)$. That is the distributive property, $ab + cb = (a + c)b$, used backwards.

:::example Factor $x^3 + 3x^2 + 2x + 6$.
Group: $(x^3 + 3x^2) + (2x + 6)$.

GCF of each group: $x^2(x + 3) + 2(x + 3)$.

Both groups contain $(x + 3)$. Pull it out:

$$(x + 3)(x^2 + 2)$$

Check: $(x + 3)(x^2 + 2) = x^3 + 2x + 3x^2 + 6$. Same four terms. ✓
:::

Grouping also works with two different letters.

:::example Factor $2xy + 6x + y + 3$.
Group: $(2xy + 6x) + (y + 3)$.

GCF of each: $2x(y + 3) + 1(y + 3)$. Write the 1; it keeps its place in the answer.

$$(2x + 1)(y + 3)$$
:::

:::try Factor $x^3 + 4x^2 + 3x + 12$.
answer: $(x + 4)(x^2 + 3)$
verify: {"kind":"equivalent","expr":"x^3 + 4x^2 + 3x + 12"}
$(x^3 + 4x^2) + (3x + 12) = x^2(x + 4) + 3(x + 4) = (x + 4)(x^2 + 3)$.
:::

> **Trap:** $x^2(x + 3) + 2(x + 3)$ is **not** factored yet. It is still a sum of two pieces. Factored means one product: $(x + 3)(x^2 + 2)$.

## Grouping with minus signs, and rearranging
When the third term is negative, take a **negative** GCF out of the second group. Every sign inside that group flips, and that is usually what makes the parentheses match.

:::example Factor $x^3 - 2x^2 - 5x + 10$.
Group: $(x^3 - 2x^2) + (-5x + 10)$.

First group: $x^2(x - 2)$.

Second group: take out $-5$. Then $-5x \div (-5) = x$ and $10 \div (-5) = -2$, so it is $-5(x - 2)$.

$$x^2(x - 2) - 5(x - 2) = (x - 2)(x^2 - 5)$$

If you had taken out $+5$ instead, you would get $5(-x + 2)$, which does not match $(x - 2)$. A mismatch like that tells you to flip the sign of the GCF.
:::

If the parentheses still do not match, try **reordering** the terms so that each pair really has something in common.

:::example Factor $x^2 + 2y + 2x + xy$.
As written, the first pair $x^2 + 2y$ has no common factor. Reorder so that terms sharing a letter sit together:

$$x^2 + 2x + xy + 2y$$

Group: $x(x + 2) + y(x + 2)$.

$$(x + 2)(x + y)$$
:::

:::try Factor $xy - 3x + 2y - 6$.
answer: $(x + 2)(y - 3)$
verify: {"kind":"equivalent","expr":"x*y - 3x + 2y - 6"}
$(xy - 3x) + (2y - 6) = x(y - 3) + 2(y - 3) = (x + 2)(y - 3)$.
:::

:::try Factor $12 + 4x - 3y - xy$.
answer: $(4 - y)(3 + x)$
verify: {"kind":"equivalent","expr":"12 + 4x - 3y - x*y"}
First group: $12 + 4x = 4(3 + x)$. Second group: take out $-y$: $-3y - xy = -y(3 + x)$. Together: $(4 - y)(3 + x)$. (The same answer can be written $-(y - 4)(x + 3)$.)
:::

## Sum and difference of cubes
A **perfect cube** is something used as a factor three times: $8 = 2^3$, $x^3$, $27x^3 = (3x)^3$, $x^6 = (x^2)^3$. Know the small cubes: $1, 8, 27, 64, 125, 216, 343, 512, 729, 1000$.

Two cubes with a minus or a plus between them always factor:

$$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$$

$$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$$

Why: multiply out $(a - b)(a^2 + ab + b^2)$. You get $a^3 + a^2b + ab^2 - a^2b - ab^2 - b^3$. Everything in the middle cancels in pairs, leaving $a^3 - b^3$. The plus version cancels the same way.

To remember the signs, use **SOAP**: the binomial has the **S**ame sign as the original, the middle term of the trinomial has the **O**pposite sign, and the last term is **A**lways **P**ositive.

:::example Factor $x^3 - 8$.
$x^3 = (x)^3$ and $8 = 2^3$, so $a = x$, $b = 2$.

Binomial, same sign: $(x - 2)$.

Trinomial: $a^2 = x^2$, then $ab = 2x$ with the opposite sign (plus), then $b^2 = 4$ (always positive).

$$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$$
:::

:::example Factor $27x^3 + 1$.
$27x^3 = (3x)^3$ and $1 = 1^3$, so $a = 3x$, $b = 1$.

Binomial, same sign: $(3x + 1)$.

Trinomial: $a^2 = 9x^2$, $ab = 3x$ with the opposite sign (minus), $b^2 = 1$.

$$27x^3 + 1 = (3x + 1)(9x^2 - 3x + 1)$$
:::

:::example Factor $8x^3 - 125y^3$.
$a = 2x$ and $b = 5y$.

$a^2 = 4x^2$, $ab = 10xy$, $b^2 = 25y^2$.

$$(2x - 5y)(4x^2 + 10xy + 25y^2)$$
:::

The trinomial piece never factors any further in these test problems. Its middle term is $ab$, not $2ab$, so it is **not** a perfect square, and no two whole numbers fit it. You can see this on a graph. Drag $b$ and notice that $y = x^3 - b^3$ crosses the $x$-axis only once, at $x = b$: that crossing comes from the factor $(x - b)$, and the trinomial factor adds no crossings of its own.

:::graph One crossing for a difference of cubes
y = x^3 - b^3
b = 2; range=-3..3; step=1
(b, 0); label=x = b
window: -5..5, -30..30
:::

:::try Factor $x^3 + 64$.
answer: $(x + 4)(x^2 - 4x + 16)$
verify: {"kind":"equivalent","expr":"x^3 + 64"}
$a = x$, $b = 4$. Same sign: $(x + 4)$. Then $x^2$, opposite sign $-4x$, always positive $+16$.
:::

:::try Factor $8x^3 - 27$.
answer: $(2x - 3)(4x^2 + 6x + 9)$
verify: {"kind":"equivalent","expr":"8x^3 - 27"}
$a = 2x$, $b = 3$. $(2x - 3)$, then $a^2 = 4x^2$, $ab = 6x$ with a plus, $b^2 = 9$.
:::

> **Trap:** $x^3 - 8$ is not $(x - 2)^3$, and its second factor is not $x^2 + 4x + 4$. The middle term is $ab = 2x$, not $2ab$.

## Factoring completely in several steps
Many test questions say "factor completely". That means: keep going until no factor can be broken down further. Use this order every time:

1. **GCF** first, always (including a negative GCF if the lead term is negative).
2. **Count the terms** of what is left and pick the tool from the table below.
3. **Look at every factor again** and repeat step 2 on it.
4. **Check** by multiplying back, or by plugging in $x = 1$ or $x = 2$.

| Terms left | Try |
| --- | --- |
| Two | difference of squares $a^2 - b^2$, or sum/difference of cubes $a^3 \pm b^3$ (a sum of squares $a^2 + b^2$ does not factor) |
| Three | perfect square trinomial, two numbers that multiply to $c$ and add to $b$, or the AC method |
| Four | grouping |

:::example Factor completely $2x^4 - 16x$.
GCF: $2x$. That leaves $2x(x^3 - 8)$.

Two terms, both cubes: $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$.

$$2x(x - 2)(x^2 + 2x + 4)$$
:::

:::example Factor completely $x^3 - 5x^2 - 4x + 20$.
No GCF. Four terms: group.

$x^2(x - 5) - 4(x - 5) = (x - 5)(x^2 - 4)$.

Look again: $x^2 - 4$ is a difference of squares, $(x + 2)(x - 2)$.

$$(x - 5)(x + 2)(x - 2)$$

Check with $x = 1$: original $1 - 5 - 4 + 20 = 12$; factored $(-4)(3)(-1) = 12$. ✓
:::

:::example Factor completely $3x^3 + 3x^2 - 12x - 12$.
GCF: 3. That leaves $3(x^3 + x^2 - 4x - 4)$.

Group the inside: $x^2(x + 1) - 4(x + 1) = (x + 1)(x^2 - 4)$.

Difference of squares: $x^2 - 4 = (x + 2)(x - 2)$.

$$3(x + 1)(x + 2)(x - 2)$$
:::

When an expression is **both** a difference of squares and a difference of cubes, like $x^6 - 64$, use **squares first**. It splits the problem into a cube difference and a cube sum, and both then factor.

:::example Factor completely $x^6 - 64$.
Squares: $x^6 = (x^3)^2$ and $64 = 8^2$. So $x^6 - 64 = (x^3 - 8)(x^3 + 8)$.

Cubes: $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ and $x^3 + 8 = (x + 2)(x^2 - 2x + 4)$.

$$(x - 2)(x + 2)(x^2 + 2x + 4)(x^2 - 2x + 4)$$
:::

:::try Factor completely $x^3 + 2x^2 - 9x - 18$.
answer: $(x + 2)(x + 3)(x - 3)$
verify: {"kind":"equivalent","expr":"x^3 + 2x^2 - 9x - 18"}
Group: $x^2(x + 2) - 9(x + 2) = (x + 2)(x^2 - 9)$. Then $x^2 - 9 = (x + 3)(x - 3)$.
:::

:::try Factor completely $5x^4 + 40x$.
answer: $5x(x + 2)(x^2 - 2x + 4)$
verify: {"kind":"equivalent","expr":"5x^4 + 40x"}
GCF $5x$: $5x(x^3 + 8)$. Sum of cubes with $a = x$, $b = 2$: $(x + 2)(x^2 - 2x + 4)$.
:::

## Common mistakes
1. **Stopping at a sum.** Wrong: $x^3 + 3x^2 + 2x + 6 = x^2(x + 3) + 2(x + 3)$, "done". Right: pull out the shared parentheses, $(x + 3)(x^2 + 2)$.
2. **Sign slip in the second group.** Wrong: $x^3 - 2x^2 - 5x + 10 = x^2(x - 2) - 5(x + 2)$. Right: $-5(x - 2)$, because $-5 \cdot (-2) = +10$.
3. **Writing $2ab$ in the cube pattern.** Wrong: $x^3 - 8 = (x - 2)(x^2 + 4x + 4)$. Right: $(x - 2)(x^2 + 2x + 4)$.
4. **Mixing up the cube signs.** Wrong: $x^3 + 27 = (x + 3)(x^2 + 3x + 9)$. Right: $(x + 3)(x^2 - 3x + 9)$. Same, Opposite, Always Positive.
5. **Not finishing.** Not complete: $(x - 5)(x^2 - 4)$. Right: $(x - 5)(x + 2)(x - 2)$. Always look at each factor once more.

## Test-level practice
:::try Factor completely: $x^3 - 3x^2 - 16x + 48$
- **A.** $(x^2 - 16)(x - 3)$
- **B.** $(x + 4)(x - 4)(x - 3)$
- **C.** $(x - 4)^2(x - 3)$
- **D.** $(x^2 + 16)(x - 3)$
answer: $(x + 4)(x - 4)(x - 3)$
verify: {"kind":"equivalent","expr":"x^3 - 3x^2 - 16x + 48"}
Group: $x^2(x - 3) - 16(x - 3) = (x - 3)(x^2 - 16)$.

$x^2 - 16$ is a difference of squares: $(x + 4)(x - 4)$. **(B)**

A multiplies out correctly but is **not complete**. C has $(x - 4)^2 = x^2 - 8x + 16$, not $x^2 - 16$. D comes from taking out $+16$ instead of $-16$ from the second group; check it with $x = 0$: D gives $16 \cdot (-3) = -48$, but the original gives $48$.
:::

:::try Which of the following is a factor of $27x^3 - 8$?
- **A.** $9x^2 + 6x + 4$
- **B.** $9x^2 - 6x + 4$
- **C.** $9x^2 + 12x + 4$
- **D.** $3x + 2$
answer: $9x^2 + 6x + 4$
verify: {"kind":"equivalent","expr":"(27x^3 - 8)/(3x - 2)"}
$27x^3 = (3x)^3$ and $8 = 2^3$, so $a = 3x$, $b = 2$.

$27x^3 - 8 = (3x - 2)(9x^2 + 6x + 4)$: same sign, opposite sign, always positive. **(A)**

B uses the sign pattern for a **sum** of cubes. C uses $2ab = 12x$ in the middle; that would be a perfect square. D has the wrong sign: for a difference of cubes the binomial factor is $(3x - 2)$.
:::

:::try If $a + b = 5$ and $ab = 4$, what is the value of $a^3 + b^3$?
- **A.** $125$
- **B.** $65$
- **C.** $85$
- **D.** $105$
answer: $65$
verify: {"kind":"evaluate","expr":"5*(5^2 - 3*4)"}
Sum of cubes: $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$.

You need $a^2 + b^2$. From $(a + b)^2 = a^2 + 2ab + b^2$: $25 = a^2 + b^2 + 8$, so $a^2 + b^2 = 17$.

Then $a^2 - ab + b^2 = 17 - 4 = 13$, and $a^3 + b^3 = 5 \cdot 13 = 65$. **(B)**

Check: $a = 1$, $b = 4$ fit both facts, and $1 + 64 = 65$. ✓

If you chose A, you cubed the sum: $(a + b)^3$ is not $a^3 + b^3$. If you chose C, you used $a^2 + b^2 = 17$ and forgot the $-ab$. If you chose D, you used $(a + b)^2 - ab = 21$, forgetting that $(a + b)^2$ already contains $2ab$.
:::

:::try Which expression is the complete factorization of $2ax + bx - 6a - 3b$?
- **A.** $(2a + b)(x - 3)$
- **B.** $(2a - b)(x - 3)$
- **C.** $(2a + b)(x + 3)$
- **D.** $x(2a + b) - 3(2a + b)$
answer: $(2a + b)(x - 3)$
verify: {"kind":"equivalent","expr":"2a*x + b*x - 6a - 3b"}
Group: $(2ax + bx) + (-6a - 3b)$.

First group: $x(2a + b)$. Second group: take out $-3$, giving $-3(2a + b)$.

Shared factor $(2a + b)$: $(2a + b)(x - 3)$. **(A)**

D is the step before the end: it is still a sum, not a product. C takes out $+3$ from the second group but keeps the plus sign in the answer; multiplying back gives $+6a + 3b$. B gives $-bx$ when multiplied out.
:::

## Key takeaways
- Four terms: group in pairs, take a GCF from each pair, then pull out the shared parentheses.
- If the parentheses don't match, flip the sign of the second GCF or reorder the terms.
- $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ and $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$. SOAP gives the signs.
- The trinomial from a cube pattern does not factor further.
- Factor completely: GCF, then count terms (2, 3 or 4), then look at each factor again.
