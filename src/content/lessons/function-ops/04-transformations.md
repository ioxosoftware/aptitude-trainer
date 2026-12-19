---
id: function-ops-4
title: Transformations
unit: function-ops
order: 4
minutes: 21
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

A vertical shift changes only the **outputs**. Every point keeps its $x$-value and its height changes by $k$. That is handy when you only know a few points of a graph.

:::example The points $(-1, 4)$, $(0, 2)$ and $(3, 7)$ are on the graph of $f$. Find the matching points on $g(x) = f(x) - 3$, and find $g(3)$.
Subtract 3 from each height, keep each $x$:

$(-1, 4) \to (-1, 1)$, $\quad (0, 2) \to (0, -1)$, $\quad (3, 7) \to (3, 4)$.

So $g(3) = f(3) - 3 = 7 - 3 = 4$.

Notice the $y$-intercept moved from $(0, 2)$ to $(0, -1)$: shifting down 3 lowers the $y$-intercept by 3.
:::

> **Trap:** $f(x) - 3$ is not $f(x - 3)$. The first moves the graph **down**; the second moves it **right**. Check where the $-3$ sits: outside the parentheses changes heights, inside changes inputs.

:::try $f(2) = 5$. If $g(x) = f(x) - 4$, what is $g(2)$?
answer: $1$
verify: {"kind":"evaluate","expr":"5-4"}
$g(2) = f(2) - 4 = 5 - 4 = 1$. The point $(2, 5)$ on $f$ becomes $(2, 1)$ on $g$.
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

The dashed U is $y = x^2$, and the solid one is $f(x - h) + k$. It starts at the example ($h = 3$, $k = -2$); tap the lowest point to read $(3, -2)$. Now drag $h$ to $-3$ and notice the U moves **left**: a positive $h$ (a minus sign in $x - h$) moves right, a negative $h$ moves left.

:::graph Shifting y = x²
f(x) = x^2; dashed
y = f(x - h) + k
h = 3; range=-6..6; step=1
k = -2; range=-6..6; step=1
window: -10..10, -6..8
:::

> **Trap:** $(x + 3)^2$ moves the graph **left**, not right. A plus sign inside the parentheses means left. This is the most-missed transformation fact.

A sideways shift replaces **every** $x$ in the rule, not just the one in a square. With a line, that means distributing.

:::example The graph of $f(x) = 2x + 1$ is shifted 3 units right. What is the new equation?
"Right 3" means replace $x$ with $(x - 3)$:

$$y = 2(x - 3) + 1$$

Distribute the 2 to both terms inside:

$$y = 2x - 6 + 1 = 2x - 5$$

Check with a point. The old line passes through $(0, 1)$. Moved right 3, that point becomes $(3, 1)$. The new rule gives $2(3) - 5 = 1$. Correct.

Notice $2x - 5$ is also the old line moved **down** 6. For a straight line, a sideways shift and an up-or-down shift can give the same new line, so trust the algebra, not a picture.
:::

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

The dashed curve is $f(x) = x^2 - 2$, and the solid one is $a \cdot f(x)$. At $a = 3$ the $y$-intercept drops from $-2$ to $-6$: the whole output is tripled, not just the $x^2$ part. Drag $a$ between 0 and 1 to flatten it, then below 0 to flip it across the $x$-axis. Notice the $x$-intercepts never move, because $a \cdot 0 = 0$.

:::graph Stretching and flipping
f(x) = x^2 - 2; dashed
y = a * f(x)
a = 3; range=-3..3; step=0.5
window: -12..12, -9..7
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
| $f(-x)$ | flips across the $y$-axis (left and right swap) |

A simple memory rule: changes **outside** the function act on outputs (up, down, stretch, flip) and do what they look like. Changes **inside**, next to $x$, act on inputs (left, right) and do the opposite of what they look like.

Careful: $-f(x)$ and $f(-x)$ are different. For $f(x) = x + 3$: $-f(x) = -x - 3$ (every output changes sign), but $f(-x) = -x + 3$ (only the input changes sign).

When several moves are combined, just build the formula piece by piece: the inside change goes on $x$, and the outside changes wrap around the result. Do the stretch or flip **before** the up-or-down shift: $-2f(x) + 3$ means flip and stretch first, then add 3. Adding 3 first and then flipping would give $-(2f(x) + 3)$, which ends up 3 units **down** instead.

:::example If $f(x) = x^2$, describe and write $g(x) = -2f(x + 1) + 3$
Read each piece:

$f(x + 1)$: shift **left** 1, giving $(x + 1)^2$.

$2f(\dots)$: stretch vertically by 2.

The minus in front: flip across the $x$-axis.

$+3$ on the outside: shift **up** 3.

Put $(x + 1)$ in place of $x$ in $x^2$:

$$g(x) = -2(x + 1)^2 + 3$$
:::

This form tells you the turning point at a glance. In $y = a(x - h)^2 + k$, the parabola's **vertex** (its lowest or highest point) is $(h, k)$, because $x^2$ has its vertex at $(0, 0)$ and that point moves right $h$ and up $k$. If $a$ is positive the U opens up and the vertex is the lowest point; if $a$ is negative it opens down and the vertex is the highest point.

:::example Find the vertex of $y = 2(x + 5)^2 - 4$
Write the inside as $x - h$: $x + 5 = x - (-5)$, so $h = -5$. The number outside is $k = -4$.

The vertex is $(-5, -4)$. Since $a = 2$ is positive, it is the lowest point.

Check: at $x = -5$ the square is 0, so $y = 2(0) - 4 = -4$. Any other $x$ makes the square positive, so $y$ is larger.
:::

Here is $y = a(x - h)^2 + k$ set to this example. Tap the lowest point: $(-5, -4)$. Then set $a = -2$, $h = -1$, $k = 3$ to get $g(x) = -2(x + 1)^2 + 3$ from the earlier example: the U flips and $(-1, 3)$ becomes the highest point. On the test you read the vertex straight from the formula, no graph needed; use this to build the habit.

:::graph Vertex form
y = a(x - h)^2 + k
a = 2; range=-3..3; step=0.5
h = -5; range=-6..6; step=1
k = -4; range=-6..6; step=1
window: -12..8, -7..7
:::

:::try If $f(x) = x^2$, which equation describes $g(x) = 3f(x - 2) - 1$?
answer: $g(x) = 3(x - 2)^2 - 1$
verify: {"kind":"equivalent","expr":"3(x-2)^2-1"}
Replace $x$ in $x^2$ with $(x - 2)$, multiply by 3, then subtract 1. This graph is shifted right 2, stretched by 3 and moved down 1.
:::

## Common mistakes
- **Shifting the wrong way.** "Right 2" for $y = x^2$: wrong: $y = (x + 2)^2$. Right: $y = (x - 2)^2$.
- **Replacing only one $x$ in a sideways shift.** $f(x) = x^2 + 4x$ shifted right 1: wrong: $(x - 1)^2 + 4x$. Right: $(x - 1)^2 + 4(x - 1)$.
- **Stretching only the first term.** $f(x) = x^2 - 3$ stretched by 2: wrong: $2x^2 - 3$. Right: $2(x^2 - 3) = 2x^2 - 6$.
- **Flipping only the first sign.** $f(x) = x^2 - 5x + 2$ reflected across the $x$-axis: wrong: $-x^2 - 5x + 2$. Right: $-x^2 + 5x - 2$.
- **Reading the vertex sign straight off.** $y = (x + 4)^2 - 1$: wrong: vertex $(4, -1)$. Right: $x + 4 = x - (-4)$, so the vertex is $(-4, -1)$.

## Test-level practice
:::try The graph of $y = x^2$ is shifted 2 units left, then reflected across the $x$-axis, then shifted 5 units up. Which equation describes the result?
- **A.** $y = -(x - 2)^2 + 5$
- **B.** $y = -(x + 2)^2 + 5$
- **C.** $y = -(x + 2)^2 - 5$
- **D.** $y = (x + 2)^2 + 5$
answer: $y = -(x + 2)^2 + 5$
verify: {"kind":"equivalent","expr":"-(x+2)^2+5"}
Left 2: $(x + 2)^2$. Reflect across the $x$-axis: $-(x + 2)^2$. Up 5: $-(x + 2)^2 + 5$. The vertex ends at $(-2, 5)$, the highest point.

If you chose A, you shifted right instead of left. If you chose C, you added 5 before flipping, so the flip carried the 5 below the axis. If you chose D, you skipped the reflection.
:::

:::try The graph of $f(x) = x^2 - 3x$ is shifted 1 unit right. Which equation describes the new graph?
- **A.** $y = x^2 - 5x + 4$
- **B.** $y = x^2 - 3x - 1$
- **C.** $y = x^2 - 5x + 1$
- **D.** $y = x^2 - x - 2$
answer: $y = x^2 - 5x + 4$
verify: {"kind":"equivalent","expr":"(x-1)^2-3(x-1)"}
Replace **every** $x$ with $(x - 1)$: $(x - 1)^2 - 3(x - 1)$.

Expand: $(x - 1)^2 = x^2 - 2x + 1$, and $-3(x - 1) = -3x + 3$. Add: $x^2 - 5x + 4$.

If you chose B, you moved the graph down 1 instead of right 1. If you chose C, you replaced only the $x$ inside the square and left $-3x$ alone. If you chose D, you shifted left: $(x + 1)^2 - 3(x + 1)$.
:::

:::try What is the highest point on the graph of $y = -3(x - 4)^2 - 7$?
- **A.** $(-4, -7)$
- **B.** $(4, -7)$
- **C.** $(4, 7)$
- **D.** $(-3, -7)$
answer: $(4, -7)$
verify: {"kind":"system","eqs":["x=4","y=-7"],"ask":"pair"}
This is $a(x - h)^2 + k$ with $a = -3$, $h = 4$, $k = -7$. The vertex is $(h, k) = (4, -7)$. Since $a$ is negative the graph opens down, so the vertex is the highest point.

Check: at $x = 4$, $y = -3(0) - 7 = -7$. Any other $x$ subtracts a positive amount, so $y$ is lower.

If you chose A, you flipped the sign of $h$; $(x - 4)$ means right 4. If you chose C, you flipped the sign of $k$. If you chose D, you used $a$ in place of $h$.
:::

:::try If $f(x) = 2x - 1$, which expression equals $g(x) = -f(x + 3) + 4$?
- **A.** $-2x - 1$
- **B.** $-2x + 9$
- **C.** $-2x + 11$
- **D.** $2x + 9$
answer: $-2x - 1$
verify: {"kind":"equivalent","expr":"-(2(x+3)-1)+4"}
Inside first: $f(x + 3) = 2(x + 3) - 1 = 2x + 5$.

Flip every sign: $-(2x + 5) = -2x - 5$. Add 4: $-2x - 1$.

If you chose B, you flipped only the first sign ($-2x + 5 + 4$). If you chose C, you used $f(x - 3)$, a shift the wrong way. If you chose D, you skipped the reflection.
:::

## Key takeaways
- Outside changes act on outputs: $+k$ up, $-k$ down, $a \cdot$ stretch, $-$ flip across the $x$-axis.
- Inside changes act on inputs and go the opposite way: $x - h$ moves right, $x + h$ moves left.
- A stretch or flip multiplies **every** term of $f(x)$. Use parentheses and distribute.
- In $y = a(x - h)^2 + k$ the vertex is $(h, k)$: lowest point if $a > 0$, highest if $a < 0$.
