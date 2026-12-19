---
id: expressions-1
title: Variables, terms, and evaluating
unit: expressions
order: 1
minutes: 20
practice: expressions
---
Algebra is arithmetic with some numbers replaced by letters. This lesson sets up the vocabulary used in the rest of the course and shows you how to plug numbers into an expression without sign mistakes.

## The vocabulary of algebra
A **variable** is a letter that stands for a number, like $x$ or $a$. An **expression** is a combination of numbers, variables, and operations, like $4x^2 - 7x + 5$. It has no equals sign. An **equation** sets two expressions equal, like $2x + 1 = 9$.

The parts of $4x^2 - 7x + 5$:

| Word | Meaning | In $4x^2 - 7x + 5$ |
| --- | --- | --- |
| term | a piece separated by $+$ or $-$ signs | $4x^2$, $-7x$, and $5$ |
| coefficient | the number multiplying a variable | $4$ and $-7$ |
| constant | a term with no variable | $5$ |

A term's sign belongs to it: the middle term is $-7x$, not $7x$. Signs **inside** parentheses do not split terms: $3(x + 2) - 5$ has two terms, $3(x + 2)$ and $-5$.

**Hidden multiplication:** a number next to a letter, or next to parentheses, means multiply. $3x$ means $3 \times x$, $ab$ means $a \times b$, and $2(x + 1)$ means $2 \times (x + 1)$. A variable on its own, like $x$, has a coefficient of 1.

**Translating words:** "5 more than $n$" is $n + 5$. "5 less than $n$" is $n - 5$ (order matters). "Twice $n$" is $2n$. "The product of $a$ and $b$" is $ab$.

| Words | Operation | Example |
| --- | --- | --- |
| sum, more than, increased by | $+$ | "$n$ increased by 4" is $n + 4$ |
| difference, less than, decreased by | $-$ | "6 less than $n$" is $n - 6$ |
| product, times, twice, of | $\times$ | "twice the sum of $n$ and 1" is $2(n + 1)$ |
| quotient, divided by, ratio of | $\div$ | "the quotient of $n$ and 4" is $\frac{n}{4}$ |

When the words say "the sum" or "the difference" and then do something to it, the sum or difference needs **parentheses**: "twice the sum of $n$ and 1" doubles the whole sum.

:::example Translate "the quotient of a number $n$ and 4, increased by 9", then list the terms and the constant.
"The quotient of $n$ and 4" is $\frac{n}{4}$. "Increased by 9" adds 9.

$$\frac{n}{4} + 9$$

Two terms: $\frac{n}{4}$ (its coefficient is $\frac{1}{4}$, since $\frac{n}{4} = \frac{1}{4}n$) and the constant $9$.
:::

:::try Write "three times a number $n$, decreased by 8" as an expression.
answer: $3n - 8$
verify: {"kind":"equivalent","expr":"3n - 8"}
"Three times a number" is $3n$. "Decreased by 8" subtracts 8 from it: $3n - 8$.
:::

> **Trap:** "8 less than $3n$" is $3n - 8$, not $8 - 3n$. "Less than" flips the order of the words.

## Evaluating: substitute with parentheses
To **evaluate** an expression means to find its value for given numbers. Replace each variable with its number, then use the order of operations.

The one habit that prevents most mistakes: **put every substituted number in parentheses**, especially negative numbers.

:::example Evaluate $3a + 2b$ when $a = 5$ and $b = -4$.
Substitute with parentheses:

$$3(5) + 2(-4)$$

Multiply: $15 + (-8)$.

Add: $15 - 8 = 7$.
:::

:::try Evaluate $5x - 2y$ when $x = -3$ and $y = 4$.
answer: $-23$
verify: {"kind":"evaluate","expr":"5x - 2y","vars":{"x":-3,"y":4}}
$5(-3) - 2(4) = -15 - 8 = -23$.
:::

With several variables and powers, the parentheses habit matters even more. Write the substituted line in full before you calculate anything.

:::example Evaluate $a^2 - 2ab - b^3$ when $a = -2$ and $b = -3$.
Substitute with parentheses:

$$(-2)^2 - 2(-2)(-3) - (-3)^3$$

Exponents: $(-2)^2 = 4$ and $(-3)^3 = -27$ (odd power stays negative).

Multiply: $2(-2)(-3) = 12$ (two negatives make a positive).

$$4 - 12 - (-27) = 4 - 12 + 27 = 19$$
:::

## Squares of negative numbers
Parentheses matter most when a negative number gets an exponent. With $x = -3$:

- $x^2$ becomes $(-3)^2 = 9$. The whole number, sign included, is squared.
- $-x^2$ becomes $-(-3)^2 = -9$. Square first, then apply the negative sign in front.

:::example Evaluate $x^2 - 3x$ when $x = -4$.
Substitute with parentheses:

$$(-4)^2 - 3(-4)$$

Exponent first: $(-4)^2 = 16$. Then multiply: $-3(-4) = +12$.

$$16 + 12 = 28$$
:::

:::example Evaluate $-x^2 + 5x$ when $x = -3$.
Substitute:

$$-(-3)^2 + 5(-3)$$

$(-3)^2 = 9$, so $-(-3)^2 = -9$. And $5(-3) = -15$.

$$-9 + (-15) = -24$$
:::

> **Trap:** In $-x^2$ with $x = -2$, the answer is $-4$, not $4$. The minus sign in front is not squared.

:::try Evaluate $x^2 - 5x + 2$ when $x = -2$.
answer: $16$
verify: {"kind":"evaluate","expr":"x^2 - 5x + 2","vars":{"x":-2}}
$(-2)^2 - 5(-2) + 2 = 4 + 10 + 2 = 16$.
:::

:::try Evaluate $(a - b)^2$ when $a = -1$ and $b = 3$.
answer: $16$
verify: {"kind":"evaluate","expr":"(a - b)^2","vars":{"a":-1,"b":3}}
Inside the parentheses first: $(-1) - 3 = -4$. Then square: $(-4)^2 = 16$.
:::

## Fractions with variables
A fraction bar groups everything above it and everything below it. Work out the top and the bottom **separately**, then divide.

:::example Evaluate $\frac{a + b}{a - b}$ when $a = 2$ and $b = -6$.
Top: $2 + (-6) = -4$.

Bottom: $2 - (-6) = 2 + 6 = 8$.

$$\frac{-4}{8} = -\frac{1}{2}$$
:::

:::try Evaluate $\frac{2a - b}{a + b}$ when $a = 1$ and $b = -3$.
answer: $-\frac{5}{2}$
verify: {"kind":"evaluate","expr":"(2a - b)/(a + b)","vars":{"a":1,"b":-3}}
Top: $2(1) - (-3) = 2 + 3 = 5$. Bottom: $1 + (-3) = -2$. So $\frac{5}{-2} = -\frac{5}{2}$.
:::

> **Tip:** A negative divided by a positive (or the other way round) is negative. Put the minus sign in front of the whole fraction: $\frac{5}{-2} = -\frac{5}{2}$.

Powers inside a fraction follow the same habit: substitute in parentheses, finish the top, finish the bottom, then divide. Simplify the final fraction if you can.

:::example Evaluate $\dfrac{x^2 - 2y}{3x + y}$ when $x = -2$ and $y = 3$.
Top: $(-2)^2 - 2(3) = 4 - 6 = -2$.

Bottom: $3(-2) + 3 = -6 + 3 = -3$.

$$\frac{-2}{-3} = \frac{2}{3}$$

Two negatives divide to a positive.
:::

:::try Evaluate $\dfrac{a^2 + b^2}{a - b}$ when $a = -1$ and $b = 3$.
answer: $-\frac{5}{2}$
verify: {"kind":"evaluate","expr":"(a^2 + b^2)/(a - b)","vars":{"a":-1,"b":3}}
Top: $(-1)^2 + 3^2 = 1 + 9 = 10$. Bottom: $-1 - 3 = -4$. So $\frac{10}{-4} = -\frac{5}{2}$.
:::

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Substituting without parentheses | $2x^2$ at $x = -3$: $2 \cdot -3^2 = -18$ | $2(-3)^2 = 2 \cdot 9 = 18$ |
| Squaring the coefficient too | $2x^2$ at $x = 3$: $(2 \cdot 3)^2 = 36$ | only $x$ is squared: $2 \cdot 9 = 18$ |
| Losing a double negative | $-x$ at $x = -5$ is $-5$ | $-(-5) = 5$ |
| Reversing "less than" | "4 less than $y$" is $4 - y$ | $y - 4$ |
| Dividing only part of the top | $\frac{6 + 4}{2} = 3 + 4 = 7$ | $\frac{10}{2} = 5$ |

## Test-level practice
:::try If $x = -2$ and $y = 3$, what is the value of $\dfrac{x^3 - y^2}{xy + 1}$?
- **A.** $\frac{17}{5}$
- **B.** $-\frac{17}{5}$
- **C.** $\frac{1}{5}$
- **D.** $-\frac{17}{7}$
answer: $\frac{17}{5}$
verify: {"kind":"evaluate","expr":"(x^3 - y^2)/(x*y + 1)","vars":{"x":-2,"y":3}}
Top: $(-2)^3 - (3)^2 = -8 - 9 = -17$.

Bottom: $(-2)(3) + 1 = -6 + 1 = -5$.

$\frac{-17}{-5} = \frac{17}{5}$, positive because both are negative. **(A)**

(B) drops one of the two negative signs. (C) takes $(-2)^3$ as $+8$: $\frac{8 - 9}{-5} = \frac{1}{5}$. (D) takes $xy$ as $+6$, so the bottom becomes $7$.
:::

:::try What is the value of $-x^2 - 3x(x - y)$ when $x = -1$ and $y = 2$?
- **A.** $-8$
- **B.** $8$
- **C.** $-10$
- **D.** $10$
answer: $-10$
verify: {"kind":"evaluate","expr":"-x^2 - 3x*(x - y)","vars":{"x":-1,"y":2}}
Substitute: $-(-1)^2 - 3(-1)\big((-1) - 2\big)$.

$-(-1)^2 = -1$ (square first, then the minus in front).

$(-1) - 2 = -3$, and $-3(-1)(-3) = -9$ (three negatives: negative).

$-1 + (-9) = -10$. **(C)**

(A) reads $-x^2$ as $+1$: $1 - 9 = -8$. (B) gets the sign of $-3x(x - y)$ wrong: $-1 + 9 = 8$.
:::

:::try Which expression means "the square of the sum of $a$ and $b$, decreased by twice their product"?
- **A.** $a^2 + b^2 - 2ab$
- **B.** $(a + b)^2 - 2ab$
- **C.** $a + b^2 - 2ab$
- **D.** $2ab - (a + b)^2$
answer: $(a + b)^2 - 2ab$
verify: {"kind":"equivalent","expr":"(a + b)^2 - 2ab"}
"The sum of $a$ and $b$" is $a + b$. "The square of the sum" squares the whole sum: $(a + b)^2$. "Decreased by twice their product" subtracts $2ab$. **(B)**

(A) is "the sum of the squares", a different thing: check with $a = 1$, $b = 2$. (B) gives $9 - 4 = 5$, (A) gives $1 + 4 - 4 = 1$. (D) subtracts in the wrong order.
:::

:::try The formula $F = \frac{9}{5}C + 32$ changes a temperature in degrees Celsius, $C$, to degrees Fahrenheit, $F$. What is $F$ when $C = -15$?
- **A.** $-59$
- **B.** $5$
- **C.** $59$
- **D.** $-27$
answer: $5$
verify: {"kind":"evaluate","expr":"9/5*(-15) + 32"}
Substitute: $\frac{9}{5}(-15) + 32$.

Multiply: $-15 \div 5 = -3$, and $9 \times (-3) = -27$.

Add: $-27 + 32 = 5$. **(B)**

(A) subtracts 32 instead of adding it. (C) drops the negative sign of $C$. (D) forgets to add 32.
:::

## Key takeaways
- Terms are separated by $+$ and $-$, and each term keeps its own sign.
- A number next to a letter or parentheses means multiply.
- Substitute every value **in parentheses**, then follow the order of operations.
- $(-3)^2 = 9$, but $-x^2$ with $x = -3$ is $-9$.
- For fractions, work out the top and bottom separately, then divide.
