---
id: polynomials-2
title: Factoring: GCF and trinomials
unit: polynomials
order: 2
minutes: 15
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
| $-$ | either | one positive, one negative; the bigger one has the sign of $b$ |

:::example Factor $x^2 + 7x + 12$
Need: multiply to $12$, add to $7$. Both positive.

Pairs for 12: $1 \cdot 12$ (sum 13), $2 \cdot 6$ (sum 8), $3 \cdot 4$ (sum 7). ✓

$$(x + 3)(x + 4)$$
:::

:::example Factor $x^2 - x - 30$
Need: multiply to $-30$, add to $-1$. Opposite signs, and the bigger one is negative.

Pairs for 30: $1, 30$; $2, 15$; $3, 10$; $5, 6$. The pair 5 and 6 differs by 1.

Make the bigger one negative: $-6$ and $+5$. Check: $-6 \cdot 5 = -30$, $-6 + 5 = -1$. ✓

$$(x - 6)(x + 5)$$
:::

> **Tip:** List factor pairs of $c$ starting from $1$. When $c$ is negative, you want the pair whose **difference** is $b$; when $c$ is positive, the pair whose **sum** is $b$.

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

:::try Factor $6x^2 + x - 12$
answer: $(2x + 3)(3x - 4)$
verify: {"kind":"equivalent","expr":"6x^2 + x - 12"}
$ac = -72$. Product $-72$, sum $1$: $9$ and $-8$. Split: $6x^2 + 9x - 8x - 12 = 3x(2x + 3) - 4(2x + 3) = (3x - 4)(2x + 3)$.
:::

## Factor completely, then check
"Factor completely" means keep going until nothing factors further. Almost always that means: **GCF first, then the trinomial.** Taking out the GCF first makes the numbers smaller and the trinomial easier.

:::example Factor completely $3x^3 + 6x^2 - 24x$
GCF: $3x$. That leaves $3x(x^2 + 2x - 8)$.

Factor the trinomial: product $-8$, sum $2$, which is $4$ and $-2$.

$$3x(x + 4)(x - 2)$$

Check one term at a time: $(x + 4)(x - 2) = x^2 + 2x - 8$, and $3x$ times that is $3x^3 + 6x^2 - 24x$. ✓
:::

> **Trap:** An answer choice like $(3x^2 + 12x)(x - 2)$ multiplies out correctly too, but it is not factored completely, because $3x^2 + 12x$ still has a common factor of $3x$. If the question says "completely," pick the choice with the GCF pulled out.

:::try Factor completely $2x^2 - 10x + 12$
answer: $2(x - 2)(x - 3)$
verify: {"kind":"equivalent","expr":"2x^2 - 10x + 12"}
GCF is 2: $2(x^2 - 5x + 6)$. Product $6$, sum $-5$: $-2$ and $-3$.
:::

## Key takeaways
- Factoring is multiplying backwards. Always check by multiplying back out.
- Step 1 is always the GCF: biggest number, lowest power of each shared letter.
- $x^2 + bx + c$: find two numbers that **multiply to $c$** and **add to $b$**.
- $ax^2 + bx + c$: AC method. Multiply $a \cdot c$, split the middle, group, factor out the common parentheses.
- "Factor completely" means no factor can be broken down further.
