---
id: linear-3
title: Inequalities
unit: linear
order: 3
minutes: 25
practice: linear
---
An inequality is like an equation, except the answer is a whole range of numbers instead of one. You solve it almost exactly the same way, with one extra rule.

## What an inequality says
An **inequality** compares two amounts that may not be equal. There are four symbols:

| Symbol | Read as | Example | Numbers that work |
| --- | --- | --- | --- |
| $<$ | is less than | $x < 3$ | 2, 0, $-5$ (not 3) |
| $>$ | is greater than | $x > 3$ | 4, 10, 3.5 (not 3) |
| $\le$ | is less than or equal to | $x \le 3$ | 3, 2, 0, $-5$ |
| $\ge$ | is greater than or equal to | $x \ge 3$ | 3, 4, 10 |

> **Tip:** The symbol is a mouth that opens toward the bigger amount. In $2 < 7$, the wide side faces the 7.

The **solution** of an inequality is every number that makes it true. On a number line, $x > 3$ is drawn as an open circle at 3 (3 itself is not included) with an arrow to the right. For $x \ge 3$ the circle is filled in, because 3 is included.

The same fact can be written two ways. $x > 4$ and $4 < x$ mean exactly the same thing: $x$ is bigger than 4. Answer choices sometimes use the second form, so read them carefully.

:::example Read and test the inequality $-2 \ge x$
Read it from $x$'s point of view. The wide side of $\ge$ faces the $-2$, so $-2$ is the bigger (or equal) amount: $x$ is at most $-2$. Turned around, it is

$$x \le -2$$

On a number line: a **filled** circle at $-2$ (it is included) and an arrow pointing **left**, toward the smaller numbers.

Test some numbers in the original:
- $x = -5$: is $-2 \ge -5$? Yes, $-2$ is to the right of $-5$. A solution. ✓
- $x = -2$: is $-2 \ge -2$? Yes, "or equal." A solution. ✓
- $x = 0$: is $-2 \ge 0$? No. ✗

Careful with negatives: $-5$ is *less* than $-2$, even though 5 is bigger than 2. On the number line, farther left is always smaller.
:::

When you turn an inequality around, the symbol turns with it: $3 > x$ becomes $x < 3$. Both sides swap places, so the mouth still opens toward the same number.

:::try A number line shows an open circle at 2 with the arrow pointing right. Write the inequality.
answer: $x > 2$
verify: {"kind":"inequality","inequality":"x > 2"}
Open circle: 2 itself is not included, so no "or equal." Arrow to the right: bigger numbers. So $x > 2$ (or, written the other way, $2 < x$).
:::

## Solving an inequality
Solve an inequality exactly like an equation: add, subtract, multiply or divide both sides by the same number to get $x$ alone. The symbol stays the same, with one exception covered in the next section.

:::example Solve $3x - 5 \le 13$
Add 5 to both sides:

$$3x \le 18$$

Divide both sides by 3 (a positive number, so the symbol stays):

$$x \le 6$$

Check with a number in the range, like $x = 0$: $3(0) - 5 = -5$, and $-5 \le 13$ is true. ✓
:::

:::try Solve $4x + 3 < 23$
answer: $x < 5$
verify: {"kind":"inequality","inequality":"4x + 3 < 23"}
Subtract 3: $4x < 20$. Divide by 4: $x < 5$.
:::

Distributing and fractions work exactly as they do in equations. As long as every multiplication or division is by a positive number, the symbol never changes.

:::example Solve $2(x + 3) - 1 > 11$
Distribute the 2:

$$2x + 6 - 1 > 11$$

Combine $6 - 1$:

$$2x + 5 > 11$$

Subtract 5:

$$2x > 6$$

Divide by positive 2 (no flip):

$$x > 3$$

Check inside the range with $x = 4$: $2(7) - 1 = 13$, and $13 > 11$ ✓. Check the edge, $x = 3$: $2(6) - 1 = 11$, and $11 > 11$ is false, which is why 3 itself is not included.
:::

:::try Solve $\frac{x}{2} - 1 \ge 3$
answer: $x \ge 8$
verify: {"kind":"inequality","inequality":"x/2 - 1 >= 3"}
Add 1: $\frac{x}{2} \ge 4$. Multiply both sides by positive 2 (no flip): $x \ge 8$. Check $x = 10$: $5 - 1 = 4 \ge 3$. ✓
:::

> **Tip:** To check an inequality answer, test one number inside your range and one outside it. The inside number should make the original true; the outside number should make it false.

## The flip rule
**When you multiply or divide both sides by a negative number, flip the inequality symbol.** $<$ becomes $>$, $\le$ becomes $\ge$, and so on.

Why: multiplying by a negative reverses the order of numbers. We know $2 < 5$. Multiply both by $-1$ and you get $-2$ and $-5$. But $-2$ is *bigger* than $-5$, so now it's $-2 > -5$. The symbol had to turn around to stay true.

:::example Solve $7 - 2x > 15$
Subtract 7 from both sides:

$$-2x > 8$$

Divide both sides by $-2$. This is dividing by a negative, so flip $>$ to $<$:

$$x < -4$$

Check with $x = -5$ (inside the range): $7 - 2(-5) = 7 + 10 = 17$, and $17 > 15$ is true. ✓
:::

Here is why the flip happens. The left side, $7 - 2x$, is a line that goes *down* as $x$ grows, so it is above 15 only to the **left** of where it crosses, at $x = -4$. Drag $m$ (the number in front of $x$) to a positive value and watch the part above the dashed line switch to the right side. That switch is the flip.

:::graph Why dividing by a negative flips the symbol
y = mx + 7; label=Left side
y = 15; dashed; label=Right side
m = -2; range=-4..4; step=1
window: -10..10, 5..25
:::

:::try Solve $-5x + 2 \ge 17$
answer: $x \le -3$
verify: {"kind":"inequality","inequality":"-5x + 2 >= 17"}
Subtract 2: $-5x \ge 15$. Divide by $-5$ and flip: $x \le -3$.
:::

> **Trap:** Flip only when you multiply or divide by a **negative**. Do not flip when you add or subtract a negative, or when a negative number is simply sitting on the other side. In $3x > -12$, dividing by positive 3 gives $x > -4$ with no flip.

With $x$ on both sides, you can often avoid dividing by a negative at all: move the $x$ terms to whichever side keeps the $x$ coefficient positive.

:::try Solve $2x + 9 > 5x - 3$
answer: $x < 4$
verify: {"kind":"inequality","inequality":"2x + 9 > 5x - 3"}
Subtract $2x$ from both sides (keeping the $x$ term positive on the right): $9 > 3x - 3$. Add 3: $12 > 3x$. Divide by 3: $4 > x$, which is the same as $x < 4$.
:::

## Compound inequalities
A **compound inequality** squeezes $x$ between two values, like $-2 < x \le 4$. It means $x$ is greater than $-2$ **and** at most 4.

To solve one, do each step to **all three parts** at once. The goal is $x$ alone in the middle.

:::example Solve $-3 < 2x + 1 \le 9$
Subtract 1 from all three parts:

$$-4 < 2x \le 8$$

Divide all three parts by 2:

$$-2 < x \le 4$$
:::

The flip rule still applies. If you divide by a negative, both symbols flip.

:::example Solve $-1 < 5 - 2x < 7$
Subtract 5 from all three parts:

$$-6 < -2x < 2$$

Divide all three parts by $-2$ and flip both symbols:

$$3 > x > -1$$

Rewrite with the smaller number on the left, which is how answer choices are usually written:

$$-1 < x < 3$$
:::

:::try Solve $1 \le 3x - 2 < 10$
answer: $1 \le x < 4$
Add 2 to all three parts: $3 \le 3x < 12$. Divide all three by 3: $1 \le x < 4$.
:::

> **Tip:** Questions often ask "how many **integers** satisfy…?" Integers are whole numbers, including negatives and zero. For $-2 < x \le 4$, list them: $-1, 0, 1, 2, 3, 4$, which is 6 integers. The $-2$ is left out because the symbol is $<$, not $\le$. Check each end separately.

## Inequality word problems
Some words signal an inequality instead of an equation:

| Words | Symbol |
| --- | --- |
| at most, no more than, maximum, cannot exceed | $\le$ |
| at least, no less than, minimum | $\ge$ |
| more than, over | $>$ |
| less than, under, fewer than | $<$ |

:::example An elevator can carry at most 2,000 pounds. The operator weighs 200 pounds and each crate weighs 75 pounds. What is the greatest number of crates the elevator can carry along with the operator?
Let $c$ = the number of crates. "At most" means $\le$:

$$200 + 75c \le 2000$$

Subtract 200:

$$75c \le 1800$$

Divide by 75:

$$c \le 24$$

The greatest number is 24 crates.
:::

> **Tip:** If the division doesn't come out even, round in the direction the question allows. For "greatest number of items," $c \le 22.5$ means 22, because 23 would go over the limit. For "least number," round up.

:::example A technician earns a \$300 weekly base plus \$45 for each service call. What is the least number of calls she must make to earn at least \$1,000 in a week?
Let $n$ = the number of calls. "At least" means $\ge$:

$$300 + 45n \ge 1000$$

Subtract 300:

$$45n \ge 700$$

Divide by 45:

$$n \ge 15\tfrac{5}{9}$$

She can't make part of a call, and 15 calls is not enough ($300 + 675 = 975$). So round **up**: the least number is 16. Check: $300 + 45 \times 16 = 300 + 720 = 1020$, which is at least 1,000. ✓
:::

:::try A crew has a \$500 budget. They already spent \$140. Spools of wire cost \$40 each. What is the greatest number of spools they can buy?
answer: $9$
verify: {"kind":"evaluate","expr":"(500 - 140)/40"}
$140 + 40s \le 500$. Subtract 140: $40s \le 360$. Divide by 40: $s \le 9$. They can buy at most 9 spools.
:::

## Common mistakes
- **Flipping when you shouldn't.** For $3x > -12$, wrong: $x < -4$. Right: you divide by *positive* 3, so no flip: $x > -4$. The negative on the other side doesn't matter.
- **Forgetting to flip.** For $-2x < 6$, wrong: $x < -3$. Right: dividing by $-2$ flips the symbol: $x > -3$. Test $x = 0$: $0 < 6$ is true, and $0$ is in $x > -3$. ✓
- **Doing a step to only two parts of a compound inequality.** For $-3 < 2x + 1 < 5$, wrong: $-3 < 2x < 4$. Right: subtract 1 from all three parts: $-4 < 2x < 4$, so $-2 < x < 2$.
- **Rounding the wrong way.** With $n \ge 15.6$ for "least number," wrong: 15 (too few). Right: 16. With $c \le 22.5$ for "greatest number," wrong: 23 (over the limit). Right: 22.
- **Misreading a reversed answer.** $4 < x$ means $x$ is *greater* than 4. Read it as $x > 4$, not $x < 4$.

## Test-level practice
Each of these has a trap answer that comes from one of the common mistakes. Solve first, then test a number from your answer in the original.

:::try Solve $3 - 2(x + 4) \ge 5x + 9$
- **A.** $x \le \frac{2}{7}$
- **B.** $x \ge -2$
- **C.** $x \le -2$
- **D.** $x \ge \frac{2}{7}$
answer: $x \le -2$
verify: {"kind":"inequality","inequality":"3 - 2(x + 4) >= 5x + 9"}
Distribute: $3 - 2x - 8 \ge 5x + 9$, so $-2x - 5 \ge 5x + 9$. Move the $x$ terms to the right to keep them positive: add $2x$ to both sides, $-5 \ge 7x + 9$. Subtract 9: $-14 \ge 7x$. Divide by positive 7: $-2 \ge x$, which is $x \le -2$. Check $x = -3$: left $3 - 2(1) = 1$, right $-15 + 9 = -6$, and $1 \ge -6$. ✓

If you chose B, you moved the $x$ terms to the left ($-7x \ge 14$) and forgot to flip when dividing by $-7$. If you chose A, you wrote $-2(x + 4)$ as $-2x + 8$.
:::

:::try Solve $\frac{5 - 3x}{4} < -1$
- **A.** $x < -3$
- **B.** $x < 3$
- **C.** $x > 2$
- **D.** $x > 3$
answer: $x > 3$
verify: {"kind":"inequality","inequality":"(5 - 3x)/4 < -1"}
Multiply both sides by positive 4 (no flip): $5 - 3x < -4$. Subtract 5: $-3x < -9$. Divide by $-3$ and **flip**: $x > 3$. Check $x = 4$: $\frac{5 - 12}{4} = -\frac{7}{4}$, and $-\frac{7}{4} < -1$. ✓

If you chose B, you forgot to flip when dividing by $-3$. If you chose C, you didn't multiply the $-1$ by 4 ($5 - 3x < -1$ gives $x > 2$).
:::

:::try How many integers satisfy $-7 \le 1 - 4x < 9$?
- **A.** $3$
- **B.** $4$
- **C.** $5$
- **D.** $6$
answer: $4$
verify: {"kind":"evaluate","expr":"2 - (-2)"}
Subtract 1 from all three parts: $-8 \le -4x < 8$. Divide all three by $-4$ and flip both symbols: $2 \ge x > -2$. Written smallest first: $-2 < x \le 2$. The integers are $-1, 0, 1, 2$: four of them.

If you chose C, you included $-2$. After the flip, the "or equal" belongs to the 2 end, not the $-2$ end. Check $x = -2$: $1 - 4(-2) = 9$, and $9 < 9$ is false.
:::

:::try Ana has \$230 saved and adds \$45 each week. What is the least number of whole weeks until she has more than \$1,000?
- **A.** $17$
- **B.** $18$
- **C.** $22$
- **D.** $23$
answer: $18$
verify: {"kind":"evaluate","expr":"ceil((1000 - 230)/45)"}
$230 + 45w > 1000$. Subtract 230: $45w > 770$. Divide by 45: $w > 17\frac{1}{9}$. Weeks are whole, so round **up**: 18. Check: after 17 weeks she has $230 + 765 = 995$ (not enough); after 18 weeks, $230 + 810 = 1040$. ✓

If you chose A, you rounded down. If you chose D, you ignored the \$230 she already had ($1000 \div 45 \approx 22.2$, rounded up). If you chose C, you ignored the \$230 and rounded down.
:::

## Key takeaways
- Solve inequalities like equations: same moves on both sides.
- **Flip the symbol when you multiply or divide by a negative.** Never otherwise.
- $x > 4$ and $4 < x$ say the same thing. Read answer choices in both directions.
- For a compound inequality, do every step to all three parts. When counting integers, check whether each end is included.
- "At most" means $\le$; "at least" means $\ge$. Round whole-item answers in the direction the limit allows.
