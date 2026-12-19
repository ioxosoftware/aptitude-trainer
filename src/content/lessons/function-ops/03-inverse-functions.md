---
id: function-ops-3
title: Inverse functions
unit: function-ops
order: 3
minutes: 12
practice: function-ops
---
An **inverse function** runs a function backward. If $f$ turns 2 into 5, its inverse turns 5 back into 2. The test asks for inverses both as a formula and at a single number.

## What an inverse does
The inverse of $f$ is written $f^{-1}$ and read "$f$ inverse." It **undoes** whatever $f$ does:

$$\text{if } f(a) = b, \text{ then } f^{-1}(b) = a$$

In other words, the inverse swaps inputs and outputs. If $f$ contains the pair $(2, 5)$, then $f^{-1}$ contains $(5, 2)$.

:::example A function $f$ has these values. What is $f^{-1}(9)$?
$$\begin{array}{c|c} x & f(x) \\ \hline 1 & 3 \\ 2 & 5 \\ 4 & 9 \end{array}$$

$f^{-1}(9)$ asks: which input does $f$ turn into 9?

Look in the $f(x)$ column for 9. It is in the row where $x = 4$.

So $f^{-1}(9) = 4$.
:::

> **Trap:** The $-1$ in $f^{-1}$ is **not** an exponent. $f^{-1}(x)$ does not mean $\frac{1}{f(x)}$. It is just the name of the "undo" function.

## Undo the steps in reverse order
A rule like $f(x) = 3x - 6$ does two things to $x$, in order:
1. multiply by 3,
2. subtract 6.

To undo it, reverse the list and do the opposite of each step. Think of getting dressed: socks then shoes, so to undress it is shoes off first, then socks.
1. add 6 (undoes "subtract 6"),
2. divide by 3 (undoes "multiply by 3").

$$f^{-1}(x) = \frac{x + 6}{3}$$

:::example Check that $f^{-1}(x) = \frac{x + 6}{3}$ undoes $f(x) = 3x - 6$
Pick an input, say 4. Run it through $f$:

$$f(4) = 3(4) - 6 = 6$$

Now run that 6 through $f^{-1}$:

$$f^{-1}(6) = \frac{6 + 6}{3} = \frac{12}{3} = 4$$

We are back at 4, so the inverse works.
:::

> **Tip:** Undoing must go in reverse order. "Divide by 3, then add 6" gives $\frac{x}{3} + 6$, which is wrong. It is a favorite wrong choice.

:::try If $f(x) = 2x + 8$, which expression is $f^{-1}(x)$?
answer: $f^{-1}(x) = \frac{x - 8}{2}$
verify: {"kind":"equivalent","expr":"(x-8)/2"}
$f$ multiplies by 2, then adds 8. Undo in reverse: subtract 8, then divide by 2.
:::

## Swap and solve
For rules that are harder to "undo" by eye, use this method. It always works:
1. Write $y$ in place of $f(x)$.
2. **Swap** $x$ and $y$ everywhere.
3. **Solve** the new equation for $y$. That $y$ is $f^{-1}(x)$.

It works because swapping $x$ and $y$ is exactly what an inverse does: inputs become outputs.

:::example Find the inverse of $f(x) = \frac{x + 1}{4}$
Write it with $y$:

$$y = \frac{x + 1}{4}$$

Swap $x$ and $y$:

$$x = \frac{y + 1}{4}$$

Multiply both sides by 4:

$$4x = y + 1$$

Subtract 1:

$$y = 4x - 1$$

So $f^{-1}(x) = 4x - 1$.
:::

:::example Find the inverse of $f(x) = \frac{6}{x} - 1$
Write it with $y$, then swap:

$$x = \frac{6}{y} - 1$$

Add 1 to both sides:

$$x + 1 = \frac{6}{y}$$

Multiply both sides by $y$, then divide both sides by $(x + 1)$:

$$y(x + 1) = 6$$

$$y = \frac{6}{x + 1}$$

So $f^{-1}(x) = \frac{6}{x + 1}$. Check with a number: $f(2) = 3 - 1 = 2$, and $f^{-1}(2) = \frac{6}{3} = 2$. Correct.
:::

:::try If $f(x) = 4x - 3$, which expression is $f^{-1}(x)$?
answer: $f^{-1}(x) = \frac{x + 3}{4}$
verify: {"kind":"equivalent","expr":"(x+3)/4"}
Swap: $x = 4y - 3$. Add 3: $x + 3 = 4y$. Divide by 4: $y = \frac{x + 3}{4}$.
:::

## Finding $f^{-1}(a)$ without the whole inverse
If the question asks for $f^{-1}$ at one number, you do not need the inverse formula. $f^{-1}(a)$ is simply "the input that makes $f$ equal $a$." So set $f(x) = a$ and solve.

:::example If $f(x) = 3x - 7$, find $f^{-1}(8)$
$f^{-1}(8)$ is the $x$ that gives $f(x) = 8$:

$$3x - 7 = 8$$

Add 7:

$$3x = 15$$

Divide by 3:

$$x = 5$$

So $f^{-1}(8) = 5$. Check: $f(5) = 15 - 7 = 8$. Correct.
:::

:::try If $f(x) = 2x + 9$, what is $f^{-1}(15)$?
answer: $3$
verify: {"kind":"inverse","f":"2x+9","at":15}
Solve $2x + 9 = 15$: $2x = 6$, so $x = 3$.
:::

:::try If $f(x) = x^3 - 1$, what is $f^{-1}(7)$?
answer: $2$
verify: {"kind":"inverse","f":"x^3-1","at":7}
Solve $x^3 - 1 = 7$: $x^3 = 8$. The number that cubes to 8 is 2, since $2 \cdot 2 \cdot 2 = 8$.
:::

> **Trap:** $f^{-1}(8)$ is not $f(8)$. If a choice equals $f(8)$, it is there to catch people who plugged in instead of solving.

## Key takeaways
- $f^{-1}$ undoes $f$: if $f(a) = b$, then $f^{-1}(b) = a$. Inputs and outputs swap.
- $f^{-1}(x)$ is not $\frac{1}{f(x)}$.
- Quick method: undo each step of $f$ in **reverse** order.
- Reliable method: write $y$, swap $x$ and $y$, solve for $y$.
- For $f^{-1}(a)$ at one number, solve $f(x) = a$.
