---
id: functions-1
title: Function notation and evaluating
unit: functions
order: 1
minutes: 12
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

## Key takeaways
- A function gives exactly one output for each input. $f(x)$ is read "$f$ of $x$", not "$f$ times $x$".
- To evaluate, replace **every** $x$ with the input, in parentheses, then follow the order of operations.
- If the input is an expression, put the whole thing in parentheses and distribute.
- "$f(x) = k$" means solve for the input. A point $(a, b)$ on the graph means $f(a) = b$.
