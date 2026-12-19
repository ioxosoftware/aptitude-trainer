---
id: arithmetic-4
title: Exponents, square roots, and mental math
unit: arithmetic
order: 4
minutes: 24
practice: arithmetic
---
Powers and roots appear in almost every algebra topic on the test, and quick mental multiplication saves seconds on every question. This lesson covers the number facts worth knowing cold.

## Exponents and perfect squares
An **exponent** says how many times to multiply a number (the **base**) by itself. In $2^5$, the base is 2 and the exponent is 5:

$$2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$$

A number to the power 2 is **squared**, and to the power 3 is **cubed**. Note that $2^5$ is not $2 \times 5$.

A **perfect square** is a whole number times itself. Learn these up to $15^2$. They come up constantly in square roots, factoring, and quadratics.

| $n$ | $n^2$ | $n$ | $n^2$ | $n$ | $n^2$ |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 6 | 36 | 11 | 121 |
| 2 | 4 | 7 | 49 | 12 | 144 |
| 3 | 9 | 8 | 64 | 13 | 169 |
| 4 | 16 | 9 | 81 | 14 | 196 |
| 5 | 25 | 10 | 100 | 15 | 225 |

Useful cubes: $2^3 = 8$, $3^3 = 27$, $4^3 = 64$, $5^3 = 125$. Useful powers of 2: $2^4 = 16$, $2^5 = 32$, $2^6 = 64$.

:::example $3^4 - 4^3$
Write each power out if you don't know it by heart.

$3^4 = 3 \times 3 \times 3 \times 3 = 9 \times 9 = 81$.

$4^3 = 4 \times 4 \times 4 = 16 \times 4 = 64$.

$81 - 64 = 17$. Notice that $3^4$ and $4^3$ are different: swapping the base and the exponent changes the value. Likewise $2^5 = 32$ but $5^2 = 25$.
:::

Two facts help you spot (or rule out) perfect squares fast:

- A perfect square can only end in 0, 1, 4, 5, 6, or 9. A number ending in 2, 3, 7, or 8 is **never** a perfect square, so 1,227 can't be one.
- To square a number ending in 5, multiply the tens part by the next whole number up and write 25 after it. $35^2$: $3 \times 4 = 12$, so $1{,}225$. This works because $(10n + 5)^2 = 100n(n + 1) + 25$.

To raise a **fraction** to a power, raise the top and the bottom separately:

$$\left(\frac{2}{5}\right)^3 = \frac{2^3}{5^3} = \frac{8}{125}$$

:::try $2^5 - 3^3$
answer: $5$
verify: {"kind":"evaluate","expr":"2^5 - 3^3"}
$2^5 = 32$ and $3^3 = 27$. $32 - 27 = 5$.
:::

:::try $45^2$
answer: $2025$
verify: {"kind":"evaluate","expr":"45^2"}
Tens part 4, times the next number up, 5: $4 \times 5 = 20$. Write 25 after it: $2{,}025$. Check: $45^2 = 40^2 + 2(40)(5) + 5^2 = 1600 + 400 + 25 = 2025$.
:::

## Square roots
The **square root** of a number asks: what number times itself gives this? $\sqrt{49} = 7$ because $7 \times 7 = 49$. The $\sqrt{\ }$ symbol always means the root that is not negative: $\sqrt{49} = 7$, never $-7$, even though $(-7)^2 = 49$ too.

:::example $\sqrt{169} - \sqrt{64}$
$\sqrt{169} = 13$ and $\sqrt{64} = 8$ (from the table of squares).

$13 - 8 = 5$.
:::

**Roots of decimals:** think of the decimal as a fraction. $0.64 = \frac{64}{100}$, so $\sqrt{0.64} = \frac{8}{10} = 0.8$. A quick check: $0.8 \times 0.8 = 0.64$.

:::try $\sqrt{0.25} + \sqrt{0.09}$
answer: $0.8$
verify: {"kind":"evaluate","expr":"sqrt(0.25) + sqrt(0.09)"}
$\sqrt{0.25} = 0.5$ and $\sqrt{0.09} = 0.3$. $0.5 + 0.3 = 0.8$.
:::

> **Trap:** $\sqrt{9 + 16}$ is not $3 + 4$. Add first (the root is a grouping symbol): $\sqrt{25} = 5$.

> **Trap:** $\sqrt{0.9}$ is not $0.3$. Only $0.09$ has root $0.3$, because $0.3 \times 0.3 = 0.09$.

**Roots of fractions:** take the root of the top and of the bottom. $\sqrt{\frac{9}{16}} = \frac{3}{4}$, because $\frac{3}{4} \times \frac{3}{4} = \frac{9}{16}$.

**Estimating a root that isn't whole:** find the two perfect squares on either side. The root lies between their roots, closer to the nearer one.

:::example Between which two whole numbers is $\sqrt{90}$? About how big is it?
The perfect squares around 90 are $81 = 9^2$ and $100 = 10^2$.

So $\sqrt{90}$ is between 9 and 10. 90 is 9 above 81 and 10 below 100, almost halfway, so $\sqrt{90}$ is about $9.5$ (the true value is $9.49$).

Use this to throw out choices: if a question's answer is $\sqrt{90}$ and a choice says 45 or 30, it is far too big.
:::

:::try $\sqrt{\frac{25}{36}} + \sqrt{\frac{1}{4}}$
answer: $\frac{4}{3}$
verify: {"kind":"evaluate","expr":"sqrt(25/36) + sqrt(1/4)"}
$\sqrt{\frac{25}{36}} = \frac{5}{6}$ and $\sqrt{\frac{1}{4}} = \frac{1}{2} = \frac{3}{6}$. Sum: $\frac{8}{6} = \frac{4}{3}$.
:::

## Simplifying square roots
When a number is not a perfect square, you can still pull out any perfect square factor. This works because roots split over multiplication: $\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$.

Steps:
1. Find the **largest** perfect square that divides the number (try 4, 9, 16, 25, 36, 49...).
2. Split the root into that square times what's left.
3. Take the root of the square.

:::example Simplify $\sqrt{48}$
The largest perfect square factor of 48 is 16, because $48 = 16 \times 3$.

$$\sqrt{48} = \sqrt{16} \times \sqrt{3} = 4\sqrt{3}$$
:::

If you pick a perfect square that is not the largest, you are not wrong, just not finished. Keep going until no perfect square is left inside.

:::example Simplify $\sqrt{72}$
Suppose you spot $4$ first: $72 = 4 \times 18$, so $\sqrt{72} = 2\sqrt{18}$.

But 18 still has a perfect square factor: $18 = 9 \times 2$, so $\sqrt{18} = 3\sqrt{2}$.

$$\sqrt{72} = 2 \times 3\sqrt{2} = 6\sqrt{2}$$

Using the largest square, 36, gets there in one step: $\sqrt{36} \times \sqrt{2} = 6\sqrt{2}$.
:::

Roots with the same number inside can be added like like terms: $4\sqrt{3} + 3\sqrt{3} = 7\sqrt{3}$, just as $4x + 3x = 7x$.

:::example $\sqrt{48} + \sqrt{27}$
$\sqrt{48} = 4\sqrt{3}$ (from above). $\sqrt{27} = \sqrt{9} \times \sqrt{3} = 3\sqrt{3}$.

$$4\sqrt{3} + 3\sqrt{3} = 7\sqrt{3}$$
:::

:::try $\sqrt{50} + \sqrt{8}$
answer: $7\sqrt{2}$
verify: {"kind":"evaluate","expr":"sqrt(50) + sqrt(8)"}
$\sqrt{50} = \sqrt{25} \times \sqrt{2} = 5\sqrt{2}$. $\sqrt{8} = \sqrt{4} \times \sqrt{2} = 2\sqrt{2}$. Together: $7\sqrt{2}$.
:::

> **Trap:** $\sqrt{9} + \sqrt{16}$ is $7$, but $\sqrt{25}$ is $5$. You cannot add numbers inside different roots. You can multiply them, though: $\sqrt{3} \times \sqrt{12} = \sqrt{36} = 6$.

## Scientific notation basics
**Scientific notation** writes very large or very small numbers as a number from 1 up to (but not including) 10, times a power of 10:

- $3{,}000 = 3 \times 10^3$ (move the point 3 places).
- $450{,}000 = 4.5 \times 10^5$.
- $0.02 = 2 \times 10^{-2}$. A **negative** exponent means a small number: $10^{-2} = \frac{1}{100}$.

To **multiply or divide**, handle the front numbers and the powers of 10 separately. When multiplying powers of 10, add the exponents. When dividing, subtract them (the exponents lesson explains why).

:::example $\dfrac{8 \times 10^6}{2 \times 10^{-3}}$
Front numbers: $8 \div 2 = 4$.

Powers of 10: subtract the exponents, $6 - (-3) = 9$, giving $10^9$.

Answer: $4 \times 10^9$.
:::

:::try $(5 \times 10^3)(4 \times 10^2)$
answer: $2 \times 10^{6}$
verify: {"kind":"evaluate","expr":"(5*10^3)*(4*10^2)"}
$5 \times 4 = 20$ and $10^3 \times 10^2 = 10^5$, so $20 \times 10^5$. But 20 is not between 1 and 10: $20 = 2 \times 10^1$, so the answer is $2 \times 10^6$.
:::

Sometimes the front number comes out **less than 1**. Then move the point right and make the exponent smaller by the same amount.

:::example $\dfrac{2 \times 10^{3}}{8 \times 10^{5}}$
Front numbers: $2 \div 8 = 0.25$.

Powers of 10: $3 - 5 = -2$, giving $10^{-2}$.

So far: $0.25 \times 10^{-2}$. But $0.25$ is less than 1. Moving the point one place right ($0.25 \to 2.5$) multiplies by 10, so the exponent must go **down** by 1 to balance it: $10^{-2} \to 10^{-3}$.

Answer: $2.5 \times 10^{-3}$, which is $0.0025$.
:::

> **Tip:** Front number bigger than 10: exponent goes up. Front number less than 1: exponent goes down. The value must not change.

## Mental math tricks
No calculator means you multiply by hand. These shortcuts turn long multiplication into easy steps.

- **Break one number apart:** $24 \times 15 = 24 \times 10 + 24 \times 5 = 240 + 120 = 360$.
- **Times 5:** times 10, then halve. $68 \times 5 = 680 \div 2 = 340$.
- **Times 25:** times 100, then divide by 4. $36 \times 25 = 3600 \div 4 = 900$.
- **Double and halve:** halve one number, double the other. $16 \times 35 = 8 \times 70 = 560$.
- **Near a round number:** $99 \times 7 = 100 \times 7 - 7 = 693$.
- **Around a middle number:** $19 \times 21 = 20^2 - 1^2 = 399$. This works whenever the two numbers are equally far from a round middle (you'll see why in the polynomials unit).

:::example $48 \times 25$
Times 25 is times 100, then divide by 4.

$48 \times 100 = 4800$.

$4800 \div 4 = 1200$.
:::

:::try $29 \times 31$
answer: $899$
verify: {"kind":"evaluate","expr":"29*31"}
Both are 1 away from 30. $30^2 - 1^2 = 900 - 1 = 899$.
:::

:::try $18 \times 45$
answer: $810$
verify: {"kind":"evaluate","expr":"18*45"}
Double and halve: $9 \times 90 = 810$. Or break apart: $18 \times 45 = 18 \times 40 + 18 \times 5 = 720 + 90 = 810$.
:::

> **Tip:** Check the last digit. $29 \times 31$ must end in 9, because $9 \times 1 = 9$. That alone often rules out two choices.

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Multiplying base by exponent | $2^5 = 10$ | $2 \times 2 \times 2 \times 2 \times 2 = 32$ |
| Taking roots of a sum term by term | $\sqrt{9 + 16} = 3 + 4 = 7$ | $\sqrt{25} = 5$ |
| Stopping too early | $\sqrt{72} = 2\sqrt{18}$ | $6\sqrt{2}$ |
| Misplacing the point in a decimal root | $\sqrt{0.04} = 0.02$ | $0.2$, because $0.2 \times 0.2 = 0.04$ |
| Fixing the front number the wrong way | $0.25 \times 10^{-2} = 2.5 \times 10^{-1}$ | $2.5 \times 10^{-3}$ |

## Test-level practice
:::try $\sqrt{98} - \sqrt{32} + \sqrt{18} = $
- **A.** $2\sqrt{21}$
- **B.** $6\sqrt{2}$
- **C.** $14\sqrt{2}$
- **D.** $8\sqrt{2}$
answer: $6\sqrt{2}$
verify: {"kind":"evaluate","expr":"sqrt(98) - sqrt(32) + sqrt(18)"}
Simplify each root: $\sqrt{98} = \sqrt{49}\sqrt{2} = 7\sqrt{2}$, $\sqrt{32} = \sqrt{16}\sqrt{2} = 4\sqrt{2}$, $\sqrt{18} = \sqrt{9}\sqrt{2} = 3\sqrt{2}$.

Combine: $7 - 4 + 3 = 6$, so $6\sqrt{2}$. **(B)**

(A) combines the numbers under one root: $\sqrt{98 - 32 + 18} = \sqrt{84} = 2\sqrt{21}$. (C) adds all three. (D) swaps the signs: $7 + 4 - 3 = 8$. Each sign belongs to the root right after it.
:::

:::try $\dfrac{(3 \times 10^{-4})(4 \times 10^{7})}{6 \times 10^{2}} = $
- **A.** $2 \times 10^{1}$
- **B.** $2 \times 10^{-1}$
- **C.** $2 \times 10^{5}$
- **D.** $2 \times 10^{-30}$
answer: $2 \times 10^{1}$
verify: {"kind":"evaluate","expr":"(3*10^(-4))*(4*10^7)/(6*10^2)"}
Front numbers: $3 \times 4 = 12$, then $12 \div 6 = 2$.

Powers of 10: $-4 + 7 = 3$, then $3 - 2 = 1$.

Answer: $2 \times 10^{1}$, which is $20$. **(A)**

(C) adds the bottom exponent instead of subtracting it ($3 + 2 = 5$). (B) subtracts the wrong way round, bottom minus top ($2 - 3 = -1$). (D) multiplies the exponents $-4$ and $7$ instead of adding them ($-28$, then $-28 - 2$).
:::

:::try $\left(\frac{2}{3}\right)^3 \div \frac{4}{9} = $
- **A.** $\frac{32}{243}$
- **B.** $\frac{2}{3}$
- **C.** $\frac{3}{2}$
- **D.** $6$
answer: $\frac{2}{3}$
verify: {"kind":"evaluate","expr":"(2/3)^3/(4/9)"}
Cube top and bottom: $\left(\frac{2}{3}\right)^3 = \frac{8}{27}$.

Divide: $\frac{8}{27} \times \frac{9}{4}$. Cancel 8 with 4 (to 2 and 1) and 9 with 27 (to 1 and 3): $\frac{2}{3}$. **(B)**

(A) multiplies instead of dividing. (C) flips the wrong fraction. (D) cubes only the top: $\frac{8}{3} \times \frac{9}{4} = 6$. The power applies to the top **and** the bottom.
:::

:::try $35 \times 48 - 35 \times 28 = $
- **A.** $980$
- **B.** $700$
- **C.** $1{,}680$
- **D.** $7{,}000$
answer: $700$
verify: {"kind":"evaluate","expr":"35*48 - 35*28"}
Don't multiply both. Both products share 35, so pull it out: $35 \times (48 - 28) = 35 \times 20 = 700$. **(B)**

(C) is only the first product, $35 \times 48$. (D) has the right digits but a slipped zero; a size check ($35 \times 20$ is well under $1{,}000$) rules it out. (A) is only the second product, $35 \times 28$.
:::

## Key takeaways
- Know the perfect squares to $15^2 = 225$ and the small cubes.
- $\sqrt{\ }$ means the positive root. Add inside the root before taking it.
- Simplify roots by pulling out the largest perfect square: $\sqrt{48} = 4\sqrt{3}$.
- Scientific notation: handle front numbers and powers of 10 separately, then make sure the front number is between 1 and 10.
- Break numbers apart, double and halve, and use round numbers to multiply in your head.
