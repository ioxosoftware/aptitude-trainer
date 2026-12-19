---
id: arithmetic-2
title: Fractions
unit: arithmetic
order: 2
minutes: 26
practice: arithmetic
---
Without a calculator, fractions show up everywhere: in arithmetic questions, in algebra answers, and in word problems. This lesson rebuilds the four operations on fractions from the ground up.

## What a fraction means and simplifying
A **fraction** like $\frac{3}{4}$ means "3 parts out of 4 equal parts". The top number is the **numerator** (how many parts you have). The bottom number is the **denominator** (how many equal parts make a whole). A fraction is also a division: $\frac{3}{4} = 3 \div 4$.

**Equivalent fractions** name the same amount: $\frac{1}{2} = \frac{2}{4} = \frac{5}{10}$. Multiplying or dividing the top and bottom by the same number does not change the value, because you are really multiplying by $\frac{n}{n} = 1$.

A fraction is in **lowest terms** (simplest form) when the top and bottom share no common factor except 1. To simplify, divide both by the largest number that goes into both (the **greatest common factor**).

:::example Simplify $\frac{18}{24}$
Both 18 and 24 are divisible by 6.

$18 \div 6 = 3$ and $24 \div 6 = 4$.

$$\frac{18}{24} = \frac{3}{4}$$

If you don't spot 6 right away, divide by 2 and then by 3. Smaller steps reach the same place.
:::

:::try Simplify $\frac{28}{42}$
answer: $\frac{2}{3}$
verify: {"kind":"evaluate","expr":"28/42"}
Both are divisible by 14: $28 \div 14 = 2$ and $42 \div 14 = 3$. (Or divide by 7 to get $\frac{4}{6}$, then by 2.)
:::

## Mixed numbers and improper fractions
A **mixed number** like $2\frac{1}{2}$ means $2 + \frac{1}{2}$. An **improper fraction** has a top bigger than its bottom, like $\frac{5}{2}$. They are two ways to write the same amount.

**Always change mixed numbers to improper fractions before multiplying or dividing.**

- **Mixed to improper:** multiply the whole number by the denominator, add the numerator, keep the denominator. $2\frac{1}{2} = \frac{2 \times 2 + 1}{2} = \frac{5}{2}$.
- **Improper to mixed:** divide. $\frac{17}{5}$: 5 goes into 17 three times with 2 left over, so $\frac{17}{5} = 3\frac{2}{5}$.

Why the first rule works: each whole is $\frac{2}{2}$, so 2 wholes are $\frac{4}{2}$. Add the extra half and you have $\frac{5}{2}$.

:::example Write $5\frac{4}{7}$ as an improper fraction, and $\frac{23}{6}$ as a mixed number.
**Mixed to improper:** 5 wholes are $5 \times 7 = 35$ sevenths. Add the 4 sevenths: $35 + 4 = 39$.

$$5\frac{4}{7} = \frac{39}{7}$$

**Improper to mixed:** $23 \div 6 = 3$ with remainder $5$ (because $3 \times 6 = 18$ and $23 - 18 = 5$). The remainder becomes the new top.

$$\frac{23}{6} = 3\frac{5}{6}$$

Check: $3 \times 6 + 5 = 23$. It works.
:::

**Negative mixed numbers.** The minus sign applies to the **whole** mixed number: $-2\frac{1}{3}$ means $-\left(2 + \frac{1}{3}\right) = -\frac{7}{3}$. Convert the number as if it were positive, then put the minus sign in front.

> **Trap:** $-2\frac{1}{3}$ is not $-2 + \frac{1}{3}$ (that would be $-\frac{5}{3}$). Both parts are negative.

:::try Write $3\frac{3}{4}$ as an improper fraction.
answer: $\frac{15}{4}$
verify: {"kind":"evaluate","expr":"3 + 3/4"}
$3 \times 4 = 12$, plus $3$ is $15$. Keep the denominator: $\frac{15}{4}$.
:::

:::try Write $-3\frac{2}{5}$ as an improper fraction.
answer: $-\frac{17}{5}$
verify: {"kind":"evaluate","expr":"-(3 + 2/5)"}
Convert $3\frac{2}{5}$: $3 \times 5 + 2 = 17$, so $\frac{17}{5}$. The minus sign covers the whole number: $-\frac{17}{5}$.
:::

## Adding and subtracting fractions
You can only add or subtract parts of the **same size**. So the fractions need a **common denominator** first. The best choice is the **least common denominator** (LCD): the smallest number both denominators divide into.

Steps:
1. Find the LCD.
2. Rewrite each fraction with that denominator (multiply top and bottom by the same number).
3. Add or subtract the numerators. Keep the denominator.
4. Simplify.

:::example $\frac{7}{10} - \frac{1}{4}$
LCD of 10 and 4: the multiples of 10 are 10, 20, 30... and 20 is the first one 4 divides into. LCD $= 20$.

$\frac{7}{10} = \frac{14}{20}$ (times 2 on top and bottom). $\frac{1}{4} = \frac{5}{20}$ (times 5).

$$\frac{14}{20} - \frac{5}{20} = \frac{9}{20}$$
:::

> **Trap:** Never add the denominators. $\frac{1}{2} + \frac{1}{3}$ is not $\frac{2}{5}$. Half a pizza plus a third of a pizza is more than half a pizza, but $\frac{2}{5}$ is less.

:::try $\frac{2}{3} + \frac{3}{4}$
answer: $\frac{17}{12}$
verify: {"kind":"evaluate","expr":"2/3 + 3/4"}
LCD is 12. $\frac{2}{3} = \frac{8}{12}$ and $\frac{3}{4} = \frac{9}{12}$. Sum: $\frac{17}{12}$ (or $1\frac{5}{12}$).
:::

**Mixed numbers** are easiest to add or subtract as improper fractions. That way you never have to "borrow" when the second fraction is bigger than the first.

:::example $3\frac{1}{4} - 1\frac{2}{3}$
Change both to improper fractions: $3\frac{1}{4} = \frac{13}{4}$ and $1\frac{2}{3} = \frac{5}{3}$.

LCD of 4 and 3 is 12: $\frac{13}{4} = \frac{39}{12}$ and $\frac{5}{3} = \frac{20}{12}$.

$$\frac{39}{12} - \frac{20}{12} = \frac{19}{12} = 1\frac{7}{12}$$

Quick sense check: about $3.25 - 1.67$, which is about $1.6$. And $1\frac{7}{12}$ is about $1.6$.
:::

The sign rules from the last lesson still apply.

:::try $-\frac{2}{3} - \left(-\frac{5}{6}\right)$
answer: $\frac{1}{6}$
verify: {"kind":"evaluate","expr":"-2/3 - (-5/6)"}
The double minus becomes plus: $-\frac{2}{3} + \frac{5}{6}$. With LCD 6: $-\frac{4}{6} + \frac{5}{6} = \frac{1}{6}$.
:::

## Multiplying and dividing fractions
**Multiplying** is easier than adding: no common denominator needed. Multiply top times top and bottom times bottom.

To keep the numbers small, **cancel first**: any number on top can be divided by a common factor with any number on the bottom.

:::example $\frac{4}{9} \times \frac{3}{8}$
Cancel before multiplying. The 4 (top) and 8 (bottom) share a 4: they become 1 and 2. The 3 (top) and 9 (bottom) share a 3: they become 1 and 3.

$$\frac{1}{3} \times \frac{1}{2} = \frac{1}{6}$$
:::

**Dividing** by a fraction is the same as multiplying by its **reciprocal** (the fraction flipped upside down). Remember it as **keep, change, flip**: keep the first fraction, change $\div$ to $\times$, flip the second fraction. This works because dividing by $\frac{1}{4}$ asks "how many quarters fit?", and 4 quarters fit in every whole.

:::example $1\frac{1}{2} \div \frac{3}{8}$
Mixed number first: $1\frac{1}{2} = \frac{3}{2}$.

Keep, change, flip:

$$\frac{3}{2} \times \frac{8}{3} = \frac{24}{6} = 4$$
:::

:::try $\frac{5}{6} \div \frac{10}{9}$
answer: $\frac{3}{4}$
verify: {"kind":"evaluate","expr":"(5/6)/(10/9)"}
Flip: $\frac{5}{6} \times \frac{9}{10}$. Cancel 5 with 10 (to 1 and 2) and 9 with 6 (to 3 and 2). That leaves $\frac{1 \times 3}{2 \times 2} = \frac{3}{4}$.
:::

A **fraction of a quantity** means multiply: $\frac{3}{8}$ of 80 is $\frac{3}{8} \times 80$. Divide by the bottom first, then multiply by the top: $80 \div 8 = 10$, and $10 \times 3 = 30$.

:::try A 60-foot roll of cable has had $\frac{2}{5}$ of it used. How many feet are left?
answer: $36$
verify: {"kind":"evaluate","expr":"60 - 2/5*60"}
Used: $60 \div 5 = 12$, times 2 is 24 feet. Left: $60 - 24 = 36$. (Or: $\frac{3}{5}$ is left, and $\frac{3}{5}$ of 60 is 36.)
:::

> **Trap:** Read whether the question asks for the part used or the part left. Both numbers will be among the choices.

## Fractions over fractions, and comparing
A fraction bar is a grouping symbol and a division sign. When a fraction has fractions on top and bottom, simplify the top and the bottom separately, then divide.

:::example $\dfrac{\frac{2}{3} - \frac{1}{2}}{\frac{1}{4} + \frac{1}{12}}$
Top: $\frac{4}{6} - \frac{3}{6} = \frac{1}{6}$.

Bottom: $\frac{3}{12} + \frac{1}{12} = \frac{4}{12} = \frac{1}{3}$.

Divide: $\frac{1}{6} \div \frac{1}{3} = \frac{1}{6} \times \frac{3}{1} = \frac{3}{6} = \frac{1}{2}$.
:::

:::try $\dfrac{\frac{3}{5} + \frac{1}{10}}{\frac{7}{20}}$
answer: $2$
verify: {"kind":"evaluate","expr":"(3/5 + 1/10)/(7/20)"}
Top: $\frac{6}{10} + \frac{1}{10} = \frac{7}{10}$. Divide by the bottom: $\frac{7}{10} \times \frac{20}{7} = \frac{20}{10} = 2$.
:::

**Comparing fractions.** To tell which of two positive fractions is bigger, **cross-multiply**: multiply each top by the other bottom. The fraction whose top gave the bigger product is bigger. (This is a shortcut for rewriting both over the common denominator $8 \times 5$; it works for positive fractions, which is what the test uses.)

:::example Which is greater, $\frac{5}{8}$ or $\frac{3}{5}$?
$5 \times 5 = 25$ (top of the first times bottom of the second).

$3 \times 8 = 24$ (top of the second times bottom of the first).

$25 > 24$, so $\frac{5}{8}$ is greater.
:::

> **Tip:** Compare to $\frac{1}{2}$ for a quick check. A fraction is more than half when its top is more than half its bottom: $\frac{4}{7}$ is more than half, $\frac{4}{9}$ is less.

To put **several** fractions in order, compare each to a benchmark like $\frac{1}{2}$ or 1 first, then use cross-multiplying only on the close pairs. Another reliable way: change each to a decimal.

:::example Put $\frac{3}{7}$, $\frac{5}{9}$, and $\frac{4}{5}$ in order from least to greatest.
Against $\frac{1}{2}$: $\frac{3}{7}$ is less than half (3 is less than 3.5). $\frac{5}{9}$ is more than half (5 is more than 4.5). $\frac{4}{5}$ is more than half.

So $\frac{3}{7}$ is the smallest. Compare the other two: $5 \times 5 = 25$ and $4 \times 9 = 36$. $25 < 36$, so $\frac{5}{9} < \frac{4}{5}$.

Order: $\frac{3}{7}, \frac{5}{9}, \frac{4}{5}$.
:::

:::try Which is greater, $\frac{7}{9}$ or $\frac{4}{5}$?
answer: $\frac{4}{5}$
verify: {"kind":"evaluate","expr":"max(7/9, 4/5)"}
Cross-multiply: $7 \times 5 = 35$ and $4 \times 9 = 36$. $36 > 35$, so $\frac{4}{5}$ is greater (but only just: $0.8$ versus $0.777\ldots$).
:::

## Fraction word problems: finding the whole
Many word problems give you a **part** and the fraction it represents, and ask for the whole. The relationship is always

$$\text{part} = \text{fraction} \times \text{whole}$$

To find the whole, go through **one unit fraction**: if $\frac{3}{8}$ of something is 24, then $\frac{1}{8}$ of it is $24 \div 3 = 8$, and the whole ($\frac{8}{8}$) is $8 \times 8 = 64$. This is the same as dividing by the fraction: $24 \div \frac{3}{8} = 24 \times \frac{8}{3} = 64$.

:::example 24 feet of cable is $\frac{3}{8}$ of a full roll. How long is a full roll?
$\frac{3}{8}$ of the roll is 24 feet, so $\frac{1}{8}$ of the roll is $24 \div 3 = 8$ feet.

The whole roll is 8 eighths: $8 \times 8 = 64$ feet.

Check: $\frac{3}{8}$ of 64 is $64 \div 8 \times 3 = 24$. Correct.
:::

When a problem takes a fraction **of what is left**, work in stages, or multiply the fractions that remain.

:::example A \$900 budget: $\frac{1}{3}$ is spent on materials, then $\frac{1}{4}$ of the **remaining** money on tools. How much is left?
Materials: $\frac{1}{3}$ of 900 is 300. Left: $900 - 300 = 600$.

Tools: $\frac{1}{4}$ of 600 is 150. Left: $600 - 150 = 450$.

Shortcut: after the first step $\frac{2}{3}$ remains, and after the second $\frac{3}{4}$ of that remains. $\frac{2}{3} \times \frac{3}{4} = \frac{1}{2}$, and half of \$900 is \$450.
:::

> **Trap:** Adding $\frac{1}{3} + \frac{1}{4} = \frac{7}{12}$ and taking that from \$900 gives \$375, which is wrong. The $\frac{1}{4}$ is of the \$600 left, not of the \$900.

:::try After $\frac{5}{12}$ of a spool of wire is used, 35 feet remain. How long was the full spool?
answer: $60$
verify: {"kind":"solveLinear","equation":"7/12*L = 35","variable":"L"}
If $\frac{5}{12}$ is used, then $\frac{7}{12}$ remains, and that is 35 feet. So $\frac{1}{12}$ is $35 \div 7 = 5$ feet, and the full spool is $12 \times 5 = 60$ feet.
:::

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Adding the denominators | $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ | $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ |
| Multiplying mixed numbers part by part | $2\frac{1}{2} \times 2\frac{1}{2} = 4\frac{1}{4}$ | $\frac{5}{2} \times \frac{5}{2} = \frac{25}{4} = 6\frac{1}{4}$ |
| Flipping the wrong fraction | $\frac{2}{3} \div \frac{4}{5} = \frac{3}{2} \times \frac{4}{5} = \frac{6}{5}$ | flip the second: $\frac{2}{3} \times \frac{5}{4} = \frac{5}{6}$ |
| Cancelling across a plus sign | $\frac{2 + 3}{2 + 5} = \frac{3}{5}$ | add first: $\frac{5}{7}$. Only cancel factors that multiply. |
| Ignoring order of operations | $\frac{1}{2} + \frac{1}{3} \times \frac{3}{4} = \frac{5}{6} \times \frac{3}{4} = \frac{5}{8}$ | multiply first: $\frac{1}{2} + \frac{1}{4} = \frac{3}{4}$ |

## Test-level practice
:::try $2\frac{1}{3} \div 1\frac{3}{4} + \frac{1}{6} = $
- **A.** $\frac{11}{12}$
- **B.** $\frac{3}{2}$
- **C.** $\frac{5}{9}$
- **D.** $\frac{4}{3}$
answer: $\frac{3}{2}$
verify: {"kind":"evaluate","expr":"(7/3)/(7/4) + 1/6"}
Improper fractions: $2\frac{1}{3} = \frac{7}{3}$ and $1\frac{3}{4} = \frac{7}{4}$.

Divide first (order of operations): $\frac{7}{3} \times \frac{4}{7} = \frac{4}{3}$ (the 7s cancel).

Add: $\frac{4}{3} + \frac{1}{6} = \frac{8}{6} + \frac{1}{6} = \frac{9}{6} = \frac{3}{2}$. **(B)**

(A) comes from flipping the first fraction instead of the second: $\frac{3}{7} \times \frac{7}{4} = \frac{3}{4}$, plus $\frac{1}{6}$ is $\frac{11}{12}$. (C) comes from adding tops and bottoms: $\frac{4 + 1}{3 + 6}$. (D) forgets to add the $\frac{1}{6}$.
:::

:::try $\dfrac{\frac{5}{6} - \frac{1}{3}}{\frac{3}{4} - \frac{1}{2}} = $
- **A.** $\frac{1}{8}$
- **B.** $\frac{1}{2}$
- **C.** $2$
- **D.** $\frac{2}{3}$
answer: $2$
verify: {"kind":"evaluate","expr":"(5/6 - 1/3)/(3/4 - 1/2)"}
Top: $\frac{5}{6} - \frac{2}{6} = \frac{3}{6} = \frac{1}{2}$.

Bottom: $\frac{3}{4} - \frac{2}{4} = \frac{1}{4}$.

Divide: $\frac{1}{2} \div \frac{1}{4} = \frac{1}{2} \times 4 = 2$. **(C)**

(A) multiplies top and bottom instead of dividing. (B) divides the bottom by the top.
:::

:::try A 96-foot roll of wire is used on two days. On Monday, $\frac{1}{4}$ of the roll is used. On Tuesday, $\frac{2}{3}$ of **what was left** is used. How many feet remain?
- **A.** $8$
- **B.** $24$
- **C.** $48$
- **D.** $72$
answer: $24$
verify: {"kind":"evaluate","expr":"96*(3/4)*(1/3)"}
Monday: $\frac{1}{4}$ of 96 is 24, so $96 - 24 = 72$ feet are left.

Tuesday: $\frac{2}{3}$ of 72 is $72 \div 3 \times 2 = 48$ used, so $72 - 48 = 24$ feet remain. **(B)**

(A) takes $\frac{2}{3}$ of the whole 96 feet (64), not of what was left: $96 - 24 - 64 = 8$. (C) is the amount used on Tuesday. (D) is what was left after Monday only.
:::

:::try $\frac{3}{4}$ of a number is 27. What is $\frac{2}{3}$ of the same number?
- **A.** $18$
- **B.** $24$
- **C.** $36$
- **D.** $20\frac{1}{4}$
answer: $24$
verify: {"kind":"evaluate","expr":"(2/3)*(27/(3/4))"}
Find the number first. If $\frac{3}{4}$ of it is 27, then $\frac{1}{4}$ of it is $27 \div 3 = 9$, and the whole number is $4 \times 9 = 36$.

$\frac{2}{3}$ of 36 is $36 \div 3 \times 2 = 24$. **(B)**

(A) is $\frac{2}{3}$ of 27, skipping the first step. (C) is the number itself, the answer to a different question. (D) is $\frac{3}{4}$ of 27.
:::

## Key takeaways
- Simplify by dividing top and bottom by a common factor.
- Change mixed numbers to improper fractions before multiplying or dividing.
- Add and subtract only with a common denominator. Never add denominators.
- Multiply straight across, cancelling first. Divide with keep, change, flip.
- "A fraction of" a number means multiply: divide by the bottom, times the top.
