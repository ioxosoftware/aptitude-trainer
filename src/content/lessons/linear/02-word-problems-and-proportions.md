---
id: linear-2
title: Word problems and proportions
unit: linear
order: 2
minutes: 22
practice: linear
---
Many test questions are written in words, not symbols. The math is usually easy once the words are turned into an equation, so this lesson is about that translation.

## Translating words into math
Most word problems use the same handful of phrases. Learn these and you can turn sentences into equations almost word for word.

| Words | Math | Example |
| --- | --- | --- |
| is, equals, gives, results in | $=$ | "a number is 12": $n = 12$ |
| more than, increased by, plus, total | $+$ | "4 more than a number": $n + 4$ |
| less than, decreased by, minus | $-$ | "4 less than a number": $n - 4$ |
| times, of, product | $\times$ | "twice a number": $2n$ |
| per, divided by, out of, quotient | $\div$ | "a number divided by 3": $\frac{n}{3}$ |

> **Trap:** "Less than" flips the order. "5 less than a number" means start with the number and take 5 away: $n - 5$, not $5 - n$.

:::example Five less than three times a number is 16. Find the number.
Call the number $n$. "Three times a number" is $3n$. "Five less than" that is $3n - 5$. "Is 16" means $= 16$:

$$3n - 5 = 16$$

Add 5 to both sides:

$$3n = 21$$

Divide by 3:

$$n = 7$$

Check: $3 \times 7 = 21$, and 5 less than 21 is 16. ✓
:::

:::try Twice a number, increased by 9, is 31. What is the number?
answer: $11$
verify: {"kind":"solveLinear","equation":"2n + 9 = 31","variable":"n"}
The equation is $2n + 9 = 31$. Subtract 9: $2n = 22$. Divide by 2: $n = 11$.
:::

## A four-step plan for word problems
Use the same four steps every time, so you never stare at a problem wondering where to start.

1. **Name the unknown.** Write "Let $h$ = number of hours." Pick a letter that reminds you what it stands for.
2. **Write the equation.** Look for the total, and build each piece of it from the words.
3. **Solve** using the balance method.
4. **Answer the question that was asked.** Reread the last sentence. Does it want $h$, or something you can find from $h$?

:::example An electrician charges a \$60 service fee plus \$25 per hour. A bill came to \$185. How many hours were billed?
Let $h$ = the number of hours. The bill is the fee plus 25 for each hour:

$$60 + 25h = 185$$

Subtract 60 from both sides:

$$25h = 125$$

Divide by 25:

$$h = 5$$

The job took 5 hours. Check: $60 + 25 \times 5 = 60 + 125 = 185$. ✓
:::

Pay problems often have two rates for the same worker. **Time-and-a-half** means overtime hours pay 1.5 times the regular rate. Build the total from each kind of hour.

:::example An electrician earned \$1,032 for a 42-hour week. Hours over 40 are paid at time-and-a-half. What is the regular hourly rate?
Let $r$ = the regular rate in dollars per hour.

The first 40 hours pay $40r$. The other $42 - 40 = 2$ hours pay $1.5r$ each, so $2(1.5r) = 3r$.

$$40r + 3r = 1032$$

$$43r = 1032$$

Divide by 43 (try $43 \times 24$: $40 \times 24 = 960$ and $3 \times 24 = 72$, total 1,032):

$$r = 24$$

The regular rate is \$24 per hour. Check: $40 \times 24 = 960$, plus $2 \times 36 = 72$, total \$1,032. ✓
:::

> **Trap:** Dividing the pay by all the hours, $1032 \div 42$, gives an *average* rate of about \$24.57. That is not the regular rate, because the overtime hours paid more.

**Consecutive integers** are whole numbers in a row, like 18, 19, 20. Call the first one $n$; the next ones are $n + 1$ and $n + 2$. **Consecutive even** (or odd) integers go up by 2: $n$, $n + 2$, $n + 4$.

:::try The sum of three consecutive even integers is 54. What is the largest of the three?
answer: $20$
verify: {"kind":"evaluate","expr":"(54 - 6)/3 + 4"}
Let the integers be $n$, $n + 2$, $n + 4$. Then $3n + 6 = 54$, so $3n = 48$ and $n = 16$. The integers are 16, 18, 20, and the largest is 20.
:::

> **Trap:** Solving for $n$ and choosing it. Here $n = 16$ is the *smallest*. The test puts that wrong answer among the choices on purpose.

Percent problems are word problems too. A 25% discount means you pay $100\% - 25\% = 75\%$ of the original price.

:::try After a 25% discount, a tool bag costs \$60. What was the original price, in dollars?
answer: $\$80$
verify: {"kind":"solveLinear","equation":"0.75p = 60","variable":"p"}
The sale price is 75% of the original: $0.75p = 60$. Divide by 0.75, which is the same as multiplying by $\frac{4}{3}$: $p = 60 \times \frac{4}{3} = 80$. Check: 25% of 80 is 20, and $80 - 20 = 60$. ✓
:::

## Ratios and proportions
A **ratio** compares two amounts, like 4 boxes for \$18. It can be written as a fraction, $\frac{4}{18}$. A **proportion** is an equation saying two ratios are equal:

$$\frac{4}{18} = \frac{10}{c}$$

You solve a proportion by **cross-multiplying**: multiply each top by the opposite bottom and set the products equal. This is just a shortcut for multiplying both sides by both denominators.

$$\frac{a}{b} = \frac{c}{d} \quad\Rightarrow\quad a \cdot d = b \cdot c$$

:::example Four boxes of connectors cost \$18. At the same price per box, how much do 10 boxes cost?
Let $c$ = the cost of 10 boxes. Put boxes on top and dollars on the bottom in both ratios:

$$\frac{4}{18} = \frac{10}{c}$$

Cross-multiply:

$$4c = 18 \times 10 = 180$$

Divide by 4:

$$c = 45$$

10 boxes cost \$45. Check with a unit price: $18 \div 4 = 4.50$ per box, and $10 \times 4.50 = 45$. ✓
:::

> **Tip:** Keep the same kind of thing in the same position in both fractions (boxes on top, dollars on the bottom). Mixing them up is the classic proportion mistake.

:::try A 15-foot length of cable weighs 6 pounds. At the same weight per foot, how many pounds does a 40-foot length weigh?
answer: $16$
verify: {"kind":"solveLinear","equation":"15w = 6 * 40","variable":"w"}
Set up feet over pounds: $\frac{15}{6} = \frac{40}{w}$. Cross-multiply: $15w = 240$. Divide by 15: $w = 16$ pounds.
:::

> **Tip:** Simplify before you multiply. In $\frac{15}{6}$, both numbers divide by 3, giving $\frac{5}{2}$. Then $\frac{5}{2} = \frac{40}{w}$ gives $5w = 80$, so $w = 16$. Smaller numbers mean fewer mistakes.

A proportion only fits when the two amounts grow together: twice the boxes, twice the cost. Some amounts move in **opposite** directions. More workers finish a job in *fewer* days. For those, multiply to find the total amount of work, then divide.

:::example Three electricians can wire a building in 8 days. Working at the same rate, how many days would 4 electricians take?
The whole job is $3 \times 8 = 24$ "worker-days" of work (one worker for one day is one worker-day).

Four workers share those 24 worker-days:

$$24 \div 4 = 6 \text{ days}$$

More workers, fewer days, which makes sense. A proportion like $\frac{3}{8} = \frac{4}{d}$ would give $d = 10\frac{2}{3}$ days, saying more workers take longer. That is a sign the proportion was the wrong tool.
:::

## Rates and "when are they equal?" problems
A **rate** is an amount per unit of time, like 40 miles per hour or 15 gallons per minute. The key formula is:

$$\text{distance} = \text{rate} \times \text{time} \qquad d = rt$$

The same idea works for anything that changes at a steady rate: amount = starting amount + rate × time.

:::example Two service trucks start 210 miles apart and drive toward each other, one at 40 mph and one at 30 mph. After how many hours do they meet?
Each hour, the gap shrinks by $40 + 30 = 70$ miles. Let $t$ = hours. They meet when the distance closed equals 210:

$$70t = 210$$

Divide by 70:

$$t = 3$$

They meet after 3 hours.
:::

When one vehicle **chases** another in the same direction, the gap closes by the *difference* of the speeds. Or write each distance and set them equal, since they have both traveled the same distance at the moment they meet.

:::example A van leaves the shop driving 45 mph. Two hours later, a truck leaves the same shop on the same road at 75 mph. How long after the truck leaves does it catch the van?
Let $t$ = the truck's driving time in hours. The van has been driving 2 hours longer, so its time is $t + 2$.

Van's distance: $45(t + 2)$. Truck's distance: $75t$. They are equal when the truck catches up:

$$45(t + 2) = 75t$$

Distribute:

$$45t + 90 = 75t$$

Subtract $45t$:

$$90 = 30t$$

$$t = 3$$

The truck catches the van 3 hours after the truck leaves (5 hours after the van left). Check: van $45 \times 5 = 225$ miles, truck $75 \times 3 = 225$ miles. ✓
:::

> **Tip:** Keep time in one unit. If a head start is "30 minutes" and speeds are in miles per hour, write it as $0.5$ hours.

When two quantities change over time and you're asked when they're equal, write an expression for each one and set them equal.

:::try Tank A holds 300 gallons and drains at 20 gallons per minute. Tank B holds 100 gallons and fills at 30 gallons per minute. After how many minutes do they hold the same amount?
answer: $4$
verify: {"kind":"solveLinear","equation":"300 - 20t = 100 + 30t","variable":"t"}
After $t$ minutes, A holds $300 - 20t$ and B holds $100 + 30t$. Set them equal: $300 - 20t = 100 + 30t$. Add $20t$ and subtract 100: $200 = 50t$, so $t = 4$. Check: A has $300 - 80 = 220$, B has $100 + 120 = 220$. ✓
:::

## Common mistakes
- **Reversing "less than."** "7 less than twice a number" is $2n - 7$, not $7 - 2n$.
- **Taking the percent of the wrong amount.** After a 20% discount a drill costs \$96. Wrong: $96 + 0.20(96) = 115.20$. Right: the \$96 is 80% of the original, so $0.80p = 96$ and $p = 120$. The percent is of the *original* price, which you don't know yet.
- **Answering with the variable instead of what was asked.** If $n$ is the smallest of three consecutive integers, the "largest" is $n + 2$ (or $n + 4$ for even or odd integers), not $n$.
- **Flipping one ratio in a proportion.** For 3 rolls cost \$12, how much for 7: wrong $\frac{3}{12} = \frac{c}{7}$ (gives \$1.75). Right: $\frac{3}{12} = \frac{7}{c}$, so $3c = 84$ and $c = 28$.
- **Mixing time units.** 45 minutes at 40 mph is not $40 \times 45$ miles. Convert first: $45$ minutes $= 0.75$ hours, so $40 \times 0.75 = 30$ miles.

## Test-level practice
Set up each one with the four-step plan before you look at the choices. The wrong choices are the answers people get from the common mistakes.

:::try Three consecutive odd integers are such that the smallest plus twice the largest is 47. What is the middle integer?
- **A.** $13$
- **B.** $15$
- **C.** $17$
- **D.** $19$
answer: $15$
verify: {"kind":"solveLinear","equation":"(m - 2) + 2(m + 2) = 47","variable":"m"}
Let the integers be $n$, $n + 2$, $n + 4$. The smallest plus twice the largest: $n + 2(n + 4) = 47$. Distribute: $3n + 8 = 47$, so $3n = 39$ and $n = 13$. The integers are 13, 15, 17, and the question asks for the **middle** one: 15. Check: $13 + 2(17) = 13 + 34 = 47$. ✓

If you chose A, you stopped at $n$, which is the smallest. If you chose C, you gave the largest.
:::

:::try After a 15% raise, an apprentice earns \$23 per hour. What was the hourly rate before the raise?
- **A.** \$19.55
- **B.** \$20.00
- **C.** \$8.00
- **D.** \$26.45
answer: $\$20$
verify: {"kind":"solveLinear","equation":"1.15p = 23","variable":"p"}
The new rate is the old rate plus 15% of it: $p + 0.15p = 1.15p = 23$. Divide: $p = 23 \div 1.15 = 2300 \div 115 = 20$. Check: 15% of 20 is 3, and $20 + 3 = 23$. ✓

If you chose A, you took 15% of \$23 and subtracted it. But the 15% was figured on the *old* rate, not the new one. If you chose C, you subtracted 15 dollars instead of 15 percent. If you chose D, you added 15% of \$23.
:::

:::try Five electricians can finish a job in 6 days. Working at the same rate, how many days would 3 electricians need?
- **A.** $3.6$
- **B.** $10$
- **C.** $8$
- **D.** $4$
answer: $10$
verify: {"kind":"evaluate","expr":"5*6/3"}
The job is $5 \times 6 = 30$ worker-days. Three workers need $30 \div 3 = 10$ days. Fewer workers, more days. ✓

If you chose A, you set up a proportion $\frac{5}{6} = \frac{3}{d}$. That says fewer workers finish *sooner*, which can't be right.
:::

:::try A van leaves a supply yard at 50 mph. Thirty minutes later, a truck leaves the same yard on the same road at 70 mph. How many hours after the truck leaves does it catch the van?
- **A.** $0.8$
- **B.** $1.75$
- **C.** $1.25$
- **D.** $75$
answer: $1.25$
verify: {"kind":"solveLinear","equation":"50(t + 0.5) = 70t","variable":"t"}
Let $t$ = the truck's hours. The van has driven half an hour longer: $t + 0.5$. Set the distances equal: $50(t + 0.5) = 70t$. Distribute: $50t + 25 = 70t$. So $25 = 20t$ and $t = 1.25$ hours (1 hour 15 minutes). Check: van $50 \times 1.75 = 87.5$ miles, truck $70 \times 1.25 = 87.5$ miles. ✓

If you chose B, you measured from when the *van* left. If you chose D, you used 30 instead of 0.5 hours. If you chose A, you divided $20 \div 25$ instead of $25 \div 20$.
:::

## Key takeaways
- Translate phrase by phrase: "is" means $=$, "of" means times, "per" means divide.
- "5 less than $n$" is $n - 5$. The order flips.
- Use the four steps: name the unknown, write the equation, solve, answer what was asked.
- Check whether the question wants your variable or something built from it (the largest integer, the total, and so on).
- Proportions: keep matching units in matching positions, then cross-multiply. If one amount goes *down* as the other goes up (workers and days), multiply for the total instead.
- Overtime: regular hours times $r$ plus overtime hours times $1.5r$. Never divide total pay by total hours.
- For "when are they equal" and catch-up problems, write an expression for each side and set them equal. Keep time in one unit.
