---
id: modeling-1
title: Linear models
unit: modeling
order: 1
minutes: 14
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

:::try A gym charges members \$40 a year plus \$3 per class. Non-members pay \$8 per class. For how many classes is the cost the same?
answer: $8$
verify: {"kind":"solveLinear","equation":"40+3c=8c","variable":"c"}
$40 + 3c = 8c$. Subtract $3c$: $40 = 5c$. Divide by 5: $c = 8$.
:::

> **Tip:** After comparing plans, the plan with the **lower rate** wins for large amounts, and the plan with the **lower fixed fee** wins for small amounts.

## Key takeaways
- Most linear word problems are total $=$ fixed $+$ rate $\times$ units, which is $y = mx + b$.
- The number times the variable is the rate (slope). The number alone is the starting or fixed amount.
- Given a total, set the model equal to it and solve.
- Break-even: revenue $=$ cost. Profit $=$ revenue $-$ cost.
- Two plans cost the same where their models are equal.
