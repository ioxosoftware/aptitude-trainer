---
id: function-ops-3
title: Inverse functions
unit: function-ops
order: 3
minutes: 19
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

Because each one undoes the other, doing $f$ and then $f^{-1}$ (or the other way round) always brings you back to where you started:

$$f^{-1}(f(x)) = x \quad \text{and} \quad f(f^{-1}(x)) = x$$

So a question like "what is $f(f^{-1}(7))$?" has the answer 7 with no work at all.

Not every function has an inverse. For $f(x) = x^2$, both $f(2)$ and $f(-2)$ equal 4, so "undo" cannot tell which input to send 4 back to. A function has an inverse only when **no two inputs share an output**. The functions on this test that ask for an inverse (lines, cubes, fractions like $\frac{6}{x}$) all pass this check.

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

On a graph, an inverse is a mirror image across the dashed line $y = x$, because it swaps every point $(x, y)$ to $(y, x)$. Drag $a$: the point $(a, f(a))$ on $f$ and the point $(f(a), a)$ on $f^{-1}$ always mirror each other. At $a = 4$ they are $(4, 6)$ and $(6, 4)$, just as in the check above.

:::graph An inverse mirrors across y = x
f(x) = 3x - 6; label=f
g(x) = (x + 6)/3; label=f⁻¹
y = x; dashed
(a, f(a))
(f(a), a)
a = 4; range=2..5; step=1
window: -6..14, -2..10
:::

> **Tip:** Undoing must go in reverse order. "Divide by 3, then add 6" gives $\frac{x}{3} + 6$, which is wrong. It is a favorite wrong choice.

The list method also handles powers. The opposite of cubing is taking the **cube root**, written $\sqrt[3]{\phantom{x}}$: the number that cubes to what is inside, so $\sqrt[3]{8} = 2$ because $2 \cdot 2 \cdot 2 = 8$.

:::example Find the inverse of $f(x) = 2x^3 - 1$
List what $f$ does to $x$, in order:
1. cube it,
2. multiply by 2,
3. subtract 1.

Reverse the list and undo each step:
1. add 1,
2. divide by 2,
3. take the cube root.

Apply them to $x$ one at a time: $x + 1$, then $\frac{x + 1}{2}$, then

$$f^{-1}(x) = \sqrt[3]{\frac{x + 1}{2}}$$

Check: $f(2) = 2(8) - 1 = 15$, and $f^{-1}(15) = \sqrt[3]{\frac{16}{2}} = \sqrt[3]{8} = 2$. Back to 2.
:::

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

It works because swapping $x$ and $y$ is exactly what an inverse does: inputs become outputs. (It works for any function that has an inverse. For one like $x^2$ that does not, step 3 gives two answers, which is the warning sign.)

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

## Common mistakes
- **Reading $f^{-1}$ as "1 over $f$".** For $f(x) = x + 4$: wrong: $f^{-1}(x) = \frac{1}{x + 4}$. Right: $f^{-1}(x) = x - 4$.
- **Undoing in the same order instead of reverse.** For $f(x) = 3x + 6$: wrong: $f^{-1}(x) = \frac{x}{3} - 6$. Right: subtract 6 first, then divide: $f^{-1}(x) = \frac{x - 6}{3}$.
- **Plugging in instead of solving.** For $f(x) = 2x + 1$: wrong: $f^{-1}(9) = f(9) = 19$. Right: solve $2x + 1 = 9$, so $f^{-1}(9) = 4$.
- **Undoing a division with the wrong operation.** For $f(x) = \frac{x - 3}{2}$: wrong: $f^{-1}(x) = \frac{x + 3}{2}$. Right: undo "divide by 2" by multiplying, then add 3: $f^{-1}(x) = 2x + 3$.
- **Sign slip in a fraction inverse.** For $f(x) = \frac{6}{x} - 1$: wrong: $f^{-1}(x) = \frac{6}{x - 1}$. Right: add 1 to both sides first, so $f^{-1}(x) = \frac{6}{x + 1}$.

## Test-level practice
:::try If $f(x) = \frac{x + 5}{3}$, what is $f^{-1}(4)$?
- **A.** $3$
- **B.** $7$
- **C.** $17$
- **D.** $-\frac{1}{3}$
answer: $7$
verify: {"kind":"inverse","f":"(x+5)/3","at":4}
$f^{-1}(4)$ is the input that makes $f(x) = 4$. Solve $\frac{x + 5}{3} = 4$: multiply by 3 to get $x + 5 = 12$, so $x = 7$. Check: $f(7) = \frac{12}{3} = 4$.

If you chose A, you found $f(4)$ instead. If you chose C, you undid the steps in the wrong order ($4 \cdot 3 + 5$). If you chose D, you computed $\frac{4 - 5}{3}$, which reverses the signs but not the operations.
:::

:::try If $f(x) = \frac{2}{x - 1}$, which of the following is $f^{-1}(x)$?
- **A.** $f^{-1}(x) = \frac{2}{x} + 1$
- **B.** $f^{-1}(x) = \frac{2}{x + 1}$
- **C.** $f^{-1}(x) = \frac{x - 1}{2}$
- **D.** $f^{-1}(x) = \frac{2}{x} - 1$
answer: $f^{-1}(x) = \frac{2}{x} + 1$
verify: {"kind":"equivalent","expr":"2/x+1"}
Write $y = \frac{2}{x - 1}$ and swap: $x = \frac{2}{y - 1}$.

Multiply both sides by $(y - 1)$: $x(y - 1) = 2$. Divide by $x$: $y - 1 = \frac{2}{x}$. Add 1: $y = \frac{2}{x} + 1$.

Check: $f(3) = \frac{2}{2} = 1$, and $f^{-1}(1) = 2 + 1 = 3$. Correct.

If you chose B, you changed the sign but kept the shape of $f$. If you chose C, you flipped the fraction upside down, which is $\frac{1}{f(x)}$, not $f^{-1}(x)$. If you chose D, you subtracted 1 instead of adding it.
:::

:::try If $f(x) = 3x - 6$, what is $f^{-1}(f^{-1}(39))$?
- **A.** $7$
- **B.** $15$
- **C.** $19$
- **D.** $327$
answer: $7$
verify: {"kind":"evaluate","expr":"((39+6)/3+6)/3"}
The inverse undoes "times 3, minus 6": add 6, then divide by 3. So $f^{-1}(x) = \frac{x + 6}{3}$.

Inside first: $f^{-1}(39) = \frac{45}{3} = 15$. Then $f^{-1}(15) = \frac{21}{3} = 7$.

If you chose B, you stopped after one step. If you chose C, you used the wrong inverse $\frac{x}{3} + 6$ ($13 + 6 = 19$). If you chose D, you applied $f$ twice instead of $f^{-1}$.
:::

:::try For $f(x) = 5x + k$, $f^{-1}(13) = 2$. What is $f(4)$?
- **A.** $-43$
- **B.** $23$
- **C.** $31$
- **D.** $33$
answer: $23$
verify: {"kind":"evaluate","expr":"5*4+3"}
$f^{-1}(13) = 2$ means $f(2) = 13$. So $5(2) + k = 13$, which gives $k = 3$. Then $f(4) = 5(4) + 3 = 23$.

If you chose A, you read it as $f(13) = 2$, which gives $k = -63$. If you chose C, you guessed $k = 13 - 2 = 11$. If you chose D, you used $k = 13$.
:::

## Key takeaways
- $f^{-1}$ undoes $f$: if $f(a) = b$, then $f^{-1}(b) = a$. Inputs and outputs swap.
- $f^{-1}(x)$ is not $\frac{1}{f(x)}$. And $f(f^{-1}(x)) = f^{-1}(f(x)) = x$.
- Quick method: undo each step of $f$ in **reverse** order.
- Reliable method: write $y$, swap $x$ and $y$, solve for $y$.
- For $f^{-1}(a)$ at one number, solve $f(x) = a$.
