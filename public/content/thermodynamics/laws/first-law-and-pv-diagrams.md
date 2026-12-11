# The First Law of Thermodynamics and PV Diagrams

This page explains the first law of thermodynamics (change in internal energy = heat added + work done on the gas), using the AP Physics sign convention in which work is counted as positive when it is done on the gas. It shows how to find work as the area under a pressure–volume (PV) graph, how to analyze isobaric, isochoric, isothermal, and adiabatic processes, and how to work out the energy flows in a complete thermodynamic cycle.

## Key ideas

- The first law is conservation of energy for a gas: $\Delta U = Q + W$.
- **AP sign convention:** $Q$ is heat added *to* the gas and $W$ is work done *on* the gas. For a gas at constant pressure, $W = -P\Delta V$.
- The internal energy of an ideal gas depends only on its temperature. If $T$ does not change, $\Delta U = 0$.
- On a PV diagram, the magnitude of the work equals the area under the curve. Expansion means $W < 0$; compression means $W > 0$.
- In a complete cycle, $\Delta U = 0$, and the net work equals the area enclosed by the loop.

## The first law and its sign convention

$$
\Delta U = Q + W
$$

- $\Delta U$ = change in internal energy of the gas (J)
- $Q$ = heat transferred **into** the gas (J). Positive if the gas absorbs heat, negative if it releases heat.
- $W$ = work done **on** the gas (J). Positive when the gas is compressed, negative when the gas expands.

**Watch out for textbooks that use a different convention.** Many college and engineering textbooks write $\Delta U = Q - W$, where $W$ means work done **by** the gas. The physics is identical; only the sign of $W$ flips. On the AP Physics 2 exam, use $\Delta U = Q + W$ with $W$ done on the gas, and always say which convention you are using in a written answer.

## Internal energy of an ideal gas

For an ideal gas, the internal energy is the total kinetic energy of the molecules, and from kinetic theory this depends only on temperature. For a monatomic ideal gas (such as helium or argon),

$$
U = \frac{3}{2}nRT
$$

The key consequence for every gas type: **if the temperature goes up, $\Delta U > 0$; if it goes down, $\Delta U < 0$; if it stays the same, $\Delta U = 0$.** On a PV diagram you can compare temperatures using $PV = nRT$: the point with the larger product $PV$ is at the higher temperature.

## Work and the PV diagram

When a gas pushes a piston outward at constant pressure, the gas does work $P\Delta V$ on the piston, so the work done *on* the gas is

$$
W = -P\Delta V
$$

- $P$ = pressure (Pa), $\Delta V = V_f - V_i$ = change in volume (m³), $W$ in J ($1 \text{ Pa} \cdot \text{m}^3 = 1 \text{ J}$).

More generally, when pressure changes during the process, the size of the work is the **area under the curve** on a PV diagram (pressure on the vertical axis, volume on the horizontal axis):

- Moving **right** (expanding): the gas does work on the surroundings, so $W$ on the gas is **negative**.
- Moving **left** (compressing): the surroundings do work on the gas, so $W$ is **positive**.
- Moving **straight up or down** (constant volume): no area, so $W = 0$.

**Misconception:** "Work depends only on the starting and ending points." Two different paths between the same two states can enclose different areas, so they involve different amounts of work and heat. Only $\Delta U$ depends just on the endpoints (because it depends only on temperature).

## The four special processes

| Process | What is constant | Shape on PV diagram | Key fact |
|---|---|---|---|
| Isobaric | Pressure | Horizontal line | $W = -P\Delta V$ |
| Isochoric (isovolumetric) | Volume | Vertical line | $W = 0$, so $\Delta U = Q$ |
| Isothermal | Temperature | Curve with $PV$ = constant (a hyperbola) | $\Delta U = 0$, so $Q = -W$ |
| Adiabatic | No heat flow ($Q = 0$) | Curve steeper than an isotherm | $\Delta U = W$ |

Signs of $Q$, $W$, and $\Delta U$ for common cases:

| Process | $Q$ | $W$ (on gas) | $\Delta U$ | Temperature |
|---|---|---|---|---|
| Isobaric expansion | + | − | + | rises |
| Isobaric compression | − | + | − | falls |
| Isochoric heating (P increases) | + | 0 | + | rises |
| Isochoric cooling (P decreases) | − | 0 | − | falls |
| Isothermal expansion | + | − | 0 | constant |
| Isothermal compression | − | + | 0 | constant |
| Adiabatic expansion | 0 | − | − | falls |
| Adiabatic compression | 0 | + | + | rises |

Adiabatic processes happen when a change is too fast for heat to flow, or when the gas is well insulated. Pumping up a bicycle tire quickly warms the pump (adiabatic compression), and spraying an aerosol can makes the gas feel cold (rapid expansion).

## Thermodynamic cycles

A **cycle** is a series of processes that returns the gas to its starting state. Because the final temperature equals the starting temperature, $\Delta U_\text{cycle} = 0$, so

$$
Q_\text{net} = -W_\text{net}
$$

The magnitude of the net work equals the **area enclosed by the loop**.

- **Clockwise** loop: the gas does net positive work on its surroundings ($W_\text{net}$ on the gas is negative) and absorbs net heat. This is a heat engine.
- **Counterclockwise** loop: the surroundings do net work on the gas ($W_\text{net} > 0$) and the gas releases net heat. This is how a refrigerator works.

## Worked examples

### Example 1: Isobaric expansion

A gas at a constant pressure of $1.50 \times 10^5$ Pa expands from $2.00 \times 10^{-3} \text{ m}^3$ to $5.00 \times 10^{-3} \text{ m}^3$ while absorbing 1125 J of heat. Find $W$ and $\Delta U$.

$$
W = -P\Delta V = -(1.50 \times 10^5)(5.00 \times 10^{-3} - 2.00 \times 10^{-3}) = -450 \text{ J}
$$

$$
\Delta U = Q + W = 1125 + (-450) = 675 \text{ J}
$$

$\Delta U$ is positive, so the temperature of the gas increased. (For a monatomic ideal gas, $\Delta U = \frac{3}{2}P\Delta V = 675$ J at constant pressure, which agrees.)

### Example 2: A rectangular cycle on a PV diagram

A gas goes around the cycle A → B → C → D → A:

- A: $P = 1.00 \times 10^5$ Pa, $V = 1.00 \times 10^{-3} \text{ m}^3$
- B: $P = 3.00 \times 10^5$ Pa, $V = 1.00 \times 10^{-3} \text{ m}^3$ (straight up from A)
- C: $P = 3.00 \times 10^5$ Pa, $V = 4.00 \times 10^{-3} \text{ m}^3$ (right from B)
- D: $P = 1.00 \times 10^5$ Pa, $V = 4.00 \times 10^{-3} \text{ m}^3$ (straight down from C), then left back to A.

Find the work on the gas in each step and the net heat for the cycle.

- A → B (isochoric): $W = 0$
- B → C (isobaric expansion): $W = -(3.00 \times 10^5)(3.00 \times 10^{-3}) = -900 \text{ J}$
- C → D (isochoric): $W = 0$
- D → A (isobaric compression): $W = -(1.00 \times 10^5)(-3.00 \times 10^{-3}) = +300 \text{ J}$

$$
W_\text{net} = 0 - 900 + 0 + 300 = -600 \text{ J}
$$

Check with the area: the rectangle is $(2.00 \times 10^5 \text{ Pa})(3.00 \times 10^{-3} \text{ m}^3) = 600$ J, and the loop runs clockwise, so $W_\text{net}$ on the gas is negative. Since $\Delta U_\text{cycle} = 0$, $Q_\text{net} = -W_\text{net} = +600 \text{ J}$: the gas absorbs a net 600 J of heat and turns it into 600 J of work on the surroundings.

Which point is hottest? $PV$ is largest at C ($1200$ J), so C is at the highest temperature; A ($100$ J) is the coldest.

### Example 3: Isothermal and adiabatic processes

(a) An ideal gas expands isothermally and does 400 J of work on its surroundings. Find $Q$.

The work done on the gas is $W = -400$ J. Isothermal means $\Delta U = 0$, so $Q = \Delta U - W = 0 - (-400) = +400$ J. The gas absorbs 400 J of heat, exactly enough to replace the energy it gave away as work.

(b) A gas in an insulated cylinder is compressed quickly, with 250 J of work done on it. Find $\Delta U$.

Adiabatic means $Q = 0$, so $\Delta U = Q + W = 0 + 250 = +250$ J. The internal energy rises and so does the temperature, even though no heat was added.

## Check your understanding

1. A gas is compressed while its temperature stays constant. Is heat added to or removed from the gas?
2. Two processes take a gas from state X to state Y along different paths on a PV diagram. Is $\Delta U$ the same for both? Is $W$ the same?
3. A student writes $\Delta U = Q - W$ and gets the right answer for a problem where the gas expands. Explain why this can be correct.

### Answers

1. Removed. $\Delta U = 0$ and $W > 0$ (compression), so $Q = -W < 0$.
2. $\Delta U$ is the same, because it depends only on the starting and ending temperatures. $W$ is generally different, because the areas under the two paths are different.
3. The student is using the convention in which $W$ is work done **by** the gas. That $W$ is the negative of the AP's $W$ (work done on the gas), so both forms give the same $\Delta U$ as long as each is used consistently.

## Related

- [The Ideal Gas Law and Kinetic Theory](/thermodynamics/thermal-physics/ideal-gas-and-kinetic-theory)
- [Temperature, Heat, and Heat Transfer](/thermodynamics/thermal-physics/temperature-and-heat)
- [The Second Law of Thermodynamics and Heat Engines](/thermodynamics/laws/second-law-and-heat-engines)
- [Work](/classical-mechanics/work-energy-power/work)
- [Energy](/classical-mechanics/work-energy-power/energy)
