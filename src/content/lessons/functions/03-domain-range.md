---
id: functions-3
title: Domain, range, and what counts as a function
unit: functions
order: 3
minutes: 20
practice: functions
---
This lesson covers the "rules of the game" for functions: when something counts as a function at all, which inputs are allowed, and which outputs can come out.

## What counts as a function
Remember the rule: a function gives **exactly one output for each input**. So a set of pairs is a function only if no input is paired with two different outputs.

A **relation** is any set of input-output pairs, written as points $(x, y)$. To test whether a relation is a function, look only at the **first numbers** (the inputs):
- If an input appears twice with **different** outputs, it is **not** a function.
- Two different inputs sharing the same output is fine. Lots of inputs can land on the same output.

:::example Is each relation a function?
$\{(1, 4), (2, 4), (3, 4)\}$: the inputs 1, 2, 3 are all different. Each has one output. This **is** a function, even though every output is 4.

$\{(2, 1), (5, 3), (2, 7)\}$: the input 2 appears with output 1 and with output 7. One input, two outputs. This is **not** a function.
:::

:::example The relation $\{(1, 3), (2, 5), (3, 7), (k, 0)\}$ is NOT a function. What could $k$ be?
For it to fail, the input $k$ must repeat an input already used, but with a different output.

The inputs used are 1, 2 and 3, and none of them has output 0.

So $k$ could be 1, 2 or 3. If an answer choice is 4, that would keep it a function, so 4 is wrong.
:::

:::try Is the relation $\{(0, 2), (1, 2), (2, 2), (3, 2)\}$ a function?
answer: Yes
Every input (0, 1, 2, 3) appears only once. Repeated outputs are allowed.
:::

## The vertical-line idea
On a graph, inputs run left to right along the horizontal axis. A vertical line marks one single input. If some vertical line crosses the graph in **two or more** places, that one input has two or more outputs, so the graph is **not** a function.

This is called the **vertical line test**. Picture sliding a vertical ruler across the graph from left to right:
- **Any straight line that is not vertical** passes: the ruler touches it once everywhere.
- **A U-shaped parabola** like $y = x^2$ passes: each vertical line hits it once.
- **A circle** fails: a vertical line through the middle hits the top and the bottom.
- **A sideways parabola** like $x = y^2$ fails.
- **A vertical line itself**, like $x = 3$, fails: one input, endless outputs.

You can check an equation the same way without a picture: pick an input and see if you get two outputs.

:::example Is $x = y^2$ a function of $x$?
Pick $x = 4$. Then $y^2 = 4$.

Both $y = 2$ and $y = -2$ work, because $2^2 = 4$ and $(-2)^2 = 4$.

One input gives two outputs, so it is **not** a function.
:::

Below, the sideways parabola $x = y^2$ is drawn as its top half $y = \sqrt{x}$ and its bottom half $y = -\sqrt{x}$. Drag $c$ to slide the vertical line $x = c$ across it. At $c = 4$ the line hits the graph at heights 2 and $-2$: one input, two outputs, so the graph fails the vertical line test.

:::graph Vertical line test on x = y²
y = sqrt(x); label=top half
y = -sqrt(x); label=bottom half
x = c; dashed
(c, sqrt(c))
(c, -sqrt(c))
c = 4; range=0..9; step=1
window: -3..10, -4..4
:::

## Domain: which inputs are allowed
The **domain** is the set of all inputs you are allowed to put into a function. Most rules accept every real number. On this test there are two things that shrink the domain:

1. **Division by zero is not allowed.** Any $x$ that makes a denominator equal 0 is left out.
2. **No square roots of negative numbers.** Whatever is under $\sqrt{\phantom{x}}$ must be 0 or more.

:::example Find the domain of $f(x) = \frac{x + 6}{x - 2}$
The denominator is $x - 2$. Find where it equals 0:

$$x - 2 = 0$$

$$x = 2$$

So the domain is every real number except 2. You can write it as $x \ne 2$.

Note: the top, $x + 6$, does not matter. A zero on top is fine. Only a zero on the bottom breaks the rule.
:::

:::example Find the domain of $f(x) = \sqrt{x - 4}$
Whatever is under the square root must be 0 or more:

$$x - 4 \ge 0$$

Add 4 to both sides:

$$x \ge 4$$

Check the edge: $f(4) = \sqrt{0} = 0$, which is fine. $f(3) = \sqrt{-1}$, which is not allowed.
:::

When both rules apply at once, use both. The trickiest case is a square root **in a denominator**: the inside must be 0 or more for the root, but it also cannot be exactly 0, because then you would divide by zero.

:::example Find the domain of $f(x) = \frac{6}{\sqrt{x - 5}}$
Square root rule: the inside must be 0 or more.

$$x - 5 \ge 0, \text{ so } x \ge 5$$

Division rule: the bottom cannot be 0. At $x = 5$ the bottom is $\sqrt{0} = 0$, so 5 is left out too.

Together: $x > 5$ (strictly greater, no "or equal").
:::

> **Tip:** If solving for the domain means dividing an inequality by a negative number, flip the sign. For $\sqrt{8 - 2x}$: $8 - 2x \ge 0$ gives $-2x \ge -8$, so $x \le 4$.

:::try What is the domain of $f(x) = \sqrt{2x - 6}$?
answer: $x \ge 3$
verify: {"kind":"inequality","inequality":"2x-6>=0"}
Set $2x - 6 \ge 0$. Add 6: $2x \ge 6$. Divide by 2: $x \ge 3$.
:::

:::try Which values of $x$ are NOT in the domain of $f(x) = \frac{5}{x^2 - 25}$?
answer: $x = 5$ and $x = -5$
verify: {"kind":"quadraticRoots","a":1,"b":0,"c":-25}
The denominator is 0 when $x^2 = 25$. Both $5^2$ and $(-5)^2$ equal 25, so two numbers are left out.
:::

> **Trap:** $x^2 = 25$ has **two** solutions. Questions like "how many numbers are not in the domain?" are testing whether you remember the negative one.

## Range: which outputs can come out
The **range** is the set of all outputs a function can produce.

The key fact for this test: **a square is never negative.** $x^2$ is 0 when $x = 0$, and positive for every other $x$. So the smallest value of $x^2$ is 0.

That gives these quick results:

| Function | Smallest or largest output | Range |
| --- | --- | --- |
| $x^2$ | smallest is 0, at $x = 0$ | all numbers $\ge 0$ |
| $x^2 + c$ | smallest is $c$, at $x = 0$ | all numbers $\ge c$ |
| $-x^2 + c$ | largest is $c$, at $x = 0$ | all numbers $\le c$ |
| $(x - h)^2 + k$ | smallest is $k$, at $x = h$ | all numbers $\ge k$ |
| $\sqrt{x}$ | smallest is 0 | all numbers $\ge 0$ |
| $mx + b$ with $m \ne 0$ | no smallest or largest | all real numbers |

:::example What is the range of $f(x) = x^2 + 3$?
$x^2$ is at least 0.

Adding 3 to every output means the output is at least $0 + 3 = 3$.

Every number from 3 upward can be reached (for example, $f(1) = 4$, $f(2) = 7$).

The range is all real numbers $\ge 3$.
:::

Drag $c$ and watch the lowest point $(0, c)$ move. The whole U sits at or above that point, which is why the range of $x^2 + c$ is all numbers $\ge c$.

:::graph Range of x² + c
y = x^2 + c
c = 3; range=-4..6; step=1
window: -10..10, -4..8
:::

:::example What is the largest output of $f(x) = 7 - 2(x - 1)^2$?
$(x - 1)^2$ is never negative, and it equals 0 when $x = 1$.

Multiplying by 2 keeps it at 0 or more, so $2(x - 1)^2 \ge 0$.

This amount is **subtracted** from 7, so the output can never be more than 7. It equals 7 exactly at $x = 1$:

$$f(1) = 7 - 2(0)^2 = 7$$

The largest output is 7, and the range is all numbers $\le 7$.
:::

:::try What is the smallest output of $f(x) = x^2 - 5$?
answer: $-5$
verify: {"kind":"evaluate","expr":"x^2-5","vars":{"x":0}}
$x^2$ is smallest at $x = 0$, where it is 0. So the smallest output is $0 - 5 = -5$, and the range is all numbers $\ge -5$.
:::

## Common mistakes
- **Thinking repeated outputs break a function.** Wrong: $\{(1, 4), (2, 4)\}$ is not a function. Right: it is a function; only a repeated **input** with different outputs breaks the rule.
- **Forgetting the negative solution.** For $\frac{1}{x^2 - 16}$: wrong: only $x = 4$ is left out. Right: $x = 4$ and $x = -4$ are both left out.
- **Leaving out zeros of the numerator.** For $\frac{x - 3}{x + 1}$: wrong: $x \ne 3$. Right: only the bottom matters, so $x \ne -1$. ($x = 3$ is allowed; it just gives an output of 0.)
- **Mixing up $\ge$ and $>$.** For $\sqrt{x - 2}$: the domain is $x \ge 2$, since $\sqrt{0}$ is fine. For $\frac{1}{\sqrt{x - 2}}$: the domain is $x > 2$, since the bottom cannot be 0.
- **Getting the range of $x^2 + c$ backwards.** For $x^2 - 5$: wrong: all numbers $\ge 0$, or $\ge 5$. Right: all numbers $\ge -5$.

## Test-level practice
:::try How many real numbers are NOT in the domain of $f(x) = \frac{x - 2}{x^2 - 4x}$?
- **A.** $0$
- **B.** $1$
- **C.** $2$
- **D.** $3$
answer: $2$
verify: {"kind":"evaluate","expr":"2"}
Only the denominator matters. Factor it: $x^2 - 4x = x(x - 4)$. A product is 0 when either factor is 0, so $x = 0$ or $x = 4$. That is 2 numbers.

If you chose B, you missed $x = 0$ (the factor $x$ by itself). If you chose D, you also counted $x = 2$ from the numerator, which is allowed.
:::

:::try What is the domain of $f(x) = \sqrt{12 - 3x}$?
- **A.** $x \ge 4$
- **B.** $x \le 4$
- **C.** $x \ge -4$
- **D.** $x \le -4$
answer: $x \le 4$
verify: {"kind":"inequality","inequality":"12-3x>=0"}
The inside must be 0 or more: $12 - 3x \ge 0$. Subtract 12: $-3x \ge -12$. Divide by $-3$ and **flip** the sign: $x \le 4$.

Check: $x = 0$ gives $\sqrt{12}$, fine. $x = 5$ gives $\sqrt{-3}$, not allowed. So the allowed inputs are 4 and below.

If you chose A, you forgot to flip the inequality when dividing by a negative.
:::

:::try What is the smallest value of $f(x) = 2(x + 1)^2 - 3$?
- **A.** $-5$
- **B.** $-3$
- **C.** $-1$
- **D.** $3$
answer: $-3$
verify: {"kind":"evaluate","expr":"2(x+1)^2-3","vars":{"x":-1}}
$(x + 1)^2$ is never negative, and it is 0 when $x = -1$. Then $f(-1) = 2(0) - 3 = -3$. Any other $x$ makes $(x + 1)^2$ positive, so the output is bigger.

If you chose C, you found $f(0) = 2(1) - 3 = -1$, which is an output but not the smallest one. If you chose A, you treated $2(x + 1)^2$ as if it could be $-2$; a square times a positive number is never negative.
:::

:::try For which value of $k$ is the relation $\{(1, 3), (3, 4), (6, 8), (k, k + 2)\}$ NOT a function?
- **A.** $1$
- **B.** $3$
- **C.** $6$
- **D.** $8$
answer: $3$
verify: {"kind":"evaluate","expr":"3"}
Try each choice and write the new pair $(k, k + 2)$:
- $k = 1$ gives $(1, 3)$, the same pair that is already there. Input 1 still has one output. Still a function.
- $k = 3$ gives $(3, 5)$, but the input 3 already has output 4. One input, two outputs. **Not** a function.
- $k = 6$ gives $(6, 8)$, already there. Still a function.
- $k = 8$ gives $(8, 10)$, a new input. Still a function.

If you chose A or C, you assumed any repeated input breaks the rule. A repeat only breaks it when the outputs differ.
:::

## Key takeaways
- A relation is a function if no input repeats with a different output. Repeated outputs are fine.
- Vertical line test: if any vertical line hits the graph twice, it is not a function.
- Domain: leave out inputs that make a denominator 0 or put a negative under a square root. A root in a denominator needs the inside strictly greater than 0.
- Range of $x^2 + c$ is all numbers $\ge c$, because $x^2$ is never negative.
