---
id: expressions-2
title: Simplifying: like terms and distributing
unit: expressions
order: 2
minutes: 20
practice: expressions
---
To simplify an expression is to rewrite it in a shorter form that always has the same value. Two tools do almost all the work: combining like terms and the distributive property.

## Combining like terms
**Like terms** have exactly the same variable part: the same letters raised to the same powers. Only the coefficients may differ.

| Like terms | Not like terms |
| --- | --- |
| $5x$ and $-2x$ | $5x$ and $5x^2$ (different powers) |
| $3x^2$ and $x^2$ | $3x$ and $3y$ (different letters) |
| $4xy$ and $-xy$ | $4xy$ and $4x$ |
| $7$ and $-9$ (constants) | $7$ and $7x$ |

To **combine** like terms, add their coefficients and keep the variable part the same. This works because $5x - 2x$ is "5 of something minus 2 of the same thing", which is 3 of that thing.

:::example Simplify $6x + 4 - 2x + 5$.
Group the $x$ terms and the constants (each term keeps its sign):

$$6x - 2x + 4 + 5$$

Combine: $6x - 2x = 4x$ and $4 + 5 = 9$.

$$4x + 9$$
:::

:::example Simplify $3x^2 - 5x + 2 - x^2 + 8x - 6$.
$x^2$ terms: $3x^2 - x^2 = 2x^2$.

$x$ terms: $-5x + 8x = 3x$.

Constants: $2 - 6 = -4$.

$$2x^2 + 3x - 4$$
:::

> **Trap:** $x^2$ and $x$ are not like terms. $2x^2 + 3x$ cannot become $5x^2$ or $5x^3$.

:::try Simplify $7y - 4 + 2y + 9 - y$.
answer: $8y + 5$
verify: {"kind":"equivalent","expr":"7y - 4 + 2y + 9 - y"}
$y$ terms: $7y + 2y - y = 8y$ (the lone $-y$ has coefficient $-1$). Constants: $-4 + 9 = 5$. Result: $8y + 5$.
:::

## The distributive property
A number outside parentheses multiplies **every** term inside:

$$a(b + c) = ab + ac$$

Why: $3(x + 2)$ means three copies of $(x + 2)$. Three $x$'s and three 2's make $3x + 6$.

To simplify, distribute first, then combine like terms.

:::example Simplify $3(x - 4) - x$.
Distribute the 3 to both terms: $3 \cdot x = 3x$ and $3 \cdot (-4) = -12$.

$$3x - 12 - x$$

Combine the $x$ terms: $3x - x = 2x$.

$$2x - 12$$
:::

:::try Simplify $5(2x + 1) - 3x$.
answer: $7x + 5$
verify: {"kind":"equivalent","expr":"5(2x + 1) - 3x"}
Distribute: $10x + 5 - 3x$. Combine: $7x + 5$.
:::

> **Trap:** Forgetting to multiply the second term. $3(x - 4)$ is $3x - 12$, not $3x - 4$.

The rule holds for any number of terms inside, and for terms with different letters. Count the terms inside before you start, and make sure you write that many products.

:::example Simplify $4(2x - 3y + 1) + 2y - 5$.
Three terms inside, so three products: $4 \cdot 2x = 8x$, $4 \cdot (-3y) = -12y$, $4 \cdot 1 = 4$.

$$8x - 12y + 4 + 2y - 5$$

Combine like terms: $x$ terms: $8x$. $y$ terms: $-12y + 2y = -10y$. Constants: $4 - 5 = -1$.

$$8x - 10y - 1$$
:::

The distributive property also runs **backwards**: $6x + 10 = 2(3x + 5)$. Pulling out a common factor like this is called factoring, and the Polynomials unit builds on it.

:::try Simplify $3(a - 2b + 4) - 5a + b$.
answer: $-2a - 5b + 12$
verify: {"kind":"equivalent","expr":"3(a - 2b + 4) - 5a + b"}
Distribute: $3a - 6b + 12$. Then $3a - 5a = -2a$, $-6b + b = -5b$, and the constant is $12$.
:::

## Distributing a negative
When a **negative** number (or a plain minus sign) sits in front of parentheses, it multiplies every term inside, so **every sign inside flips**.

- $-(x - 4) = -x + 4$
- $-4(x - 2) = -4x + 8$, because $-4 \times -2 = +8$.

:::example Simplify $4(2x - 3) - 3(x - 2)$.
Distribute the 4: $8x - 12$.

Distribute the $-3$ to both terms: $-3 \cdot x = -3x$ and $-3 \cdot (-2) = +6$.

$$8x - 12 - 3x + 6$$

Combine: $8x - 3x = 5x$ and $-12 + 6 = -6$.

$$5x - 6$$
:::

A **plain minus sign** in front of parentheses is the same as multiplying by $-1$. Every sign inside flips, even though no number is written.

:::example Simplify $5 - (2x - 7) + 3x$.
The minus in front means $-1$ times each term: $-1 \cdot 2x = -2x$ and $-1 \cdot (-7) = +7$.

$$5 - 2x + 7 + 3x$$

Combine: $-2x + 3x = x$ and $5 + 7 = 12$.

$$x + 12$$
:::

> **Trap:** The most common mistake in this whole unit is $-4(x - 2) = -4x - 8$. The last sign must flip: it is $+8$.

:::try Simplify $2(3x + 4) - 5(x - 1)$.
answer: $x + 13$
verify: {"kind":"equivalent","expr":"2(3x + 4) - 5(x - 1)"}
$6x + 8 - 5x + 5$. (The $-5$ times $-1$ gives $+5$.) Combine: $x + 13$.
:::

## Variables and fractions outside the parentheses
The same rule works when the multiplier is a variable or a fraction.

:::example Simplify $x(x + 2) - 3(x^2 - 2x)$.
Distribute $x$: $x \cdot x = x^2$ and $x \cdot 2 = 2x$.

Distribute $-3$: $-3x^2$ and $-3 \cdot (-2x) = +6x$.

$$x^2 + 2x - 3x^2 + 6x$$

Combine: $x^2 - 3x^2 = -2x^2$ and $2x + 6x = 8x$.

$$-2x^2 + 8x$$
:::

:::example Simplify $\frac{1}{2}(6x - 4) - \frac{1}{3}(6 - 9x)$.
Half of each term: $3x - 2$.

Then $-\frac{1}{3}$ times each term: $-\frac{1}{3} \cdot 6 = -2$ and $-\frac{1}{3} \cdot (-9x) = +3x$.

$$3x - 2 - 2 + 3x = 6x - 4$$
:::

**Dividing a sum** works the same way: divide **every** term by the number. $\frac{8x + 12}{4} = \frac{8x}{4} + \frac{12}{4} = 2x + 3$.

:::try Simplify $\frac{10x - 15}{5}$.
answer: $2x - 3$
verify: {"kind":"equivalent","expr":"(10x - 15)/5"}
Divide each term by 5: $\frac{10x}{5} = 2x$ and $\frac{15}{5} = 3$. Result: $2x - 3$.
:::

> **Trap:** $\frac{8x + 12}{4}$ is not $2x + 12$. The 4 divides both terms, not just the first.

:::try Simplify $3x(x - 2) + 4x$.
answer: $3x^2 - 2x$
verify: {"kind":"equivalent","expr":"3x(x - 2) + 4x"}
Distribute: $3x^2 - 6x + 4x$. Combine the $x$ terms: $3x^2 - 2x$.
:::

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Flipping only the first sign | $-(x - 3) = -x - 3$ | $-x + 3$ |
| Distributing to the first term only | $4(x + 5) = 4x + 5$ | $4x + 20$ |
| Combining unlike terms | $3x + 2x^2 = 5x^3$ | already simplest: $2x^2 + 3x$ |
| Treating $x \cdot x$ like $x + x$ | $x(x + 3) = 2x + 3x$ | $x^2 + 3x$ |
| Dividing only one term | $\frac{6x + 9}{3} = 2x + 9$ | $2x + 3$ |

## Test-level practice
:::try Simplify: $3(2x - 1) - (4 - x) + 2(x - 5)$
- **A.** $7x - 17$
- **B.** $9x - 12$
- **C.** $9x - 17$
- **D.** $5x - 17$
answer: $9x - 17$
verify: {"kind":"equivalent","expr":"3(2x - 1) - (4 - x) + 2(x - 5)"}
Distribute each group: $3(2x - 1) = 6x - 3$, $-(4 - x) = -4 + x$, and $2(x - 5) = 2x - 10$.

$$6x - 3 - 4 + x + 2x - 10$$

$x$ terms: $6x + x + 2x = 9x$. Constants: $-3 - 4 - 10 = -17$. **(C)**

(A) writes $-(4 - x)$ as $-4 - x$. (B) forgets to multiply the $-5$ by 2. Check with $x = 1$: the original is $3 - 3 - 8 = -8$, and $9 - 17 = -8$.
:::

:::try Simplify: $2x(x - 3) - x(5 - 2x)$
- **A.** $-11x$
- **B.** $4x^2 - x$
- **C.** $2x^2 - 11x$
- **D.** $4x^2 - 11x$
answer: $4x^2 - 11x$
verify: {"kind":"equivalent","expr":"2x(x - 3) - x(5 - 2x)"}
$2x(x - 3) = 2x^2 - 6x$.

$-x(5 - 2x) = -5x + 2x^2$ (the $-x$ times $-2x$ is $+2x^2$).

$$2x^2 - 6x - 5x + 2x^2 = 4x^2 - 11x$$

**(D)**. (A) misses the sign flip on $-2x$ and gets $2x^2 - 2x^2 = 0$. (B) writes $-x \cdot 5$ as $+5x$. (C) drops the second $x^2$ term.
:::

:::try Simplify: $\dfrac{12x^2 - 8x}{4x}$ (for $x \neq 0$)
- **A.** $3x^2 - 2x$
- **B.** $3x - 2$
- **C.** $3x - 8x$
- **D.** $12x^2 - 2$
answer: $3x - 2$
verify: {"kind":"equivalent","expr":"(12x^2 - 8x)/(4x)"}
Divide **each** term by $4x$: $\frac{12x^2}{4x} = 3x$ and $\frac{8x}{4x} = 2$.

Result: $3x - 2$. **(B)**

(A) divides by 4 but forgets the $x$. (C) and (D) each divide only one of the two terms.
:::

:::try Simplify: $\frac{2}{3}(9x - 6) - \frac{1}{4}(8x + 12)$
- **A.** $4x - 1$
- **B.** $4x - 7$
- **C.** $8x - 7$
- **D.** $4x + 7$
answer: $4x - 7$
verify: {"kind":"equivalent","expr":"(2/3)(9x - 6) - (1/4)(8x + 12)"}
$\frac{2}{3} \cdot 9x = 6x$ and $\frac{2}{3} \cdot (-6) = -4$.

$-\frac{1}{4} \cdot 8x = -2x$ and $-\frac{1}{4} \cdot 12 = -3$.

$$6x - 4 - 2x - 3 = 4x - 7$$

**(B)**. (A) gives the 3 the wrong sign ($-4 + 3$). (C) adds the $x$ terms ($6x + 2x$), forgetting the minus sign reaches the $8x$ too.
:::

## Key takeaways
- Like terms have the same letters with the same powers. Combine them by adding coefficients.
- Distribute to **every** term inside the parentheses, then combine like terms.
- A negative in front of parentheses flips **every** sign inside.
- To divide a sum by a number, divide each term.
- **Check any simplification by plugging in a number.** Pick $x = 2$, evaluate the original and your answer, and make sure they match. On the test, this also tells you which choice is right.
