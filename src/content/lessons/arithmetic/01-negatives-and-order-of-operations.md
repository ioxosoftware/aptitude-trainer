---
id: arithmetic-1
title: Negative numbers and order of operations
unit: arithmetic
order: 1
minutes: 12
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

## Key takeaways
- Subtracting a negative means adding: $a - (-b) = a + b$.
- Multiplying or dividing: an even number of negatives gives a positive, an odd number gives a negative.
- Order: grouping, exponents, then multiply/divide left to right, then add/subtract left to right.
- $(-3)^2 = 9$ but $-3^2 = -9$.
