---
id: systems-2
title: Elimination
unit: systems
order: 2
minutes: 26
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

Elimination finds where the two lines cross without drawing them. Tap the crossing of $x + y = 10$ (drawn as $y = 10 - x$) and $x - y = 4$ (drawn as $y = x - 4$): it is the same $(7, 3)$.

:::graph Elimination finds the crossing
y = 10 - x; label=x + y = 10
y = x - 4; label=x - y = 4
window: -2..14, -4..10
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

Subtracting gets riskier when the other letter has negative coefficients. Put each subtraction in parentheses.

:::example Solve $2x - 3y = 13$ and $2x + y = 1$
Both have $2x$, so subtract the second equation from the first:

$$(2x - 2x) + (-3y - y) = 13 - 1$$

$-3y - y$ is $-4y$:

$$-4y = 12$$

$$y = -3$$

Put $y = -3$ into $2x + y = 1$: $2x - 3 = 1$, so $2x = 4$ and $x = 2$.

The solution is $(2, -3)$. Check in the first: $2(2) - 3(-3) = 4 + 9 = 13$. ✓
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

:::example If $5x + 2y = 21$ and $2x + 5y = 0$, what is $x - y$?
Subtract the second equation from the first, term by term:

$$(5x - 2x) + (2y - 5y) = 21 - 0$$

$$3x - 3y = 21$$

Divide every term by 3:

$$x - y = 7$$

(Solving fully gives $x = 5$ and $y = -2$, and $5 - (-2) = 7$. ✓)
:::

The shortcut works whenever adding or subtracting leaves the **same** number in front of $x$ and $y$. If it doesn't, for example $3x + y = 10$ and $x + 2y = 5$ (adding gives $4x + 3y$), solve the system the normal way.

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

Drag $k$ and watch the second line turn. At $k = 6$ it is parallel to the first line and the crossing point disappears: no solution.

:::graph Parallel means no solution
y = (5 - x)/2; label=x + 2y = 5
y = (9 - 3x)/k; dashed; label=3x + ky = 9
k = 3; range=1..12; step=1
:::

:::try For what value of $k$ does the system $2x - y = 3$ and $6x + ky = 5$ have no solution?
answer: $-3$
verify: {"kind":"evaluate","expr":"(-1) * 6/2"}
Multiply the first equation by 3: $6x - 3y = 9$. If $k = -3$, the second equation is $6x - 3y = 5$, which contradicts $6x - 3y = 9$. So $k = -3$.
:::

For **infinitely many** solutions, the right sides must follow the same multiple too.

:::example For what values of $a$ and $c$ does the system $2x + 5y = 3$ and $ax + 15y = c$ have infinitely many solutions?
The $y$ coefficient went from 5 to 15, so the multiple is 3. Multiply the whole first equation by 3:

$$6x + 15y = 9$$

The second equation must be exactly this, so $a = 6$ and $c = 9$. (With $a = 6$ but any other $c$, there would be no solution.)
:::

Here $a = 6$ already. Drag $c$: any value but 9 leaves two parallel lines. At $c = 9$ the dashed line lands exactly on the solid one, so every point on it is a solution.

:::graph Same line means infinitely many
y = (3 - 2x)/5; label=2x + 5y = 3
y = (c - 6x)/15; dashed; label=6x + 15y = c
c = 0; range=-15..30; step=3
window: -6..6, -5..5
:::

## Common mistakes
- **Not subtracting every term.** $(3x + 4y = 18)$ minus $(3x - y = 3)$: wrong $3y = 15$. Right: $4y - (-y) = 5y$, so $5y = 15$ and $y = 3$.
- **Multiplying only the left side.** Doubling $x + 3y = 7$: wrong $2x + 6y = 7$. Right: $2x + 6y = 14$. The right side gets multiplied too.
- **Adding when the coefficients match.** With $3x$ in both equations, adding gives $6x$, which doesn't cancel. Matching signs: subtract. Opposite signs: add.
- **Answering with the wrong letter.** After eliminating $x$ you find $y$ first. If the question asked for $x$, you still have one step left.
- **Mixing up the special cases.** Same left side, *different* right sides: no solution. Same left side, *same* right side: infinitely many.

## Test-level practice
These are at or slightly above the hardest system questions on the test. Decide first which letter is easier to eliminate.

:::try If $4x - 3y = -1$ and $6x + 5y = 27$, what is the value of $x$?
- **A.** $-2$
- **B.** $3$
- **C.** $2$
- **D.** $5$
answer: $2$
verify: {"kind":"system","eqs":["4x - 3y = -1","6x + 5y = 27"],"ask":"x"}
Eliminate $x$: 4 and 6 both go into 12. Multiply the first by 3 and the second by 2: $12x - 9y = -3$ and $12x + 10y = 54$. Subtract the first from the second: $10y - (-9y) = 54 - (-3)$, so $19y = 57$ and $y = 3$. Then $4x - 9 = -1$, so $4x = 8$ and $x = 2$. Check: $6(2) + 5(3) = 12 + 15 = 27$. ✓

If you chose B, you gave $y$. The question asked for $x$.
:::

:::try If $\frac{x}{4} - \frac{y}{3} = 1$ and $2x + y = 30$, what is the value of $y$?
- **A.** $8$
- **B.** $6$
- **C.** $12$
- **D.** $11$
answer: $6$
verify: {"kind":"system","eqs":["x/4 - y/3 = 1","2x + y = 30"],"ask":"y"}
Clear the fractions: multiply every term of the first equation by 12, including the 1: $3x - 4y = 12$. Multiply the second by 4: $8x + 4y = 120$. Add: $11x = 132$, so $x = 12$. Then $2(12) + y = 30$, so $y = 6$. Check: $\frac{12}{4} - \frac{6}{3} = 3 - 2 = 1$. ✓

If you chose A or D, you forgot to multiply the right side by 12 ($3x - 4y = 1$ gives $x = 11$, $y = 8$). If you chose C, you gave $x$.
:::

:::try If $5x + 3y = 29$ and $3x + 5y = 19$, what is the value of $x - y$?
- **A.** $2$
- **B.** $6$
- **C.** $10$
- **D.** $5$
answer: $5$
verify: {"kind":"evaluate","expr":"(29 - 19)/(5 - 3)"}
The coefficients are swapped, so subtract the second equation from the first: $(5x - 3x) + (3y - 5y) = 29 - 19$, which is $2x - 2y = 10$. Divide by 2: $x - y = 5$. (Solving fully gives $x = 5.5$ and $y = 0.5$, and $5.5 - 0.5 = 5$. ✓ The shortcut skipped the fractions.)

If you chose B, you added the equations, which gives $x + y = 6$. If you chose C, you forgot to divide by 2.
:::

:::try The system $2x + by = 8$ and $6x + 9y = c$ has infinitely many solutions. What is $b + c$?
- **A.** $27$
- **B.** $11$
- **C.** $24$
- **D.** $33$
answer: $27$
verify: {"kind":"evaluate","expr":"9/3 + 8*3"}
The $x$ coefficient went from 2 to 6, so the second equation must be the first times 3: $6x + 3by = 24$. Match it to $6x + 9y = c$: $3b = 9$, so $b = 3$, and $c = 24$. Then $b + c = 27$.

If you chose B, you didn't multiply the 8 by 3 ($c = 8$). If you chose D, you set $b = 9$ without dividing by 3. If you chose C, you gave $c$ alone.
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
