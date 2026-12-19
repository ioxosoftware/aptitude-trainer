---
id: functions-4
title: Absolute value functions
unit: functions
order: 4
minutes: 17
practice: functions
---
Absolute value turns up in function questions like "If $f(x) = |2x - 9|$, what is $f(3)$?" It is simple once you know what the bars mean, and the test uses it to set sign traps.

## What absolute value means
The **absolute value** of a number is its distance from 0 on the number line. It is written with two straight bars: $|{-5}|$ is read "the absolute value of $-5$."

A distance can never be negative, so absolute value never gives a negative answer:

$$|5| = 5, \quad |-5| = 5, \quad |0| = 0$$

The rule in plain words: if the number inside is positive or 0, leave it alone. If it is negative, drop the minus sign.

> **Trap:** A minus sign **outside** the bars stays. $-|-3|$ means "take $|-3| = 3$, then make it negative," so $-|-3| = -3$.

:::example Find $|-7| + |3|$ and $|3 - 8|$
First: $|-7| = 7$ and $|3| = 3$, so the sum is $7 + 3 = 10$.

Second: the bars work like parentheses, so do the inside first:

$$3 - 8 = -5$$

Then take the absolute value:

$$|-5| = 5$$
:::

:::try What is $|-12| - |4|$?
answer: $8$
verify: {"kind":"evaluate","expr":"abs(-12)-abs(4)"}
$|-12| = 12$ and $|4| = 4$, so $12 - 4 = 8$.
:::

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

## Solving absolute value equations
$|x| = 6$ asks: which numbers are 6 away from 0? There are two: $x = 6$ and $x = -6$.

The same idea works for any expression inside the bars. To solve $|\text{stuff}| = k$:
1. **Isolate** the absolute value first, so it is alone on one side.
2. If $k$ is positive, **split** into two equations: $\text{stuff} = k$ and $\text{stuff} = -k$.
3. Solve each equation and check both answers.

Two special cases: if $k = 0$, there is only one equation, $\text{stuff} = 0$. If $k$ is negative, there is **no solution**, because an absolute value is never negative.

:::example Solve $|2x - 3| = 7$
Split into two equations.

Case 1:

$$2x - 3 = 7, \quad 2x = 10, \quad x = 5$$

Case 2:

$$2x - 3 = -7, \quad 2x = -4, \quad x = -2$$

Check: $|2(5) - 3| = |7| = 7$ and $|2(-2) - 3| = |-7| = 7$. Both work: $x = 5$ and $x = -2$.
:::

:::example Solve $3|x + 2| - 4 = 11$
Isolate the absolute value first. Add 4:

$$3|x + 2| = 15$$

Divide by 3:

$$|x + 2| = 5$$

Now split:

$$x + 2 = 5 \text{ gives } x = 3, \qquad x + 2 = -5 \text{ gives } x = -7$$

Check: $3|5| - 4 = 11$ and $3|-5| - 4 = 11$. Both work.
:::

:::try What are the solutions of $|x - 4| = 9$?
answer: $x = 13$ and $x = -5$
verify: {"kind":"quadraticRoots","a":1,"b":-8,"c":-65}
$x - 4 = 9$ gives $x = 13$. $x - 4 = -9$ gives $x = -5$. Check: $|13 - 4| = 9$ and $|-5 - 4| = |-9| = 9$.
:::

:::try How many solutions does $|3x + 1| + 5 = 2$ have?
answer: None
Isolate: subtract 5 to get $|3x + 1| = -3$. An absolute value can never be negative, so there is no solution.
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
