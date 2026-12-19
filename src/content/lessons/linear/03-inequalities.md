---
id: linear-3
title: Inequalities
unit: linear
order: 3
minutes: 13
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

:::try A crew has a \$500 budget. They already spent \$140. Spools of wire cost \$40 each. What is the greatest number of spools they can buy?
answer: $9$
verify: {"kind":"evaluate","expr":"(500 - 140)/40"}
$140 + 40s \le 500$. Subtract 140: $40s \le 360$. Divide by 40: $s \le 9$. They can buy at most 9 spools.
:::

## Key takeaways
- Solve inequalities like equations: same moves on both sides.
- **Flip the symbol when you multiply or divide by a negative.** Never otherwise.
- $x > 4$ and $4 < x$ say the same thing. Read answer choices in both directions.
- For a compound inequality, do every step to all three parts.
- "At most" means $\le$; "at least" means $\ge$. Round whole-item answers in the direction the limit allows.
