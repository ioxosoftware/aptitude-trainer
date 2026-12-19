---
id: quadratics-review
title: Quadratic equations: review and practice set
unit: quadratics
order: 6
minutes: 30
practice: quadratics
---
Everything from the quadratics unit on one page, then two mixed sets of test-style questions. Work each one by hand, with no calculator, before you open the answer.

## Formula and rule sheet
**Solving methods**

| Method | Rule | Tiny example |
| --- | --- | --- |
| Standard form | $ax^2 + bx + c = 0$ first, always | $x^2 = 3x + 4 \Rightarrow x^2 - 3x - 4 = 0$ |
| Zero product | $AB = 0 \Rightarrow A = 0$ or $B = 0$ | $(x - 4)(x + 1) = 0 \Rightarrow x = 4, -1$ |
| Factor out $x$ | never divide by $x$ | $x^2 = 5x \Rightarrow x(x - 5) = 0 \Rightarrow x = 0, 5$ |
| Square root | $x^2 = k \Rightarrow x = \pm\sqrt{k}$ | $(x - 1)^2 = 9 \Rightarrow x = 4, -2$ |
| Quadratic formula | $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ | $x^2 - 2x - 2 = 0 \Rightarrow x = 1 \pm \sqrt{3}$ |
| Completing the square | add $\left(\frac{b}{2}\right)^2$ to both sides | $x^2 + 6x = 7 \Rightarrow (x + 3)^2 = 16$ |
| Plug-in for $k$ | a root makes the equation true | $x = 2$ in $x^2 + kx - 6 = 0 \Rightarrow k = 1$ |

**Facts about the solutions**

| Fact | Rule | Tiny example |
| --- | --- | --- |
| Discriminant | $b^2 - 4ac$: positive $\to$ 2, zero $\to$ 1, negative $\to$ 0 real solutions | $x^2 + 2x + 5$: $4 - 20 < 0$, none |
| One solution | set $b^2 - 4ac = 0$ | $x^2 - 8x + c$: $c = 16$ |
| Sum of roots | $-\frac{b}{a}$ | $2x^2 - 6x + 1$: sum $3$ |
| Product of roots | $\frac{c}{a}$ | $2x^2 - 6x + 1$: product $\frac{1}{2}$ |
| Sum of squares | $r^2 + s^2 = (r + s)^2 - 2rs$ | sum $5$, product $6$: $25 - 12 = 13$ |

**Parabolas**

| Idea | Rule | Tiny example |
| --- | --- | --- |
| Opens | $a > 0$ up (minimum), $a < 0$ down (maximum) | $y = -x^2 + 4$ has a maximum |
| Vertex $x$ | $x = -\frac{b}{2a}$, then plug in for $y$ | $y = x^2 - 4x + 1$: $x = 2$, $y = -3$ |
| Vertex form | $y = a(x - h)^2 + k$, vertex $(h, k)$ | $y = (x + 1)^2 - 5$: vertex $(-1, -5)$ |
| To vertex form | add and subtract $\left(\frac{b}{2}\right)^2$ | $x^2 + 4x + 1 = (x + 2)^2 - 3$ |
| $y$-intercept | $(0, c)$ | $y = x^2 - 4x + 1$: $(0, 1)$ |

**Word problems and special equations**

| Type | Rule | Tiny example |
| --- | --- | --- |
| Height $h = -16t^2 + vt + h_0$ | highest at vertex; lands when $h = 0$ | $-16t^2 + 32t$: peak at $t = 1$ |
| Area | length $\times$ width $=$ area; drop negative lengths | $w(w + 2) = 15 \Rightarrow w = 3$ |
| Radical | isolate, square, solve, **check** | $\sqrt{x} = x - 2 \Rightarrow x = 4$ only |
| Rational | excluded values first; multiply every term by the LCD | $\frac{6}{x} + 1 = 4 \Rightarrow x = 2$ |

## Which method when?
Look at the shape of the equation before you start. The right first move saves the most time.

| If you see… | Do this |
| --- | --- |
| $(\ldots)(\ldots) = 0$ already factored | set each factor to $0$ |
| no $x$ term: $3x^2 = 48$ or $(x - 2)^2 = 25$ | square-root method with $\pm$ |
| no constant: $2x^2 = 8x$ | move over and factor out $x$ (keep $x = 0$) |
| small whole numbers, $a = 1$ | try factoring first (about 20 seconds) |
| answer choices contain $\sqrt{\phantom{x}}$ | quadratic formula (or complete the square if $a = 1$ and $b$ is even) |
| "how many solutions" / "exactly one solution" | discriminant only, don't solve |
| "sum" or "product" of the solutions | $-\frac{b}{a}$ and $\frac{c}{a}$, don't solve |
| "maximum," "minimum," "greatest height" | vertex: $-\frac{b}{2a}$, or read $(h, k)$ from vertex form |
| "hits the ground," "when is it zero" | set the expression $= 0$ and solve |
| $x$ under a $\sqrt{\phantom{x}}$ | isolate, square, check every answer |
| $x$ in a denominator | excluded values, then clear fractions |
| a word problem about lengths, people or time | drop negative or impossible answers; reread what is asked |

> **Tip:** With answer choices in front of you, plugging a choice back into the original equation is a legitimate method, and often the fastest for radical and rational equations.

## Mixed practice set 1
:::try What are the solutions of $x^2 - 3x - 28 = 0$?
- **A.** $x = 7$ and $x = -4$
- **B.** $x = -7$ and $x = 4$
- **C.** $x = 14$ and $x = -2$
- **D.** $x = 28$ and $x = -1$
answer: $x = 7$ and $x = -4$
verify: {"kind":"quadraticRoots","a":1,"b":-3,"c":-28}
Two numbers with product $-28$ and sum $-3$: $-7$ and $4$. So $(x - 7)(x + 4) = 0$, giving $x = 7$ or $x = -4$ (**A**). Check $x = 7$: $49 - 21 - 28 = 0$. ✓

If you chose B, you kept the signs from the factors instead of flipping them. If you chose C or D, those pairs multiply to $-28$ but don't add to $-3$ ($14 - 2 = 12$, $28 - 1 = 27$).
:::

:::try Solve $4(x + 2)^2 = 36$.
- **A.** $x = 1$ and $x = -5$
- **B.** $x = 1$ only
- **C.** $x = -1$ and $x = 5$
- **D.** $x = 4$ and $x = -8$
answer: $x = 1$ and $x = -5$
verify: {"kind":"quadraticRoots","a":4,"b":16,"c":-20}
Divide by 4: $(x + 2)^2 = 9$. Square root: $x + 2 = \pm 3$. Plus: $x = 1$. Minus: $x = -5$ (**A**).

If you chose B, you forgot the $\pm$. If you chose C, you flipped the signs. If you chose D, you took the square root before dividing by 4 ($x + 2 = \pm 6$).
:::

:::try How many real solutions does $3x^2 - 4x + 2 = 0$ have?
- **A.** None
- **B.** Exactly one
- **C.** Exactly two
- **D.** Infinitely many
answer: A — the discriminant is negative
Discriminant: $b^2 - 4ac = (-4)^2 - 4(3)(2) = 16 - 24 = -8$. Negative, so there are no real solutions (**A**).

If you chose C, you probably computed $16 + 24$; with $a$ and $c$ both positive, $-4ac$ is negative. If you chose B, you may have expected a zero discriminant. A quadratic never has infinitely many solutions (D).
:::

:::try What is the minimum value of $y = x^2 + 4x - 1$?
- **A.** $-2$
- **B.** $-5$
- **C.** $-1$
- **D.** $3$
answer: $-5$
verify: {"kind":"evaluate","expr":"x^2+4x-1","vars":{"x":-2}}
Complete the square: $y = (x^2 + 4x + 4) - 4 - 1 = (x + 2)^2 - 5$. The minimum is $-5$, at $x = -2$ (**B**). (Or: $x = -\frac{4}{2} = -2$, then $4 - 8 - 1 = -5$.)

If you chose A, you gave the $x$-coordinate. If you chose C, you gave the $y$-intercept. If you chose D, you added the 4 instead of subtracting it.
:::

:::try Solve $\sqrt{x + 1} = x - 5$.
- **A.** $x = 8$
- **B.** $x = 3$
- **C.** $x = 3$ and $x = 8$
- **D.** There is no solution.
answer: $x = 8$
verify: {"kind":"evaluate","expr":"(11 + sqrt(121 - 96))/2"}
Square both sides: $x + 1 = x^2 - 10x + 25$, so $x^2 - 11x + 24 = 0$ and $(x - 3)(x - 8) = 0$.

Check $x = 8$: $\sqrt{9} = 3$ and $8 - 5 = 3$. ✓ Check $x = 3$: $\sqrt{4} = 2$ but $3 - 5 = -2$. ✗ So only $x = 8$ (**A**).

If you chose C, you skipped the check. If you chose B, you kept the extraneous answer. If you chose D, you threw out both; $x = 8$ checks.
:::

:::try A ball is thrown upward from a 24-foot roof. Its height in feet after $t$ seconds is $h = -16t^2 + 40t + 24$. After how many seconds does it hit the ground?
- **A.** $1.25$
- **B.** $3$
- **C.** $49$
- **D.** $-0.5$
answer: $3$
verify: {"kind":"evaluate","expr":"(-40 - sqrt(1600 + 4*16*24))/(2*(-16))"}
Ground means $h = 0$: $-16t^2 + 40t + 24 = 0$. Divide every term by $-8$: $2t^2 - 5t - 3 = 0$. AC: $2 \cdot (-3) = -6$; product $-6$, sum $-5$: $-6$ and $1$. So $2t^2 - 6t + t - 3 = 2t(t - 3) + 1(t - 3) = (2t + 1)(t - 3)$, and $t = 3$ or $t = -\frac{1}{2}$. Time can't be negative, so $t = 3$ (**B**). Check: $-144 + 120 + 24 = 0$. ✓

If you chose A, you found when it is **highest** ($-\frac{40}{2(-16)} = 1.25$). If you chose C, you found the greatest height. If you chose D, you kept the negative root.
:::

## Mixed practice set 2
:::try What is the product of the solutions of $5x^2 - 3x - 20 = 0$?
- **A.** $-4$
- **B.** $4$
- **C.** $\frac{3}{5}$
- **D.** $-20$
answer: $-4$
verify: {"kind":"evaluate","expr":"-20/5"}
Product $= \frac{c}{a} = \frac{-20}{5} = -4$ (**A**). No need to find the roots.

If you chose B, you used $-\frac{c}{a}$; the minus sign belongs to the **sum** formula. If you chose C, you found the sum. If you chose D, you forgot to divide by $a$.
:::

:::try For what positive value of $k$ does $4x^2 + kx + 9 = 0$ have exactly one real solution?
- **A.** $6$
- **B.** $12$
- **C.** $36$
- **D.** $144$
answer: $12$
verify: {"kind":"evaluate","expr":"sqrt(4*4*9)"}
One solution means the discriminant is zero: $k^2 - 4(4)(9) = 0$, so $k^2 = 144$ and $k = 12$ (**B**). Check: $4x^2 + 12x + 9 = (2x + 3)^2$. ✓

If you chose A, you used $k^2 = 4 \cdot 9 = 36$ and forgot that $a = 4$. If you chose C, you gave $k^2$ for that same slip. If you chose D, you found $k^2 = 144$ but never took the square root.
:::

:::try Solve $\frac{3}{x} = \frac{x - 2}{5}$.
- **A.** $x = 5$ and $x = -3$
- **B.** $x = -5$ and $x = 3$
- **C.** $x = 5$ only
- **D.** $x = 3$ and $x = 5$
answer: $x = 5$ and $x = -3$
verify: {"kind":"quadraticRoots","a":1,"b":-2,"c":-15}
Excluded: $x \ne 0$. Cross-multiply: $15 = x(x - 2)$, so $x^2 - 2x - 15 = 0$ and $(x - 5)(x + 3) = 0$. Both $5$ and $-3$ are allowed (**A**). Check $x = -3$: $\frac{3}{-3} = -1$ and $\frac{-5}{5} = -1$. ✓

If you chose B, you flipped the signs. If you chose C, you dropped the negative answer, but nothing rules it out here. If you chose D, you lost the sign on the $-3$.
:::

:::try A square patio is enlarged by adding 2 feet to one side and 3 feet to the other. The new rectangular patio has an area of 56 square feet. What was the side length of the original square, in feet?
- **A.** $5$
- **B.** $7$
- **C.** $8$
- **D.** $10$
answer: $5$
verify: {"kind":"evaluate","expr":"(-5 + sqrt(25 + 200))/2"}
Let the side be $s$. The new sides are $s + 2$ and $s + 3$: $(s + 2)(s + 3) = 56$. Expand: $s^2 + 5s + 6 = 56$, so $s^2 + 5s - 50 = 0$. Product $-50$, sum $5$: $10$ and $-5$. $(s + 10)(s - 5) = 0$, so $s = 5$ (a length can't be $-10$) (**A**). Check: $7 \times 8 = 56$. ✓

If you chose B or C, you gave a side of the **new** patio. If you chose D, you dropped the sign of the negative root.
:::

:::try Solve $2x^2 + 8x - 6 = 0$.
- **A.** $x = -2 \pm \sqrt{7}$
- **B.** $x = 2 \pm \sqrt{7}$
- **C.** $x = -2 \pm \sqrt{3}$
- **D.** $x = -2 \pm 7$
answer: $x = -2 \pm \sqrt{7}$
verify: {"kind":"quadraticRoots","a":2,"b":8,"c":-6}
Divide by 2: $x^2 + 4x - 3 = 0$. Move the 3: $x^2 + 4x = 3$. Add $4$ to both sides: $(x + 2)^2 = 7$. So $x = -2 \pm \sqrt{7}$ (**A**). (Formula check: $\frac{-8 \pm \sqrt{64 + 48}}{4} = \frac{-8 \pm 4\sqrt{7}}{4} = -2 \pm \sqrt{7}$.)

If you chose B, you flipped the sign of $-\frac{b}{2a}$. If you chose C, you added 4 to the left side only. If you chose D, you forgot the square root.
:::

:::try The parabola $y = -x^2 + bx + c$ has its vertex at $(4, 9)$. What is its larger $x$-intercept?
- **A.** $1$
- **B.** $7$
- **C.** $9$
- **D.** $13$
answer: $7$
verify: {"kind":"evaluate","expr":"4 + sqrt(9)"}
The $x^2$ coefficient is $-1$, so the vertex form is $y = -(x - 4)^2 + 9$. Set $y = 0$: $(x - 4)^2 = 9$, so $x - 4 = \pm 3$ and $x = 7$ or $x = 1$. The larger is $7$ (**B**). Check: $-(3)^2 + 9 = 0$. ✓

If you chose A, you gave the smaller intercept. If you chose C, you gave the maximum value. If you chose D, you added $9$ to $4$ without taking the square root.
:::

## Key takeaways
- Get standard form first; then pick the method by the equation's shape (factor, square root, formula, complete the square).
- Never divide by $x$, never forget $\pm$, and flip the sign when reading a root from a factor.
- Discriminant for "how many," $-\frac{b}{a}$ and $\frac{c}{a}$ for "sum" and "product": no solving needed.
- Max/min questions are vertex questions: $-\frac{b}{2a}$, or $(h, k)$ in vertex form. Answer the coordinate that was asked for.
- Radical and rational equations: check every answer; throw out extraneous and excluded values, and impossible lengths or times.
