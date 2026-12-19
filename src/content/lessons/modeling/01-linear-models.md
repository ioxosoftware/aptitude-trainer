---
id: modeling-1
title: Linear models
unit: modeling
order: 1
minutes: 23
practice: modeling
---
A **model** is an equation that describes a real situation, like the cost of a job or the wire left on a spool. Linear models are the most common word problems on the test, and almost all of them follow one pattern.

## Fixed amount plus a rate
Many costs have two parts: a **fixed** part you pay once no matter what, and a **rate** you pay for each unit (each hour, each mile, each item).

$$\text{total} = \text{fixed amount} + \text{rate} \times \text{number of units}$$

This is a linear equation $y = mx + b$ in disguise: the rate is the slope $m$, and the fixed amount is the starting value $b$.

:::example An electrician charges a \$50 trip fee plus \$40 per hour. Write a model and find the cost of a 3-hour job.
Let $h$ be the number of hours and $C$ the cost in dollars.

Fixed part: 50. Rate: 40 per hour.

$$C = 50 + 40h$$

Put in $h = 3$:

$$C = 50 + 40(3) = 50 + 120 = 170$$

The job costs \$170.
:::

:::try A cable service charges \$25 to set up plus \$15 per month. What is the total cost for the first 8 months?
answer: \$145
verify: {"kind":"evaluate","expr":"25+15m","vars":{"m":8}}
$25 + 15(8) = 25 + 120 = 145$.
:::

The same pattern works for amounts that go **down**. Then the rate is subtracted.

:::example A spool holds 800 feet of wire. A crew uses 60 feet per day. Write a model for the feet left after $d$ days.
Start: 800. Each day takes away 60.

$$L = 800 - 60d$$

After 5 days: $L = 800 - 300 = 500$ feet.
:::

:::try Using $L = 800 - 60d$, how many feet of wire are left after 9 days?
answer: $260$
verify: {"kind":"evaluate","expr":"800-60d","vars":{"d":9}}
$800 - 60(9) = 800 - 540 = 260$.
:::

## What the numbers in a model mean
Some questions give you the model and ask what one of its numbers **means**. Use the pattern:

- The number **multiplied by the variable** is the rate: how much the total changes for each one unit. It is the slope.
- The number **standing alone** is the fixed or starting amount: the total when the variable is 0. It is the intercept.

:::example The cost in dollars of $n$ sticks of conduit, including delivery, is $C = 25 + 18n$. What do 25 and 18 mean?
18 is multiplied by $n$, the number of sticks. Each extra stick adds \$18, so 18 is the **cost of each stick**.

25 stands alone. Even with $n = 0$ sticks you pay \$25, so 25 is the **delivery fee**.
:::

The units of the rate are "units of the total **per** unit of the variable": dollars per stick, feet per day, degrees per hour.

A negative rate means the total **decreases**. In $T = 72 - 3h$, where $T$ is a temperature and $h$ is hours, the temperature starts at 72 and drops 3 degrees every hour.

Questions can also ask what a **result** means, like when the model reaches zero. Answer in the words of the situation.

:::example The balance on a tool loan, in dollars, after $w$ weekly payments is $B = 960 - 40w$. What do 960 and 40 mean, and when is the loan paid off?
960 stands alone, so it is the balance at $w = 0$: the **amount borrowed**.

40 multiplies $w$ and is subtracted, so the balance **drops \$40 with each weekly payment**. That is the size of the payment.

Paid off means the balance is 0:

$$960 - 40w = 0$$

$$40w = 960, \quad w = 24$$

The loan is paid off after 24 weekly payments.
:::

:::try In $W = 150 + 12t$, $W$ is the weight in pounds of a water tank after $t$ minutes of filling. What does 12 represent?
answer: The tank gains 12 pounds each minute.
12 is multiplied by $t$, so it is the rate: pounds added per minute. (150 is the tank's weight at $t = 0$, before filling starts.)
:::

## Working backward and building a model
**Working backward.** If the question gives the total and asks for the number of units, set the model equal to the total and solve.

:::example The electrician's bill (\$50 plus \$40 per hour) was \$290. How many hours did the job take?
Set the model equal to 290:

$$50 + 40h = 290$$

Subtract 50:

$$40h = 240$$

Divide by 40:

$$h = 6$$
:::

**"At most" questions.** If the bill can be **at most** some amount, solve the same way and then take the largest whole number that fits.

:::try A phone plan costs \$30 per month plus \$0.05 per text. If the bill can be at most \$40, what is the greatest number of texts that can be sent?
answer: $200$
verify: {"kind":"evaluate","expr":"(40-30)/0.05"}
$30 + 0.05t \le 40$, so $0.05t \le 10$. Dividing by 0.05 is the same as multiplying by 20: $t \le 200$.
:::

When the division does not come out even, the wording decides which way to round. "At most" (a limit you cannot go over) means round **down**. "At least" (a goal you must reach) means round **up**.

:::example A crew costs \$25 to call out plus \$7 per hour. (a) With at most \$100, what is the greatest number of whole hours? (b) How many whole hours must the crew work so the bill is at least \$100?
Both parts start from the same equation:

$$25 + 7h = 100$$

Subtract 25:

$$7h = 75$$

Divide by 7: $75 \div 7 = 10$ with 5 left over, so $h = 10\frac{5}{7}$, between 10 and 11.

(a) At most \$100: 11 hours would cost $25 + 77 = 102$, which is too much. 10 hours costs $25 + 70 = 95$. Round **down**: 10 hours.

(b) At least \$100: 10 hours gives only \$95, which falls short. 11 hours gives \$102. Round **up**: 11 hours.
:::

**Building a model from two data points.** If you are told two totals, find the rate from them, just like a slope.

:::example A taxi fare is a linear function of distance. A 2-mile ride costs \$11 and a 5-mile ride costs \$20. What does a 10-mile ride cost?
Rate: the extra 3 miles cost an extra \$9.

$$\text{rate} = \frac{20 - 11}{5 - 2} = \frac{9}{3} = 3 \text{ dollars per mile}$$

Fixed part: a 2-mile ride is \$11, and 2 miles of that is $2 \times 3 = 6$ dollars.

$$\text{fixed} = 11 - 6 = 5$$

Model: $C = 5 + 3m$. For 10 miles:

$$C = 5 + 3(10) = 35$$

The ride costs \$35.
:::

## Break-even and comparing two plans
**Break-even** is the point where money coming in equals money going out, so profit is zero.

- **Revenue** is money coming in: price $\times$ number sold.
- **Cost** is money going out: fixed costs plus cost per item $\times$ number made.
- **Profit** $=$ revenue $-$ cost.

To find break-even, set revenue equal to cost and solve.

:::example A shop's fixed costs are \$300 per week. Each lamp costs \$6 in parts and sells for \$18. How many lamps must be sold to break even?
Let $n$ be the number of lamps.

Revenue: $18n$. Cost: $300 + 6n$.

Set them equal:

$$18n = 300 + 6n$$

Subtract $6n$ from both sides:

$$12n = 300$$

Divide by 12:

$$n = 25$$

At 25 lamps the shop exactly covers its costs. Every lamp past 25 earns \$12 of profit.
:::

The graph puts lamps across and dollars up (the two axes use different scales). Revenue $18n$ starts at 0 and climbs steeply; cost $300 + 6n$ starts at \$300 and climbs slowly. Tap where they cross: $(25, 450)$, which is 25 lamps and \$450 either way. To the right of that point the revenue line is above the cost line, and the gap between them is profit.

:::graph Break-even for the lamp shop
y = 18x; label=Revenue
y = 300 + 6x; label=Cost
window: -4..40, -100..800
:::

:::try A company sells chairs for \$20 each. Each chair costs \$12 to make, and the company has \$500 in fixed costs. What is the profit from selling 100 chairs?
answer: \$300
verify: {"kind":"evaluate","expr":"20n-12n-500","vars":{"n":100}}
Revenue $= 20 \times 100 = 2000$. Cost $= 500 + 12 \times 100 = 1700$. Profit $= 2000 - 1700 = 300$.
:::

**Comparing two plans** works the same way: write a model for each plan, set them equal, and solve. The answer is the point where the plans cost the same.

:::example Plan A costs \$15 plus \$8 per visit. Plan B costs \$60 plus \$5 per visit. When do they cost the same?
Set the models equal:

$$15 + 8v = 60 + 5v$$

Subtract $5v$:

$$15 + 3v = 60$$

Subtract 15:

$$3v = 45$$

Divide by 3:

$$v = 15$$

At 15 visits both cost \$135. For more visits than that, Plan B is cheaper because its rate per visit is lower.
:::

Visits go across and dollars go up. Tap the crossing: $(15, 135)$, so 15 visits cost \$135 on either plan. Left of it Plan A's line is lower, so A is cheaper for few visits; right of it Plan B's line is lower, because it is less steep.

:::graph Comparing two plans
y = 15 + 8x; label=Plan A
y = 60 + 5x; label=Plan B
window: -3..30, -20..260
:::

:::try A gym charges members \$40 a year plus \$3 per class. Non-members pay \$8 per class. For how many classes is the cost the same?
answer: $8$
verify: {"kind":"solveLinear","equation":"40+3c=8c","variable":"c"}
$40 + 3c = 8c$. Subtract $3c$: $40 = 5c$. Divide by 5: $c = 8$.
:::

> **Tip:** After comparing plans, the plan with the **lower rate** wins for large amounts, and the plan with the **lower fixed fee** wins for small amounts.

## Common mistakes
- **Swapping the rate and the fixed fee.** "\$50 trip fee plus \$40 per hour": wrong: $C = 40 + 50h$. Right: the per-hour number multiplies $h$, so $C = 50 + 40h$.
- **Forgetting the fixed fee when working backward.** A \$290 bill with that model: wrong: $290 \div 40 = 7.25$ hours. Right: take off the fee first, $(290 - 50) \div 40 = 6$ hours.
- **Rounding the wrong way.** With at most \$100 and $h = 10\frac{5}{7}$: wrong: 11 hours (over budget). Right: 10 hours.
- **Using revenue as profit.** 100 chairs at \$20 with \$500 fixed and \$12 per chair: wrong: profit is \$2,000. Right: $2000 - (500 + 1200) = 300$.
- **Mixing time units.** \$0.50 per minute for 2 hours: wrong: $0.50 \times 2 = 1$ dollar. Right: 2 hours is 120 minutes, so $0.50 \times 120 = 60$ dollars.

## Test-level practice
:::try A plumber charges a fixed fee plus an hourly rate. A 2-hour job costs \$170 and a 5-hour job costs \$335. What is the fixed fee?
- **A.** \$55
- **B.** \$60
- **C.** \$85
- **D.** \$115
answer: \$60
verify: {"kind":"evaluate","expr":"170-2*(335-170)/(5-2)"}
Rate: 3 extra hours cost $335 - 170 = 165$ dollars more, so the rate is $165 \div 3 = 55$ dollars per hour.

Fixed fee: the 2-hour job includes $2 \times 55 = 110$ of hourly charges, so the fee is $170 - 110 = 60$.

Check: $60 + 55 \times 5 = 60 + 275 = 335$. Correct.

If you chose A, you gave the hourly rate. If you chose C, you divided \$170 by 2 hours as if there were no fee. If you chose D, you took off only one hour's charge.
:::

:::try Company A rents a lift for \$120 plus \$15 per day. Company B charges \$45 plus \$30 per day. What is the fewest whole number of days for which Company A costs less?
- **A.** $3$
- **B.** $5$
- **C.** $6$
- **D.** $11$
answer: $6$
verify: {"kind":"evaluate","expr":"(120-45)/(30-15)+1"}
Find where they cost the same: $120 + 15d = 45 + 30d$. Subtract $15d$: $120 = 45 + 15d$. Subtract 45: $75 = 15d$, so $d = 5$. At 5 days both cost \$195.

Company A has the lower daily rate, so it wins for more days than that. At 6 days: A is $120 + 90 = 210$, B is $45 + 180 = 225$. A is cheaper. The answer is 6.

If you chose B, you gave the day they cost the **same**, not the day A is cheaper. If you chose D, you added the fees ($165 \div 15 = 11$) instead of subtracting them.
:::

:::try A shop has weekly fixed costs of \$480. Each item costs \$9 to make and sells for \$21. How many items must it sell in a week to make a profit of at least \$300?
- **A.** $25$
- **B.** $38$
- **C.** $40$
- **D.** $65$
answer: $65$
verify: {"kind":"solveLinear","equation":"21n-(480+9n)=300","variable":"n"}
Profit $=$ revenue $-$ cost $= 21n - (480 + 9n) = 12n - 480$. Each item adds \$12 of profit.

Set it equal to the goal: $12n - 480 = 300$. Add 480: $12n = 780$. Divide by 12: $n = 65$. (It divides evenly, so no rounding is needed.)

If you chose C, you found break-even ($480 \div 12 = 40$), where profit is 0, not \$300. If you chose A, you ignored the fixed costs ($300 \div 12 = 25$). If you chose B, you ignored the \$9 cost per item ($780 \div 21$, rounded up).
:::

:::try The water level in a tank, in inches, is $L = 96 - 1.5t$, where $t$ is the number of minutes after a drain opens. After how many minutes is the level 30 inches?
- **A.** $20$
- **B.** $44$
- **C.** $64$
- **D.** $99$
answer: $44$
verify: {"kind":"solveLinear","equation":"96-1.5t=30","variable":"t"}
Set the model equal to 30: $96 - 1.5t = 30$. Subtract 96: $-1.5t = -66$. Divide by $-1.5$: $t = 44$. (Dividing by 1.5 is the same as multiplying by $\frac{2}{3}$: $66 \times \frac{2}{3} = 44$.)

Check: $96 - 1.5 \times 44 = 96 - 66 = 30$. Correct.

If you chose A, you divided 30 by 1.5 and ignored the starting level. If you chose C, you found when the tank is **empty** ($96 \div 1.5$). If you chose D, you multiplied 66 by 1.5 instead of dividing.
:::

## Key takeaways
- Most linear word problems are total $=$ fixed $+$ rate $\times$ units, which is $y = mx + b$.
- The number times the variable is the rate (slope). The number alone is the starting or fixed amount.
- Given a total, set the model equal to it and solve. "At most" rounds down; "at least" rounds up.
- Break-even: revenue $=$ cost. Profit $=$ revenue $-$ cost.
- Two plans cost the same where their models are equal.
