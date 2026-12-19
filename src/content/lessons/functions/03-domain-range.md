---
id: functions-3
title: Domain, range, and what counts as a function
unit: functions
order: 3
minutes: 13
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
| $\sqrt{x}$ | smallest is 0 | all numbers $\ge 0$ |
| $mx + b$ with $m \ne 0$ | no smallest or largest | all real numbers |

:::example What is the range of $f(x) = x^2 + 3$?
$x^2$ is at least 0.

Adding 3 to every output means the output is at least $0 + 3 = 3$.

Every number from 3 upward can be reached (for example, $f(1) = 4$, $f(2) = 7$).

The range is all real numbers $\ge 3$.
:::

:::try What is the smallest output of $f(x) = x^2 - 5$?
answer: $-5$
verify: {"kind":"evaluate","expr":"x^2-5","vars":{"x":0}}
$x^2$ is smallest at $x = 0$, where it is 0. So the smallest output is $0 - 5 = -5$, and the range is all numbers $\ge -5$.
:::

## Key takeaways
- A relation is a function if no input repeats with a different output. Repeated outputs are fine.
- Vertical line test: if any vertical line hits the graph twice, it is not a function.
- Domain: leave out inputs that make a denominator 0 or put a negative under a square root.
- Range of $x^2 + c$ is all numbers $\ge c$, because $x^2$ is never negative.
