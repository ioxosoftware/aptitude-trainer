---
id: linear-1
title: Solving linear equations
unit: linear
order: 1
minutes: 22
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

Each side of an equation can be drawn as a line, and the solution is where the two lines meet. Tap the grey dot where they cross: it sits at $x = 5$, at height 23, the value both sides share. (The test is solved by hand; the picture is only for understanding.)

:::graph Two sides, one crossing
y = 3(2x - 1) - 4; label=Left side
y = 2(x + 5) + 3; label=Right side
window: -2..12, 13..33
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

The same picture explains both special cases. Drag $k$: the lines $y = 4(x + 3)$ and $y = 4x + k$ have the same slope, so they never cross (no solution) until $k = 12$, when they land on top of each other and every $x$ works.

:::graph When the x terms cancel
y = 4(x + 3); label=Left side
y = 4x + k; dashed; label=Right side
k = 4; range=-8..20; step=1
window: -8..4, -6..10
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

> **Tip:** Decimals work the same way. In $0.4x - 1.2 = 0.1x + 0.3$, multiply every term by 10 to get $4x - 12 = x + 3$, so $3x = 15$ and $x = 5$. Multiply by 10 when the most decimal places in any number is one, and by 100 when it is two (as in $0.05x$).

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

When the formula has a fraction in it, clear the fraction first, just as you would in an ordinary equation.

:::example Solve $V = \frac{1}{3}Bh$ for $h$
The $\frac{1}{3}$ is a fraction, so multiply both sides by 3 to clear it:

$$3V = Bh$$

Now $h$ is multiplied by $B$. Divide both sides by $B$:

$$h = \frac{3V}{B}$$

Check with numbers: if $B = 6$ and $h = 5$, then $V = \frac{1}{3}(6)(5) = 10$. The formula gives $h = \frac{3 \cdot 10}{6} = 5$. ✓
:::

## Common mistakes
These are the slips that turn a right method into a wrong answer. Each one has a matching trap answer on the test.

- **Distributing to the first term only.** Wrong: $-3(x - 4) = -3x - 4$. Right: $-3(x - 4) = -3x + 12$, because $-3 \times -4 = +12$.
- **Dropping the minus in front of a fraction.** Wrong: $-\frac{x + 2}{3}$ cleared to $-x + 2$. Right: $-(x + 2) = -x - 2$. The minus applies to the whole numerator.
- **Clearing fractions on some terms only.** For $\frac{x}{2} + 3 = 5$, wrong: multiply by 2 to get $x + 3 = 10$. Right: $x + 6 = 10$, so $x = 4$. The 3 must be multiplied too.
- **Dividing only one term.** For $2x + 6 = 10$, wrong: divide by 2 to get $x + 6 = 5$. Right: subtract 6 first ($2x = 4$, $x = 2$), or divide *every* term ($x + 3 = 5$, $x = 2$).
- **Losing the sign on $-x$.** For $5 - x = 2$, wrong: $x = -3$. Right: subtract 5 to get $-x = -3$, then multiply by $-1$: $x = 3$. Check: $5 - 3 = 2$. ✓

## Test-level practice
These are as hard as the hardest equation questions on the test, or a bit harder. Work each one on paper before you look at the answer, then read why the wrong choices are wrong.

:::try Solve $3(x - 4) - 2(x + 1) = 5 - (x - 3)$
- **A.** $8$
- **B.** $9$
- **C.** $11$
- **D.** $7$
answer: $11$
verify: {"kind":"solveLinear","equation":"3(x - 4) - 2(x + 1) = 5 - (x - 3)"}
Left side: $3x - 12 - 2x - 2 = x - 14$. Right side: $5 - x + 3 = 8 - x$. So $x - 14 = 8 - x$. Add $x$ and 14 to both sides: $2x = 22$, so $x = 11$. Check: left $3(7) - 2(12) = 21 - 24 = -3$; right $5 - 8 = -3$. ✓

If you chose B, you wrote $-2(x + 1)$ as $-2x + 2$. If you chose A, you wrote $-(x - 3)$ as $-x - 3$. If you chose D, you distributed the 3 to the $x$ only ($3x - 4$).
:::

:::try Solve $\frac{2x + 1}{3} - \frac{x - 2}{4} = 2$
- **A.** $5$
- **B.** $\frac{26}{5}$
- **C.** $-\frac{8}{5}$
- **D.** $\frac{14}{5}$
answer: $\frac{14}{5}$
verify: {"kind":"solveLinear","equation":"(2x + 1)/3 - (x - 2)/4 = 2"}
The LCD of 3 and 4 is 12. Multiply every term by 12, keeping each numerator in parentheses: $4(2x + 1) - 3(x - 2) = 24$. Distribute: $8x + 4 - 3x + 6 = 24$. Combine: $5x + 10 = 24$. So $5x = 14$ and $x = \frac{14}{5}$.

If you chose B, you wrote $-3(x - 2)$ as $-3x - 6$; the minus in front of the fraction applies to the whole numerator. If you chose C, you forgot to multiply the right side by 12 ($5x + 10 = 2$). If you chose A, you multiplied only the first term of each numerator and left off the parentheses: $8x + 1 - 3x - 2 = 24$ gives $5x = 25$.
:::

:::try The formula $F = \frac{9}{5}C + 32$ converts Celsius to Fahrenheit. Which equation is solved for $C$?
- **A.** $C = \frac{5}{9}F - 32$
- **B.** $C = \frac{5(F - 32)}{9}$
- **C.** $C = \frac{9(F - 32)}{5}$
- **D.** $C = \frac{5F - 32}{9}$
answer: $C = \frac{5(F - 32)}{9}$
verify: {"kind":"equivalent","expr":"5(F - 32)/9"}
Undo the adding first: $F - 32 = \frac{9}{5}C$. Then undo "times $\frac{9}{5}$" by multiplying both sides by its reciprocal $\frac{5}{9}$: $C = \frac{5}{9}(F - 32) = \frac{5(F - 32)}{9}$. Check: water boils at $F = 212$, and $\frac{5(180)}{9} = 100$. ✓

If you chose A, you divided before subtracting, so the 32 ended up outside. If you chose C, you multiplied by $\frac{9}{5}$ instead of its reciprocal. If you chose D, you multiplied only the $F$ by 5, not the 32.
:::

:::try The equation $2(3x - k) = 6x + 8$ has infinitely many solutions. What is the value of $k$?
- **A.** $4$
- **B.** $-4$
- **C.** $-8$
- **D.** $8$
answer: $-4$
verify: {"kind":"solveLinear","equation":"2(3*1 - k) = 6*1 + 8","variable":"k"}
Distribute: $6x - 2k = 6x + 8$. The $6x$ terms already match, so the equation is true for every $x$ exactly when the numbers match too: $-2k = 8$, so $k = -4$. Check: $2(3x + 4) = 6x + 8$. ✓

If you chose A, you lost the minus sign: it is $-2k = 8$, not $2k = 8$. If you chose C, you distributed the 2 to the $3x$ only, getting $-k = 8$. If you chose D, you made both slips.
:::

## Key takeaways
- Do the same thing to both sides. Undo operations in reverse: adding and subtracting first, then multiplying and dividing.
- Distribute to every term in the parentheses, and watch signs when the number outside is negative.
- With $x$ on both sides, gather the $x$ terms on one side and the numbers on the other.
- Clear fractions by multiplying every term by the LCD.
- Solving a formula for a letter uses the exact same moves.
- Check by plugging your answer back in.
