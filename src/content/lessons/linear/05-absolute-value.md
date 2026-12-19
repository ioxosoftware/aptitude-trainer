---
id: linear-5
title: Absolute value equations and inequalities
unit: linear
order: 5
minutes: 22
practice: linear
---
Absolute value turns one linear equation into two, and it is a favorite place for trap answers. This lesson shows the one idea behind it, distance, and the short method that follows from it.

## What absolute value means
The **absolute value** of a number is its distance from 0 on the number line. It is written with two straight bars: $|{-5}|$ is read "the absolute value of negative 5."

Distance is never negative, so an absolute value is never negative:

$$|5| = 5 \qquad |{-5}| = 5 \qquad |0| = 0$$

When there is arithmetic inside the bars, treat the bars like parentheses: **work out the inside first**, then take the absolute value.

:::example Evaluate $|3 - 8| - |{-4}|$
Inside the first bars: $3 - 8 = -5$, and $|{-5}| = 5$.

The second is $|{-4}| = 4$.

$$5 - 4 = 1$$
:::

> **Trap:** The bars don't simply "make everything positive." A minus sign **outside** the bars stays: $-|{-4}| = -4$. And $|3 - 8|$ is $|{-5}| = 5$, not $3 + 8 = 11$.

:::try Evaluate $|2 - 9| - 2|{-3}|$
answer: $1$
verify: {"kind":"evaluate","expr":"abs(2 - 9) - 2*abs(-3)"}
Inside first: $|2 - 9| = |{-7}| = 7$. Then $2|{-3}| = 2 \times 3 = 6$. So $7 - 6 = 1$.
:::

## Solving absolute value equations
The equation $|x| = 3$ asks: which numbers are 3 away from 0? There are two: $3$ and $-3$. That is the whole idea. An absolute value equation usually has **two** solutions.

The method:
1. **Isolate** the absolute value, so the equation looks like $|\text{stuff}| = k$.
2. Look at $k$. If $k$ is negative, there is **no solution** (a distance can't be negative). If $k = 0$, there is **one** solution: stuff $= 0$.
3. If $k$ is positive, split into two equations: stuff $= k$ **or** stuff $= -k$. Solve each.
4. Check both answers in the original.

:::example Solve $|2x - 4| = 10$
The absolute value is already alone, and 10 is positive. Split:

$$2x - 4 = 10 \qquad\text{or}\qquad 2x - 4 = -10$$

First: $2x = 14$, so $x = 7$.

Second: $2x = -6$, so $x = -3$.

Check: $|14 - 4| = 10$ ✓ and $|{-6} - 4| = |{-10}| = 10$ ✓. The solutions are $x = 7$ and $x = -3$.
:::

Graphed, $y = |2x - 4|$ is a V. A flat line $y = k$ hits it twice when $k$ is positive (tap the dots: $x = -3$ and $x = 7$ for $k = 10$), once at the tip when $k = 0$, and never when $k$ is negative. Drag $k$ to see all three cases of step 2.

:::graph The V and a flat line
y = |2x - 4|
y = k; dashed
k = 10; range=-2..12; step=1
window: -10..14, -3..13
:::

When there is something outside the bars, clear it first with the balance method. Treat the whole $|\ldots|$ as one block.

:::example Solve $3|x + 1| - 5 = 7$
Isolate the absolute value. Add 5:

$$3|x + 1| = 12$$

Divide by 3:

$$|x + 1| = 4$$

Now split:

$$x + 1 = 4 \qquad\text{or}\qquad x + 1 = -4$$

So $x = 3$ or $x = -5$. Check: $3|4| - 5 = 7$ ✓ and $3|{-4}| - 5 = 12 - 5 = 7$ ✓.
:::

:::example Solve $|x - 2| + 6 = 1$
Subtract 6: $|x - 2| = -5$.

An absolute value can never equal a negative number. There is **no solution**.
:::

> **Trap:** Don't split before you isolate. In $3|x + 1| - 5 = 7$, writing $3(x + 1) - 5 = -7$ for the second case gives a wrong answer. Get $|x + 1|$ alone first, *then* split.

:::try Solve $|3x + 3| = 12$
answer: $x = 3$ and $x = -5$
verify: {"kind":"quadraticRoots","a":9,"b":18,"c":-135}
Split: $3x + 3 = 12$ gives $3x = 9$, $x = 3$. And $3x + 3 = -12$ gives $3x = -15$, $x = -5$. Check: $|12| = 12$ ✓ and $|{-12}| = 12$ ✓.
:::

## Absolute value inequalities
Think distance again. $|x| < 3$ means "less than 3 away from 0." Those numbers sit **between** $-3$ and $3$:

$$|x| < 3 \quad\Longleftrightarrow\quad -3 < x < 3$$

$|x| > 3$ means "more than 3 away from 0." Those numbers are on the **outside**, in two separate pieces:

$$|x| > 3 \quad\Longleftrightarrow\quad x < -3 \;\text{ or }\; x > 3$$

| Form (with $k$ positive) | Becomes | Picture |
| --- | --- | --- |
| $\vert\text{stuff}\vert < k$ | $-k < \text{stuff} < k$ | one piece, in the middle |
| $\vert\text{stuff}\vert > k$ | $\text{stuff} < -k$ or $\text{stuff} > k$ | two pieces, outside |

The same holds with $\le$ and $\ge$; the ends are then included. Memory hook: **less than** is a sandwich ("and"); **greater** is two arrows going apart ("or").

:::example Solve $|x - 4| \le 3$
"Less than or equal," so write a sandwich:

$$-3 \le x - 4 \le 3$$

Add 4 to all three parts:

$$1 \le x \le 7$$

Read it as distance: $x$ is within 3 of 4. The numbers from 1 to 7 are exactly those. ✓
:::

On a graph, $|x - 4| \le 3$ asks where the V is at or **below** the line $y = 3$. Tap the crossings at $x = 1$ and $x = 7$: the V dips under the line only between them, one piece in the middle. A "greater than" question asks where the V is *above* the line: the two outside pieces.

:::graph Sandwich or two pieces
y = |x - 4|
y = 3; dashed
window: -3..11, -2..7
:::

:::example Solve $|2x + 1| > 5$
"Greater than," so split into two pieces:

$$2x + 1 > 5 \qquad\text{or}\qquad 2x + 1 < -5$$

First: $2x > 4$, so $x > 2$.

Second: $2x < -6$, so $x < -3$.

The solution is $x < -3$ or $x > 2$. Check $x = 3$: $|7| = 7 > 5$ ✓. Check $x = 0$ (should fail): $|1| = 1$, not greater than 5. ✓
:::

> **Tip:** As with every inequality, dividing by a negative flips the symbol. In $|4 - 2x| \ge 6$, the piece $4 - 2x \ge 6$ becomes $-2x \ge 2$, then $x \le -1$.

:::try How many integers satisfy $|x + 2| < 4$?
answer: $7$
verify: {"kind":"evaluate","expr":"1 - (-5) + 1"}
Sandwich: $-4 < x + 2 < 4$. Subtract 2 from all three parts: $-6 < x < 2$. The integers are $-5, -4, -3, -2, -1, 0, 1$: seven of them. Neither $-6$ nor $2$ counts, because the symbols are strict.
:::

## Tolerance problems
Real measurements are allowed to be off by a little. "A part must be 2.50 inches, within 0.02 inch" means the distance between the length $L$ and 2.50 is at most 0.02:

$$|L - 2.50| \le 0.02$$

The pattern is always $|\text{actual} - \text{target}| \le \text{allowed error}$. Unpacking it gives $2.48 \le L \le 2.52$.

To go the other way, from a range to an absolute value: the target is the **midpoint** of the range and the allowed error is **half its width**.

:::example A room must stay between 64 and 72 degrees, inclusive. Write this as an absolute value inequality.
Midpoint: $\frac{64 + 72}{2} = 68$. Half the width: $\frac{72 - 64}{2} = 4$.

$$|T - 68| \le 4$$

Check: $68 - 4 = 64$ and $68 + 4 = 72$. ✓
:::

:::try A circuit is safe when its current $I$, in amps, satisfies $|I - 20| \le 3$. What is the largest whole number of amps that is still safe?
answer: $23$
verify: {"kind":"evaluate","expr":"20 + 3"}
Unpack: $-3 \le I - 20 \le 3$. Add 20: $17 \le I \le 23$. The largest safe whole number is 23.
:::

To decide whether one measurement passes, you don't need the range at all: find how far it is from the target and compare with the allowed error.

:::example A bag of fasteners is labeled 5 pounds and passes inspection if its weight $w$ is within 0.15 pound of the label. Write the inequality, give the range, and decide whether bags of 4.8 and 5.12 pounds pass.
Target 5, allowed error 0.15:

$$|w - 5| \le 0.15$$

Unpack: $-0.15 \le w - 5 \le 0.15$. Add 5 to all three parts: $4.85 \le w \le 5.15$.

4.8 pounds: $|4.8 - 5| = |{-0.2}| = 0.2$, which is more than 0.15. Fails.

5.12 pounds: $|5.12 - 5| = 0.12$, which is at most 0.15. Passes.
:::

> **Trap:** "Within" includes the edges, so use $\le$. A bag of exactly 5.15 pounds passes.

## Common mistakes
- **Keeping only one solution.** $|x| = 6$: wrong $x = 6$. Right: $x = 6$ or $x = -6$.
- **Splitting before isolating.** $2|x| + 1 = 9$: wrong $2x + 1 = -9$ for the second case. Right: $|x| = 4$ first, so $x = \pm 4$.
- **Solving an impossible equation.** $|x - 1| = -2$: wrong $x = 3$ or $x = -1$ (neither checks). Right: no solution.
- **Using "and" for greater-than.** $|x| > 2$: wrong $-2 < x < 2$ (that is the *inside*). Right: $x < -2$ or $x > 2$.
- **Treating the bars as "make the numbers positive."** $|5 - 9|$: wrong $5 + 9 = 14$. Right: $|{-4}| = 4$.

## Test-level practice
These mix the isolate-then-split method with the flip rule and endpoint checks.

:::try Solve $2|x - 3| + 4 = 14$
- **A.** $x = 8$ only
- **B.** $x = 8$ and $x = -6$
- **C.** $x = 8$ and $x = -2$
- **D.** $x = 2$ and $x = -8$
answer: $x = 8$ and $x = -2$
verify: {"kind":"quadraticRoots","a":1,"b":-6,"c":-16}
Isolate: subtract 4, $2|x - 3| = 10$; divide by 2, $|x - 3| = 5$. Split: $x - 3 = 5$ gives $x = 8$; $x - 3 = -5$ gives $x = -2$. Check: $2|5| + 4 = 14$ ✓ and $2|{-5}| + 4 = 14$ ✓.

If you chose B, you split before isolating ($2(x - 3) + 4 = -14$). If you chose A, you forgot the negative case. If you chose D, you solved $|x + 3| = 5$, a sign slip inside the bars.
:::

:::try Which is the solution of $|4 - 2x| \ge 6$?
- **A.** $-1 \le x \le 5$
- **B.** $x \le -1$ or $x \ge 5$
- **C.** $x \ge -1$ or $x \le 5$
- **D.** $x \le -5$ or $x \ge 1$
answer: $x \le -1$ or $x \ge 5$
"Greater than or equal," so two pieces. First: $4 - 2x \ge 6$, so $-2x \ge 2$, and dividing by $-2$ flips it: $x \le -1$. Second: $4 - 2x \le -6$, so $-2x \le -10$, and flipping: $x \ge 5$. Check $x = 6$: $|4 - 12| = 8 \ge 6$ ✓. Check $x = 0$ (should fail): $|4| = 4$, which is less than 6. ✓

If you chose A, you used a sandwich; that is for "less than." If you chose C, you forgot to flip both pieces (and that answer would include every number). If you chose D, you made sign slips moving the 4.
:::

:::try For what value of $k$ does $|x - 5| = k - 3$ have exactly one solution?
- **A.** $0$
- **B.** $3$
- **C.** $5$
- **D.** $8$
answer: $3$
verify: {"kind":"solveLinear","equation":"k - 3 = 0","variable":"k"}
An absolute value equation has exactly one solution when the right side is 0, because only one number is 0 away from 5. So $k - 3 = 0$ and $k = 3$. (If $k - 3$ were positive there would be two solutions; if negative, none.)

If you chose A, you set $k$ itself to 0, which makes the right side $-3$ and gives no solution. If you chose C, you used the 5 inside the bars. If you chose D, you added $5 + 3$.
:::

:::try A wire piece of length $L$ inches is accepted when $|2L - 30| \le 4$. How many whole-number lengths are accepted?
- **A.** $4$
- **B.** $5$
- **C.** $9$
- **D.** $3$
answer: $5$
verify: {"kind":"evaluate","expr":"17 - 13 + 1"}
Sandwich: $-4 \le 2L - 30 \le 4$. Add 30: $26 \le 2L \le 34$. Divide by 2: $13 \le L \le 17$. The whole numbers are 13, 14, 15, 16, 17: five lengths.

If you chose A, you computed $17 - 13$ without counting both ends. If you chose C, you counted the whole numbers from 26 to 34 and forgot to divide by 2. If you chose D, you left out both ends.
:::

## Key takeaways
- Absolute value is distance from 0, so it is never negative. Work out the inside of the bars first.
- Equations: isolate the bars, then split into stuff $= k$ or stuff $= -k$. A negative $k$ means no solution; $k = 0$ means one.
- $|\text{stuff}| < k$ is a sandwich: $-k < \text{stuff} < k$.
- $|\text{stuff}| > k$ is two pieces: stuff $< -k$ or stuff $> k$.
- Dividing by a negative still flips the symbol.
- Tolerance: $|\text{actual} - \text{target}| \le \text{allowed error}$; the target is the midpoint of the range.
