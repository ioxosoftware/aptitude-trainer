---
id: expressions-1
title: Variables, terms, and evaluating
unit: expressions
order: 1
minutes: 11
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

A term's sign belongs to it: the middle term is $-7x$, not $7x$.

**Hidden multiplication:** a number next to a letter, or next to parentheses, means multiply. $3x$ means $3 \times x$, $ab$ means $a \times b$, and $2(x + 1)$ means $2 \times (x + 1)$. A variable on its own, like $x$, has a coefficient of 1.

**Translating words:** "5 more than $n$" is $n + 5$. "5 less than $n$" is $n - 5$ (order matters). "Twice $n$" is $2n$. "The product of $a$ and $b$" is $ab$.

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

## Key takeaways
- Terms are separated by $+$ and $-$, and each term keeps its own sign.
- A number next to a letter or parentheses means multiply.
- Substitute every value **in parentheses**, then follow the order of operations.
- $(-3)^2 = 9$, but $-x^2$ with $x = -3$ is $-9$.
- For fractions, work out the top and bottom separately, then divide.
