---
id: expressions-3
title: The exponent rules
unit: expressions
order: 3
minutes: 24
practice: expressions
---
A handful of exponent rules cover a large share of the expression questions on the test. Each rule comes from one idea, counting factors, so you can rebuild any of them if you forget.

## Where the rules come from
An exponent counts how many times the base is multiplied: $x^3 = x \cdot x \cdot x$. Every rule below is a shortcut for writing the factors out and counting them.

For example, multiply $x^3$ by $x^2$:

$$x^3 \cdot x^2 = (x \cdot x \cdot x)(x \cdot x) = x^5$$

Three $x$'s and two more $x$'s make five. So the exponents **add**.

Two words first. In $x^3$, the $x$ is the **base** (the thing being multiplied) and the 3 is the **exponent** (how many copies). An exponent belongs only to the base directly in front of it: in $5x^3$ only the $x$ is cubed, and the 5 is a plain coefficient.

The same counting explains the other rules:

- **Dividing** cancels matching factors: $\frac{x^5}{x^2} = \frac{x \cdot x \cdot x \cdot x \cdot x}{x \cdot x}$. Two pairs cancel and three $x$'s are left, so $x^{5-2} = x^3$. The exponents **subtract**.
- **A power of a power** is copies of copies: $(x^2)^3 = x^2 \cdot x^2 \cdot x^2$, three groups of two $x$'s, which is six $x$'s. The exponents **multiply**: $x^{2 \cdot 3} = x^6$.
- **A power of a product** repeats every factor: $(2x)^3 = (2x)(2x)(2x) = 2 \cdot 2 \cdot 2 \cdot x \cdot x \cdot x = 8x^3$. The number is cubed too.

:::example Simplify $\dfrac{a^4 \cdot a^3}{a^2}$ by counting factors, then check with the rules.
Top: $a^4 \cdot a^3$ is four $a$'s and three more, seven $a$'s.

Divide by $a^2$: two of the seven cancel, five are left.

$$\frac{a^4 \cdot a^3}{a^2} = a^5$$

Rules: $a^{4+3} = a^7$, then $a^{7-2} = a^5$. Same answer.
:::

:::try Write out the factors to find $2^3 \cdot 2^2$, then check with the product rule.
answer: $32$
verify: {"kind":"evaluate","expr":"2^3 * 2^2"}
$(2 \cdot 2 \cdot 2)(2 \cdot 2)$ is five 2's multiplied: $32$. The product rule says $2^{3+2} = 2^5 = 32$. ✓
:::

> **Tip:** If you forget a rule on the test, write out a small case like $x^2 \cdot x^3$ and count. It takes ten seconds.

## Product and quotient rules
**Product rule:** when multiplying powers of the **same base**, add the exponents.

$$x^m \cdot x^n = x^{m+n}$$

**Quotient rule:** when dividing powers of the same base, subtract the exponents (top minus bottom). Matching factors on the top and bottom cancel: $\frac{x^5}{x^2} = \frac{x \cdot x \cdot x \cdot x \cdot x}{x \cdot x}$ leaves $x^3$.

$$\frac{x^m}{x^n} = x^{m-n}$$

With coefficients (numbers in front), handle the numbers as usual and the exponents with the rules.

:::example Simplify $\frac{15x^6}{3x^2}$.
Numbers: $15 \div 3 = 5$.

Exponents: $6 - 2 = 4$, so $x^4$.

$$5x^4$$
:::

:::example Simplify $(2x^3 y)(-5x y^2)$.
Numbers: $2 \times (-5) = -10$.

$x$'s: $x^3 \cdot x^1 = x^4$ (a plain $x$ has exponent 1).

$y$'s: $y^1 \cdot y^2 = y^3$.

$$-10x^4 y^3$$
:::

:::try $\frac{3^6 \cdot 3^2}{3^5}$
answer: $27$
verify: {"kind":"evaluate","expr":"3^6 * 3^2 / 3^5"}
Top: $3^{6+2} = 3^8$. Divide: $3^{8-5} = 3^3 = 27$.
:::

:::try Simplify $(4a^3 b^2)(-3a b^5)$.
answer: $-12a^4 b^7$
verify: {"kind":"equivalent","expr":"(4a^3 b^2)*(-3a b^5)"}
Numbers: $4 \times (-3) = -12$. $a^3 \cdot a = a^4$. $b^2 \cdot b^5 = b^7$.
:::

> **Trap:** $x^2 \cdot x^5$ is $x^7$, not $x^{10}$. Multiplying powers **adds** exponents. Also, $2^3 \cdot 2^4 = 2^7$, not $4^7$: the base stays the same.

## The power rule
**Power of a power:** multiply the exponents. $(x^2)^3 = x^2 \cdot x^2 \cdot x^2 = x^6$.

$$(x^m)^n = x^{m \cdot n}$$

**Power of a product or a fraction:** the outside exponent applies to **every** factor inside, including the number.

$$(ab)^n = a^n b^n \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$$

:::example Simplify $(3x^2)^3$.
Cube each factor: $3^3 = 27$ and $(x^2)^3 = x^{2 \cdot 3} = x^6$.

$$27x^6$$
:::

> **Trap:** $(3x^2)^3$ is not $3x^6$. The 3 is inside the parentheses, so it is cubed too.

:::example Simplify $\frac{(3a^2 b)^2}{3a b}$.
Power rule on the top: $3^2 = 9$, $(a^2)^2 = a^4$, $b^2$. So the top is $9a^4 b^2$.

Divide: $9 \div 3 = 3$, $a^{4-1} = a^3$, $b^{2-1} = b$.

$$3a^3 b$$
:::

:::try Simplify $(-3x^4)^2$.
answer: $9x^8$
verify: {"kind":"equivalent","expr":"(-3x^4)^2"}
$(-3)^2 = 9$ (an even power makes it positive) and $(x^4)^2 = x^8$.
:::

For a **fraction**, the outside power goes to the top and to the bottom, and to every factor in each.

:::example Simplify $\left(\dfrac{2x}{y^3}\right)^3$.
Top: $(2x)^3 = 2^3 x^3 = 8x^3$.

Bottom: $(y^3)^3 = y^{9}$.

$$\left(\frac{2x}{y^3}\right)^3 = \frac{8x^3}{y^9}$$
:::

A **negative** inside the parentheses follows the sign rules: an even power makes it positive, an odd power keeps it negative. $(-2x)^3 = -8x^3$, but $(-2x)^4 = 16x^4$.

:::try Simplify $\left(\dfrac{-a^2}{3b}\right)^3$.
answer: $-\frac{a^6}{27b^3}$
verify: {"kind":"equivalent","expr":"(-a^2/(3b))^3"}
Top: $(-a^2)^3 = (-1)^3 (a^2)^3 = -a^6$ (odd power, stays negative). Bottom: $(3b)^3 = 27b^3$. Result: $-\frac{a^6}{27b^3}$.
:::

## Zero and negative exponents
**Zero exponent:** any nonzero number to the power 0 is 1. Why: $\frac{x^3}{x^3} = 1$, and the quotient rule says it is $x^{3-3} = x^0$. So $x^0 = 1$, and $5^0 = 1$.

**Negative exponent:** a negative exponent means "one over" the positive power. Why: $\frac{x^2}{x^5}$ cancels to $\frac{1}{x^3}$, and the quotient rule says $x^{2-5} = x^{-3}$.

$$x^{-n} = \frac{1}{x^n} \qquad \left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n$$

A negative exponent never makes a number negative. $3^{-2} = \frac{1}{3^2} = \frac{1}{9}$.

You can see this on the graph of $y = b^x$, which starts at $b = 3$. Negative exponents are the inputs left of the $y$-axis: the point at $x = -2$ is $3^{-2} = \frac{1}{9} \approx 0.11$, small but still above the axis. Drag $b$ and notice that every curve passes through $(0, 1)$, because $b^0 = 1$, and none ever drops below the $x$-axis.

:::graph Negative and zero exponents on y = bˣ
y = b^x
(0, 1); label=b⁰ = 1
(-2, b^(-2)); label=b⁻²
b = 3; range=1.5..5; step=0.5
window: -4..4, -0.5..4.5
:::

:::example What is $7^0 + 3^{-1}$?
$7^0 = 1$ and $3^{-1} = \frac{1}{3}$.

$$1 + \frac{1}{3} = \frac{4}{3}$$
:::

To simplify, a factor with a negative exponent can **move across the fraction bar** and its exponent becomes positive.

:::example Simplify $\frac{x^{-1} y^4}{x^3 y^{-2}}$.
Move $x^{-1}$ down as $x^1$ and $y^{-2}$ up as $y^2$:

$$\frac{y^4 \cdot y^2}{x^3 \cdot x}$$

Combine: $\frac{y^6}{x^4}$.

Check with the quotient rule: $x^{-1-3} = x^{-4}$ and $y^{4-(-2)} = y^6$. Same result.
:::

> **Trap:** $3^{-2}$ is not $-9$ and not $-6$. It is $\frac{1}{9}$.

As with any exponent, a negative exponent touches only what is **directly** in front of it. Watch for a number in front of the variable.

:::example Compare $2x^{-3}$ and $(2x)^{-3}$.
In $2x^{-3}$, only the $x$ has the exponent. The 2 stays on top:

$$2x^{-3} = 2 \cdot \frac{1}{x^3} = \frac{2}{x^3}$$

In $(2x)^{-3}$, the parentheses put the 2 inside, so everything moves down and gets cubed:

$$(2x)^{-3} = \frac{1}{(2x)^3} = \frac{1}{8x^3}$$
:::

The same goes for zero: $-5^0 = -1$ (only the 5 has the exponent), but $(-5)^0 = 1$.

:::try What is $4^{-2} + 3^0$?
answer: $\frac{17}{16}$
verify: {"kind":"evaluate","expr":"4^(-2) + 3^0"}
$4^{-2} = \frac{1}{16}$ and $3^0 = 1$. $\frac{1}{16} + \frac{16}{16} = \frac{17}{16}$.
:::

:::try Simplify $\frac{x^{-3} y^2}{x^2 y^{-2}}$.
answer: $\frac{y^4}{x^5}$
verify: {"kind":"equivalent","expr":"(x^(-3) * y^2)/(x^2 * y^(-2))"}
$x$: $-3 - 2 = -5$, so $x^{-5}$, which is $\frac{1}{x^5}$. $y$: $2 - (-2) = 4$. Result: $\frac{y^4}{x^5}$.
:::

:::try Simplify $\left(\frac{x^2}{3}\right)^{-2}$.
answer: $\frac{9}{x^4}$
verify: {"kind":"equivalent","expr":"(x^2/3)^(-2)"}
Flip the fraction to make the exponent positive: $\left(\frac{3}{x^2}\right)^2 = \frac{3^2}{(x^2)^2} = \frac{9}{x^4}$.
:::

## All the rules in one table
| Rule | In symbols | Example |
| --- | --- | --- |
| Product | $x^m \cdot x^n = x^{m+n}$ | $x^2 \cdot x^5 = x^7$ |
| Quotient | $\frac{x^m}{x^n} = x^{m-n}$ | $\frac{x^7}{x^3} = x^4$ |
| Power of a power | $(x^m)^n = x^{mn}$ | $(x^3)^4 = x^{12}$ |
| Power of a product | $(ab)^n = a^n b^n$ | $(3x)^2 = 9x^2$ |
| Power of a fraction | $\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$ | $\left(\frac{3}{4}\right)^2 = \frac{9}{16}$ |
| Zero exponent | $x^0 = 1$ (for $x \neq 0$) | $7^0 = 1$ |
| Negative exponent | $x^{-n} = \frac{1}{x^n}$ (for $x \neq 0$) | $10^{-2} = \frac{1}{100}$ |
| Fraction exponent (next lesson) | $x^{m/n} = \left(\sqrt[n]{x}\right)^m$ | $8^{2/3} = 4$ |

The rules work only for the **same base**. $x^2 \cdot y^3$ cannot be combined, and neither can a sum: $x^2 + x^3$ is already as simple as it gets.

Most test questions use three or four rules at once. A reliable order:

1. **Powers of parentheses first** (power rule): give the outside exponent to every factor inside.
2. **Combine the top** and **combine the bottom** (product rule).
3. **Divide** (quotient rule): numbers by numbers, each letter by itself.
4. **Clean up:** move any negative exponents across the fraction bar so every exponent is positive.

:::example Simplify $\dfrac{(2x^3)^2 \cdot x^{-4}}{4x}$.
Step 1, power rule: $(2x^3)^2 = 4x^6$.

Step 2, combine the top: $4x^6 \cdot x^{-4} = 4x^{6 + (-4)} = 4x^2$.

Step 3, divide: $\frac{4x^2}{4x}$. Numbers: $4 \div 4 = 1$. Letters: $x^{2-1} = x$.

$$x$$

Check with $x = 2$: the original is $\frac{(16)^2 \cdot \frac{1}{16}}{8} = \frac{16}{8} = 2$, and the answer is $x = 2$. ✓
:::

:::try Simplify $\dfrac{(3a^2 b)^2 \cdot a^{-3}}{9b^4}$.
answer: $\frac{a}{b^2}$
verify: {"kind":"equivalent","expr":"(3a^2*b)^2*a^(-3)/(9b^4)"}
Power rule: $(3a^2b)^2 = 9a^4b^2$. Top: $9a^4b^2 \cdot a^{-3} = 9ab^2$. Divide: $9 \div 9 = 1$, $a$ stays, $b^{2-4} = b^{-2}$. Clean up: $\frac{a}{b^2}$.
:::

> **Trap:** There is no rule for adding powers. $2^3 + 2^3 = 8 + 8 = 16$, which is $2^4$, not $2^6$.

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Multiplying exponents when multiplying powers | $x^2 \cdot x^5 = x^{10}$ | add: $x^7$ |
| Not raising the number inside | $(2x^3)^2 = 2x^6$ | $4x^6$ |
| Reading a negative exponent as a negative number | $2^{-3} = -8$ | $\frac{1}{8}$ |
| Moving the coefficient with the negative power | $3x^{-2} = \frac{1}{3x^2}$ | $\frac{3}{x^2}$ |
| Giving the zero exponent to the minus sign | $-2^0 = 1$ | $-(2^0) = -1$ |

## Test-level practice
:::try Simplify: $\dfrac{(2x^2 y^{-1})^3}{4x^{-1} y^2}$
- **A.** $\frac{2x^5}{y^5}$
- **B.** $\frac{2x^7}{y^5}$
- **C.** $\frac{6x^7}{y^5}$
- **D.** $2x^7 y^5$
answer: $\frac{2x^7}{y^5}$
verify: {"kind":"equivalent","expr":"(2x^2*y^(-1))^3/(4x^(-1)*y^2)"}
Power rule on the top: $2^3 = 8$, $(x^2)^3 = x^6$, $(y^{-1})^3 = y^{-3}$. Top: $8x^6 y^{-3}$.

Divide: $8 \div 4 = 2$. $x^{6 - (-1)} = x^7$. $y^{-3 - 2} = y^{-5}$.

$2x^7 y^{-5} = \frac{2x^7}{y^5}$. **(B)**

(A) uses $6 - 1$ instead of $6 - (-1)$. (C) multiplies $2 \times 3$ instead of cubing 2. (D) subtracts the $y$ exponents the wrong way round, $2 - (-3) = 5$, and puts $y^5$ on top. Always do top minus bottom.
:::

:::try Which expression is equivalent to $\left(\dfrac{2a^{-2}}{b^3}\right)^{-2}$?
- **A.** $\frac{4}{a^4 b^6}$
- **B.** $\frac{a^4 b^6}{4}$
- **C.** $\frac{4a^4}{b^6}$
- **D.** $-\frac{4b^6}{a^4}$
answer: $\frac{a^4 b^6}{4}$
verify: {"kind":"equivalent","expr":"(2a^(-2)/b^3)^(-2)"}
Flip the fraction to make the outside exponent positive: $\left(\frac{b^3}{2a^{-2}}\right)^2$.

Square each factor: $\frac{b^6}{4a^{-4}}$.

$a^{-4}$ on the bottom moves to the top as $a^4$: $\frac{a^4 b^6}{4}$. **(B)**

(A) is the right answer upside down: it forgets to flip. (D) treats the negative exponent as a negative sign.
:::

:::try $\dfrac{3^{-2} \cdot 9^2}{27^0 + 3^{-1}} = $
- **A.** $27$
- **B.** $12$
- **C.** $\frac{27}{4}$
- **D.** $\frac{3}{4}$
answer: $\frac{27}{4}$
verify: {"kind":"evaluate","expr":"3^(-2)*9^2/(27^0 + 3^(-1))"}
Top: $3^{-2} = \frac{1}{9}$ and $9^2 = 81$, so the top is $\frac{81}{9} = 9$.

Bottom: $27^0 = 1$ and $3^{-1} = \frac{1}{3}$, so the bottom is $\frac{4}{3}$.

$9 \div \frac{4}{3} = 9 \times \frac{3}{4} = \frac{27}{4}$. **(C)**

(A) treats $27^0$ as 0: $9 \div \frac{1}{3} = 27$. (B) multiplies by $\frac{4}{3}$ instead of dividing.
:::

:::try Which expression is equivalent to $\dfrac{x^5 \cdot x^{-2}}{(x^2)^3}$?
- **A.** $x^3$
- **B.** $\frac{1}{x^3}$
- **C.** $\frac{1}{x^2}$
- **D.** $\frac{1}{x^{16}}$
answer: $\frac{1}{x^3}$
verify: {"kind":"equivalent","expr":"x^5*x^(-2)/(x^2)^3"}
Top: $x^{5 + (-2)} = x^3$. Bottom: $(x^2)^3 = x^6$.

$\frac{x^3}{x^6} = x^{3 - 6} = x^{-3} = \frac{1}{x^3}$. **(B)**

(A) subtracts the wrong way round ($6 - 3$). (C) adds $2 + 3$ for the power of a power instead of multiplying. (D) multiplies $x^5 \cdot x^{-2}$ into $x^{-10}$.
:::

## Key takeaways
- Multiplying the same base: add exponents. Dividing: subtract.
- Power of a power: multiply exponents. An outside power applies to every factor inside, numbers included.
- $x^0 = 1$, and a negative exponent means "one over": $x^{-n} = \frac{1}{x^n}$.
- Negative exponents never make a number negative.
- When stuck, write out the factors and count.
