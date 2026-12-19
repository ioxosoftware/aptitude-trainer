---
id: modeling-2
title: Quadratic and exponential models
unit: modeling
order: 2
minutes: 25
practice: modeling
---
Not everything grows in a straight line. Areas and thrown objects follow **quadratic** models (with a squared term), and things that double, halve or grow by a percent follow **exponential** models. This lesson covers the versions the test uses.

## Area models
The area of a rectangle is length times width. When one side is described in terms of the other, the area becomes a quadratic expression.

:::example A rectangle's length is 3 more than its width $w$. Write its area.
Width: $w$. Length: $w + 3$.

$$A = w(w + 3)$$

Distribute:

$$A = w^2 + 3w$$
:::

When the area is given, set the expression equal to it, move everything to one side, and factor.

:::example A rectangle's length is 2 feet more than its width, and its area is 48 square feet. Find the width.
Set up the equation:

$$w(w + 2) = 48$$

Distribute and move 48 to the left side:

$$w^2 + 2w - 48 = 0$$

Factor. You need two numbers that multiply to $-48$ and add to 2: those are 8 and $-6$.

$$(w + 8)(w - 6) = 0$$

So $w = -8$ or $w = 6$. A width cannot be negative, so the width is 6 feet (and the length is 8).

Check: $6 \times 8 = 48$. Correct.
:::

> **Tip:** In word problems, throw out a negative answer for a length, a time or a count. The test often lists it as a trap choice.

:::try A room's length is twice its width, and its floor area is 50 square feet. What is the length in feet?
answer: $10$
verify: {"kind":"evaluate","expr":"2*sqrt(50/2)"}
$w \cdot 2w = 50$, so $2w^2 = 50$ and $w^2 = 25$. The width is 5, and the question asks for the **length**: $2 \times 5 = 10$.
:::

## Projectile models
When something is thrown or kicked upward, its height in feet after $t$ seconds is often given as

$$h(t) = -16t^2 + vt + s$$

where $v$ is the starting upward speed and $s$ is the starting height. You never need to build this formula; the test gives it. You need three skills:

1. **Height at a time**: plug in $t$.
2. **When it hits the ground**: the height is 0, so solve $h(t) = 0$. Throw out a negative time.
3. **Maximum height**: the path is symmetric, so the top is reached **halfway between any two times the object is at the same height**. If it starts on the ground, use the two times it is at height 0. If it starts at height $s$, use $t = 0$ and the other time it is back at height $s$. Plug the halfway time in. (This is the same as the vertex formula $t = -\frac{b}{2a}$ from the parabola lesson, which here works out to $t = \frac{v}{32}$.)

:::example A ball is kicked from the ground with $h(t) = -16t^2 + 64t$. When does it land, and how high does it go?
Lands when $h(t) = 0$:

$$-16t^2 + 64t = 0$$

Factor out $-16t$:

$$-16t(t - 4) = 0$$

So $t = 0$ (when it was kicked) or $t = 4$. It lands after 4 seconds.

The top is halfway between 0 and 4, at $t = 2$:

$$h(2) = -16(4) + 64(2) = -64 + 128 = 64$$

The maximum height is 64 feet.
:::

Here $x$ is the time $t$ in seconds and $y$ is the height in feet (the axes use different scales). Tap the grey dots: the ball leaves the ground at $t = 0$, lands at $t = 4$, and peaks at $(2, 64)$, exactly halfway between, because the path is symmetric. On the test you will find these by factoring, without a calculator.

:::graph The kicked ball, h(t) = −16t² + 64t
y = -16x^2 + 64x
window: -1..5, -10..80
:::

When the object starts **above** the ground, the times when $h = 0$ are often messy. Use the starting height instead: it is at height $s$ at $t = 0$, and once more on the way down.

:::example A ball is thrown from a ledge with $h(t) = -16t^2 + 48t + 8$. What is its maximum height?
At $t = 0$ the height is 8. Find the other time it is at 8 feet:

$$-16t^2 + 48t + 8 = 8$$

Subtract 8 from both sides:

$$-16t^2 + 48t = 0$$

Factor out $-16t$:

$$-16t(t - 3) = 0, \text{ so } t = 0 \text{ or } t = 3$$

The top is halfway between 0 and 3, at $t = 1.5$. Square first: $1.5^2 = 2.25$.

$$h(1.5) = -16(2.25) + 48(1.5) + 8 = -36 + 72 + 8 = 44$$

The maximum height is 44 feet. (Check with the formula: $t = \frac{v}{32} = \frac{48}{32} = 1.5$.)
:::

> **Trap:** In $-16t^2$, only $t$ is squared. At $t = 2$, square first to get 4, then multiply: $-16 \times 4 = -64$. Multiplying first and then squaring gives $(-32)^2 = 1024$, which is wrong.

:::try A rock's height in feet is $h(t) = -16t^2 + 32t + 10$. What is its height at $t = 1$?
answer: $26$
verify: {"kind":"evaluate","expr":"-16t^2+32t+10","vars":{"t":1}}
$-16(1) + 32(1) + 10 = -16 + 32 + 10 = 26$.
:::

:::try For $h(t) = -16t^2 + 64t$, at what times is the ball 48 feet high?
answer: $t = 1$ and $t = 3$
verify: {"kind":"quadraticRoots","a":1,"b":-4,"c":3}
Set $-16t^2 + 64t = 48$. Move 48 over: $-16t^2 + 64t - 48 = 0$. Divide every term by $-16$: $t^2 - 4t + 3 = 0$. Factor: $(t - 1)(t - 3) = 0$. It passes 48 feet once going up and once coming down.
:::

## Doubling and halving
In **exponential** change, the amount is **multiplied** by the same number each time period, instead of having the same number added.

If something doubles every period, after $n$ periods it is the start times 2, $n$ times:

$$\text{amount} = \text{start} \times 2^n$$

Halving works the same way with $\frac{1}{2}$: divide by 2 once per period.

The most important step is finding $n$, the **number of periods**:

$$n = \frac{\text{total time}}{\text{time for one doubling (or halving)}}$$

:::example 30 bacteria double every 2 hours. How many are there after 6 hours?
Number of doublings: $6 \div 2 = 3$.

Double 3 times:

$$30 \to 60 \to 120 \to 240$$

Or in one line: $30 \times 2^3 = 30 \times 8 = 240$.
:::

:::example A 640 mg dose is cut in half by the body every 4 hours. How much remains after 12 hours?
Number of halvings: $12 \div 4 = 3$.

Halve 3 times:

$$640 \to 320 \to 160 \to 80$$

80 mg remain.
:::

> **Trap:** Doubling for 6 hours is not "times 6" or "times 12". Count the doubling periods first, then double that many times.

:::try A 400-gram sample loses half its mass every 5 years. How many grams are left after 15 years?
answer: $50$
verify: {"kind":"evaluate","expr":"400*(1/2)^3"}
$15 \div 5 = 3$ halvings: $400 \to 200 \to 100 \to 50$.
:::

As a formula, if an amount $P$ doubles every $k$ time units, then after $t$ time units it is $P \cdot 2^{t/k}$. Tripling uses 3 in place of 2.

:::try A town starts with 200 people, and its population triples every year. Which expression gives the population after $n$ years?
answer: $200 \cdot 3^n$
verify: {"kind":"equivalent","expr":"200*3^n"}
Start at 200 and multiply by 3 once per year, $n$ times.
:::

## Percent growth as repeated multiplication
Growth by a percent each period is also exponential. Adding 10% to an amount is the same as multiplying it by 1.10, because you keep 100% and add 10%.

- Growth of $r\%$ per period: multiply by $1 + \frac{r}{100}$ each period.
- Decay (loss) of $r\%$ per period: multiply by $1 - \frac{r}{100}$ each period.

The percent is taken of the **new** amount each time, so the growth speeds up.

As a formula, a starting amount $P$ that changes by $r\%$ per period is $P\left(1 + \frac{r}{100}\right)^t$ after $t$ periods for growth, or $P\left(1 - \frac{r}{100}\right)^t$ for decay. You can also read a formula backward. In $V = 8000(0.85)^t$, the base 0.85 is less than 1, so the value shrinks: it keeps 85% each period, which means it **loses 15%** each period. A base of 1.04 means it **grows 4%** each period.

:::example \$1,000 earns 10% interest per year, added yearly. What is the balance after 2 years?
Year 1: multiply by 1.1.

$$1000 \times 1.1 = 1100$$

Year 2: multiply the new balance by 1.1. Ten percent of 1100 is 110.

$$1100 + 110 = 1210$$

The balance is \$1,210.
:::

> **Trap:** Adding \$100 each year gives \$1,200. That is wrong for compound growth, because the second year's 10% is taken of \$1,100, not \$1,000.

:::try A colony of 40 insects grows by 50% each week. How many insects are there after 2 weeks?
answer: $90$
verify: {"kind":"evaluate","expr":"40*1.5^2"}
Week 1: 50% of 40 is 20, so $40 + 20 = 60$. Week 2: 50% of 60 is 30, so $60 + 30 = 90$.
:::

:::try A \$20,000 truck loses 10% of its value each year. What is it worth after 2 years?
answer: \$16,200
verify: {"kind":"evaluate","expr":"20000*0.9^2"}
Year 1: 10% of 20,000 is 2,000, leaving 18,000. Year 2: 10% of 18,000 is 1,800, leaving 16,200.
:::

## Linear or exponential? Reading a table
To tell which kind of model fits a table (with $x$ going up by 1 each row), compare consecutive outputs:

| If the outputs... | The model is | Form |
| --- | --- | --- |
| go up or down by the **same amount** each step | linear | $y = mx + b$ |
| are **multiplied by the same number** each step | exponential | $y = a \cdot b^x$ |

In the exponential form, $a$ is the starting value (the output at $x = 0$) and $b$ is the number you multiply by each step.

:::example Which kind of model fits each table?
$$\begin{array}{c|c} x & y \\ \hline 0 & 3 \\ 1 & 6 \\ 2 & 12 \\ 3 & 24 \end{array}$$

Differences: 3, 6, 12. Not constant, so not linear.

Ratios: $6 \div 3 = 2$, $12 \div 6 = 2$, $24 \div 12 = 2$. Always 2, so exponential. Start is 3:

$$y = 3 \cdot 2^x$$

$$\begin{array}{c|c} x & y \\ \hline 0 & 3 \\ 1 & 7 \\ 2 & 11 \\ 3 & 15 \end{array}$$

Differences: 4, 4, 4. Constant, so linear:

$$y = 4x + 3$$
:::

Both tables start at 3 when $x = 0$. The line $4x + 3$ adds 4 each step, while the curve $3 \cdot 2^x$ doubles each step. Tap the grey dots where they cross: the line is ahead at first, but the doubling catches up a little before $x = 2$ and then pulls away fast. Repeated multiplying always overtakes adding in the long run.

:::graph Linear vs exponential
y = 3 * 2^x; label=exponential
y = 4x + 3; label=linear
window: -6..12, 0..14
:::

A table can also **shrink** by a constant ratio. The same test applies; the ratio is just a fraction.

:::example Which equation fits this table? $\begin{array}{c|c} x & y \\ \hline 0 & 324 \\ 1 & 108 \\ 2 & 36 \\ 3 & 12 \end{array}$
Differences: $-216, -72, -24$. Not constant, so not linear.

Ratios: $108 \div 324 = \frac{1}{3}$, $36 \div 108 = \frac{1}{3}$, $12 \div 36 = \frac{1}{3}$. Always $\frac{1}{3}$, so exponential decay. The start (at $x = 0$) is 324:

$$y = 324\left(\frac{1}{3}\right)^x$$

Check $x = 3$: $324 \div 27 = 12$. ✓
:::

> **Tip:** Only compare neighbors when $x$ goes up by the **same** step each row. If $x$ jumps from 1 to 3, one "row" is really two steps.

:::try Which equation fits this table? $\begin{array}{c|c} x & y \\ \hline 0 & 5 \\ 1 & 15 \\ 2 & 45 \\ 3 & 135 \end{array}$
answer: $y = 5 \cdot 3^x$
verify: {"kind":"equivalent","expr":"5*3^x"}
Each output is 3 times the one before, and the start (at $x = 0$) is 5.
:::

## Common mistakes
- **Multiplying by the total time instead of counting periods.** 30 bacteria doubling every 2 hours, after 6 hours: wrong: $30 \times 2^6 = 1920$ or $30 \times 2 \times 6 = 360$. Right: $6 \div 2 = 3$ doublings, $30 \times 2^3 = 240$.
- **Treating compound growth as simple growth.** \$1,000 at 10% for 2 years: wrong: $1000 + 100 + 100 = 1200$. Right: $1000 \times 1.1 \times 1.1 = 1210$.
- **Multiplying by the percent lost instead of the percent kept.** Losing 20% per year: wrong: multiply by 0.2. Right: multiply by $1 - 0.2 = 0.8$.
- **Multiplying before squaring.** $h(t) = -16t^2 + 64t$ at $t = 3$: wrong: $(-16 \cdot 3)^2 = 2304$. Right: $-16(9) + 192 = 48$.
- **Keeping a negative length or time.** $w(w + 2) = 48$ gives $w = 6$ or $w = -8$. Wrong: $-8$. Right: a width must be positive, so $w = 6$.

## Test-level practice
:::try A rectangular panel is 5 inches narrower than it is long, and its area is 84 square inches. What is its length in inches?
- **A.** $7$
- **B.** $12$
- **C.** $17$
- **D.** $-7$
answer: $12$
verify: {"kind":"evaluate","expr":"(5+sqrt(25+4*84))/2"}
Let the length be $L$. The width is $L - 5$, so $L(L - 5) = 84$. Distribute and move 84 over: $L^2 - 5L - 84 = 0$.

Factor: two numbers that multiply to $-84$ and add to $-5$ are $-12$ and $7$. So $(L - 12)(L + 7) = 0$, giving $L = 12$ or $L = -7$. A length must be positive, so $L = 12$. Check: $12 \times 7 = 84$.

If you chose A, you gave the width, not the length. If you chose C, you added 5 to the length, but the length is already the longer side. If you chose D, you kept the negative solution.
:::

:::try A ball is thrown upward from a rooftop. Its height in feet after $t$ seconds is $h(t) = -16t^2 + 32t + 48$. After how many seconds does it hit the ground?
- **A.** $1$
- **B.** $2$
- **C.** $3$
- **D.** $-1$
answer: $3$
verify: {"kind":"evaluate","expr":"(2+sqrt(4+12))/2"}
At the ground $h(t) = 0$: $-16t^2 + 32t + 48 = 0$. Divide every term by $-16$: $t^2 - 2t - 3 = 0$. Factor: $(t - 3)(t + 1) = 0$, so $t = 3$ or $t = -1$. Time cannot be negative, so $t = 3$.

Check: $h(3) = -16(9) + 96 + 48 = -144 + 144 = 0$. Correct.

If you chose A, you found the time of the **maximum** height (halfway between $-1$ and 3), not the landing time. If you chose B, you found when it is back at its starting height of 48 feet. If you chose D, you kept the negative root.
:::

:::try A machine bought for \$12,000 loses 25% of its value each year. What is it worth after 2 years?
- **A.** \$6,000
- **B.** \$6,750
- **C.** \$750
- **D.** \$9,000
answer: \$6,750
verify: {"kind":"evaluate","expr":"12000*0.75^2"}
Losing 25% means keeping 75%, so multiply by 0.75 each year.

Year 1: 25% of 12,000 is 3,000, leaving 9,000. Year 2: 25% of 9,000 is 2,250, leaving 6,750.

If you chose A, you took 25% of the **original** price both years (simple, not compound). If you chose C, you multiplied by 0.25 (the part lost) instead of 0.75. If you chose D, you stopped after one year.
:::

:::try A culture of 250 cells doubles every 20 minutes. How many cells are there after 2 hours?
- **A.** $1{,}000$
- **B.** $3{,}000$
- **C.** $8{,}000$
- **D.** $16{,}000$
answer: $16{,}000$
verify: {"kind":"evaluate","expr":"250*2^6"}
Put the times in the same unit first: 2 hours is 120 minutes. Number of doublings: $120 \div 20 = 6$.

$250 \times 2^6 = 250 \times 64 = 16{,}000$. (Doubling step by step: 500, 1,000, 2,000, 4,000, 8,000, 16,000.)

If you chose A, you used 2 doublings (one per hour). If you chose B, you multiplied $250 \times 2 \times 6$, which is linear thinking. If you chose C, you counted only 5 doublings.
:::

## Key takeaways
- Area models: write length and width in terms of one variable, multiply, set equal to the area, and factor. Discard negative lengths.
- Projectiles: plug in for height, solve $h(t) = 0$ for landing, and find the top halfway between two times with the same height (or at $t = \frac{v}{32}$).
- Doubling or halving: first count the periods (total time $\div$ period), then multiply or divide by 2 that many times.
- Percent growth: multiply by $1 + \frac{r}{100}$ each period. Percent loss: multiply by $1 - \frac{r}{100}$.
- Table test: same amount added means linear. Same number multiplied means exponential.
