---
id: arithmetic-6
title: Factors, multiples, and primes
unit: arithmetic
order: 6
minutes: 24
practice: arithmetic
---
Factors and multiples are the hidden tools behind simplifying fractions, finding common denominators, factoring polynomials, and a whole family of "when do they line up again?" word problems. This lesson builds them from scratch.

## Factors and multiples
A **factor** of a number divides it with nothing left over. 6 is a factor of 18 because $18 \div 6 = 3$ exactly. A **multiple** of a number is what you get when you multiply it by a whole number: the multiples of 6 are 6, 12, 18, 24, 30, and so on.

The two words describe the same relationship from opposite sides. "6 is a factor of 18" and "18 is a multiple of 6" say the same thing. A number has only a few factors (they are all no bigger than the number), but it has endlessly many multiples.

To list **all** the factors of a number without missing any, find them in **factor pairs**: two numbers that multiply to give it. Start at 1 and count up. You can stop as soon as the pairs start to repeat, which happens once you pass the square root.

:::example List all the factors of 36.
Try each whole number from 1 upward and write its partner:

$1 \times 36$, $\;2 \times 18$, $\;3 \times 12$, $\;4 \times 9$, $\;6 \times 6$.

5 does not divide 36 evenly, so it is skipped. The next number to try, 7, is already bigger than 6, which is where the pairs meet ($6 \times 6 = 36$), so every pair has been found.

Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36. That is 9 factors.
:::

> **Tip:** A number has an odd number of factors only when it is a perfect square, because one pair (like $6 \times 6$) is a single factor counted once.

:::example How many factors does 60 have?
Factor pairs: $1 \times 60$, $2 \times 30$, $3 \times 20$, $4 \times 15$, $5 \times 12$, $6 \times 10$.

7 doesn't divide 60, and the next number, 8, is past the meeting point ($8 \times 8 = 64$ is more than 60), so you can stop: every pair is found.

That is 6 pairs, so $12$ factors: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60.
:::

:::try How many factors does 48 have?
answer: $10$
verify: {"kind":"evaluate","expr":"(4 + 1) * (1 + 1)"}
Pairs: $1 \times 48$, $2 \times 24$, $3 \times 16$, $4 \times 12$, $6 \times 8$. (5 doesn't divide 48, and $7 \times 7 = 49$ is past 48, so stop.) Five pairs make 10 factors.
:::

## Divisibility rules
Divisibility rules let you test whether a number divides evenly without doing the division. They are the fastest way to start simplifying a fraction or factoring a number.

| Divisible by | Test | Example |
| --- | --- | --- |
| 2 | last digit is even (0, 2, 4, 6, 8) | 538 |
| 3 | digit sum divisible by 3 | 471: $4 + 7 + 1 = 12$ |
| 4 | last two digits divisible by 4 | 1,316: 16 |
| 5 | last digit 0 or 5 | 2,045 |
| 6 | passes the tests for 2 **and** 3 | 474 |
| 8 | last three digits divisible by 8 | 7,120: 120 |
| 9 | digit sum divisible by 9 | 7,281: $7 + 2 + 8 + 1 = 18$ |
| 10 | last digit 0 | 390 |

Why the digit-sum trick works for 3 and 9: $10 = 9 + 1$, $100 = 99 + 1$, and so on. Each place value is a multiple of 9 plus 1, so a number leaves the same remainder as its digit sum when divided by 3 or by 9.

:::example Which of 2, 3, 4, 6, 8, 9 divide 7,236?
**2:** last digit 6 is even. Yes.

**3 and 9:** digit sum $7 + 2 + 3 + 6 = 18$. 18 is divisible by 3 and by 9. Yes to both.

**4:** last two digits 36, and $36 \div 4 = 9$. Yes.

**6:** it passed 2 and 3. Yes.

**8:** last three digits 236, and $236 \div 8 = 29.5$. No.

Check one: $7{,}236 \div 9 = 804$. Correct.
:::

> **Trap:** "Divisible by 4" is not "the last digit is divisible by 4". 34 ends in 4, but $34 \div 4 = 8.5$. Use the last **two** digits.

:::try The four-digit number $5{,}2d4$ has a missing digit $d$. What is the smallest digit $d$ that makes the number divisible by 9?
answer: $7$
verify: {"kind":"evaluate","expr":"18 - (5 + 2 + 4)"}
The digit sum is $5 + 2 + d + 4 = 11 + d$. The smallest multiple of 9 that $11 + d$ can reach is 18, so $d = 7$. Check: $5{,}274 \div 9 = 586$.
:::

## Prime numbers and prime factorization
A **prime number** has exactly two factors: 1 and itself. 2, 3, 5, 7, 11 and 13 are prime. A whole number greater than 1 that is not prime is **composite**: it has extra factors, like $15 = 3 \times 5$.

- **1 is not prime.** It has only one factor.
- **2 is the only even prime.** Every other even number has 2 as a factor.
- The primes under 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.

**Is it prime?** Test division by the primes up to its square root only. If $n$ had a factor bigger than $\sqrt{n}$, its partner in the pair would be smaller than $\sqrt{n}$, and you would already have found it.

:::example Is 91 prime? Is 97 prime?
$\sqrt{91}$ is a little under 10 (since $10^2 = 100$), so test 2, 3, 5, 7. 91 is odd, its digit sum is 10 (not a multiple of 3), and it doesn't end in 0 or 5. But $91 \div 7 = 13$. So $91 = 7 \times 13$ is **not** prime.

$\sqrt{97}$ is also under 10. 97 is odd, digit sum 16, doesn't end in 0 or 5, and $97 \div 7 = 13.857\ldots$ is not whole. No prime up to its root divides it, so 97 **is** prime.
:::

> **Trap:** 51 ($3 \times 17$), 57 ($3 \times 19$), 87 ($3 \times 29$) and 91 ($7 \times 13$) look prime but are not. Test choices like these with the digit-sum rule for 3 and with 7.

Every composite number can be written as a product of primes in exactly one way (apart from order). This is its **prime factorization**. Build it with a **factor tree**: split the number into any two factors, then keep splitting each branch until every end is prime.

:::example Find the prime factorization of 360.
Split: $360 = 36 \times 10$.

Split each: $36 = 6 \times 6 = 2 \times 3 \times 2 \times 3$, and $10 = 2 \times 5$.

Collect the primes: $2, 2, 2, 3, 3, 5$.

$$360 = 2^3 \times 3^2 \times 5$$

Check: $8 \times 9 \times 5 = 72 \times 5 = 360$. A different first split, such as $360 = 4 \times 90$, ends at the same primes.
:::

:::try Write the prime factorization of 252.
answer: $2^2 \cdot 3^2 \cdot 7$
verify: {"kind":"evaluate","expr":"252"}
$252 = 4 \times 63 = (2 \times 2) \times (9 \times 7) = 2^2 \cdot 3^2 \cdot 7$. Check: $4 \times 9 \times 7 = 252$.
:::

## Greatest common factor (GCF)
The **greatest common factor** (GCF) of two numbers is the largest number that divides both. You used it to simplify fractions: dividing top and bottom by the GCF reaches lowest terms in one step.

**Method 1, listing (small numbers):** list the factors of each and pick the largest one they share. Factors of 18: 1, 2, 3, 6, 9, 18. Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. The GCF is 6.

**Method 2, primes (bigger numbers):** factor both into primes. The GCF uses only the primes they **share**, each to the **smaller** power that appears.

:::example Find the GCF of 84 and 126.
Prime factorizations:

$84 = 2^2 \times 3 \times 7$ and $126 = 2 \times 3^2 \times 7$.

Shared primes: 2, 3 and 7. Take the smaller power of each: $2^1$, $3^1$, $7^1$.

$$\text{GCF} = 2 \times 3 \times 7 = 42$$

Check: $84 \div 42 = 2$ and $126 \div 42 = 3$, and 2 and 3 share no factor, so nothing bigger works.
:::

**Where GCF shows up in word problems:** cutting things into the **largest equal pieces** with nothing wasted, or making the **greatest number of identical groups** with nothing left over.

:::example Two boards are 84 inches and 126 inches long. They are cut into pieces that are all the same length, as long as possible, with no waste. How long is each piece, and how many pieces are there?
The piece length must divide both 84 and 126 evenly, and be as large as possible: that is the GCF, 42 inches.

Number of pieces: $84 \div 42 = 2$ and $126 \div 42 = 3$, so $2 + 3 = 5$ pieces.
:::

:::try A supply room has 36 wire nuts and 60 cable ties. They are packed into identical kits with nothing left over. What is the greatest number of kits that can be made?
answer: $12$
verify: {"kind":"evaluate","expr":"12"}
The number of kits must divide 36 and 60. Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36. The largest that also divides 60 is 12. Each kit gets $36 \div 12 = 3$ wire nuts and $60 \div 12 = 5$ cable ties.
:::

## Least common multiple (LCM)
The **least common multiple** (LCM) of two numbers is the smallest number that both divide into: the first multiple they have in common.

**Method 1, listing:** write multiples of the **larger** number until one is a multiple of the smaller. For 12 and 18: multiples of 18 are 18, 36, ... and 36 is divisible by 12. LCM $= 36$.

**Method 2, primes:** the LCM uses **every** prime that appears in either number, each to the **larger** power.

:::example Find the LCM of 12 and 18.
$12 = 2^2 \times 3$ and $18 = 2 \times 3^2$.

Every prime that appears: 2 and 3. Larger powers: $2^2$ and $3^2$.

$$\text{LCM} = 2^2 \times 3^2 = 4 \times 9 = 36$$
:::

| | GCF | LCM |
| --- | --- | --- |
| Which primes | only the shared ones | every one that appears |
| Which power | the smaller | the larger |
| Size | no bigger than the smaller number | no smaller than the larger number |

For two numbers there is a handy check: $\text{GCF} \times \text{LCM} = $ the product of the two numbers. For 12 and 18: $6 \times 36 = 216 = 12 \times 18$.

**Why the LCM is the least common denominator.** To add fractions you need a denominator that both denominators divide into: a common **multiple**. The smallest one, the LCM, keeps the numbers smallest. Multiplying the denominators always works too, but it can give a bigger number and more simplifying at the end.

:::example $\frac{5}{12} + \frac{7}{18}$
The LCD is the LCM of 12 and 18, which is 36. ($12 \times 18 = 216$ would also work, but it's six times bigger than needed.)

$\frac{5}{12} = \frac{15}{36}$ (times 3) and $\frac{7}{18} = \frac{14}{36}$ (times 2).

$$\frac{15}{36} + \frac{14}{36} = \frac{29}{36}$$
:::

:::try $\frac{3}{8} + \frac{5}{12}$
answer: $\frac{19}{24}$
verify: {"kind":"evaluate","expr":"3/8 + 5/12"}
LCM of 8 and 12: multiples of 12 are 12, 24, and 24 is divisible by 8. So $\frac{3}{8} = \frac{9}{24}$ and $\frac{5}{12} = \frac{10}{24}$. Sum: $\frac{19}{24}$.
:::

:::try Find the LCM of 10, 15, and 4.
answer: $60$
verify: {"kind":"evaluate","expr":"60"}
$10 = 2 \times 5$, $15 = 3 \times 5$, $4 = 2^2$. Every prime, larger power: $2^2 \times 3 \times 5 = 60$.
:::

## GCF or LCM? Word problems
The hardest part of these word problems is deciding which one to use. Ask: is the answer **smaller** than the given numbers (splitting them up) or **bigger** (waiting for them to line up)?

| The question says... | Use | Answer is... |
| --- | --- | --- |
| largest equal pieces, most identical groups, no leftovers | GCF | smaller than the numbers |
| next time together, lines up again, smallest amount both fit into | LCM | bigger than the numbers |

:::example Two warning lights start flashing together. One flashes every 12 seconds and the other every 20 seconds. After how many seconds do they next flash together?
They flash together at a time that is a multiple of 12 **and** of 20. The first such time is the LCM.

Multiples of 20: 20, 40, 60. Is 60 a multiple of 12? Yes, $12 \times 5 = 60$.

They flash together again after **60 seconds**.
:::

:::example Bus A leaves a depot every 15 minutes and Bus B every 25 minutes. Both leave at 8:00 a.m. When do they next leave together?
$15 = 3 \times 5$ and $25 = 5^2$. LCM $= 3 \times 5^2 = 75$ minutes.

75 minutes is 1 hour 15 minutes, so they next leave together at **9:15 a.m.**
:::

> **Trap:** In the bus example, $15 \times 25 = 375$ minutes is a time they leave together, but not the **next** one. Multiplying gives a common multiple, not always the least.

Some problems add a **remainder**. If a number leaves the same remainder when divided by several numbers, subtract the remainder first: what's left is a common multiple.

:::example What is the smallest number greater than 1 that leaves a remainder of 1 when divided by 4, by 5, and by 6?
Take away the remainder, and the number becomes divisible by 4, 5, and 6. So the number is (a common multiple) $+ 1$.

LCM of 4, 5, 6: $4 = 2^2$, $5 = 5$, $6 = 2 \times 3$, so the LCM is $2^2 \times 3 \times 5 = 60$.

The number is $60 + 1 = 61$. Check: $61 = 4 \times 15 + 1 = 5 \times 12 + 1 = 6 \times 10 + 1$.
:::

:::try An inspection crew visits Site A every 6 days and Site B every 9 days. They visit both sites today. In how many days will they next visit both on the same day?
answer: $18$
verify: {"kind":"evaluate","expr":"18"}
"Next time together" means LCM. Multiples of 9: 9, 18. 18 is divisible by 6, so the answer is **18 days**. (Not $6 \times 9 = 54$, and not the GCF, 3.)
:::

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Calling 1 a prime | "1, 2, 3, 5 are the first primes" | 1 has one factor; primes start at 2 |
| Trusting that odd means prime | 91 is prime | $91 = 7 \times 13$ |
| Using the last digit to test for 4 | 34 ends in 4, so 4 divides it | last two digits: $34 \div 4 = 8.5$, no |
| Mixing up GCF and LCM | next flash together for 12 s and 20 s: GCF $= 4$ s | they line up later, not sooner: LCM $= 60$ s |
| Multiplying instead of finding the LCM | LCM of 6 and 9 is 54 | 54 is common, but 18 is the least |
| Giving the piece length when asked for the count | 84 and 126 in boards: "42 pieces" | 42 is the length; $2 + 3 = 5$ pieces |

## Test-level practice
:::try Which of the following numbers is prime?
- **A.** $51$
- **B.** $87$
- **C.** $91$
- **D.** $89$
answer: $89$
verify: {"kind":"evaluate","expr":"89"}
Test each by the primes up to its square root (all are under 100, so test 2, 3, 5, 7).

$51$: digit sum 6, so divisible by 3 ($51 = 3 \times 17$). $87$: digit sum 15, divisible by 3 ($87 = 3 \times 29$). $91 = 7 \times 13$.

$89$: odd, digit sum 17, doesn't end in 0 or 5, and $89 \div 7 = 12.71\ldots$. Prime. **(D)**

If you chose A, B or C, you judged by "it's odd and doesn't look divisible". Always run the digit-sum test for 3 and try 7.
:::

:::try A generator is serviced every 45 days and a pump every 60 days. Both were serviced today. In how many days will both next be serviced on the same day?
- **A.** $15$
- **B.** $105$
- **C.** $180$
- **D.** $2{,}700$
answer: $180$
verify: {"kind":"evaluate","expr":"180"}
"Next on the same day" means LCM. $45 = 3^2 \times 5$ and $60 = 2^2 \times 3 \times 5$. Every prime, larger power: $2^2 \times 3^2 \times 5 = 4 \times 9 \times 5 = 180$. **(C)**

Check by listing: multiples of 60 are 60, 120, 180, and only 180 is divisible by 45.

If you chose A, you found the GCF, but the answer must be bigger than both numbers. If you chose B, you added the numbers. If you chose D, you multiplied them: $2{,}700$ is a common multiple, but not the first.
:::

:::try Three lengths of conduit, 48 feet, 72 feet, and 120 feet, are cut into pieces of equal length, as long as possible, with no waste. How many pieces are there in all?
- **A.** $10$
- **B.** $20$
- **C.** $24$
- **D.** $3$
answer: $10$
verify: {"kind":"evaluate","expr":"48/24 + 72/24 + 120/24"}
Largest equal pieces with no waste means GCF. $48 = 2^4 \times 3$, $72 = 2^3 \times 3^2$, $120 = 2^3 \times 3 \times 5$. Shared primes, smaller powers: $2^3 \times 3 = 24$ feet per piece.

Pieces: $48 \div 24 = 2$, $72 \div 24 = 3$, $120 \div 24 = 5$. Total: $2 + 3 + 5 = 10$. **(A)**

If you chose C, you gave the piece length, not the number of pieces. If you chose B, you used a common factor that isn't the greatest (12 feet gives $4 + 6 + 10 = 20$ shorter pieces). If you chose D, you counted the original lengths.
:::

:::try A box of bolts can be split evenly into bags of 6, of 8, or of 10, with exactly 3 bolts left over each time. What is the smallest number of bolts the box can hold, if it holds more than 3?
- **A.** $120$
- **B.** $123$
- **C.** $483$
- **D.** $27$
answer: $123$
verify: {"kind":"evaluate","expr":"120 + 3"}
Remove the 3 leftover bolts and the rest divides evenly by 6, 8 and 10, so it is a common multiple.

$6 = 2 \times 3$, $8 = 2^3$, $10 = 2 \times 5$. LCM $= 2^3 \times 3 \times 5 = 120$.

Add the leftovers back: $120 + 3 = 123$. Check: $123 = 6 \times 20 + 3 = 8 \times 15 + 3 = 10 \times 12 + 3$. **(B)**

If you chose A, you forgot to add the 3 leftover bolts back. If you chose C, you used $6 \times 8 \times 10 = 480$, a common multiple but not the least. If you chose D, you added $6 + 8 + 10 + 3$.
:::

## Key takeaways
- Find all factors in pairs, stopping when the pairs meet at the square root.
- Divisibility: 3 and 9 use the digit sum; 4 uses the last two digits; 6 needs both 2 and 3.
- A prime has exactly two factors. 1 is not prime; 2 is the only even prime. Test primes up to the square root.
- GCF: shared primes, smaller powers. LCM: all primes, larger powers.
- The least common denominator is the LCM of the denominators.
- Splitting into the largest equal parts means GCF; waiting until things line up again means LCM.
