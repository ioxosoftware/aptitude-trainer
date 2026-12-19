---
id: function-ops-1
title: Adding, subtracting, and multiplying functions
unit: function-ops
order: 1
minutes: 20
practice: function-ops
---
Two functions can be combined into a new one by adding, subtracting, multiplying or dividing their outputs. The notation is new, but the work is plain algebra you already know.

## The notation
When you see two function names joined by an operation inside parentheses, it means: find each output, then combine them.

| Notation | Means |
| --- | --- |
| $(f + g)(x)$ | $f(x) + g(x)$ |
| $(f - g)(x)$ | $f(x) - g(x)$ |
| $(f \cdot g)(x)$ | $f(x) \cdot g(x)$ |
| $\left(\frac{f}{g}\right)(x)$ | $\frac{f(x)}{g(x)}$, as long as $g(x) \ne 0$ |

So $(f + g)(3)$ is just $f(3) + g(3)$.

The functions don't even need formulas. If you know their outputs, you can combine them. That makes it clear the operation happens to the **outputs**, after each function has done its own work.

:::example Use the table to find $(f + g)(2)$, $(f - g)(1)$, $(f \cdot g)(1)$ and $\left(\frac{f}{g}\right)(2)$.
| $x$ | $f(x)$ | $g(x)$ |
| --- | --- | --- |
| $1$ | $4$ | $-2$ |
| $2$ | $7$ | $3$ |
| $3$ | $10$ | $0$ |

$(f + g)(2) = f(2) + g(2) = 7 + 3 = 10$.

$(f - g)(1) = f(1) - g(1) = 4 - (-2) = 6$. Subtracting a negative adds.

$(f \cdot g)(1) = f(1) \cdot g(1) = 4 \cdot (-2) = -8$.

$\left(\frac{f}{g}\right)(2) = \frac{f(2)}{g(2)} = \frac{7}{3}$.

And $\left(\frac{f}{g}\right)(3) = \frac{10}{0}$ is **undefined**: $3$ is not in the domain of $\frac{f}{g}$, because $g(3) = 0$.
:::

:::try Using the same table, what is $(f \cdot g)(2)$?
answer: $21$
verify: {"kind":"evaluate","expr":"7*3"}
$f(2) = 7$ and $g(2) = 3$, so $(f \cdot g)(2) = 7 \cdot 3 = 21$.
:::

> **Trap:** $(f \cdot g)(x)$ means multiply the two **outputs**. It is not the same as putting one function inside the other. That is called composition and has its own lesson.

## Combining at a number
When the question gives a specific input, the fastest route is:
1. Evaluate $f$ at that number.
2. Evaluate $g$ at that number.
3. Combine the two results with the operation.

:::example If $f(x) = 2x + 1$ and $g(x) = x^2$, find $(f + g)(3)$
Find $f(3)$:

$$f(3) = 2(3) + 1 = 7$$

Find $g(3)$:

$$g(3) = 3^2 = 9$$

Add the outputs:

$$(f + g)(3) = 7 + 9 = 16$$
:::

Each output is a height on a graph, so adding outputs means stacking heights. Drag $c$: the point on $f + g$ always sits exactly as high as the heights of $f$ and $g$ added together. At $c = 3$ those heights are 7 and 9, and the top point is at 16.

:::graph Adding outputs stacks heights
f(x) = 2x + 1
g(x) = x^2
y = f(x) + g(x); label=f + g
(c, f(c)); label=f(c)
(c, g(c)); label=g(c)
(c, f(c) + g(c)); label=(f + g)(c)
c = 3; range=0..3; step=1
window: -16..16, -1..18
:::

:::example If $f(x) = x^2 - 4$ and $g(x) = x + 2$, find $\left(\frac{f}{g}\right)(4)$
Find $f(4)$:

$$f(4) = 16 - 4 = 12$$

Find $g(4)$:

$$g(4) = 4 + 2 = 6$$

Divide:

$$\left(\frac{f}{g}\right)(4) = \frac{12}{6} = 2$$
:::

:::try If $f(x) = 3x + 2$ and $g(x) = x - 4$, what is $(f - g)(5)$?
answer: $16$
verify: {"kind":"evaluate","expr":"(3*5+2)-(5-4)"}
$f(5) = 17$ and $g(5) = 1$, so $(f - g)(5) = 17 - 1 = 16$.
:::

:::try If $f(x) = x + 3$ and $g(x) = 2x - 1$, what is $(f \cdot g)(-1)$?
answer: $-6$
verify: {"kind":"evaluate","expr":"(-1+3)*(2*(-1)-1)"}
$f(-1) = 2$ and $g(-1) = -2 - 1 = -3$, so the product is $2 \cdot (-3) = -6$.
:::

## Adding and subtracting as expressions
Some questions ask for the combined function as an expression, such as "which expression equals $(f - g)(x)$?" Write both rules, then combine **like terms** (terms with the same variable and the same power).

Adding is straightforward. Subtracting needs care: put $g(x)$ in parentheses, because the minus sign applies to **every** term of $g$.

:::example If $f(x) = 3x^2 + 2x - 1$ and $g(x) = x^2 - 4x + 6$, find $(f - g)(x)$
Write it with parentheses:

$$(3x^2 + 2x - 1) - (x^2 - 4x + 6)$$

Distribute the minus sign. Every sign inside the second group flips:

$$3x^2 + 2x - 1 - x^2 + 4x - 6$$

Combine the $x^2$ terms: $3x^2 - x^2 = 2x^2$.

Combine the $x$ terms: $2x + 4x = 6x$.

Combine the numbers: $-1 - 6 = -7$.

$$(f - g)(x) = 2x^2 + 6x - 7$$
:::

> **Trap:** The most common wrong answer comes from changing only the first sign of $g$. In the example, writing $-x^2 - 4x + 6$ instead of $-x^2 + 4x - 6$ gives a wrong choice that the test is sure to include.

:::try If $f(x) = 5x - 3$ and $g(x) = 2x - 7$, which expression equals $(f - g)(x)$?
answer: $3x + 4$
verify: {"kind":"equivalent","expr":"(5x-3)-(2x-7)"}
$(5x - 3) - (2x - 7) = 5x - 3 - 2x + 7 = 3x + 4$. Subtracting $-7$ is the same as adding 7.
:::

## Multiplying as an expression
For $(f \cdot g)(x)$, multiply the two rules. Every term in the first group multiplies every term in the second. With two terms each, use **FOIL**: First, Outer, Inner, Last.

:::example If $f(x) = x + 5$ and $g(x) = x - 2$, find $(f \cdot g)(x)$
Write the product:

$$(x + 5)(x - 2)$$

First: $x \cdot x = x^2$

Outer: $x \cdot (-2) = -2x$

Inner: $5 \cdot x = 5x$

Last: $5 \cdot (-2) = -10$

Add them and combine the middle terms:

$$x^2 - 2x + 5x - 10 = x^2 + 3x - 10$$
:::

Tap the grey dots where the U-shaped product crosses the $x$-axis: they are at $x = -5$ and $x = 2$, exactly where $f$ or $g$ is 0. A product is 0 whenever one of its factors is 0, so the product's zeros are the zeros of $f$ and $g$.

:::graph Multiplying two lines
f(x) = x + 5; dashed
g(x) = x - 2; dashed
y = f(x) * g(x); label=f · g
window: -16..13, -14..3
:::

> **Tip:** Check any expression answer by plugging in a small number. With $x = 1$: $f(1) \cdot g(1) = 6 \cdot (-1) = -6$, and $1 + 3 - 10 = -6$. They match. If two answer choices both match at $x = 1$, test $x = 2$ to break the tie.

When one function has three terms, the idea is the same: each term of the first group multiplies **each** term of the second. Two terms times three terms gives six products before combining.

:::example If $f(x) = 2x - 3$ and $g(x) = x^2 + x - 1$, find $(f \cdot g)(x)$
Multiply $2x$ by each term of $g$:

$$2x \cdot x^2 + 2x \cdot x + 2x \cdot (-1) = 2x^3 + 2x^2 - 2x$$

Multiply $-3$ by each term of $g$. Keep the minus sign with the 3:

$$(-3) \cdot x^2 + (-3) \cdot x + (-3)(-1) = -3x^2 - 3x + 3$$

Add the two rows and combine like terms ($2x^2 - 3x^2 = -x^2$ and $-2x - 3x = -5x$):

$$(f \cdot g)(x) = 2x^3 - x^2 - 5x + 3$$

Check with $x = 1$: $f(1) \cdot g(1) = (-1)(1) = -1$, and $2 - 1 - 5 + 3 = -1$. They match.
:::

:::try If $f(x) = 2x$ and $g(x) = x - 4$, which expression equals $(f \cdot g)(x)$?
answer: $2x^2 - 8x$
verify: {"kind":"equivalent","expr":"2x(x-4)"}
$2x(x - 4) = 2x \cdot x - 2x \cdot 4 = 2x^2 - 8x$.
:::

## Common mistakes
- **Flipping only the first sign of $g$.** For $f(x) = x^2 + 3x - 2$ and $g(x) = x^2 - x + 4$: wrong: $(f - g)(x) = x^2 + 3x - 2 - x^2 - x + 4 = 2x + 2$. Right: $x^2 + 3x - 2 - x^2 + x - 4 = 4x - 6$.
- **Treating $(f \cdot g)$ as composition.** For $f(x) = x + 1$ and $g(x) = 2x$: $(f \cdot g)(3) = f(3) \cdot g(3) = 4 \cdot 6 = 24$. Putting one inside the other, $f(g(3)) = f(6) = 7$, answers a different question.
- **Losing a negative output.** For $f(x) = x + 5$ and $g(x) = 3x$: $f(-2) = 3$ and $g(-2) = -6$. Wrong: $(f - g)(-2) = 3 - 6 = -3$. Right: $3 - (-6) = 9$.
- **Dropping the middle terms when multiplying.** For $f(x) = x + 3$ and $g(x) = x + 5$: wrong: $(f \cdot g)(x) = x^2 + 15$. Right: $x^2 + 5x + 3x + 15 = x^2 + 8x + 15$.
- **Calling a division by zero "0".** For $f(x) = x + 2$ and $g(x) = x - 1$: $\left(\frac{f}{g}\right)(1) = \frac{3}{0}$ is **undefined**, not 0. The input 1 is not allowed.

## Test-level practice
:::try If $f(x) = x^2 - 2x$ and $g(x) = 3 - x$, what is $(f - g)(-3)$?
- **A.** $-3$
- **B.** $9$
- **C.** $15$
- **D.** $21$
answer: $9$
verify: {"kind":"evaluate","expr":"((-3)^2-2*(-3))-(3-(-3))"}
$f(-3) = (-3)^2 - 2(-3) = 9 + 6 = 15$. $g(-3) = 3 - (-3) = 6$. So $(f - g)(-3) = 15 - 6 = 9$.

If you chose A, you treated $-2(-3)$ as $-6$, giving $f(-3) = 3$. If you chose C, you gave $f(-3)$ alone. If you chose D, you added $g$ instead of subtracting it.
:::

:::try If $f(x) = 3x^2 - x + 4$ and $g(x) = x^2 - 5x - 2$, which expression equals $(f - g)(x)$?
- **A.** $2x^2 - 6x + 2$
- **B.** $2x^2 + 4x + 6$
- **C.** $4x^2 - 6x + 2$
- **D.** $2x^2 + 4x + 2$
answer: $2x^2 + 4x + 6$
verify: {"kind":"equivalent","expr":"(3x^2-x+4)-(x^2-5x-2)"}
Wrap $g$ in parentheses and flip every sign inside:

$(3x^2 - x + 4) - (x^2 - 5x - 2) = 3x^2 - x + 4 - x^2 + 5x + 2$.

Combine: $3x^2 - x^2 = 2x^2$, $-x + 5x = 4x$, $4 + 2 = 6$. Result: $2x^2 + 4x + 6$.

If you chose A, you flipped only the $x^2$ sign. If you chose C, you added the functions. If you chose D, you flipped the $x$ term but not the constant.
:::

:::try If $f(x) = 2x - 1$ and $g(x) = x + 3$, which expression equals $(f \cdot g)(x)$?
- **A.** $2x^2 - 3$
- **B.** $2x^2 + 5x - 3$
- **C.** $2x^2 + 7x - 3$
- **D.** $3x + 2$
answer: $2x^2 + 5x - 3$
verify: {"kind":"equivalent","expr":"(2x-1)(x+3)"}
FOIL $(2x - 1)(x + 3)$: First $2x^2$, Outer $6x$, Inner $-x$, Last $-3$. Middle terms: $6x - x = 5x$. Result: $2x^2 + 5x - 3$.

Check with $x = 1$: $f(1) \cdot g(1) = 1 \cdot 4 = 4$, and $2 + 5 - 3 = 4$.

If you chose A, you multiplied only first-by-first and last-by-last. If you chose C, you added the inner term instead of subtracting it. If you chose D, you found $(f + g)(x)$.
:::

:::try If $f(x) = x^2 - 9$ and $g(x) = x - 3$, for what values of $x$ is $(f + g)(x) = 0$?
- **A.** $x = 3$ only
- **B.** $x = -3$ and $x = 4$
- **C.** $x = 3$ and $x = -4$
- **D.** $x = -4$ only
answer: $x = 3$ and $x = -4$
verify: {"kind":"quadraticRoots","a":1,"b":1,"c":-12}
$(f + g)(x) = x^2 - 9 + x - 3 = x^2 + x - 12$. Set it to 0 and factor: two numbers that multiply to $-12$ and add to $1$ are $4$ and $-3$, so $(x + 4)(x - 3) = 0$. Then $x = -4$ or $x = 3$.

Check $x = 3$: $f(3) = 0$ and $g(3) = 0$, sum 0. Check $x = -4$: $f(-4) = 7$ and $g(-4) = -7$, sum 0.

If you chose B, you mixed up the signs when reading the roots from the factors. If you chose A or D, you found only one of the two solutions.
:::

## Key takeaways
- $(f + g)(x)$, $(f - g)(x)$, $(f \cdot g)(x)$ and $\left(\frac{f}{g}\right)(x)$ combine the **outputs** of $f$ and $g$.
- At a number: evaluate each function first, then combine.
- When subtracting, wrap $g(x)$ in parentheses and flip **every** sign inside.
- When multiplying, every term times every term. Check with $x = 1$.
