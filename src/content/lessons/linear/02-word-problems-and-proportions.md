---
id: linear-2
title: Word problems and proportions
unit: linear
order: 2
minutes: 13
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

When two quantities change over time and you're asked when they're equal, write an expression for each one and set them equal.

:::try Tank A holds 300 gallons and drains at 20 gallons per minute. Tank B holds 100 gallons and fills at 30 gallons per minute. After how many minutes do they hold the same amount?
answer: $4$
verify: {"kind":"solveLinear","equation":"300 - 20t = 100 + 30t","variable":"t"}
After $t$ minutes, A holds $300 - 20t$ and B holds $100 + 30t$. Set them equal: $300 - 20t = 100 + 30t$. Add $20t$ and subtract 100: $200 = 50t$, so $t = 4$. Check: A has $300 - 80 = 220$, B has $100 + 120 = 220$. ✓
:::

## Key takeaways
- Translate phrase by phrase: "is" means $=$, "of" means times, "per" means divide.
- "5 less than $n$" is $n - 5$. The order flips.
- Use the four steps: name the unknown, write the equation, solve, answer what was asked.
- Check whether the question wants your variable or something built from it (the largest integer, the total, and so on).
- Proportions: keep matching units in matching positions, then cross-multiply.
- For "when are they equal" problems, write an expression for each side and set them equal.
