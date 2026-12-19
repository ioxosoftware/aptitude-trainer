---
id: series-2
title: Series traps and harder patterns
unit: series
order: 2
minutes: 21
practice: series
---
The harder series questions combine two simple steps or hide the pattern one level down. This lesson covers those patterns, the traps the test sets, and how to use the answer choices to save time.

## Multiply-then-add patterns
Some series use **two operations on every step**: multiply by a number, then add (or subtract) a number. Example rule: "times 2, then plus 1."

Signs you're looking at one: the terms grow roughly like a multiplying series, but the ratios aren't exact. For example, $3, 7, 15, 31$: the ratios are a bit over 2 ($7 \div 3$, $15 \div 7$, ...), never exactly 2.

How to find the rule:
1. Guess the multiplier from the rough ratio (about 2 here, or about 3).
2. Multiply a term by it and see how far off you are from the next term. That gap is the "add" part.
3. Check the same rule on **every** step.

:::example What comes next? $3, 7, 15, 31, 63, \ ?$
The ratios are close to 2. Try $3 \times 2 = 6$; the next term is $7$, so add $1$.

Rule: $\times 2, +1$. Check: $7 \times 2 + 1 = 15$ ✓, $15 \times 2 + 1 = 31$ ✓, $31 \times 2 + 1 = 63$ ✓.

Next: $63 \times 2 + 1 = 127$.
:::

:::example What comes next? $1, 4, 13, 40, 121, \ ?$
The ratios settle toward 3 ($4$, then about $3.25$, $3.08$, $3.03$). Try $1 \times 3 = 3$; the next term is $4$, so add $1$.

Rule: $\times 3, +1$. Check: $4 \cdot 3 + 1 = 13$ ✓, $13 \cdot 3 + 1 = 40$ ✓, $40 \cdot 3 + 1 = 121$ ✓.

Next: $121 \times 3 + 1 = 363 + 1 = 364$.
:::

> **Trap:** The order matters. "$\times 2$, then $+1$" turns $3$ into $7$; "$+1$, then $\times 2$" turns $3$ into $8$. Test your rule on the actual numbers, in the order you wrote it.

:::try What comes next? $3, 5, 9, 17, 33, \ ?$
answer: $65$
verify: {"kind":"series","terms":[3,5,9,17,33]}
Rule: $\times 2, -1$. $3 \cdot 2 - 1 = 5$, $5 \cdot 2 - 1 = 9$, $9 \cdot 2 - 1 = 17$, $17 \cdot 2 - 1 = 33$. Next: $33 \cdot 2 - 1 = 65$.
:::

## When the differences double
Sometimes the differences aren't constant and don't grow by a fixed amount, but they **form a pattern of their own**. The most common one: the differences double.

:::example What comes next? $5, 6, 8, 12, 20, \ ?$
Differences: $+1, +2, +4, +8$. Each difference is double the one before.

Next difference: $+16$. Next term: $20 + 16 = 36$.
:::

This is often the same series as a multiply-then-add one, seen from a different angle. In $3, 7, 15, 31, 63$ the differences are $4, 8, 16, 32$, which double, and the next difference $64$ gives $63 + 64 = 127$, the same answer as "$\times 2, +1$." Use whichever view you spot first.

The differences can follow any of the patterns from the toolkit: going up by 1 ($1, 2, 3, 4$), doubling, or even being the squares ($1, 4, 9, 16$).

They can also **triple**, which makes the series take off fast:

:::example What comes next? $2, 3, 6, 15, 42, \ ?$
Differences: $+1, +3, +9, +27$. Each is 3 times the one before.

Next difference: $27 \times 3 = 81$. Next term: $42 + 81 = 123$.

Same series, other view: each term is $\times 3, -3$. Check: $2 \cdot 3 - 3 = 3$ ✓, $3 \cdot 3 - 3 = 6$ ✓, $6 \cdot 3 - 3 = 15$ ✓, $15 \cdot 3 - 3 = 42$ ✓, and $42 \cdot 3 - 3 = 123$ ✓.
:::

:::try What comes next? $4, 5, 7, 11, 19, \ ?$
answer: $35$
verify: {"kind":"series","terms":[4,5,7,11,19]}
Differences: $1, 2, 4, 8$. They double, so the next is $16$: $19 + 16 = 35$.
:::

:::try What comes next? $2, 3, 7, 16, 32, \ ?$
answer: $57$
verify: {"kind":"series","terms":[2,3,7,16,32]}
Differences: $1, 4, 9, 16$. These are the squares $1^2, 2^2, 3^2, 4^2$, so the next is $5^2 = 25$: $32 + 25 = 57$.
:::

## Check the pattern against every term
The most common trap: a rule that fits the **first few** terms but breaks later. Test writers build series like this on purpose, and the trap answer is in the choices.

:::example What comes next? $2, 4, 8, 14, 22, \ ?$
First look: $2, 4, 8$ looks like doubling. But $8 \times 2 = 16$, not $14$. Doubling is wrong.

Differences instead: $+2, +4, +6, +8$. They go up by 2 every time, and this rule fits every term.

Next difference: $+10$. Next term: $22 + 10 = 32$.

The trap answer would be $44$ (doubling $22$).
:::

> **Trap:** Never stop at the first rule that fits two or three terms. Check it on the **last** step too, since that is where a wrong rule usually breaks.

:::example What comes next? $1, 2, 4, 7, 11, \ ?$
First look: $1, 2, 4$ doubles. Test it on the next step: $4 \times 2 = 8$, but the next term is $7$. Doubling is out, and so is the trap answer $22$.

Differences: $+1, +2, +3, +4$. They go up by 1 every time, and this rule fits all five terms.

Next difference: $+5$. Next term: $11 + 5 = 16$.
:::

:::try What comes next? $1, 3, 9, 19, 33, \ ?$
answer: $51$
verify: {"kind":"series","terms":[1,3,9,19,33]}
$1, 3, 9$ looks like $\times 3$, but $9 \times 3 = 27$, not $19$. Differences: $2, 6, 10, 14$, going up by 4. Next difference $18$: $33 + 18 = 51$.
:::

## The "?" in the middle of a series
Sometimes the missing number isn't at the end. Then:
1. Find the rule from the terms you **can** see next to each other.
2. Fill in the gap.
3. Check that the number you filled in leads correctly to the term **after** it.

:::example Fill in the blank: $3, 8, \ ?, 18, 23$
Visible steps: $3 \to 8$ is $+5$ and $18 \to 23$ is $+5$.

Fill in: $8 + 5 = 13$. Check: $13 + 5 = 18$ ✓.
:::

:::example Fill in the blank: $5, 9, \ ?, 33, 65$
$33 \to 65$: $33 \times 2 = 66$, so it's $\times 2, -1$. Check $5 \times 2 - 1 = 9$ ✓.

Fill in: $9 \times 2 - 1 = 17$. Check: $17 \times 2 - 1 = 33$ ✓.
:::

> **Tip:** With a gap in the middle, the differences around the "?" are both unknown. Use the differences you can see at the start and end to predict them, then make sure the two unknown steps fit together.

:::try Fill in the blank: $7, 11, \ ?, 25, 35$
answer: $17$
verify: {"kind":"evaluate","expr":"11 + 6"}
The visible differences are $+4$ (from 7 to 11) and $+10$ (from 25 to 35). Differences going up by 2 would be $4, 6, 8, 10$. So the blank is $11 + 6 = 17$, and $17 + 8 = 25$ ✓.
:::

## Eliminating answer choices
You have four choices, and some can be ruled out without finding the rule. That's useful when you're stuck or short on time.

Quick checks:
- **Odd or even.** If every term is odd (like in a $\times 2, +1$ series), an even choice is wrong.
- **Direction and size.** If the series is growing fast, the next term should be well past the last one. A choice smaller than the last term of an increasing series is out.
- **Sign.** If the signs alternate, the next term's sign is predictable.
- **Plug in.** Put a choice at the end of the series and see if the differences still make a pattern.

:::example What comes next? $3, 7, 15, 31, 63$: A) $94$ B) $125$ C) $127$ D) $128$
Every term is odd, so the even choices $94$ and $128$ are out.

The differences are $4, 8, 16, 32$. For $125$ the next difference would be $62$; for $127$ it would be $64$. Doubling gives $64$.

Answer: C) $127$.
:::

> **Tip:** Give a series question about 90 seconds at most. If no rule has appeared, eliminate what you can, guess, and move on. There's no penalty for a wrong answer.

:::try What comes next? $3, 8, 15, 24, 35$: A) $46$ B) $48$ C) $50$ D) $70$
answer: $48$
verify: {"kind":"series","terms":[3,8,15,24,35]}
Differences: $5, 7, 9, 11$, so the next is $13$: $35 + 13 = 48$ (choice B). These are also $1 \cdot 3, 2 \cdot 4, 3 \cdot 5, 4 \cdot 6, 5 \cdot 7$, and $6 \cdot 8 = 48$. Choice D, $70$, is the "doubling" trap. Odd/even doesn't help here, since the terms alternate odd and even.
:::

## Common mistakes
1. **Committing to a rule from the first three terms.** $2, 4, 8, 14$: doubling fits $2, 4, 8$ but not $14$. Check every step.
2. **Writing the two operations in the wrong order.** For $3, 7, 15$: "$\times 2, +1$" works; "$+1, \times 2$" gives $8$, not $7$.
3. **Checking only one side of a gap.** In $5, 9, \ ?, 33, 65$, the number $17$ must come from $9$ **and** lead to $33$. A guess like $13$ (adding $4$ again) fails on the far side: $13 \times 2 - 1 = 25$, not $33$.
4. **Arithmetic slips on big numbers.** Break them up: $121 \times 3 = 300 + 60 + 3 = 363$.
5. **Spending too long.** If no rule appears in about 90 seconds, eliminate by odd/even, size and sign, then guess.

## Test-level practice
:::try What number comes next? $4, 10, 28, 82, \ ?$
- **A.** $162$
- **B.** $240$
- **C.** $244$
- **D.** $246$
answer: $244$
verify: {"kind":"series","terms":[4,10,28,82]}
Ratios are a bit under $3$. Try $\times 3$: $4 \cdot 3 = 12$, and the next term is $10$, so subtract $2$. Rule: $\times 3, -2$. Check: $10 \cdot 3 - 2 = 28$ ✓, $28 \cdot 3 - 2 = 82$ ✓. Next: $82 \cdot 3 - 2 = 246 - 2 = 244$ (**C**).

Other view: differences $6, 18, 54$ triple, so the next is $162$, and $82 + 162 = 244$. If you chose A, you gave that difference instead of the term. If you chose D, you forgot the $-2$.
:::

:::try Which number goes in the blank? $3, 4, 7, \ ?, 19, 28$
- **A.** $10$
- **B.** $11$
- **C.** $12$
- **D.** $13$
answer: $12$
verify: {"kind":"evaluate","expr":"7 + 5"}
Visible differences: $4 - 3 = 1$, $7 - 4 = 3$, and at the end $28 - 19 = 9$. Odd numbers going up by $2$: $1, 3, 5, 7, 9$. So the blank is $7 + 5 = 12$, and check the far side: $12 + 7 = 19$ ✓ (**C**).

If you chose A, you assumed the difference stays $3$; then $10 \to 19$ would be $+9$, which breaks the pattern.
:::

:::try What number comes next? $5, 6, 10, 19, 35, \ ?$
- **A.** $51$
- **B.** $67$
- **C.** $60$
- **D.** $70$
answer: $60$
verify: {"kind":"series","terms":[5,6,10,19,35]}
Differences: $1, 4, 9, 16$. These are the squares $1^2, 2^2, 3^2, 4^2$, so the next difference is $5^2 = 25$: $35 + 25 = 60$ (**C**).

If you chose A, you repeated the last difference ($+16$). If you chose B, you doubled the last difference ($16 \to 32$) instead of continuing the squares. If you chose D, you doubled $35$.
:::

:::try What number comes next? $1, -1, 5, -13, 41, \ ?$
- **A.** $-121$
- **B.** $121$
- **C.** $-123$
- **D.** $125$
answer: $-121$
verify: {"kind":"series","terms":[1,-1,5,-13,41]}
Signs alternate, so the multiplier is negative, and the next term must be negative: B and D are out.

Sizes grow by about $3$ each time. Try $\times(-3)$: $1 \cdot (-3) = -3$, and the next term is $-1$, so add $2$. Rule: $\times(-3), +2$. Check: $-1 \cdot (-3) + 2 = 5$ ✓, $5 \cdot (-3) + 2 = -13$ ✓, $-13 \cdot (-3) + 2 = 41$ ✓.

Next: $41 \cdot (-3) + 2 = -123 + 2 = -121$ (**A**). If you chose C, you forgot the $+2$.
:::

## Key takeaways
- Multiply-then-add: guess the multiplier from the rough ratio, then find what's added. Check it on every step.
- If the differences aren't steady, look for a pattern in the differences: doubling, going up by 1, or squares.
- A rule must fit **every** term. Check the last step before you commit.
- For a "?" in the middle, use the visible neighbors to find the rule, then check the filled-in number against the term after it.
- Odd/even, size and sign can eliminate choices fast. Never spend more than about 90 seconds on one series.
