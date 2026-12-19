---
id: functions-review
title: Relations & functions: review and practice set
unit: functions
order: 6
minutes: 30
practice: functions
---
Every rule from the functions unit on one page, then two mixed sets of test-style questions. Do each one by hand before you open the answer.

## Formula and rule sheet
**Notation and evaluating**

| Idea | Rule | Tiny example |
| --- | --- | --- |
| Function | each input has exactly one output | $f(x) = 3x + 4$ |
| Evaluate | replace **every** $x$ with the input, in parentheses | $f(x) = x^2 - x$: $f(-2) = 4 + 2 = 6$ |
| Expression input | substitute the whole thing, then distribute | $f(x) = 2x + 5$: $f(a - 1) = 2a + 3$ |
| $f(x) = k$ | set the rule equal to $k$ and solve for $x$ | $2x - 5 = 11 \Rightarrow x = 8$ |
| Point on graph | $(a, b)$ on the graph means $f(a) = b$ | $(2, 7)$ on $f$: $f(2) = 7$ |
| Missing constant | use a given value to find it first | $f(x) = 3x + b$, $f(1) = 5$: $b = 2$ |

**Tables, rates and lines**

| Idea | Rule | Tiny example |
| --- | --- | --- |
| Slope / rate | $\frac{y_2 - y_1}{x_2 - x_1}$, same order top and bottom | $(1, 4), (3, 10)$: $3$ |
| Average rate | same division, between two points of a curve | $x^2$ from 1 to 3: $\frac{9 - 1}{2} = 4$ |
| Linear rule | $f(x) = mx + b$, $b = f(0)$ | slope 3, $f(1) = 5$: $f(x) = 3x + 2$ |
| Linear table | equal steps in $x$ give equal changes in $y$ | $y$: 7, 11, 15, 19 |
| Which rule fits | test 2 or 3 rows in each choice | |
| $y$-intercept | plug in $x = 0$ | $2x - 6$: $(0, -6)$ |
| $x$-intercept (zero) | solve $f(x) = 0$ | $2x - 6 = 0$: $(3, 0)$ |

**Domain, range and absolute value**

| Idea | Rule | Tiny example |
| --- | --- | --- |
| Is it a function? | no input repeated with different outputs | $(2, 1), (2, 7)$: not a function |
| Vertical line test | any vertical line hits the graph at most once | a circle fails |
| Domain: fractions | denominator $\ne 0$ | $\frac{1}{x^2 - 9}$: $x \ne \pm 3$ |
| Domain: square roots | inside $\ge 0$ | $\sqrt{x - 4}$: $x \ge 4$ |
| Root in a denominator | inside $> 0$ | $\frac{1}{\sqrt{x - 4}}$: $x > 4$ |
| Range of $(x - h)^2 + k$ | $y \ge k$ | $x^2 - 5$: $y \ge -5$ |
| Range of $-(x - h)^2 + k$ | $y \le k$ | $7 - x^2$: $y \le 7$ |
| Absolute value | distance from 0, never negative | $\vert 2 - 5 \vert = 3$ |
| $\vert \text{stuff} \vert = k$ | isolate, then stuff $= k$ or $-k$ ($k < 0$: none) | $\vert x - 1 \vert = 4$: $5, -3$ |
| $a\vert x - h \vert + k$ | V with vertex $(h, k)$; $a < 0$ opens down | $\vert x - 3 \vert + 2$: vertex $(3, 2)$ |

**Piecewise, graphs in words, exponentials**

| Idea | Rule | Tiny example |
| --- | --- | --- |
| Piecewise | pick the one piece whose condition is true | $x < 3$ vs $x \ge 3$: $f(3)$ uses the second |
| Flat rate + overage | charge only units over the limit | \$30 for 5 GB + \$8/GB over; 9 GB: \$62 |
| "Or part of" | round up to whole units | 2 h 20 min extra = 3 charged hours |
| Increasing / decreasing | read left to right; give $x$-intervals | rises on $-5 < x < -2$ |
| Max / min value | a $y$-value; "where" is an $x$-value | lowest point $(1, -9)$: min $-9$ |
| $f(x) > 0$ | graph above the $x$-axis | between zeros of an upside-down U |
| $y = a \cdot b^x$ | $y$-intercept $a$; $b > 1$ growth, $0 < b < 1$ decay | $3 \cdot 2^x$: $(0, 3)$, doubles |
| Negative exponent | $b^{-1} = \frac{1}{b}$ | $8 \cdot 2^{-1} = 4$ |

## Which method when?
| If the question… | Do this |
| --- | --- |
| asks for $f(\text{number})$ | plug in with parentheses; watch $(-3)^2$ vs $-3^2$ |
| says $f(x) = \text{number}$ | solve the equation for $x$ |
| gives one value and an unknown letter in the rule | find the letter first, then answer the real question |
| shows a table and asks for a far-away value | find the slope (watch the $x$-step), then step or build $mx + b$ |
| asks "which rule fits" | plug table rows into the choices; eliminate on the first miss |
| asks for "average rate of change" | two outputs, then $\frac{\Delta y}{\Delta x}$ |
| asks what is NOT in the domain | zero denominators (remember $\pm$) and negative square roots |
| asks for range, max or min of a square | the squared part is $\ge 0$; read $k$ |
| has $\vert \ \vert$ in an equation | isolate the bars, then split into two cases |
| has a brace with conditions | check conditions first, boundary especially |
| describes a price with a limit or "part of" | overage only; round up partial units |
| describes a graph in words | sketch the points in 10 seconds, then read it |
| has $x$ in an exponent | $a$ = value at $x = 0$; ratio of outputs gives $b$ |

## Mixed practice set 1
:::try If $f(x) = 3x^2 - x + 4$, what is $f(-2)$?
- **A.** $-6$
- **B.** $14$
- **C.** $18$
- **D.** $42$
answer: $18$
verify: {"kind":"evaluate","expr":"3x^2-x+4","vars":{"x":-2}}
$f(-2) = 3(-2)^2 - (-2) + 4 = 3(4) + 2 + 4 = 18$ (**C**).

If you chose A, you squared without parentheses: $-2^2 = -4$. If you chose B, you subtracted the $-2$ as if it were $+2$: $12 - 2 + 4$. If you chose D, you squared the $3$ too: $(3 \cdot -2)^2 = 36$.
:::

:::try If $f(x) = 4x - 7$, for what value of $x$ is $f(x) = 13$?
- **A.** $45$
- **B.** $5$
- **C.** $\frac{3}{2}$
- **D.** $\frac{13}{4}$
answer: $5$
verify: {"kind":"solveLinear","equation":"4x-7=13"}
Set $4x - 7 = 13$. Add 7: $4x = 20$. So $x = 5$ (**B**). Check: $f(5) = 20 - 7 = 13$. ✓

If you chose A, you computed $f(13)$ instead of solving $f(x) = 13$. If you chose C, you subtracted 7 instead of adding it ($4x = 6$). If you chose D, you ignored the $-7$ and divided 13 by 4.
:::

:::try The table shows a linear function. What is $f(0)$? $\begin{array}{c|c} x & f(x) \\ \hline -1 & 10 \\ 3 & 2 \\ 7 & -6 \end{array}$
- **A.** $8$
- **B.** $10$
- **C.** $12$
- **D.** $-2$
answer: $8$
verify: {"kind":"evaluate","expr":"10 + (2 - 10)/(3 - (-1)) * (0 - (-1))"}
Slope: $\frac{2 - 10}{3 - (-1)} = \frac{-8}{4} = -2$. From $x = -1$ to $x = 0$ is one step right, so the output drops by 2: $f(0) = 10 - 2 = 8$ (**A**). Check: $f(x) = -2x + 8$ gives $f(3) = 2$. ✓

If you chose B, you read $f(-1)$. If you chose C, you stepped the wrong way. If you chose D, you gave the slope.
:::

:::try What is the domain of $f(x) = \sqrt{10 - 2x}$?
- **A.** $x \ge 5$
- **B.** $x \le 5$
- **C.** $x \ge -5$
- **D.** $x \le 10$
answer: $x \le 5$
verify: {"kind":"inequality","inequality":"10 - 2x >= 0"}
The inside must be $\ge 0$: $10 - 2x \ge 0$. Subtract 10: $-2x \ge -10$. Divide by $-2$ and **flip** the sign: $x \le 5$ (**B**). Check: $f(5) = 0$ is fine; $f(6) = \sqrt{-2}$ is not.

If you chose A, you forgot to flip when dividing by a negative. If you chose C, you made a sign slip with the 10. If you chose D, you ignored the $2$.
:::

:::try Let $g(x) = \begin{cases} 2x - 1 & \text{if } x \le 1 \\ x^2 + 3 & \text{if } x > 1 \end{cases}$. What is $g(-3) + g(3)$?
- **A.** $-2$
- **B.** $5$
- **C.** $12$
- **D.** $24$
answer: $5$
verify: {"kind":"evaluate","expr":"(2*(-3) - 1) + (3^2 + 3)"}
$-3 \le 1$, so $g(-3) = 2(-3) - 1 = -7$. $3 > 1$, so $g(3) = 9 + 3 = 12$. Sum: $-7 + 12 = 5$ (**B**).

If you chose A, you used $2x - 1$ for both: $-7 + 5$. If you chose D, you used $x^2 + 3$ for both: $12 + 12$. If you chose C, you found only $g(3)$.
:::

:::try What is the larger $x$-intercept of $f(x) = 2\lvert x - 3 \rvert - 8$?
- **A.** $1$
- **B.** $3$
- **C.** $7$
- **D.** $11$
answer: $7$
verify: {"kind":"evaluate","expr":"3 + 8/2"}
Set $f(x) = 0$: $2\lvert x - 3 \rvert = 8$, so $\lvert x - 3 \rvert = 4$. Then $x - 3 = 4$ or $x - 3 = -4$, so $x = 7$ or $x = -1$. The larger is $7$ (**C**).

If you chose D, you didn't divide by 2 before splitting ($\lvert x - 3 \rvert = 8$). If you chose B, you gave the vertex's $x$. If you chose A, you dropped the sign on $-1$.
:::

## Mixed practice set 2
:::try What is the average rate of change of $f(x) = x^2 + 3x$ from $x = -1$ to $x = 2$?
- **A.** $4$
- **B.** $\frac{8}{3}$
- **C.** $12$
- **D.** $\frac{10}{3}$
answer: $4$
verify: {"kind":"evaluate","expr":"((2^2 + 3*2) - ((-1)^2 + 3*(-1)))/(2 - (-1))"}
$f(2) = 4 + 6 = 10$ and $f(-1) = 1 - 3 = -2$. Rate: $\frac{10 - (-2)}{2 - (-1)} = \frac{12}{3} = 4$ (**A**).

If you chose B, you computed $10 - 2$ on top. If you chose C, you forgot to divide by the change in $x$. If you chose D, you divided $f(2)$ alone by 3, as if $f(-1)$ were 0.
:::

:::try For $f(x) = ax^2 - 5$, $f(2) = 7$. What is $f(-3)$?
- **A.** $22$
- **B.** $-32$
- **C.** $-14$
- **D.** $3$
answer: $22$
verify: {"kind":"evaluate","expr":"((7 + 5)/2^2)*(-3)^2 - 5"}
Find $a$: $a(4) - 5 = 7$, so $4a = 12$ and $a = 3$. Then $f(-3) = 3(-3)^2 - 5 = 27 - 5 = 22$ (**A**).

If you chose B, you computed $(-3)^2$ as $-9$. If you chose C, you multiplied $3 \cdot (-3)$ without squaring. If you chose D, you stopped at $a$.
:::

:::try What is the range of $h(x) = 5 - (x + 2)^2$?
- **A.** all $y \ge 5$
- **B.** all $y \le 5$
- **C.** all $y \le -2$
- **D.** all real numbers
answer: B — the squared part is subtracted, so 5 is the largest output
$(x + 2)^2 \ge 0$, and it is **subtracted** from 5. So the output is never more than 5, and it equals 5 at $x = -2$. Every number below 5 is reached too. Range: all $y \le 5$ (**B**).

If you chose A, you missed that the square is subtracted, which makes 5 a maximum, not a minimum. If you chose C, you used the $x$-value of the vertex. If you chose D, you treated it like a line.
:::

:::try A gym charges \$25 a month for up to 8 visits and \$4 for each visit after the 8th. Dana's bill one month was \$53. How many times did Dana visit?
- **A.** $7$
- **B.** $13$
- **C.** $15$
- **D.** $28$
answer: $15$
verify: {"kind":"solveLinear","equation":"25 + 4(v - 8) = 53","variable":"v"}
The overage is $53 - 25 = 28$ dollars, which is $28 \div 4 = 7$ extra visits. Total: $8 + 7 = 15$ visits (**C**). Check: $25 + 4(15 - 8) = 25 + 28 = 53$. ✓

If you chose A, you gave only the extra visits. If you chose B, you divided the whole bill by 4 ($53 \div 4 \approx 13$) and ignored the \$25 that covers the first 8 visits. If you chose D, you gave the overage in dollars.
:::

:::try A linear function is decreasing, crosses the $y$-axis at $9$, and passes through $(2, 5)$. Where does its graph cross the $x$-axis?
- **A.** $x = 4.5$
- **B.** $x = -4.5$
- **C.** $x = 9$
- **D.** $x = 18$
answer: $x = 4.5$
verify: {"kind":"solveLinear","equation":"9 + (5 - 9)/(2 - 0)*x = 0"}
The $y$-intercept is $(0, 9)$. Slope: $\frac{5 - 9}{2 - 0} = -2$ (negative, as "decreasing" says). Rule: $f(x) = -2x + 9$. Set it to 0: $2x = 9$, so $x = 4.5$ (**A**).

If you chose B, you lost the sign when solving. If you chose C, you gave the $y$-intercept. If you chose D, you flipped the slope fraction (change in $x$ over change in $y$ gives $-\frac{1}{2}$).
:::

:::try The function $f(x) = a \cdot b^x$, with $b > 0$, has $f(1) = 6$ and $f(3) = 24$. What is $f(0)$?
- **A.** $3$
- **B.** $6$
- **C.** $2$
- **D.** $0$
answer: $3$
verify: {"kind":"evaluate","expr":"6/sqrt(24/6)"}
From $x = 1$ to $x = 3$ the output is multiplied by $b$ twice: $b^2 = \frac{24}{6} = 4$, so $b = 2$. Going back one step from $x = 1$ divides by $b$: $f(0) = \frac{6}{2} = 3$ (**A**). Check: $3 \cdot 2^3 = 24$. ✓

If you chose B, you gave $f(1)$. If you chose C, you gave $b$. If you chose D, you thought $b^0 = 0$; any nonzero number to the power $0$ is $1$, so $f(0) = a$.
:::

## Key takeaways
- Evaluate with parentheses around the input; "$f(x) = k$" means solve; a point $(a, b)$ means $f(a) = b$.
- Slope and average rate: $\frac{\Delta y}{\Delta x}$ in the same order. $f(0)$ is the starting value $b$.
- Domain: no zero denominators (solving $x^2 = k$ for them gives two, $\pm$), nothing negative under a root. Range: a square is never negative.
- Absolute value: isolate, then split into two cases. Piecewise: pick one piece by its condition.
- Described graphs: sketch the points; max/min **values** are heights. Exponentials: $a$ is the $y$-intercept, $b$ is the multiplier per step.
