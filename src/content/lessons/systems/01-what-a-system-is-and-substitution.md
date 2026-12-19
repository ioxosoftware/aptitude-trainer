---
id: systems-1
title: What a system is, and substitution
unit: systems
order: 1
minutes: 21
practice: systems
---
Some problems have two unknowns and give you two facts about them. This lesson shows what it means to solve two equations together, and the first method for doing it.

## What a system of equations is
A **system of equations** is two (or more) equations that are true at the same time, like

$$x + y = 5 \qquad 2x - y = 1$$

Each equation alone has endless solutions: $x + y = 5$ works for $(0, 5)$, $(1, 4)$, $(2, 3)$, and so on. But only one pair works in **both** equations at once. That pair is the **solution of the system**, written as an ordered pair $(x, y)$, with $x$ first.

If you drew both equations as lines, the solution is the point where the two lines cross.

:::example Does $(3, 6)$ solve $y = x + 3$ and $2x + y = 12$?
Put $x = 3$ and $y = 6$ into each equation.

First: $6 = 3 + 3$. True. ✓

Second: $2(3) + 6 = 6 + 6 = 12$. True. ✓

It works in both, so $(3, 6)$ is the solution.
:::

Here are those two lines ($2x + y = 12$ is the same line as $y = 12 - 2x$). Tap the grey dot where they cross: $(3, 6)$, the one pair that works in both. On the test you'll find it by algebra; the picture shows what that algebra means.

:::graph The solution is the crossing point
y = x + 3; label=y = x + 3
y = 12 - 2x; label=2x + y = 12
window: -4..10, -1..13
:::

> **Tip:** When the answer choices are ordered pairs, you can test them like this instead of solving. A pair must work in **both** equations; many wrong choices work in only one.

:::try Which pair solves $x + y = 5$ and $2x - y = 1$: $(1, 4)$ or $(2, 3)$?
answer: $(2, 3)$
verify: {"kind":"system","eqs":["x + y = 5","2x - y = 1"],"ask":"pair"}
Both pairs add to 5, so test the second equation. $(1, 4)$: $2 - 4 = -2$, not 1. ✗ $(2, 3)$: $4 - 3 = 1$. ✓
:::

## Substitution, step by step
**Substitution** means replacing a letter with something equal to it. If one equation says $y = 3x$, then anywhere you see $y$ in the other equation you can write $3x$ instead. That leaves one equation with one unknown, which you already know how to solve.

The steps:
1. Get one letter alone in one equation (often it already is).
2. **Substitute** that expression into the *other* equation.
3. Solve for the remaining letter.
4. Put that value back into either equation to find the other letter.
5. Check the pair in both equations.

:::example Solve $y = 3x$ and $x + y = 16$
The first equation already has $y$ alone. Replace $y$ with $3x$ in the second equation:

$$x + 3x = 16$$

Combine like terms:

$$4x = 16$$

$$x = 4$$

Put $x = 4$ back into $y = 3x$:

$$y = 3(4) = 12$$

The solution is $(4, 12)$. Check: $4 + 12 = 16$. ✓
:::

:::try Solve $y = x + 2$ and $3x + y = 18$
answer: $(4, 6)$
verify: {"kind":"system","eqs":["y = x + 2","3x + y = 18"],"ask":"pair"}
Replace $y$ with $x + 2$: $3x + x + 2 = 18$. So $4x + 2 = 18$, $4x = 16$, $x = 4$. Then $y = 4 + 2 = 6$.
:::

When the expression you substitute is being **subtracted**, the minus sign applies to every term of it. Parentheses make that automatic.

:::example Solve $y = 5 - 3x$ and $4x - 2y = 10$
Replace $y$ with $(5 - 3x)$ in the second equation, keeping the parentheses:

$$4x - 2(5 - 3x) = 10$$

Distribute the $-2$ to both terms. Note that $-2 \times -3x = +6x$:

$$4x - 10 + 6x = 10$$

Combine like terms:

$$10x - 10 = 10$$

$$10x = 20$$

$$x = 2$$

Put $x = 2$ into $y = 5 - 3x$:

$$y = 5 - 6 = -1$$

The solution is $(2, -1)$. Check: $4(2) - 2(-1) = 8 + 2 = 10$. ✓
:::

> **Trap:** Substitute into the **other** equation. Putting $y = x + 2$ back into itself just gives $x + 2 = x + 2$, which tells you nothing.

## When no letter is alone yet
If neither equation has a letter by itself, pick a letter with a **coefficient of 1** (no number in front of it, like $x$ or $-y$) and solve for it first. That avoids fractions.

:::example Solve $2x + y = 4$ and $x - y = 5$
In the second equation, $x$ has no number in front. Add $y$ to both sides to get it alone:

$$x = y + 5$$

Substitute into the first equation. Use parentheses, because the 2 multiplies all of $y + 5$:

$$2(y + 5) + y = 4$$

Distribute and combine:

$$2y + 10 + y = 4$$

$$3y + 10 = 4$$

$$3y = -6$$

$$y = -2$$

Put it back into $x = y + 5$:

$$x = -2 + 5 = 3$$

The solution is $(3, -2)$. Check: $2(3) + (-2) = 4$ ✓ and $3 - (-2) = 5$ ✓.
:::

> **Tip:** Always put parentheses around what you substitute. Without them, $2y + 5 + y$ is a very common wrong step.

:::try If $x - 2y = 1$ and $3x + y = 17$, what is the value of $x$?
answer: $5$
verify: {"kind":"system","eqs":["x - 2y = 1","3x + y = 17"],"ask":"x"}
From the first equation, $x = 2y + 1$. Substitute: $3(2y + 1) + y = 17$, so $6y + 3 + y = 17$, $7y = 14$, $y = 2$. Then $x = 2(2) + 1 = 5$.
:::

## Two "$y =$" equations: set them equal
When both equations start with $y =$, the two right-hand sides must be equal to each other, because they are both equal to the same $y$. Set them equal and solve for $x$.

:::example Solve $y = 4x - 3$ and $y = 2x + 7$
Both equal $y$, so set them equal:

$$4x - 3 = 2x + 7$$

Subtract $2x$ and add 3:

$$2x = 10$$

$$x = 5$$

Put $x = 5$ into either equation: $y = 2(5) + 7 = 17$. Check in the other: $4(5) - 3 = 17$. ✓

The solution is $(5, 17)$.
:::

Setting the right sides equal asks "where are the two lines at the same height?" Tap the crossing to see $(5, 17)$.

:::graph Two y = lines
y = 4x - 3
y = 2x + 7
window: -2..12, 10..24
:::

This is the same idea as "when do two plans cost the same?" Each plan's cost is a $y =$ equation, and you set the costs equal.

:::try If $y = 5x + 1$ and $y = 2x + 10$, what is the value of $y$?
answer: $16$
verify: {"kind":"system","eqs":["y = 5x + 1","y = 2x + 10"],"ask":"y"}
Set equal: $5x + 1 = 2x + 10$. So $3x = 9$ and $x = 3$. Then $y = 5(3) + 1 = 16$. The question asked for $y$, not $x$.
:::

> **Trap:** Many questions ask for only one of the two values. Finding $x = 3$ and stopping would pick a wrong choice. Reread what the question asks for.

## Common mistakes
- **Leaving out the parentheses.** With $x = y + 5$ put into $2x + y = 4$: wrong $2y + 5 + y = 4$. Right: $2(y + 5) + y = 4$, which is $3y + 10 = 4$.
- **Subtracting only the first term.** With $y = 2x + 7$ put into $3x - y = 8$: wrong $3x - 2x + 7 = 8$. Right: $3x - (2x + 7) = 8$, which is $3x - 2x - 7 = 8$, so $x = 15$.
- **Substituting back into the same equation.** It gives something like $x + 2 = x + 2$, which is always true and tells you nothing.
- **Stopping halfway.** Finding $x$ is only half the job. If the question asks for $y$ or for $x + y$, finish.
- **Writing the pair backwards.** If $x = 3$ and $y = -2$, the pair is $(3, -2)$, not $(-2, 3)$. The $x$ value always comes first.

## Test-level practice
Each wrong choice comes from a real slip. When the choices are ordered pairs, remember you can also test each one in **both** equations.

:::try If $y = 3x - 7$ and $2x - 3y = 7$, what is the value of $y$?
- **A.** $1$
- **B.** $2$
- **C.** $-19$
- **D.** $-1$
answer: $-1$
verify: {"kind":"system","eqs":["y = 3x - 7","2x - 3y = 7"],"ask":"y"}
Substitute with parentheses: $2x - 3(3x - 7) = 7$. Distribute: $2x - 9x + 21 = 7$. Combine: $-7x + 21 = 7$, so $-7x = -14$ and $x = 2$. Then $y = 3(2) - 7 = -1$. Check: $2(2) - 3(-1) = 4 + 3 = 7$. ✓

If you chose B, you gave $x$ instead of $y$. If you chose C, you wrote $-3(3x - 7)$ as $-9x - 21$, which leads to $x = -4$ and $y = -19$.
:::

:::try Which ordered pair $(x, y)$ solves the system $4x - 3y = 10$ and $x + 2y = -3$?
- **A.** $(4, 2)$
- **B.** $(-2, 1)$
- **C.** $(1, -2)$
- **D.** $(-5, 1)$
answer: $(1, -2)$
verify: {"kind":"system","eqs":["4x - 3y = 10","x + 2y = -3"],"ask":"pair"}
From the second equation, $x = -3 - 2y$. Substitute: $4(-3 - 2y) - 3y = 10$, so $-12 - 8y - 3y = 10$, $-11y = 22$, $y = -2$. Then $x = -3 - 2(-2) = 1$. Check: $4 - 3(-2) = 10$ ✓ and $1 + 2(-2) = -3$ ✓.

Testing choices works too: A works in the first equation ($16 - 6 = 10$) but not the second ($4 + 4 = 8$). D works in the second ($-5 + 2 = -3$) but not the first. B is the answer with $x$ and $y$ swapped.
:::

:::try If $y = \frac{x}{2} + 1$ and $y = \frac{3x}{4} - 2$, what is the value of $y$?
- **A.** $12$
- **B.** $7$
- **C.** $4$
- **D.** $-5$
answer: $7$
verify: {"kind":"system","eqs":["y = x/2 + 1","y = 3x/4 - 2"],"ask":"y"}
Both equal $y$, so set them equal: $\frac{x}{2} + 1 = \frac{3x}{4} - 2$. Multiply every term by 4: $2x + 4 = 3x - 8$. Subtract $2x$ and add 8: $12 = x$. Then $y = \frac{12}{2} + 1 = 7$. Check in the other: $\frac{36}{4} - 2 = 9 - 2 = 7$. ✓

If you chose A, you gave $x$. If you chose C, you multiplied the 1 by 4 but forgot the 2 ($2x + 4 = 3x - 2$ gives $x = 6$). If you chose D, you made a sign slip and got $x = -12$.
:::

:::try Phone plan A costs \$30 a month plus \$0.10 per text. Plan B costs \$18 a month plus \$0.25 per text. At the number of texts where the plans cost the same, what is that monthly cost?
- **A.** \$42
- **B.** \$80
- **C.** \$38
- **D.** \$50
answer: $38$
verify: {"kind":"system","eqs":["y = 30 + 0.1x","y = 18 + 0.25x"],"ask":"y"}
Let $t$ = texts. Set the costs equal: $30 + 0.10t = 18 + 0.25t$. Multiply every term by 100: $3000 + 10t = 1800 + 25t$. Subtract $10t$ and 1800: $1200 = 15t$, so $t = 80$ texts. The cost is $30 + 0.10(80) = 30 + 8 = 38$ dollars. Check plan B: $18 + 0.25(80) = 18 + 20 = 38$. ✓

If you chose B, you answered the number of texts, not the cost. If you chose D, you mixed plan A's monthly fee with plan B's text rate: $30 + 0.25(80)$. If you chose A, you used the difference in rates, $30 + 0.15(80)$. Use one plan's whole formula.
:::

## Key takeaways
- The solution of a system is the one pair $(x, y)$ that works in **both** equations.
- For ordered-pair answer choices, you can test each choice in both equations.
- Substitution: get one letter alone, put it into the *other* equation, solve, then back-substitute.
- Isolate a letter that has no number in front of it, and use parentheses when you substitute.
- If both equations start with $y =$, set the right sides equal.
- Answer the value the question asks for.
