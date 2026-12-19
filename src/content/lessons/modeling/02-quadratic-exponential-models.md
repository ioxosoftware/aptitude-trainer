---
id: modeling-2
title: Quadratic and exponential models
unit: modeling
order: 2
minutes: 15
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
2. **When it hits the ground**: the height is 0, so solve $h(t) = 0$.
3. **Maximum height**: the path is symmetric, so the top is reached halfway between the two times it is at ground level. Plug that time in.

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

:::try Which equation fits this table? $\begin{array}{c|c} x & y \\ \hline 0 & 5 \\ 1 & 15 \\ 2 & 45 \\ 3 & 135 \end{array}$
answer: $y = 5 \cdot 3^x$
verify: {"kind":"equivalent","expr":"5*3^x"}
Each output is 3 times the one before, and the start (at $x = 0$) is 5.
:::

## Key takeaways
- Area models: write length and width in terms of one variable, multiply, set equal to the area, and factor. Discard negative lengths.
- Projectiles: plug in for height, solve $h(t) = 0$ for landing, and find the top halfway between the zeros.
- Doubling or halving: first count the periods (total time $\div$ period), then multiply or divide by 2 that many times.
- Percent growth: multiply by $1 + \frac{r}{100}$ each period. Percent loss: multiply by $1 - \frac{r}{100}$.
- Table test: same amount added means linear. Same number multiplied means exponential.
