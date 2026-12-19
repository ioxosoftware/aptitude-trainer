---
id: functions-2
title: Tables, graphs, and rate of change
unit: functions
order: 2
minutes: 23
practice: functions
---
A function does not have to be given as a formula. The test often shows it as a table of inputs and outputs, or describes its graph. This lesson shows how to read both and how to find the rule behind them.

## Reading a function table
A function table has two columns. The left column lists inputs ($x$). The right column lists the matching outputs ($f(x)$, sometimes just written $y$). Each row is one input-output pair.

$$\begin{array}{c|c} x & f(x) \\ \hline 1 & 5 \\ 2 & 9 \\ 3 & 13 \\ 4 & 17 \end{array}$$

- To find $f(3)$, find the row where $x$ is 3 and read across: $f(3) = 13$.
- To answer "for what $x$ is $f(x) = 9$?", look in the **output** column for 9 and read back across: $x = 2$.

Each row is also a point on the graph, written $(x, f(x))$. The table above holds the points $(1, 5)$, $(2, 9)$, $(3, 13)$ and $(4, 17)$.

> **Tip:** Before answering, check which column the question is asking about. "$f(4)$" means start in the $x$ column. "$f(x) = 4$" means start in the $f(x)$ column.

Tables on the test are not always tidy. The inputs may skip around, and an output can appear more than once. That is allowed: a function only forbids one **input** having two outputs.

:::example Use the table to answer three questions.
$$\begin{array}{c|c} x & f(x) \\ \hline -2 & 6 \\ 0 & -1 \\ 3 & 6 \\ 5 & 10 \end{array}$$

**What is $f(3) - f(0)$?** Read each output, then subtract:

$$f(3) - f(0) = 6 - (-1) = 7$$

**For what $x$ is $f(x) = 6$?** Look in the output column. $6$ appears twice, in the rows $x = -2$ and $x = 3$. So there are two answers: $x = -2$ or $x = 3$.

**If $f(a) = 10$, what is $f(a - 5)$?** First find $a$: the output 10 is in the row $x = 5$, so $a = 5$. Then $a - 5 = 0$, and $f(0) = -1$.
:::

> **Trap:** $f(a - 5)$ is not $f(a) - 5$. Find the new **input** first, then look it up: here $f(0) = -1$, while $f(a) - 5$ would be $5$.

:::try Using the first table in this section ($x = 1, 2, 3, 4$ with outputs $5, 9, 13, 17$), what is $f(4) - f(1)$?
answer: $12$
verify: {"kind":"evaluate","expr":"(4*4 + 1) - (4*1 + 1)"}
$f(4) = 17$ and $f(1) = 5$, so $f(4) - f(1) = 17 - 5 = 12$.
:::

## Rate of change and slope
The **rate of change** tells you how much the output changes for each 1-unit step in the input. For a straight line, the rate of change is called the **slope**.

Pick any two points $(x_1, y_1)$ and $(x_2, y_2)$ and divide the change in output by the change in input:

$$\text{slope} = \frac{\text{change in } y}{\text{change in } x} = \frac{y_2 - y_1}{x_2 - x_1}$$

This works because slope is "how much up per how much across", so dividing gives the amount per single step.

:::example Find the rate of change from this table
$$\begin{array}{c|c} x & f(x) \\ \hline 2 & 11 \\ 4 & 17 \\ 6 & 23 \end{array}$$

Use the first two rows. Change in output:

$$17 - 11 = 6$$

Change in input:

$$4 - 2 = 2$$

Divide:

$$\frac{6}{2} = 3$$

The output goes up 3 for every 1 step in $x$.
:::

:::example Find the slope of the line through $(-2, 7)$ and $(4, -5)$
Change in $y$, second point minus first:

$$-5 - 7 = -12$$

Change in $x$, in the **same order**:

$$4 - (-2) = 4 + 2 = 6$$

Divide:

$$\frac{-12}{6} = -2$$
:::

> **Trap:** Subtract in the same order on top and bottom. If you do $y_2 - y_1$ on top but $x_1 - x_2$ on the bottom, the sign of your answer flips.

:::try What is the slope of the line through $(1, 4)$ and $(3, 10)$?
answer: $3$
verify: {"kind":"evaluate","expr":"(10-4)/(3-1)"}
$\frac{10 - 4}{3 - 1} = \frac{6}{2} = 3$.
:::

The same division works for a function that is **not** a straight line. There it is called the **average rate of change** between two inputs: the slope of the straight line joining those two points of the graph. For a curve the answer depends on which two inputs you pick.

:::example Find the average rate of change of $f(x) = x^2$ from $x = 1$ to $x = 3$
Find both outputs:

$$f(1) = 1, \quad f(3) = 9$$

Change in output over change in input:

$$\frac{9 - 1}{3 - 1} = \frac{8}{2} = 4$$

On average, the output rises 4 for each 1-unit step between $x = 1$ and $x = 3$. (Between $x = 0$ and $x = 1$ it would be $\frac{1 - 0}{1 - 0} = 1$, a different answer, because a curve is not equally steep everywhere.)
:::

The average rate of change is the slope of the straight line joining two points on the curve. Below, the dashed line joins the points at $x = a$ and $x = b$ on $y = x^2$, starting at $a = 1$, $b = 3$: it rises from $(1, 1)$ to $(3, 9)$, which is 8 up over 2 across, a slope of 4. Drag $a$ to 0 and $b$ to 1 and notice the joining line gets much flatter (slope 1), because the curve is less steep there.

:::graph Average rate of change of x²
y = x^2
y = (a + b)(x - a) + a^2; dashed; label=joining line
(a, a^2)
(b, b^2)
a = 1; range=-3..2; step=1
b = 3; range=-2..3; step=1
window: -9..11, -1..10
:::

## Finding a linear rule from a table
A **linear** function has the form

$$f(x) = mx + b$$

where $m$ is the slope and $b$ is the **starting value**, the output when $x = 0$. A table is linear when the output changes by the same amount every time $x$ goes up by the same step.

How to find the rule:
1. Find the slope $m$ from two rows.
2. Find $b = f(0)$. If the table has an $x = 0$ row, just read it. If not, step backward from a row you know, using the slope.
3. Write $f(x) = mx + b$ and check it on one more row.

:::example Find the rule for this table
$$\begin{array}{c|c} x & y \\ \hline 1 & 5 \\ 3 & 11 \\ 5 & 17 \end{array}$$

Slope: the outputs rise by 6 while $x$ rises by 2.

$$m = \frac{11 - 5}{3 - 1} = \frac{6}{2} = 3$$

There is no $x = 0$ row. Step back one from $x = 1$: going down 1 in $x$ means going down 3 in $y$.

$$b = f(0) = 5 - 3 = 2$$

So the rule is $y = 3x + 2$.

Check another row: $3(5) + 2 = 17$. Correct.
:::

The harder case is a table with a negative slope whose inputs jump by more than 1.

:::example Find the rule for this table
$$\begin{array}{c|c} x & y \\ \hline -2 & 13 \\ 1 & 7 \\ 4 & 1 \end{array}$$

The inputs go up by 3 each row, and the outputs go down by 6. Slope:

$$m = \frac{7 - 13}{1 - (-2)} = \frac{-6}{3} = -2$$

So each 1-unit step in $x$ lowers $y$ by 2. Step back from $x = 1$ to $x = 0$: going **down** 1 in $x$ means doing the opposite of the slope, so $y$ goes **up** 2.

$$b = f(0) = 7 + 2 = 9$$

The rule is $y = -2x + 9$.

Check the other rows: $-2(-2) + 9 = 4 + 9 = 13$, and $-2(4) + 9 = -8 + 9 = 1$. Both correct.
:::

:::try Which equation fits every row of this table? $\begin{array}{c|c} x & y \\ \hline 0 & 7 \\ 1 & 11 \\ 2 & 15 \\ 3 & 19 \end{array}$
answer: $y = 4x + 7$
verify: {"kind":"equivalent","expr":"4x+7"}
The output goes up by 4 each time $x$ goes up by 1, so $m = 4$. The $x = 0$ row gives $b = 7$.
:::

:::try A linear function has $f(2) = 9$ and $f(5) = 0$. What is $f(0)$?
answer: $15$
verify: {"kind":"evaluate","expr":"9-2*(-3)"}
Slope: $\frac{0 - 9}{5 - 2} = \frac{-9}{3} = -3$. Going from $x = 2$ back to $x = 0$ is two steps down in $x$, so the output moves the opposite way of the slope twice: $9 - 2(-3) = 9 + 6 = 15$. Check: the rule is $f(x) = -3x + 15$, and $f(5) = -15 + 15 = 0$.
:::

Not every table is linear. If the outputs do not change by a constant amount, the rule is something else, such as $x^2 + c$.

> **Tip:** For "which rule fits the table" questions, you can skip building the rule. Plug two or three table rows into each answer choice and cross out any choice that misses even one row.

:::example Which rule fits: $f(x) = 2x + 3$ or $f(x) = x^2 + 3$?
$$\begin{array}{c|c} x & f(x) \\ \hline 0 & 3 \\ 1 & 4 \\ 2 & 7 \\ 3 & 12 \end{array}$$

The outputs rise by 1, then 3, then 5. That is not constant, so the rule is not linear.

Test $x^2 + 3$: $0 + 3 = 3$, $1 + 3 = 4$, $4 + 3 = 7$, $9 + 3 = 12$. Every row works.

Test $2x + 3$ on $x = 1$: $2 + 3 = 5$, but the table says 4. Crossed out.
:::

## Describing a graph in words
The **graph** of a function is the picture of all its points $(x, f(x))$. The test can ask about graphs without showing much, so it helps to know what the words mean.

- **A point is on the graph** when its numbers fit the rule. $(2, 5)$ is on the graph of $f(x) = 3x - 1$ because $f(2) = 6 - 1 = 5$.
- The **$y$-intercept** is where the graph crosses the vertical axis. There $x = 0$, so it is the point $(0, f(0))$.
- An **$x$-intercept** (also called a **zero**) is where the graph crosses the horizontal axis. There the output is 0, so solve $f(x) = 0$.
- A line with **positive slope** rises as you move left to right. **Negative slope** falls. **Zero slope** is flat.
- The graph of $x^2$ is a U-shaped curve called a **parabola**, lowest at $(0, 0)$. The graph of $-x^2$ is the same U turned upside down.

:::example Where does the graph of $f(x) = 2x - 6$ cross each axis?
$y$-intercept: put in $x = 0$.

$$f(0) = 2(0) - 6 = -6, \text{ so the point is } (0, -6)$$

$x$-intercept: set the output to 0 and solve.

$$2x - 6 = 0$$

$$2x = 6$$

$$x = 3, \text{ so the point is } (3, 0)$$

The slope is 2, which is positive, so the line rises from left to right.
:::

Here is $y = mx + b$ set to the example. Tap the grey dots to see the intercepts $(0, -6)$ and $(3, 0)$. Then drag $m$ below 0 and notice the line now falls from left to right; drag $b$ and the whole line slides up or down, so the $y$-intercept is always $(0, b)$.

:::graph Slope and intercepts
y = mx + b
m = 2; range=-4..4; step=0.5
b = -6; range=-8..8; step=1
window: -10..10, -8..4
:::

:::try At what value of $x$ does the graph of $f(x) = 5x + 10$ cross the $x$-axis?
answer: $x = -2$
verify: {"kind":"solveLinear","equation":"5x+10=0"}
Set $5x + 10 = 0$. Subtract 10: $5x = -10$. Divide by 5: $x = -2$.
:::

## Common mistakes
- **Dividing the wrong way.** Through $(1, 4)$ and $(3, 10)$: wrong: $\frac{3 - 1}{10 - 4} = \frac{1}{3}$. Right: change in $y$ goes on top, $\frac{10 - 4}{3 - 1} = 3$.
- **Subtracting in different orders.** Through $(1, 2)$ and $(3, 8)$: wrong: $\frac{8 - 2}{1 - 3} = -3$. Right: $\frac{8 - 2}{3 - 1} = 3$.
- **Stepping backward the wrong way.** Slope 3 and $f(1) = 5$: wrong: $f(0) = 5 + 3 = 8$. Right: going left one step undoes one rise, so $f(0) = 5 - 3 = 2$.
- **Using the row-to-row change as the slope when $x$ jumps by more than 1.** In a table with $x = 0, 2, 4$ and $y = 1, 7, 13$, the outputs rise 6 per row, but each row is 2 steps of $x$. Wrong: slope 6. Right: slope $\frac{6}{2} = 3$.
- **Accepting a rule after checking one row.** $y = 2x + 3$ and $y = x^2 + 3$ both give 3 at $x = 0$. Check at least two or three rows before choosing.

## Test-level practice
:::try The table shows values of a linear function $f$. What is $f(12)$? $\begin{array}{c|c} x & f(x) \\ \hline 1 & -1 \\ 4 & 8 \\ 7 & 17 \end{array}$
- **A.** $26$
- **B.** $32$
- **C.** $35$
- **D.** $62$
answer: $32$
verify: {"kind":"evaluate","expr":"3*12-4"}
The outputs rise 9 while $x$ rises 3, so the slope is $\frac{9}{3} = 3$. From $x = 7$ to $x = 12$ is 5 more steps: $f(12) = 17 + 5 \cdot 3 = 32$. (The rule is $f(x) = 3x - 4$.)

If you chose A, you added one more row's change (9) instead of going all the way to 12. If you chose C, you used $f(1) = -1$ as the starting value and wrote $3x - 1$, but the starting value is $f(0) = -4$. If you chose D, you used 9 per step instead of 9 per 3 steps.
:::

:::try Which rule fits every pair in the table? $\begin{array}{c|c} x & y \\ \hline 1 & 3 \\ 2 & 9 \\ 3 & 19 \\ 4 & 33 \end{array}$
- **A.** $y = 6x - 3$
- **B.** $y = 2x^2 + 1$
- **C.** $y = 3^x$
- **D.** $y = x^2 + 2x$
answer: $y = 2x^2 + 1$
verify: {"kind":"equivalent","expr":"2x^2+1"}
Test B on every row: $2(1) + 1 = 3$, $2(4) + 1 = 9$, $2(9) + 1 = 19$, $2(16) + 1 = 33$. All four match.

A fits the first two rows ($3$ and $9$) but gives $15$ at $x = 3$. C fits the first two rows but gives $27$ at $x = 3$. D gives $8$ at $x = 2$. This is why you check more than two rows.
:::

:::try A linear function has $f(-2) = 11$ and $f(3) = -4$. At what value of $x$ does its graph cross the $x$-axis?
- **A.** $5$
- **B.** $\frac{5}{3}$
- **C.** $-\frac{5}{3}$
- **D.** $3$
answer: $\frac{5}{3}$
verify: {"kind":"solveLinear","equation":"-3x+5=0"}
Slope: $\frac{-4 - 11}{3 - (-2)} = \frac{-15}{5} = -3$. From $x = -2$ to $x = 0$ is 2 steps right, so the output drops $2 \cdot 3 = 6$: $f(0) = 11 - 6 = 5$. The rule is $f(x) = -3x + 5$.

The graph crosses the $x$-axis where $f(x) = 0$: $-3x + 5 = 0$, so $3x = 5$ and $x = \frac{5}{3}$.

If you chose A, you gave the $y$-intercept, not the $x$-intercept. If you chose C, you lost the sign when dividing by $-3$.
:::

:::try What is the average rate of change of $f(x) = x^2 - 2x$ from $x = 1$ to $x = 4$?
- **A.** $3$
- **B.** $\frac{7}{3}$
- **C.** $9$
- **D.** $2$
answer: $3$
verify: {"kind":"evaluate","expr":"((4^2-2*4)-(1^2-2*1))/(4-1)"}
$f(4) = 16 - 8 = 8$ and $f(1) = 1 - 2 = -1$. Rate: $\frac{8 - (-1)}{4 - 1} = \frac{9}{3} = 3$.

If you chose B, you subtracted $8 - 1$ instead of $8 - (-1)$. If you chose C, you forgot to divide by the change in $x$.
:::

## Key takeaways
- In a table, each row is one input and its output, and also one point $(x, f(x))$ on the graph.
- Slope (rate of change) $= \frac{y_2 - y_1}{x_2 - x_1}$. Subtract in the same order on top and bottom. For a curve, the same division gives the average rate of change between two inputs.
- A linear rule is $f(x) = mx + b$: $m$ is the slope, $b$ is the output at $x = 0$.
- For "which rule fits", test the table rows in each choice.
- $y$-intercept: plug in $x = 0$. $x$-intercept: solve $f(x) = 0$.
