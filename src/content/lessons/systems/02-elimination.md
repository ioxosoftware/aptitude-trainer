---
id: systems-2
title: Elimination
unit: systems
order: 2
minutes: 15
practice: systems
---
Elimination is the second way to solve a system, and it is usually faster when both equations look like $ax + by = c$. You combine the two equations so that one letter cancels out.

## Adding equations to cancel a letter
If two things are equal, and two other things are equal, then their sums are equal too. So you can **add two equations**: left side plus left side equals right side plus right side.

The trick is to add them when one letter has **opposite** coefficients, like $+y$ and $-y$. Then that letter cancels, or is **eliminated**, and only one unknown is left.

:::example Solve $x + y = 10$ and $x - y = 4$
The $y$ terms are $+y$ and $-y$. Add the equations:

$$(x + y) + (x - y) = 10 + 4$$

$$2x = 14$$

$$x = 7$$

Put $x = 7$ into the first equation: $7 + y = 10$, so $y = 3$.

The solution is $(7, 3)$. Check in the second: $7 - 3 = 4$. ✓
:::

:::try If $x + 2y = 11$ and $3x - 2y = 1$, what is the value of $y$?
answer: $4$
verify: {"kind":"system","eqs":["x + 2y = 11","3x - 2y = 1"],"ask":"y"}
Add the equations: the $2y$ and $-2y$ cancel, leaving $4x = 12$, so $x = 3$. Then $3 + 2y = 11$, so $2y = 8$ and $y = 4$.
:::

## Subtracting when the coefficients match
If a letter has the **same** coefficient in both equations, like $3x$ and $3x$, subtract one equation from the other instead. The matching letter disappears.

:::example Solve $3x + 4y = 18$ and $3x + y = 9$
Both have $3x$. Subtract the second equation from the first, term by term:

$$(3x - 3x) + (4y - y) = 18 - 9$$

$$3y = 9$$

$$y = 3$$

Put $y = 3$ into the second equation: $3x + 3 = 9$, so $3x = 6$ and $x = 2$.

The solution is $(2, 3)$. Check in the first: $6 + 12 = 18$. ✓
:::

> **Trap:** When subtracting, the minus sign applies to **every** term of the second equation. With $2x - y$ subtracted, you get $-2x + y$, not $-2x - y$. If signs worry you, multiply the second equation by $-1$ and add instead. It is the same thing, written more safely.

:::try If $5x + 2y = 16$ and $3x + 2y = 12$, what is the value of $y$?
answer: $3$
verify: {"kind":"system","eqs":["5x + 2y = 16","3x + 2y = 12"],"ask":"y"}
Subtract the second from the first: $2x = 4$, so $x = 2$. Then $5(2) + 2y = 16$, so $2y = 6$ and $y = 3$.
:::

## Multiplying first
Often no letter matches yet. Then **multiply one equation** (every term, both sides) by a number that makes the coefficients match or become opposites. Multiplying both sides of an equation by the same number keeps it true.

:::example Solve $x + 3y = 7$ and $2x - y = 7$
To make the $x$ terms match, multiply the first equation by 2:

$$2x + 6y = 14$$

Now both equations have $2x$. Subtract the second equation, $2x - y = 7$:

$$6y - (-y) = 14 - 7$$

$$7y = 7$$

$$y = 1$$

Put $y = 1$ into $x + 3y = 7$: $x + 3 = 7$, so $x = 4$.

The solution is $(4, 1)$. Check in the second: $2(4) - 1 = 7$. ✓
:::

Sometimes **both** equations need multiplying. Choose numbers that bring one letter to the same size in each.

:::example Solve $2x + 3y = 12$ and $3x - 2y = 5$
The $y$ terms are $3y$ and $-2y$. Both 3 and 2 go into 6. Multiply the first equation by 2 and the second by 3:

$$4x + 6y = 24$$

$$9x - 6y = 15$$

Now the $y$ terms are opposites. Add:

$$13x = 39$$

$$x = 3$$

Put $x = 3$ into $2x + 3y = 12$: $6 + 3y = 12$, so $3y = 6$ and $y = 2$.

The solution is $(3, 2)$. Check in the second: $9 - 4 = 5$. ✓
:::

:::try Solve $3x + 2y = 8$ and $x + 4y = 6$
answer: $(2, 1)$
verify: {"kind":"system","eqs":["3x + 2y = 8","x + 4y = 6"],"ask":"pair"}
Multiply the first equation by 2: $6x + 4y = 16$. Subtract $x + 4y = 6$: $5x = 10$, so $x = 2$. Then $3(2) + 2y = 8$, so $2y = 2$ and $y = 1$.
:::

> **Tip:** If an equation has fractions, like $\frac{x}{2} + \frac{y}{3} = 4$, clear them first by multiplying every term by the LCD (here 6): $3x + 2y = 24$.

## Shortcut: when the question asks for $x + y$
Read the question before you start. If it asks for $x + y$ (or $x - y$), you may not need $x$ and $y$ separately.

When the coefficients are "swapped," like $3x + 2y$ and $2x + 3y$, **add** the equations. You get the same number of $x$ and $y$, and dividing gives $x + y$ directly.

:::example If $4x + y = 14$ and $x + 4y = 11$, what is $x + y$?
Add the equations:

$$5x + 5y = 25$$

Divide every term by 5:

$$x + y = 5$$

That is the answer. (If you solved fully you would get $x = 3$, $y = 2$, which also adds to 5.)
:::

:::try If $7x + 2y = 30$ and $2x + 7y = 15$, what is the value of $x + y$?
answer: $5$
verify: {"kind":"system","eqs":["7x + 2y = 30","2x + 7y = 15"],"ask":"sum"}
Add: $9x + 9y = 45$. Divide by 9: $x + y = 5$.
:::

> **Tip:** For $x - y$, **subtract** the equations instead. With $2x + y = 11$ and $x + 2y = 10$, subtracting gives $x - y = 1$ in one step.

## No solution or infinitely many
Most systems have exactly one solution. Two special cases show up on the test:
- **No solution**: the lines are parallel and never cross. The left sides are multiples of each other, but the right sides don't follow the same multiple. Example: $x + 2y = 5$ and $2x + 4y = 7$. Doubling the first gives $2x + 4y = 10$, which can't also equal 7.
- **Infinitely many solutions**: the two equations are really the same line. One whole equation is a multiple of the other, like $x + 2y = 5$ and $2x + 4y = 10$.

:::example For what value of $k$ does the system $x + 2y = 5$ and $3x + ky = 9$ have no solution?
Multiply the first equation by 3 to match the $x$ terms:

$$3x + 6y = 15$$

If $k = 6$, the second equation says $3x + 6y = 9$. The same left side can't equal both 15 and 9, so there is no solution.

So $k = 6$.
:::

:::try For what value of $k$ does the system $2x - y = 3$ and $6x + ky = 5$ have no solution?
answer: $-3$
verify: {"kind":"evaluate","expr":"-3"}
Multiply the first equation by 3: $6x - 3y = 9$. If $k = -3$, the second equation is $6x - 3y = 5$, which contradicts $6x - 3y = 9$. So $k = -3$.
:::

## Key takeaways
- Elimination: add or subtract the equations so one letter cancels.
- Opposite coefficients ($+2y$ and $-2y$): add. Matching coefficients ($3x$ and $3x$): subtract, minding every sign.
- If nothing matches, multiply one or both equations first.
- Read what is asked. For $x + y$, try adding the equations; for $x - y$, try subtracting.
- Same left side with different right sides means no solution; identical equations mean infinitely many.

| Use this method | When |
| --- | --- |
| Substitution | One letter is already alone ($y = \ldots$ or $x = \ldots$) |
| Elimination | Both equations look like $ax + by = c$ |
| Test the choices | The answers are ordered pairs and the numbers are small |
