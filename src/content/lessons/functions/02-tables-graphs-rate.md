---
id: functions-2
title: Tables, graphs, and rate of change
unit: functions
order: 2
minutes: 14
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

:::try Which equation fits every row of this table? $\begin{array}{c|c} x & y \\ \hline 0 & 7 \\ 1 & 11 \\ 2 & 15 \\ 3 & 19 \end{array}$
answer: $y = 4x + 7$
verify: {"kind":"equivalent","expr":"4x+7"}
The output goes up by 4 each time $x$ goes up by 1, so $m = 4$. The $x = 0$ row gives $b = 7$.
:::

:::try A linear function has $f(1) = 7$ and $f(4) = -2$. What is $f(0)$?
answer: $10$
verify: {"kind":"evaluate","expr":"7+3"}
Slope: $\frac{-2 - 7}{4 - 1} = \frac{-9}{3} = -3$. Going from $x = 1$ back to $x = 0$ is one step down, so the output goes the opposite way of the slope: $7 - (-3) = 10$.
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

:::try At what value of $x$ does the graph of $f(x) = 5x + 10$ cross the $x$-axis?
answer: $x = -2$
verify: {"kind":"solveLinear","equation":"5x+10=0"}
Set $5x + 10 = 0$. Subtract 10: $5x = -10$. Divide by 5: $x = -2$.
:::

## Key takeaways
- In a table, each row is one input and its output, and also one point $(x, f(x))$ on the graph.
- Slope (rate of change) $= \frac{y_2 - y_1}{x_2 - x_1}$. Subtract in the same order on top and bottom.
- A linear rule is $f(x) = mx + b$: $m$ is the slope, $b$ is the output at $x = 0$.
- For "which rule fits", test the table rows in each choice.
- $y$-intercept: plug in $x = 0$. $x$-intercept: solve $f(x) = 0$.
