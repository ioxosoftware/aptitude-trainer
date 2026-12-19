---
id: arithmetic-1
title: Negative numbers and order of operations
unit: arithmetic
order: 1
minutes: 21
practice: arithmetic
---
Sign mistakes and doing steps in the wrong order cause more wrong answers on this test than hard math does. This lesson gets both under control.

## Adding and subtracting negatives
Picture a **number line**: zero in the middle, positive numbers to the right, negative numbers to the left. Adding a positive number moves you right. Adding a negative number moves you left.

- **Same signs:** add the sizes and keep the sign. $-4 + (-6) = -10$.
- **Different signs:** subtract the smaller size from the larger, and keep the sign of the larger. $-9 + 5 = -4$, because $9 - 5 = 4$ and the $9$ was negative.

**Subtracting a negative is the same as adding a positive.** Taking away a debt leaves you better off. So $7 - (-3) = 7 + 3 = 10$.

> **Tip:** Two minus signs touching, like $- (-$, turn into one plus sign.

:::example $-9 + 14 - (-4)$
Change the double minus to a plus:

$$-9 + 14 + 4$$

Work left to right. $-9 + 14 = 5$ (different signs: $14 - 9 = 5$, and $14$ is the larger, positive one).

Then $5 + 4 = 9$.
:::

When you **subtract a bigger number from a smaller one**, or subtract from a negative, rewrite each subtraction as adding the opposite. Then the sign rules above do the rest.

:::example $-5 - 8 + (-2) - (-11)$
Rewrite every subtraction as adding the opposite:

$$-5 + (-8) + (-2) + 11$$

The three negatives have the same sign, so add their sizes: $5 + 8 + 2 = 15$, giving $-15$.

Then $-15 + 11$: different signs, $15 - 11 = 4$, and the larger size ($15$) was negative.

Answer: $-4$.
:::

:::try $-8 + 3 - (-6)$
answer: $1$
verify: {"kind":"evaluate","expr":"-8 + 3 - (-6)"}
$-8 + 3 = -5$. Then $-5 - (-6) = -5 + 6 = 1$.
:::

## Multiplying and dividing negatives
For multiplying and dividing, the rule is about pairs of signs:

| Signs | Result | Example |
| --- | --- | --- |
| positive and positive | positive | $3 \times 4 = 12$ |
| negative and negative | positive | $(-3)(-4) = 12$ |
| positive and negative | negative | $3 \times (-4) = -12$ |
| negative divided by negative | positive | $(-12) \div (-3) = 4$ |
| negative divided by positive | negative | $(-12) \div 3 = -4$ |

With a long string of factors, just **count the negative signs**. An even count gives a positive answer, an odd count gives a negative answer. Then multiply the sizes as usual.

:::example $(-5)(-2)(-3)$
Count the negatives: three. Three is odd, so the answer is negative.

Multiply the sizes: $5 \times 2 \times 3 = 30$.

Answer: $-30$.
:::

:::try $(-6)(-5) \div (-3)$
answer: $-10$
verify: {"kind":"evaluate","expr":"(-6)*(-5)/(-3)"}
Three negatives, so the answer is negative. Sizes: $6 \times 5 = 30$, then $30 \div 3 = 10$. Answer $-10$.
:::

A fraction bar is a division, so the same counting rule works for a fraction with negatives on the top and bottom: count **all** the negative signs, top and bottom together.

:::example $\dfrac{(-18)(4)}{(-3)(-8)}$
Count the negatives: $-18$ on top, $-3$ and $-8$ on the bottom. Three in all, which is odd, so the answer is negative.

Sizes: top $18 \times 4 = 72$, bottom $3 \times 8 = 24$.

$72 \div 24 = 3$, so the answer is $-3$.
:::

A negative fraction can show its sign in any one of three places, and they all mean the same number:

$$-\frac{3}{4} = \frac{-3}{4} = \frac{3}{-4}$$

A negative on the top **and** the bottom cancels out: $\frac{-3}{-4} = \frac{3}{4}$. Answer choices are usually written with the sign out in front, so move it there.

:::try $\dfrac{(-6)(-10)}{-4} \div (-5)$
answer: $3$
verify: {"kind":"evaluate","expr":"((-6)*(-10)/(-4))/(-5)"}
Four negatives (even), so the answer is positive. Sizes: $6 \times 10 = 60$, $60 \div 4 = 15$, $15 \div 5 = 3$. Answer $3$.
:::

## Order of operations
When an expression has several operations, everyone has to agree which to do first, or the same problem would have different answers. The agreed order is:

1. **Grouping:** parentheses ( ), brackets [ ], and anything above or below a fraction bar or under a square root.
2. **Exponents** (powers like $4^2$) and roots.
3. **Multiplication and division**, together, from **left to right**.
4. **Addition and subtraction**, together, from **left to right**.

Some people remember this as PEMDAS. The trap is that the letters suggest multiplication always comes before division. It does not. They share one step, and you go left to right.

:::example $24 \div 4 \times 3 - 3^2 \div 9$
No parentheses. Exponents first: $3^2 = 9$.

$$24 \div 4 \times 3 - 9 \div 9$$

Multiply and divide, left to right: $24 \div 4 = 6$, then $6 \times 3 = 18$. Also $9 \div 9 = 1$.

$$18 - 1$$

Answer: $17$.
:::

> **Trap:** $24 \div 4 \times 3$ is $18$, not $2$. Doing the multiplication first ($24 \div 12$) is the classic wrong choice.

:::try $20 - 12 \div 4 \times 2$
answer: $14$
verify: {"kind":"evaluate","expr":"20 - 12 / 4 * 2"}
Division and multiplication first, left to right: $12 \div 4 = 3$, then $3 \times 2 = 6$. Then $20 - 6 = 14$.
:::

With groups inside groups, work from the **innermost** one outward.

:::try $3 + 2[10 - (4 - 7)]$
answer: $29$
verify: {"kind":"evaluate","expr":"3 + 2*(10 - (4 - 7))"}
Innermost first: $4 - 7 = -3$. Then $10 - (-3) = 13$. Then $2 \times 13 = 26$, and $3 + 26 = 29$.
:::

## Exponents and negative signs
An exponent applies only to what is **directly** in front of it.

- $(-3)^2$ means $(-3)(-3) = 9$. The parentheses put the negative sign inside.
- $-3^2$ means "the negative of $3^2$", which is $-9$. The exponent only touches the $3$.

A negative number to an **even** power is positive: $(-2)^4 = 16$. To an **odd** power it stays negative: $(-2)^3 = -8$.

:::example $-2^2 + 3(-2)^3 \div 4$
Exponents first: $-2^2 = -4$ and $(-2)^3 = -8$.

$$-4 + 3(-8) \div 4$$

Multiply and divide left to right: $3(-8) = -24$, then $-24 \div 4 = -6$.

$$-4 + (-6) = -10$$
:::

:::try $-2^2 + (-3)^2$
answer: $5$
verify: {"kind":"evaluate","expr":"-(2^2) + (-3)^2"}
$-2^2 = -4$ (the exponent touches only the $2$). $(-3)^2 = 9$. So $-4 + 9 = 5$.
:::

> **Tip:** When you see $-x^2$ style expressions, say it out loud as "negative of ... squared". It stops you from squaring the minus sign.

The same rule matters when you **substitute** a negative number for a letter, which happens on almost every algebra question. Always put the substituted number in parentheses. Then the exponent applies to the whole negative number, and any minus sign in front of the letter stays outside.

:::example If $x = -3$, find the value of $-x^2 + 2x$.
Substitute with parentheses:

$$-(-3)^2 + 2(-3)$$

Exponent first: $(-3)^2 = 9$, so $-(-3)^2 = -9$. The minus sign in front was outside the square.

Multiply: $2(-3) = -6$.

$$-9 + (-6) = -15$$

If you treated $-x^2$ as $(-x)^2 = 9$, you would get $9 - 6 = 3$, a typical wrong choice.
:::

:::try If $x = -2$, find the value of $x^3 - x^2$.
answer: $-12$
verify: {"kind":"evaluate","expr":"(-2)^3 - (-2)^2"}
Substitute with parentheses: $(-2)^3 - (-2)^2 = -8 - 4 = -12$. Note $(-2)^2 = 4$, and the minus sign in front of $x^2$ then makes it $-4$.
:::

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Adding sizes when subtracting from a negative, then dropping the sign | $-5 - 8 = 3$ or $-3$ | $-5 - 8 = -5 + (-8) = -13$ |
| Miscounting negative factors | $(-2)(-3)(-1) = 6$ | three negatives, odd: $-6$ |
| Multiplying before dividing | $12 \div 2 \times 3 = 12 \div 6 = 2$ | left to right: $6 \times 3 = 18$ |
| Doing addition before subtraction | $10 - 4 + 2 = 10 - 6 = 4$ | left to right: $6 + 2 = 8$ |
| Squaring the minus sign | $-4^2 = 16$ | $-4^2 = -(4^2) = -16$ |

> **Tip:** Most of these come from doing two steps in your head at once. On the test, write one step per line.

## Test-level practice
These are written like real test questions. The wrong choices are the answers you get from the common mistakes, so a careless step will always find a match.

:::try $\dfrac{(-2)^3 - 4^2}{-3^2 + 3} = $
- **A.** $4$
- **B.** $-2$
- **C.** $\frac{4}{3}$
- **D.** $-4$
answer: $4$
verify: {"kind":"evaluate","expr":"((-2)^3 - 4^2)/(-(3^2) + 3)"}
Top: $(-2)^3 = -8$, so $-8 - 16 = -24$.

Bottom: $-3^2 = -9$ (the exponent touches only the 3), so $-9 + 3 = -6$.

$\frac{-24}{-6} = 4$, positive because both are negative. **(A)**

If you chose (B), you squared the minus sign: $(-3)^2 + 3 = 12$, and $-24 \div 12 = -2$. If you chose (C), you took $(-2)^3$ as $+8$. If you chose (D), you lost a sign in the final division.
:::

:::try $36 \div 3 \times 2 - (5 - 9)^2 \div 8 = $
- **A.** $4$
- **B.** $22$
- **C.** $26$
- **D.** $20$
answer: $22$
verify: {"kind":"evaluate","expr":"36/3*2 - (5-9)^2/8"}
Parentheses: $5 - 9 = -4$. Exponent: $(-4)^2 = 16$.

Multiply and divide left to right: $36 \div 3 = 12$, $12 \times 2 = 24$, and $16 \div 8 = 2$.

$24 - 2 = 22$. **(B)**

(A) comes from doing $3 \times 2$ first ($36 \div 6 = 6$, then $6 - 2$). (C) comes from treating $(-4)^2$ as $-16$.
:::

:::try $-3^2 - 2(-3)^2 + (-1)^5 \cdot 6 = $
- **A.** $-15$
- **B.** $-21$
- **C.** $-33$
- **D.** $3$
answer: $-33$
verify: {"kind":"evaluate","expr":"-(3^2) - 2*(-3)^2 + (-1)^5*6"}
Exponents: $-3^2 = -9$, $(-3)^2 = 9$, and $(-1)^5 = -1$ (odd power).

$$-9 - 2(9) + (-1)(6) = -9 - 18 - 6 = -33$$

**(C)**. (A) comes from reading $-3^2$ as $+9$. (B) comes from taking $(-1)^5$ as $+1$.
:::

:::try $5 - 2[3 - 4(1 - 3)] = $
- **A.** $33$
- **B.** $15$
- **C.** $-17$
- **D.** $27$
answer: $-17$
verify: {"kind":"evaluate","expr":"5 - 2*(3 - 4*(1 - 3))"}
Innermost first: $1 - 3 = -2$.

Then $4(-2) = -8$, and $3 - (-8) = 11$.

Then $2 \times 11 = 22$, and $5 - 22 = -17$. **(C)**

(A) comes from doing $5 - 2 = 3$ first and then $3 \times 11$. (B) comes from $3 - 8 = -5$ (forgetting that subtracting $-8$ means adding), giving $5 - 2(-5) = 15$.
:::

## Key takeaways
- Subtracting a negative means adding: $a - (-b) = a + b$.
- Multiplying or dividing: an even number of negatives gives a positive, an odd number gives a negative.
- Order: grouping, exponents, then multiply/divide left to right, then add/subtract left to right.
- $(-3)^2 = 9$ but $-3^2 = -9$.
