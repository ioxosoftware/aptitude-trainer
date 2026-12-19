---
id: functions-1
title: Function notation and evaluating
unit: functions
order: 1
minutes: 22
practice: functions
---
Many test questions start with "If $f(x) = \dots$". The notation looks fancy, but it is only a short way of saying "here is a rule, now use it."

## What a function is
A **function** is a rule that takes an **input**, does something to it, and gives back exactly **one output**.

Think of a machine. You drop a number in the top, the machine follows its rule, and one number comes out the bottom. The same input always gives the same output.

We name the machine with a letter, usually $f$, $g$ or $h$. The input is usually called $x$.

$$f(x) = 3x + 4$$

Read this as "$f$ of $x$ equals $3x + 4$." It says: whatever goes in, multiply it by 3, then add 4.

> **Trap:** $f(x)$ does **not** mean $f$ times $x$. The parentheses hold the input. $f(2)$ means "the output when the input is 2."

The input letter does not matter. $h(t) = 12 - 4t$ is a function whose input is called $t$. It works the same way.

Keep two words apart: $f$ is the **rule** (the machine), and $f(x)$ is the **output** (the number that comes out). So "$f(2) = 10$" is a sentence about numbers: "when 2 goes in, 10 comes out."

Here is what the machine $f(x) = 3x + 4$ does to a few inputs:

| Input $x$ | Rule: times 3, plus 4 | Output $f(x)$ |
| --- | --- | --- |
| $0$ | $3(0) + 4$ | $4$ |
| $1$ | $3(1) + 4$ | $7$ |
| $2$ | $3(2) + 4$ | $10$ |
| $-1$ | $3(-1) + 4$ | $1$ |

Each input gives one output, and putting in the same input again always gives the same output. That is what makes it a function.

Word problems often describe a function in a sentence. Turn the sentence into a rule: name the input, then write what happens to it.

:::example A repair service charges a \$30 trip fee plus \$45 per hour of work. Write the cost as a function of the hours worked, and find the cost of a 3-hour job.
The input is the number of hours. Call it $h$.

The output is the cost. Call the function $C$, so the cost is $C(h)$.

Each hour adds 45, so the hours part is $45h$. The trip fee is added once:

$$C(h) = 45h + 30$$

For a 3-hour job, the input is 3:

$$C(3) = 45(3) + 30 = 135 + 30 = 165$$

The job costs \$165. Notice $C(3)$ is a cost in dollars, not "C times 3."
:::

:::try A function takes its input, doubles it, then subtracts 7. What output does it give for an input of 5?
answer: $3$
verify: {"kind":"evaluate","expr":"2x-7","vars":{"x":5}}
The rule is $f(x) = 2x - 7$. Then $f(5) = 2(5) - 7 = 10 - 7 = 3$.
:::

## Evaluating: plug in
To **evaluate** a function means to find an output. Take the number inside the parentheses and put it in place of **every** $x$ in the rule. Then do the arithmetic.

:::example Find $f(2)$ when $f(x) = 3x + 4$
Replace $x$ with 2:

$$f(2) = 3(2) + 4$$

Multiply first:

$$f(2) = 6 + 4$$

Add:

$$f(2) = 10$$
:::

Always write the number inside parentheses when you plug it in. This matters most with negative numbers, because the parentheses keep the minus sign attached to the number.

:::example Find $g(-3)$ when $g(x) = x^2 - 5$
Replace $x$ with $(-3)$, in parentheses:

$$g(-3) = (-3)^2 - 5$$

Square first. A negative times a negative is positive:

$$(-3)^2 = (-3)(-3) = 9$$

Subtract:

$$g(-3) = 9 - 5 = 4$$
:::

> **Tip:** $(-3)^2 = 9$, but $-3^2 = -9$, because without parentheses only the 3 is squared. Putting the input in parentheses every time stops this mistake.

:::try If $h(t) = 12 - 4t$, what is $h(5)$?
answer: $-8$
verify: {"kind":"evaluate","expr":"12-4t","vars":{"t":5}}
$h(5) = 12 - 4(5) = 12 - 20 = -8$.
:::

:::try If $f(x) = x^2 - 3x + 2$, what is $f(-2)$?
answer: $12$
verify: {"kind":"evaluate","expr":"x^2-3x+2","vars":{"x":-2}}
$f(-2) = (-2)^2 - 3(-2) + 2 = 4 + 6 + 2 = 12$. Watch the middle term: $-3$ times $-2$ is $+6$.
:::

## Plugging in an expression
Sometimes the input is not a number but an expression, like $f(a + 2)$. The rule is the same: replace every $x$ with the whole input, wrapped in parentheses. Then simplify.

:::example If $f(x) = 4x - 1$, find $f(a + 2)$
Replace $x$ with $(a + 2)$:

$$f(a + 2) = 4(a + 2) - 1$$

Distribute the 4 to both terms inside:

$$= 4a + 8 - 1$$

Combine the numbers:

$$= 4a + 7$$
:::

> **Trap:** Writing $4a + 2 - 1 = 4a + 1$ forgets to multiply the 2 by 4. The parentheses mean the **whole** input gets multiplied.

When the rule has $x$ in more than one place, **every** $x$ gets the whole input. Squared inputs need the most care.

:::example If $f(x) = x^2 - 3x$, find $f(a - 1)$
Replace both $x$'s with $(a - 1)$:

$$f(a - 1) = (a - 1)^2 - 3(a - 1)$$

Square the first group. $(a - 1)^2$ means $(a - 1)(a - 1)$:

$$(a - 1)^2 = a^2 - a - a + 1 = a^2 - 2a + 1$$

Distribute the $-3$. Both signs inside change:

$$-3(a - 1) = -3a + 3$$

Put the pieces together and combine like terms:

$$f(a - 1) = a^2 - 2a + 1 - 3a + 3 = a^2 - 5a + 4$$

Check with a number. Let $a = 2$: then $a - 1 = 1$ and $f(1) = 1 - 3 = -2$. The answer gives $4 - 10 + 4 = -2$. They match.
:::

:::try If $f(x) = 2x + 5$, which expression equals $f(x - 3)$?
answer: $2x - 1$
verify: {"kind":"equivalent","expr":"2x-1"}
$f(x - 3) = 2(x - 3) + 5 = 2x - 6 + 5 = 2x - 1$.
:::

## Solving $f(x) = k$: working backward
Evaluating goes forward: you know the input and find the output. Some questions go backward: they give you the **output** and ask for the **input**.

"For what value of $x$ does $f(x) = 11$?" means: set the rule equal to 11 and solve the equation.

:::example If $f(x) = 2x - 5$, for what value of $x$ does $f(x) = 11$?
Set the rule equal to 11:

$$2x - 5 = 11$$

Add 5 to both sides:

$$2x = 16$$

Divide both sides by 2:

$$x = 8$$

Check: $f(8) = 2(8) - 5 = 16 - 5 = 11$. Correct.
:::

On a graph, solving $f(x) = 11$ means finding where the line $y = f(x)$ reaches height 11. Tap the grey dot where the two lines cross: it sits at $(8, 11)$. Then drag $k$ to ask a new question, like "for what $x$ is $f(x) = 3$?", and watch the crossing slide to the answer.

:::graph Solving f(x) = k
f(x) = 2x - 5
y = k; dashed
k = 11; range=-5..13; step=1
window: -8..20, -4..14
:::

The input that solves $f(x) = k$ is always the $x$ of that crossing. On the test you will solve it by hand, as in the example; the picture shows what the algebra is finding.

The same idea hides in other wordings:
- "The point $(k, 10)$ is on the graph of $f$" means $f(k) = 10$. The first number of a point is the input, the second is the output.
- "$f(2) = 11$" can be used to find a missing number in the rule.

:::example For $f(x) = 3x + b$, $f(2) = 11$. Find $f(5)$.
First find $b$. Plug in 2 and set the result equal to 11:

$$3(2) + b = 11$$

$$6 + b = 11, \text{ so } b = 5$$

Now the rule is $f(x) = 3x + 5$. Evaluate at 5:

$$f(5) = 3(5) + 5 = 20$$
:::

> **Tip:** Read carefully. "$f(4) = ?$" asks for an output (plug in). "$f(x) = 4$" gives an output and asks for the input (solve).

:::try The point $(k, 10)$ lies on the graph of $f(x) = 3x - 2$. What is $k$?
answer: $k = 4$
verify: {"kind":"solveLinear","equation":"3k-2=10","variable":"k"}
The point says $f(k) = 10$, so $3k - 2 = 10$. Add 2: $3k = 12$. Divide by 3: $k = 4$.
:::

## Common mistakes
- **Squaring a negative without parentheses.** For $f(x) = x^2$: wrong: $f(-3) = -3^2 = -9$. Right: $f(-3) = (-3)^2 = 9$.
- **Not distributing over an expression input.** For $f(x) = 5x - 2$: wrong: $f(x + 1) = 5x + 1 - 2 = 5x - 1$. Right: $f(x + 1) = 5(x + 1) - 2 = 5x + 3$.
- **Replacing only some of the $x$'s.** For $f(x) = x^2 + x$: wrong: $f(3) = 9 + x$. Right: $f(3) = 9 + 3 = 12$.
- **Mixing up "$f(4)$" and "$f(x) = 4$".** For $f(x) = 2x + 6$: $f(4) = 14$ (plug in), but $f(x) = 4$ means $2x + 6 = 4$, so $x = -1$ (solve).
- **Confusing $f(a) + 2$ with $f(a + 2)$.** For $f(x) = 3x$: $f(a) + 2 = 3a + 2$ (add after), but $f(a + 2) = 3a + 6$ (add before).

## Test-level practice
:::try If $f(x) = 2x^2 - 3x + 1$, what is $f(-2)$?
- **A.** $-1$
- **B.** $3$
- **C.** $15$
- **D.** $23$
answer: $15$
verify: {"kind":"evaluate","expr":"2x^2-3x+1","vars":{"x":-2}}
$f(-2) = 2(-2)^2 - 3(-2) + 1$. Square first: $(-2)^2 = 4$, so the first term is $2 \cdot 4 = 8$. The middle term is $-3 \cdot (-2) = +6$. Total: $8 + 6 + 1 = 15$.

If you chose A, you squared without parentheses ($-2^2 = -4$, giving $-8 + 6 + 1$). If you chose B, you treated $-3(-2)$ as $-6$. If you chose D, you squared the 2 as well: $(2x)^2$ is not $2x^2$.
:::

:::try For the function $f(x) = ax + 4$, $f(3) = 19$. What is $f(-2)$?
- **A.** $-6$
- **B.** $14$
- **C.** $-14$
- **D.** $6$
answer: $-6$
verify: {"kind":"evaluate","expr":"5*(-2)+4"}
First find $a$: $3a + 4 = 19$, so $3a = 15$ and $a = 5$. Now $f(x) = 5x + 4$, and $f(-2) = 5(-2) + 4 = -10 + 4 = -6$.

If you chose B, you lost the minus sign on the $-2$. If you chose C, you subtracted the 4 instead of adding it. If you chose D, you got $10 - 4$ by flipping both signs.
:::

:::try If $f(x) = 3x - 1$, for what value of $x$ is $f(x + 2) = 2f(x)$?
- **A.** $1$
- **B.** $2$
- **C.** $\frac{7}{3}$
- **D.** $3$
answer: $\frac{7}{3}$
verify: {"kind":"solveLinear","equation":"3(x+2)-1=2(3x-1)"}
Left side: $f(x + 2) = 3(x + 2) - 1 = 3x + 6 - 1 = 3x + 5$.

Right side: $2f(x)$ means 2 times the **whole** output: $2(3x - 1) = 6x - 2$.

Solve $3x + 5 = 6x - 2$. Subtract $3x$: $5 = 3x - 2$. Add 2: $7 = 3x$. So $x = \frac{7}{3}$.

If you chose A, you wrote $f(x + 2)$ as $3x + 2 - 1$ without distributing. If you chose B, you doubled only the $3x$ and wrote $2f(x) = 6x - 1$.
:::

:::try The graph of $f(x) = x^2 + bx$ passes through the point $(2, 10)$. What is $f(-1)$?
- **A.** $-4$
- **B.** $-2$
- **C.** $-3$
- **D.** $4$
answer: $-2$
verify: {"kind":"evaluate","expr":"(-1)^2+3*(-1)"}
The point means $f(2) = 10$: $2^2 + 2b = 10$, so $4 + 2b = 10$, $2b = 6$ and $b = 3$.

Now $f(x) = x^2 + 3x$, and $f(-1) = (-1)^2 + 3(-1) = 1 - 3 = -2$.

If you chose A, you wrote $(-1)^2$ as $-1$. If you chose C, you used $2$ instead of $2^2 = 4$ when finding $b$ (so $b = 4$). If you chose D, you dropped the minus sign on $3(-1)$.
:::

## Key takeaways
- A function gives exactly one output for each input. $f(x)$ is read "$f$ of $x$", not "$f$ times $x$".
- To evaluate, replace **every** $x$ with the input, in parentheses, then follow the order of operations.
- If the input is an expression, put the whole thing in parentheses and distribute.
- "$f(x) = k$" means solve for the input. A point $(a, b)$ on the graph means $f(a) = b$.
