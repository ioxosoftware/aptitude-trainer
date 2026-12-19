---
id: arithmetic-3
title: Decimals and percents
unit: arithmetic
order: 3
minutes: 15
practice: arithmetic
---
Decimals and percents are the language of prices, raises, and discounts, so they show up in word problems constantly. Here is how to handle them quickly by hand.

## Decimal arithmetic by hand
**Adding and subtracting:** line up the decimal points, fill empty places with zeros, and work as with whole numbers. $4.5 + 0.27$ becomes $4.50 + 0.27 = 4.77$.

**Multiplying:** ignore the decimal points, multiply the whole numbers, then put the point back. The answer has as many decimal places (digits after the point) as the two numbers have **together**.

:::example $0.7 \times 0.3$
Ignore the points: $7 \times 3 = 21$.

Count decimal places: $0.7$ has one and $0.3$ has one, so two in total.

Move the point two places in from the right: $0.21$.
:::

**Dividing:** move the decimal point in **both** numbers the same number of places to the right until you divide by a whole number. This is allowed because it multiplies the top and the bottom by the same power of 10, which doesn't change the answer.

:::example $2.4 \div 0.08$
Move both points two places right, so $0.08$ becomes the whole number $8$:

$$2.4 \div 0.08 = 240 \div 8$$

$240 \div 8 = 30$.
:::

:::try $0.3 \times 0.05$
answer: $0.015$
verify: {"kind":"evaluate","expr":"0.3*0.05"}
$3 \times 5 = 15$. Decimal places: one plus two is three. So $0.015$.
:::

:::try $4.8 \div 0.06$
answer: $80$
verify: {"kind":"evaluate","expr":"4.8/0.06"}
Move both points two places: $480 \div 6 = 80$.
:::

> **Trap:** Dividing by a number less than 1 makes the answer **bigger**. If $2.4 \div 0.08$ gave you something smaller than 2.4, a decimal point slipped.

## Fractions, decimals, and percents
**Percent** means "per hundred": $35\% = \frac{35}{100} = 0.35$.

- **Percent to decimal:** move the point two places left. $35\% = 0.35$, $8\% = 0.08$, $120\% = 1.2$.
- **Decimal to percent:** move it two places right. $0.4 = 40\%$.
- **Decimal to fraction:** write it over 10, 100, or 1000 and simplify. $0.65 = \frac{65}{100} = \frac{13}{20}$.
- **Fraction to decimal:** divide top by bottom, or rewrite with a bottom of 100. $\frac{3}{20} = \frac{15}{100} = 0.15$.

These come up so often that it pays to know them by heart:

| Fraction | Decimal | Percent |
| --- | --- | --- |
| $\frac{1}{2}$ | $0.5$ | $50\%$ |
| $\frac{1}{4}$ | $0.25$ | $25\%$ |
| $\frac{3}{4}$ | $0.75$ | $75\%$ |
| $\frac{1}{5}$ | $0.2$ | $20\%$ |
| $\frac{1}{8}$ | $0.125$ | $12.5\%$ |
| $\frac{1}{10}$ | $0.1$ | $10\%$ |
| $\frac{1}{3}$ | $0.333\ldots$ | about $33.3\%$ |
| $\frac{2}{3}$ | $0.666\ldots$ | about $66.7\%$ |

:::try Write $0.45$ as a fraction in lowest terms.
answer: $\frac{9}{20}$
verify: {"kind":"evaluate","expr":"0.45"}
$0.45 = \frac{45}{100}$. Divide top and bottom by 5: $\frac{9}{20}$.
:::

## Finding a percent of a number
In percent problems, **"of" means multiply**. So "25% of 64" means $0.25 \times 64$, or $\frac{1}{4} \times 64 = 16$.

The fastest no-calculator method is to build from **10%** and **1%**:
- 10% of a number: move the decimal point one place left. 10% of 64 is 6.4.
- 1%: move it two places left. 1% of 64 is 0.64.
- 5% is half of 10%. 20% is double 10%. 15% is 10% plus 5%.

:::example What is $120\%$ of $35$?
$120\% = 100\% + 20\%$.

$100\%$ of 35 is 35. $10\%$ is 3.5, so $20\%$ is 7.

$35 + 7 = 42$.
:::

:::try What is $15\%$ of $60$?
answer: $9$
verify: {"kind":"evaluate","expr":"0.15*60"}
10% of 60 is 6. 5% is half of that, 3. Together: $6 + 3 = 9$.
:::

> **Tip:** $x\%$ of $y$ equals $y\%$ of $x$. So 8% of 50 is the same as 50% of 8, which is 4.

## Percent change and discounts
**Percent change** compares the change to the **original** (starting) amount:

$$\text{percent change} = \frac{\text{new} - \text{original}}{\text{original}} \times 100\%$$

:::example A part's price rises from \$60 to \$75. What is the percent increase?
Change: $75 - 60 = 15$.

Divide by the original, 60: $\frac{15}{60} = \frac{1}{4}$.

$\frac{1}{4} = 25\%$.
:::

> **Trap:** Divide by the **original** amount, not the new one. $\frac{15}{75} = 20\%$ is the wrong answer that will be waiting among the choices.

:::try A price drops from \$80 to \$60. What is the percent decrease?
answer: $25\%$
verify: {"kind":"evaluate","expr":"(80-60)/80*100"}
Change: \$20. Original: \$80. $\frac{20}{80} = \frac{1}{4} = 25\%$.
:::

For a **discount**, you can find the amount off and subtract, or go straight to what you pay: 30% off means you pay 70%.

:::example An \$80 tool is 30% off. What is the sale price?
You pay $100\% - 30\% = 70\%$ of the price.

10% of 80 is 8, so 70% is $7 \times 8 = 56$.

Sale price: \$56.
:::

:::try A \$45 jacket is 20% off. What is the sale price?
answer: \$36
verify: {"kind":"evaluate","expr":"45*0.8"}
10% of 45 is 4.5, so 20% off is \$9 off. $45 - 9 = 36$.
:::

**Back-to-back changes don't cancel.** Raise \$500 by 10% and you get \$550. Lower \$550 by 10% and you take off \$55, landing at \$495, not \$500. The second percent is taken of a different (bigger) amount.

## Reverse percent: finding the original
Sometimes you know the amount **after** a change and need the amount **before**. Write the after-amount as a percent of the original, then divide.

- After a 20% raise, the new wage is 120% of the old one: $\text{new} = 1.2 \times \text{old}$.
- After a 25% discount, the sale price is 75% of the original: $\text{sale} = 0.75 \times \text{original}$.

:::example After a 20% raise, a worker earns \$36 an hour. What was the wage before?
The new wage is 120% of the old one: $1.2 \times \text{old} = 36$.

Divide: $\text{old} = 36 \div 1.2 = 360 \div 12 = 30$.

Check: 20% of \$30 is \$6, and $30 + 6 = 36$. It works.
:::

> **Trap:** Taking 20% off \$36 gives \$28.80, which is wrong. The 20% raise was 20% of the **old** wage, not of \$36.

:::try After a 25% discount, a drill costs \$60. What was the original price?
answer: \$80
verify: {"kind":"evaluate","expr":"60/0.75"}
The sale price is 75% of the original: $0.75 \times \text{original} = 60$. Since $0.75 = \frac{3}{4}$, the original is $60 \div \frac{3}{4} = 60 \times \frac{4}{3} = 80$. Check: 25% of 80 is 20, and $80 - 20 = 60$.
:::

The same idea answers "15 is 30% of what number?": $0.3 \times n = 15$, so $n = 15 \div 0.3 = 150 \div 3 = 50$.

## Key takeaways
- Multiplying decimals: multiply as whole numbers, then count decimal places. Dividing: move both points until you divide by a whole number.
- Percent means per hundred. Know the common fraction, decimal, and percent matches.
- "Of" means multiply. Build any percent from 10% and 1%.
- Percent change is the change divided by the **original**.
- To undo a percent change, divide by the multiplier (for example, by 1.2 or 0.75).
