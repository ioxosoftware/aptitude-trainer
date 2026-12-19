---
id: expressions-review
title: Expressions & exponents: review and practice set
unit: expressions
order: 5
minutes: 30
practice: expressions
---
This page pulls the whole unit together: every rule on one sheet, a guide to spotting each question type, and two mixed practice sets at test level. Work the sets on paper, no calculator, and read the trap notes for every choice you were tempted by.

## Formula and rule sheet
**Words and evaluating**

| Idea | Rule | Tiny example |
| --- | --- | --- |
| Term | pieces split by $+$ and $-$; the sign belongs to the term | $4x^2 - 7x + 5$: $4x^2$, $-7x$, $5$ |
| "less than" | reverses the order | "3 less than $n$" $= n - 3$ |
| Substitute | put every value in parentheses | $x^2$ at $x = -3$: $(-3)^2 = 9$ |
| Minus in front | square first, then the sign | $-x^2$ at $x = -3$: $-9$ |
| Fraction bar | groups the top and the bottom | work each part, then divide |

**Simplifying**

| Idea | Rule | Tiny example |
| --- | --- | --- |
| Like terms | same letters, same powers; add coefficients | $5x^2 - 2x^2 = 3x^2$ |
| Distribute | multiply **every** term inside | $3(x - 4) = 3x - 12$ |
| Negative in front | flips **every** sign inside | $-2(x - 5) = -2x + 10$ |
| Divide a sum | divide **every** term | $\frac{6x + 9}{3} = 2x + 3$ |

**Exponents**

| Rule | In symbols | Tiny example |
| --- | --- | --- |
| Product | $x^m \cdot x^n = x^{m+n}$ | $x^2 \cdot x^5 = x^7$ |
| Quotient | $\frac{x^m}{x^n} = x^{m-n}$ | $\frac{x^7}{x^3} = x^4$ |
| Power of a power | $(x^m)^n = x^{mn}$ | $(x^3)^4 = x^{12}$ |
| Power of a product | $(ab)^n = a^n b^n$ | $(2x)^3 = 8x^3$ |
| Zero | $x^0 = 1$ | $7^0 = 1$, but $-7^0 = -1$ |
| Negative | $x^{-n} = \frac{1}{x^n}$ | $2^{-3} = \frac{1}{8}$ |
| Negative over a fraction | $\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n$ | $\left(\frac{2}{3}\right)^{-2} = \frac{9}{4}$ |

**Roots and fraction exponents**

| Rule | In symbols | Tiny example |
| --- | --- | --- |
| Root as exponent | $x^{1/n} = \sqrt[n]{x}$ | $64^{1/3} = 4$ |
| Root and power | $x^{m/n} = \left(\sqrt[n]{x}\right)^m$ | $8^{2/3} = 2^2 = 4$ |
| Negative fraction exponent | flip, root, power | $16^{-3/4} = \frac{1}{8}$ |
| Multiply roots | $\sqrt{a}\sqrt{b} = \sqrt{ab}$ | $\sqrt{2}\sqrt{8} = 4$ |
| Divide roots | $\frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}$ | $\frac{\sqrt{45}}{\sqrt{5}} = 3$ |
| Simplify | pull out perfect squares; even exponents halve | $\sqrt{12x^3} = 2x\sqrt{3x}$ ($x \geq 0$) |
| Add roots | only like roots | $2\sqrt{3} + 5\sqrt{3} = 7\sqrt{3}$ |
| Rationalize | multiply by $\frac{\sqrt{b}}{\sqrt{b}}$ or the conjugate | $\frac{6}{\sqrt{3}} = 2\sqrt{3}$ |

## Which method when?
Read the question, then match it to one of these:

- **"What is the value of … when $x = \ldots$?"** Substitute with parentheses, then order of operations. Watch $-x^2$, odd powers of negatives, and fraction bars.
- **"Which expression means …?"** Translate piece by piece. "Less than" and "subtracted from" reverse the order; "the square of the sum" is $(a + b)^2$, not $a^2 + b^2$.
- **"Simplify" with parentheses and no exponents above 2.** Distribute (flip every sign after a minus), then combine like terms.
- **"Simplify" with powers multiplied, divided or raised to powers.** Exponent rules. Deal with numbers and each letter separately. Leave no negative exponents in the answer.
- **A fraction in an exponent, or a root sign.** Turn roots into fraction exponents (or back), then use the exponent rules. For a number like $16^{-3/4}$: flip, root, power.
- **Roots of products with variables.** Pull out perfect squares. Combine roots that multiply or divide into one root first.
- **A root in a denominator.** Rationalize before comparing with the choices.
- **Any "which is equivalent" question.** If the algebra stalls, plug in a number (like $x = 2$) into the question and the choices.

> **Tip:** For a "which is equivalent" question, a plug-in check takes 30 seconds and catches sign slips. Avoid $x = 0$ and $x = 1$, which make too many choices agree.

## Mixed practice set 1
:::try If $a = -3$ and $b = 4$, what is the value of $2a^2 - ab$?
- **A.** $6$
- **B.** $30$
- **C.** $-6$
- **D.** $48$
answer: $30$
verify: {"kind":"evaluate","expr":"2a^2 - a*b","vars":{"a":-3,"b":4}}
Substitute with parentheses: $2(-3)^2 - (-3)(4)$.

$(-3)^2 = 9$, so $2 \cdot 9 = 18$. And $(-3)(4) = -12$, so $-(-12) = +12$.

$18 + 12 = 30$. **(B)**

If you chose A, you subtracted 12 instead of subtracting $-12$. If you chose C, you took $2a^2$ as $-18$ (squaring only the 3, not the $-3$): $-18 + 12 = -6$. If you chose D, you squared $2a$: $(2 \cdot -3)^2 = 36$, then $36 + 12$.
:::

:::try Which expression means "7 less than the product of 4 and a number $n$"?
- **A.** $7 - 4n$
- **B.** $4n - 7$
- **C.** $4(n - 7)$
- **D.** $4 - 7n$
answer: $4n - 7$
verify: {"kind":"equivalent","expr":"4n - 7"}
"The product of 4 and $n$" is $4n$. "7 less than" it subtracts 7 from it: $4n - 7$. **(B)**

A reverses the order (the classic "less than" trap). C subtracts 7 from $n$ before multiplying. D mixes up which number multiplies $n$.
:::

:::try Simplify: $4(x - 2) - 3(2x - 5)$
- **A.** $-2x + 7$
- **B.** $-2x - 23$
- **C.** $10x + 7$
- **D.** $-2x - 3$
answer: $-2x + 7$
verify: {"kind":"equivalent","expr":"4(x - 2) - 3(2x - 5)"}
$4(x - 2) = 4x - 8$. $-3(2x - 5) = -6x + 15$ (the $-3$ times $-5$ is $+15$).

$4x - 6x = -2x$ and $-8 + 15 = 7$. Result: $-2x + 7$. **(A)**

If you chose B, you wrote $-3 \cdot (-5)$ as $-15$. If you chose C, you added the $x$ terms as $4x + 6x$. If you chose D, you only flipped the sign of the 5 without multiplying it by 3: $-8 + 5$.
:::

:::try Simplify: $\dfrac{(3x^2 y)^3}{9x^4 y^2}$
- **A.** $3x^2 y$
- **B.** $x^2 y$
- **C.** $3xy$
- **D.** $27x^2 y$
answer: $3x^2 y$
verify: {"kind":"equivalent","expr":"(3x^2*y)^3/(9x^4*y^2)"}
Top: $3^3 = 27$, $(x^2)^3 = x^6$, $y^3$. So $27x^6y^3$.

Divide: $27 \div 9 = 3$, $x^{6 - 4} = x^2$, $y^{3 - 2} = y$. Result: $3x^2y$. **(A)**

If you chose B, you cubed 3 as 9. If you chose C, you added exponents for the power of a power ($x^{2 + 3} = x^5$, then $x^{5 - 4} = x$). If you chose D, you forgot to divide the 27 by 9.
:::

:::try What is the value of $8^{2/3} \cdot 4^{-1/2}$?
- **A.** $2$
- **B.** $-8$
- **C.** $8$
- **D.** $\frac{8}{3}$
answer: $2$
verify: {"kind":"evaluate","expr":"8^(2/3) * 4^(-1/2)"}
$8^{2/3}$: cube root $2$, squared $4$.

$4^{-1/2}$: flip, then square root: $\frac{1}{\sqrt{4}} = \frac{1}{2}$.

$4 \cdot \frac{1}{2} = 2$. **(A)**

If you chose B, you read $4^{-1/2}$ as $-2$. If you chose C, you dropped the minus sign and used $4^{1/2} = 2$. If you chose D, you multiplied $8 \cdot \frac{2}{3} = \frac{16}{3}$ and then used $\frac{1}{2}$ correctly.
:::

:::try Which expression is equivalent to $\left(27x^6\right)^{-2/3}$?
- **A.** $\frac{1}{9x^4}$
- **B.** $9x^4$
- **C.** $-9x^4$
- **D.** $\frac{1}{18x^4}$
answer: $\frac{1}{9x^4}$
verify: {"kind":"equivalent","expr":"(27x^6)^(-2/3)"}
Negative exponent: flip. $\frac{1}{\left(27x^6\right)^{2/3}}$.

Give $\frac{2}{3}$ to each factor: $27^{2/3} = 3^2 = 9$ and $\left(x^6\right)^{2/3} = x^4$.

Result: $\frac{1}{9x^4}$. **(A)**

If you chose B, you ignored the minus sign in the exponent. If you chose C, you treated the negative exponent as a negative number. If you chose D, you multiplied $27 \cdot \frac{2}{3} = 18$ instead of taking the cube root and squaring.
:::

## Mixed practice set 2
:::try If $x = -3$ and $y = 5$, what is the value of $\dfrac{x^2 - y}{x + y}$?
- **A.** $2$
- **B.** $-7$
- **C.** $7$
- **D.** $-\frac{1}{2}$
answer: $2$
verify: {"kind":"evaluate","expr":"(x^2 - y)/(x + y)","vars":{"x":-3,"y":5}}
Top: $(-3)^2 - 5 = 9 - 5 = 4$. Bottom: $-3 + 5 = 2$.

$\frac{4}{2} = 2$. **(A)**

If you chose B, you took $x^2$ as $-9$: $\frac{-14}{2}$. If you chose C, you added $y$ on top: $\frac{14}{2}$. If you chose D, you used $x + y = -8$, a sign slip.
:::

:::try Simplify: $x(3x - 2) - (x^2 - 4x)$
- **A.** $2x^2 + 2x$
- **B.** $2x^2 - 6x$
- **C.** $4x^2 - 6x$
- **D.** $2x^2 - 2x$
answer: $2x^2 + 2x$
verify: {"kind":"equivalent","expr":"x(3x - 2) - (x^2 - 4x)"}
$x(3x - 2) = 3x^2 - 2x$. The minus in front of $(x^2 - 4x)$ flips both signs: $-x^2 + 4x$.

$3x^2 - x^2 = 2x^2$ and $-2x + 4x = 2x$. **(A)**

If you chose B, you flipped only the first sign: $-x^2 - 4x$. If you chose C, you added $(x^2 - 4x)$ instead of subtracting it: $3x^2 - 2x + x^2 - 4x$. If you chose D, you dropped the $4x$ term entirely.
:::

:::try Simplify: $\dfrac{4a^{-2} b^3}{2a^3 b^{-1}}$
- **A.** $\frac{2b^4}{a^5}$
- **B.** $\frac{2b^2}{a}$
- **C.** $2a^5 b^4$
- **D.** $\frac{b^4}{2a^5}$
answer: $\frac{2b^4}{a^5}$
verify: {"kind":"equivalent","expr":"(4a^(-2)*b^3)/(2a^3*b^(-1))"}
Numbers: $4 \div 2 = 2$.

$a$: $-2 - 3 = -5$, so $a^{-5} = \frac{1}{a^5}$.

$b$: $3 - (-1) = 4$, so $b^4$.

Result: $\frac{2b^4}{a^5}$. **(A)**

If you chose B, you dropped the minus signs on the exponents: $a^{2 - 3} = a^{-1}$ and $b^{3 - 1} = b^2$. If you chose C, you put $a^5$ on top: the exponent $-5$ means it belongs on the bottom. If you chose D, you divided $2 \div 4$ instead of $4 \div 2$.
:::

:::try For $x > 0$, which expression is equivalent to $\sqrt[3]{x^2} \cdot \sqrt{x}$?
- **A.** $x^{1/3}$
- **B.** $x^{7/6}$
- **C.** $x^2$
- **D.** $x^{3/5}$
answer: $x^{7/6}$
verify: {"kind":"equivalent","expr":"x^(2/3)*x^(1/2)"}
Exponent form: $\sqrt[3]{x^2} = x^{2/3}$ and $\sqrt{x} = x^{1/2}$.

Multiply: add the exponents. $\frac{2}{3} + \frac{1}{2} = \frac{4}{6} + \frac{3}{6} = \frac{7}{6}$. **(B)**

If you chose A, you multiplied the exponents. If you chose C, you wrote $\sqrt[3]{x^2}$ upside down as $x^{3/2}$, then $\frac{3}{2} + \frac{1}{2} = 2$. If you chose D, you added the fractions top-plus-top over bottom-plus-bottom.
:::

:::try For $x \geq 0$, which expression is equivalent to $\sqrt{75x^3} - x\sqrt{12x}$?
- **A.** $3x \sqrt{3x}$
- **B.** $3x \sqrt{7x}$
- **C.** $7x \sqrt{3x}$
- **D.** $3 \sqrt{3x}$
answer: $3x \sqrt{3x}$
verify: {"kind":"equivalent","expr":"sqrt(75x^3) - x*sqrt(12x)"}
$\sqrt{75x^3}$: $75 = 25 \cdot 3$ and $x^3 = x^2 \cdot x$, so $5x\sqrt{3x}$.

$x\sqrt{12x}$: $12 = 4 \cdot 3$, so $\sqrt{12x} = 2\sqrt{3x}$, and the whole term is $2x\sqrt{3x}$.

Like roots: $5x\sqrt{3x} - 2x\sqrt{3x} = 3x\sqrt{3x}$. **(A)**

If you chose B, you subtracted under one root: $\sqrt{75x^3 - 12x^3} = \sqrt{63x^3}$. Roots do not split over subtraction. If you chose C, you added instead of subtracting. If you chose D, you lost the $x$ that comes out of $\sqrt{x^2}$.
:::

:::try Which expression is equivalent to $\dfrac{6}{3 + \sqrt{3}}$?
- **A.** $3 - \sqrt{3}$
- **B.** $2 + 2\sqrt{3}$
- **C.** $3 + \sqrt{3}$
- **D.** $\frac{3 - \sqrt{3}}{2}$
answer: $3 - \sqrt{3}$
verify: {"kind":"evaluate","expr":"6/(3 + sqrt(3))"}
Multiply top and bottom by the conjugate $3 - \sqrt{3}$.

Bottom: $(3 + \sqrt{3})(3 - \sqrt{3}) = 9 - 3 = 6$.

Top: $6(3 - \sqrt{3})$.

$\frac{6(3 - \sqrt{3})}{6} = 3 - \sqrt{3}$. **(A)**

If you chose B, you split the fraction over the bottom: $\frac{6}{3} + \frac{6}{\sqrt{3}}$. A sum on the bottom cannot be split. If you chose C, you multiplied the bottom by $3 - \sqrt{3}$ but the top by $3 + \sqrt{3}$. Top and bottom must be multiplied by the same thing. If you chose D, you computed the bottom as $9 + 3 = 12$.
:::

## Key takeaways
- Substitute in parentheses; square before applying a minus sign in front.
- Distribute to every term, flipping every sign after a minus; then combine like terms.
- Exponents: multiply → add, divide → subtract, power of a power → multiply. Negative means "one over".
- Fraction exponents: the bottom is the root, the top is the power. Root first.
- Roots: pull out perfect squares, combine only like roots, and rationalize denominators.
- When a "which is equivalent" question stalls, plug in a number.
