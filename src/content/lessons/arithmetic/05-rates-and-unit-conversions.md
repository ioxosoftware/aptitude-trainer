---
id: arithmetic-5
title: Rates and unit conversions
unit: arithmetic
order: 5
minutes: 18
practice: arithmetic
---
Word problems on the test love "per": dollars per hour, feet per minute, cost per foot. This lesson shows how to find a rate, use it, and change between units like inches, feet, minutes, and hours without a calculator.

## Unit rates
A **rate** compares two different kinds of amounts, like 156 dollars for 6 hours. A **unit rate** is the amount for **one** of the second thing: dollars for **one** hour. To find it, divide the first amount by the second.

:::example A worker earns \$156 for 6 hours. What is the hourly pay?
Divide dollars by hours: $156 \div 6 = 26$.

The unit rate is \$26 per hour.
:::

Once you have a unit rate, you can answer "how much for any amount" by multiplying, and "how many for this much" by dividing:

$$\text{amount} = \text{rate} \times \text{time} \qquad \text{time} = \frac{\text{amount}}{\text{rate}}$$

:::example A crew pulls 150 feet of wire in 40 minutes. At that rate, how long does 375 feet take?
Rate: $150 \div 40 = 3.75$ feet per minute.

Time: $375 \div 3.75 = 37500 \div 375 = 100$ minutes.

Faster without a rate: $375$ is $2.5$ times $150$ (because $150 \times 2 = 300$ and half of 150 is 75). So the time is $2.5 \times 40 = 100$ minutes.
:::

Unit rates also tell you which deal is better. A pack of 3 boxes for \$8.40 costs $8.40 \div 3 = 2.80$, so \$2.80 a box. A pack of 5 for \$13.50 costs $13.50 \div 5 = 2.70$, so \$2.70 a box. The 5-pack is cheaper per box.

:::try 15 feet of cable cost \$12. At the same price per foot, what do 25 feet cost?
answer: \$20
verify: {"kind":"evaluate","expr":"12/15*25"}
Unit price: $12 \div 15 = \frac{12}{15} = \frac{4}{5} = \$0.80$ per foot. Then $25 \times 0.80 = 20$.
:::

:::try A pump moves 18 gallons in 4 minutes. How many minutes does it take to move 63 gallons?
answer: $14$
verify: {"kind":"solveLinear","equation":"18/4*t = 63","variable":"t"}
Rate: $18 \div 4 = 4.5$ gallons per minute. Time: $63 \div 4.5 = 630 \div 45 = 14$ minutes.
:::

> **Tip:** Say the units out loud. "Dollars per foot" means dollars on top, feet on the bottom: divide dollars by feet.

## Converting units
To change units, multiply by a **conversion factor**: a fraction whose top and bottom are equal amounts, like $\frac{1 \text{ ft}}{12 \text{ in}}$. Since the top equals the bottom, the fraction equals 1, so the size of the amount doesn't change, only its units. Choose the fraction so the unit you are getting rid of is on the **bottom**, where it cancels.

| Length | Time | Other |
| --- | --- | --- |
| 12 inches = 1 foot | 60 seconds = 1 minute | 16 ounces = 1 pound |
| 3 feet = 1 yard | 60 minutes = 1 hour | 100 centimeters = 1 meter |
| 5,280 feet = 1 mile | 24 hours = 1 day | 1,000 meters = 1 kilometer |

:::example Change 90 inches to feet.
Inches must cancel, so put inches on the bottom:

$$90 \text{ in} \times \frac{1 \text{ ft}}{12 \text{ in}} = \frac{90}{12} \text{ ft} = 7.5 \text{ ft}$$

Sense check: feet are bigger than inches, so there should be **fewer** of them. $7.5 < 90$.
:::

For a rate, convert the top and the bottom one at a time.

:::example A truck travels 30 miles per hour. How many feet per minute is that?
Miles to feet (multiply by 5,280), and hours to minutes (an hour is 60 minutes, so divide by 60):

$$\frac{30 \text{ mi}}{1 \text{ hr}} \times \frac{5280 \text{ ft}}{1 \text{ mi}} \times \frac{1 \text{ hr}}{60 \text{ min}} = \frac{30 \times 5280}{60} \text{ ft per min}$$

Simplify before multiplying: $\frac{30}{60} = \frac{1}{2}$, and half of 5,280 is 2,640 feet per minute.
:::

:::try How many inches are in 4 yards?
answer: $144$
verify: {"kind":"evaluate","expr":"4*3*12"}
Yards to feet: $4 \times 3 = 12$ feet. Feet to inches: $12 \times 12 = 144$ inches.
:::

:::try A machine makes 3 parts per minute. How many parts does it make in an 8-hour shift?
answer: $1440$
verify: {"kind":"evaluate","expr":"3*60*8"}
Per hour: $3 \times 60 = 180$ parts. Per shift: $180 \times 8 = 1{,}440$ parts.
:::

> **Trap:** Time is not decimal. 1.5 hours is 90 minutes, not 150, and 2 hours 30 minutes is 2.5 hours, not 2.3.

## Feet and inches
Measurements like "7 ft 9 in" mix two units. You can add and subtract the parts separately, but every 12 inches makes a foot, so carry or borrow 12, not 10.

:::example $7 \text{ ft } 9 \text{ in} + 3 \text{ ft } 8 \text{ in}$
Add the parts: $10$ ft and $17$ in.

$17$ inches is $1$ foot $5$ inches, so carry the foot.

Answer: $11$ ft $5$ in.
:::

:::example $10 \text{ ft } 2 \text{ in} - 4 \text{ ft } 7 \text{ in}$
You can't take 7 inches from 2 inches, so borrow 1 foot as 12 inches: $10$ ft $2$ in $= 9$ ft $14$ in.

Subtract: $9 - 4 = 5$ ft and $14 - 7 = 7$ in.

Answer: $5$ ft $7$ in.

Another way: change everything to inches. $10 \times 12 + 2 = 122$ and $4 \times 12 + 7 = 55$. $122 - 55 = 67$ inches, which is $5$ ft $7$ in.
:::

:::try A 12-foot length of conduit has 4 pieces cut from it, each 2 ft 9 in long. How many inches are left? (Ignore the width of the saw cuts.)
answer: $12$
verify: {"kind":"evaluate","expr":"12*12 - 4*(2*12 + 9)"}
In inches: the conduit is $12 \times 12 = 144$ inches. Each piece is $24 + 9 = 33$ inches, so 4 pieces use $132$ inches. Left: $144 - 132 = 12$ inches (exactly 1 foot).
:::

> **Tip:** When the numbers get messy, convert everything to the smaller unit (inches, minutes), do the arithmetic, then convert back.

## Common mistakes
| Mistake | Wrong | Right |
| --- | --- | --- |
| Converting the wrong way | $90$ in $= 90 \times 12 = 1{,}080$ ft | $90 \div 12 = 7.5$ ft |
| Reading feet-inches as a decimal | $5$ ft $6$ in $= 5.6$ ft | $6$ in is half a foot: $5.5$ ft |
| Treating an hour as 100 minutes | $1.5$ hr $= 150$ min | $1.5 \times 60 = 90$ min |
| Flipping the rate | \$12 for 15 ft is $15 \div 12 = 1.25$ dollars per foot | $12 \div 15 = 0.80$ dollars per foot |
| Square units with a length factor | 1 square yard $= 3$ square feet | $3 \times 3 = 9$ square feet |

## Test-level practice
:::try A cable puller moves cable at 2.5 feet per second. How many minutes does it take to pull 450 feet?
- **A.** 3
- **B.** 18
- **C.** 180
- **D.** 18.75
answer: $3$
verify: {"kind":"evaluate","expr":"450/2.5/60"}
Time in seconds: $450 \div 2.5 = 4500 \div 25 = 180$ seconds.

In minutes: $180 \div 60 = 3$. **(A)**

(C) stops at seconds, but the question asks for minutes. (D) multiplies $450 \times 2.5$ and then divides by 60; dividing amount by rate gives time.
:::

:::try An electrician earns \$34 per hour and works 7 hours 45 minutes. How much does the electrician earn?
- **A.** \$238.00
- **B.** \$253.30
- **C.** \$263.50
- **D.** \$272.00
answer: \$263.50
verify: {"kind":"evaluate","expr":"34*7.75"}
45 minutes is $\frac{45}{60} = \frac{3}{4}$ of an hour, so the time is $7.75$ hours.

$34 \times 7 = 238$ and $34 \times \frac{3}{4} = 25.50$. Total: $238 + 25.50 = 263.50$. **(C)**

(B) treats 7 h 45 min as $7.45$ hours. (A) ignores the 45 minutes. (D) rounds up to 8 hours.
:::

:::try Six pieces, each 7 ft 8 in long, are cut from a 50-foot coil. How many inches of wire are left?
- **A.** 4
- **B.** 38.4
- **C.** 48
- **D.** 92
answer: $48$
verify: {"kind":"evaluate","expr":"50*12 - 6*(7*12 + 8)"}
Work in inches. Coil: $50 \times 12 = 600$ inches. One piece: $7 \times 12 + 8 = 92$ inches. Six pieces: $6 \times 92 = 552$ inches.

Left: $600 - 552 = 48$ inches. **(C)**

(A) is the right length in **feet** ($48 \div 12 = 4$), but the question asks for inches. (B) reads 7 ft 8 in as $7.8$ feet: $50 - 46.8 = 3.2$ ft, which is $38.4$ in. (D) is the length of one piece.
:::

:::try A room's floor is 12 feet by 15 feet. Flooring is sold by the square yard. How many square yards cover the floor exactly?
- **A.** 20
- **B.** 60
- **C.** 180
- **D.** 540
answer: $20$
verify: {"kind":"evaluate","expr":"12*15/9"}
Area: $12 \times 15 = 180$ square feet.

A square yard is 3 feet by 3 feet, which is $9$ square feet. So $180 \div 9 = 20$ square yards. **(A)**

Or convert the sides first: $12$ ft $= 4$ yd and $15$ ft $= 5$ yd, and $4 \times 5 = 20$.

(B) divides by 3 instead of 9. (C) stops at square feet. (D) multiplies by 3.
:::

## Key takeaways
- A unit rate is the amount for one: divide the first quantity by the second.
- Amount $=$ rate $\times$ time, and time $=$ amount $\div$ rate.
- Convert by multiplying by a fraction equal to 1, with the old unit on the bottom so it cancels.
- Bigger unit means a smaller number. Use that to check the direction.
- Feet-inches and hours-minutes are not decimals: carry and borrow 12 or 60, or convert to the small unit first.
- Square units use the factor twice: 1 square yard is 9 square feet.
