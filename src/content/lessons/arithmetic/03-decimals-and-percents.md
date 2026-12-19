---
id: arithmetic-3
title: Decimals and percents
unit: arithmetic
order: 3
minutes: 27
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

A fraction whose bottom doesn't go evenly into 100 needs **long division**. Put a decimal point and zeros after the top number, and divide.

:::example Write $\frac{3}{8}$ as a decimal and as a percent.
Divide $3.000$ by 8: 8 goes into 30 three times (24), remainder 6. Into 60 seven times (56), remainder 4. Into 40 five times, remainder 0.

$$\frac{3}{8} = 0.375$$

Point two places right: $37.5\%$.

Shortcut: $\frac{3}{8} = 3 \times \frac{1}{8} = 3 \times 0.125 = 0.375$.
:::

Percents can also be **more than 100** or **less than 1**. The rule doesn't change: move the point two places left. $250\% = 2.5$, and $0.4\% = 0.004$ (not $0.4$). To turn a percent into a fraction, write it over 100 and simplify: $12.5\% = \frac{12.5}{100} = \frac{125}{1000} = \frac{1}{8}$.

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

:::try Write $\frac{7}{40}$ as a percent.
answer: $17.5\%$
verify: {"kind":"evaluate","expr":"7/40*100"}
$7 \div 40$: 40 into 70 once (40), remainder 30; into 300 seven times (280), remainder 20; into 200 five times. So $\frac{7}{40} = 0.175 = 17.5\%$. (Or: $\frac{7}{40} = \frac{17.5}{100}$, multiplying top and bottom by 2.5.)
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

:::example What is $35\%$ of $80$? What is $0.5\%$ of $300$?
**35% of 80:** 10% is 8, so 30% is 24. 5% is half of 10%, so 4. Together: $24 + 4 = 28$.

**0.5% of 300:** 1% is 3, and 0.5% is half of 1%, so $1.5$.

Check the first: $0.35 \times 80 = 28$. Check the second: $0.005 \times 300 = 1.5$.
:::

> **Trap:** $0.5\%$ is half of **one percent**, not half. $0.5\%$ of 300 is 1.5, while $50\%$ of 300 is 150.

:::try What is $15\%$ of $60$?
answer: $9$
verify: {"kind":"evaluate","expr":"0.15*60"}
10% of 60 is 6. 5% is half of that, 3. Together: $6 + 3 = 9$.
:::

:::try What is $45\%$ of $220$?
answer: $99$
verify: {"kind":"evaluate","expr":"0.45*220"}
10% is 22, so 40% is 88. 5% is 11. Together: $88 + 11 = 99$. (Or 50% is 110, minus 5% which is 11: $110 - 11 = 99$.)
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

The third kind of question asks **what percent** one number is of another. Divide the part by the whole, then change the result to a percent.

:::example 18 is what percent of 72?
Part over whole: $\frac{18}{72}$.

Simplify: divide top and bottom by 18 to get $\frac{1}{4}$.

$\frac{1}{4} = 25\%$.
:::

> **Tip:** All three kinds are the same equation, $\text{part} = \text{percent} \times \text{whole}$. Write it down, fill in the two numbers you know, and solve for the third.

:::try 21 is what percent of 60?
answer: $35\%$
verify: {"kind":"evaluate","expr":"21/60*100"}
$\frac{21}{60}$: divide by 3 to get $\frac{7}{20}$, then multiply top and bottom by 5 to get $\frac{35}{100} = 35\%$.
:::

## Tax, tips, commission, and simple interest
These everyday percent questions all use "percent of" from earlier in this lesson. The only new thing is knowing whether the percent is **added on**, **taken off**, or is the whole answer.

- **Sales tax and tips** are added on: total $=$ price $\times (1 + \text{rate})$. With 6% tax, multiply by $1.06$.
- **Commission** is a percent of sales that a worker earns. It is often paid on top of a base salary.
- **Simple interest** is a percent of the starting amount (the **principal**), paid for each year:

$$I = P \times r \times t$$

Here $P$ is the principal, $r$ the yearly rate as a decimal, and $t$ the time **in years**. Interest that is added to the balance and then earns interest itself (compound interest) is covered in the modeling unit.

:::example A salesperson earns \$500 a week plus 4% commission on sales. One week the sales are \$6,500. What is the week's pay?
Commission: 1% of 6,500 is 65, so 4% is $4 \times 65 = 260$.

Pay: $500 + 260 = 760$ dollars.
:::

:::example \$2,400 is borrowed at 5% simple interest per year for 3 years. How much interest is owed, and what is the total repaid?
$I = P \times r \times t = 2400 \times 0.05 \times 3$.

5% of 2,400: 10% is 240, so 5% is 120. That is one year. Three years: $120 \times 3 = 360$.

Interest: \$360. Total repaid: $2400 + 360 = 2760$ dollars.
:::

> **Trap:** Time must be in **years**. 18 months is $1.5$ years, and 9 months is $0.75$ years. Using $t = 18$ makes the interest 12 times too big.

:::try How much simple interest does \$1,500 earn at 4% per year for 18 months?
answer: \$90
verify: {"kind":"evaluate","expr":"1500*0.04*1.5"}
18 months is $1.5$ years. One year: 4% of 1,500 is $15 \times 4 = 60$. For $1.5$ years: $60 \times 1.5 = 90$ dollars.
:::

:::try A \$48 meal gets an 18% tip. What is the total with the tip?
answer: \$56.64
verify: {"kind":"evaluate","expr":"48*1.18"}
10% of 48 is 4.80, 1% is 0.48. 18% is $4.80 + 8 \times 0.48 = 4.80 + 3.84 = 8.64$. (Or $20\% - 2\% = 9.60 - 0.96 = 8.64$.) Total: $48 + 8.64 = 56.64$.
:::

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Miscounting decimal places | $0.4 \times 0.2 = 0.8$ | two places in total: $0.08$ |
| Moving the point only one place | $5\% = 0.5$ | $5\% = 0.05$ |
| Dividing by the new amount | \$40 to \$50 is $\frac{10}{50} = 20\%$ | divide by the original: $\frac{10}{40} = 25\%$ |
| Adding back-to-back percents | 20% off, then 10% off, is 30% off | $100 \to 80 \to 72$: only 28% off |
| Undoing a raise by subtracting | after a 20% raise to \$36: $36 \times 0.8 = 28.80$ | $36 \div 1.2 = 30$ |

## Test-level practice
:::try A \$240 panel is marked 25% off. Then 8% sales tax is added to the sale price. What is the final cost?
- **A.** \$180.00
- **B.** \$194.40
- **C.** \$199.20
- **D.** \$259.20
answer: \$194.40
verify: {"kind":"evaluate","expr":"240*0.75*1.08"}
Sale price: you pay 75% of 240. $\frac{3}{4} \times 240 = 180$.

Tax: 8% of 180. 10% is 18 and 1% is 1.80, so 8% is $18 - 2(1.80) = 14.40$.

Total: $180 + 14.40 = 194.40$. **(B)**

(A) forgets the tax. (C) treats the two changes as one change of $-25\% + 8\% = -17\%$ of the original price. (D) adds tax to the full price and forgets the discount.
:::

:::try After a 15% pay cut, a worker earns \$25.50 an hour. What was the hourly wage before the cut?
- **A.** \$21.68
- **B.** \$29.33
- **C.** \$30.00
- **D.** \$40.50
answer: \$30.00
verify: {"kind":"evaluate","expr":"25.5/0.85"}
After a 15% cut, the worker keeps 85%: $0.85 \times \text{old} = 25.50$.

$\text{old} = 25.50 \div 0.85 = 2550 \div 85 = 30$. **(C)**

Check: 15% of 30 is 4.50, and $30 - 4.50 = 25.50$.

(B) adds 15% of \$25.50 back on, but the 15% was taken from the old wage, not the new one. (A) takes another 15% off.
:::

:::try The number of open jobs on a site board fell from 120 to 90. What was the percent decrease?
- **A.** $25\%$
- **B.** $30\%$
- **C.** $33\frac{1}{3}\%$
- **D.** $75\%$
answer: $25\%$
verify: {"kind":"evaluate","expr":"(120-90)/120*100"}
Change: $120 - 90 = 30$. Divide by the **original**, 120: $\frac{30}{120} = \frac{1}{4} = 25\%$. **(A)**

(C) divides by the new amount, 90. (B) treats the drop of 30 as 30%. (D) is $\frac{90}{120}$, the percent that is *left*.
:::

:::try $\dfrac{0.36 \times 0.5}{0.012} = $
- **A.** $0.15$
- **B.** $1.5$
- **C.** $15$
- **D.** $150$
answer: $15$
verify: {"kind":"evaluate","expr":"0.36*0.5/0.012"}
Top: $36 \times 5 = 180$, with $2 + 1 = 3$ decimal places, so $0.180 = 0.18$.

Divide: move both points three places right so you divide by a whole number. $0.18 \div 0.012 = 180 \div 12 = 15$. **(C)**

Sense check: $0.012$ is about $0.01$, and dividing by $0.01$ multiplies by 100. $0.18 \times 100 = 18$, close to 15, so (C) is the only choice of the right size.
:::

## Key takeaways
- Multiplying decimals: multiply as whole numbers, then count decimal places. Dividing: move both points until you divide by a whole number.
- Percent means per hundred. Know the common fraction, decimal, and percent matches.
- "Of" means multiply. Build any percent from 10% and 1%.
- Percent change is the change divided by the **original**.
- To undo a percent change, divide by the multiplier (for example, by 1.2 or 0.75).
