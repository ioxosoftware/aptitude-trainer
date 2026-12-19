---
id: systems-3
title: Two-unknown word problems
unit: systems
order: 3
minutes: 15
practice: systems
---
Word problems with two unknowns follow a small number of patterns. Once you can write the two equations, the solving is the part you already know.

## A recipe for two-unknown problems
Every problem in this lesson gives you **two facts** about **two unknown amounts**. Each fact becomes one equation.

1. **Name the two unknowns** with letters that remind you what they are: $a$ for adult tickets, $c$ for child tickets. Write it down: "Let $a$ = number of adult tickets."
2. **Write a "how many" equation.** It usually adds up the count: $a + c = \text{total number}$.
3. **Write a "how much" equation.** It adds up the value: price times count for each kind, equal to the total money (or weight, or amount).
4. **Solve** by substitution or elimination.
5. **Answer what was asked**, with the right unknown.

:::example The sum of two numbers is 30 and their difference is 6. What are the numbers?
Let $L$ = the larger number and $S$ = the smaller.

$$L + S = 30$$

$$L - S = 6$$

Add the equations: $2L = 36$, so $L = 18$. Then $S = 30 - 18 = 12$.

The numbers are 18 and 12. Check: $18 - 12 = 6$. ✓
:::

:::try An apprentice and a journeyman together earn \$70 per hour. The journeyman earns \$16 more per hour than the apprentice. What is the apprentice's hourly rate, in dollars?
answer: $\$27$
verify: {"kind":"system","eqs":["x + y = 70","y - x = 16"],"ask":"x"}
Let $a$ = apprentice's rate and $j$ = journeyman's rate. Then $a + j = 70$ and $j - a = 16$. Add them: $2j = 86$, so $j = 43$. Then $a = 70 - 43 = 27$. Check: $43 - 27 = 16$. ✓
:::

## Tickets and prices
Ticket problems give a total **number** of tickets and a total **amount of money**.

| Fact | Equation |
| --- | --- |
| How many tickets | $a + c = \text{total tickets}$ |
| How much money | $(\text{adult price})\,a + (\text{child price})\,c = \text{total money}$ |

:::example Adult tickets cost \$9 and child tickets cost \$6. A group bought 8 tickets for \$63. How many adult tickets did they buy?
Let $a$ = adult tickets and $c$ = child tickets.

$$a + c = 8$$

$$9a + 6c = 63$$

From the first, $c = 8 - a$. Substitute:

$$9a + 6(8 - a) = 63$$

$$9a + 48 - 6a = 63$$

$$3a = 15$$

$$a = 5$$

They bought 5 adult tickets (and 3 child tickets). Check: $45 + 18 = 63$. ✓
:::

:::try A show sold 100 tickets. Adult tickets cost \$10 and student tickets cost \$6. Sales totaled \$760. How many student tickets were sold?
answer: $60$
verify: {"kind":"system","eqs":["x + y = 100","10x + 6y = 760"],"ask":"y"}
Let $a$ = adult and $s$ = student tickets. $a + s = 100$ and $10a + 6s = 760$. Substitute $a = 100 - s$: $1000 - 10s + 6s = 760$, so $-4s = -240$ and $s = 60$. Check: 40 adults pay \$400, 60 students pay \$360, total \$760. ✓
:::

> **Tip:** The same pattern fits any "two kinds of item" problem: spools of two wire types, boxes of two sizes, hours at two pay rates.

## Coins and money
Coin problems are ticket problems where the "prices" are coin values. **Work in cents** to avoid decimals: a dime is 10, a quarter is 25, a nickel is 5, and \$3.80 is 380 cents.

:::example A jar has 20 coins, all dimes and quarters, worth \$3.80. How many of each are there?
Let $d$ = dimes and $q$ = quarters.

$$d + q = 20$$

$$10d + 25q = 380$$

From the first, $d = 20 - q$. Substitute:

$$10(20 - q) + 25q = 380$$

$$200 - 10q + 25q = 380$$

$$15q = 180$$

$$q = 12$$

So there are 12 quarters and $20 - 12 = 8$ dimes. Check: $80 + 300 = 380$ cents. ✓
:::

Sometimes the "how many" fact compares the counts instead of giving a total, like "5 more dimes than nickels." That gives $d = n + 5$, which is ready to substitute.

:::try A pile of nickels and dimes is worth \$2.75. There are 5 more dimes than nickels. How many dimes are there?
answer: $20$
verify: {"kind":"system","eqs":["y = x + 5","5x + 10y = 275"],"ask":"y"}
Let $n$ = nickels and $d$ = dimes. $d = n + 5$ and $5n + 10d = 275$. Substitute: $5n + 10(n + 5) = 275$, so $15n + 50 = 275$, $15n = 225$, $n = 15$. Then $d = 20$. Check: $75 + 200 = 275$ cents. ✓
:::

> **Trap:** Writing $d + q = 3.80$ mixes up the count of coins with their value. The count equation uses the number of coins; the value equation uses cents.

## Mixtures
A **mixture** problem combines two solutions of different strengths. A **20% solution** means 20% of it is the pure ingredient (for example, 20% acid and the rest water).

The two equations are:
- **Amount:** liters of the first + liters of the second = liters of the mixture.
- **Pure ingredient:** (strength × liters) of the first + (strength × liters) of the second = (strength × liters) of the mixture.

:::example How many liters of a 10% solution and a 40% solution are needed to make 30 liters of a 20% solution?
Let $x$ = liters of 10% and $y$ = liters of 40%.

Amount:

$$x + y = 30$$

Pure ingredient. The mixture has $0.20 \times 30 = 6$ liters of pure ingredient:

$$0.10x + 0.40y = 6$$

Multiply that equation by 10 to clear decimals:

$$x + 4y = 60$$

Subtract the amount equation, $x + y = 30$:

$$3y = 30$$

$$y = 10$$

So $x = 30 - 10 = 20$. Use 20 liters of the 10% solution and 10 liters of the 40% solution. Check: $2 + 4 = 6$ liters of pure ingredient. ✓
:::

:::try A 30% solution and a 60% solution are mixed to make 12 liters of a 50% solution. How many liters of the 30% solution are used?
answer: $4$
verify: {"kind":"system","eqs":["x + y = 12","3x + 6y = 60"],"ask":"x"}
$x + y = 12$ and $0.3x + 0.6y = 0.5 \times 12 = 6$. Multiply the second by 10: $3x + 6y = 60$, then divide by 3: $x + 2y = 20$. Subtract $x + y = 12$: $y = 8$. So $x = 4$ liters. Check: $1.2 + 4.8 = 6$. ✓
:::

> **Tip:** Sanity check: the mixture's strength must land between the two starting strengths, and closer to the one you use more of. 50% is closer to 60%, so you need more of the 60% solution. ✓

## Rates with a current or wind
A boat going **downstream** is helped by the current; going **upstream** it is slowed. The same goes for a plane with or against the wind.

$$\text{downstream speed} = b + c \qquad \text{upstream speed} = b - c$$

Here $b$ is the boat's speed in still water and $c$ is the current's speed. Find each speed from $\text{rate} = \frac{\text{distance}}{\text{time}}$, then solve the system.

:::example A plane flies 600 miles with the wind in 3 hours and returns against the wind in 4 hours. What is the plane's speed in still air?
With the wind: $600 \div 3 = 200$ mph. Against: $600 \div 4 = 150$ mph. Let $p$ = plane speed, $w$ = wind speed.

$$p + w = 200$$

$$p - w = 150$$

Add: $2p = 350$, so $p = 175$ mph. (The wind is $200 - 175 = 25$ mph.)
:::

:::try A boat travels 48 miles downstream in 3 hours and returns upstream in 4 hours. What is the speed of the current, in miles per hour?
answer: $2$
verify: {"kind":"system","eqs":["x + y = 16","x - y = 12"],"ask":"y"}
Downstream: $48 \div 3 = 16$ mph. Upstream: $48 \div 4 = 12$ mph. So $b + c = 16$ and $b - c = 12$. Add: $2b = 28$, $b = 14$. Then $c = 16 - 14 = 2$ mph.
:::

## Key takeaways
- Two unknowns need two equations. Name each unknown with a letter that reminds you what it is.
- Most problems give a "how many" equation (a count) and a "how much" equation (a value).
- Coins: work in cents. Mixtures: track the pure ingredient. Current or wind: $b + c$ and $b - c$.
- Check your pair against the original words, not just your equations.
- Answer the unknown the question asks for. The other one is often a wrong choice.
