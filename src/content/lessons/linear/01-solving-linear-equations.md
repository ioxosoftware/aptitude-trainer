---
id: linear-1
title: Solving linear equations
unit: linear
order: 1
minutes: 14
practice: linear
---
Solving equations is the single most-used skill on the math section. Almost every other topic, from word problems to systems to functions, ends with "now solve this equation."

## The balance method
An **equation** is a statement that two things are equal, like $3x + 5 = 20$. The letter $x$ is a **variable**: a number we don't know yet. **Solving** means finding the value of $x$ that makes the statement true. That value is the **solution**.

Think of the equal sign as the middle of a balance scale. **Whatever you do to one side, you must do to the other**, or the scale tips and the statement is no longer true.

To get $x$ alone, undo what has been done to it, in reverse order:
- Undo adding or subtracting first (subtract or add the same number on both sides).
- Then undo multiplying or dividing (divide or multiply both sides by the same number).

Each step uses the **opposite operation**: subtraction undoes addition, division undoes multiplication.

:::example Solve $3x + 5 = 20$
The $x$ is multiplied by 3, then 5 is added. Undo the "+ 5" first by subtracting 5 from both sides:

$$3x + 5 - 5 = 20 - 5 \quad\Rightarrow\quad 3x = 15$$

Now undo the "times 3" by dividing both sides by 3:

$$\frac{3x}{3} = \frac{15}{3} \quad\Rightarrow\quad x = 5$$

Check: put 5 back in. $3(5) + 5 = 15 + 5 = 20$. ✓
:::

:::try Solve $2x - 7 = 9$
answer: $x = 8$
verify: {"kind":"solveLinear","equation":"2x - 7 = 9"}
Add 7 to both sides: $2x = 16$. Divide both sides by 2: $x = 8$. Check: $2(8) - 7 = 16 - 7 = 9$. ✓
:::

> **Tip:** Checking takes 10 seconds and catches most mistakes. On a multiple-choice test you can also plug the answer choices into the equation and see which one works.

## Distributing and combining like terms
Often the equation has parentheses or extra pieces that need tidying first.

**Distributing** means multiplying the number outside the parentheses by *every* term inside: $5(x - 2) = 5x - 10$. It works because 5 groups of $(x - 2)$ is 5 groups of $x$ minus 5 groups of 2.

**Like terms** are terms with the same variable part, such as $4x$ and $-2x$, or $7$ and $-3$. You **combine** them by adding their numbers: $4x - 2x = 2x$.

The order of work:
1. Distribute to clear the parentheses.
2. Combine like terms on each side.
3. Solve with the balance method.

:::example Solve $4 - 2(x - 3) = 12$
Distribute the $-2$ to both terms inside. Note that $-2 \times -3 = +6$:

$$4 - 2x + 6 = 12$$

Combine the plain numbers $4 + 6$:

$$10 - 2x = 12$$

Subtract 10 from both sides:

$$-2x = 2$$

Divide both sides by $-2$:

$$x = -1$$

Check: $4 - 2(-1 - 3) = 4 - 2(-4) = 4 + 8 = 12$. ✓
:::

> **Trap:** The most common error is distributing to the first term only, writing $-2(x - 3)$ as $-2x - 3$. The $-2$ multiplies *both* terms, so it is $-2x + 6$.

:::try Solve $3(x + 4) - 5 = 22$
answer: $x = 5$
verify: {"kind":"solveLinear","equation":"3(x + 4) - 5 = 22"}
Distribute: $3x + 12 - 5 = 22$. Combine: $3x + 7 = 22$. Subtract 7: $3x = 15$. Divide by 3: $x = 5$.
:::

## Variables on both sides
When $x$ shows up on both sides, first gather all the $x$ terms on one side and all the plain numbers on the other. You do this with the same balance moves: subtract an $x$ term from both sides just like you would subtract a number.

> **Tip:** Move the *smaller* $x$ term. In $7x - 4 = 3x + 12$, subtract $3x$ from both sides. That leaves a positive $4x$ and fewer negative signs to track.

:::example Solve $3(2x - 1) - 4 = 2(x + 5) + 3$
Distribute on both sides:

$$6x - 3 - 4 = 2x + 10 + 3$$

Combine like terms on each side:

$$6x - 7 = 2x + 13$$

Subtract $2x$ from both sides:

$$4x - 7 = 13$$

Add 7 to both sides:

$$4x = 20$$

Divide by 4:

$$x = 5$$

Check: left side $3(9) - 4 = 23$. Right side $2(10) + 3 = 23$. ✓
:::

:::try Solve $7x - 4 = 3x + 12$
answer: $x = 4$
verify: {"kind":"solveLinear","equation":"7x - 4 = 3x + 12"}
Subtract $3x$: $4x - 4 = 12$. Add 4: $4x = 16$. Divide by 4: $x = 4$.
:::

Sometimes the $x$ terms cancel completely. Then one of two things happens:
- You get a **true** statement like $6 = 6$. Every number works: the equation has **infinitely many solutions**.
- You get a **false** statement like $6 = 9$. No number works: the equation has **no solution**.

:::example For what value of $k$ does $4(x + 3) = 4x + k$ have infinitely many solutions?
Distribute: $4x + 12 = 4x + k$.

The $4x$ is the same on both sides, so the two sides match for every $x$ only if the numbers match too.

So $k = 12$. Any other value of $k$ gives no solution.
:::

## Equations with fractions
Fractions slow you down and invite mistakes. Get rid of them in one move: **multiply every term on both sides by the LCD**.

The **LCD** (least common denominator) is the smallest number that every denominator divides into evenly. For denominators 3 and 2, the LCD is 6. It works because multiplying both sides by the same number keeps the balance, and the LCD is chosen so every denominator cancels.

:::example Solve $\frac{2x}{3} + 1 = \frac{x}{2} + 3$
The denominators are 3 and 2, so the LCD is 6. Multiply every term by 6, including the whole numbers 1 and 3:

$$6 \cdot \frac{2x}{3} + 6 \cdot 1 = 6 \cdot \frac{x}{2} + 6 \cdot 3$$

Simplify each term ($6 \div 3 = 2$, so $2 \cdot 2x = 4x$; $6 \div 2 = 3$, so $3 \cdot x = 3x$):

$$4x + 6 = 3x + 18$$

Subtract $3x$ and subtract 6:

$$x = 12$$

Check: $\frac{24}{3} + 1 = 9$ and $\frac{12}{2} + 3 = 9$. ✓
:::

> **Trap:** Multiplying only the fractions and forgetting the whole numbers. Every term on both sides gets multiplied by the LCD.

When a numerator has more than one term, keep it in parentheses as you clear the fraction. A minus sign in front of a fraction applies to the *whole* numerator: $-\frac{x + 2}{3}$ becomes $-(x + 2)$, which is $-x - 2$.

:::try Solve $\frac{x + 2}{5} = \frac{x - 1}{3}$
answer: $x = \frac{11}{2}$
verify: {"kind":"solveLinear","equation":"(x + 2)/5 = (x - 1)/3"}
Multiply both sides by 15: $3(x + 2) = 5(x - 1)$. Distribute: $3x + 6 = 5x - 5$. Subtract $3x$ and add 5: $11 = 2x$. Divide by 2: $x = \frac{11}{2}$, which is $5.5$.
:::

> **Tip:** Decimals work the same way. In $0.4x - 1.2 = 0.1x + 0.3$, multiply every term by 10 to get $4x - 12 = x + 3$, so $3x = 15$ and $x = 5$.

## Solving a formula for one letter
Some questions give a formula and ask you to "solve for" one of its letters. The method is exactly the same: treat every other letter as if it were a number, and undo operations until the letter you want is alone.

:::example Solve $P = 2L + 2W$ for $W$
$W$ is multiplied by 2, then $2L$ is added. Undo the adding first by subtracting $2L$ from both sides:

$$P - 2L = 2W$$

Undo the multiplying by dividing both sides by 2:

$$W = \frac{P - 2L}{2}$$
:::

:::try Solve $y = mx + b$ for $x$.
answer: $x = \frac{y - b}{m}$
verify: {"kind":"equivalent","expr":"(y - b)/m"}
Subtract $b$ from both sides: $y - b = mx$. Divide both sides by $m$: $x = \frac{y - b}{m}$.
:::

> **Trap:** Answer choices like $x = \frac{y}{m} - b$ look close but are wrong. The $b$ must be subtracted *before* you divide, so it ends up inside the fraction.

## Key takeaways
- Do the same thing to both sides. Undo operations in reverse: adding and subtracting first, then multiplying and dividing.
- Distribute to every term in the parentheses, and watch signs when the number outside is negative.
- With $x$ on both sides, gather the $x$ terms on one side and the numbers on the other.
- Clear fractions by multiplying every term by the LCD.
- Solving a formula for a letter uses the exact same moves.
- Check by plugging your answer back in.
