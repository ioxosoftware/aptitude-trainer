---
id: arithmetic-2
title: Fractions
unit: arithmetic
order: 2
minutes: 14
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

:::try Write $3\frac{3}{4}$ as an improper fraction.
answer: $\frac{15}{4}$
verify: {"kind":"evaluate","expr":"3 + 3/4"}
$3 \times 4 = 12$, plus $3$ is $15$. Keep the denominator: $\frac{15}{4}$.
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

**Comparing fractions.** To tell which of two fractions is bigger, **cross-multiply**: multiply each top by the other bottom. The fraction whose top gave the bigger product is bigger.

:::example Which is greater, $\frac{5}{8}$ or $\frac{3}{5}$?
$5 \times 5 = 25$ (top of the first times bottom of the second).

$3 \times 8 = 24$ (top of the second times bottom of the first).

$25 > 24$, so $\frac{5}{8}$ is greater.
:::

> **Tip:** Compare to $\frac{1}{2}$ for a quick check. A fraction is more than half when its top is more than half its bottom: $\frac{4}{7}$ is more than half, $\frac{4}{9}$ is less.

## Key takeaways
- Simplify by dividing top and bottom by a common factor.
- Change mixed numbers to improper fractions before multiplying or dividing.
- Add and subtract only with a common denominator. Never add denominators.
- Multiply straight across, cancelling first. Divide with keep, change, flip.
- "A fraction of" a number means multiply: divide by the bottom, times the top.
