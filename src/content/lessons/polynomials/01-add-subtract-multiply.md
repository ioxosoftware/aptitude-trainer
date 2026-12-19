---
id: polynomials-1
title: Adding, subtracting, and multiplying polynomials
unit: polynomials
order: 1
minutes: 22
practice: polynomials
---
A polynomial is just a sum of terms like $3x^2$, $-5x$ and $7$. This lesson covers the words the test uses and the three basic operations: add, subtract and multiply.

## The vocabulary: terms, like terms, degree
A **term** is one piece of an expression, separated from the others by $+$ or $-$ signs. In $4x^3 - 2x^2 + 7x - 5$ the terms are $4x^3$, $-2x^2$, $7x$ and $-5$. The sign in front belongs to the term.

- The **coefficient** is the number in front of the variable. In $-2x^2$ the coefficient is $-2$. In $x^2$ it is an invisible $1$.
- A **constant** is a term with no variable, like $-5$.
- **Like terms** have exactly the same variable part: same letters, same exponents. $3x^2$ and $-8x^2$ are like terms. $3x^2$ and $3x$ are not.
- The **degree** of a polynomial is the biggest exponent on the variable. $4x^3 - 2x^2 + 7x - 5$ has degree 3.

By number of terms: one term is a **monomial**, two terms a **binomial**, three terms a **trinomial**.

**Combining like terms** means adding their coefficients and keeping the variable part the same. It works because $3x^2 + 5x^2$ is three of something plus five of the same thing, so eight of it: $8x^2$. The exponent does **not** change.

:::example Simplify $3x^2 + 5x - 2x^2 + x - 4$
Group the like terms: $(3x^2 - 2x^2) + (5x + x) - 4$.

$x^2$ terms: $3 - 2 = 1$, so $x^2$.

$x$ terms: $5 + 1 = 6$ (the lone $x$ is $1x$), so $6x$.

$$x^2 + 6x - 4$$
:::

> **Trap:** $3x^2 + 5x^2$ is $8x^2$, not $8x^4$. When you add like terms, the exponents stay the same.

:::try Simplify $7x - 2x^2 + 3 + 5x^2 - 9x$
answer: $3x^2 - 2x + 3$
verify: {"kind":"equivalent","expr":"7x - 2x^2 + 3 + 5x^2 - 9x"}
$x^2$ terms: $-2 + 5 = 3$. $x$ terms: $7 - 9 = -2$. Constant: $3$. Writing the highest power first is the usual order.
:::

## Adding and subtracting polynomials
**Adding:** drop the parentheses and combine like terms.

**Subtracting:** the minus sign in front of the parentheses applies to **every** term inside. Change the sign of each term in the second polynomial, then add. This works because subtracting a group is the same as adding $-1$ times the group.

:::example Simplify $(5x^2 - 3x + 4) - (2x^2 + x - 6)$
Distribute the minus to every term in the second group: $-2x^2 - x + 6$.

Now the whole thing is $5x^2 - 3x + 4 - 2x^2 - x + 6$.

$x^2$ terms: $5 - 2 = 3$.

$x$ terms: $-3 - 1 = -4$.

Constants: $4 + 6 = 10$.

$$3x^2 - 4x + 10$$
:::

> **Trap:** The most common wrong answer changes only the first sign: $5x^2 - 3x + 4 - 2x^2 + x - 6$. Every sign in the subtracted group flips, including the last one: $-(-6) = +6$.

:::try Simplify $(4x^2 - 2x + 7) - (x^2 - 5x + 3)$
answer: $3x^2 + 3x + 4$
verify: {"kind":"equivalent","expr":"(4x^2 - 2x + 7) - (x^2 - 5x + 3)"}
Flip the signs in the second group: $-x^2 + 5x - 3$. Then $4 - 1 = 3$ for $x^2$, $-2 + 5 = 3$ for $x$, and $7 - 3 = 4$.
:::

:::try Simplify $2(x^2 + 3x - 1) - 4(x^2 - x + 2)$
answer: $-2x^2 + 10x - 10$
verify: {"kind":"equivalent","expr":"2(x^2 + 3x - 1) - 4(x^2 - x + 2)"}
Distribute first: $2x^2 + 6x - 2$ and $-4x^2 + 4x - 8$. Note that $-4$ times $-x$ is $+4x$. Combine: $x^2$ terms $2 - 4 = -2$; $x$ terms $6 + 4 = 10$; constants $-2 - 8 = -10$.
:::

## Multiplying by a single term
To multiply a polynomial by one term, multiply that term by **each** term inside (the distributive property). For each product:

1. Multiply the coefficients (watch the signs).
2. Multiply the variables by **adding exponents**: $x \cdot x^2 = x^{1+2} = x^3$.

:::example Multiply $-2x(x^2 - 3x + 5)$
$-2x \cdot x^2 = -2x^3$

$-2x \cdot (-3x) = +6x^2$ (negative times negative is positive)

$-2x \cdot 5 = -10x$

$$-2x^3 + 6x^2 - 10x$$
:::

The same rules handle two monomials with several letters. Treat each letter separately.

:::example Simplify $(-2a^3b)(4ab^2)$
Numbers: $-2 \cdot 4 = -8$.

$a$: $a^3 \cdot a^1 = a^4$.

$b$: $b^1 \cdot b^2 = b^3$.

$$-8a^4b^3$$
:::

:::try Multiply $3x(x^2 - 4x + 2)$
answer: $3x^3 - 12x^2 + 6x$
verify: {"kind":"equivalent","expr":"3x(x^2 - 4x + 2)"}
$3x \cdot x^2 = 3x^3$, $3x \cdot (-4x) = -12x^2$, $3x \cdot 2 = 6x$.
:::

With two letters, a negative multiplier, and terms to combine afterwards, go slowly: one product per term, signs first, then each letter.

:::example Simplify $-3ab(2a^2 - ab + 4b) + 5a^2b^2$
$-3ab \cdot 2a^2 = -6a^3b$ (numbers $-3 \cdot 2$; $a \cdot a^2 = a^3$; $b$ stays).

$-3ab \cdot (-ab) = +3a^2b^2$ (negative times negative).

$-3ab \cdot 4b = -12ab^2$.

So far: $-6a^3b + 3a^2b^2 - 12ab^2 + 5a^2b^2$. The two $a^2b^2$ terms are like terms: $3 + 5 = 8$.

$$-6a^3b + 8a^2b^2 - 12ab^2$$
:::

:::try Multiply $-2xy(3x^2 - xy + 5y)$
answer: $-6x^3 y + 2x^2 y^2 - 10x y^2$
verify: {"kind":"equivalent","expr":"-2x*y*(3x^2 - x*y + 5y)"}
$-2xy \cdot 3x^2 = -6x^3y$. $-2xy \cdot (-xy) = +2x^2y^2$. $-2xy \cdot 5y = -10xy^2$.
:::

## Multiplying two binomials: FOIL and the box
To multiply two binomials, every term in the first must multiply every term in the second. That gives four products. **FOIL** is a way to remember all four:

- **F**irst: first term times first term
- **O**uter: the two outside terms
- **I**nner: the two inside terms
- **L**ast: last term times last term

Then combine like terms (usually the Outer and Inner products).

:::example Multiply $(2x - 3)(x + 5)$
F: $2x \cdot x = 2x^2$

O: $2x \cdot 5 = 10x$

I: $-3 \cdot x = -3x$

L: $-3 \cdot 5 = -15$

Combine the middle terms: $10x - 3x = 7x$.

$$2x^2 + 7x - 15$$
:::

**The box method** does the same thing in a grid, and it also works when a polynomial has three or more terms (FOIL does not). Put one factor across the top, the other down the side, and fill each cell with the product. Here is $(x + 4)(x + 6)$:

| $\times$ | $x$ | $+6$ |
| --- | --- | --- |
| $x$ | $x^2$ | $6x$ |
| $+4$ | $4x$ | $24$ |

Add all the cells: $x^2 + 6x + 4x + 24 = x^2 + 10x + 24$.

:::example Multiply $(x + 2)(x^2 - 3x + 4)$
Multiply $x$ by each term: $x^3 - 3x^2 + 4x$.

Multiply $2$ by each term: $2x^2 - 6x + 8$.

Combine: $x^3 + (-3 + 2)x^2 + (4 - 6)x + 8$.

$$x^3 - x^2 - 2x + 8$$

Count check: 2 terms times 3 terms is 6 products before combining. We had 6.
:::

> **Tip:** Quick check on answer choices: plug in $x = 1$. For $(2x - 3)(x + 5)$ that gives $(-1)(6) = -6$, and $2x^2 + 7x - 15$ gives $2 + 7 - 15 = -6$. A choice that does not match is wrong. A match does not prove a choice right, though: two choices can agree at $x = 1$ by luck. If more than one choice survives, test those again with $x = 2$.

A product can also sit inside a longer expression. Multiply first, then deal with the minus sign in front of it.

:::example Simplify $(x + 3)(x - 5) - x(x - 4)$
First product (FOIL): $x^2 - 5x + 3x - 15 = x^2 - 2x - 15$.

Second product: $x(x - 4) = x^2 - 4x$.

Now subtract the **whole** second product. Put it in parentheses so the minus reaches both terms: $x^2 - 2x - 15 - (x^2 - 4x) = x^2 - 2x - 15 - x^2 + 4x$.

$x^2$ terms: $1 - 1 = 0$. They cancel.

$x$ terms: $-2 + 4 = 2$.

$$2x - 15$$

Check with $x = 1$: $(4)(-4) - 1(-3) = -16 + 3 = -13$, and $2(1) - 15 = -13$. ✓
:::

:::try Multiply $(3x - 1)(2x + 5)$
answer: $6x^2 + 13x - 5$
verify: {"kind":"equivalent","expr":"(3x - 1)(2x + 5)"}
F: $6x^2$. O: $15x$. I: $-2x$. L: $-5$. Middle: $15x - 2x = 13x$. Check with $x = 1$: $(2)(7) = 14$ and $6 + 13 - 5 = 14$.
:::

## Common mistakes
1. **Adding exponents when you add terms.** Wrong: $2x^2 + 3x^2 = 5x^4$. Right: $5x^2$. Exponents only add when you **multiply**.
2. **Combining unlike terms.** Wrong: $3x^2 + 2x = 5x^3$. Right: $3x^2 + 2x$ cannot be combined; it stays as it is.
3. **Flipping only the first sign when subtracting.** Wrong: $(x^2 + 4x) - (2x^2 - 3x) = -x^2 + x$. Right: $x^2 + 4x - 2x^2 + 3x = -x^2 + 7x$.
4. **Multiplying exponents instead of adding them.** Wrong: $x^2 \cdot x^3 = x^6$. Right: $x^{2+3} = x^5$.
5. **Dropping a product in FOIL.** Wrong: $(x + 2)(x + 5) = x^2 + 10$. Right: $x^2 + 5x + 2x + 10 = x^2 + 7x + 10$. Two binomials always give four products before you combine.

## Test-level practice
These are written like real test questions. Work each one on paper before you look at the choices too closely.

:::try Which expression is equivalent to $(2x + 5)(x - 3) - 2(x^2 - 1)$?
- **A.** $-x - 13$
- **B.** $-x - 17$
- **C.** $-11x - 13$
- **D.** $4x^2 - x - 17$
answer: $-x - 13$
verify: {"kind":"equivalent","expr":"(2x + 5)(x - 3) - 2(x^2 - 1)"}
FOIL: $2x^2 - 6x + 5x - 15 = 2x^2 - x - 15$. Distribute the $-2$: $-2x^2 + 2$. Combine: $2x^2 - 2x^2 = 0$, then $-x$, then $-15 + 2 = -13$. Answer: $-x - 13$ (**A**).

If you chose B, you wrote $-2(x^2 - 1)$ as $-2x^2 - 2$; but $-2 \cdot (-1) = +2$. If you chose C, you gave the inner product $5 \cdot x$ a minus sign: $-6x - 5x = -11x$. If you chose D, you added $2(x^2 - 1)$ instead of subtracting it.
:::

:::try A square floor has sides of $(2x + 5)$ feet. A rectangular rug that measures $(3x + 2)$ feet by $(x + 4)$ feet lies on it. Which expression gives the floor area, in square feet, **not** covered by the rug?
- **A.** $x^2 + 6x + 17$
- **B.** $x^2 + 34x + 33$
- **C.** $x^2 - 14x + 17$
- **D.** $7x^2 + 34x + 33$
answer: $x^2 + 6x + 17$
verify: {"kind":"equivalent","expr":"(2x + 5)^2 - (3x + 2)(x + 4)"}
Floor: $(2x + 5)^2 = (2x + 5)(2x + 5) = 4x^2 + 10x + 10x + 25 = 4x^2 + 20x + 25$.

Rug: $(3x + 2)(x + 4) = 3x^2 + 12x + 2x + 8 = 3x^2 + 14x + 8$.

Uncovered $=$ floor $-$ rug $= 4x^2 + 20x + 25 - 3x^2 - 14x - 8 = x^2 + 6x + 17$ (**A**).

If you chose B, you subtracted only the $3x^2$ and added the rest of the rug. If you chose C, you squared $(2x + 5)$ as $4x^2 + 25$ and lost the middle term. If you chose D, you added the rug instead of subtracting it.
:::

:::try Which expression is equivalent to $(x - 3)(2x^2 + x - 4)$?
- **A.** $2x^3 - 5x^2 - 7x + 12$
- **B.** $2x^3 - 5x^2 - 7x - 12$
- **C.** $2x^3 + 7x^2 - 7x + 12$
- **D.** $2x^3 - 5x^2 - 4x + 12$
answer: $2x^3 - 5x^2 - 7x + 12$
verify: {"kind":"equivalent","expr":"(x - 3)(2x^2 + x - 4)"}
$x$ times each term: $2x^3 + x^2 - 4x$. Then $-3$ times each term: $-6x^2 - 3x + 12$. Combine: $2x^3$, $x^2 - 6x^2 = -5x^2$, $-4x - 3x = -7x$, $+12$. Answer **A**.

If you chose B, you got $(-3)(-4)$ wrong; negative times negative is positive. If you chose C, you wrote $-3 \cdot x^2$ as $+6x^2$. If you chose D, you forgot the product $-3 \cdot x$. (Quick check with $x = 1$: $(-2)(-1) = 2$, and A gives $2 - 5 - 7 + 12 = 2$.)
:::

:::try What is the coefficient of $x$ when $(4x - 1)(x + 3) - 2x(x - 5)$ is simplified?
- **A.** $1$
- **B.** $11$
- **C.** $21$
- **D.** $22$
answer: $21$
verify: {"kind":"evaluate","expr":"12 - 1 + 10"}
First product: $4x^2 + 12x - x - 3 = 4x^2 + 11x - 3$. Second: $-2x(x - 5) = -2x^2 + 10x$. All together: $2x^2 + 21x - 3$. The coefficient of $x$ is $21$ (**C**).

If you chose A, you wrote $-2x \cdot (-5)$ as $-10x$. If you chose B, you forgot the second product's $x$ term entirely. If you chose D, you dropped the inner product $-1 \cdot x$.
:::

## Key takeaways
- Like terms have the same letters and the same exponents. Add their coefficients; never change the exponent.
- Subtracting a polynomial flips the sign of **every** term in it.
- Multiplying terms: multiply the numbers, add the exponents of matching letters.
- Two binomials make four products (FOIL). For longer polynomials, multiply every term by every term (box method).
- Check an answer choice by plugging in $x = 1$ on both sides.
