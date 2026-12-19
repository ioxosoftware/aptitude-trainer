---
id: expressions-2
title: Simplifying: like terms and distributing
unit: expressions
order: 2
minutes: 12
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

## Key takeaways
- Like terms have the same letters with the same powers. Combine them by adding coefficients.
- Distribute to **every** term inside the parentheses, then combine like terms.
- A negative in front of parentheses flips **every** sign inside.
- To divide a sum by a number, divide each term.
- **Check any simplification by plugging in a number.** Pick $x = 2$, evaluate the original and your answer, and make sure they match. On the test, this also tells you which choice is right.
