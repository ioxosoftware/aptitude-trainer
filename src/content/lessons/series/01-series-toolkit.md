---
id: series-1
title: Number series: the toolkit
unit: series
order: 1
minutes: 14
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

:::try What comes next? $2, 5, 10, 17, 26, \ ?$
answer: $37$
verify: {"kind":"series","terms":[2,5,10,17,26]}
Differences: $+3, +5, +7, +9$. Next difference $+11$, so $26 + 11 = 37$. (These are also $1^2 + 1, 2^2 + 1, 3^2 + 1, \ldots$, and $6^2 + 1 = 37$.)
:::

## Ratios: multiplying and dividing
If the numbers grow (or shrink) faster and faster, check whether each term is the previous one **times** a fixed number, called the **ratio**. To find it, divide a term by the one before it. This is a **geometric** series.

:::example What comes next? $3, 6, 12, 24, 48, \ ?$
$6 \div 3 = 2$, $12 \div 6 = 2$, and so on. The rule is $\times 2$.

Next: $48 \times 2 = 96$.
:::

A ratio smaller than 1 means dividing: $729, 243, 81, 27, 9$ is $\div 3$ each time, so next is $3$.

A **negative** ratio makes the signs alternate:

:::example What comes next? $1, -2, 4, -8, 16, \ ?$
Each term is the one before times $-2$: $1 \cdot (-2) = -2$, $-2 \cdot (-2) = 4$, and so on.

Next: $16 \cdot (-2) = -32$.
:::

> **Tip:** Signs flipping back and forth almost always means multiplying by a negative number.

:::try What comes next? $2, 6, 18, 54, 162, \ ?$
answer: $486$
verify: {"kind":"series","terms":[2,6,18,54,162]}
Each term is $\times 3$. $162 \times 3 = 486$ (think $160 \times 3 = 480$, plus $2 \times 3 = 6$).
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

:::try What comes next? $3, 4, 8, 9, 18, 19, \ ?$
answer: $38$
verify: {"kind":"series","terms":[3,4,8,9,18,19]}
Steps alternate: $+1$, $\times 2$, $+1$, $\times 2$, $+1$. The next step is $\times 2$: $19 \times 2 = 38$.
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

:::try What comes next? $2, 5, 7, 12, 19, \ ?$
answer: $31$
verify: {"kind":"series","terms":[2,5,7,12,19]}
Each term is the sum of the two before it: $2 + 5 = 7$, $5 + 7 = 12$, $7 + 12 = 19$. Next: $12 + 19 = 31$.
:::

:::try What comes next? $7, 11, 13, 17, 19, \ ?$
answer: $23$
verify: {"kind":"series","terms":[7,11,13,17,19]}
These are consecutive primes. The next prime after 19 is 23 (20, 21 and 22 all have other factors).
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
