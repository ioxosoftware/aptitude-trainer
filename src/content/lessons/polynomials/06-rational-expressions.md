---
id: polynomials-6
title: Rational expressions
unit: polynomials
order: 6
minutes: 28
practice: polynomials
---
A rational expression is a fraction with polynomials on the top and bottom, like $\frac{x + 1}{x^2 - 4}$. You work with it exactly like a number fraction: factor, cancel common factors, flip to divide, and find a common denominator to add. Factoring does almost all of the work.

## What a rational expression is, and what x can't be
A **rational expression** is one polynomial divided by another. The top is the **numerator** and the bottom is the **denominator**.

Division by zero is undefined, so any value of $x$ that makes the denominator zero is **not allowed**. These are the **excluded values** (or **restrictions**). To find them, set the denominator equal to zero and solve. Factoring makes that quick: a product is zero exactly when one of its factors is zero.

:::example For which values of $x$ is $\dfrac{x + 1}{x^2 - 5x + 6}$ undefined?
Factor the denominator: two numbers with product $6$ and sum $-5$ are $-2$ and $-3$.

$$x^2 - 5x + 6 = (x - 2)(x - 3)$$

It is zero when $x - 2 = 0$ or $x - 3 = 0$.

The expression is undefined at $x = 2$ and $x = 3$. Notice that the numerator does not matter for this: only the bottom can cause division by zero.
:::

:::try For which values of $x$ is $\dfrac{x}{x^2 - 16}$ undefined?
answer: $x = 4$ and $x = -4$
verify: {"kind":"quadraticRoots","a":1,"b":0,"c":-16}
$x^2 - 16 = (x + 4)(x - 4)$, which is zero at $x = -4$ and at $x = 4$.
:::

> **Trap:** Setting the **numerator** equal to zero finds where the expression equals 0, not where it is undefined. $\frac{x - 5}{x + 2}$ is $0$ at $x = 5$ and undefined at $x = -2$.

## Simplifying: factor, then cancel factors
A fraction is unchanged when you divide its top and bottom by the same nonzero thing: $\frac{15}{20} = \frac{3 \cdot 5}{4 \cdot 5} = \frac{3}{4}$. Rational expressions work the same way, but you can only cancel **factors**, meaning pieces that multiply the **whole** top and the **whole** bottom.

Steps:
1. Factor the top and the bottom completely.
2. Note the excluded values from the **original** bottom.
3. Cancel each factor that appears on both top and bottom.

:::example Simplify $\dfrac{x^2 - 9}{x^2 + 5x + 6}$.
Factor the top (difference of squares): $(x + 3)(x - 3)$.

Factor the bottom: product $6$, sum $5$, so $(x + 2)(x + 3)$.

Excluded values from the original bottom: $x \neq -2$ and $x \neq -3$.

Cancel $(x + 3)$:

$$\frac{(x + 3)(x - 3)}{(x + 2)(x + 3)} = \frac{x - 3}{x + 2}$$
:::

Cancelling a factor removes it from the formula, but not its restriction. Below, the line $y = \frac{x^2 - 4}{x - 2}$ looks exactly like $y = x + 2$, because $\frac{(x + 2)(x - 2)}{x - 2} = x + 2$. The marked point at $x = 2$ is the one place the original fraction is $\frac{0}{0}$: undefined. Tap the line anywhere else and the values match $x + 2$. (On paper the "missing" point is drawn as an open circle.)

:::graph A cancelled factor leaves a hole
y = (x^2 - 4)/(x - 2)
(2, 4); label=hole: x = 2 not allowed
window: -6..6, -4..8
:::

**Opposite factors.** $(3 - x)$ and $(x - 3)$ are not the same, but they are opposites: $3 - x = -(x - 3)$. So they cancel to $-1$.

:::example Simplify $\dfrac{6 - 2x}{x^2 - 9}$.
Top: take out $-2$ so the factor matches the bottom: $6 - 2x = -2(x - 3)$.

Bottom: $(x + 3)(x - 3)$.

Cancel $(x - 3)$:

$$\frac{-2(x - 3)}{(x + 3)(x - 3)} = \frac{-2}{x + 3} = -\frac{2}{x + 3}$$

(Excluded values: $x \neq 3$ and $x \neq -3$.)
:::

:::try Simplify $\dfrac{2x^2 - 8x}{x^2 - 16}$.
answer: $\frac{2x}{x + 4}$
verify: {"kind":"equivalent","expr":"(2x^2 - 8x)/(x^2 - 16)"}
Top: $2x(x - 4)$. Bottom: $(x + 4)(x - 4)$. Cancel $(x - 4)$: $\frac{2x}{x + 4}$, for $x \neq \pm 4$.
:::

:::try Simplify $\dfrac{x^2 - 2x - 15}{10 - 2x}$.
answer: $-\frac{x + 3}{2}$
verify: {"kind":"equivalent","expr":"(x^2 - 2x - 15)/(10 - 2x)"}
Top: product $-15$, sum $-2$: $(x - 5)(x + 3)$. Bottom: $-2(x - 5)$. Cancel $(x - 5)$: $\frac{x + 3}{-2} = -\frac{x + 3}{2}$.
:::

> **Trap:** $\frac{x + 6}{x + 2}$ is **not** $3$, and not $\frac{6}{2}$. The $x$'s are terms of a sum, not factors. Only something that multiplies the whole top and the whole bottom can cancel.

## Multiplying and dividing
**Multiply:** factor everything, cancel any factor on any top against the same factor on any bottom, then multiply what is left (top times top, bottom times bottom).

**Divide:** dividing by a fraction is multiplying by its **reciprocal** (the fraction flipped). Flip the **second** fraction, change $\div$ to $\times$, then multiply.

$$\frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd} \qquad \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}$$

Cancelling **before** you multiply keeps the polynomials small.

:::example Simplify $\dfrac{x^2 - 4}{3x} \cdot \dfrac{6x^2}{x + 2}$.
Factor: $x^2 - 4 = (x + 2)(x - 2)$.

$$\frac{(x + 2)(x - 2)}{3x} \cdot \frac{6x^2}{x + 2}$$

Cancel $(x + 2)$ from the first top and the second bottom.

Cancel $3x$ from the first bottom against $6x^2$: $\frac{6x^2}{3x} = 2x$.

What is left: $(x - 2) \cdot 2x = 2x(x - 2)$, for $x \neq 0, -2$.
:::

:::example Simplify $\dfrac{x^2 + 3x}{x^2 - 1} \div \dfrac{x + 3}{x - 1}$.
Flip the second fraction and multiply:

$$\frac{x^2 + 3x}{x^2 - 1} \cdot \frac{x - 1}{x + 3}$$

Factor: $x^2 + 3x = x(x + 3)$ and $x^2 - 1 = (x + 1)(x - 1)$.

$$\frac{x(x + 3)}{(x + 1)(x - 1)} \cdot \frac{x - 1}{x + 3}$$

Cancel $(x + 3)$ and $(x - 1)$:

$$\frac{x}{x + 1}$$
:::

:::try Simplify $\dfrac{x^2 - 25}{4x} \div \dfrac{x + 5}{2x^2}$.
answer: $\frac{x(x - 5)}{2}$
verify: {"kind":"equivalent","expr":"((x^2 - 25)/(4x)) / ((x + 5)/(2x^2))"}
Flip and multiply: $\frac{(x + 5)(x - 5)}{4x} \cdot \frac{2x^2}{x + 5}$. Cancel $(x + 5)$. Then $\frac{2x^2}{4x} = \frac{x}{2}$. Result: $\frac{x(x - 5)}{2}$.
:::

:::try Simplify $\dfrac{x^2 - x - 6}{x^2 - 9} \cdot \dfrac{x + 3}{4x + 8}$.
answer: $\frac{1}{4}$
verify: {"kind":"equivalent","expr":"(x^2 - x - 6)/(x^2 - 9) * (x + 3)/(4x + 8)"}
Factor: $\frac{(x - 3)(x + 2)}{(x + 3)(x - 3)} \cdot \frac{x + 3}{4(x + 2)}$. Every variable factor cancels: $(x - 3)$, $(x + 3)$ and $(x + 2)$. Only $\frac{1}{4}$ is left (for the $x$ values where the original is defined).
:::

> **Trap:** Flip the **second** fraction only, and only when dividing. Flipping the first one gives the reciprocal of the right answer.

## Adding and subtracting with the same denominator
With the same bottom, add or subtract the tops and keep the bottom, just like $\frac{2}{7} + \frac{3}{7} = \frac{5}{7}$. Then factor and simplify if you can.

When subtracting, put the **whole** second numerator in parentheses. The minus sign applies to every term in it.

:::example Simplify $\dfrac{3x + 1}{x - 2} - \dfrac{x + 5}{x - 2}$.
One fraction, with the second top in parentheses:

$$\frac{(3x + 1) - (x + 5)}{x - 2} = \frac{3x + 1 - x - 5}{x - 2} = \frac{2x - 4}{x - 2}$$

Factor the top: $2x - 4 = 2(x - 2)$. Cancel:

$$2 \quad (x \neq 2)$$
:::

:::try Simplify $\dfrac{x^2}{x + 4} - \dfrac{16}{x + 4}$.
answer: $x - 4$
verify: {"kind":"equivalent","expr":"x^2/(x + 4) - 16/(x + 4)"}
Same bottom: $\frac{x^2 - 16}{x + 4} = \frac{(x + 4)(x - 4)}{x + 4} = x - 4$, for $x \neq -4$.
:::

> **Trap:** Never add the denominators. $\frac{1}{x} + \frac{1}{x} = \frac{2}{x}$, not $\frac{2}{2x}$.

## Unlike denominators: the LCD
With different bottoms, rewrite both fractions over a **least common denominator** (LCD) first. It works like $\frac{1}{6} + \frac{3}{4}$: the LCD is 12, so $\frac{2}{12} + \frac{9}{12} = \frac{11}{12}$.

Steps:
1. Factor every denominator.
2. The LCD is every different factor, each used the **most** times it appears in any one denominator.
3. Multiply the top and bottom of each fraction by whatever factors it is missing.
4. Add or subtract the tops. Keep the LCD on the bottom.
5. Simplify the top and cancel if you can.

:::example Simplify $\dfrac{3}{x} + \dfrac{2}{x + 1}$.
The denominators share nothing, so the LCD is $x(x + 1)$.

The first fraction is missing $(x + 1)$; the second is missing $x$:

$$\frac{3(x + 1)}{x(x + 1)} + \frac{2x}{x(x + 1)}$$

Add the tops: $3x + 3 + 2x = 5x + 3$.

$$\frac{5x + 3}{x(x + 1)}$$
:::

:::example Simplify $\dfrac{5}{x^2 - 4} - \dfrac{2}{x - 2}$.
Factor: $x^2 - 4 = (x - 2)(x + 2)$. The LCD is $(x - 2)(x + 2)$.

The second fraction is missing $(x + 2)$:

$$\frac{5}{(x - 2)(x + 2)} - \frac{2(x + 2)}{(x - 2)(x + 2)}$$

Subtract the tops, with parentheses: $5 - (2x + 4) = 5 - 2x - 4 = 1 - 2x$.

$$\frac{1 - 2x}{(x - 2)(x + 2)}$$

The top does not share a factor with the bottom, so this is fully simplified.
:::

:::try Simplify $\dfrac{2}{x + 3} + \dfrac{1}{x - 1}$.
answer: $\frac{3x + 1}{(x + 3)(x - 1)}$
verify: {"kind":"equivalent","expr":"2/(x + 3) + 1/(x - 1)"}
LCD $(x + 3)(x - 1)$. Tops: $2(x - 1) + 1(x + 3) = 2x - 2 + x + 3 = 3x + 1$.
:::

:::try Simplify $\dfrac{x}{x - 4} - \dfrac{16}{x^2 - 4x}$.
answer: $\frac{x + 4}{x}$
verify: {"kind":"equivalent","expr":"x/(x - 4) - 16/(x^2 - 4x)"}
$x^2 - 4x = x(x - 4)$, so the LCD is $x(x - 4)$. First fraction: $\frac{x \cdot x}{x(x - 4)}$. Subtract: $\frac{x^2 - 16}{x(x - 4)} = \frac{(x + 4)(x - 4)}{x(x - 4)} = \frac{x + 4}{x}$.
:::

> **Tip:** With answer choices, plug in an easy allowed number like $x = 1$ or $x = 2$ into the original and into each choice. The matching choice is the answer. Avoid any number that makes a denominator zero.

## Complex fractions
A **complex fraction** has fractions inside its top or bottom, like $\dfrac{1 + \frac{1}{x}}{1 - \frac{1}{x^2}}$. The fastest method: multiply the **whole** top and the **whole** bottom by the LCD of all the small fractions. Every small fraction clears at once.

:::example Simplify $\dfrac{1 + \frac{1}{x}}{1 - \frac{1}{x^2}}$.
The small denominators are $x$ and $x^2$, so the LCD is $x^2$.

Top times $x^2$: $x^2 + x$. Bottom times $x^2$: $x^2 - 1$.

$$\frac{x^2 + x}{x^2 - 1} = \frac{x(x + 1)}{(x + 1)(x - 1)} = \frac{x}{x - 1}$$
:::

:::example Simplify $\dfrac{\frac{1}{2} + \frac{1}{3}}{\frac{5}{12}}$ (numbers first, same method).
LCD of 2, 3 and 12 is 12. Multiply top and bottom by 12.

Top: $6 + 4 = 10$. Bottom: $5$.

$$\frac{10}{5} = 2$$
:::

:::try Simplify $\dfrac{\frac{1}{x} + \frac{1}{y}}{\frac{1}{xy}}$.
answer: $x + y$
verify: {"kind":"equivalent","expr":"(1/x + 1/y)/(1/(x*y))"}
Multiply top and bottom by $xy$. Top: $y + x$. Bottom: $1$. Result: $x + y$.
:::

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Cancelling terms, not factors | $\frac{x + 6}{x + 2} = 3$ | does not simplify |
| Missing an opposite factor | $\frac{x - 3}{3 - x} = 1$ | $-1$ |
| Adding the denominators | $\frac{1}{x} + \frac{1}{y} = \frac{2}{x + y}$ | $\frac{y + x}{xy}$ |
| Not distributing the minus in a subtraction | top $5 - (2x + 4) = 5 - 2x + 4 = 9 - 2x$ | $5 - 2x - 4 = 1 - 2x$ |
| Dividing without flipping | $\frac{a}{b} \div \frac{c}{d} = \frac{ac}{bd}$ | $\frac{a}{b} \cdot \frac{d}{c} = \frac{ad}{bc}$ |
| Taking restrictions from the simplified form | $\frac{x^2 - 9}{x - 3}$ is "defined everywhere" | $x \neq 3$ still applies |

## Test-level practice
:::try For $x \neq 3$ and $x \neq -3$, which expression is equivalent to $\dfrac{x^2 + 2x - 15}{x^2 - 9}$?
- **A.** $\frac{x + 5}{x + 3}$
- **B.** $\frac{x - 5}{x + 3}$
- **C.** $\frac{5}{3}$
- **D.** $\frac{15 - 2x}{9}$
answer: $\frac{x + 5}{x + 3}$
verify: {"kind":"equivalent","expr":"(x^2 + 2x - 15)/(x^2 - 9)"}
Top: product $-15$, sum $2$: $5$ and $-3$, so $(x + 5)(x - 3)$.

Bottom: $(x + 3)(x - 3)$.

Cancel $(x - 3)$: $\frac{x + 5}{x + 3}$. **(A)**

If you chose B, you factored the top as $(x - 5)(x + 3)$, whose middle term is $-2x$. If you chose C, you cancelled the $x$'s in $\frac{x + 5}{x + 3}$, but they are terms, not factors. If you chose D, you cancelled the $x^2$ terms.
:::

:::try Which expression is equivalent to $\dfrac{3}{x - 2} - \dfrac{x + 4}{x^2 - 4}$?
- **A.** $\frac{2x + 2}{x^2 - 4}$
- **B.** $\frac{2x + 10}{x^2 - 4}$
- **C.** $\frac{-x - 1}{x^2 - 4}$
- **D.** $\frac{2x + 2}{x - 2}$
answer: $\frac{2x + 2}{x^2 - 4}$
verify: {"kind":"equivalent","expr":"3/(x - 2) - (x + 4)/(x^2 - 4)"}
$x^2 - 4 = (x - 2)(x + 2)$ is the LCD. The first fraction is missing $(x + 2)$: $\frac{3(x + 2)}{x^2 - 4} = \frac{3x + 6}{x^2 - 4}$.

Subtract the tops with parentheses: $3x + 6 - (x + 4) = 3x + 6 - x - 4 = 2x + 2$.

$$\frac{2x + 2}{x^2 - 4}$$

**(A)**

If you chose B, you did not distribute the minus: $3x + 6 - x + 4$. If you chose C, you wrote the 3 over the LCD without multiplying it by $(x + 2)$: $3 - x - 4$. If you chose D, you dropped the $(x + 2)$ from the bottom.
:::

:::try Which expression is equivalent to $\dfrac{x^2 - 4x}{x^2 - 1} \div \dfrac{x^2 - 16}{x^2 + 5x + 4}$?
- **A.** $\frac{x}{x - 1}$
- **B.** $\frac{x - 1}{x}$
- **C.** $\frac{x}{x + 1}$
- **D.** $\frac{x(x - 4)^2}{(x - 1)(x + 1)^2}$
answer: $\frac{x}{x - 1}$
verify: {"kind":"equivalent","expr":"((x^2 - 4x)/(x^2 - 1)) / ((x^2 - 16)/(x^2 + 5x + 4))"}
Flip the second fraction and multiply:

$$\frac{x(x - 4)}{(x + 1)(x - 1)} \cdot \frac{(x + 4)(x + 1)}{(x + 4)(x - 4)}$$

Cancel $(x - 4)$, $(x + 1)$ and $(x + 4)$. Left: $\frac{x}{x - 1}$. **(A)**

If you chose B, you flipped the first fraction instead of the second. If you chose C, you factored $x^2 + 5x + 4$ as $(x + 4)(x - 1)$; its middle term would be $3x$. If you chose D, you multiplied without flipping.
:::

:::try Which expression is equivalent to $\dfrac{1 - \frac{4}{x^2}}{1 + \frac{2}{x}}$?
- **A.** $\frac{x - 2}{x}$
- **B.** $\frac{x + 2}{x}$
- **C.** $x - 2$
- **D.** $-\frac{2}{x}$
answer: $\frac{x - 2}{x}$
verify: {"kind":"equivalent","expr":"(1 - 4/x^2)/(1 + 2/x)"}
LCD of the small fractions: $x^2$. Multiply top and bottom by it.

Top: $x^2 - 4$. Bottom: $x^2 + 2x$.

Factor and cancel: $\frac{(x + 2)(x - 2)}{x(x + 2)} = \frac{x - 2}{x}$. **(A)**

If you chose B, you kept the wrong factor of $x^2 - 4$: it is $(x + 2)$ that cancels with the bottom, leaving $(x - 2)$ on top. If you chose C, you multiplied the top by $x^2$ but the bottom only by $x$. If you chose D, you dropped both 1's and divided $-\frac{4}{x^2}$ by $\frac{2}{x}$.
:::

## Key takeaways
- Excluded values make the **original** denominator zero. Find them by factoring the bottom.
- Simplify by factoring top and bottom, then cancelling common **factors**. $(a - b)$ and $(b - a)$ cancel to $-1$.
- Multiply: factor, cancel across, multiply. Divide: flip the second fraction, then multiply.
- Add or subtract: LCD first, then combine the tops (parentheses when subtracting), then simplify.
- Complex fraction: multiply the whole top and bottom by the LCD of the small fractions.
- With choices, plug in an allowed number to check.
