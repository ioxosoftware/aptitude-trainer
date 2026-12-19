---
id: function-ops-review
title: Function operations: review and practice set
unit: function-ops
order: 5
minutes: 28
practice: function-ops
---
All the function-operation rules on one page, then two mixed sets of test-style questions. Work each one by hand before you open the answer.

## Formula and rule sheet
**Combining functions** (examples use $f(x) = x + 2$ and $g(x) = x - 1$)

| Notation | Means | Tiny example |
| --- | --- | --- |
| $(f + g)(x)$ | $f(x) + g(x)$ | $2x + 1$ |
| $(f - g)(x)$ | $f(x) - g(x)$: parentheses around $g$, flip **every** sign | $x + 2 - x + 1 = 3$ |
| $(f \cdot g)(x)$ | $f(x) \cdot g(x)$: every term times every term | $x^2 + x - 2$ |
| $\left(\frac{f}{g}\right)(x)$ | $\frac{f(x)}{g(x)}$, with $g(x) \ne 0$ | undefined at $x = 1$ |
| At a number | evaluate each, then combine | $(f \cdot g)(3) = 5 \cdot 2 = 10$ |

**Composition**

| Idea | Rule | Tiny example ($f(x) = 2x$, $g(x) = x + 3$) |
| --- | --- | --- |
| $f(g(x))$ or $(f \circ g)(x)$ | inside first: $g$, then $f$ | $f(g(1)) = f(4) = 8$ |
| $g(f(x))$ | $f$ first, then $g$ | $g(f(1)) = g(2) = 5$ |
| As an expression | put the whole inside rule into the outside one | $f(g(x)) = 2(x + 3) = 2x + 6$ |
| Self-composition | $f(f(x))$: apply $f$ twice | $f(f(3)) = f(6) = 12$ |
| Missing inside function | set $f(\text{box}) =$ given, solve for the box | $f(g(x)) = 6x$ means $2 \cdot g(x) = 6x$, $g(x) = 3x$ |

**Inverses**

| Idea | Rule | Tiny example |
| --- | --- | --- |
| Meaning | $f(a) = b \iff f^{-1}(b) = a$ | $f(2) = 7 \Rightarrow f^{-1}(7) = 2$ |
| Not a reciprocal | $f^{-1}(x) \ne \frac{1}{f(x)}$ | |
| Undo in reverse | reverse the steps, opposite operations | $f(x) = 3x + 6$: $f^{-1}(x) = \frac{x - 6}{3}$ |
| Swap and solve | $y = f(x)$, swap $x$ and $y$, solve for $y$ | $y = \frac{x - 3}{2} \to f^{-1}(x) = 2x + 3$ |
| One value | $f^{-1}(a)$: solve $f(x) = a$ | $f(x) = 2x + 1$, $f^{-1}(9) = 4$ |
| Undo each other | $f(f^{-1}(x)) = f^{-1}(f(x)) = x$ | $f^{-1}(f(5)) = 5$ |
| Graph | mirror image across $y = x$ | $(2, 7) \leftrightarrow (7, 2)$ |

**Transformations**

| Change | Graph moves | Tiny example from $y = x^2$ |
| --- | --- | --- |
| $f(x) + k$ | up $k$ | $x^2 + 3$ |
| $f(x) - k$ | down $k$ | $x^2 - 3$ |
| $f(x - h)$ | right $h$ | $(x - 2)^2$ |
| $f(x + h)$ | left $h$ | $(x + 2)^2$ |
| $a \cdot f(x)$, $a > 1$ | vertical stretch | $3x^2$ |
| $a \cdot f(x)$, $0 < a < 1$ | vertical shrink | $\frac{1}{2}x^2$ |
| $-f(x)$ | flip across the $x$-axis | $-x^2$ |
| $f(-x)$ | flip across the $y$-axis | $(-x)^2$ (same, since it's symmetric) |
| $a f(x - h) + k$ | vertex $(0, 0) \to (h, k)$ | $2(x - 1)^2 + 4$: vertex $(1, 4)$ |

## Which method when?
| If the question… | Do this |
| --- | --- |
| has $(f \pm g)$, $(f \cdot g)$ or $\left(\frac{f}{g}\right)$ at a **number** | evaluate $f$ and $g$ at that number first, then combine |
| has those operations as an **expression** | wrap each function in parentheses; distribute; check with $x = 1$ |
| has $f(g(\text{number}))$ | inside out, one number at a time |
| has $f(g(x))$ as an expression | substitute the whole $g(x)$ for every $x$ in $f$ |
| has an unknown constant and a composed value | work inside out, set equal to the given value, solve for the constant |
| asks for $f^{-1}(\text{number})$ | solve $f(x) = \text{number}$; no need for the whole inverse |
| asks for the formula of $f^{-1}$ | undo in reverse order, or swap $x$ and $y$ and solve |
| mixes $f$ and $f^{-1}$ like $f(f^{-1}(5))$ | they cancel: the answer is the input |
| says "shifted," "moved," "reflected," "stretched" | use the table; inside changes go the opposite way |
| asks for a new equation after a shift | replace **every** $x$ with $(x - h)$; add $k$ to the whole thing |

> **Tip:** For any "which expression equals…" question, plug $x = 1$ (or $x = 2$) into the original setup and into each choice. Only the right choice matches every time.

## Mixed practice set 1
:::try If $f(x) = x^2 - 3$ and $g(x) = 2x + 1$, what is $(f \cdot g)(-2)$?
- **A.** $-3$
- **B.** $3$
- **C.** $21$
- **D.** $6$
answer: $-3$
verify: {"kind":"evaluate","expr":"((-2)^2 - 3)*(2*(-2) + 1)"}
$f(-2) = 4 - 3 = 1$ and $g(-2) = -4 + 1 = -3$. Multiply: $1 \cdot (-3) = -3$ (**A**).

If you chose B, you lost a negative sign. If you chose C, you squared without parentheses ($-2^2 - 3 = -7$, and $-7 \cdot -3 = 21$). If you chose D, you composed instead: $f(g(-2)) = f(-3) = 6$.
:::

:::try If $f(x) = 3x - 1$ and $g(x) = x^2 + 2$, what is $g(f(3))$?
- **A.** $32$
- **B.** $66$
- **C.** $88$
- **D.** $11$
answer: $66$
verify: {"kind":"compose","f":"3x-1","g":"x^2+2","at":3,"order":"g(f(x))"}
$f$ is closest to the 3, so it goes first: $f(3) = 9 - 1 = 8$. Then $g(8) = 64 + 2 = 66$ (**B**).

If you chose A, you did the other order: $f(g(3)) = f(11) = 32$. If you chose C, you multiplied $f(3) \cdot g(3) = 8 \cdot 11$. If you chose D, you stopped at $g(3)$.
:::

:::try If $f(x) = \frac{x + 4}{3}$, which of the following is $f^{-1}(x)$?
- **A.** $f^{-1}(x) = 3x - 4$
- **B.** $f^{-1}(x) = 3x + 4$
- **C.** $f^{-1}(x) = \frac{x - 4}{3}$
- **D.** $f^{-1}(x) = \frac{3}{x + 4}$
answer: $f^{-1}(x) = 3x - 4$
verify: {"kind":"equivalent","expr":"3x-4"}
$f$ adds 4, then divides by 3. Undo in reverse: multiply by 3, then subtract 4. $f^{-1}(x) = 3x - 4$ (**A**). Check: $f(2) = 2$, and $f^{-1}(2) = 6 - 4 = 2$. ✓ Try another: $f(5) = 3$, and $f^{-1}(3) = 9 - 4 = 5$. ✓

If you chose B, you reversed the order but didn't change $+4$ to $-4$. If you chose C, you undid the steps without reversing which operation does what. If you chose D, you took the reciprocal; $f^{-1}$ is not $\frac{1}{f}$.
:::

:::try The graph of $y = x^2 - 4x$ is shifted 3 units to the right. Which equation describes the new graph?
- **A.** $y = x^2 - 10x + 21$
- **B.** $y = x^2 - 4x - 3$
- **C.** $y = x^2 - 10x + 9$
- **D.** $y = x^2 + 2x - 3$
answer: $y = x^2 - 10x + 21$
verify: {"kind":"equivalent","expr":"(x-3)^2-4(x-3)"}
"Right 3" replaces **every** $x$ with $(x - 3)$: $y = (x - 3)^2 - 4(x - 3) = x^2 - 6x + 9 - 4x + 12 = x^2 - 10x + 21$ (**A**).

If you chose B, you shifted down 3 instead. If you chose C, you replaced only the first $x$: $(x - 3)^2 - 4x$. If you chose D, you shifted left: $(x + 3)^2 - 4(x + 3)$.
:::

:::try Let $f(x) = 4x - 3$ and let $g$ be the inverse of $f$. What is $g(f(7)) + f(g(5))$?
- **A.** $12$
- **B.** $27$
- **C.** $7$
- **D.** $30$
answer: $12$
verify: {"kind":"evaluate","expr":"((4*7 - 3) + 3)/4 + (4*((5 + 3)/4) - 3)"}
A function and its inverse undo each other, so $g(f(7)) = 7$ and $f(g(5)) = 5$. The sum is $12$ (**A**). (Long way: $f(7) = 25$ and $g(25) = \frac{25 + 3}{4} = 7$; $g(5) = \frac{5 + 3}{4} = 2$ and $f(2) = 5$.)

If you chose B, you added $f(7) + g(5) = 25 + 2$, stopping after one step each. If you chose C, you found only the first part. If you chose D, you added $f(7) + f(g(5))$.
:::

:::try If $f(x) = x^2 + 2x$ and $g(x) = x - 1$, which expression equals $f(g(x))$?
- **A.** $x^2 - 1$
- **B.** $x^2 + 2x - 1$
- **C.** $x^2 + 2x - 3$
- **D.** $x^2 + 1$
answer: $x^2 - 1$
verify: {"kind":"equivalent","expr":"(x-1)^2+2(x-1)"}
Put $(x - 1)$ in for **every** $x$ in $f$: $f(x - 1) = (x - 1)^2 + 2(x - 1) = x^2 - 2x + 1 + 2x - 2 = x^2 - 1$ (**A**). Check with $x = 2$: $g(2) = 1$, $f(1) = 3$, and $4 - 1 = 3$. ✓ (Avoid $x = 1$ here: it gives $0$ for both A and C.)

If you chose B, you found $g(f(x)) = x^2 + 2x - 1$, the other order. If you chose C, you squared $(x - 1)$ as $x^2 - 1$, dropping the middle term. If you chose D, you replaced only the first $x$: $(x - 1)^2 + 2x$.
:::

## Mixed practice set 2
:::try If $f(x) = 2x^2 + x$ and $g(x) = x - 2$, what is $\left(\frac{f}{g}\right)(-1)$?
- **A.** $-\frac{1}{3}$
- **B.** $\frac{1}{3}$
- **C.** $1$
- **D.** $-3$
answer: $-\frac{1}{3}$
verify: {"kind":"evaluate","expr":"(2*(-1)^2 + (-1))/((-1) - 2)"}
$f(-1) = 2(1) - 1 = 1$ and $g(-1) = -1 - 2 = -3$. So $\left(\frac{f}{g}\right)(-1) = \frac{1}{-3} = -\frac{1}{3}$ (**A**).

If you chose B, you lost the sign of $g(-1)$. If you chose C, you computed $2(-1)^2$ as $-2$, so $f(-1) = -3$. If you chose D, you divided $g$ by $f$.
:::

:::try If $f(x) = 3x^2 - 2x + 5$ and $g(x) = x^2 - 4x - 1$, what is $(f - g)(x)$?
- **A.** $2x^2 + 2x + 6$
- **B.** $2x^2 - 6x + 4$
- **C.** $4x^2 - 6x + 4$
- **D.** $2x^2 + 2x + 4$
answer: $2x^2 + 2x + 6$
verify: {"kind":"equivalent","expr":"(3x^2-2x+5)-(x^2-4x-1)"}
Wrap $g$ in parentheses and flip every sign: $3x^2 - 2x + 5 - x^2 + 4x + 1$. Combine: $2x^2 + 2x + 6$ (**A**). Check with $x = 1$: $f(1) = 6$, $g(1) = -4$, $6 - (-4) = 10$, and $2 + 2 + 6 = 10$. ✓

If you chose B, you flipped only the first sign of $g$. If you chose C, you added the functions. If you chose D, you flipped every sign except the last one.
:::

:::try If $f(x) = 2x + 3$ and $f(g(x)) = 6x - 7$, what is $g(x)$?
- **A.** $g(x) = 3x - 5$
- **B.** $g(x) = 3x - 2$
- **C.** $g(x) = 6x - 10$
- **D.** $g(x) = 4x - 10$
answer: $g(x) = 3x - 5$
verify: {"kind":"equivalent","expr":"((6x-7)-3)/2"}
$f$ doubles its input and adds 3, so $f(g(x)) = 2g(x) + 3$. Set that equal to $6x - 7$: $2g(x) = 6x - 10$, so $g(x) = 3x - 5$ (**A**). Check: $2(3x - 5) + 3 = 6x - 7$. ✓

If you chose B, you added 3 instead of subtracting it. If you chose C, you subtracted 3 but forgot to divide by 2. If you chose D, you subtracted $f(x) = 2x + 3$ from $6x - 7$, which isn't how composition works.
:::

:::try If $f(x) = 10 - 3x$, what is $f^{-1}(-8)$?
- **A.** $6$
- **B.** $34$
- **C.** $-6$
- **D.** $\frac{1}{34}$
answer: $6$
verify: {"kind":"inverse","f":"10-3x","at":-8}
$f^{-1}(-8)$ is the input that makes $f$ give $-8$. Solve $10 - 3x = -8$: $-3x = -18$, so $x = 6$ (**A**). Check: $f(6) = 10 - 18 = -8$. ✓

If you chose B, you computed $f(-8) = 10 + 24$. If you chose C, you lost the sign when dividing by $-3$. If you chose D, you read $f^{-1}$ as $\frac{1}{f}$.
:::

:::try If $f(x) = x^2$ and $g(x) = -f(x - 2) + 1$, what is $g(5)$?
- **A.** $-8$
- **B.** $10$
- **C.** $-48$
- **D.** $-10$
answer: $-8$
verify: {"kind":"evaluate","expr":"-(5-2)^2 + 1"}
$g(5) = -f(5 - 2) + 1 = -f(3) + 1 = -9 + 1 = -8$ (**A**). (The graph of $g$ is $x^2$ moved right 2, flipped upside down, then moved up 1.)

If you chose B, you dropped the minus sign: $9 + 1$. If you chose C, you used $x + 2$: $-(7)^2 + 1$. If you chose D, you applied the minus to the $+1$ as well: $-(9 + 1)$.
:::

:::try The graph of $f(x) = 2x + 1$ is shifted up 3 units to give the graph of $g$. What is $g^{-1}(10)$?
- **A.** $3$
- **B.** $24$
- **C.** $4.5$
- **D.** $1.5$
answer: $3$
verify: {"kind":"inverse","f":"2x+1+3","at":10}
Up 3 adds 3 to the output: $g(x) = 2x + 1 + 3 = 2x + 4$. Now $g^{-1}(10)$ is the input that gives 10: $2x + 4 = 10$, so $x = 3$ (**A**). Check: $g(3) = 10$. ✓

If you chose B, you computed $g(10)$. If you chose C, you used $f$ instead of $g$: $2x + 1 = 10$. If you chose D, you found $f^{-1}(10) = 4.5$ and then subtracted 3, moving the wrong way.
:::

## Key takeaways
- $(f \pm g)$, $(f \cdot g)$, $\left(\frac{f}{g}\right)$ combine **outputs**. Subtracting: flip every sign of $g$. Dividing: $g(x) \ne 0$.
- $f(g(x))$: inside first. The order matters, and both orders are usually offered as choices.
- $f^{-1}$ undoes $f$; it is not $\frac{1}{f}$. For one value, solve $f(x) = a$. $f$ and $f^{-1}$ cancel each other.
- Outside changes move the graph up/down/stretch/flip as they look; inside changes move it left/right the **opposite** way.
- Check any expression answer by plugging in $x = 1$.
