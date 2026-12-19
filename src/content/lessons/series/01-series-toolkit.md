---
id: series-1
title: Number series: the toolkit
unit: series
order: 1
minutes: 24
practice: series
---
A number series question shows a list of numbers and asks what comes next. There are only a handful of patterns the test uses, and a fixed order of checks finds almost all of them in under a minute.

## How to attack a series
A **series** (or sequence) is a list of numbers made by a rule. Each number is a **term**. Your job is to find the rule and apply it once more.

The rule has to work for **every** step in the list, not just the first two or three. If it fails anywhere, it is the wrong rule.

Check for patterns in this order. The early checks are the most common and the quickest:

1. **Differences.** Write the gap between each pair of neighbors under the list. Are the gaps all the same? Do the gaps themselves follow a pattern?
2. **Ratios.** Does each term equal the one before times (or divided by) the same number?
3. **Two patterns at once.** Do the steps alternate (like $\times 2$, then $+3$)? Or are two separate series woven together (1st, 3rd, 5th terms vs. 2nd, 4th, 6th)?
4. **Special families.** Squares, cubes, primes, or each term being the sum of the two before.

> **Tip:** Always write the differences down on scratch paper, small, under the gaps. Seeing them in a row is what makes the pattern jump out. Doing it in your head is where mistakes happen.

Here is the checklist run on one series from start to finish, including the checks that fail. Most of the skill is ruling things out quickly.

:::example What comes next? $3, 9, 6, 18, 15, \ ?$
**Check 1, differences.** $+6, -3, +12, -3$. Not equal, and they don't grow steadily (they jump up and down). Move on.

**Check 2, ratios.** $9 \div 3 = 3$, but $6 \div 9 = \frac{2}{3}$. Not the same. Move on.

**Check 3, two patterns.** The numbers go up, down, up, down, so look at each step on its own:

$$3 \xrightarrow{\times 3} 9 \xrightarrow{-3} 6 \xrightarrow{\times 3} 18 \xrightarrow{-3} 15$$

The steps take turns: $\times 3$, then $-3$. The last step shown was $-3$, so the next is $\times 3$:

$$15 \times 3 = 45$$

Check every step once more: $3 \cdot 3 = 9$ ✓, $9 - 3 = 6$ ✓, $6 \cdot 3 = 18$ ✓, $18 - 3 = 15$ ✓. The rule fits all of them, so the answer is $45$.
:::

> **Tip:** Budget about a minute. Checks 1 and 2 take only a few seconds each, so always do them first, even when you suspect something fancier.

:::try What comes next? $80, 40, 44, 22, 26, \ ?$
answer: $13$
verify: {"kind":"series","terms":[80,40,44,22,26]}
Differences ($-40, +4, -22, +4$) and ratios aren't steady, and the terms zigzag. Step by step: $\div 2$, $+4$, $\div 2$, $+4$. The last step was $+4$, so next is $\div 2$: $26 \div 2 = 13$.
:::

## Differences: adding and subtracting
The **difference** between two neighbors is the later term minus the earlier one. A negative difference means the series is going down.

**Same difference every time:** the rule is "add that number" (an **arithmetic** series).

:::example What comes next? $4, 9, 14, 19, 24, \ ?$
Differences: $+5, +5, +5, +5$.

Next: $24 + 5 = 29$.
:::

**Differences that change steadily:** if the differences are not equal, look at the differences of the differences (the **second differences**). If those are constant, you have found the rule.

:::example What comes next? $3, 5, 9, 15, 23, \ ?$
First differences: $+2, +4, +6, +8$.

Those go up by 2 each time, so the next difference is $+10$.

Next: $23 + 10 = 33$.
:::

A series going **down** works the same way; the differences are just negative. $50, 44, 39, 35, 32$ has differences $-6, -5, -4, -3$, which go up by $1$ each time, so the next difference is $-2$ and the next term is $30$.

:::try What comes next? $1, 4, 11, 22, 37, \ ?$
answer: $56$
verify: {"kind":"series","terms":[1,4,11,22,37]}
Differences: $+3, +7, +11, +15$. Those go up by $4$ each time, so the next difference is $+19$: $37 + 19 = 56$.
:::

## Ratios: multiplying and dividing
If the numbers grow (or shrink) faster and faster, check whether each term is the previous one **times** a fixed number, called the **ratio**. To find it, divide a term by the one before it. This is a **geometric** series.

:::example What comes next? $3, 6, 12, 24, 48, \ ?$
$6 \div 3 = 2$, $12 \div 6 = 2$, and so on. The rule is $\times 2$.

Next: $48 \times 2 = 96$.
:::

A ratio smaller than 1 means dividing: $729, 243, 81, 27, 9$ is $\div 3$ each time, so next is $3$.

The ratio doesn't have to be a whole number. If the terms grow by "half again" each time, the ratio is $1.5$, or $\frac{3}{2}$.

:::example What comes next? $16, 24, 36, 54, \ ?$
Differences: $8, 12, 18$. Not steady, and not growing by a fixed amount ($+4$, then $+6$).

Ratios: $24 \div 16 = 1.5$, $36 \div 24 = 1.5$, $54 \div 36 = 1.5$. The rule is $\times 1.5$.

Next: $54 \times 1.5 = 54 + 27 = 81$. (Multiplying by 1.5 is adding half: half of 54 is 27.)
:::

A **negative** ratio makes the signs alternate:

:::example What comes next? $1, -2, 4, -8, 16, \ ?$
Each term is the one before times $-2$: $1 \cdot (-2) = -2$, $-2 \cdot (-2) = 4$, and so on.

Next: $16 \cdot (-2) = -32$.
:::

> **Tip:** Signs flipping back and forth almost always means multiplying by a negative number.

:::try What comes next? $4, 12, 36, 108, \ ?$
answer: $324$
verify: {"kind":"series","terms":[4,12,36,108]}
$12 \div 4 = 3$, $36 \div 12 = 3$, $108 \div 36 = 3$. The rule is $\times 3$: $108 \times 3 = 324$ (think $100 \times 3 = 300$, plus $8 \times 3 = 24$).
:::

## Two patterns at once
If neither differences nor ratios are steady, the series may be using **two rules**.

**Alternating operations.** The steps take turns, like $\times 2$, then $+3$, then $\times 2$, then $+3$. Write the step under each gap and look for a repeating pair.

:::example What comes next? $1, 2, 5, 10, 13, 26, \ ?$
Steps: $1 \to 2$ is $\times 2$. $2 \to 5$ is $+3$. $5 \to 10$ is $\times 2$. $10 \to 13$ is $+3$. $13 \to 26$ is $\times 2$.

The next step is $+3$: $26 + 3 = 29$.
:::

**Interleaved series.** Two separate series take turns: the 1st, 3rd, 5th terms make one series and the 2nd, 4th, 6th make another. A clue is that the numbers jump up and down, or big and small numbers alternate.

:::example What comes next? $2, 20, 4, 17, 6, 14, \ ?$
Odd positions (1st, 3rd, 5th): $2, 4, 6$. That's $+2$.

Even positions (2nd, 4th, 6th): $20, 17, 14$. That's $-3$.

The missing term is the 7th, an odd position, so it continues $2, 4, 6$: next is $8$.
:::

> **Tip:** Count which position the "?" is in. For an interleaved series, you only need the rule of the series that the "?" belongs to.

:::try What comes next? $4, 8, 5, 10, 7, 14, \ ?$
answer: $11$
verify: {"kind":"series","terms":[4,8,5,10,7,14]}
Steps alternate: $\times 2$, $-3$, $\times 2$, $-3$, $\times 2$. The next step is $-3$: $14 - 3 = 11$. (The trap answer is $28$, which doubles twice in a row.)
:::

:::try What comes next? $5, 30, 7, 25, 9, 20, \ ?$
answer: $11$
verify: {"kind":"series","terms":[5,30,7,25,9,20]}
Two series: $5, 7, 9$ (adding 2) and $30, 25, 20$ (subtracting 5). The 7th term belongs to the first one: $11$.
:::

## Special number families
Some series are well-known lists of numbers. Learn to recognize them on sight:

| Family | Rule | Starts |
| --- | --- | --- |
| Squares | $n^2$ | $1, 4, 9, 16, 25, 36, 49, 64$ |
| Cubes | $n^3$ | $1, 8, 27, 64, 125, 216$ |
| Primes | only divisible by 1 and itself | $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$ |
| Fibonacci-like | add the two terms before | $1, 1, 2, 3, 5, 8, 13, 21$ |
| Rectangles $n(n+1)$ | $1 \cdot 2, 2 \cdot 3, 3 \cdot 4, \ldots$ | $2, 6, 12, 20, 30, 42$ |

A **prime** is a whole number greater than 1 whose only factors are 1 and itself. (1 is not prime.)

**Fibonacci-like** series don't need to start with $1, 1$. Any two starting numbers work, as long as every later term is the sum of the two terms before it.

:::example What comes next? $3, 4, 7, 11, 18, 29, \ ?$
Check: $3 + 4 = 7$, $4 + 7 = 11$, $7 + 11 = 18$, $11 + 18 = 29$. Each term is the sum of the two before.

Next: $18 + 29 = 47$.
:::

> **Tip:** Squares also show up as differences: $1, 4, 9, 16$ has differences $3, 5, 7$ (the odd numbers). So the differences check from step 1 finds squares too.

:::try What comes next? $1, 4, 5, 9, 14, 23, \ ?$
answer: $37$
verify: {"kind":"series","terms":[1,4,5,9,14,23]}
Each term is the sum of the two before it: $1 + 4 = 5$, $4 + 5 = 9$, $5 + 9 = 14$, $9 + 14 = 23$. Next: $14 + 23 = 37$.
:::

Harder questions use a family **with a twist**: each term is a square or cube plus or minus a small number. If the terms sit just above or below the squares or cubes, write the family underneath and compare.

:::example What comes next? $0, 7, 26, 63, 124, \ ?$
Write the cubes underneath: $1, 8, 27, 64, 125$.

Each term is exactly $1$ less than a cube: $n^3 - 1$.

The next cube is $6^3 = 216$, so the next term is $215$.
:::

> **Tip:** The differences here ($7, 19, 37, 61$) don't settle until the third level, which is slow. When terms grow fast but not by a fixed ratio, compare them to the squares or cubes first.

:::try What comes next? $2, 9, 28, 65, 126, \ ?$
answer: $217$
verify: {"kind":"series","terms":[2,9,28,65,126]}
Compare with the cubes $1, 8, 27, 64, 125$: each term is one **more** than a cube, $n^3 + 1$. Next: $6^3 + 1 = 216 + 1 = 217$.
:::

:::try What comes next? $7, 11, 13, 17, 19, \ ?$
answer: $23$
verify: {"kind":"series","terms":[7,11,13,17,19]}
These are consecutive primes. The next prime after 19 is 23 (20, 21 and 22 all have other factors).
:::

## Common mistakes
1. **Subtracting backwards.** The difference is later minus earlier. For $20, 17, 14$ the differences are $-3$, not $+3$; get this wrong and you'll predict $17$ instead of $11$.
2. **Continuing the wrong strand.** In $2, 20, 4, 17, 6, 14, \ ?$ the "?" is the 7th term, so it follows $2, 4, 6$ (answer $8$), not $20, 17, 14$ (which would give $11$).
3. **Breaking the rhythm of alternating steps.** In $\times 2, +3, \times 2, +3$, if the last step shown was $\times 2$, the next one is $+3$. Doing the same step twice is the classic trap answer.
4. **Trusting the first two or three terms.** $2, 4, 8$ might be doubling, or differences $+2, +4, +6$ (next $14$). Only the full list decides.
5. **Prime slips.** $1$ is not prime, and odd numbers like $9$, $15$, $21$, $25$, $27$ are not prime. After $23$ comes $29$.

## Test-level practice
:::try What number comes next? $7, 10, 16, 25, 37, \ ?$
- **A.** $49$
- **B.** $50$
- **C.** $52$
- **D.** $74$
answer: $52$
verify: {"kind":"series","terms":[7,10,16,25,37]}
Differences: $3, 6, 9, 12$. They go up by $3$, so the next difference is $15$: $37 + 15 = 52$ (**C**).

If you chose A, you repeated the last difference ($+12$). If you chose D, you doubled $37$; check doubling on the first step: $7 \times 2 = 14$, not $10$.
:::

:::try What number comes next? $64, 2, 32, 5, 16, 8, \ ?$
- **A.** $4$
- **B.** $8$
- **C.** $11$
- **D.** $12$
answer: $8$
verify: {"kind":"series","terms":[64,2,32,5,16,8]}
Big and small numbers alternate, so split it. Odd positions: $64, 32, 16$ (halving). Even positions: $2, 5, 8$ (adding $3$). The "?" is the 7th term, an odd position: $16 \div 2 = 8$ (**B**).

If you chose C, you continued the even strand. If you chose A, you halved $8$, the last number shown, instead of $16$.
:::

:::try What number comes next? $2, 5, 11, 23, 47, \ ?$
- **A.** $71$
- **B.** $94$
- **C.** $95$
- **D.** $96$
answer: $95$
verify: {"kind":"series","terms":[2,5,11,23,47]}
Each term is about double the one before. Rule: $\times 2, +1$. Check every step: $2 \cdot 2 + 1 = 5$, $5 \cdot 2 + 1 = 11$, $11 \cdot 2 + 1 = 23$, $23 \cdot 2 + 1 = 47$. Next: $47 \cdot 2 + 1 = 95$ (**C**).

Also: the differences $3, 6, 12, 24$ double, so the next is $48$ and $47 + 48 = 95$. Every term is odd, which rules out $94$ and $96$ at a glance. A repeats the last difference.
:::

:::try What number comes next? $1, 3, 4, 12, 13, 39, 40, \ ?$
- **A.** $41$
- **B.** $80$
- **C.** $120$
- **D.** $121$
answer: $120$
verify: {"kind":"series","terms":[1,3,4,12,13,39,40]}
Steps: $\times 3$, $+1$, $\times 3$, $+1$, $\times 3$, $+1$. The last step shown was $+1$, so the next is $\times 3$: $40 \times 3 = 120$ (**C**).

If you chose A, you did $+1$ twice in a row. If you chose D, you did both steps at once. If you chose B, you doubled instead of tripling.
:::

## Key takeaways
Check in this order, and test the rule on every term:

| Check | What you see | Example |
| --- | --- | --- |
| Same difference | add or subtract a fixed number | $4, 9, 14, 19 \to 24$ |
| Growing differences | differences change by a fixed amount | $3, 5, 9, 15 \to 23$ |
| Same ratio | multiply or divide by a fixed number | $3, 6, 12, 24 \to 48$ |
| Alternating steps | two operations take turns | $1, 2, 5, 10, 13 \to 26$ |
| Interleaved | odd and even positions are separate series | $2, 20, 4, 17, 6 \to 14$ |
| Fibonacci-like | each term is the sum of the two before | $3, 4, 7, 11 \to 18$ |
| Families | squares, cubes, primes | $1, 8, 27 \to 64$ |

- Write the differences down; don't do them in your head.
- Signs flipping means multiplying by a negative.
- Up-and-down jumps suggest two interleaved series. Note which position the "?" is in.
