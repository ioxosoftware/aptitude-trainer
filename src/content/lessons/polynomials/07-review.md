---
id: polynomials-review
title: Polynomials & factoring: review and practice set
unit: polynomials
order: 7
minutes: 32
practice: polynomials
---
This page pulls the whole unit together: every rule and pattern on one sheet, a guide to recognizing each question type, and two mixed practice sets at test level. Work them on paper without a calculator, then read the trap notes for any choice that tempted you.

## Formula and rule sheet
**Operations**

| Operation | Rule | Tiny example |
| --- | --- | --- |
| Add | combine like terms; exponents never change | $(2x^2 + x) + (x^2 - 3x) = 3x^2 - 2x$ |
| Subtract | flip **every** sign in the second polynomial | $-(x^2 - 3x + 1) = -x^2 + 3x - 1$ |
| Multiply by one term | multiply coefficients, add exponents | $2x(x^2 - 4) = 2x^3 - 8x$ |
| Two binomials | FOIL: four products | $(x + 2)(x - 5) = x^2 - 3x - 10$ |
| Longer products | every term times every term (box) | $2 \times 3$ terms $= 6$ products |
| Divide by one term | divide **every** term; a full cancel leaves 1 | $\frac{6x^2 + 3x}{3x} = 2x + 1$ |
| Divide by a binomial | factor the top, cancel the factor | $\frac{x^2 - 9}{x - 3} = x + 3$ |
| Equal for all $x$ | match coefficients | $(x + a)(x - 2) = x^2 + x - 6 \Rightarrow a = 3$ |

**Factoring tools**

| Tool | When | Tiny example |
| --- | --- | --- |
| GCF | always first | $6x^2 + 9x = 3x(2x + 3)$ |
| $x^2 + bx + c$ | two numbers: product $c$, sum $b$ | $x^2 - x - 12 = (x - 4)(x + 3)$ |
| AC method | $ax^2 + bx + c$ with $a \neq 1$ | $2x^2 + 7x + 3 = (2x + 1)(x + 3)$ |
| Grouping | four terms | $x^3 + 2x^2 + 3x + 6 = (x + 2)(x^2 + 3)$ |

**Special patterns**

| Pattern | Formula |
| --- | --- |
| Difference of squares | $a^2 - b^2 = (a + b)(a - b)$ |
| Square of a sum | $(a + b)^2 = a^2 + 2ab + b^2$ |
| Square of a difference | $(a - b)^2 = a^2 - 2ab + b^2$ |
| Sum of squares | $a^2 + b^2$ does not factor |
| Difference of cubes | $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ |
| Sum of cubes | $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ |
| Value shortcuts | $(x + y)^2 = x^2 + y^2 + 2xy$, $\ (x - y)^2 = x^2 + y^2 - 2xy$ |

**Rational expressions**

| Task | Rule | Tiny example |
| --- | --- | --- |
| Excluded values | original bottom $= 0$ | $\frac{1}{x^2 - 4}$: $x \neq \pm 2$ |
| Simplify | factor, cancel common **factors** | $\frac{2x + 6}{x^2 - 9} = \frac{2}{x - 3}$ |
| Opposites | $(a - b) = -(b - a)$ | $\frac{x - 3}{3 - x} = -1$ |
| Multiply | factor, cancel across, multiply | $\frac{x}{x + 1} \cdot \frac{x + 1}{2} = \frac{x}{2}$ |
| Divide | flip the second, then multiply | $\frac{a}{b} \div \frac{c}{d} = \frac{ad}{bc}$ |
| Add/subtract | LCD, combine tops (parentheses!), simplify | $\frac{1}{x} + \frac{1}{2} = \frac{2 + x}{2x}$ |
| Complex fraction | multiply top and bottom by the LCD | $\frac{1 + \frac{1}{x}}{\frac{1}{x}} = x + 1$ |

## Which method when?
- **"Which expression is equivalent to (products and sums)?"** Multiply out each product, keep each product in parentheses if a minus sign sits in front of it, then combine like terms.
- **"Factor" or "factor completely".** GCF first. Then count terms: **two** → difference of squares or cubes; **three** → perfect square or trinomial (AC method if $a \neq 1$); **four** → grouping. Then check each factor again.
- **"Which is a factor of …?"** Factor it, or divide by each choice. For cubes, use SOAP for the signs.
- **"If … for all values of $x$, what is $k$?"** Expand and match coefficients; the constant term is usually fastest. Check with a second coefficient.
- **"If $x + y = \ldots$ and $xy = \ldots$, find …"** Don't solve for $x$ and $y$. Use $(x \pm y)^2 = x^2 + y^2 \pm 2xy$.
- **A fraction with polynomials.** Factor top and bottom first, every time. Then cancel, flip, or find the LCD.
- **Area or perimeter with expressions.** Area of a rectangle $=$ length $\times$ width, so a missing side is area $\div$ known side: factor and cancel.

> **Tip:** Every "equivalent" question can be checked by plugging in a number such as $x = 2$ into the question and the choices. Skip any number that makes a denominator zero.

## Mixed practice set 1
:::try Which expression is equivalent to $(3x - 2)(x + 4) - x(3x + 1)$?
- **A.** $9x - 8$
- **B.** $11x - 8$
- **C.** $6x^2 + 11x - 8$
- **D.** $13x - 8$
answer: $9x - 8$
verify: {"kind":"equivalent","expr":"(3x - 2)(x + 4) - x(3x + 1)"}
FOIL: $3x^2 + 12x - 2x - 8 = 3x^2 + 10x - 8$.

Subtract the whole second product: $-x(3x + 1) = -3x^2 - x$.

$3x^2 - 3x^2 = 0$, $10x - x = 9x$, and $-8$. Result: $9x - 8$. **(A)**

If you chose B, you wrote $-x(3x + 1)$ as $-3x^2 + x$. If you chose C, you added the second product instead of subtracting it. If you chose D, you gave the inner product $-2 \cdot x$ a plus sign: $12x + 2x - x$.
:::

:::try Factor: $6x^2 - 11x - 10$
- **A.** $(3x + 2)(2x - 5)$
- **B.** $(3x - 2)(2x + 5)$
- **C.** $(6x + 5)(x - 2)$
- **D.** $(3x - 5)(2x + 2)$
answer: $(3x + 2)(2x - 5)$
verify: {"kind":"equivalent","expr":"6x^2 - 11x - 10"}
AC method: $ac = 6 \cdot (-10) = -60$. Product $-60$, sum $-11$: $-15$ and $4$.

Split: $6x^2 - 15x + 4x - 10$. Group: $3x(2x - 5) + 2(2x - 5) = (3x + 2)(2x - 5)$. **(A)**

Check the middle term of each choice. B: $15x - 4x = +11x$ (signs swapped). C: $-12x + 5x = -7x$. D: $6x - 10x = -4x$.
:::

:::try If $(2x + a)(x - 3) = 2x^2 + bx - 12$ for all values of $x$, what is the value of $b$?
- **A.** $-2$
- **B.** $4$
- **C.** $2$
- **D.** $-10$
answer: $-2$
verify: {"kind":"solveLinear","equation":"0 = 2*3^2 + b*3 - 12","variable":"b"}
Expand: $2x^2 - 6x + ax - 3a = 2x^2 + (a - 6)x - 3a$.

Constants: $-3a = -12$, so $a = 4$.

Middle: $b = a - 6 = 4 - 6 = -2$. **(A)**

If you chose B, you stopped at $a$. If you chose C, you computed $6 - a$. If you chose D, you used $-6 - a$, giving the $ax$ term the wrong sign.
:::

:::try Factor completely: $2x^3 + 54$
- **A.** $2(x + 3)(x^2 - 3x + 9)$
- **B.** $2(x + 3)(x^2 + 3x + 9)$
- **C.** $2(x + 3)^3$
- **D.** $2(x - 3)(x^2 + 3x + 9)$
answer: $2(x + 3)(x^2 - 3x + 9)$
verify: {"kind":"equivalent","expr":"2x^3 + 54"}
GCF: $2(x^3 + 27)$. Sum of cubes with $a = x$, $b = 3$.

SOAP: same sign $(x + 3)$, opposite sign $-3x$, always positive $+9$. **(A)**

B uses the difference-of-cubes signs. C treats $x^3 + 27$ as $(x + 3)^3$, which has middle terms $9x^2 + 27x$. D is the factorization of $2x^3 - 54$.
:::

:::try For $x \neq 3$ and $x \neq -3$, which expression is equivalent to $\dfrac{x^2 - 6x + 9}{9 - x^2}$?
- **A.** $\frac{3 - x}{x + 3}$
- **B.** $\frac{x - 3}{x + 3}$
- **C.** $\frac{x + 3}{3 - x}$
- **D.** $\frac{9 - 6x}{9}$
answer: $\frac{3 - x}{x + 3}$
verify: {"kind":"equivalent","expr":"(x^2 - 6x + 9)/(9 - x^2)"}
Top: a perfect square, $(x - 3)^2 = (x - 3)(x - 3)$.

Bottom: difference of squares, $9 - x^2 = (3 - x)(3 + x)$.

$(x - 3)$ and $(3 - x)$ are opposites, so one pair cancels to $-1$:

$$\frac{(x - 3)(x - 3)}{(3 - x)(3 + x)} = \frac{-(x - 3)}{x + 3} = \frac{3 - x}{x + 3}$$

**(A)**

If you chose B, you cancelled $(x - 3)$ against $(3 - x)$ as if they were equal, losing the $-1$. If you chose C, you have the answer upside down. If you chose D, you cancelled the $x^2$ terms, which are terms, not factors.
:::

:::try Factor completely: $x^3 + x^2 - x - 1$
- **A.** $(x + 1)^2(x - 1)$
- **B.** $(x^2 - 1)(x + 1)$
- **C.** $(x + 1)(x - 1)^2$
- **D.** $(x^2 + 1)(x + 1)$
answer: $(x + 1)^2(x - 1)$
verify: {"kind":"equivalent","expr":"x^3 + x^2 - x - 1"}
Group: $x^2(x + 1) - 1(x + 1) = (x + 1)(x^2 - 1)$.

$x^2 - 1 = (x + 1)(x - 1)$, so the factor $(x + 1)$ appears twice:

$$(x + 1)(x + 1)(x - 1) = (x + 1)^2(x - 1)$$

**(A)**

B multiplies out correctly but is not complete. C swaps which factor is repeated; at $x = 2$ it gives $3$, but the original gives $8 + 4 - 2 - 1 = 9$. D comes from taking out $+1$ instead of $-1$ from the second group.
:::

## Mixed practice set 2
:::try Simplify: $(4x^2 - 3x + 2) - (x^2 - 5x - 6)$
- **A.** $3x^2 + 2x + 8$
- **B.** $3x^2 - 8x - 4$
- **C.** $3x^2 + 2x - 4$
- **D.** $5x^2 - 8x - 4$
answer: $3x^2 + 2x + 8$
verify: {"kind":"equivalent","expr":"(4x^2 - 3x + 2) - (x^2 - 5x - 6)"}
Flip every sign in the second group: $-x^2 + 5x + 6$.

$4x^2 - x^2 = 3x^2$, $-3x + 5x = 2x$, $2 + 6 = 8$. **(A)**

If you chose B, you flipped only the first sign. If you chose C, you flipped the $x$ term but not the constant. If you chose D, you added the polynomials instead of subtracting.
:::

:::try Which expression is equivalent to $(2x - 3y)^2$?
- **A.** $4x^2 - 12x y + 9y^2$
- **B.** $4x^2 + 9y^2$
- **C.** $4x^2 - 6x y + 9y^2$
- **D.** $4x^2 - 12x y - 9y^2$
answer: $4x^2 - 12x y + 9y^2$
verify: {"kind":"equivalent","expr":"(2x - 3y)^2"}
Square of a difference: $a^2 - 2ab + b^2$ with $a = 2x$, $b = 3y$.

$a^2 = 4x^2$, $2ab = 2 \cdot 2x \cdot 3y = 12xy$, $b^2 = 9y^2$. **(A)**

B forgets the middle term. C forgets the 2 in $2ab$. D makes the last term negative; $(-3y)^2$ is positive.
:::

:::try A rectangle has area $3x^2 + 10x - 8$ square units and width $(x + 4)$ units. Which expression gives its length?
- **A.** $3x + 2$
- **B.** $3x - 2$
- **C.** $x - 2$
- **D.** $3x - 4$
answer: $3x - 2$
verify: {"kind":"equivalent","expr":"(3x^2 + 10x - 8)/(x + 4)"}
Length $= \frac{\text{area}}{\text{width}}$. Factor the area: $ac = -24$; product $-24$, sum $10$: $12$ and $-2$.

$3x^2 + 12x - 2x - 8 = 3x(x + 4) - 2(x + 4) = (3x - 2)(x + 4)$.

Cancel $(x + 4)$: length $= 3x - 2$. **(B)**

Check each choice by multiplying by $(x + 4)$: A gives $3x^2 + 14x + 8$, C gives $x^2 + 2x - 8$, D gives $3x^2 + 8x - 16$. Only B gives the area.
:::

:::try If $x - \dfrac{1}{x} = 3$, what is the value of $x^2 + \dfrac{1}{x^2}$?
- **A.** $7$
- **B.** $9$
- **C.** $11$
- **D.** $10$
answer: $11$
verify: {"kind":"evaluate","expr":"((3 + sqrt(13))/2)^2 + 1/((3 + sqrt(13))/2)^2"}
Square both sides. With $a = x$ and $b = \frac{1}{x}$, $(a - b)^2 = a^2 - 2ab + b^2$, and $ab = x \cdot \frac{1}{x} = 1$:

$$\left(x - \frac{1}{x}\right)^2 = x^2 - 2 + \frac{1}{x^2} = 9$$

Add 2: $x^2 + \frac{1}{x^2} = 11$. **(C)**

If you chose A, you subtracted 2 instead of adding it. If you chose B, you squared $3$ and stopped, as if $(a - b)^2 = a^2 + b^2$. If you chose D, you used $ab$ for the middle term instead of $2ab$.
:::

:::try Which expression is equivalent to $\dfrac{2}{x^2 + x} + \dfrac{3}{x + 1}$?
- **A.** $\frac{3x + 2}{x(x + 1)}$
- **B.** $\frac{5}{x^2 + 2x + 1}$
- **C.** $\frac{3x + 2}{x + 1}$
- **D.** $\frac{5}{x(x + 1)}$
answer: $\frac{3x + 2}{x(x + 1)}$
verify: {"kind":"equivalent","expr":"2/(x^2 + x) + 3/(x + 1)"}
Factor the first bottom: $x^2 + x = x(x + 1)$. That is the LCD.

The second fraction is missing $x$: $\frac{3x}{x(x + 1)}$.

Add the tops: $\frac{2 + 3x}{x(x + 1)}$. **(A)**

If you chose B, you added the tops and added the bottoms. If you chose C, you dropped the $x$ from the denominator. If you chose D, you put 3 over the LCD without multiplying it by $x$.
:::

:::try For all $x$ where it is defined, which expression is equivalent to $\dfrac{x^3 - 8}{x^2 - 4} \cdot \dfrac{x^2 + 4x + 4}{x^2 + 2x + 4}$?
- **A.** $x + 2$
- **B.** $x - 2$
- **C.** $(x + 2)^2$
- **D.** $\frac{(x + 2)^2}{x - 2}$
answer: $x + 2$
verify: {"kind":"equivalent","expr":"(x^3 - 8)/(x^2 - 4) * (x^2 + 4x + 4)/(x^2 + 2x + 4)"}
Factor everything:

- $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ (difference of cubes)
- $x^2 - 4 = (x + 2)(x - 2)$
- $x^2 + 4x + 4 = (x + 2)^2$

$$\frac{(x - 2)(x^2 + 2x + 4)}{(x + 2)(x - 2)} \cdot \frac{(x + 2)(x + 2)}{x^2 + 2x + 4}$$

Cancel $(x - 2)$, $(x^2 + 2x + 4)$, and one $(x + 2)$. Left: $x + 2$. **(A)**

Plug-in check with $x = 0$: the original is $\frac{-8}{-4} \cdot \frac{4}{4} = 2$, and only A gives 2 (B gives $-2$, C gives $4$, D gives $-2$). If you chose C, you forgot that $x^2 - 4$ contains an $(x + 2)$ that cancels. If you chose D, you factored $x^2 - 4$ as $(x - 2)^2$; that is $x^2 - 4x + 4$.
:::

## Key takeaways
- Subtracting flips every sign; multiplying uses every term times every term.
- Factor in order: GCF, then by number of terms (2: squares or cubes, 3: trinomial, 4: grouping), then check each factor again.
- Patterns: $a^2 - b^2$, $(a \pm b)^2$, $a^3 \pm b^3$ with SOAP. $a^2 + b^2$ does not factor.
- "For all $x$" means match coefficients.
- Rational expressions: factor first, cancel only factors, flip to divide, LCD to add.
- Plug in a number to check any "equivalent" choice.
