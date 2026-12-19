---
id: systems-review
title: Systems of equations: review and practice set
unit: systems
order: 5
minutes: 32
practice: systems
---
This lesson gathers the whole systems unit in one place: the methods, the special cases, the word-problem templates and systems of inequalities. Then come two mixed sets of test-level questions. Work them by hand and keep to about 80 seconds a question.

## Formula and rule sheet
**Solving methods**

| Method | Use it when | Tiny example |
| --- | --- | --- |
| Test the choices | Answers are ordered pairs with small numbers | Does $(2, 3)$ fit $x + y = 5$ **and** $2x - y = 1$? Yes. |
| Substitution | One letter is alone ($y = \ldots$ or $x = \ldots$) | $y = 2x$, $x + y = 9$: $x + 2x = 9$, $x = 3$ |
| Set equal | Both equations start $y = \ldots$ | $y = x + 4$, $y = 3x$: $x + 4 = 3x$, $x = 2$ |
| Elimination: add | A letter has opposite coefficients | $x + y = 8$, $x - y = 2$: $2x = 10$ |
| Elimination: subtract | A letter has the same coefficient | $2x + 3y = 13$, $2x + y = 7$: $2y = 6$ |
| Elimination: multiply first | No letter matches yet | $x + 2y = 5$, $3x + y = 5$: triple the first, $3x + 6y = 15$ |
| Shortcut for $x + y$ | Coefficients are swapped | $4x + y = 14$, $x + 4y = 11$: add, $5x + 5y = 25$ |

Always substitute with parentheses, multiply **every** term (both sides) when scaling an equation, and answer the letter the question asks for.

**Special cases**

| What you see | Lines | Solutions |
| --- | --- | --- |
| Different slopes | Cross once | Exactly one |
| Same slope, different intercepts; algebra gives a false statement like $0 = 6$ | Parallel | None |
| One equation is a multiple of the other; algebra gives $0 = 0$ | Same line | Infinitely many |

To find $k$ for "no solution": scale so the $x$ terms match, then make the $y$ terms match while the right sides **don't**. For "infinitely many," everything must match, right sides included.

**Word-problem templates**

| Type | Equation 1 (how many) | Equation 2 (how much) |
| --- | --- | --- |
| Sum and difference | $L + S = \text{sum}$ | $L - S = \text{difference}$ |
| Tickets | $a + c = \text{tickets}$ | $9a + 6c = \text{dollars}$ |
| Coins (work in cents) | $d + q = \text{coins}$ | $10d + 25q = \text{cents}$ |
| Mixtures (track the pure part) | $x + y = \text{total amount}$ | $0.2x + 0.5y = 0.3(\text{total})$ |
| Current or wind | $b + c = \text{downstream rate}$ | $b - c = \text{upstream rate}$ |
| Comparison | "4 less than 3 times $W$": $L = 3W - 4$ | plus a total, such as $2L + 2W = P$ |

**Systems of inequalities**

| Rule | Tiny example |
| --- | --- |
| A solution must satisfy **every** inequality | $(1, 2)$ in $y > x - 1$ and $y \le 5 - x$: $2 > 0$ ✓, $2 \le 4$ ✓ |
| The region is the overlap of the shadings | below one line and above another makes a wedge |
| Corner: set the boundaries equal | $x - 3 = -x + 5 \Rightarrow (4, 1)$ |
| Corner counts only if both edges are solid | $\le$ and $\ge$: yes; any $<$ or $>$: no |
| Parallel boundaries | strip between them, or no solution |
| Word limits | "at most" $\le$, "at least" $\ge$, counts $\ge 0$ |

## Which method when?
Spend five seconds sorting the question before you start.

| If the question… | Do this |
| --- | --- |
| gives ordered-pair choices with small numbers | Test each choice in **both** equations. |
| has $y = \ldots$ (or $x = \ldots$) in one equation | Substitute it into the other, with parentheses. |
| has $y = \ldots$ in both equations | Set the right sides equal. |
| has both in $ax + by = c$ form | Eliminate: add for opposite coefficients, subtract for matching ones, multiply first if neither. |
| has fractions | Multiply every term by the LCD first. |
| asks for $x + y$ or $x - y$ | Try adding or subtracting the equations before solving fully. |
| asks for $k$ with "no solution" or "infinitely many" | Scale to match the $x$ terms, then compare the rest. |
| asks "how many solutions" | Compare slopes and intercepts. |
| is a story with two unknowns | One "how many" equation and one "how much" equation. |
| mentions a current, wind, upstream or downstream | Rates $b + c$ and $b - c$ from distance ÷ time. |
| mentions a percent mixture | Track the pure ingredient in each part and in the total. |
| has $<$, $\le$, $>$, $\ge$ in two or more conditions | Check every inequality, or find the corner by setting boundaries equal. |
| asks for the "greatest" or "least" under limits | Put the other quantity at its required extreme, solve on the boundary, round so the limit still holds. |

> **Tip:** Before choosing an answer, check your pair in the equation you did **not** use last. It takes ten seconds and catches most slips.

## Mixed practice set 1
Six questions, easier to harder. Aim for 8 minutes.

:::try If $y = 2x - 5$ and $3x + 2y = 18$, what is the value of $y$?
- **A.** $4$
- **B.** $3$
- **C.** $7$
- **D.** $13$
answer: $3$
verify: {"kind":"system","eqs":["y = 2x - 5","3x + 2y = 18"],"ask":"y"}
Substitute with parentheses: $3x + 2(2x - 5) = 18$. Distribute: $3x + 4x - 10 = 18$. Combine: $7x = 28$, so $x = 4$. Then $y = 2(4) - 5 = 3$. Check: $3(4) + 2(3) = 12 + 6 = 18$. ✓

If you chose A, you gave $x$. If you chose C, you gave $x + y$. If you chose D, you used $+5$ when finding $y$: $2(4) + 5$.
:::

:::try Which ordered pair $(x, y)$ solves $3x + 2y = 7$ and $5x - 2y = 17$?
- **A.** $(-1, 3)$
- **B.** $(3, 1)$
- **C.** $(3, -1)$
- **D.** $(3, 8)$
answer: $(3, -1)$
verify: {"kind":"system","eqs":["3x + 2y = 7","5x - 2y = 17"],"ask":"pair"}
The $y$ terms are opposites, so add: $8x = 24$, $x = 3$. Then $9 + 2y = 7$, so $2y = -2$ and $y = -1$. Check: $5(3) - 2(-1) = 15 + 2 = 17$. ✓

If you chose A, you swapped $x$ and $y$. If you chose B, you lost the negative: $2y = -2$ gives $y = -1$, not 1. If you chose D, you added 9 to 7 instead of subtracting ($2y = 16$).
:::

:::try A school play sold 120 tickets. Adult tickets cost \$10 and child tickets cost \$6. Sales totaled \$1,000. How many child tickets were sold?
- **A.** $70$
- **B.** $50$
- **C.** $60$
- **D.** $100$
answer: $50$
verify: {"kind":"system","eqs":["x + y = 120","10x + 6y = 1000"],"ask":"y"}
Let $a$ = adult and $c$ = child tickets. $a + c = 120$ and $10a + 6c = 1000$. Substitute $a = 120 - c$: $10(120 - c) + 6c = 1000$, so $1200 - 10c + 6c = 1000$, $-4c = -200$, $c = 50$. Check: 70 adult tickets: $700 + 300 = 1000$. ✓

If you chose A, you gave the adult tickets. If you chose C, you split the tickets evenly without using the money. If you chose D, you divided \$1,000 by \$10, as if every ticket were an adult's.
:::

:::try If $5x + 3y = 41$ and $3x + 5y = 39$, what is the value of $x + y$?
- **A.** $80$
- **B.** $1$
- **C.** $10$
- **D.** $5.5$
answer: $10$
verify: {"kind":"system","eqs":["5x + 3y = 41","3x + 5y = 39"],"ask":"sum"}
The coefficients are swapped, so add: $8x + 8y = 80$. Divide by 8: $x + y = 10$. (Solving fully gives $x = 5.5$ and $y = 4.5$; the shortcut avoids the decimals.)

If you chose A, you didn't divide by 8. If you chose B, you subtracted the equations, which gives $x - y$. If you chose D, you gave $x$.
:::

:::try For what value of $k$ does the system $4x - ky = 6$ and $2x + 3y = 5$ have no solution?
- **A.** $6$
- **B.** $-3$
- **C.** $-6$
- **D.** $3$
answer: $-6$
verify: {"kind":"solveLinear","equation":"4/2 = (-k)/3","variable":"k"}
Double the second equation to match the $x$ terms: $4x + 6y = 10$. The first is $4x - ky = 6$. For parallel lines the $y$ terms must match: $-k = 6$, so $k = -6$. Then the system says $4x + 6y = 6$ and $4x + 6y = 10$, which can't both be true. ✓

If you chose A, you dropped the minus sign in front of $ky$. If you chose B, you matched $-k$ to the 3 without doubling. If you chose D, you made both slips.
:::

:::try How many gallons of a 10% solution must be added to 12 gallons of a 40% solution to make a 30% solution?
- **A.** $6$
- **B.** $18$
- **C.** $12$
- **D.** $24$
answer: $6$
verify: {"kind":"solveLinear","equation":"0.1x + 0.4*12 = 0.3(x + 12)"}
Track the pure ingredient. Let $x$ = gallons of 10% solution. Pure part: $0.10x + 0.40(12) = 0.30(x + 12)$. So $0.1x + 4.8 = 0.3x + 3.6$. Subtract $0.1x$ and 3.6: $1.2 = 0.2x$, so $x = 6$. Check: $0.6 + 4.8 = 5.4$, and 30% of 18 is 5.4. ✓

If you chose B, you gave the total amount of the mixture. If you chose C, you assumed equal amounts (that works only when the target is exactly halfway, 25%). If you chose D, you wrote $0.30x$ on the right instead of $0.30(x + 12)$, forgetting the mixture includes the original 12 gallons.
:::

## Mixed practice set 2
Six more, easier to harder. Aim for 8 minutes.

:::try If $y = 3x - 4$ and $y = -x + 8$, what is the value of $y$?
- **A.** $3$
- **B.** $5$
- **C.** $14$
- **D.** $-1$
answer: $5$
verify: {"kind":"system","eqs":["y = 3x - 4","y = -x + 8"],"ask":"y"}
Set equal: $3x - 4 = -x + 8$. Add $x$ and add 4: $4x = 12$, so $x = 3$. Then $y = -3 + 8 = 5$. Check: $3(3) - 4 = 5$. ✓

If you chose A, you gave $x$. If you chose C, you subtracted $x$ instead of adding it ($2x = 12$, $x = 6$, then $y = 14$ from the first equation). If you chose D, you subtracted 4 instead of adding it ($4x = 4$, $x = 1$) and used the first equation.
:::

:::try A jar has 40 coins, all nickels and quarters, worth \$5.20. How many nickels are in the jar?
- **A.** $16$
- **B.** $24$
- **C.** $104$
- **D.** $20$
answer: $24$
verify: {"kind":"system","eqs":["x + y = 40","5x + 25y = 520"],"ask":"x"}
Work in cents. Let $n$ = nickels and $q$ = quarters. $n + q = 40$ and $5n + 25q = 520$. Substitute $n = 40 - q$: $5(40 - q) + 25q = 520$, so $200 + 20q = 520$, $20q = 320$, $q = 16$. Then $n = 24$. Check: $24 \times 5 + 16 \times 25 = 120 + 400 = 520$. ✓

If you chose A, you gave the quarters. If you chose C, you divided 520 by 5 as if every coin were a nickel. If you chose D, you split the coins evenly without using their value.
:::

:::try If $2x + 3y = -1$ and $5x - 4y = 32$, what is the value of $x$?
- **A.** $-3$
- **B.** $\frac{31}{23}$
- **C.** $4$
- **D.** $92$
answer: $4$
verify: {"kind":"system","eqs":["2x + 3y = -1","5x - 4y = 32"],"ask":"x"}
Eliminate $y$: 3 and 4 both go into 12. Multiply the first by 4 and the second by 3: $8x + 12y = -4$ and $15x - 12y = 96$. Add: $23x = 92$, so $x = 4$. Then $8 + 3y = -1$, $3y = -9$, $y = -3$. Check: $5(4) - 4(-3) = 20 + 12 = 32$. ✓

If you chose A, you gave $y$. If you chose B, you multiplied only the left sides ($23x = -1 + 32$). If you chose D, you stopped at $23x = 92$.
:::

:::try Which point is a solution of the system $y \ge x + 1$ and $y < -2x + 7$?
- **A.** $(1, 2)$
- **B.** $(2, 3)$
- **C.** $(0, 0)$
- **D.** $(3, 5)$
answer: A — $(1, 2)$
A: $2 \ge 2$ ✓ (on the solid edge) and $2 < 5$ ✓.
B: $3 \ge 3$ ✓ but $3 < 3$ ✗: it sits on the dashed edge, which doesn't count.
C: $0 \ge 1$ ✗.
D: $5 \ge 4$ ✓ but $5 < 1$ ✗.

If you chose B, you counted a point on the dashed boundary. If you chose D, you checked only the first inequality.
:::

:::try A plane flies 900 miles with the wind in 3 hours and makes the return trip against the wind in 4.5 hours. What is the speed of the wind, in miles per hour?
- **A.** $250$
- **B.** $100$
- **C.** $50$
- **D.** $200$
answer: $50$
verify: {"kind":"system","eqs":["x + y = 900/3","x - y = 900/4.5"],"ask":"y"}
With the wind: $900 \div 3 = 300$ mph. Against: $900 \div 4.5 = 200$ mph. So $p + w = 300$ and $p - w = 200$. Add: $2p = 500$, $p = 250$. Then $w = 300 - 250 = 50$.

If you chose A, you gave the plane's speed. If you chose B, you took the difference of the two rates and didn't halve it. If you chose D, you gave the speed against the wind.
:::

:::try A contractor needs at least 30 fixtures. Type A costs \$40 each and type B costs \$25 each, and the budget is at most \$1,000. What is the greatest number of type A fixtures she can buy?
- **A.** $17$
- **B.** $25$
- **C.** $6$
- **D.** $16$
answer: $16$
verify: {"kind":"evaluate","expr":"floor((1000 - 25*30)/(40 - 25))"}
Let $a$ and $b$ be the counts: $a + b \ge 30$ and $40a + 25b \le 1000$. To fit the most type A, buy no more type B than needed: exactly 30 fixtures, so $b = 30 - a$. Then $40a + 25(30 - a) \le 1000$, so $15a + 750 \le 1000$, $15a \le 250$, $a \le 16\frac{2}{3}$. Round **down**: 16. Check: 16 A and 14 B cost $640 + 350 = 990 \le 1000$ ✓; 17 A and 13 B cost $680 + 325 = 1005$ ✗.

If you chose A, you rounded up and went over budget. If you chose B, you ignored the 30-fixture requirement ($1000 \div 40$). If you chose C, you required 30 type B fixtures *plus* the type A ones ($40a + 750 \le 1000$ gives $a \le 6.25$).
:::

## Key takeaways
- Pick the method from the form: substitution when a letter is alone, set equal for two $y =$ equations, elimination for $ax + by = c$.
- Use parentheses when substituting, and multiply both sides when scaling an equation.
- Look for shortcuts: test ordered-pair choices; add or subtract swapped equations for $x + y$ or $x - y$.
- Same slope, different intercept: no solution. Same line: infinitely many. Two straight lines never have exactly two solutions.
- Word problems: a "how many" equation and a "how much" equation. Coins in cents, mixtures by pure part, current as $b \pm c$.
- Systems of inequalities: check every inequality, mind dashed edges, and round whole counts so every limit still holds.
- Answer the quantity the question asks for.
