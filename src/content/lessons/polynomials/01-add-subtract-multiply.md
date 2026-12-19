---
id: polynomials-1
title: Adding, subtracting, and multiplying polynomials
unit: polynomials
order: 1
minutes: 13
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

:::try Simplify $3(x^2 - 2x) - 2(x^2 + x - 5)$
answer: $x^2 - 8x + 10$
verify: {"kind":"equivalent","expr":"3(x^2 - 2x) - 2(x^2 + x - 5)"}
Distribute first: $3x^2 - 6x$ and $-2x^2 - 2x + 10$. Combine: $x^2 - 8x + 10$. Note that the $-2$ multiplies the $-5$ to give $+10$.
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

> **Tip:** Quick check on answer choices: plug in $x = 1$. For $(2x - 3)(x + 5)$ that gives $(-1)(6) = -6$, and $2x^2 + 7x - 15$ gives $2 + 7 - 15 = -6$. A choice that does not match is wrong. It takes seconds and needs no calculator.

:::try Multiply $(3x - 1)(2x + 5)$
answer: $6x^2 + 13x - 5$
verify: {"kind":"equivalent","expr":"(3x - 1)(2x + 5)"}
F: $6x^2$. O: $15x$. I: $-2x$. L: $-5$. Middle: $15x - 2x = 13x$. Check with $x = 1$: $(2)(7) = 14$ and $6 + 13 - 5 = 14$.
:::

## Key takeaways
- Like terms have the same letters and the same exponents. Add their coefficients; never change the exponent.
- Subtracting a polynomial flips the sign of **every** term in it.
- Multiplying terms: multiply the numbers, add the exponents of matching letters.
- Two binomials make four products (FOIL). For longer polynomials, multiply every term by every term (box method).
- Check an answer choice by plugging in $x = 1$ on both sides.
