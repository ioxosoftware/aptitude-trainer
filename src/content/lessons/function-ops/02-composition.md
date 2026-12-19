---
id: function-ops-2
title: Composition
unit: function-ops
order: 2
minutes: 22
practice: function-ops
---
**Composition** means feeding the output of one function straight into another. It shows up on the test as $f(g(x))$ and is one of the most common function questions.

## What $f(g(x))$ means
Picture two machines in a row. A number goes into machine $g$. Whatever comes out of $g$ is dropped straight into machine $f$. The final answer is what comes out of $f$.

$$x \;\longrightarrow\; g \;\longrightarrow\; g(x) \;\longrightarrow\; f \;\longrightarrow\; f(g(x))$$

You read $f(g(x))$ as "$f$ of $g$ of $x$." Some books write it $(f \circ g)(x)$. It means the same thing.

The rule for doing it: **work from the inside out.** The innermost parentheses get done first, just like in ordinary arithmetic.

:::example Let $f(x) = 2x$ and $g(x) = x + 3$. Trace $f(g(4))$ through the machines.
The input $4$ goes into $g$ first, because $g$ is the inside function:

$$g(4) = 4 + 3 = 7$$

The $7$ that comes out of $g$ becomes the input of $f$:

$$f(7) = 2(7) = 14$$

As a chain: $4 \xrightarrow{\;g\;} 7 \xrightarrow{\;f\;} 14$. So $f(g(4)) = 14$.
:::

Composition also works with functions given as tables. Look up the inside value, then use it as the new input.

:::example Use the table to find $f(g(1))$ and $g(f(3))$.
| $x$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- |
| $f(x)$ | $3$ | $1$ | $4$ | $2$ |
| $g(x)$ | $2$ | $4$ | $1$ | $3$ |

$f(g(1))$: inside first. $g(1) = 2$. Then $f(2) = 1$. So $f(g(1)) = 1$.

$g(f(3))$: inside first. $f(3) = 4$. Then $g(4) = 3$. So $g(f(3)) = 3$.
:::

:::try If $f(x) = 5x$ and $g(x) = x - 4$, what is $f(g(6))$?
answer: $10$
verify: {"kind":"compose","f":"5x","g":"x-4","at":6,"order":"f(g(x))"}
Inside first: $g(6) = 6 - 4 = 2$. Then $f(2) = 5(2) = 10$.
:::

## Composing at a number
To find something like $f(g(2))$:
1. Evaluate the inside function: find $g(2)$.
2. Use that result as the input to the outside function.

:::example If $f(x) = 3x - 1$ and $g(x) = x^2 + 2$, find $f(g(-1))$
Inside first. Find $g(-1)$:

$$g(-1) = (-1)^2 + 2 = 1 + 2 = 3$$

Now the 3 goes into $f$:

$$f(3) = 3(3) - 1 = 8$$

So $f(g(-1)) = 8$.
:::

:::example If $f(x) = \frac{12}{x}$ and $g(x) = x + 2$, find $f(g(1))$
Inside first:

$$g(1) = 1 + 2 = 3$$

Then:

$$f(3) = \frac{12}{3} = 4$$
:::

:::try If $f(x) = 2x + 1$ and $g(x) = x - 6$, what is $f(g(4))$?
answer: $-3$
verify: {"kind":"compose","f":"2x+1","g":"x-6","at":4,"order":"f(g(x))"}
$g(4) = 4 - 6 = -2$. Then $f(-2) = 2(-2) + 1 = -3$.
:::

Some questions hide a missing number in one of the rules. Work inside out as usual, then use the given result to find the missing number.

:::example Let $f(x) = x + k$ and $g(x) = 3x$. If $f(g(2)) = 10$, what is $g(f(2))$?
Inside first: $g(2) = 3(2) = 6$.

So $f(g(2)) = f(6) = 6 + k$. The question says this equals 10:

$$6 + k = 10, \text{ so } k = 4$$

Now $f(x) = x + 4$. For $g(f(2))$, the inside is $f$:

$$f(2) = 2 + 4 = 6, \quad g(6) = 3(6) = 18$$

So $g(f(2)) = 18$.
:::

A function can be composed with itself. $f(f(4))$ means apply $f$ to 4, then apply $f$ again to the result.

:::try If $f(x) = 3x - 5$, what is $f(f(4))$?
answer: $16$
verify: {"kind":"compose","f":"3x-5","g":"3x-5","at":4,"order":"f(g(x))"}
$f(4) = 12 - 5 = 7$. Then $f(7) = 21 - 5 = 16$.
:::

## Order matters: $f(g(x))$ vs $g(f(x))$
Switching the order usually changes the answer. Putting on socks then shoes is not the same as shoes then socks.

:::example Let $f(x) = 2x$ and $g(x) = x + 3$. Compare $f(g(5))$ and $g(f(5))$
$f(g(5))$: inside is $g$.

$$g(5) = 8, \quad f(8) = 16$$

$g(f(5))$: inside is $f$.

$$f(5) = 10, \quad g(10) = 13$$

Different answers: 16 and 13. Both will be among the choices.
:::

Order matters in real life too. Here is a store applying a coupon and a sale.

:::example A jacket costs \$40. A coupon takes \$5 off: $c(x) = x - 5$. A sale takes 10% off: $s(x) = 0.9x$. Compare $s(c(40))$ and $c(s(40))$.
$s(c(40))$: coupon first. $c(40) = 35$, then $s(35) = 0.9 \cdot 35 = 31.50$.

$c(s(40))$: sale first. $s(40) = 36$, then $c(36) = 31$.

The order changes the price by 50 cents. The function written closest to the input is applied first.
:::

> **Tip:** Read $g(f(x))$ from **right to left**: the letter closest to $x$ acts first. In $g(f(x))$, $f$ is closest to $x$, so do $f$ first.

:::try If $f(x) = x^2$ and $g(x) = x + 4$, what is $g(f(3))$?
answer: $13$
verify: {"kind":"compose","f":"x^2","g":"x+4","at":3,"order":"g(f(x))"}
$f$ is inside, so first $f(3) = 9$. Then $g(9) = 9 + 4 = 13$. (The other order, $f(g(3)) = f(7) = 49$, is a likely wrong choice.)
:::

## Composition as an expression
Sometimes there is no number. The question asks "which expression equals $f(g(x))$?" The idea is the same: the whole expression $g(x)$ becomes the input to $f$.

How to do it:
1. Write down the rule for the **outside** function.
2. Replace every $x$ in it with the **inside** function's rule, in parentheses.
3. Simplify.

:::example If $f(x) = 2x - 5$ and $g(x) = x + 3$, find $f(g(x))$ and $g(f(x))$
For $f(g(x))$, the outside is $f$. Put $(x + 3)$ in place of $x$ in $2x - 5$:

$$f(g(x)) = 2(x + 3) - 5$$

Distribute and combine:

$$= 2x + 6 - 5 = 2x + 1$$

For $g(f(x))$, the outside is $g$. Put $(2x - 5)$ in place of $x$ in $x + 3$:

$$g(f(x)) = (2x - 5) + 3 = 2x - 2$$
:::

:::example If $f(x) = x^2$ and $g(x) = x - 1$, find $f(g(x))$
The outside is $f$, which squares its input. Its input is $(x - 1)$:

$$f(g(x)) = (x - 1)^2$$

Multiply it out, $(x - 1)(x - 1)$:

$$= x^2 - x - x + 1 = x^2 - 2x + 1$$
:::

Graph both orders and compare. $f(g(x)) = (x - 1)^2$ is the U moved **right** 1, but $g(f(x)) = x^2 - 1$ is the U moved **down** 1. Tap the two lowest points: $(1, 0)$ and $(0, -1)$. Same two functions, different order, different graph.

:::graph f(g(x)) vs g(f(x))
f(x) = x^2; dashed
g(x) = x - 1; hidden
y = f(g(x)); label=f(g(x))
y = g(f(x)); label=g(f(x))
window: -6..6, -3..5
:::

> **Trap:** $(x - 1)^2$ is **not** $x^2 - 1$ or $x^2 + 1$. Squaring a two-term group always produces a middle term.

:::try If $f(x) = x^2 + 1$ and $g(x) = 2x$, which expression equals $f(g(x))$?
answer: $4x^2 + 1$
verify: {"kind":"equivalent","expr":"(2x)^2+1"}
Replace $x$ in $x^2 + 1$ with $(2x)$: $(2x)^2 + 1 = 4x^2 + 1$. The 2 gets squared too, so $2x^2 + 1$ is wrong.
:::

> **Tip:** To check an expression answer fast, pick $x = 1$ and compose with numbers. Above: $g(1) = 2$, $f(2) = 5$. And $4(1)^2 + 1 = 5$. They match.

## Common mistakes
- **Doing the outside function first.** For $f(x) = x^2$ and $g(x) = x + 4$: wrong: $g(f(3)) = f(7) = 49$. Right: $f$ is next to the 3, so $f(3) = 9$ and $g(9) = 13$.
- **Multiplying instead of composing.** For $f(x) = x + 2$ and $g(x) = 3x$: wrong: $f(g(1)) = f(1) \cdot g(1) = 3 \cdot 3 = 9$. Right: $g(1) = 3$, then $f(3) = 5$.
- **Squaring only part of a group.** For $f(x) = x^2$ and $g(x) = x + 3$: wrong: $f(g(x)) = x^2 + 9$. Right: $(x + 3)^2 = x^2 + 6x + 9$.
- **Replacing only the first $x$.** For $f(x) = x^2 + x$ and $g(x) = x - 1$: wrong: $f(g(x)) = (x - 1)^2 + x$. Right: $(x - 1)^2 + (x - 1) = x^2 - 2x + 1 + x - 1 = x^2 - x$.
- **Dropping the parentheses on a negative middle value.** For $f(x) = x^2$ and $g(x) = x - 5$: $g(3) = -2$. Wrong: $f(-2) = -2^2 = -4$. Right: $(-2)^2 = 4$.

## Test-level practice
:::try If $f(x) = x^2 - 3x$ and $g(x) = 1 - 2x$, what is $f(g(2))$?
- **A.** $0$
- **B.** $5$
- **C.** $18$
- **D.** $-18$
answer: $18$
verify: {"kind":"compose","f":"x^2-3x","g":"1-2x","at":2,"order":"f(g(x))"}
Inside first: $g(2) = 1 - 4 = -3$. Then $f(-3) = (-3)^2 - 3(-3) = 9 + 9 = 18$.

If you chose A, you made a sign slip in $f(-3)$: either $(-3)^2$ as $-9$, or $-3(-3)$ as $-9$. If you chose B, you did the order backwards: $f(2) = -2$ and $g(-2) = 5$ is $g(f(2))$.
:::

:::try If $f(x) = 3x - 2$ and $g(x) = x^2 + 1$, which expression equals $g(f(x))$?
- **A.** $3x^2 + 1$
- **B.** $9x^2 + 5$
- **C.** $9x^2 - 12x + 5$
- **D.** $9x^2 - 6x + 5$
answer: $9x^2 - 12x + 5$
verify: {"kind":"equivalent","expr":"(3x-2)^2+1"}
The outside is $g$, which squares its input and adds 1. Its input is $(3x - 2)$:

$g(f(x)) = (3x - 2)^2 + 1$.

$(3x - 2)(3x - 2) = 9x^2 - 6x - 6x + 4 = 9x^2 - 12x + 4$. Add 1: $9x^2 - 12x + 5$.

If you chose A, you found $f(g(x)) = 3(x^2 + 1) - 2$, the other order. If you chose B, you squared each term and lost the middle term. If you chose D, you counted the middle term only once.
:::

:::try Let $f(x) = 2x + k$ and $g(x) = x^2 - 1$, where $k > 0$. If $g(f(1)) = 24$, what is $f(g(2))$?
- **A.** $-1$
- **B.** $9$
- **C.** $11$
- **D.** $48$
answer: $9$
verify: {"kind":"compose","f":"2x+3","g":"x^2-1","at":2,"order":"f(g(x))"}
Find $k$ first. $f(1) = 2 + k$, so $g(f(1)) = (2 + k)^2 - 1 = 24$. Add 1: $(2 + k)^2 = 25$, so $2 + k = 5$ or $2 + k = -5$. Since $k > 0$, $k = 3$.

Now $g(2) = 4 - 1 = 3$ and $f(3) = 2(3) + 3 = 9$.

If you chose A, you used $k = -7$, which the question rules out. If you chose C, you forgot the $-1$ in $g$ and used $g(2) = 4$. If you chose D, you computed $g(f(2)) = g(7) = 48$, the other order.
:::

:::try If $f(x) = 3x + 1$, which function $g$ makes $f(g(x)) = 6x - 8$?
- **A.** $g(x) = 6x - 9$
- **B.** $g(x) = 2x - 3$
- **C.** $g(x) = 2x - \frac{7}{3}$
- **D.** $g(x) = 18x - 23$
answer: $g(x) = 2x - 3$
verify: {"kind":"equivalent","expr":"2x-3"}
$f$ multiplies its input by 3 and adds 1, so $f(g(x)) = 3 \cdot g(x) + 1$. Set that equal to $6x - 8$:

$3 \cdot g(x) + 1 = 6x - 8$. Subtract 1: $3 \cdot g(x) = 6x - 9$. Divide by 3: $g(x) = 2x - 3$.

Check: $f(2x - 3) = 3(2x - 3) + 1 = 6x - 9 + 1 = 6x - 8$. Correct.

If you chose A, you forgot to divide by 3. If you chose C, you added 1 instead of subtracting it. If you chose D, you computed $f(6x - 8)$ instead of solving for $g$.
:::

## Key takeaways
- $f(g(x))$ means: put $x$ into $g$, then put that result into $f$.
- Work inside out. The function closest to $x$ acts first.
- $f(g(x))$ and $g(f(x))$ usually give different answers. Both will be offered as choices.
- For an expression, substitute the whole inside rule, in parentheses, for $x$ in the outside rule.
