---
id: polynomials-3
title: Special patterns
unit: polynomials
order: 3
minutes: 22
practice: polynomials
---
A few products show up again and again. If you know them by sight, you can multiply or factor them in one step instead of five, which saves real time on the test.

## Difference of squares
A **perfect square** is something times itself: $49 = 7^2$, $x^2$, $4x^2 = (2x)^2$, $25 = 5^2$. A **difference of squares** is one perfect square minus another. It always factors like this:

$$a^2 - b^2 = (a + b)(a - b)$$

Why: multiply $(a + b)(a - b)$ with FOIL and you get $a^2 - ab + ab - b^2$. The two middle terms cancel, leaving $a^2 - b^2$.

How to use it:
1. Check that there are exactly **two** terms, with a **minus** between them.
2. Write each term as something squared: find $a$ and $b$.
3. Write $(a + b)(a - b)$.

:::example Factor $x^2 - 49$
$x^2 = (x)^2$ and $49 = 7^2$, so $a = x$, $b = 7$.

$$x^2 - 49 = (x + 7)(x - 7)$$
:::

:::example Factor $4x^2 - 25$
$4x^2 = (2x)^2$ and $25 = 5^2$, so $a = 2x$, $b = 5$.

$$4x^2 - 25 = (2x + 5)(2x - 5)$$
:::

Sometimes you must pull out a GCF first, or use the pattern twice.

:::example Factor completely $x^4 - 81$
$x^4 = (x^2)^2$ and $81 = 9^2$, so $x^4 - 81 = (x^2 + 9)(x^2 - 9)$.

$x^2 - 9$ is another difference of squares: $(x + 3)(x - 3)$.

$x^2 + 9$ is a **sum** of squares and does not factor.

$$x^4 - 81 = (x^2 + 9)(x + 3)(x - 3)$$
:::

The "squares" can be whole expressions, not just single terms. The pattern still works if you keep each piece in parentheses.

:::example Factor $(x + 3)^2 - 16$
$a = x + 3$ and $b = 4$ (since $16 = 4^2$).

$a^2 - b^2 = (a + b)(a - b) = \big((x + 3) + 4\big)\big((x + 3) - 4\big)$.

Simplify inside each one: $(x + 7)(x - 1)$.

Check: $(x + 7)(x - 1) = x^2 + 6x - 7$, and $(x + 3)^2 - 16 = x^2 + 6x + 9 - 16 = x^2 + 6x - 7$. ✓
:::

> **Trap:** A **sum** of squares such as $x^2 + 9$ does **not** factor into $(x + 3)(x + 3)$ or anything else with whole numbers. Only a minus sign gives the pattern.

:::try Factor $9x^2 - 16$
answer: $(3x + 4)(3x - 4)$
verify: {"kind":"equivalent","expr":"9x^2 - 16"}
$9x^2 = (3x)^2$ and $16 = 4^2$.
:::

:::try Factor completely $3x^2 - 48$
answer: $3(x + 4)(x - 4)$
verify: {"kind":"equivalent","expr":"3x^2 - 48"}
Neither $3x^2$ nor $48$ is a perfect square, so take out the GCF first: $3(x^2 - 16)$. Then $x^2 - 16 = (x + 4)(x - 4)$.
:::

## Perfect square trinomials
Squaring a binomial means multiplying it by itself. The result always has the same shape:

$$(a + b)^2 = a^2 + 2ab + b^2$$

$$(a - b)^2 = a^2 - 2ab + b^2$$

In words: **first squared, plus or minus twice the product, plus last squared.** The last term is always positive.

:::example Expand $(x - 6)^2$
$a = x$, $b = 6$.

First squared: $x^2$. Twice the product: $2 \cdot x \cdot 6 = 12x$, with a minus. Last squared: $36$.

$$(x - 6)^2 = x^2 - 12x + 36$$
:::

> **Trap:** $(x - 6)^2$ is **not** $x^2 - 36$, and $(x + 6)^2$ is **not** $x^2 + 36$. Squaring a sum always makes a middle term. This is one of the most popular wrong answers on the test.

:::example Expand $(3x + 2)^2$
$a = 3x$, $b = 2$.

$a^2 = 9x^2$. $2ab = 2 \cdot 3x \cdot 2 = 12x$. $b^2 = 4$.

$$(3x + 2)^2 = 9x^2 + 12x + 4$$
:::

To **factor** one, check three things: the first term is a perfect square, the last term is a perfect square (and positive), and the middle term is $2 \cdot a \cdot b$. If all three hold, it is $(a + b)^2$ or $(a - b)^2$, matching the sign of the middle term.

:::example Factor $x^2 + 10x + 25$
$x^2 = (x)^2$ and $25 = 5^2$. Middle check: $2 \cdot x \cdot 5 = 10x$. ✓

$$x^2 + 10x + 25 = (x + 5)^2$$
:::

:::try Expand $(2x - 5)^2$
answer: $4x^2 - 20x + 25$
verify: {"kind":"equivalent","expr":"(2x - 5)^2"}
$a^2 = 4x^2$, $2ab = 2 \cdot 2x \cdot 5 = 20x$ (with a minus), $b^2 = 25$.
:::

:::try Factor $9x^2 - 12x + 4$
answer: $(3x - 2)^2$
verify: {"kind":"equivalent","expr":"9x^2 - 12x + 4"}
$9x^2 = (3x)^2$, $4 = 2^2$, and $2 \cdot 3x \cdot 2 = 12x$. The middle sign is minus, so it is $(3x - 2)^2$.
:::

## The summary table
Memorize this table. Every row can be read left to right (multiplying) or right to left (factoring).

| Pattern | Formula | Example |
| --- | --- | --- |
| Difference of squares | $(a + b)(a - b) = a^2 - b^2$ | $(x + 5)(x - 5) = x^2 - 25$ |
| Square of a sum | $(a + b)^2 = a^2 + 2ab + b^2$ | $(x + 4)^2 = x^2 + 8x + 16$ |
| Square of a difference | $(a - b)^2 = a^2 - 2ab + b^2$ | $(x - 3)^2 = x^2 - 6x + 9$ |
| Sum of squares | $a^2 + b^2$ does not factor | $x^2 + 16$ stays as is |

Two handy facts follow from the squares. They come up in "find the value" questions where you cannot solve for $x$ and $y$ separately:

$$(x + y)^2 = x^2 + y^2 + 2xy$$

$$(x + y)^2 - (x - y)^2 = 4xy$$

:::example If $x^2 + y^2 = 58$ and $xy = 21$, what is $(x + y)^2$?
Use $(x + y)^2 = x^2 + y^2 + 2xy$.

Substitute: $58 + 2 \cdot 21 = 58 + 42 = 100$.

You never needed to know $x$ or $y$ themselves.
:::

The difference of squares is also a mental-math trick for multiplying two numbers that sit evenly around a round number: $31 \cdot 29 = (30 + 1)(30 - 1) = 900 - 1 = 899$.

:::try If $x + y = 8$ and $xy = 15$, what is $x^2 + y^2$?
answer: $34$
verify: {"kind":"evaluate","expr":"8^2 - 2*15"}
$(x + y)^2 = x^2 + y^2 + 2xy$, so $64 = x^2 + y^2 + 30$, giving $x^2 + y^2 = 34$. (Check: $x = 3$, $y = 5$ fit, and $9 + 25 = 34$.)
:::

:::try Without a calculator, find $52 \times 48$.
answer: $2496$
verify: {"kind":"evaluate","expr":"52*48"}
$(50 + 2)(50 - 2) = 2500 - 4 = 2496$.
:::

## Recognizing patterns fast
When you see something to factor, run through this checklist in order:

1. **Common factor?** Take out the GCF first.
2. **Two terms with a minus**, both perfect squares? Difference of squares.
3. **Three terms**, first and last are perfect squares? Check if the middle is $2ab$. If yes, perfect square trinomial.
4. Otherwise, a regular trinomial: two numbers that multiply to $c$ and add to $b$, or the AC method.
5. After factoring, look at each factor again. Can any of them be factored further?

(Two more tools come in the lesson on grouping and cubes: **two cubes**, like $x^3 - 8$, and **four terms**, which you factor by grouping.)

:::example Factor completely $3x^3 - 12x$
GCF: $3x$. That leaves $3x(x^2 - 4)$.

Two terms, minus sign, both perfect squares: $x^2 - 4 = (x + 2)(x - 2)$.

$$3x^3 - 12x = 3x(x + 2)(x - 2)$$
:::

The GCF can also hide a perfect square trinomial. Neither $2x^2$ nor $18$ is a perfect square, but after taking out the 2 they are.

:::example Factor completely $2x^2 - 12x + 18$
GCF: $2$. That leaves $2(x^2 - 6x + 9)$.

Three terms: $x^2 = (x)^2$ and $9 = 3^2$. Middle check: $2 \cdot x \cdot 3 = 6x$, with a minus. ✓

$$2x^2 - 12x + 18 = 2(x - 3)^2$$

Check with $x = 1$: $2 - 12 + 18 = 8$, and $2(1 - 3)^2 = 2 \cdot 4 = 8$. ✓
:::

:::try Factor completely $50x^2 - 2$
answer: $2(5x + 1)(5x - 1)$
verify: {"kind":"equivalent","expr":"50x^2 - 2"}
GCF: $2(25x^2 - 1)$. Then $25x^2 = (5x)^2$ and $1 = 1^2$: difference of squares, $(5x + 1)(5x - 1)$.
:::

:::try Factor completely $3x^2 + 24x + 48$
answer: $3(x + 4)^2$
verify: {"kind":"equivalent","expr":"3x^2 + 24x + 48"}
GCF: $3(x^2 + 8x + 16)$. $x^2$ and $16 = 4^2$ are squares, and $2 \cdot x \cdot 4 = 8x$. So $3(x + 4)^2$.
:::

> **Tip:** Know the perfect squares from $1$ to $144$ cold ($1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144$). Spotting them instantly is what makes these patterns fast.

## Common mistakes
1. **Squaring a sum term by term.** Wrong: $(x + 5)^2 = x^2 + 25$. Right: $x^2 + 10x + 25$.
2. **Forgetting the 2 in the middle term.** Wrong: $(x - 4)^2 = x^2 - 4x + 16$. Right: $x^2 - 8x + 16$, because $2 \cdot x \cdot 4 = 8x$.
3. **Squaring only the letter.** Wrong: $(2x + 3)^2 = 2x^2 + 12x + 9$. Right: $(2x)^2 = 4x^2$, so $4x^2 + 12x + 9$.
4. **"Factoring" a sum of squares.** Wrong: $x^2 + 16 = (x + 4)(x + 4)$, which multiplies to $x^2 + 8x + 16$. Right: $x^2 + 16$ does not factor.
5. **Stopping too early.** Not complete: $x^4 - 1 = (x^2 + 1)(x^2 - 1)$. Right: $(x^2 + 1)(x + 1)(x - 1)$.

## Test-level practice
:::try If $x - y = 4$ and $xy = 6$, what is the value of $x^2 + y^2$?
- **A.** $4$
- **B.** $16$
- **C.** $22$
- **D.** $28$
answer: $28$
verify: {"kind":"evaluate","expr":"4^2 + 2*6"}
Use the square of a difference: $(x - y)^2 = x^2 - 2xy + y^2$. Substitute: $16 = x^2 + y^2 - 12$. Add $12$: $x^2 + y^2 = 28$ (**D**).

If you chose A, you used $x^2 + y^2 = 16 - 12$; the $-2xy$ moves to the other side as $+12$. If you chose C, you added $xy$ instead of $2xy$. If you chose B, you squared $x - y$ and stopped.
:::

:::try Factor completely: $5x^3 - 45x$
- **A.** $5x(x - 3)^2$
- **B.** $5x(x + 3)(x - 3)$
- **C.** $(5x^2 + 15x)(x - 3)$
- **D.** $5x(x^2 - 9)$
answer: $5x(x + 3)(x - 3)$
verify: {"kind":"equivalent","expr":"5x^3 - 45x"}
GCF $5x$: $5x(x^2 - 9)$. Then $x^2 - 9$ is a difference of squares: $(x + 3)(x - 3)$. Answer **B**.

C and D multiply out correctly but are not factored completely. A is $(x - 3)^2$, which gives $x^2 - 6x + 9$, not $x^2 - 9$.
:::

:::try For what positive value of $k$ is $4x^2 - kx + 25$ a perfect square trinomial?
- **A.** $10$
- **B.** $20$
- **C.** $25$
- **D.** $100$
answer: $20$
verify: {"kind":"evaluate","expr":"2*2*5"}
$4x^2 = (2x)^2$ and $25 = 5^2$, so it would be $(2x - 5)^2$. The middle term must be $2 \cdot 2x \cdot 5 = 20x$, so $k = 20$ (**B**). Check: $(2x - 5)^2 = 4x^2 - 20x + 25$. ✓

If you chose A, you forgot the $2$ in $2ab$. If you chose D, you multiplied $4 \cdot 25$.
:::

:::try Which expression is equivalent to $(2x - 3)^2 - (2x + 3)^2$?
- **A.** $0$
- **B.** $-24x$
- **C.** $-12x$
- **D.** $-24x + 18$
answer: $-24x$
verify: {"kind":"equivalent","expr":"(2x - 3)^2 - (2x + 3)^2"}
$(2x - 3)^2 = 4x^2 - 12x + 9$ and $(2x + 3)^2 = 4x^2 + 12x + 9$. Subtract the whole second one: $4x^2 - 12x + 9 - 4x^2 - 12x - 9 = -24x$ (**B**).

Faster: it is a difference of squares with $a = 2x - 3$, $b = 2x + 3$: $(a + b)(a - b) = (4x)(-6) = -24x$.

If you chose A, you squared each piece separately and got $4x^2 + 9$ both times, so everything cancelled; squaring a binomial always makes a middle term. If you chose C, you used $6x$ for the middle term instead of $12x$. If you chose D, you didn't flip the sign of the last $+9$.
:::

## Key takeaways
- $a^2 - b^2 = (a + b)(a - b)$. Two square terms with a minus.
- $(a \pm b)^2 = a^2 \pm 2ab + b^2$. Never forget the middle term.
- $a^2 + b^2$ does not factor.
- Always take out the GCF first, and keep factoring until nothing more breaks apart.
- $(x + y)^2 = x^2 + y^2 + 2xy$ answers "find the value" questions without solving for $x$ and $y$.
