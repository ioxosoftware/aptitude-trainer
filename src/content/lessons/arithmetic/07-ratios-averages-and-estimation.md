---
id: arithmetic-7
title: Ratios, averages, and estimation
unit: arithmetic
order: 7
minutes: 25
practice: arithmetic
---
Ratios and averages turn up in word problems about mixtures, crews, pay, and scores, and estimation is how you check every answer (and often skip the arithmetic) without a calculator. Proportions like "3 boxes cost \$12, what do 7 cost?" are taught in the linear unit; this lesson covers the other ratio and average questions.

## Ratios: part-to-part and part-to-whole
A **ratio** compares two amounts of the same kind by division. If a crew has 4 electricians and 6 apprentices, the ratio of electricians to apprentices is $4 : 6$, read "4 to 6". It can also be written as a fraction, $\frac{4}{6}$. **Order matters:** apprentices to electricians is $6 : 4$.

Like fractions, ratios simplify by dividing both numbers by a common factor: $4 : 6 = 2 : 3$. That means "for every 2 electricians there are 3 apprentices", whatever the actual crew size.

There are two kinds of ratio, and test questions switch between them:

- **Part-to-part** compares one group to another group: electricians to apprentices, $2 : 3$.
- **Part-to-whole** compares one group to the total: electricians to everyone. Add the parts to get the whole: $2 + 3 = 5$. So electricians are $\frac{2}{5}$ of the crew and apprentices are $\frac{3}{5}$.

:::example A bin holds red and black wire in the ratio $3 : 5$. What fraction of the wire is red? What percent is black?
The whole is $3 + 5 = 8$ parts.

Red is 3 of the 8 parts: $\frac{3}{8}$.

Black is 5 of the 8 parts: $\frac{5}{8} = 0.625 = 62.5\%$.
:::

> **Trap:** A ratio of $3 : 5$ does **not** mean red is $\frac{3}{5}$ of the total. $\frac{3}{5}$ compares red to black. Red to the total is $\frac{3}{8}$.

Before simplifying a ratio, both amounts must be in the **same unit**. Convert first.

:::example Write the ratio of 2 feet to 8 inches in simplest form.
Convert feet to inches: 2 feet $= 24$ inches.

$24 : 8$. Divide both by 8: $3 : 1$.

The 2-foot piece is 3 times as long. (Writing $2 : 8 = 1 : 4$ would be wrong: it mixes units.)
:::

Equivalent ratios all describe the same mix. Drag $k$ to scale the ratio $2 : 3$ up: the point $(2k, 3k)$ shows 2 parts and 3 parts multiplied by $k$. Notice that every equivalent ratio lands on the same straight line through the origin.

:::graph Equivalent ratios of 2 : 3
y = 1.5x
k = 2; range=1..6; step=1
(2k, 3k); label=2k : 3k
window: -2..20, -2..20
:::

:::try A concrete mix uses 7 parts sand to 2 parts cement. What fraction of the mix is cement?
answer: $\frac{2}{9}$
verify: {"kind":"evaluate","expr":"2/(7 + 2)"}
Whole: $7 + 2 = 9$ parts. Cement is 2 of them: $\frac{2}{9}$. (Not $\frac{2}{7}$, which compares cement to sand.)
:::

## Splitting an amount in a ratio
To share an amount in a given ratio, use **parts**:

1. Add the ratio numbers to get the total number of parts.
2. Divide the amount by the total parts to find **one part**.
3. Multiply one part by each ratio number.

This works because a ratio of $4 : 5$ means the amount is made of 9 equal parts, 4 for one person and 5 for the other.

:::example \$360 is split between two workers in the ratio $4 : 5$. How much does each get?
Total parts: $4 + 5 = 9$.

One part: $360 \div 9 = 40$.

Shares: $4 \times 40 = 160$ and $5 \times 40 = 200$.

Check: $160 + 200 = 360$, and $160 : 200$ simplifies (divide by 40) to $4 : 5$.
:::

The same "one part" idea works when the question gives you **one share** or the **difference** between shares instead of the total. Ask: how many parts does the given number stand for?

:::example Copper and steel are in the ratio $5 : 2$. There are 27 more pounds of copper than steel. How many pounds are there in total?
The difference is $5 - 2 = 3$ parts, and that is 27 pounds.

One part: $27 \div 3 = 9$ pounds.

Total: $5 + 2 = 7$ parts, so $7 \times 9 = 63$ pounds. (Copper $45$, steel $18$, and $45 - 18 = 27$.)
:::

:::try \$540 is split among three people in the ratio $2 : 3 : 4$. How much is the largest share?
answer: \$240
verify: {"kind":"evaluate","expr":"540/9*4"}
Parts: $2 + 3 + 4 = 9$. One part: $540 \div 9 = 60$. Largest share: $4 \times 60 = 240$. (The others are \$120 and \$180; all three add to \$540.)
:::

:::try The ratio of apprentices to journeymen at a job site is $3 : 7$. There are 21 journeymen. How many workers are on the site in total?
answer: $30$
verify: {"kind":"evaluate","expr":"21/7*10"}
21 journeymen are 7 parts, so one part is $21 \div 7 = 3$. Apprentices: $3 \times 3 = 9$. Total: $9 + 21 = 30$ (or $10$ parts $\times 3$).
:::

## The mean (average)
The **mean**, usually just called the **average**, shares a total out evenly:

$$\text{mean} = \frac{\text{sum of the values}}{\text{number of values}}$$

If five workers wired 82, 90, 75, 88 and 95 outlets, the mean is the number each would have wired if the total were split equally.

:::example Find the mean of 82, 90, 75, 88, 95.
Sum: $82 + 90 = 172$, $172 + 75 = 247$, $247 + 88 = 335$, $335 + 95 = 430$.

Count: 5 values.

Mean: $430 \div 5 = 86$.
:::

> **Tip:** Add faster with a guess. Guess 85 and track how far each value is from it: $-3, +5, -10, +3, +10$. Those add to $+5$, spread over 5 values is $+1$. Mean $= 85 + 1 = 86$.

Two other "middle" numbers sometimes appear:

- The **median** is the middle value once the values are in order. For 3, 9, 4, 12, 7: in order 3, 4, 7, 9, 12, the median is 7. With an **even** count, the median is the mean of the two middle values: for 2, 5, 8, 11 it is $\frac{5 + 8}{2} = 6.5$.
- The **mode** is the value that appears most often. The **range** is the largest value minus the smallest.

:::try Find the mean of 14, 9, 22, 17, and 8.
answer: $14$
verify: {"kind":"evaluate","expr":"(14+9+22+17+8)/5"}
Sum: $14 + 9 + 22 + 17 + 8 = 70$. Mean: $70 \div 5 = 14$.
:::

## Finding a missing value from an average
The key move is to turn the average back into a **total**:

$$\text{sum} = \text{mean} \times \text{number of values}$$

Totals can be added and subtracted; averages can't. So when a value is missing, added, or removed, work with totals and only divide at the end.

:::example An apprentice scored 82, 79, 91 and 88 on four tests. What score on the fifth test gives an average of 86?
Total needed for an average of 86 over 5 tests: $86 \times 5 = 430$.

Total so far: $82 + 79 + 91 + 88 = 340$.

Fifth score: $430 - 340 = 90$.

Check: $(340 + 90) \div 5 = 430 \div 5 = 86$.
:::

:::example The average of 6 numbers is 20. One number is removed, and the average of the remaining 5 is 18. What number was removed?
Total of all 6: $6 \times 20 = 120$.

Total of the 5 left: $5 \times 18 = 90$.

The removed number is the difference: $120 - 90 = 30$.
:::

:::try Five shipments have an average weight of 46 pounds. Four of them weigh 40, 52, 38, and 50 pounds. How much does the fifth weigh?
answer: $50$
verify: {"kind":"solveLinear","equation":"(40 + 52 + 38 + 50 + w)/5 = 46","variable":"w"}
Total: $5 \times 46 = 230$. Known four: $40 + 52 + 38 + 50 = 180$. Fifth: $230 - 180 = 50$ pounds.
:::

## Weighted averages
When two groups of **different sizes** are combined, the overall average is **not** the average of the two averages. The bigger group pulls the result toward its own average. Use totals again:

$$\text{overall mean} = \frac{\text{total of group 1} + \text{total of group 2}}{\text{size of group 1} + \text{size of group 2}}$$

:::example 10 workers average \$24 an hour and 30 workers average \$20 an hour. What is the average hourly pay of all 40?
Totals: $10 \times 24 = 240$ and $30 \times 20 = 600$.

Overall: $\frac{240 + 600}{40} = \frac{840}{40} = 21$.

The average is \$21, not \$22 (the plain average of 24 and 20). There are three times as many \$20 workers, so the result sits closer to \$20.
:::

The same idea prices a **mixture**: total cost divided by total amount.

:::example 3 pounds of a \$4-per-pound compound are mixed with 1 pound of an \$8-per-pound compound. What does the mixture cost per pound?
Total cost: $3 \times 4 + 1 \times 8 = 12 + 8 = 20$ dollars.

Total weight: $3 + 1 = 4$ pounds.

Price: $20 \div 4 = 5$ dollars per pound. (Closer to \$4, because most of the mix is the \$4 compound.)
:::

> **Tip:** A weighted average always lands **between** the two group averages, closer to the bigger group. Any answer choice outside that range, or on the wrong side of the middle, is out.

:::try A class of 12 averaged 80 on a test, and a class of 8 averaged 90. What was the average of all 20 students?
answer: $84$
verify: {"kind":"evaluate","expr":"(12*80 + 8*90)/20"}
Totals: $12 \times 80 = 960$ and $8 \times 90 = 720$. Overall: $\frac{960 + 720}{20} = \frac{1680}{20} = 84$. It is below 85 (the middle), because the 80-class is bigger.
:::

## Rounding and estimating to eliminate choices
**Rounding** to a place: look at the digit just to the right of that place. If it is 5 or more, round up; if it is 4 or less, round down. Then drop or zero out everything after the place.

- $3{,}476.519$ to the nearest hundred: the tens digit is 7, so round up to $3{,}500$.
- $3{,}476.519$ to the nearest tenth: the hundredths digit is 1, so round down to $3{,}476.5$.

**Estimating** means rounding each number to something easy, doing the easy calculation, and using the result to judge the size of the answer. On a multiple-choice test, the choices are often far apart (a misplaced decimal point gives an answer 10 times too big), so an estimate can pick the answer by itself.

:::example $4.8 \times 61.2 = $ ? Choices: $2.9376$, $29.376$, $293.76$, $2{,}937.6$.
Estimate: $4.8 \approx 5$ and $61.2 \approx 60$, so the answer is about $5 \times 60 = 300$.

Only $293.76$ is close to 300. Done, no long multiplication needed.

(The digits $29376$ come from $48 \times 612$. The estimate tells you where the point goes.)
:::

:::example Which choice is closest to $\dfrac{397 \times 0.26}{1.95}$? Choices: 0.5, 5, 50, 500.
Round to friendly numbers: $397 \approx 400$, $0.26 \approx 0.25 = \frac{1}{4}$, $1.95 \approx 2$.

$400 \times \frac{1}{4} = 100$, and $100 \div 2 = 50$.

Closest: **50**. (The exact value is about $52.9$.)
:::

> **Tip:** Two more fast checks. **Last digit:** $4.8 \times 61.2$ must end in 6, because $8 \times 2 = 16$. **Size:** for positive numbers, multiplying by a number less than 1 makes the answer smaller, and dividing by a number less than 1 makes it bigger.

:::try Round $3{,}476.519$ to the nearest tenth.
answer: $3476.5$
verify: {"kind":"evaluate","expr":"round(3476.519 * 10) / 10"}
The tenths digit is 5. The next digit to the right (hundredths) is 1, which is less than 5, so the 5 stays: $3{,}476.5$.
:::

:::try Which is closest to $\dfrac{6.1 \times 0.198}{0.0302}$?
- **A.** $0.4$
- **B.** $4$
- **C.** $40$
- **D.** $400$
answer: C — 40
Round: $6.1 \approx 6$, $0.198 \approx 0.2$, $0.0302 \approx 0.03$.

$6 \times 0.2 = 1.2$, and $1.2 \div 0.03 = 120 \div 3 = 40$. **(C)**

Dividing by a small number like $0.03$ makes the answer much bigger than the top, so (A) and (B) are out at once.
:::

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Using a part-to-part ratio as a fraction of the whole | ratio $3 : 5$, so red is $\frac{3}{5}$ | red is $\frac{3}{3 + 5} = \frac{3}{8}$ |
| Simplifying a ratio with mixed units | 2 ft to 8 in is $1 : 4$ | 24 in to 8 in is $3 : 1$ |
| Treating a given share as one part | ratio $3 : 7$ with 21 journeymen: total $21 \times 10$ | 21 is 7 parts, so one part is 3: total $30$ |
| Averaging the averages | 10 at \$24 and 30 at \$20 average \$22 | use totals: $\frac{240 + 600}{40} = 21$ |
| Subtracting averages instead of totals | avg of 6 is 20, avg of 5 is 18, removed $= 2$ | $120 - 90 = 30$ |
| Rounding from the wrong digit | $3{,}476.519$ to tenths: $3{,}476.6$ | look only at the hundredths digit (1): $3{,}476.5$ |

## Test-level practice
:::try Copper and aluminum wire in a scrap bin are in the ratio $5 : 3$ by weight. There are 24 more pounds of copper than aluminum. What is the total weight of wire in the bin, in pounds?
- **A.** $36$
- **B.** $60$
- **C.** $96$
- **D.** $192$
answer: $96$
verify: {"kind":"evaluate","expr":"24/(5-3)*(5+3)"}
The difference is $5 - 3 = 2$ parts, and that equals 24 pounds. One part: $24 \div 2 = 12$ pounds.

Total: $5 + 3 = 8$ parts, so $8 \times 12 = 96$ pounds. **(C)**

Check: copper $60$, aluminum $36$, difference $24$.

If you chose A, you found only the aluminum. If you chose B, you found only the copper. If you chose D, you treated the 24-pound difference as one part instead of two.
:::

:::try Over 6 days, a crew installed an average of 42 fixtures per day. Over the first 5 days, the average was 40 per day. How many fixtures did the crew install on day 6?
- **A.** $44$
- **B.** $52$
- **C.** $41$
- **D.** $252$
answer: $52$
verify: {"kind":"solveLinear","equation":"5*40 + d = 6*42","variable":"d"}
Totals: all 6 days, $6 \times 42 = 252$. First 5 days, $5 \times 40 = 200$.

Day 6: $252 - 200 = 52$. **(B)**

Check: $\frac{200 + 52}{6} = \frac{252}{6} = 42$.

If you chose A, you assumed day 6 only needed to be 2 above the target, as if averages added like totals. If you chose C, you averaged 40 and 42. If you chose D, you stopped at the 6-day total.
:::

:::try A supplier mixes 6 pounds of a sealing compound that costs \$3.50 per pound with 4 pounds of one that costs \$6.00 per pound. What is the cost per pound of the mixture?
- **A.** \$4.50
- **B.** \$4.75
- **C.** \$9.50
- **D.** \$45.00
answer: \$4.50
verify: {"kind":"evaluate","expr":"(6*3.5 + 4*6)/10"}
Total cost: $6 \times 3.50 = 21$ and $4 \times 6 = 24$, so $21 + 24 = 45$ dollars.

Total weight: $6 + 4 = 10$ pounds. Price: $45 \div 10 = 4.50$ per pound. **(A)**

If you chose B, you averaged \$3.50 and \$6.00 without weighting: there is more of the cheaper compound, so the price must be below \$4.75. If you chose C, you added the two prices. If you chose D, you gave the total cost, not the cost per pound.
:::

:::try A box holds red and black connectors in the ratio $3 : 5$, with 40 connectors in all. How many red connectors must be added so that the ratio of red to black becomes $1 : 1$?
- **A.** $2$
- **B.** $10$
- **C.** $15$
- **D.** $25$
answer: $10$
verify: {"kind":"evaluate","expr":"40/8*5 - 40/8*3"}
Parts: $3 + 5 = 8$, so one part is $40 \div 8 = 5$ connectors. Red: $3 \times 5 = 15$. Black: $5 \times 5 = 25$.

A $1 : 1$ ratio needs as many red as black, 25. Add $25 - 15 = 10$ red. **(B)**

If you chose A, you subtracted the ratio numbers ($5 - 3$) without turning parts into connectors. If you chose C, you gave the number of red connectors already there. If you chose D, you gave the number of black connectors.
:::

## Key takeaways
- A ratio $a : b$ compares two parts. The whole is $a + b$ parts, so the first part is $\frac{a}{a + b}$ of the total.
- Put both amounts in the same unit before simplifying a ratio.
- Splitting in a ratio: total parts, then one part, then multiply. If you're given a share or a difference, ask how many parts it stands for.
- Mean $=$ sum $\div$ count, so sum $=$ mean $\times$ count. Work with totals for missing, added, or removed values.
- A weighted average uses totals and lands closer to the bigger group. Never average the averages.
- Round friendly numbers, estimate, and eliminate choices that are the wrong size.
