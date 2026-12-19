---
id: polynomials-2
title: Factoring: GCF and trinomials
unit: polynomials
order: 2
minutes: 24
practice: polynomials
---
Factoring is multiplying in reverse: you start with the answer and find what was multiplied to get it. It is the skill behind most quadratic equations on the test, so it is worth getting fast.

## What factoring means
To **factor** an expression is to write it as a product (things multiplied together). For example, multiplying gives $(x + 3)(x + 4) = x^2 + 7x + 12$, so factoring goes the other way:

$$x^2 + 7x + 12 = (x + 3)(x + 4)$$

The pieces being multiplied, $(x + 3)$ and $(x + 4)$, are called **factors**.

The best thing about factoring is that you can **always check your answer by multiplying it back out**. If you get the original expression, you are right. On a multiple-choice test you never have to guess whether a factoring is correct.

Always try the methods in this order:
1. Pull out a greatest common factor (GCF), if there is one.
2. Factor what is left (a trinomial, or a special pattern from the next lesson).
3. Check by multiplying back.

**Factored means one product.** $x(x + 2) + 3(x + 2)$ is not factored yet, even though it contains parentheses: its last step is an addition. $(x + 3)(x + 2)$ is factored: its last step is a multiplication. On the test, a choice that is still a sum is never the "factored form".

:::example Is $(x - 4)(x + 2)$ the factored form of $x^2 - 2x - 8$?
Multiply it back with FOIL: $x^2 + 2x - 4x - 8$.

Combine the middle: $2x - 4x = -2x$.

$$x^2 - 2x - 8$$

It matches the original, so yes. If any term had come out different (most often the middle one), the factoring would be wrong.
:::

:::try Multiply out $(x + 5)(x - 2)$ to see which trinomial it is the factored form of.
answer: $x^2 + 3x - 10$
verify: {"kind":"equivalent","expr":"(x + 5)(x - 2)"}
F: $x^2$. O: $-2x$. I: $5x$. L: $-10$. Middle: $-2x + 5x = 3x$. So $(x + 5)(x - 2)$ is the factored form of $x^2 + 3x - 10$.
:::

## Pull out the greatest common factor (GCF)
The **greatest common factor** is the biggest thing that divides every term: the largest number that goes into all the coefficients, times the lowest power of each letter that appears in every term.

How to do it:
1. Find the GCF of the numbers.
2. For each letter in **every** term, take its smallest exponent.
3. Write the GCF outside parentheses. Inside, put each term divided by the GCF.

This works because of the distributive property backwards: $ab + ac = a(b + c)$.

:::example Factor $6x^2 + 9x$
Numbers: the GCF of 6 and 9 is 3.

Letters: both terms have $x$; the smallest power is $x^1$.

GCF $= 3x$.

Divide each term: $6x^2 \div 3x = 2x$ and $9x \div 3x = 3$.

$$6x^2 + 9x = 3x(2x + 3)$$

Check: $3x \cdot 2x + 3x \cdot 3 = 6x^2 + 9x$. ✓
:::

:::example Factor $5x^3 - 20x^2 + 15x$
GCF of 5, 20, 15 is 5. Every term has at least $x^1$. GCF $= 5x$.

$$5x(x^2 - 4x + 3)$$

The inside still factors (next section): $x^2 - 4x + 3 = (x - 1)(x - 3)$.

$$5x^3 - 20x^2 + 15x = 5x(x - 1)(x - 3)$$
:::

> **Trap:** When a term equals the GCF itself, a $1$ stays behind, not a $0$. Example: $4x^2 + 4x = 4x(x + 1)$, not $4x(x)$.

:::try Factor $8x^3 - 12x^2$
answer: $4x^2(2x - 3)$
verify: {"kind":"equivalent","expr":"8x^3 - 12x^2"}
GCF of 8 and 12 is 4; the smallest power of $x$ is $x^2$. Then $8x^3 \div 4x^2 = 2x$ and $12x^2 \div 4x^2 = 3$.
:::

## Factoring x² + bx + c
When the $x^2$ has no number in front, look for **two numbers that multiply to $c$ and add to $b$**. Call them $m$ and $n$. Then

$$x^2 + bx + c = (x + m)(x + n)$$

Why: multiplying $(x + m)(x + n)$ gives $x^2 + (m + n)x + mn$. So the middle number is the sum and the last number is the product.

The signs tell you where to look:

| Sign of $c$ | Sign of $b$ | The two numbers are |
| --- | --- | --- |
| $+$ | $+$ | both positive |
| $+$ | $-$ | both negative |
| $-$ | either | one positive, one negative; the one with the bigger size has the sign of $b$ |

:::example Factor $x^2 + 7x + 12$
Need: multiply to $12$, add to $7$. Both positive.

Pairs for 12: $1 \cdot 12$ (sum 13), $2 \cdot 6$ (sum 8), $3 \cdot 4$ (sum 7). ✓

$$(x + 3)(x + 4)$$
:::

A preview of the Quadratics unit: the factored form shows where the graph crosses the $x$-axis. Drag $m$ and $n$ until the dashed curve $y = (x + m)(x + n)$ lands exactly on $y = x^2 + 7x + 12$. That happens at $m = 3$ and $n = 4$ (or the other way round). Then tap the crossings: $x = -3$ makes the factor $(x + 3)$ zero, and $x = -4$ makes $(x + 4)$ zero.

:::graph Factors and crossings
y = x^2 + 7x + 12; label=x^2 + 7x + 12
y = (x + m)(x + n); dashed
m = 1; range=-6..6; step=1
n = 2; range=-6..6; step=1
window: -8..3, -3..5
:::

:::example Factor $x^2 - x - 30$
Need: multiply to $-30$, add to $-1$. Opposite signs, and the bigger one is negative.

Pairs for 30: $1, 30$; $2, 15$; $3, 10$; $5, 6$. The pair 5 and 6 differs by 1.

Make the bigger one negative: $-6$ and $+5$. Check: $-6 \cdot 5 = -30$, $-6 + 5 = -1$. ✓

$$(x - 6)(x + 5)$$
:::

> **Tip:** List factor pairs of $c$ starting from $1$. When $c$ is positive, you want the pair whose **sum** is the size of $b$. When $c$ is negative, you want the pair whose **difference** is the size of $b$ (ignore its sign at first), then give the signs using the table.

If you have listed every factor pair and none works, the trinomial does **not** factor with whole numbers. For example, $x^2 + 4x + 1$: the only pair for $1$ is $1 \cdot 1$, with sum $2$, not $4$. Such equations are solved with the quadratic formula (Quadratics unit).

:::try Factor $x^2 - 9x + 20$
answer: $(x - 4)(x - 5)$
verify: {"kind":"equivalent","expr":"x^2 - 9x + 20"}
$c$ is positive and $b$ is negative, so both numbers are negative. $-4 \cdot -5 = 20$ and $-4 + (-5) = -9$.
:::

:::try Factor $x^2 + 2x - 15$
answer: $(x + 5)(x - 3)$
verify: {"kind":"equivalent","expr":"x^2 + 2x - 15"}
$c$ is negative: opposite signs. The pair 3 and 5 differs by 2. The bigger one takes the sign of $b$ (positive): $+5$ and $-3$.
:::

## Factoring ax² + bx + c: the AC method
When there is a number in front of $x^2$ (like $2x^2 + 7x + 3$), guessing gets slow. The **AC method** is a reliable recipe:

1. Multiply $a \cdot c$.
2. Find two numbers that multiply to $ac$ and add to $b$.
3. Split the middle term into those two pieces.
4. Group the first two and last two terms, and pull a GCF out of each group.
5. The two groups now share a factor in parentheses. Pull it out.

It works because splitting $bx$ into two pieces does not change the value, but it creates two pairs that each have a common factor.

:::example Factor $2x^2 + 7x + 3$
$a \cdot c = 2 \cdot 3 = 6$. Need two numbers: product $6$, sum $7$. That is $6$ and $1$.

Split the middle: $2x^2 + 6x + 1x + 3$.

Group: $(2x^2 + 6x) + (x + 3)$.

GCF of each group: $2x(x + 3) + 1(x + 3)$.

Both groups contain $(x + 3)$:

$$(2x + 1)(x + 3)$$

Check: $2x^2 + 6x + x + 3 = 2x^2 + 7x + 3$. ✓
:::

:::example Factor $3x^2 - 10x - 8$
$a \cdot c = 3 \cdot (-8) = -24$. Need product $-24$, sum $-10$: that is $-12$ and $2$.

Split: $3x^2 - 12x + 2x - 8$.

Group: $(3x^2 - 12x) + (2x - 8)$.

GCF of each: $3x(x - 4) + 2(x - 4)$.

$$(3x + 2)(x - 4)$$

Check: $3x^2 - 12x + 2x - 8 = 3x^2 - 10x - 8$. ✓
:::

> **Tip:** On the test you can often skip the recipe: multiply out the answer choices instead. Look only at the **middle term** of each choice; that is where wrong choices fail.

:::try Factor $6x^2 - 7x - 20$
answer: $(3x + 4)(2x - 5)$
verify: {"kind":"equivalent","expr":"6x^2 - 7x - 20"}
$ac = 6 \cdot (-20) = -120$. Product $-120$, sum $-7$: $-15$ and $8$. Split: $6x^2 - 15x + 8x - 20$. Group: $3x(2x - 5) + 4(2x - 5) = (3x + 4)(2x - 5)$. Check the middle: $3x \cdot (-5) + 4 \cdot 2x = -15x + 8x = -7x$. ✓
:::

## Factor completely, then check
"Factor completely" means keep going until nothing factors further. Almost always that means: **GCF first, then the trinomial.** Taking out the GCF first makes the numbers smaller and the trinomial easier.

:::example Factor completely $2x^3 - 2x^2 - 24x$
GCF: $2x$. That leaves $2x(x^2 - x - 12)$.

Factor the trinomial: product $-12$, sum $-1$. The pair $3, 4$ differs by $1$; the bigger one gets the sign of $b$ (negative): $-4$ and $3$.

$$2x(x - 4)(x + 3)$$

Check: $(x - 4)(x + 3) = x^2 - x - 12$, and $2x$ times that is $2x^3 - 2x^2 - 24x$. ✓
:::

> **Trap:** An answer choice like $(2x^2 - 8x)(x + 3)$ multiplies out correctly too, but it is not factored completely, because $2x^2 - 8x$ still has a common factor of $2x$. If the question says "completely," pick the choice with the GCF pulled out.

When the leading term is **negative**, take out a negative GCF (often just $-1$). It flips every sign inside and leaves a friendly positive $x^2$.

:::example Factor completely $-x^2 + 5x - 6$
Take out $-1$: $-(x^2 - 5x + 6)$. Every sign inside flipped.

Factor the inside: product $6$, sum $-5$, which is $-2$ and $-3$.

$$-(x - 2)(x - 3)$$

Check: $(x - 2)(x - 3) = x^2 - 5x + 6$, and the minus in front gives back $-x^2 + 5x - 6$. ✓
:::

:::try Factor completely $2x^2 - 10x + 12$
answer: $2(x - 2)(x - 3)$
verify: {"kind":"equivalent","expr":"2x^2 - 10x + 12"}
GCF is 2: $2(x^2 - 5x + 6)$. Product $6$, sum $-5$: $-2$ and $-3$.
:::

## Common mistakes
1. **Leaving out the 1.** Wrong: $3x^2 + 3x = 3x(x)$. Right: $3x(x + 1)$. Multiply back: $3x(x)$ is only $3x^2$.
2. **Swapping the signs.** Wrong: $x^2 - 2x - 8 = (x + 4)(x - 2)$, which multiplies to $x^2 + 2x - 8$. Right: $(x - 4)(x + 2)$. The bigger number gets the sign of the middle term.
3. **Skipping the GCF.** Not complete: $2x^2 - 8x - 10 = (2x + 2)(x - 5)$. Right: $2(x + 1)(x - 5)$. The factor $2x + 2$ still has a $2$ in it.
4. **Grouping sign slip in the AC method.** In $3x^2 + 2x - 12x - 8$, the second group is $-12x - 8 = -4(3x + 2)$, **not** $-4(3x - 2)$. When you pull out a negative, every sign inside flips.
5. **Not checking.** Multiplying back takes ten seconds and catches all four mistakes above.

## Test-level practice
:::try Factor completely: $4x^3 - 10x^2 - 6x$
- **A.** $2x(2x + 1)(x - 3)$
- **B.** $2x(2x - 1)(x + 3)$
- **C.** $(4x^2 + 2x)(x - 3)$
- **D.** $2x(2x + 3)(x - 1)$
answer: $2x(2x + 1)(x - 3)$
verify: {"kind":"equivalent","expr":"4x^3 - 10x^2 - 6x"}
GCF: $2x$, leaving $2x(2x^2 - 5x - 3)$. AC method on the inside: $ac = -6$, sum $-5$: $-6$ and $1$. Split: $2x^2 - 6x + x - 3 = 2x(x - 3) + 1(x - 3) = (2x + 1)(x - 3)$. Answer **A**.

C multiplies out correctly but is **not complete**: $4x^2 + 2x$ still has a factor $2x$. B has the signs swapped (its middle term is $+5x$). D multiplies to $2x(2x^2 + x - 3)$, the wrong middle term.
:::

:::try If $6x^2 + 7x - 3 = (3x - 1)(ax + b)$ for all values of $x$, what is $a + b$?
- **A.** $-1$
- **B.** $1$
- **C.** $5$
- **D.** $6$
answer: $5$
verify: {"kind":"evaluate","expr":"2 + 3"}
Factor $6x^2 + 7x - 3$. $ac = -18$, sum $7$: $9$ and $-2$. Split: $6x^2 + 9x - 2x - 3 = 3x(2x + 3) - 1(2x + 3) = (3x - 1)(2x + 3)$. So $a = 2$, $b = 3$, and $a + b = 5$ (**C**).

Shortcut: the first terms must give $6x^2$, so $3 \cdot a = 6$ and $a = 2$. The last terms must give $-3$, so $-1 \cdot b = -3$ and $b = 3$. If you chose A, you got $b = -3$ by dropping the minus in $-1$.
:::

:::try If $(2x - 3)(x + k) = 2x^2 + 7x - 15$ for all values of $x$, what is the value of $k$?
- **A.** $-5$
- **B.** $2$
- **C.** $5$
- **D.** $7$
answer: $5$
verify: {"kind":"solveLinear","equation":"-3k = -15","variable":"k"}
Expand the left side: $2x^2 + 2kx - 3x - 3k = 2x^2 + (2k - 3)x - 3k$.

Match the constant terms: $-3k = -15$, so $k = 5$.

Check with the middle term: $2(5) - 3 = 7$. ✓ Answer **C**.

If you chose A, you matched $3k = -15$ and lost the minus sign. If you chose D, you copied the middle coefficient instead of solving.
:::

:::try A rectangle has area $3x^2 + 14x - 5$ square units, and its width is $(x + 5)$ units. What is its perimeter?
- **A.** $4x + 4$
- **B.** $8x + 8$
- **C.** $8x + 12$
- **D.** $3x - 1$
answer: $8x + 8$
verify: {"kind":"equivalent","expr":"2((3x - 1) + (x + 5))"}
Area $=$ length $\times$ width, so factor the area and find the partner of $(x + 5)$. $ac = -15$, sum $14$: $15$ and $-1$. $3x^2 + 15x - x - 5 = 3x(x + 5) - 1(x + 5) = (3x - 1)(x + 5)$. Length $= 3x - 1$.

Perimeter $= 2(\text{length} + \text{width}) = 2(3x - 1 + x + 5) = 2(4x + 4) = 8x + 8$ (**B**).

If you chose A, you forgot to double. If you chose C, you factored to $(3x + 1)$ instead of $(3x - 1)$. If you chose D, you stopped at the length.
:::

## Key takeaways
- Factoring is multiplying backwards. Always check by multiplying back out.
- Step 1 is always the GCF: biggest number, lowest power of each shared letter.
- $x^2 + bx + c$: find two numbers that **multiply to $c$** and **add to $b$**.
- $ax^2 + bx + c$: AC method. Multiply $a \cdot c$, split the middle, group, factor out the common parentheses.
- "Factor completely" means no factor can be broken down further.
