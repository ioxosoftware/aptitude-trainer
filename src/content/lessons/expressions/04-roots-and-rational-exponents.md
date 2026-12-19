---
id: expressions-4
title: Roots and rational exponents
unit: expressions
order: 4
minutes: 28
practice: expressions
---
A root undoes a power, and a fraction in the exponent is just another way to write a root. This lesson connects the two, then shows how to simplify, multiply and divide roots that contain variables, and how to clear a root out of a denominator, all by hand.

## Roots undo powers
The **square root** $\sqrt{a}$ asks: what number, times itself, gives $a$? The **cube root** $\sqrt[3]{a}$ asks: what number, used as a factor **three** times, gives $a$? The small number tucked into the root sign is the **index**. It says how many equal factors you are looking for. A plain $\sqrt{\ }$ has index 2.

- $\sqrt{81} = 9$ because $9 \cdot 9 = 81$.
- $\sqrt[3]{64} = 4$ because $4 \cdot 4 \cdot 4 = 64$.
- $\sqrt[4]{16} = 2$ because $2 \cdot 2 \cdot 2 \cdot 2 = 16$.

**Signs.** An **odd** root of a negative number is fine: $\sqrt[3]{-8} = -2$, because $(-2)(-2)(-2) = -8$. An **even** root of a negative number is not a real number: nothing times itself gives $-16$, so $\sqrt{-16}$ and $\sqrt[4]{-16}$ do not exist on this test. And an even root sign always means the root that is **not negative**: $\sqrt{81} = 9$, never $-9$.

Knowing a few powers by heart makes every question in this lesson faster:

| $n$ | $n^2$ | $n^3$ | $n^4$ |
| --- | --- | --- | --- |
| 2 | 4 | 8 | 16 |
| 3 | 9 | 27 | 81 |
| 4 | 16 | 64 | 256 |
| 5 | 25 | 125 | 625 |
| 10 | 100 | 1000 | 10000 |

Also worth knowing: the powers of 2 run $2, 4, 8, 16, 32, 64, 128$.

:::example Evaluate $\sqrt[3]{-27} + \sqrt{49} - \sqrt[4]{81}$.
Cube root: $(-3)^3 = -27$, so $\sqrt[3]{-27} = -3$.

Square root: $7^2 = 49$, so $\sqrt{49} = 7$.

Fourth root: $3^4 = 81$, so $\sqrt[4]{81} = 3$.

$$-3 + 7 - 3 = 1$$
:::

:::try Evaluate $\sqrt[3]{125} - \sqrt{36} - \sqrt[3]{8}$.
answer: $-3$
verify: {"kind":"evaluate","expr":"125^(1/3) - sqrt(36) - 8^(1/3)"}
$\sqrt[3]{125} = 5$, $\sqrt{36} = 6$, and $\sqrt[3]{8} = 2$. So $5 - 6 - 2 = -3$.
:::

> **Trap:** $\sqrt[3]{27}$ is $3$, not $9$. A cube root asks for three equal factors, not "divide by 3".

## Fraction exponents are roots
Exponents can be fractions, and the exponent rules tell you what they must mean. Take $9^{1/2}$. The power-of-a-power rule says $\left(9^{1/2}\right)^2 = 9^{\frac{1}{2} \cdot 2} = 9^1 = 9$. So $9^{1/2}$ is a number whose square is 9. That is exactly $\sqrt{9} = 3$.

In the same way, $\left(x^{1/3}\right)^3 = x$, so $x^{1/3} = \sqrt[3]{x}$. In general:

$$x^{1/n} = \sqrt[n]{x}$$

When the top of the fraction is not 1, the exponent does two jobs. The **bottom** (denominator) is the root, the **top** (numerator) is the power:

$$x^{m/n} = \left(\sqrt[n]{x}\right)^m = \sqrt[n]{x^m}$$

For a positive base, both orders give the same answer, but **take the root first**. It keeps the numbers small enough to do in your head.

:::example Evaluate $8^{2/3}$.
Bottom of the fraction is 3: take the cube root. $\sqrt[3]{8} = 2$.

Top of the fraction is 2: square the result. $2^2 = 4$.

$$8^{2/3} = 4$$

The other order works too, but it is harder: $8^2 = 64$, then $\sqrt[3]{64} = 4$.
:::

:::example Evaluate $27^{4/3}$ and $9^{3/2}$.
$27^{4/3}$: cube root first, $\sqrt[3]{27} = 3$. Then the fourth power, $3^4 = 81$.

$9^{3/2}$: square root first, $\sqrt{9} = 3$. Then cube it, $3^3 = 27$.
:::

The same idea lets you switch between root form and exponent form, which you need when an answer choice is written the other way:

| Root form | Exponent form |
| --- | --- |
| $\sqrt{x}$ | $x^{1/2}$ |
| $\sqrt[3]{x}$ | $x^{1/3}$ |
| $\sqrt[3]{x^2}$ | $x^{2/3}$ |
| $\left(\sqrt{x}\right)^5$ | $x^{5/2}$ |
| $\frac{1}{\sqrt{x}}$ | $x^{-1/2}$ |

Drag $n$ to see the curve $y = x^{1/n}$ for positive $x$. Notice that at $n = 2$ it lands exactly on the dashed $y = \sqrt{x}$, and that every one of these curves passes through $(1, 1)$, because every root of 1 is 1. (On the test there is no graph or calculator; this is only to see why $x^{1/2}$ and $\sqrt{x}$ are the same thing.)

:::graph Fraction exponents are roots
y = x^(1/n)
y = sqrt(x); dashed; label=√x
n = 1; range=1..5; step=1
(1, 1)
window: 0..10, -1..4
:::

:::try Evaluate $25^{3/2}$.
answer: $125$
verify: {"kind":"evaluate","expr":"25^(3/2)"}
Root first: $\sqrt{25} = 5$. Then cube: $5^3 = 125$.
:::

:::try Write $\sqrt[4]{x^3}$ with a fraction exponent.
answer: $x^{3/4}$
verify: {"kind":"equivalent","expr":"(x^3)^(1/4)"}
The index of the root, 4, goes on the bottom. The power inside, 3, goes on top: $x^{3/4}$.
:::

> **Trap:** $8^{2/3}$ is not $8 \cdot \frac{2}{3} = \frac{16}{3}$. A fraction exponent is a root and a power, never a multiplication.

## Negative fraction exponents
A negative exponent still means "one over", exactly as in the exponent-rules lesson. So a negative fraction exponent has **three** jobs, and you can do them in this order:

1. **Minus sign:** flip the base (write it as one over the base).
2. **Bottom of the fraction:** take that root.
3. **Top of the fraction:** raise to that power.

$$x^{-m/n} = \frac{1}{\left(\sqrt[n]{x}\right)^m}$$

:::example Evaluate $16^{-3/4}$ by hand.
Minus sign: $16^{-3/4} = \frac{1}{16^{3/4}}$.

Bottom is 4: $\sqrt[4]{16} = 2$, because $2 \cdot 2 \cdot 2 \cdot 2 = 16$.

Top is 3: $2^3 = 8$.

$$16^{-3/4} = \frac{1}{8}$$
:::

When the base is a fraction, the minus sign simply turns the fraction upside down.

:::example Evaluate $\left(\frac{8}{27}\right)^{-2/3}$.
Minus sign: flip the fraction, $\left(\frac{27}{8}\right)^{2/3}$.

Cube root of top and bottom: $\sqrt[3]{27} = 3$ and $\sqrt[3]{8} = 2$, giving $\frac{3}{2}$.

Square: $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$.
:::

:::try Evaluate $64^{-2/3}$.
answer: $\frac{1}{16}$
verify: {"kind":"evaluate","expr":"64^(-2/3)"}
Flip: $\frac{1}{64^{2/3}}$. Cube root: $\sqrt[3]{64} = 4$. Square: $4^2 = 16$. So $\frac{1}{16}$.
:::

:::try Evaluate $\left(\frac{4}{9}\right)^{-3/2}$.
answer: $\frac{27}{8}$
verify: {"kind":"evaluate","expr":"(4/9)^(-3/2)"}
Flip: $\left(\frac{9}{4}\right)^{3/2}$. Square root: $\frac{3}{2}$. Cube: $\frac{27}{8}$.
:::

> **Trap:** A negative exponent never makes the answer negative. $16^{-1/2} = \frac{1}{4}$, not $-4$.

## The exponent rules still work
Fraction exponents obey every rule from the exponent-rules lesson. The only new work is fraction arithmetic.

- **Product:** add the exponents. $x^{1/2} \cdot x^{1/3} = x^{\frac{3}{6} + \frac{2}{6}} = x^{5/6}$.
- **Quotient:** subtract. $\frac{x^{3/4}}{x^{1/4}} = x^{2/4} = x^{1/2} = \sqrt{x}$.
- **Power of a power:** multiply. $\left(x^{2/3}\right)^{3} = x^{2} $.
- **Power of a product:** the outside exponent goes to every factor, numbers included.

:::example Simplify $\left(27x^6\right)^{2/3}$.
Give the exponent to each factor.

Number: $27^{2/3} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9$.

Variable: $\left(x^6\right)^{2/3} = x^{6 \cdot \frac{2}{3}} = x^4$.

$$\left(27x^6\right)^{2/3} = 9x^4$$
:::

:::example Write $\sqrt{x} \cdot \sqrt[3]{x}$ as a single power of $x$ (for $x > 0$).
Change to exponents: $x^{1/2} \cdot x^{1/3}$.

Add with a common denominator: $\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.

$$\sqrt{x} \cdot \sqrt[3]{x} = x^{5/6}$$
:::

:::try Simplify $\left(16x^8\right)^{3/4}$.
answer: $8x^6$
verify: {"kind":"equivalent","expr":"(16x^8)^(3/4)"}
$16^{3/4} = \left(\sqrt[4]{16}\right)^3 = 2^3 = 8$, and $\left(x^8\right)^{3/4} = x^{6}$. Result: $8x^6$.
:::

:::try For $x > 0$, write $\dfrac{x^{5/3}}{x^{2/3}} \cdot x^{1/2}$ as a single power of $x$.
answer: $x^{3/2}$
verify: {"kind":"equivalent","expr":"x^(5/3)/x^(2/3)*x^(1/2)"}
Quotient: $\frac{5}{3} - \frac{2}{3} = \frac{3}{3} = 1$, so $x^1$. Product: $1 + \frac{1}{2} = \frac{3}{2}$. Result: $x^{3/2}$.
:::

## Simplifying roots with variables
A root splits over multiplication: $\sqrt{ab} = \sqrt{a} \cdot \sqrt{b}$ (for $a, b \geq 0$). So to simplify a root, pull out every **perfect-square factor**, numbers and variables alike.

For variables, an **even** exponent is a perfect square: $\sqrt{x^6} = x^3$, because $x^3 \cdot x^3 = x^6$. (Halve the exponent.) An odd exponent splits into the biggest even part and one leftover $x$: $x^5 = x^4 \cdot x$.

Test questions usually say "for $x \geq 0$" or "$x > 0$". That matters because $\sqrt{x^2}$ is really the size of $x$: with $x = -3$, $\sqrt{(-3)^2} = \sqrt{9} = 3$, not $-3$. When $x$ cannot be negative, $\sqrt{x^2} = x$ and you never have to worry about it.

Steps:
1. Split the number into (biggest perfect square) $\times$ (rest).
2. Split each variable into (even power) $\times$ (leftover).
3. Take the root of the squares; leave everything else inside.

:::example Simplify $\sqrt{12x^3}$ for $x \geq 0$.
Number: $12 = 4 \cdot 3$, and 4 is a perfect square.

Variable: $x^3 = x^2 \cdot x$.

$$\sqrt{12x^3} = \sqrt{4x^2} \cdot \sqrt{3x} = 2x\sqrt{3x}$$

Check by squaring: $(2x)^2 \cdot 3x = 4x^2 \cdot 3x = 12x^3$. ✓
:::

:::example Simplify $\sqrt{50a^4b^5}$ for $a, b \geq 0$.
Number: $50 = 25 \cdot 2$.

$a^4$ is already even: its root is $a^2$.

$b^5 = b^4 \cdot b$: the root of $b^4$ is $b^2$, and one $b$ stays inside.

$$\sqrt{50a^4b^5} = 5a^2b^2\sqrt{2b}$$
:::

Cube roots work the same way with **groups of three**: perfect cubes come out, and exponents that are multiples of 3 divide by 3.

:::example Simplify $\sqrt[3]{16x^7}$.
Number: $16 = 8 \cdot 2$, and $8 = 2^3$.

Variable: $x^7 = x^6 \cdot x$, and $\sqrt[3]{x^6} = x^2$.

$$\sqrt[3]{16x^7} = 2x^2\sqrt[3]{2x}$$

No "$x \geq 0$" is needed here: cube roots of negatives are fine.
:::

:::try Simplify $\sqrt{18x^5}$ for $x \geq 0$.
answer: $3x^2 \sqrt{2x}$
verify: {"kind":"equivalent","expr":"sqrt(18x^5)"}
$18 = 9 \cdot 2$ and $x^5 = x^4 \cdot x$. The root of $9x^4$ is $3x^2$; $2x$ stays inside.
:::

> **Trap:** $\sqrt{12x^3}$ is not $2x\sqrt{3}$. The leftover $x$ must stay **inside** the root: $2x\sqrt{3x}$.

## Multiplying, dividing and adding roots
**Multiply or divide** roots with the same index by combining them under one root, then simplify:

$$\sqrt{a} \cdot \sqrt{b} = \sqrt{ab} \qquad \frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}$$

**Add or subtract** only **like roots**: the same index and the same inside. They combine like like terms, $3\sqrt{2x} + 5\sqrt{2x} = 8\sqrt{2x}$, just as $3y + 5y = 8y$. Roots that look different may become alike after you simplify them.

:::example Simplify $\sqrt{6x} \cdot \sqrt{3x^3}$ for $x \geq 0$.
Combine: $\sqrt{6x \cdot 3x^3} = \sqrt{18x^4}$.

Simplify: $18 = 9 \cdot 2$ and $\sqrt{x^4} = x^2$.

$$3x^2\sqrt{2}$$
:::

:::example Simplify $\dfrac{\sqrt{45x^5}}{\sqrt{5x}}$ for $x > 0$.
Combine: $\sqrt{\frac{45x^5}{5x}} = \sqrt{9x^4}$.

$$\sqrt{9x^4} = 3x^2$$

Dividing first made the root disappear completely. Look for that.
:::

:::example Simplify $\sqrt{8x} + \sqrt{18x}$ for $x \geq 0$.
They look unlike, so simplify each one.

$\sqrt{8x} = \sqrt{4} \cdot \sqrt{2x} = 2\sqrt{2x}$ and $\sqrt{18x} = \sqrt{9} \cdot \sqrt{2x} = 3\sqrt{2x}$.

Now they are like roots: $2\sqrt{2x} + 3\sqrt{2x} = 5\sqrt{2x}$.
:::

:::try Simplify $\sqrt{10x} \cdot \sqrt{5x^3}$ for $x \geq 0$.
answer: $5x^2 \sqrt{2}$
verify: {"kind":"equivalent","expr":"sqrt(10x*5x^3)"}
Combine: $\sqrt{50x^4}$. Then $50 = 25 \cdot 2$ and $\sqrt{x^4} = x^2$: $5x^2\sqrt{2}$.
:::

> **Trap:** $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$, but $\sqrt{9 + 16} = \sqrt{25} = 5$. Roots split over **multiplication**, never over addition. In the same way, $\sqrt{x^2 + 9}$ does **not** simplify to $x + 3$.

## Clearing a root from the denominator
By convention a final answer has no root in the denominator. Removing it is called **rationalizing the denominator**. The trick is to multiply by a form of 1, so the value does not change:

- **One root on the bottom:** multiply top and bottom by that root. Since $\sqrt{b} \cdot \sqrt{b} = b$, the root disappears.
- **A sum or difference with a root**, like $\sqrt{5} + 1$: multiply top and bottom by the same two terms with the middle sign flipped (the **conjugate**). The difference-of-squares pattern $(a + b)(a - b) = a^2 - b^2$ squares the root away.

:::example Rationalize $\dfrac{6}{\sqrt{3}}$.
Multiply by $\frac{\sqrt{3}}{\sqrt{3}}$, which equals 1:

$$\frac{6}{\sqrt{3}} \cdot \frac{\sqrt{3}}{\sqrt{3}} = \frac{6\sqrt{3}}{3}$$

Simplify the numbers: $6 \div 3 = 2$.

$$2\sqrt{3}$$
:::

:::example Rationalize $\dfrac{3}{2\sqrt{6}}$.
Only the root needs clearing, so multiply by $\frac{\sqrt{6}}{\sqrt{6}}$:

$$\frac{3\sqrt{6}}{2 \cdot 6} = \frac{3\sqrt{6}}{12} = \frac{\sqrt{6}}{4}$$
:::

:::example Rationalize $\dfrac{4}{\sqrt{5} + 1}$.
Multiply top and bottom by the conjugate, $\sqrt{5} - 1$.

Bottom: $(\sqrt{5} + 1)(\sqrt{5} - 1) = (\sqrt{5})^2 - 1^2 = 5 - 1 = 4$.

Top: $4(\sqrt{5} - 1)$.

$$\frac{4(\sqrt{5} - 1)}{4} = \sqrt{5} - 1$$
:::

:::try Rationalize $\dfrac{12}{\sqrt{6}}$.
answer: $2\sqrt{6}$
verify: {"kind":"evaluate","expr":"12/sqrt(6)"}
$\frac{12}{\sqrt{6}} \cdot \frac{\sqrt{6}}{\sqrt{6}} = \frac{12\sqrt{6}}{6} = 2\sqrt{6}$.
:::

:::try Rationalize $\dfrac{8}{3 - \sqrt{5}}$.
answer: $6 + 2\sqrt{5}$
verify: {"kind":"evaluate","expr":"8/(3 - sqrt(5))"}
Multiply by the conjugate $3 + \sqrt{5}$. Bottom: $9 - 5 = 4$. Top: $8(3 + \sqrt{5})$. So $\frac{8(3 + \sqrt{5})}{4} = 2(3 + \sqrt{5}) = 6 + 2\sqrt{5}$.
:::

> **Tip:** On a multiple-choice question, an unrationalized answer like $\frac{6}{\sqrt{3}}$ will usually appear among the choices as $2\sqrt{3}$. Rationalize before you compare.

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Multiplying by the fraction exponent | $8^{2/3} = \frac{16}{3}$ | $\left(\sqrt[3]{8}\right)^2 = 4$ |
| Reading a negative exponent as a negative number | $16^{-1/2} = -4$ | $\frac{1}{4}$ |
| Splitting a root over addition | $\sqrt{x^2 + 9} = x + 3$ | does not simplify |
| Losing the leftover variable | $\sqrt{12x^3} = 2x\sqrt{3}$ | $2x\sqrt{3x}$ |
| Adding unlike roots | $\sqrt{2} + \sqrt{3} = \sqrt{5}$ | cannot be combined |
| Rationalizing only the bottom | $\frac{6}{\sqrt{3}} = \frac{6}{3} = 2$ | $\frac{6\sqrt{3}}{3} = 2\sqrt{3}$ |

## Test-level practice
:::try What is the value of $27^{2/3} + 16^{-1/2}$?
- **A.** $5$
- **B.** $\frac{37}{4}$
- **C.** $10$
- **D.** $\frac{73}{8}$
answer: $\frac{37}{4}$
verify: {"kind":"evaluate","expr":"27^(2/3) + 16^(-1/2)"}
$27^{2/3}$: cube root $3$, squared $9$.

$16^{-1/2}$: flip, then square root: $\frac{1}{\sqrt{16}} = \frac{1}{4}$.

$9 + \frac{1}{4} = \frac{36}{4} + \frac{1}{4} = \frac{37}{4}$. **(B)**

If you chose A, you read $16^{-1/2}$ as $-4$. If you chose C, you multiplied: $27 \cdot \frac{2}{3} = 18$ and $16 \cdot \left(-\frac{1}{2}\right) = -8$. If you chose D, you took $16^{-1/2}$ as $\frac{1}{8}$ by halving 16 instead of taking its root.
:::

:::try For $x > 0$, which expression is equivalent to $\dfrac{\sqrt{48x^5}}{\sqrt{3x}}$?
- **A.** $4x^4$
- **B.** $4x^2$
- **C.** $16x^4$
- **D.** $8x^2$
answer: $4x^2$
verify: {"kind":"equivalent","expr":"sqrt(48x^5)/sqrt(3x)"}
Combine under one root: $\sqrt{\frac{48x^5}{3x}} = \sqrt{16x^4}$.

$\sqrt{16} = 4$ and $\sqrt{x^4} = x^2$. Result: $4x^2$. **(B)**

If you chose C, you divided correctly but forgot to take the root. If you chose A, you took the root of 16 but not of $x^4$. If you chose D, you halved 16 instead of taking its square root.
:::

:::try For $x > 0$, which expression is equivalent to $\dfrac{x^{2/3} \cdot x^{1/2}}{x^{1/6}}$?
- **A.** $x$
- **B.** $x^{1/6}$
- **C.** $x^{7}$
- **D.** $x^{4/3}$
answer: $x$
verify: {"kind":"equivalent","expr":"x^(2/3)*x^(1/2)/x^(1/6)"}
Top: add the exponents. $\frac{2}{3} + \frac{1}{2} = \frac{4}{6} + \frac{3}{6} = \frac{7}{6}$.

Divide: subtract. $\frac{7}{6} - \frac{1}{6} = \frac{6}{6} = 1$. So the result is $x^1 = x$. **(A)**

If you chose B, you multiplied the top exponents ($\frac{2}{3} \cdot \frac{1}{2} = \frac{1}{3}$) and then subtracted $\frac{1}{6}$. If you chose C, you divided the exponents: $\frac{7}{6} \div \frac{1}{6} = 7$. If you chose D, you added $\frac{1}{6}$ instead of subtracting it.
:::

:::try Which expression is equivalent to $\dfrac{12}{\sqrt{3}} + \sqrt{27}$?
- **A.** $7\sqrt{3}$
- **B.** $4 + 3\sqrt{3}$
- **C.** $5\sqrt{3}$
- **D.** $15\sqrt{3}$
answer: $7\sqrt{3}$
verify: {"kind":"evaluate","expr":"12/sqrt(3) + sqrt(27)"}
Rationalize: $\frac{12}{\sqrt{3}} \cdot \frac{\sqrt{3}}{\sqrt{3}} = \frac{12\sqrt{3}}{3} = 4\sqrt{3}$.

Simplify: $\sqrt{27} = \sqrt{9 \cdot 3} = 3\sqrt{3}$.

Like roots: $4\sqrt{3} + 3\sqrt{3} = 7\sqrt{3}$. **(A)**

If you chose B, you treated $\frac{12}{\sqrt{3}}$ as $\frac{12}{3} = 4$. If you chose C, you wrote $\frac{12}{\sqrt{3}}$ as $\sqrt{48}$ (correct) but then added under the roots, $\sqrt{48 + 27} = \sqrt{75} = 5\sqrt{3}$. If you chose D, you multiplied by $\sqrt{3}$ instead of dividing: $12\sqrt{3} + 3\sqrt{3}$.
:::

## Key takeaways
- $\sqrt[n]{x}$ asks for $n$ equal factors. Odd roots of negatives exist; even roots of negatives do not.
- $x^{m/n}$: the bottom is the root, the top is the power. Take the root first.
- A negative exponent flips: $16^{-3/4} = \frac{1}{\left(\sqrt[4]{16}\right)^3} = \frac{1}{8}$.
- All exponent rules work with fractions: add, subtract and multiply the fractions.
- Simplify roots by pulling out perfect squares (even exponents halve). Leftovers stay inside.
- Roots multiply and divide under one sign, but only like roots add.
- Clear a root from the bottom by multiplying by $\frac{\sqrt{b}}{\sqrt{b}}$, or by the conjugate for a two-term bottom.
