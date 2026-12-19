---
id: start-2
title: Test-taking strategy
unit: start
order: 2
minutes: 15
---
Knowing the math is half the job. The other half is using your 46 minutes well, so that one hard question never costs you three easy ones.

## Pacing: about 85 seconds a question
You have roughly 85 seconds per question in both sections. You will not spend exactly that on each one. Easy questions take 30 seconds, and that saved time pays for the harder ones.

Instead of watching the clock on every question, use **checkpoints**. Split each section into thirds:

| Section | One third of the questions | Should be done by |
| --- | --- | --- |
| Algebra & Functions (33 in 46 min) | Question 11 | about 15 minutes in |
| Algebra & Functions | Question 22 | about 30 minutes in |
| Reading (36 in 51 min) | Question 12 | about 17 minutes in |
| Reading | Question 24 | about 34 minutes in |

If you are behind at a checkpoint, speed up by skipping sooner, not by rushing the reading of each question. Misreading a question is the most expensive mistake there is.

> **Tip:** Glance at the clock only at checkpoints. Checking it after every question wastes time and raises stress.

## Skip, flag, and come back
Every question is worth the same. A question that takes you 4 minutes scores exactly the same as one that takes 20 seconds.

So work in **two passes**:
1. **First pass:** answer everything you can do with confidence. If a question looks long or confusing, or you have no idea how to start after about 20 seconds, pick your best guess, mark the question number, and move on.
2. **Second pass:** with the time left, go back to the marked questions, hardest-looking last.

Always put down a guess *before* you skip. If time runs out before you come back, you still have a 1-in-4 chance instead of zero.

> **Tip:** Never leave a blank. There is no penalty for wrong answers, so a blank is simply a guaranteed zero.

> **Trap:** "I'm almost there" is how 85 seconds turns into 4 minutes. If you have been stuck for about 2 minutes, guess, mark it, and go.

## Plug the answer choices back in
Multiple choice gives you a gift: the right answer is sitting on the page. When solving looks hard, **test the choices** in the original question and see which one works.

This works best when the choices are plain numbers and the question asks for a single value. If the choices are listed in order, start with one of the middle two. When it fails, the result often tells you whether you need a bigger or smaller number, so you can skip straight to the right side and test at most one or two more.

:::example Which value of $x$ solves $2(x + 3) = 5x - 9$? (A) $3$ (B) $4$ (C) $5$ (D) $6$
Try (C), $x = 5$.

Left side: $2(5 + 3) = 2 \cdot 8 = 16$.

Right side: $5 \cdot 5 - 9 = 25 - 9 = 16$.

Both sides match, so the answer is (C). No algebra needed.
:::

:::try Which value solves $3x - 4 = 2x + 1$? (A) $3$ (B) $5$ (C) $7$ (D) $9$
answer: $x = 5$
verify: {"kind":"solveLinear","equation":"3x-4=2x+1"}
Test (B): left side $3 \cdot 5 - 4 = 11$, right side $2 \cdot 5 + 1 = 11$. They match, so the answer is (B).
:::

Plugging in works on word problems too. Test each choice against **every** condition in the question.

:::example The sum of three consecutive whole numbers is 84. What is the largest of the three? (A) $27$ (B) $28$ (C) $29$ (D) $30$
"Consecutive" means one after another, like 5, 6, 7.

Try (C), $29$, as the largest. The three numbers are $27, 28, 29$, and $27 + 28 + 29 = 84$. It works.

Notice that (A), $27$, is also sitting there: it is the *smallest* of the three. Plugging in made you check what the question actually asked for.
:::

:::try A rental costs \$40 plus \$15 per hour. The total bill was \$100. How many hours was the rental?
- **A.** 3
- **B.** 4
- **C.** 5
- **D.** 6
answer: $4$
verify: {"kind":"solveLinear","equation":"40 + 15h = 100","variable":"h"}
Test (B): $40 + 15 \cdot 4 = 40 + 60 = 100$. That matches, so the answer is (B). If you picked (D), you probably divided $100 \div 15$ and rounded, forgetting the fixed \$40.
:::

**Choices that are expressions.** When the question asks "which expression is equivalent to...", plug in **your own** number for $x$. Pick something small but not $0$ or $1$ (those make too many choices look alike); $x = 2$ or $x = 3$ works well. Work out the original with that number, then each choice. The right choice gives the same value.

:::example Which expression is equivalent to $2(x - 3) - (x - 5)$? (A) $x - 11$ (B) $x - 1$ (C) $3x - 1$ (D) $x + 1$
Pick $x = 2$.

Original: $2(2 - 3) - (2 - 5) = 2(-1) - (-3) = -2 + 3 = 1$.

Choices at $x = 2$: (A) $2 - 11 = -9$. (B) $2 - 1 = 1$. (C) $6 - 1 = 5$. (D) $2 + 1 = 3$.

Only (B) gives $1$, so the answer is (B). If two choices had matched, you would try a second number to separate them.
:::

:::try Which expression is equivalent to $3(x + 2) - 2(x - 1)$?
- **A.** $x + 4$
- **B.** $x + 8$
- **C.** $5x + 4$
- **D.** $x + 5$
answer: $x + 8$
verify: {"kind":"equivalent","expr":"3(x + 2) - 2(x - 1)"}
Plug in $x = 2$: $3(4) - 2(1) = 12 - 2 = 10$. Choices: (A) $6$, (B) $10$, (C) $14$, (D) $7$. Only (B) matches. Choice (A) is what you get if you forget that $-2 \times -1 = +2$.
:::

> **Tip:** Plugging in also works as a check. If you solved an equation, put your answer back into it before you choose.

## Eliminate and estimate
Even when you cannot solve a question fully, you can often **cross out** choices that are clearly wrong. Each one you remove raises your odds on a guess: from 1 in 4, to 1 in 3, to 1 in 2.

Quick ways to eliminate:
- **Wrong sign.** If the answer must be positive, cross out the negative choices.
- **Wrong size.** A 25% discount cannot leave a price higher than it started.
- **Wrong form.** If the question asks for a fraction in lowest terms, a choice like $\frac{6}{8}$ is out.

**Estimating** means rounding the numbers to friendly ones to see roughly where the answer should land. Often only one choice is close.

:::example Which is closest to $0.48 \times 205$? (A) $9.8$ (B) $98$ (C) $980$ (D) $9{,}800$
Round: $0.48$ is about $0.5$ and $205$ is about $200$.

Half of $200$ is $100$.

Only (B) is near $100$. (The exact value is $98.4$, but you never needed it.)
:::

Elimination and estimation work best together. Here the wrong choices are built from the mistakes people actually make.

:::example A \$250 tool is on sale for 18% off. What is the sale price? (A) \$45 (B) \$205 (C) \$232 (D) \$295
**Eliminate by size.** A discount makes the price go down, so (D) \$295 is out.

(A) \$45 is far too small: that is about the *amount taken off*, not what you pay.

**Estimate.** 18% is a bit less than 20%, and 20% of \$250 is \$50. So the sale price is a bit more than $250 - 50 = 200$.

(C) \$232 is only \$18 off, which is about 7%, not 18%. That leaves (B).

Check: 18% of 250 is $25 + 20 = 45$ (10% is 25, 8% is 20), and $250 - 45 = 205$.
:::

:::try A crew used 3.9 rolls of cable, each 51.2 meters long, and cut it into pieces 0.49 meters long. Which is closest to the number of pieces?
- **A.** 40
- **B.** 100
- **C.** 400
- **D.** 4,000
answer: (C) 400
Round: $3.9 \approx 4$, $51.2 \approx 50$, $0.49 \approx 0.5$. Total cable $\approx 4 \times 50 = 200$ meters. Dividing by $0.5$ doubles it: about $400$ pieces. The choices are 10 times apart, so rounding cannot mislead you. (The exact value is about $407.5$.) If you chose (B), you multiplied by $0.5$ instead of dividing by it.
:::

:::try A \$64 jacket is marked down 35%. What is the sale price?
- **A.** \$22.40
- **B.** \$29.00
- **C.** \$41.60
- **D.** \$86.40
answer: \$41.60
verify: {"kind":"evaluate","expr":"64*0.65"}
Eliminate first: (D) is higher than the starting price, and (A) is the amount taken off (35% of 64). Estimate: about a third off \$64 leaves a bit more than \$40, so (C). Exact: 10% is 6.40, so 30% is 19.20 and 5% is 3.20, total off \$22.40, and $64 - 22.40 = 41.60$. (B) is \$64 minus \$35, treating the percent as dollars.
:::

## Use scratch paper well
You get scratch paper, and with no calculator you will need it. A little care here prevents most careless mistakes.

- **Write the question number** next to each piece of work, so you can find it again on your second pass.
- **Work top to bottom, one step per line.** Cramped work hides sign errors.
- **Copy the numbers carefully.** Check that what you wrote matches the screen or page before you start.
- **Keep a skip list** of marked question numbers in one corner.
- **Circle your answer** before you choose it, then make sure you select that same letter.

> **Tip:** For reading, a few words per paragraph on scratch paper ("P1: problem", "P2: cause") makes it faster to find details later.

## Key takeaways
- Aim for about 85 seconds per question and check your pace at the one-third and two-thirds marks.
- Two passes: easy questions first, mark the hard ones and come back.
- Always guess before you skip. Never leave a blank.
- Plug answer choices back into the question when solving looks hard.
- Eliminate impossible choices and estimate to narrow down the rest.
- Neat, numbered scratch work prevents careless errors.
