---
id: systems-1
title: What a system is, and substitution
unit: systems
order: 1
minutes: 12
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

This is the same idea as "when do two plans cost the same?" Each plan's cost is a $y =$ equation, and you set the costs equal.

:::try If $y = 5x + 1$ and $y = 2x + 10$, what is the value of $y$?
answer: $16$
verify: {"kind":"system","eqs":["y = 5x + 1","y = 2x + 10"],"ask":"y"}
Set equal: $5x + 1 = 2x + 10$. So $3x = 9$ and $x = 3$. Then $y = 5(3) + 1 = 16$. The question asked for $y$, not $x$.
:::

> **Trap:** Many questions ask for only one of the two values. Finding $x = 3$ and stopping would pick a wrong choice. Reread what the question asks for.

## Key takeaways
- The solution of a system is the one pair $(x, y)$ that works in **both** equations.
- For ordered-pair answer choices, you can test each choice in both equations.
- Substitution: get one letter alone, put it into the *other* equation, solve, then back-substitute.
- Isolate a letter that has no number in front of it, and use parentheses when you substitute.
- If both equations start with $y =$, set the right sides equal.
- Answer the value the question asks for.
