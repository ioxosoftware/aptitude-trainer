---
id: functions-4
title: Absolute value functions
unit: functions
order: 4
minutes: 13
practice: functions
---
This lesson treats absolute value as a **function**: evaluating it, its V-shaped graph and its range. What $|x|$ means and how to solve equations and inequalities like $|x - 4| = 9$ are taught in **Linear equations & inequalities → Absolute value equations and inequalities**; read that lesson first.

> **Quick reminder:** $|a|$ is the distance of $a$ from 0, so it is never negative: $|-7| = 7$, $|3| = 3$, $|0| = 0$.

## Evaluating absolute value functions
To evaluate a function with bars, plug in as usual, then:
1. Work out everything **inside** the bars to get one number.
2. Take the absolute value of that number.
3. Do whatever is outside the bars (multiply, add, subtract).

You cannot split the bars over a sum or difference. $|3 - 8| = 5$, but $|3| - |8| = -5$. Always simplify inside first.

:::example If $f(x) = 2|x - 4| - 1$, find $f(1)$
Plug in 1:

$$f(1) = 2|1 - 4| - 1$$

Inside the bars first:

$$1 - 4 = -3$$

Absolute value:

$$|-3| = 3$$

Now the outside: multiply by 2, then subtract 1.

$$f(1) = 2(3) - 1 = 6 - 1 = 5$$
:::

:::try If $f(x) = |5 - 3x| + 2$, what is $f(4)$?
answer: $9$
verify: {"kind":"evaluate","expr":"abs(5-3x)+2","vars":{"x":4}}
Inside: $5 - 3(4) = 5 - 12 = -7$. Absolute value: $|-7| = 7$. Outside: $7 + 2 = 9$.
:::

:::try If $g(x) = 6 - |x + 1|$, what is $g(-5)$?
answer: $2$
verify: {"kind":"evaluate","expr":"6-abs(x+1)","vars":{"x":-5}}
Inside: $-5 + 1 = -4$. Absolute value: $|-4| = 4$. Outside: $6 - 4 = 2$. The minus in front of the bars is applied **after** the absolute value.
:::

## The V-shaped graph and range
The graph of $y = |x|$ is a **V**. Its point, called the **vertex**, is at $(0, 0)$. To the right it climbs like $y = x$; to the left it climbs like $y = -x$. Each input gives one output, so it is a function, and its range is all numbers $\ge 0$.

The shift and stretch rules work exactly as they do for $x^2$. In

$$y = a|x - h| + k$$

the vertex moves to $(h, k)$. If $a$ is positive the V opens up, the vertex is the **lowest** point, and the range is all numbers $\ge k$. If $a$ is negative the V opens down, the vertex is the **highest** point, and the range is all numbers $\le k$.

:::example Find the vertex and range of $f(x) = |x - 3| + 2$
Here $h = 3$, $k = 2$ and $a = 1$, which is positive.

The vertex is $(3, 2)$, and it is the lowest point: at $x = 3$ the bars give 0, so $f(3) = 2$. Any other $x$ makes the bars positive, so the output is bigger.

The range is all numbers $\ge 2$.
:::

The graph starts at the example, $y = |x - 3| + 2$. Tap the vertex to read $(3, 2)$, then drag $h$ and $k$ to move it to $(h, k)$. Finally drag $a$ below 0: the V flips, the vertex becomes the highest point, and the range becomes all numbers $\le k$.

:::graph The V of y = a|x − h| + k
y = a|x - h| + k
a = 1; range=-3..3; step=0.5
h = 3; range=-6..6; step=1
k = 2; range=-6..6; step=1
window: -10..10, -6..8
:::

:::try What is the smallest value of $f(x) = 4|x + 1| - 6$?
answer: $-6$
verify: {"kind":"evaluate","expr":"4*abs(x+1)-6","vars":{"x":-1}}
$|x + 1|$ is never negative, and it is 0 at $x = -1$. So the smallest output is $4(0) - 6 = -6$.
:::

## Common mistakes
- **Dropping signs inside before computing.** Wrong: $|2 - 5| = 2 + 5 = 7$. Right: $|2 - 5| = |-3| = 3$. Simplify inside first, then drop the sign.
- **Splitting the bars.** Wrong: $|-4 + 1| = |-4| + |1| = 5$. Right: $|-4 + 1| = |-3| = 3$.
- **Forgetting the second solution.** For $|x - 1| = 4$: wrong: $x = 5$ only. Right: $x = 5$ and $x = -3$.
- **Splitting before isolating.** For $2|x| + 3 = 11$: wrong: $2x + 3 = \pm 11$, giving $x = 4$ and $x = -7$. Right: $2|x| = 8$, so $|x| = 4$ and $x = \pm 4$.
- **Solving an impossible equation.** For $|x + 2| = -5$: wrong: $x = 3$ and $x = -7$. Right: no solution, because no absolute value equals $-5$.

## Test-level practice
:::try If $f(x) = |3 - 2x| - |x|$, what is $f(-2)$?
- **A.** $-1$
- **B.** $5$
- **C.** $9$
- **D.** $-3$
answer: $5$
verify: {"kind":"evaluate","expr":"abs(3-2*(-2))-abs(-2)"}
First bars: $3 - 2(-2) = 3 + 4 = 7$, so $|7| = 7$. Second bars: $|-2| = 2$. Then $7 - 2 = 5$.

If you chose A, you wrote $-2(-2)$ as $-4$, giving $|3 - 4| = 1$ and $1 - 2 = -1$. If you chose C, you left $|-2|$ as $-2$ and subtracted a negative. If you chose D, you ignored the bars completely: $3 - 4 - 2$.
:::

:::try What are the solutions of $2|x - 3| + 1 = 9$?
- **A.** $x = 7$ and $x = -1$
- **B.** $x = 7$ only
- **C.** $x = 7$ and $x = -2$
- **D.** $x = 1$ and $x = -7$
answer: $x = 7$ and $x = -1$
verify: {"kind":"quadraticRoots","a":1,"b":-6,"c":-7}
Isolate first. Subtract 1: $2|x - 3| = 8$. Divide by 2: $|x - 3| = 4$.

Split: $x - 3 = 4$ gives $x = 7$, and $x - 3 = -4$ gives $x = -1$.

If you chose B, you forgot the negative case. If you chose C, you split before isolating: $2(x - 3) + 1 = -9$ gives $x = -2$, which does not check ($2|-5| + 1 = 11$). If you chose D, you used $x + 3$ inside the bars.
:::

:::try What is the sum of all solutions of $|4x + 2| = 10$?
- **A.** $-3$
- **B.** $-1$
- **C.** $2$
- **D.** $5$
answer: $-1$
verify: {"kind":"evaluate","expr":"2+(-3)"}
$4x + 2 = 10$ gives $4x = 8$, so $x = 2$. $4x + 2 = -10$ gives $4x = -12$, so $x = -3$. Sum: $2 + (-3) = -1$.

If you chose C, you found only the positive solution. If you chose A, you gave only the negative one. If you chose D, you added $2 + 3$ and lost the sign of $-3$.
:::

:::try What is the largest value of $f(x) = -2|x + 5| + 3$?
- **A.** $-5$
- **B.** $3$
- **C.** $13$
- **D.** There is no largest value.
answer: $3$
verify: {"kind":"evaluate","expr":"-2*abs(x+5)+3","vars":{"x":-5}}
$|x + 5|$ is at least 0, so $-2|x + 5|$ is at most 0. Adding 3, the output is at most 3, and it equals 3 at $x = -5$. The V opens down with its vertex at $(-5, 3)$, so the largest value is 3 and the range is all numbers $\le 3$.

If you chose A, you gave the $x$-value of the vertex instead of the output. If you chose C, you found $f(0) = -2(5) + 3$ with the sign of $-10$ dropped. If you chose D, you missed that the negative $a$ turns the V upside down, so it has a highest point.
:::

## Key takeaways
- $|a|$ is the distance from 0, so it is never negative: $|-5| = |5| = 5$.
- Work inside the bars first; never split bars over a sum or difference.
- To solve $|\text{stuff}| = k$: isolate first, then split into $\text{stuff} = k$ and $\text{stuff} = -k$. If $k$ is negative, there is no solution.
- $y = a|x - h| + k$ is a V with vertex $(h, k)$: lowest point if $a > 0$, highest if $a < 0$.
