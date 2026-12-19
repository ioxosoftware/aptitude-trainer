---
id: function-ops-4
title: Transformations
unit: function-ops
order: 4
minutes: 13
practice: function-ops
---
A **transformation** moves or reshapes a graph: slides it up, down, left or right, stretches it, or flips it over. Each move matches a small change to the formula, and the test asks you to match the two.

## Shifting up and down
Adding a number to the **outside** of a function moves its whole graph up or down.

- $f(x) + k$ moves the graph **up** $k$ units.
- $f(x) - k$ moves the graph **down** $k$ units.

Why: every output gets $k$ added to it, so every point rises by $k$.

:::example The graph of $y = x^2$ is shifted up 5 units. What is the new equation?
"Up 5" means add 5 to the whole output:

$$y = x^2 + 5$$

The lowest point of the U moves from $(0, 0)$ to $(0, 5)$.
:::

:::try The graph of $f(x) = 2x + 1$ is shifted down 4 units. Which equation describes the new graph?
answer: $y = 2x - 3$
verify: {"kind":"equivalent","expr":"2x+1-4"}
Subtract 4 from the whole output: $2x + 1 - 4 = 2x - 3$.
:::

## Shifting left and right
Changing the **input** moves the graph sideways, and the direction is the opposite of what the sign seems to say.

- $f(x - h)$ moves the graph **right** $h$ units.
- $f(x + h)$ moves the graph **left** $h$ units.

Why: in $f(x - 3)$, the input has to be 3 bigger than before to give the same output. So every point happens 3 units further right.

:::example The graph of $y = x^2$ is shifted 3 units right and 2 units down. What is the new equation?
"Right 3" changes the input: replace $x$ with $(x - 3)$.

$$y = (x - 3)^2$$

"Down 2" changes the output: subtract 2 from the whole thing.

$$y = (x - 3)^2 - 2$$

The lowest point moves from $(0, 0)$ to $(3, -2)$.
:::

> **Trap:** $(x + 3)^2$ moves the graph **left**, not right. A plus sign inside the parentheses means left. This is the most-missed transformation fact.

:::try The graph of $y = x^2$ is shifted 4 units left and 1 unit up. Which equation describes the new graph?
answer: $y = (x + 4)^2 + 1$
verify: {"kind":"equivalent","expr":"(x+4)^2+1"}
Left 4: replace $x$ with $(x + 4)$. Up 1: add 1 to the outside.
:::

## Stretches and reflections
Multiplying the **whole output** by a number changes the graph's shape.

- $a \cdot f(x)$ with $a$ bigger than 1 **stretches** the graph vertically by a factor of $a$. Every output gets $a$ times larger, so the graph looks taller and narrower.
- $a \cdot f(x)$ with $a$ between 0 and 1 **shrinks** it vertically, so it looks flatter.
- $-f(x)$ **reflects** (flips) the graph across the $x$-axis. Every output changes sign, so points above the axis go below it and points below go above.

The key word is **whole**. The number multiplies every term of $f(x)$, so use parentheses.

:::example The graph of $f(x) = x^2 - 2$ is stretched vertically by a factor of 3. What is the new equation?
Multiply the whole output by 3:

$$y = 3(x^2 - 2)$$

Distribute:

$$y = 3x^2 - 6$$
:::

> **Trap:** $3x^2 - 2$ is wrong. It stretches only the $x^2$ part and forgets to multiply the $-2$.

:::example The graph of $f(x) = x^2 + 2x - 3$ is reflected across the $x$-axis. What is the new equation?
Reflect across the $x$-axis means take $-f(x)$:

$$y = -(x^2 + 2x - 3)$$

The minus sign flips **every** term:

$$y = -x^2 - 2x + 3$$
:::

:::try The graph of $f(x) = x^2 + 4$ is stretched vertically by a factor of 2. Which equation describes the new graph?
answer: $y = 2x^2 + 8$
verify: {"kind":"equivalent","expr":"2(x^2+4)"}
$2(x^2 + 4) = 2x^2 + 8$. Both terms get doubled.
:::

:::try The graph of $f(x) = 2x - 5$ is reflected across the $x$-axis. Which equation describes the new graph?
answer: $y = -2x + 5$
verify: {"kind":"equivalent","expr":"-(2x-5)"}
$-(2x - 5) = -2x + 5$. Both signs flip.
:::

## Summary table and combined moves
| Change to the formula | What the graph does |
| --- | --- |
| $f(x) + k$ | moves up $k$ |
| $f(x) - k$ | moves down $k$ |
| $f(x - h)$ | moves right $h$ |
| $f(x + h)$ | moves left $h$ |
| $a \cdot f(x)$, $a$ more than 1 | stretches vertically by $a$ |
| $a \cdot f(x)$, $a$ between 0 and 1 | shrinks vertically |
| $-f(x)$ | flips across the $x$-axis |

A simple memory rule: changes **outside** the function act on outputs (up, down, stretch, flip) and do what they look like. Changes **inside**, next to $x$, act on inputs (left, right) and do the opposite of what they look like.

When several moves are combined, just build the formula piece by piece: the inside change goes on $x$, and the outside changes wrap around the result.

:::example If $f(x) = x^2$, describe and write $g(x) = -2f(x + 1) + 3$
Read each piece:

$f(x + 1)$: shift **left** 1, giving $(x + 1)^2$.

$2f(\dots)$: stretch vertically by 2.

The minus in front: flip across the $x$-axis.

$+3$ on the outside: shift **up** 3.

Put $(x + 1)$ in place of $x$ in $x^2$:

$$g(x) = -2(x + 1)^2 + 3$$
:::

:::try If $f(x) = x^2$, which equation describes $g(x) = 3f(x - 2) - 1$?
answer: $g(x) = 3(x - 2)^2 - 1$
verify: {"kind":"equivalent","expr":"3(x-2)^2-1"}
Replace $x$ in $x^2$ with $(x - 2)$, multiply by 3, then subtract 1. This graph is shifted right 2, stretched by 3 and moved down 1.
:::

## Key takeaways
- Outside changes act on outputs: $+k$ up, $-k$ down, $a \cdot$ stretch, $-$ flip across the $x$-axis.
- Inside changes act on inputs and go the opposite way: $x - h$ moves right, $x + h$ moves left.
- A stretch or flip multiplies **every** term of $f(x)$. Use parentheses and distribute.
