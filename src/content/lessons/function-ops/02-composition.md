---
id: function-ops-2
title: Composition
unit: function-ops
order: 2
minutes: 12
practice: function-ops
---
**Composition** means feeding the output of one function straight into another. It shows up on the test as $f(g(x))$ and is one of the most common function questions.

## What $f(g(x))$ means
Picture two machines in a row. A number goes into machine $g$. Whatever comes out of $g$ is dropped straight into machine $f$. The final answer is what comes out of $f$.

$$x \;\longrightarrow\; g \;\longrightarrow\; g(x) \;\longrightarrow\; f \;\longrightarrow\; f(g(x))$$

You read $f(g(x))$ as "$f$ of $g$ of $x$." Some books write it $(f \circ g)(x)$. It means the same thing.

The rule for doing it: **work from the inside out.** The innermost parentheses get done first, just like in ordinary arithmetic.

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

> **Trap:** $(x - 1)^2$ is **not** $x^2 - 1$ or $x^2 + 1$. Squaring a two-term group always produces a middle term.

:::try If $f(x) = x^2 + 1$ and $g(x) = 2x$, which expression equals $f(g(x))$?
answer: $4x^2 + 1$
verify: {"kind":"equivalent","expr":"(2x)^2+1"}
Replace $x$ in $x^2 + 1$ with $(2x)$: $(2x)^2 + 1 = 4x^2 + 1$. The 2 gets squared too, so $2x^2 + 1$ is wrong.
:::

> **Tip:** To check an expression answer fast, pick $x = 1$ and compose with numbers. Above: $g(1) = 2$, $f(2) = 5$. And $4(1)^2 + 1 = 5$. They match.

## Key takeaways
- $f(g(x))$ means: put $x$ into $g$, then put that result into $f$.
- Work inside out. The function closest to $x$ acts first.
- $f(g(x))$ and $g(f(x))$ usually give different answers. Both will be offered as choices.
- For an expression, substitute the whole inside rule, in parentheses, for $x$ in the outside rule.
