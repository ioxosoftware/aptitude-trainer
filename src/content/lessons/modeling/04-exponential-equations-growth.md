---
id: modeling-4
title: Exponential equations and growth problems
unit: modeling
order: 4
minutes: 28
practice: modeling
---
*Quadratic and exponential models* ran exponential models forward: start, multiply, get the amount. This lesson runs them backward: solving equations with the unknown in the exponent, finding how long a decay takes or how often something doubles, and doing compound growth by hand with friendly numbers.

## Solving by matching bases
An **exponential equation** has the unknown in an exponent, like $2^x = 32$. Without a calculator, the method is to write both sides as a power of the **same base**. Then the exponents must be equal:

$$\text{If } b^m = b^n \text{, then } m = n \qquad (b \text{ positive and not } 1)$$

Why it works: the powers of 2 are 2, 4, 8, 16, 32, … and each value appears only once. If $2^x = 2^5$, the only exponent that gives 32 is 5. (Base 1 fails because $1^m = 1$ for every $m$.)

Know these powers on sight. They are the whole toolkit for this lesson:

| Base | Powers (exponent 1, 2, 3, …) |
| --- | --- |
| 2 | 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 |
| 3 | 3, 9, 27, 81, 243, 729 |
| 4 | 4, 16, 64, 256 |
| 5 | 5, 25, 125, 625 |
| 10 | 10, 100, 1000, 10000 |

:::example Solve $2^x = 32$.
Write 32 as a power of 2: $32 = 2 \times 2 \times 2 \times 2 \times 2 = 2^5$.

$$2^x = 2^5$$

The bases match, so the exponents match: $x = 5$.
:::

:::example Solve $3^{x+1} = 81$.
$81 = 3^4$, so

$$3^{x+1} = 3^4$$

Set the exponents equal and solve the linear equation:

$$x + 1 = 4, \quad x = 3$$

Check: $3^{3+1} = 3^4 = 81$. ✓
:::

If a number multiplies the power, **divide it off first**. The exponent belongs only to its base.

:::example Solve $5 \cdot 2^x = 80$.
Divide both sides by 5:

$$2^x = 16 = 2^4$$

So $x = 4$. Check: $5 \times 16 = 80$. ✓
:::

> **Trap:** $5 \cdot 2^x$ is **not** $10^x$. Order of operations does the power first, so only the 2 is raised to $x$.

:::try Solve $7 \cdot 3^{x-2} = 63$.
answer: $x = 4$
verify: {"kind":"solveLinear","equation":"7*3^(x-2) = 63"}
Divide by 7: $3^{x-2} = 9 = 3^2$. Exponents match: $x - 2 = 2$, so $x = 4$. Check: $7 \cdot 3^2 = 63$. ✓
:::

## Rewriting with a common base
Often the two sides are not powers of the same number as written, like $4^x = 8$. 8 is not a power of 4. But both 4 and 8 are powers of **2**. Rewrite both sides in base 2, then use the power rule $(a^m)^n = a^{mn}$ from *Exponent rules*.

| Number | Power of 2 | Number | Power of 3 |
| --- | --- | --- | --- |
| 4 | $2^2$ | 9 | $3^2$ |
| 8 | $2^3$ | 27 | $3^3$ |
| 16 | $2^4$ | 81 | $3^4$ |
| 32 | $2^5$ | 243 | $3^5$ |

Powers of 5 work the same way: $25 = 5^2$, $125 = 5^3$.

:::example Solve $4^x = 8$.
Rewrite: $4 = 2^2$ and $8 = 2^3$.

$$(2^2)^x = 2^3$$

Power rule: multiply the exponents.

$$2^{2x} = 2^3$$

$$2x = 3, \quad x = \frac{3}{2}$$

Check: $4^{3/2}$ means the square root of 4, cubed: $2^3 = 8$. ✓
:::

When **both** sides have the unknown, rewrite both and solve the linear equation. Keep the parentheses so the multiplier reaches every term.

:::example Solve $9^{x+1} = 27^x$.
$9 = 3^2$ and $27 = 3^3$:

$$3^{2(x+1)} = 3^{3x}$$

Exponents equal:

$$2(x + 1) = 3x$$

Distribute:

$$2x + 2 = 3x, \quad x = 2$$

Check: $9^3 = 729$ and $27^2 = 729$. ✓
:::

> **Trap:** For $4^x = 8$, "4 times 2 is 8, so $x = 2$" is wrong: $4^2 = 16$. The exponent counts how many 4s are **multiplied**, so compare powers of a shared base instead.

:::try Solve $8^x = 32$.
answer: $x = \frac{5}{3}$
verify: {"kind":"solveLinear","equation":"3x = 5","variable":"x"}
$8 = 2^3$ and $32 = 2^5$, so $2^{3x} = 2^5$. Then $3x = 5$ and $x = \frac{5}{3}$.
:::

:::try Solve $25^{x-1} = 125$.
answer: $x = \frac{5}{2}$
verify: {"kind":"solveLinear","equation":"25^(x-1) = 125"}
$25 = 5^2$ and $125 = 5^3$, so $5^{2(x-1)} = 5^3$. Then $2x - 2 = 3$, $2x = 5$, $x = \frac{5}{2}$.
:::

## Fractions, 1, and roots on the other side
When the right side is 1, a fraction, a decimal, or a square root, the zero, negative and fractional exponents from *Exponent rules* turn it into a power:

| The number | As a power | Example |
| --- | --- | --- |
| 1 | $b^0$ | $6^x = 1$ gives $x = 0$ |
| $\frac{1}{b^n}$ | $b^{-n}$ | $\frac{1}{8} = 2^{-3}$ |
| $\sqrt{b}$ | $b^{1/2}$ | $\sqrt{3} = 3^{1/2}$ |
| $\frac{1}{b}$ as a base | $b^{-1}$ | $\left(\frac{1}{2}\right)^x = 2^{-x}$ |

:::example Solve $2^x = \frac{1}{8}$.
$\frac{1}{8} = \frac{1}{2^3} = 2^{-3}$. So $2^x = 2^{-3}$ and $x = -3$.

Check: $2^{-3} = \frac{1}{2^3} = \frac{1}{8}$. ✓
:::

:::example Solve $10^x = 0.001$.
$0.001 = \frac{1}{1000} = \frac{1}{10^3} = 10^{-3}$. So $x = -3$.
:::

:::example Solve $9^x = 3$.
$9 = 3^2$ and $3 = 3^1$: $3^{2x} = 3^1$, so $2x = 1$ and $x = \frac{1}{2}$. (Taking a square root is the same as raising to the $\frac{1}{2}$ power: $\sqrt{9} = 3$. ✓)
:::

:::example Solve $\left(\frac{1}{2}\right)^x = 16$.
$\frac{1}{2} = 2^{-1}$, so the left side is $(2^{-1})^x = 2^{-x}$. The right side is $2^4$.

$$-x = 4, \quad x = -4$$

Check: $\left(\frac{1}{2}\right)^{-4}$ flips to $2^4 = 16$. ✓ A base smaller than 1 makes big numbers only with negative exponents.
:::

:::try Solve $\left(\frac{1}{3}\right)^x = 81$.
answer: $x = -4$
verify: {"kind":"solveLinear","equation":"(1/3)^x = 81"}
$\frac{1}{3} = 3^{-1}$, so the left side is $3^{-x}$. $81 = 3^4$. Then $-x = 4$, so $x = -4$.
:::

## Half-life and doubling: working backward
The models from *Quadratic and exponential models*:

$$\text{amount} = \text{start} \times 2^{t/k} \quad (\text{doubles every } k) \qquad \text{amount} = \text{start} \times \left(\tfrac{1}{2}\right)^{t/h} \quad (\text{half-life } h)$$

The exponent $\frac{t}{k}$ is the **number of periods**. Test questions run these backward in three ways. All three start the same: divide to find the **ratio** (end ÷ start), and write it as a power of 2.

**1. How long?**

:::example A sample of 80 grams has a half-life of 6 days. After how many days are 5 grams left?
Ratio: $\frac{5}{80} = \frac{1}{16} = \left(\frac{1}{2}\right)^4$. So 4 half-lives pass.

Each half-life is 6 days: $4 \times 6 = 24$ days.

Halving step by step agrees: $80 \to 40 \to 20 \to 10 \to 5$ is 4 halvings.

Equation version: $80\left(\frac{1}{2}\right)^{t/6} = 5$. Divide by 80: $\left(\frac{1}{2}\right)^{t/6} = \frac{1}{16} = \left(\frac{1}{2}\right)^4$, so $\frac{t}{6} = 4$ and $t = 24$.
:::

The curve shows the 80-gram sample, with days across and grams up (different scales). The dots mark every 6 days: the amount halves each time, and $(24, 5)$ is the answer above. Drag $h$, the half-life, and watch a shorter half-life make the curve drop faster. The curve never reaches 0; it only halves again and again.

:::graph Half-life of an 80-gram sample
y = 80(1/2)^(x/h)
h = 6; range=2..12; step=1
(6, 40)
(12, 20)
(18, 10)
(24, 5); label=5 g
window: 0..36, -5..90
:::

**2. How often does it double?**

:::example A culture grows from 300 cells to 4,800 cells in 12 hours, doubling at a steady rate. How long does each doubling take?
Ratio: $4800 \div 300 = 16 = 2^4$. So it doubled 4 times.

Four doublings in 12 hours: $12 \div 4 = 3$ hours per doubling.
:::

**3. What was the start?** Undo the halvings by doubling back.

:::example A substance has a half-life of 5 years. After 15 years, 40 grams remain. How much was there at the start?
$15 \div 5 = 3$ half-lives passed. Undo them by doubling 3 times:

$$40 \to 80 \to 160 \to 320$$

There were 320 grams. Check: $320 \times \left(\frac{1}{2}\right)^3 = 320 \div 8 = 40$. ✓
:::

> **Trap:** The ratio is **not** the number of periods. In example 1 the ratio is 16, but only 4 half-lives pass, because $2^4 = 16$.

:::try A 2,400 mg sample has a half-life of 8 hours. After how many hours are 150 mg left?
answer: $32$
verify: {"kind":"solveLinear","equation":"2400*(1/2)^(t/8) = 150","variable":"t"}
Ratio: $\frac{150}{2400} = \frac{1}{16} = \left(\frac{1}{2}\right)^4$, so 4 half-lives: $4 \times 8 = 32$ hours. ($2400 \to 1200 \to 600 \to 300 \to 150$.)
:::

:::try A town's population grew from 500 to 4,000 in 15 years, doubling at a steady rate. How many years does each doubling take?
answer: $5$
verify: {"kind":"solveLinear","equation":"500*2^(15/k) = 4000","variable":"k"}
Ratio: $4000 \div 500 = 8 = 2^3$, so 3 doublings in 15 years: $15 \div 3 = 5$ years each.
:::

## Compound growth by hand
Growth of $r\%$ per period means multiplying by $1 + \frac{r}{100}$ each period. Without a calculator, do it **one period at a time**, finding the percent with friendly pieces:

| Percent | Quick way | Of 6,400 |
| --- | --- | --- |
| 10% | move the decimal one place left | 640 |
| 5% | half of 10% | 320 |
| 20% | double 10% | 1,280 |
| 1% | move the decimal two places left | 64 |
| 15% | 10% + 5% | 960 |

:::example \$5,000 grows by 20% each year, compounded yearly. After how many whole years does it first pass \$8,000?
Go year by year, adding 20% (double the 10%) of the **current** balance:

- Year 1: 20% of 5,000 is 1,000, so 6,000.
- Year 2: 20% of 6,000 is 1,200, so 7,200.
- Year 3: 20% of 7,200 is 1,440, so 8,640.

It first passes \$8,000 after 3 years.
:::

The **growth factor** over several periods is the product of the yearly factors. 10% a year for 2 years is $1.1 \times 1.1 = 1.21$, which is **21%** total, not 20%. For 3 years, $1.1^3 = 1.331$, which is 33.1%.

Increases and decreases **multiply**, too. They do not cancel:

:::example A price rises 20%, then falls 20%. What is the overall change?
Start with an easy number, \$100.

Up 20%: $100 \times 1.2 = 120$. Down 20% of the **new** price: 20% of 120 is 24, so $120 - 24 = 96$.

Overall: \$100 became \$96, a **4% decrease**. In factors: $1.2 \times 0.8 = 0.96$.
:::

> **Tip:** Picking a start of 100 turns any percent-change chain into easy arithmetic, and the final number is the overall percent.

:::try \$8,000 earns 5% interest per year, compounded yearly. What is the balance after 2 years?
answer: \$8,820
verify: {"kind":"evaluate","expr":"8000*1.05^2"}
Year 1: 5% of 8,000 is 400 (half of 800), so 8,400. Year 2: 5% of 8,400 is 420, so 8,820.
:::

## Writing the exponential model
"Which expression gives…" questions test whether you can build the model. Every exponential model is **start × factor$^{\text{number of periods}}$**:

| Situation | Model after time $t$ |
| --- | --- |
| Doubles every $k$ | $P \cdot 2^{t/k}$ |
| Triples every $k$ | $P \cdot 3^{t/k}$ |
| Half-life $h$ | $P \left(\frac{1}{2}\right)^{t/h}$ |
| Grows $r$ per period ($r$ a decimal) | $P(1 + r)^t$ |
| Shrinks $r$ per period | $P(1 - r)^t$ |

Check any model by plugging in one period: after exactly one doubling time, the model must give $2P$.

:::example A 500 mg sample has a half-life of 20 years. Which expression gives the amount after $t$ years?
Start 500, factor $\frac{1}{2}$, number of periods $\frac{t}{20}$:

$$500\left(\frac{1}{2}\right)^{t/20}$$

Check at $t = 20$: $500 \times \frac{1}{2} = 250$, half the start. ✓
:::

**Unit mismatch.** If the period and $t$ use different units, convert first. A half-life of 6 hours with $t$ measured in **days**: one day has $24 \div 6 = 4$ half-lives, so the model is $P\left(\frac{1}{2}\right)^{4t}$.

:::example A car bought for \$22,000 loses 15% of its value each year. Which expression gives its value after $t$ years?
Losing 15% means keeping 85%, so the factor is $1 - 0.15 = 0.85$:

$$22000(0.85)^t$$
:::

:::try A colony of 900 cells triples every 4 hours. Which expression gives the number of cells after $t$ hours?
answer: $900 \cdot 3^{t/4}$
verify: {"kind":"equivalent","expr":"900*3^(t/4)"}
Start 900, factor 3, and $\frac{t}{4}$ tripling periods. Check: at $t = 4$ the model gives $900 \times 3 = 2700$. ✓
:::

## Common mistakes
- **Matching the wrong thing.** $4^x = 8$: wrong: $x = 2$ (because $4 \times 2 = 8$). Right: $2^{2x} = 2^3$, so $x = \frac{3}{2}$.
- **Combining the multiplier with the base.** $5 \cdot 2^x = 80$: wrong: $10^x = 80$. Right: divide by 5 first, $2^x = 16$, $x = 4$.
- **Losing the sign with a fraction base.** $\left(\frac{1}{2}\right)^x = 16$: wrong: $x = 4$. Right: $2^{-x} = 2^4$, so $x = -4$.
- **Using the ratio as the number of periods.** 80 g down to 5 g with a 6-day half-life: wrong: ratio 16, so $16 \times 6 = 96$ days. Right: $16 = 2^4$, so 4 half-lives, 24 days.
- **Letting percent changes cancel.** Up 20% then down 20%: wrong: no change. Right: $1.2 \times 0.8 = 0.96$, a 4% loss.

## Test-level practice
:::try If $9^x = 27^{x-1}$, what is the value of $x$?
- **A.** $1$
- **B.** $3$
- **C.** $-3$
- **D.** $\frac{3}{2}$
answer: $3$
verify: {"kind":"solveLinear","equation":"9^x / 27^(x - 1) = 1"}
$9 = 3^2$ and $27 = 3^3$: $3^{2x} = 3^{3(x-1)}$. Exponents equal: $2x = 3x - 3$, so $x = 3$.

Check: $9^3 = 729$ and $27^2 = 729$. ✓

If you chose A, you forgot to distribute the 3: $2x = 3x - 1$. If you chose C, you slipped a sign moving terms across. If you chose D, you wrote 27 as $9^3$, but $9^3 = 729$; 27 is $9 \times 3$, not $9^3$.
:::

:::try A 960 mg sample of a medicine has a half-life of 5 hours. After how many hours will 60 mg remain?
- **A.** $16$
- **B.** $20$
- **C.** $80$
- **D.** $4$
answer: $20$
verify: {"kind":"solveLinear","equation":"960*(1/2)^(t/5) = 60","variable":"t"}
Ratio: $\frac{60}{960} = \frac{1}{16} = \left(\frac{1}{2}\right)^4$, so 4 half-lives. $4 \times 5 = 20$ hours. ($960 \to 480 \to 240 \to 120 \to 60$.)

If you chose A, you gave the ratio, not a time. If you chose C, you multiplied the ratio 16 by 5 instead of the number of half-lives. If you chose D, you gave the number of half-lives, not the hours.
:::

:::try A town of 50,000 people grows by 10% per year. What is its population after 3 years?
- **A.** $65{,}000$
- **B.** $66{,}550$
- **C.** $55{,}000$
- **D.** $60{,}500$
answer: $66{,}550$
verify: {"kind":"evaluate","expr":"50000*1.1^3"}
Year by year, adding 10% of the current population: $50{,}000 \to 55{,}000 \to 60{,}500 \to 66{,}550$. (Or $50{,}000 \times 1.331$.)

If you chose A, you added 5,000 each year (simple growth). If you chose C, you stopped after 1 year. If you chose D, you stopped after 2 years.
:::

:::try A 400-gram sample has a half-life of 12 hours. Which expression gives the number of grams left after $d$ days?
- **A.** $400\left(\frac{1}{2}\right)^{d/12}$
- **B.** $400\left(\frac{1}{2}\right)^{2d}$
- **C.** $400\left(\frac{1}{2}\right)^{12d}$
- **D.** $400\left(\frac{1}{2}\right)^{d/2}$
answer: $400\left(\frac{1}{2}\right)^{2d}$
verify: {"kind":"equivalent","expr":"400*(1/2)^((24d)/12)"}
A day is 24 hours, which holds $24 \div 12 = 2$ half-lives. After $d$ days, $2d$ half-lives have passed.

Check B at $d = 1$: $400 \times \frac{1}{4} = 100$ grams. Halving twice in one day: $400 \to 200 \to 100$. ✓

If you chose A, you treated $d$ as hours. If you chose C, you multiplied by 12 instead of counting half-lives per day. If you chose D, you gave one half-life every 2 days.
:::

## Key takeaways
- To solve $b^{\text{something}} = $ number, write both sides as powers of the same base and set the exponents equal.
- Divide off any multiplier first. Rewrite 4, 8, 16, 32 in base 2; 9, 27, 81 in base 3; 25, 125 in base 5.
- $1 = b^0$, $\frac{1}{b^n} = b^{-n}$, $\sqrt{b} = b^{1/2}$, and $\left(\frac{1}{b}\right)^x = b^{-x}$.
- Half-life and doubling backward: ratio $=$ end $\div$ start, write it as $2^n$; $n$ is the number of periods.
- Compound growth by hand: one period at a time, percent of the **current** amount. Percent changes multiply; they don't cancel.
- Models are start $\times$ factor$^{\text{periods}}$. Check by plugging in one period, and convert units first.
