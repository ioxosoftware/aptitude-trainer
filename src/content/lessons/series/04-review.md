---
id: series-review
title: Number series: review and practice set
unit: series
order: 4
minutes: 30
practice: series
---
Every pattern and formula from this unit on one page, a fast way to decide which check to run, and two mixed sets of test-level questions. Aim for about 60 seconds per question, and test every rule on every term before you choose.

## Formula and rule sheet
**Next-term patterns** (*Number series: the toolkit*)

| Pattern | How to spot it | Tiny example |
| --- | --- | --- |
| Same difference | gaps all equal | $6, 10, 14, 18 \to 22$ |
| Growing differences | gaps change by a fixed amount | $10, 11, 13, 16, 20 \to 25$ |
| Same ratio | each term $\times$ the same number | $5, 15, 45 \to 135$ |
| Fraction or negative ratio | shrinking terms, or signs flip | $64, 16, 4 \to 1$; $2, -4, 8 \to -16$ |
| Alternating steps | two operations take turns | $3, 6, 8, 16, 18 \to 36$ ($\times 2, +2$) |
| Interleaved | odd and even positions are separate series | $1, 50, 2, 45, 3 \to 40$ |
| Fibonacci-like | each term $=$ sum of the two before | $2, 2, 4, 6, 10 \to 16$ |
| Squares, cubes, primes | compare with the family | $4, 9, 16 \to 25$; $11, 13, 17 \to 19$ |
| Family with a twist | terms sit $\pm$ a constant from squares or cubes | $0, 3, 8, 15 \to 24$ ($n^2 - 1$) |

**Harder patterns** (*Series traps and harder patterns*)

| Pattern | How to spot it | Tiny example |
| --- | --- | --- |
| Multiply then add | ratios close to, but not exactly, a whole number | $1, 3, 7, 15 \to 31$ ($\times 2, +1$) |
| Differences double (or triple) | differences form a geometric series | $1, 2, 4, 8, 16$ gaps |
| Differences are squares | gaps $1, 4, 9, 16$ | $1, 2, 6, 15, 31 \to 56$ |
| "?" in the middle | find the rule from visible neighbors, check both sides | $2, 5, \ ?, 11 \to 8$ |
| Eliminate | odd/even, size, sign | all odd terms: even choices are out |

**Formulas** (*Sequence formulas: the nth term*)

| Formula | Use | Tiny example |
| --- | --- | --- |
| $a_n = a_1 + (n - 1)d$ | far term of an arithmetic sequence | $2, 5, 8, \ldots$: $a_{10} = 2 + 9 \times 3 = 29$ |
| $a_n = a_1 \cdot r^{n-1}$ | far term of a geometric sequence | $1, 2, 4, \ldots$: $a_{10} = 2^9 = 512$ |
| Solve $a_n = $ value for $n$ | which term is it? (must be a whole number) | $2 + 3(n - 1) = 29 \Rightarrow n = 10$ |
| $d = \frac{a_m - a_k}{m - k}$ | two known terms | $a_2 = 5$, $a_6 = 17$: $d = 3$ |
| $n = \frac{\text{last} - \text{first}}{d} + 1$ | count the terms | $2, 5, \ldots, 29$: 10 terms |
| sum $= \frac{n(\text{first} + \text{last})}{2}$ | arithmetic series sum | $2 + 5 + \cdots + 29 = \frac{10 \times 31}{2} = 155$ |

## Which method when?
Look at the list for a few seconds before computing anything:

- **Asks for the next term, terms change steadily** → write the differences. Equal → add. Changing by a fixed amount → second differences.
- **Terms grow faster and faster** → try ratios. Nearly-but-not-exact ratios → multiply then add. Or look at the differences: doubling, tripling, or squares.
- **Signs flip** → negative ratio (possibly with an add step).
- **Big and small numbers alternate, or the list zigzags** → split into odd and even positions; note which position the "?" is.
- **Two different steps seem to repeat** → alternating operations; continue the rhythm, never repeat a step.
- **Each term looks like the two before added** → Fibonacci-like.
- **Numbers near 1, 4, 9, 16 or 1, 8, 27, 64** → squares or cubes, maybe plus or minus a constant.
- **Asks for the 25th, 40th or 100th term** → nth-term formula, $n - 1$ steps.
- **Asks "which term is…"** → set the formula equal and solve for $n$.
- **Gives two terms like $a_4$ and $a_{10}$** → steps between them $\times d$.
- **A "+" chain with "…", asks for a total** → count terms, then number of terms $\times$ average of first and last.

## Mixed practice set 1
:::try What number comes next? $6, 8, 13, 21, 32, \ ?$
- **A.** $43$
- **B.** $46$
- **C.** $44$
- **D.** $64$
answer: $46$
verify: {"kind":"series","terms":[6,8,13,21,32]}
Differences: $2, 5, 8, 11$. They go up by 3, so the next difference is 14: $32 + 14 = 46$.

If you chose A, you repeated the last difference ($+11$). If you chose C, you made the differences go up by only 1 at the end ($+12$). If you chose D, you doubled 32.
:::

:::try What number comes next? $3, 40, 6, 36, 12, 32, \ ?$
- **A.** $24$
- **B.** $28$
- **C.** $15$
- **D.** $64$
answer: $24$
verify: {"kind":"series","terms":[3,40,6,36,12,32]}
Small and large numbers alternate, so split by position. Odd positions: $3, 6, 12$ (doubling). Even positions: $40, 36, 32$ (minus 4). The "?" is the 7th term, an odd position: $12 \times 2 = 24$.

If you chose B, you continued the even-position series. If you chose C, you added 3 to 12 (treating $3 \to 6$ as $+3$, but $6 \to 12$ is $+6$). If you chose D, you doubled 32, the last number shown, which belongs to the other series.
:::

:::try What number comes next? $32, 48, 72, 108, \ ?$
- **A.** $144$
- **B.** $162$
- **C.** $216$
- **D.** $156$
answer: $162$
verify: {"kind":"series","terms":[32,48,72,108]}
Differences $16, 24, 36$ are not steady, but ratios are: $48 \div 32 = 1.5$, $72 \div 48 = 1.5$, $108 \div 72 = 1.5$. Next: $108 \times 1.5 = 108 + 54 = 162$.

If you chose A, you repeated the last difference (36). If you chose C, you doubled. If you chose D, you assumed the differences grow by 12 each time ($36 + 12 = 48$), but $16 \to 24 \to 36$ grows by 8 and then 12, so that rule fails on the earlier terms.
:::

:::try What is the 25th term of the sequence $9, 13, 17, 21, \ldots$?
- **A.** $105$
- **B.** $109$
- **C.** $100$
- **D.** $101$
answer: $105$
verify: {"kind":"evaluate","expr":"9 + (25 - 1)*(13 - 9)"}
$a_1 = 9$, $d = 4$, and 24 steps: $9 + 24 \times 4 = 9 + 96 = 105$.

If you chose B, you used 25 steps. If you chose C, you computed $4 \times 25$ and forgot the first term. If you chose D, you used 23 steps.
:::

:::try What number comes next? $2, 7, 22, 67, \ ?$
- **A.** $201$
- **B.** $202$
- **C.** $112$
- **D.** $134$
answer: $202$
verify: {"kind":"series","terms":[2,7,22,67]}
Ratios are a bit over 3. Try $\times 3$: $2 \times 3 = 6$, and the next term is 7, so add 1. Rule: $\times 3, +1$. Check: $7 \times 3 + 1 = 22$ ✓, $22 \times 3 + 1 = 67$ ✓. Next: $67 \times 3 + 1 = 201 + 1 = 202$.

(Other view: differences $5, 15, 45$ triple, so the next is 135, and $67 + 135 = 202$.)

If you chose A, you forgot the $+1$. If you chose C, you repeated the last difference (45). If you chose D, you doubled 67.
:::

:::try What is the sum $6 + 11 + 16 + \cdots + 96$?
- **A.** $918$
- **B.** $969$
- **C.** $1020$
- **D.** $1938$
answer: $969$
verify: {"kind":"evaluate","expr":"((96 - 6)/5 + 1)*(6 + 96)/2"}
Count: $\frac{96 - 6}{5} + 1 = 18 + 1 = 19$ terms. Sum: $\frac{19 \times (6 + 96)}{2} = 19 \times 51 = 969$. ($19 \times 51 = 19 \times 50 + 19 = 950 + 19$.)

If you chose A, you counted 18 terms (that is the number of steps). If you chose C, you counted 20 terms. If you chose D, you forgot to divide by 2.
:::

## Mixed practice set 2
:::try What number comes next? $4, 4, 8, 12, 20, 32, \ ?$
- **A.** $44$
- **B.** $52$
- **C.** $64$
- **D.** $48$
answer: $52$
verify: {"kind":"series","terms":[4,4,8,12,20,32]}
Each term is the sum of the two before: $4 + 4 = 8$, $4 + 8 = 12$, $8 + 12 = 20$, $12 + 20 = 32$. Next: $20 + 32 = 52$.

If you chose A, you repeated the last difference ($+12$). If you chose C, you doubled 32. If you chose D, you added half of 32; the differences $0, 4, 4, 8, 12$ are themselves Fibonacci-like, so the next is $8 + 12 = 20$, not 16.
:::

:::try What number comes next? $3, 6, 10, 20, 24, 48, \ ?$
- **A.** $52$
- **B.** $96$
- **C.** $44$
- **D.** $100$
answer: $52$
verify: {"kind":"series","terms":[3,6,10,20,24,48]}
Steps: $\times 2$, $+4$, $\times 2$, $+4$, $\times 2$. The last step shown was $\times 2$, so the next is $+4$: $48 + 4 = 52$.

If you chose B, you doubled twice in a row. If you chose C, you subtracted 4 instead of adding. If you chose D, you did both steps at once ($48 \times 2 + 4$).
:::

:::try What number comes next? $-1, 2, 7, 14, 23, \ ?$
- **A.** $32$
- **B.** $34$
- **C.** $36$
- **D.** $46$
answer: $34$
verify: {"kind":"series","terms":[-1,2,7,14,23]}
Differences: $3, 5, 7, 9$ (the odd numbers), so the next is 11: $23 + 11 = 34$.

Family view: each term is 2 less than a square: $1 - 2, 4 - 2, 9 - 2, 16 - 2, 25 - 2$. Next: $36 - 2 = 34$. ✓

If you chose A, you repeated the last difference (9). If you chose C, you gave the square $6^2$ and forgot the $-2$. If you chose D, you doubled 23.
:::

:::try In the geometric sequence $4, 12, 36, 108, \ldots$, the number $8{,}748$ is the $n$th term. What is $n$?
- **A.** $7$
- **B.** $8$
- **C.** $9$
- **D.** $2187$
answer: $8$
verify: {"kind":"solveLinear","equation":"4*3^(n - 1) = 8748","variable":"n"}
$4 \cdot 3^{n-1} = 8748$, so $3^{n-1} = 8748 \div 4 = 2187$. Powers of 3: 3, 9, 27, 81, 243, 729, 2187, so $2187 = 3^7$. Then $n - 1 = 7$ and $n = 8$.

Check by continuing: $108 \to 324 \to 972 \to 2916 \to 8748$ is terms 5, 6, 7, 8. ✓

If you chose A, you stopped at $n - 1 = 7$. If you chose C, you added an extra step. If you chose D, you gave $3^{n-1}$, not the position.
:::

:::try Which number goes in the blank? $4, 9, \ ?, 39, 79$
- **A.** $14$
- **B.** $19$
- **C.** $24$
- **D.** $18$
answer: $19$
verify: {"kind":"evaluate","expr":"(39 - 1)/2"}
Visible steps: $4 \to 9$ and $39 \to 79$. Both are "$\times 2, +1$": $4 \times 2 + 1 = 9$ and $39 \times 2 + 1 = 79$. Fill in: $9 \times 2 + 1 = 19$. Check the far side: $19 \times 2 + 1 = 39$ ✓.

If you chose A, you assumed a steady $+5$, but then $14 \to 39$ is $+25$. If you chose C, you took the number halfway between 9 and 39. If you chose D, you doubled 9 and forgot the $+1$; then $18 \times 2 + 1 = 37$, not 39.
:::

:::try In an arithmetic sequence, the 5th term is 23 and the 12th term is 58. What is the 30th term?
- **A.** $148$
- **B.** $153$
- **C.** $143$
- **D.** $145$
answer: $148$
verify: {"kind":"evaluate","expr":"23 + (30 - 5)*(58 - 23)/(12 - 5)"}
From term 5 to term 12 is 7 steps: $7d = 58 - 23 = 35$, so $d = 5$. Walk back 4 steps: $a_1 = 23 - 4 \times 5 = 3$. Then $a_{30} = 3 + 29 \times 5 = 3 + 145 = 148$.

Check: $a_{12} = 3 + 11 \times 5 = 58$. ✓

If you chose B, you used 30 steps. If you chose C, you found the 29th term. If you chose D, you treated it as a proportion ($58 \times \frac{30}{12}$), but the terms don't start from 0.
:::

## Key takeaways
- Run the checks in order: differences, ratios, two patterns, families. Test the rule on **every** term, especially the last step.
- Zigzags mean two interleaved series or alternating steps; the "?" position decides which rule applies.
- Nearly-steady ratios mean multiply then add; the differences then form a geometric series.
- For far terms, use $a_1 + (n - 1)d$ or $a_1 r^{n-1}$; term $n$ is $n - 1$ steps from the start.
- Sums of arithmetic lists: count the terms ($\frac{\text{last} - \text{first}}{d} + 1$), then multiply by the average of first and last.
- Stuck after a minute: eliminate by odd/even, size and sign, pick, and move on.
