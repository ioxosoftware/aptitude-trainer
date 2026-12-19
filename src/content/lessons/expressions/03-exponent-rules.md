---
id: expressions-3
title: The exponent rules
unit: expressions
order: 3
minutes: 14
practice: expressions
---
A handful of exponent rules cover a large share of the expression questions on the test. Each rule comes from one idea, counting factors, so you can rebuild any of them if you forget.

## Where the rules come from
An exponent counts how many times the base is multiplied: $x^3 = x \cdot x \cdot x$. Every rule below is a shortcut for writing the factors out and counting them.

For example, multiply $x^3$ by $x^2$:

$$x^3 \cdot x^2 = (x \cdot x \cdot x)(x \cdot x) = x^5$$

Three $x$'s and two more $x$'s make five. So the exponents **add**.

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

## Zero and negative exponents
**Zero exponent:** any nonzero number to the power 0 is 1. Why: $\frac{x^3}{x^3} = 1$, and the quotient rule says it is $x^{3-3} = x^0$. So $x^0 = 1$, and $5^0 = 1$.

**Negative exponent:** a negative exponent means "one over" the positive power. Why: $\frac{x^2}{x^5}$ cancels to $\frac{1}{x^3}$, and the quotient rule says $x^{2-5} = x^{-3}$.

$$x^{-n} = \frac{1}{x^n} \qquad \left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n$$

A negative exponent never makes a number negative. $3^{-2} = \frac{1}{3^2} = \frac{1}{9}$.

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
| Zero exponent | $x^0 = 1$ | $7^0 = 1$ |
| Negative exponent | $x^{-n} = \frac{1}{x^n}$ | $10^{-2} = \frac{1}{100}$ |

The rules work only for the **same base**. $x^2 \cdot y^3$ cannot be combined, and neither can a sum: $x^2 + x^3$ is already as simple as it gets.

> **Trap:** There is no rule for adding powers. $2^3 + 2^3 = 8 + 8 = 16$, which is $2^4$, not $2^6$.

## Key takeaways
- Multiplying the same base: add exponents. Dividing: subtract.
- Power of a power: multiply exponents. An outside power applies to every factor inside, numbers included.
- $x^0 = 1$, and a negative exponent means "one over": $x^{-n} = \frac{1}{x^n}$.
- Negative exponents never make a number negative.
- When stuck, write out the factors and count.
