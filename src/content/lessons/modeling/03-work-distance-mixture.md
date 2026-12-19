---
id: modeling-3
title: Work, distance, and mixture word problems
unit: modeling
order: 3
minutes: 30
practice: modeling
---
This lesson picks up where two earlier lessons stop. *Word problems and proportions* (linear unit) taught $d = rt$, meeting and catch-up problems, and worker-days for identical workers. *Two-unknown word problems* (systems unit) taught two-solution mixtures, adding water, and boats in a current. Here come the harder versions: workers at different speeds, staggered starts, round trips, strengthening a solution, and interest.

## Combined work: add the rates
In *Word problems and proportions* every worker was equally fast, so you could count worker-days. When people (or pumps, or machines) work at **different** speeds, think in **rates** instead.

A **work rate** is the fraction of the job done in one unit of time. If a job takes 5 hours alone, you finish $\frac{1}{5}$ of it each hour.

The key fact: when workers work together, their **rates add**. Their times do not.

$$\frac{1}{a} + \frac{1}{b} = \frac{1}{t}$$

Here $a$ and $b$ are the times each worker needs alone, and $t$ is the time together.

:::example Ana can wire a room in 3 hours. Ben takes 6 hours to wire the same room. How long do they take working together?
Ana's rate: $\frac{1}{3}$ of the room per hour. Ben's rate: $\frac{1}{6}$ per hour.

Add the rates, using the common denominator 6:

$$\frac{1}{3} + \frac{1}{6} = \frac{2}{6} + \frac{1}{6} = \frac{3}{6} = \frac{1}{2}$$

Together they wire half a room per hour, so the whole room takes 2 hours.

Check: in 2 hours Ana does $\frac{2}{3}$ of the room and Ben does $\frac{2}{6} = \frac{1}{3}$. Together that is $\frac{2}{3} + \frac{1}{3} = 1$ whole room. ✓
:::

For exactly two workers there is a shortcut: **product over sum**.

$$t = \frac{ab}{a + b} = \frac{3 \times 6}{3 + 6} = \frac{18}{9} = 2$$

> **Tip:** Sanity check: working together must be **faster than the faster worker alone**, but no faster than two copies of the faster worker. For Ana (3 h) and Ben (6 h), the answer must be between 1.5 and 3 hours. An answer of 4.5 (the average) or 9 (the sum) is impossible.

Three or more workers work the same way: add all the rates. Crews that take 2, 3 and 6 hours have rates $\frac{1}{2} + \frac{1}{3} + \frac{1}{6} = \frac{3}{6} + \frac{2}{6} + \frac{1}{6} = 1$ job per hour, so together they take 1 hour.

:::try One pump fills a tank in 4 hours. A second pump fills it in 12 hours. How many hours do both pumps take together?
answer: $3$
verify: {"kind":"evaluate","expr":"1/(1/4+1/12)"}
Rates: $\frac{1}{4} + \frac{1}{12} = \frac{3}{12} + \frac{1}{12} = \frac{4}{12} = \frac{1}{3}$ tank per hour. A third of a tank per hour means 3 hours for the whole tank. (Product over sum: $\frac{48}{16} = 3$.)
:::

## Harder work problems
Three twists show up on tests. All of them use the same two facts: rates add, and **work done = rate × time** (the same shape as $d = rt$).

**Twist 1: something works against you.** A drain empties while a faucet fills. Its rate is **subtracted**.

:::example A faucet fills a tub in 6 minutes. With the plug out, a full tub drains in 10 minutes. If the faucet is on and the plug is out, how long does an empty tub take to fill?
Faucet: $+\frac{1}{6}$ tub per minute. Drain: $-\frac{1}{10}$ tub per minute.

$$\frac{1}{6} - \frac{1}{10} = \frac{5}{30} - \frac{3}{30} = \frac{2}{30} = \frac{1}{15}$$

The tub gains $\frac{1}{15}$ of its volume each minute, so it fills in 15 minutes.
:::

**Twist 2: find the missing worker's time.** You know the time together and one worker's time alone. Subtract that worker's rate from the combined rate.

:::example Working together, Kim and Lee finish a job in 4 hours. Kim alone takes 6 hours. How long would Lee take alone?
Combined rate: $\frac{1}{4}$. Kim's rate: $\frac{1}{6}$. Lee's rate is what is left:

$$\frac{1}{4} - \frac{1}{6} = \frac{3}{12} - \frac{2}{12} = \frac{1}{12}$$

Lee does $\frac{1}{12}$ of the job per hour, so Lee alone takes 12 hours.

Check with product over sum: $\frac{6 \times 12}{6 + 12} = \frac{72}{18} = 4$. ✓
:::

**Twist 3: one worker starts alone.** Find how much of the job is done before the helper arrives, then divide the part that is **left** by the combined rate.

:::example Maria can finish a job alone in 12 hours; Dev can finish it alone in 6 hours. Maria works alone for 3 hours, then Dev joins her. How many more hours until the job is done?
Maria's 3 hours alone: $3 \times \frac{1}{12} = \frac{3}{12} = \frac{1}{4}$ of the job. Left: $1 - \frac{1}{4} = \frac{3}{4}$.

Together: $\frac{1}{12} + \frac{1}{6} = \frac{1}{12} + \frac{2}{12} = \frac{3}{12} = \frac{1}{4}$ of the job per hour.

Time for the rest: $\frac{3}{4} \div \frac{1}{4} = 3$ hours.

They work together 3 more hours (6 hours from the start). Check: Maria works 6 hours, $\frac{6}{12} = \frac{1}{2}$; Dev works 3 hours, $\frac{3}{6} = \frac{1}{2}$. Total 1. ✓
:::

:::try Working together, two electricians finish a job in 8 hours. One of them alone would take 12 hours. How many hours would the other one take alone?
answer: $24$
verify: {"kind":"evaluate","expr":"1/(1/8-1/12)"}
Missing rate: $\frac{1}{8} - \frac{1}{12} = \frac{3}{24} - \frac{2}{24} = \frac{1}{24}$. So the other electrician takes 24 hours. Check: $\frac{12 \times 24}{12 + 24} = \frac{288}{36} = 8$. ✓
:::

## Staggered starts and moving apart
*Word problems and proportions* showed that two vehicles moving **toward** each other close the gap at the **sum** of their speeds. Two more cases:

- **Opposite directions** (moving apart from the same place): the gap **grows** at the sum of the speeds. Trucks leaving the same yard at 45 mph and 55 mph in opposite directions are 100 miles farther apart each hour, so they are 350 miles apart after $350 \div 100 = 3.5$ hours.
- **Staggered starts**: one vehicle leaves first. Deal with the head start **before** using the combined speed.

:::example Towns A and B are 340 miles apart. A car leaves A at 8:00 a.m. driving toward B at 40 mph. A truck leaves B at 9:00 a.m. driving toward A at 60 mph. At what time do they meet, and how far from town A?
Step 1, the head start. From 8:00 to 9:00 only the car moves: 40 miles. The gap at 9:00 is $340 - 40 = 300$ miles.

Step 2, both moving. The gap closes at $40 + 60 = 100$ miles per hour:

$$300 \div 100 = 3 \text{ hours after 9:00}$$

They meet at 12:00 noon.

Step 3, the distance from A. The car has driven from 8:00 to noon, 4 hours: $40 \times 4 = 160$ miles from A.

Check: the truck drove 3 hours, $60 \times 3 = 180$ miles. $160 + 180 = 340$. ✓
:::

The graph shows the same trip: $x$ is hours after 8:00 and $y$ is miles from town A (the axes use different scales). The car's line starts at 0 and climbs; the truck's line starts at 340 when $x = 1$ and falls (ignore it left of $x = 1$, before the truck leaves). Tap the crossing: $(4, 160)$, which is noon, 160 miles from A. Then drag $s$, the truck's speed, and watch the meeting point slide toward B when the truck is slower.

:::graph Car and truck meeting
y = 40x; label=Car
y = 340 - s(x - 1); label=Truck
s = 60; range=30..90; step=10
window: 0..7, -20..360
:::

> **Tip:** If the question asks "what time", add your answer to the clock time when **both** were moving, not to the first start. If it asks "how far from A", use the vehicle that started at A and its **own** total driving time.

:::try A van leaves a depot at 7:00 a.m. heading east at 40 mph. A truck leaves the same depot at 8:00 a.m. heading west at 50 mph. How many hours after the truck leaves are they 310 miles apart?
answer: $3$
verify: {"kind":"solveLinear","equation":"40(t + 1) + 50t = 310","variable":"t"}
By 8:00 the van is 40 miles away. After that the gap grows at $40 + 50 = 90$ mph. The remaining $310 - 40 = 270$ miles take $270 \div 90 = 3$ hours (at 11:00 a.m.). Equation version: $40(t + 1) + 50t = 310$, so $90t + 40 = 310$ and $t = 3$.
:::

## Round trips and average speed
**Average speed** for a whole trip is

$$\text{average speed} = \frac{\text{total distance}}{\text{total time}}$$

It is usually **not** the average of the two speeds. You spend more time at the slower speed, so the slower speed counts more.

:::example A crew drives 60 miles to a site at 30 mph and comes back the same way at 60 mph. What is the average speed for the round trip?
Find each leg's time with $\text{time} = \frac{\text{distance}}{\text{rate}}$.

Going: $60 \div 30 = 2$ hours. Returning: $60 \div 60 = 1$ hour.

Total distance: $60 + 60 = 120$ miles. Total time: $2 + 1 = 3$ hours.

$$\text{average speed} = \frac{120}{3} = 40 \text{ mph}$$

Not 45. Two of the three hours were spent at 30 mph, so the average leans toward 30.
:::

> **Trap:** The plain average of the speeds is correct only when you drive **equal times** at each speed (1 hour at 30 and 1 hour at 60 does average 45). Equal **distances** at different speeds always average below the halfway speed.

A harder version gives the total time and asks for the distance. Write each leg's time as $\frac{d}{\text{rate}}$ and add.

:::example A technician drives to a job at 40 mph and back along the same road at 60 mph. The driving takes 5 hours in all. How far away is the job?
Let $d$ = the one-way distance. Time going: $\frac{d}{40}$. Time back: $\frac{d}{60}$.

$$\frac{d}{40} + \frac{d}{60} = 5$$

Multiply every term by 120, the smallest number both 40 and 60 divide into:

$$3d + 2d = 600$$

$$5d = 600, \quad d = 120$$

The job is 120 miles away. Check: $120 \div 40 = 3$ hours going, $120 \div 60 = 2$ hours back, total 5. ✓
:::

:::try A courier drives 90 miles at 45 mph and then another 90 miles at 30 mph. What is the courier's average speed for the 180 miles, in mph?
answer: $36$
verify: {"kind":"evaluate","expr":"180/(90/45+90/30)"}
Times: $90 \div 45 = 2$ hours and $90 \div 30 = 3$ hours, 5 hours in all. Average speed: $180 \div 5 = 36$ mph (not 37.5, the plain average).
:::

## Mixtures: strengthening, diluting, and blends
*Two-unknown word problems* mixed two solutions with a system of equations and added pure water. Many mixture questions are faster with **one** unknown and one bookkeeping rule:

$$\text{pure amount} = \text{strength} \times \text{total amount}$$

Track the **pure ingredient** before and after. Water is a 0% solution; pure acid (or pure anything) is 100%, written as 1.

:::example How many liters of pure acid must be added to 10 liters of a 20% acid solution to make a 50% solution?
Let $x$ = liters of pure acid added.

Acid before: $0.20 \times 10 = 2$ liters. Acid added: $1 \cdot x = x$. Acid after: 50% of the new total, $0.50(10 + x)$.

$$2 + x = 0.50(10 + x)$$

Distribute:

$$2 + x = 5 + 0.5x$$

Subtract $0.5x$ and 2 from both sides:

$$0.5x = 3, \quad x = 6$$

Check: 8 liters of acid in 16 liters is $\frac{8}{16} = 50\%$. ✓
:::

> **Trap:** Adding pure acid also adds **volume**. Using 50% of the old 10 liters ($5 - 2 = 3$ liters) forgets that the total grows.

**Evaporation** is the reverse of adding water: water leaves, but the dissolved ingredient stays.

:::example 40 liters of a 10% salt solution is heated until enough water evaporates to make a 25% solution. How much water evaporates?
The salt does not evaporate: $0.10 \times 40 = 4$ liters of salt before and after.

After, those 4 liters must be 25% of the total. If $0.25 \times \text{total} = 4$, the total is $4 \div 0.25 = 16$ liters.

The volume drops from 40 to 16, so $40 - 16 = 24$ liters of water evaporate. Check: $\frac{4}{16} = 25\%$. ✓
:::

**Blends by price** use the same idea with dollars in place of pure ingredient: (price × pounds) adds up.

:::example Coffee costing \$8 per pound is mixed with coffee costing \$12 per pound to make 20 pounds worth \$9 per pound. How many pounds of the \$8 coffee are used?
Let $x$ = pounds of \$8 coffee. Then $20 - x$ pounds are \$12 coffee.

Value: $8x + 12(20 - x) = 9 \times 20 = 180$.

$$8x + 240 - 12x = 180$$

$$-4x = -60, \quad x = 15$$

15 pounds of \$8 coffee and 5 pounds of \$12 coffee. Check: $120 + 60 = 180$. ✓ Sanity: \$9 is much closer to \$8 than to \$12, so most of the blend should be the \$8 coffee.
:::

:::try 30 liters of a 12% salt solution is boiled down until it is an 18% solution. How many liters of water boil away?
answer: $10$
verify: {"kind":"solveLinear","equation":"0.12*30 = 0.18(30 - w)","variable":"w"}
Salt stays: $0.12 \times 30 = 3.6$ liters. The new total must satisfy $0.18 \times \text{total} = 3.6$, so the total is $3.6 \div 0.18 = 20$ liters. Water lost: $30 - 20 = 10$ liters.
:::

## Simple interest
**Simple interest** is paid only on the original amount, the **principal**, so it grows by the same dollar amount every year. That makes it a linear model.

$$I = Prt$$

- $I$ = interest earned (or owed), in dollars.
- $P$ = principal, the starting amount.
- $r$ = yearly rate as a **decimal** (6% is 0.06).
- $t$ = time in **years** (8 months is $\frac{8}{12} = \frac{2}{3}$ of a year).

The total at the end is $P + I$. Compare compound interest (in *Quadratic and exponential models*), where each year's interest is figured on the new, larger balance.

:::example \$2,400 is invested at 5% simple interest for 3 years. How much interest does it earn, and what is the final balance?
One year: $2400 \times 0.05 = 120$ dollars. (5% is half of 10%: 10% of 2400 is 240, half is 120.)

Three years: $I = 120 \times 3 = 360$ dollars.

Final balance: $2400 + 360 = 2760$ dollars.
:::

:::example A \$1,500 loan charges \$180 of simple interest over 2 years. What is the yearly rate?
Put what you know into $I = Prt$:

$$180 = 1500 \cdot r \cdot 2 = 3000r$$

$$r = \frac{180}{3000} = 0.06 = 6\%$$
:::

**Split investments** use one unknown for one part and "total minus that" for the other, just like the coffee blend.

:::example \$5,000 is split between an account paying 3% and one paying 5% simple interest. After one year the total interest is \$210. How much is in the 3% account?
Let $x$ = dollars at 3%. Then $5000 - x$ dollars are at 5%.

$$0.03x + 0.05(5000 - x) = 210$$

Distribute:

$$0.03x + 250 - 0.05x = 210$$

$$-0.02x = -40, \quad x = 2000$$

\$2,000 at 3% and \$3,000 at 5%. Check: $60 + 150 = 210$. ✓
:::

:::try \$3,000 is borrowed at 4% simple annual interest for 9 months. How many dollars of interest are owed?
answer: $90$
verify: {"kind":"evaluate","expr":"3000*0.04*9/12"}
One year's interest: $3000 \times 0.04 = 120$. Nine months is $\frac{9}{12} = \frac{3}{4}$ of a year: $120 \times \frac{3}{4} = 90$ dollars.
:::

## Common mistakes
- **Adding or averaging the times.** Workers taking 3 and 6 hours: wrong: 9 hours, or 4.5 hours. Right: add the rates, $\frac{1}{3} + \frac{1}{6} = \frac{1}{2}$, so 2 hours.
- **Averaging the speeds.** 60 miles out at 30 mph and back at 60 mph: wrong: 45 mph. Right: $120 \div 3 = 40$ mph.
- **Ignoring a head start.** Car at 40 mph leaves an hour early on a 340-mile road; truck at 60 mph: wrong: $340 \div 100 = 3.4$ hours. Right: the gap is 300 miles when the truck starts, so 3 hours.
- **Forgetting the volume changes.** Adding pure acid or boiling off water changes the total. Wrong: $0.50 \times 10$ as the new acid amount. Right: $0.50(10 + x)$.
- **Using percents or months as-is in $I = Prt$.** \$1,800 at 6% for 8 months: wrong: $1800 \times 6 \times 8$ or $1800 \times 0.06 \times 8 = 864$. Right: $1800 \times 0.06 \times \frac{8}{12} = 72$.

## Test-level practice
Name the unknown, track rates (or the pure amount), and check the answer makes sense before you pick.

:::try Pipe A can fill a tank in 8 hours and pipe B can fill it in 12 hours. Pipe A runs alone for 2 hours, then pipe B is opened too. How many more hours does it take to fill the tank?
- **A.** $3.6$
- **B.** $4.8$
- **C.** $2.8$
- **D.** $6$
answer: $3.6$
verify: {"kind":"evaluate","expr":"(1-2/8)/(1/8+1/12)"}
Pipe A alone for 2 hours: $\frac{2}{8} = \frac{1}{4}$ of the tank. Left: $\frac{3}{4}$.

Together: $\frac{1}{8} + \frac{1}{12} = \frac{3}{24} + \frac{2}{24} = \frac{5}{24}$ of the tank per hour.

Time: $\frac{3}{4} \div \frac{5}{24} = \frac{3}{4} \times \frac{24}{5} = \frac{72}{20} = 3.6$ hours.

If you chose B, you found the time for both pipes to fill a whole empty tank ($\frac{24}{5}$). If you chose C, you subtracted 2 hours from that, but during those 2 hours only pipe A was running. If you chose D, you let pipe A finish alone ($\frac{3}{4} \times 8$).
:::

:::try A line crew drives 120 miles to a job at 60 mph and returns along the same road at 40 mph. What is the average speed for the round trip, in miles per hour?
- **A.** $50$
- **B.** $48$
- **C.** $24$
- **D.** $5$
answer: $48$
verify: {"kind":"evaluate","expr":"240/(120/60+120/40)"}
Times: $120 \div 60 = 2$ hours out and $120 \div 40 = 3$ hours back. Total: 240 miles in 5 hours, so $240 \div 5 = 48$ mph.

If you chose A, you averaged the two speeds, but more time was spent at 40 mph. If you chose C, you used the one-way distance over the total time. If you chose D, you gave the total time in hours.
:::

:::try How many liters of pure antifreeze must be added to 12 liters of a 25% antifreeze solution to make a 40% solution?
- **A.** $1.8$
- **B.** $3$
- **C.** $4.8$
- **D.** $15$
answer: $3$
verify: {"kind":"solveLinear","equation":"0.25*12 + x = 0.40(12 + x)","variable":"x"}
Antifreeze before: $0.25 \times 12 = 3$ liters. Add $x$ liters of pure antifreeze: $3 + x = 0.40(12 + x)$.

Distribute: $3 + x = 4.8 + 0.4x$. Subtract $0.4x$ and 3: $0.6x = 1.8$, so $x = 3$.

Check: 6 liters of antifreeze in 15 liters is $\frac{6}{15} = 40\%$. ✓

If you chose A, you kept the total at 12 liters ($4.8 - 3$), forgetting that added antifreeze adds volume. If you chose C, you gave the antifreeze in 12 liters of a 40% mix ($0.40 \times 12$). If you chose D, you gave the final volume.
:::

:::try Lena invested \$8,000, part at 4% and the rest at 6% simple annual interest. After one year she had earned \$390 in interest. How much did she invest at 6%?
- **A.** \$4,500
- **B.** \$3,500
- **C.** \$6,500
- **D.** \$4,000
answer: \$3,500
verify: {"kind":"solveLinear","equation":"0.04(8000 - y) + 0.06y = 390","variable":"y"}
Let $y$ = dollars at 6%, so $8000 - y$ is at 4%.

$0.04(8000 - y) + 0.06y = 390$. Distribute: $320 - 0.04y + 0.06y = 390$, so $0.02y = 70$ and $y = 3500$.

Check: 4% of 4,500 is 180 and 6% of 3,500 is 210; $180 + 210 = 390$. ✓

If you chose A, you gave the amount at 4%. If you chose C, you divided \$390 by 0.06 as if all the interest came from the 6% account. If you chose D, you assumed an even split, but that earns $160 + 240 = 400$ dollars, not \$390.
:::

## Key takeaways
- Work together: add the **rates** ($\frac{1}{a} + \frac{1}{b} = \frac{1}{t}$), never the times. For two workers, $t = \frac{ab}{a + b}$.
- A drain subtracts its rate. A missing worker's rate is the combined rate minus the known rate. With a solo start, divide the work **left** by the combined rate.
- Moving apart or toward each other: speeds add. With a staggered start, remove the head start first.
- Average speed $=$ total distance $\div$ total time. It equals the average of the speeds only for equal **times**.
- Mixtures: track the pure amount, strength $\times$ total. Pure is 100%, water is 0%; evaporation keeps the pure amount.
- Simple interest: $I = Prt$, with $r$ as a decimal and $t$ in years.
