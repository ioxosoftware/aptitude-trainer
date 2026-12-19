---
id: modeling-review
title: Modeling: review and practice set
unit: modeling
order: 5
minutes: 35
practice: modeling
---
One page with every model from this unit, a guide to spotting which one a question wants, and two mixed sets of test-level questions. Do the sets without a calculator, timing yourself at about 80 seconds per question.

## Formula and rule sheet
**Linear models** (*Linear models*)

| Rule | Tiny example |
| --- | --- |
| total $=$ fixed $+$ rate $\times$ units | \$50 fee $+$ \$40/hour: $C = 50 + 40h$ |
| Number times the variable $=$ rate (slope); number alone $=$ start (intercept) | $T = 72 - 3h$: starts at 72, drops 3 per hour |
| Given the total: set the model equal and solve | $50 + 40h = 290 \Rightarrow h = 6$ |
| "At most" rounds down; "at least" rounds up | $h = 10\frac{5}{7}$: at most $\to 10$, at least $\to 11$ |
| Two data points: rate $= \frac{\text{change in total}}{\text{change in units}}$ | (2, \$11), (5, \$20): rate 3, fixed 5 |
| Break-even: revenue $=$ cost; profit $=$ revenue $-$ cost | $18n = 300 + 6n \Rightarrow n = 25$ |
| Two plans cost the same where their models are equal | $15 + 8v = 60 + 5v \Rightarrow v = 15$ |

**Quadratic models** (*Quadratic and exponential models*)

| Rule | Tiny example |
| --- | --- |
| Area: write both sides with one variable, multiply, set equal, factor | $w(w + 2) = 48 \Rightarrow w = 6$ |
| Projectile $h(t) = -16t^2 + vt + s$: height at a time, plug in | square $t$ first, then times $-16$ |
| Lands when $h(t) = 0$; discard negative times | $-16t(t - 4) = 0 \Rightarrow t = 4$ |
| Top is halfway between two times at equal height, or at $t = \frac{v}{32}$ | $v = 48$: top at $t = 1.5$ |

**Exponential models** (*Quadratic and exponential models*, *Exponential equations and growth problems*)

| Rule | Tiny example |
| --- | --- |
| Periods $=$ total time $\div$ period length | 6 hours, doubles every 2: 3 doublings |
| Doubling: $P \cdot 2^{t/k}$; half-life: $P\left(\frac{1}{2}\right)^{t/h}$ | $30 \cdot 2^3 = 240$ |
| Percent growth: $P(1 + r)^t$; decay: $P(1 - r)^t$ | lose 15%: factor 0.85 |
| Table: same difference $\to$ linear; same ratio $\to$ exponential | $3, 6, 12, 24$: ratio 2 |
| Backward: ratio $=$ end $\div$ start $= 2^n$, so $n$ periods | $80 \to 5$: ratio $\frac{1}{16}$, 4 half-lives |
| Percent changes multiply | up 20%, down 20%: $1.2 \times 0.8 = 0.96$ |

**Exponential equations** (*Exponential equations and growth problems*)

| Rule | Tiny example |
| --- | --- |
| Same base $\Rightarrow$ equal exponents | $3^{x+1} = 3^4 \Rightarrow x = 3$ |
| Divide off a multiplier first | $5 \cdot 2^x = 80 \Rightarrow 2^x = 16$ |
| Rewrite in a shared base | $4^x = 8 \Rightarrow 2^{2x} = 2^3 \Rightarrow x = \frac{3}{2}$ |
| $1 = b^0$, $\frac{1}{b^n} = b^{-n}$, $\sqrt{b} = b^{1/2}$ | $2^x = \frac{1}{8} \Rightarrow x = -3$ |

**Work, distance, mixture, interest** (*Work, distance, and mixture word problems*)

| Rule | Tiny example |
| --- | --- |
| Rates add: $\frac{1}{a} + \frac{1}{b} = \frac{1}{t}$; two workers $t = \frac{ab}{a + b}$ | 3 h and 6 h: 2 h together |
| Drain or missing worker: subtract rates | $\frac{1}{4} - \frac{1}{6} = \frac{1}{12}$ |
| Toward each other or apart: speeds add; remove a head start first | 340 mi, 40 mph 1 h early, 60 mph: 3 h more |
| Average speed $=$ total distance $\div$ total time | 60 mi at 30, 60 mi at 60: 40 mph |
| Mixture: pure $=$ strength $\times$ total; pure is 1, water is 0 | $2 + x = 0.5(10 + x)$ |
| Simple interest $I = Prt$ ($r$ decimal, $t$ in years) | $2400 \times 0.05 \times 3 = 360$ |

## Which method when?
Read the question for these cues, then reach for the matching tool:

- **"Fee plus … per hour/mile/item," "fixed cost," a total that grows steadily** → linear model, $y = mx + b$. "Same cost" or "break even" → set two expressions equal.
- **"What does the number … represent?"** → multiplier of the variable is the rate; the number alone is the start.
- **"Length is 3 more than the width," an area given** → quadratic area model; factor and keep the positive root.
- **$-16t^2$ in the formula** → projectile; $h = 0$ for landing, halfway for the top.
- **"Doubles," "triples," "half-life," "every 3 hours"** → count periods first; exponential.
- **"Grows 8% per year," "compounded," "loses 15% each year"** → multiply by $1 \pm r$ each period, not add.
- **Unknown in an exponent, like $4^{x+1} = 32$** → rewrite both sides in one base, set exponents equal.
- **"How long until…," "how often does it double"** → ratio end ÷ start, write as a power of 2.
- **"Alone in 6 hours … together"** → add rates. A drain or a "how long alone" → subtract rates.
- **Two vehicles, "leaves an hour later," "opposite directions"** → handle the head start, then add speeds.
- **"Round trip," "average speed"** → total distance over total time. Never average the speeds.
- **"% solution," "pure," "evaporates," "blend at \$… per pound"** → track the pure amount (or dollars).
- **"Simple interest," "per year," months given** → $I = Prt$, months over 12.

## Mixed practice set 1
:::try A repair service charges a fixed fee plus an hourly rate. A 3-hour job costs \$205 and a 7-hour job costs \$405. What does a 6-hour job cost?
- **A.** \$355
- **B.** \$410
- **C.** \$300
- **D.** \$330
answer: \$355
verify: {"kind":"evaluate","expr":"205 + 3*(405-205)/4"}
Rate: 4 extra hours cost $405 - 205 = 200$ more, so \$50 per hour. Fee: $205 - 3 \times 50 = 55$. Six hours: $55 + 6 \times 50 = 355$.

If you chose B, you doubled the 3-hour price, which charges the fee twice. If you chose C, you left out the fee. If you chose D, you multiplied the fee, \$55, by 6 hours as if it were the hourly rate.
:::

:::try A rectangular slab's width is 3 meters less than its length, and its area is 70 square meters. What is its perimeter, in meters?
- **A.** $10$
- **B.** $17$
- **C.** $34$
- **D.** $70$
answer: $34$
verify: {"kind":"evaluate","expr":"2*(2*((3+sqrt(9+280))/2)-3)"}
$L(L - 3) = 70$, so $L^2 - 3L - 70 = 0$. Two numbers that multiply to $-70$ and add to $-3$: $-10$ and $7$. $(L - 10)(L + 7) = 0$, so $L = 10$ (a length is positive) and the width is 7.

Perimeter: $2(10 + 7) = 34$.

If you chose A, you gave the length. If you chose B, you added length and width once (half the perimeter). If you chose D, you gave the area.
:::

:::try If $3^{2x-1} = 243$, what is $x$?
- **A.** $3$
- **B.** $5$
- **C.** $2$
- **D.** $6$
answer: $3$
verify: {"kind":"solveLinear","equation":"3^(2x-1) = 243"}
$243 = 3^5$, so $2x - 1 = 5$. Then $2x = 6$ and $x = 3$. Check: $3^5 = 243$. ✓

If you chose B, you gave the exponent $2x - 1$, not $x$. If you chose C, you subtracted 1 instead of adding it ($2x = 4$). If you chose D, you stopped at $2x = 6$.
:::

:::try How many ounces of pure silver must be melted with 30 ounces of an alloy that is 60% silver to make an alloy that is 70% silver?
- **A.** $3$
- **B.** $10$
- **C.** $40$
- **D.** $4.3$
answer: $10$
verify: {"kind":"solveLinear","equation":"0.60*30 + x = 0.70(30 + x)","variable":"x"}
Silver before: $0.60 \times 30 = 18$ ounces. Adding $x$ ounces of pure silver: $18 + x = 0.70(30 + x) = 21 + 0.7x$. Subtract $0.7x$ and 18: $0.3x = 3$, so $x = 10$.

Check: 28 ounces of silver in 40 ounces is 70%. ✓

If you chose A, you kept the total at 30 ounces ($21 - 18$), forgetting that the added silver adds weight. If you chose C, you gave the final weight. If you chose D, you divided 3 by 0.7 instead of 0.3.
:::

:::try A culture of 200 bacteria grows to 12,800 in 18 hours, doubling at a steady rate. How many hours does each doubling take?
- **A.** $3$
- **B.** $6$
- **C.** $64$
- **D.** $3.6$
answer: $3$
verify: {"kind":"solveLinear","equation":"200*2^(18/k) = 12800","variable":"k"}
Ratio: $12{,}800 \div 200 = 64 = 2^6$, so 6 doublings in 18 hours: $18 \div 6 = 3$ hours each.

If you chose B, you gave the number of doublings. If you chose C, you gave the ratio. If you chose D, you counted only 5 doublings ($200 \to 400 \to 800 \to 1600 \to 3200 \to 6400$ stops one short).
:::

:::try Two trains are 450 miles apart. Train A leaves at 6:00 a.m. heading toward train B at 50 mph. Train B leaves at 7:00 a.m. heading toward train A at 75 mph. How many hours after train B leaves do they meet?
- **A.** $3.6$
- **B.** $3.2$
- **C.** $4.2$
- **D.** $8$
answer: $3.2$
verify: {"kind":"solveLinear","equation":"50(t + 1) + 75t = 450","variable":"t"}
By 7:00 train A has covered 50 miles, leaving a 400-mile gap. Together they close $50 + 75 = 125$ miles per hour: $400 \div 125 = 3.2$ hours (they meet at 10:12 a.m.).

Check: A drives 4.2 hours, $210$ miles; B drives 3.2 hours, $240$ miles; $210 + 240 = 450$. ✓

If you chose A, you ignored the head start ($450 \div 125$). If you chose C, you gave train A's driving time. If you chose D, you used only train A's speed on the 400-mile gap.
:::

## Mixed practice set 2
:::try \$4,500 is borrowed at 8% simple annual interest for 18 months. What is the total amount repaid (principal plus interest)?
- **A.** \$540
- **B.** \$5,040
- **C.** \$4,860
- **D.** \$10,980
answer: \$5,040
verify: {"kind":"evaluate","expr":"4500 + 4500*0.08*18/12"}
One year's interest: $4500 \times 0.08 = 360$. 18 months is 1.5 years: $360 \times 1.5 = 540$. Total: $4500 + 540 = 5040$.

If you chose A, you gave only the interest. If you chose C, you used 1 year. If you chose D, you used 18 years instead of 18 months.
:::

:::try A ball's height in feet after $t$ seconds is $h(t) = -16t^2 + 80t + 4$. What is the greatest height the ball reaches?
- **A.** $104$
- **B.** $100$
- **C.** $2.5$
- **D.** $204$
answer: $104$
verify: {"kind":"evaluate","expr":"-16*(80/32)^2 + 80*(80/32) + 4"}
The ball is at its starting height, 4 feet, when $-16t^2 + 80t = 0$, that is $-16t(t - 5) = 0$: at $t = 0$ and $t = 5$. The top is halfway, at $t = 2.5$ (or $\frac{80}{32} = 2.5$).

$h(2.5) = -16(6.25) + 80(2.5) + 4 = -100 + 200 + 4 = 104$.

If you chose B, you left off the starting height of 4. If you chose C, you gave the time of the top, not the height. If you chose D, you dropped the $-16t^2$ term.
:::

:::try \$6,000 is invested at 10% interest compounded yearly. What is the balance after 3 years?
- **A.** \$7,800
- **B.** \$7,986
- **C.** \$7,260
- **D.** \$19,800
answer: \$7,986
verify: {"kind":"evaluate","expr":"6000*1.1^3"}
Add 10% of the current balance each year: $6000 \to 6600 \to 7260 \to 7986$.

If you chose A, you added \$600 each year (simple interest). If you chose C, you stopped after 2 years. If you chose D, you multiplied by $1.1 \times 3$ instead of by $1.1$ three times.
:::

:::try If $25^{x+1} = 125^x$, what is $x$?
- **A.** $2$
- **B.** $1$
- **C.** $-2$
- **D.** No solution
answer: $2$
verify: {"kind":"solveLinear","equation":"25^(x+1) / 125^x = 1"}
$25 = 5^2$ and $125 = 5^3$: $5^{2(x+1)} = 5^{3x}$. So $2x + 2 = 3x$ and $x = 2$.

Check: $25^3 = 15{,}625$ and $125^2 = 15{,}625$. ✓

If you chose B, you forgot to distribute: $2x + 1 = 3x$. If you chose C, you slipped a sign. If you chose D, you set $x + 1 = x$ without rewriting the bases; the exponents only match once the bases are the same.
:::

:::try A crew drives to a site at 50 mph and returns along the same road at 30 mph. The driving takes 4 hours in all. How many miles away is the site?
- **A.** $75$
- **B.** $80$
- **C.** $160$
- **D.** $150$
answer: $75$
verify: {"kind":"solveLinear","equation":"d/50 + d/30 = 4","variable":"d"}
Times: $\frac{d}{50} + \frac{d}{30} = 4$. Multiply by 150: $3d + 5d = 600$, so $8d = 600$ and $d = 75$.

Check: $75 \div 50 = 1.5$ hours and $75 \div 30 = 2.5$ hours; total 4. ✓

If you chose B, you assumed an average speed of 40 mph (the plain average) for 4 hours and halved it. If you chose C, you used 40 mph and did not halve. If you chose D, you gave the round-trip distance.
:::

:::try An apprentice can do a job alone in 15 hours, and a journeyman can do it alone in 10 hours. The apprentice works alone for 3 hours, then the journeyman joins. How many hours do they work together to finish?
- **A.** $4.8$
- **B.** $6$
- **C.** $3$
- **D.** $7.8$
answer: $4.8$
verify: {"kind":"evaluate","expr":"(1-3/15)/(1/15+1/10)"}
Apprentice alone: $3 \times \frac{1}{15} = \frac{1}{5}$ of the job. Left: $\frac{4}{5}$.

Together: $\frac{1}{15} + \frac{1}{10} = \frac{2}{30} + \frac{3}{30} = \frac{5}{30} = \frac{1}{6}$ per hour.

Time: $\frac{4}{5} \div \frac{1}{6} = \frac{4}{5} \times 6 = \frac{24}{5} = 4.8$ hours.

If you chose B, you found the time for the whole job together. If you chose C, you subtracted the 3 solo hours from 6, but the apprentice alone does less than the pair would. If you chose D, you gave the total time from the start.
:::

## Key takeaways
- Name the model from the cues: fee plus rate (linear), area or $-16t^2$ (quadratic), doubling or percent per period (exponential), "alone … together" (rates), "% solution" (pure amount), "simple interest" ($I = Prt$).
- Linear: rate times the variable plus a start. Set equal to a total, or set two models equal.
- Exponential: count periods first; percents multiply; equations become "same base, equal exponents."
- Rates add (work and speeds); times and percents don't.
- Before choosing, check that your number answers the question asked: length or width, hours together or total hours, interest or total.
