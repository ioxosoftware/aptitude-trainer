---
id: series-3
title: Sequence formulas: the nth term
unit: series
order: 3
minutes: 24
practice: series
---
Some questions don't ask for the next number. They ask for the 40th, or which term equals 181, or for the sum of a list. Writing out 40 terms is slow and error-prone; two short formulas do it in one line.

## Arithmetic sequences: the nth-term formula
An **arithmetic sequence** adds the same number, the **common difference** $d$, at every step (the "same difference" check from the toolkit). Some notation:

- $a_1$ is the first term, $a_2$ the second, and $a_n$ the $n$th term (the term in position $n$).
- $d$ is the common difference: any term minus the one before it.

To get from the 1st term to the $n$th term, you take $n - 1$ steps, not $n$. Think of fence posts: 5 posts have only 4 gaps between them. Each step adds $d$, so

$$a_n = a_1 + (n - 1)d$$

:::example Find the 20th term of $7, 11, 15, 19, \ldots$
First term $a_1 = 7$. Difference $d = 11 - 7 = 4$.

From term 1 to term 20 is $20 - 1 = 19$ steps:

$$a_{20} = 7 + 19 \times 4 = 7 + 76 = 83$$

Test the formula on a term you can see: $a_4 = 7 + 3 \times 4 = 19$. ✓
:::

A sequence that goes **down** has a negative $d$.

:::example Find the 15th term of $90, 83, 76, 69, \ldots$
$a_1 = 90$ and $d = 83 - 90 = -7$.

$$a_{15} = 90 + 14 \times (-7) = 90 - 98 = -8$$
:::

You can also simplify the formula once. For $7, 11, 15, \ldots$: $a_n = 7 + (n - 1)4 = 7 + 4n - 4 = 4n + 3$. Check: $n = 1$ gives 7. ✓ Then $a_{20} = 80 + 3 = 83$, as before.

:::try What is the 50th term of $3, 10, 17, 24, \ldots$?
answer: $346$
verify: {"kind":"evaluate","expr":"3 + (50 - 1)*(10 - 3)"}
$d = 7$, and there are 49 steps from term 1 to term 50: $3 + 49 \times 7 = 3 + 343 = 346$.
:::

## Geometric sequences: the nth-term formula
A **geometric sequence** multiplies by the same number, the **common ratio** $r$, at every step. Find $r$ by dividing any term by the one before it.

Again it takes $n - 1$ steps to reach term $n$, and each step multiplies by $r$:

$$a_n = a_1 \cdot r^{n-1}$$

:::example Find the 8th term of $3, 6, 12, 24, \ldots$
$a_1 = 3$ and $r = 6 \div 3 = 2$. Seven steps from term 1 to term 8:

$$a_8 = 3 \cdot 2^7 = 3 \times 128 = 384$$

Do the power first, then multiply by $a_1$.
:::

:::example Find the 7th term of $729, 243, 81, \ldots$
$r = 243 \div 729 = \frac{1}{3}$. Six steps:

$$a_7 = 729 \cdot \left(\frac{1}{3}\right)^6 = \frac{729}{3^6} = \frac{729}{729} = 1$$

(Dividing by 3 six times: $729, 243, 81, 27, 9, 3, 1$. ✓)
:::

A **negative ratio** makes the signs alternate. An odd power of a negative number is negative; an even power is positive.

:::example Find the 6th term of $2, -6, 18, -54, \ldots$
$r = -6 \div 2 = -3$. Five steps:

$$a_6 = 2 \cdot (-3)^5 = 2 \times (-243) = -486$$

Check the sign pattern: terms 1, 3, 5 are positive and terms 2, 4, 6 are negative, so the 6th is negative. ✓
:::

> **Trap:** $3 \cdot 2^7$ is not $6^7$. The exponent belongs to $r$ only; multiply by $a_1$ after.

:::try What is the 7th term of $5, 10, 20, 40, \ldots$?
answer: $320$
verify: {"kind":"evaluate","expr":"5*(10/5)^(7 - 1)"}
$r = 2$, six steps: $5 \cdot 2^6 = 5 \times 64 = 320$. (Doubling on: 80, 160, 320. ✓)
:::

## Which term is it?
To find **which position** holds a given value, set the formula equal to that value and solve for $n$. The answer must be a positive whole number. If it isn't, the value is **not** in the sequence.

:::example In $5, 9, 13, 17, \ldots$, which term is 101?
$a_1 = 5$, $d = 4$.

$$5 + (n - 1) \cdot 4 = 101$$

Subtract 5:

$$(n - 1) \cdot 4 = 96$$

Divide by 4:

$$n - 1 = 24, \quad n = 25$$

101 is the 25th term. Check: $5 + 24 \times 4 = 101$. ✓
:::

:::example Is 150 a term of $5, 9, 13, 17, \ldots$?
$5 + (n - 1) \cdot 4 = 150$ gives $(n - 1) \cdot 4 = 145$, so $n - 1 = 36.25$. Not a whole number, so 150 is not in the sequence.

A faster view: every term is 1 more than a multiple of 4 (4 + 1, 8 + 1, 12 + 1, …). $150 = 148 + 2$, which is 2 more than a multiple of 4. Not in the list.
:::

For a geometric sequence, divide by $a_1$ and find which power of $r$ you get.

:::example In $3, 6, 12, 24, \ldots$, which term is 768?
$a_1 \cdot 2^{n-1} = 768$, so $2^{n-1} = 768 \div 3 = 256 = 2^8$.

$$n - 1 = 8, \quad n = 9$$

768 is the 9th term.
:::

> **Trap:** Stopping at $n - 1$. In the first example, 24 is the number of **steps**; the position is 25.

:::try In $-4, 2, 8, 14, \ldots$, which term is 110?
answer: $n = 20$
verify: {"kind":"solveLinear","equation":"-4 + 6(n - 1) = 110","variable":"n"}
$d = 6$. $-4 + 6(n - 1) = 110$, so $6(n - 1) = 114$, $n - 1 = 19$, and $n = 20$.
:::

## Finding the formula from two terms
Sometimes you get two terms but not the start, like "the 4th term is 17 and the 10th term is 41." Between them are $10 - 4 = 6$ steps, and each step adds $d$.

:::example An arithmetic sequence has $a_4 = 17$ and $a_{10} = 41$. Find $a_1$, $d$ and $a_{30}$.
Six steps cover the change from 17 to 41:

$$6d = 41 - 17 = 24, \quad d = 4$$

Walk back 3 steps from $a_4$ to $a_1$:

$$a_1 = 17 - 3 \times 4 = 5$$

Formula: $a_n = 5 + (n - 1) \cdot 4 = 4n + 1$. Then $a_{30} = 120 + 1 = 121$.

Check: $a_{10} = 40 + 1 = 41$. ✓
:::

The graph plots the sequence with the position $n$ across and the term up (different scales). The dots are $(1, 5), (2, 9), (3, 13), \ldots$, and the line $y = dx + c$ passes through all of them. Drag $d$ and $c$ away from 4 and 1 and the line misses the dots. Notice: the slope of the line is the common difference, and the line crosses the $y$-axis at $c = 1$, which is $a_1 - d$ (the term "before" the first).

:::graph An arithmetic sequence lies on a line
y = dx + c
d = 4; range=-2..8; step=1
c = 1; range=-5..10; step=1
(1, 5)
(2, 9)
(3, 13)
(4, 17); label=4th term
(10, 41); label=10th term
window: -1..12, -5..50
:::

The same idea works for a geometric sequence, with "multiply" in place of "add": between $a_2 = 6$ and $a_5 = 162$ there are 3 steps, so $r^3 = 162 \div 6 = 27$, giving $r = 3$ and $a_1 = 6 \div 3 = 2$.

:::try An arithmetic sequence has $a_3 = 20$ and $a_8 = 45$. What is $a_{20}$?
answer: $105$
verify: {"kind":"evaluate","expr":"20 + (20 - 3)*(45 - 20)/(8 - 3)"}
Five steps from $a_3$ to $a_8$: $5d = 25$, so $d = 5$. Then $a_1 = 20 - 2 \times 5 = 10$, and $a_{20} = 10 + 19 \times 5 = 105$.
:::

## Adding up an arithmetic series: the pairing trick
To add $1 + 2 + 3 + \cdots + 100$, pair the first and last terms, then the second and second-to-last:

$$1 + 100 = 101, \quad 2 + 99 = 101, \quad 3 + 98 = 101, \ \ldots$$

Every pair adds to 101, and the 100 numbers make 50 pairs: $50 \times 101 = 5050$.

The pairing works for any arithmetic list, because going in from both ends, one side goes up by $d$ while the other goes down by $d$. In general:

$$\text{sum} = \frac{n(\text{first} + \text{last})}{2} = \text{number of terms} \times \text{average of first and last}$$

Usually you have to **count the terms** first:

$$n = \frac{\text{last} - \text{first}}{d} + 1$$

The "+ 1" is the fence-post fix: $\frac{\text{last} - \text{first}}{d}$ counts the steps, and there is one more term than steps.

:::example Find $4 + 7 + 10 + \cdots + 31$.
$d = 3$. Count the terms:

$$n = \frac{31 - 4}{3} + 1 = 9 + 1 = 10$$

Sum:

$$\frac{10 \times (4 + 31)}{2} = 5 \times 35 = 175$$
:::

With an odd number of terms, the average of first and last is the middle term. $2 + 5 + 8 + 11 + 14$ has 5 terms and middle term 8, so the sum is $5 \times 8 = 40$. (Formula: $\frac{5 \times 16}{2} = 40$. ✓)

> **Tip:** The sum of the first $n$ odd numbers is $n^2$: $1 + 3 + 5 + 7 + 9 = 25 = 5^2$. The pairing trick confirms it: $\frac{5 \times (1 + 9)}{2} = 25$.

The pairing trick only works for **arithmetic** lists. For a short geometric list, just add: $3 + 6 + 12 + 24 = 45$.

:::try Find $5 + 10 + 15 + \cdots + 60$.
answer: $390$
verify: {"kind":"evaluate","expr":"((60 - 5)/5 + 1)*(5 + 60)/2"}
$n = \frac{60 - 5}{5} + 1 = 11 + 1 = 12$ terms. Sum: $\frac{12 \times 65}{2} = 6 \times 65 = 390$.
:::

## Common mistakes
- **Using $n$ steps instead of $n - 1$.** 20th term of $7, 11, 15, \ldots$: wrong: $7 + 20 \times 4 = 87$. Right: $7 + 19 \times 4 = 83$.
- **Counting steps as terms.** $4, 7, \ldots, 31$: wrong: $\frac{31 - 4}{3} = 9$ terms. Right: $9 + 1 = 10$ terms.
- **Raising $a_1$ to the power too.** 8th term of $3, 6, 12, \ldots$: wrong: $6^7$. Right: $3 \cdot 2^7 = 384$.
- **Accepting a fractional position.** Solving gives $n = 37.25$: wrong: "about the 37th term." Right: the value is not in the sequence.
- **Pairing a geometric list.** $2 + 4 + 8 + 16$: wrong: $\frac{4 \times (2 + 16)}{2} = 36$. Right: add them, 30.

## Test-level practice
:::try What is the 40th term of the sequence $12, 17, 22, 27, \ldots$?
- **A.** $207$
- **B.** $212$
- **C.** $200$
- **D.** $202$
answer: $207$
verify: {"kind":"evaluate","expr":"12 + (40 - 1)*(17 - 12)"}
$a_1 = 12$, $d = 5$, and 39 steps: $12 + 39 \times 5 = 12 + 195 = 207$.

If you chose B, you used 40 steps instead of 39. If you chose C, you multiplied $5 \times 40$ and forgot the first term. If you chose D, you used 38 steps.
:::

:::try In a geometric sequence the first term is 2 and the fourth term is 54. What is the sixth term?
- **A.** $162$
- **B.** $486$
- **C.** $1458$
- **D.** $4374$
answer: $486$
verify: {"kind":"evaluate","expr":"2*(54/2)^(5/3)"}
From term 1 to term 4 is 3 steps: $r^3 = 54 \div 2 = 27$, so $r = 3$. Then $a_6 = 2 \cdot 3^5 = 2 \times 243 = 486$. (Or continue: $54 \to 162 \to 486$.)

If you chose A, you stopped at the 5th term. If you chose C, you used $3^6$ (that is the 7th term). If you chose D, you took $r = 27 \div 3 = 9$ and went on from 54 ($54 \times 9 \times 9 = 4374$), but $r^3 = 27$ means $r$ is the number whose **cube** is 27.
:::

:::try In the sequence $7, 13, 19, 25, \ldots$, the number 181 is the $n$th term. What is $n$?
- **A.** $29$
- **B.** $30$
- **C.** $31$
- **D.** $26$
answer: $30$
verify: {"kind":"solveLinear","equation":"7 + 6(n - 1) = 181","variable":"n"}
$7 + 6(n - 1) = 181$. Subtract 7: $6(n - 1) = 174$. Divide by 6: $n - 1 = 29$, so $n = 30$.

Check: $7 + 29 \times 6 = 7 + 174 = 181$. ✓

If you chose A, you stopped at $n - 1 = 29$, the number of steps. If you chose C, you added 1 twice: 29 steps put 181 in position $29 + 1 = 30$, not 31. If you chose D, you divided 181 by the first term, 7.
:::

:::try What is the sum $3 + 7 + 11 + 15 + \cdots + 79$?
- **A.** $779$
- **B.** $820$
- **C.** $1640$
- **D.** $861$
answer: $820$
verify: {"kind":"evaluate","expr":"((79 - 3)/4 + 1)*(3 + 79)/2"}
Count: $n = \frac{79 - 3}{4} + 1 = 19 + 1 = 20$ terms. Sum: $\frac{20 \times (3 + 79)}{2} = 10 \times 82 = 820$.

If you chose A, you counted 19 terms (steps, not terms). If you chose C, you forgot to divide by 2: each pair adds to 82, but there are only 10 pairs. If you chose D, you counted 21 terms.
:::

## Key takeaways
- Arithmetic: $a_n = a_1 + (n - 1)d$. Geometric: $a_n = a_1 \cdot r^{n-1}$. Term $n$ is $n - 1$ steps after term 1.
- Which term is a value? Set the formula equal to it and solve for $n$. A non-whole $n$ means it isn't in the sequence.
- Two known terms: the change between them is (number of steps) $\times d$ (or $r$ to that power).
- Arithmetic terms lie on a line whose slope is $d$.
- Arithmetic sum $=$ number of terms $\times$ average of first and last. Count terms with $\frac{\text{last} - \text{first}}{d} + 1$.
