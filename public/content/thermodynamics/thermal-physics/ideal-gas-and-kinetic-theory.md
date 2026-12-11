# The Ideal Gas Law and Kinetic Theory

This page covers the ideal gas law in both of its forms (using moles and using molecules) and explains how the pressure and temperature of a gas come from the motion of its molecules. You will learn how to switch between moles and molecules, how average kinetic energy is linked to absolute temperature, and how to estimate the typical (rms) speed of gas molecules.

## Key ideas

- A gas is described by macroscopic variables: pressure $P$, volume $V$, temperature $T$, and amount ($n$ moles or $N$ molecules).
- Ideal gas law: $PV = nRT = Nk_BT$, with $T$ always in kelvin.
- Pressure is caused by enormous numbers of molecules colliding with the container walls.
- Average translational kinetic energy per molecule depends only on temperature: $K_\text{avg} = \frac{3}{2}k_BT$.
- Molecules have a spread of speeds (the Maxwell–Boltzmann distribution). The rms speed is $v_\text{rms} = \sqrt{3k_BT/m}$.

## Macroscopic variables

| Symbol | Meaning | SI unit |
|---|---|---|
| $P$ | Pressure (force per area on the walls) | Pa = N/m² |
| $V$ | Volume | m³ |
| $T$ | Absolute temperature | K |
| $n$ | Number of moles | mol |
| $N$ | Number of molecules | (no unit) |

Useful conversions: $1 \text{ L} = 1.00 \times 10^{-3} \text{ m}^3$, and atmospheric pressure is about $1.01 \times 10^5 \text{ Pa}$.

## The ideal gas law

$$
PV = nRT = Nk_BT
$$

- $R = 8.31 \text{ J/(mol}\cdot\text{K)}$ is the universal gas constant (use with moles).
- $k_B = 1.38 \times 10^{-23} \text{ J/K}$ is Boltzmann's constant (use with molecules).

The two forms are linked by Avogadro's number, $N_A = 6.02 \times 10^{23} \text{ mol}^{-1}$: $N = nN_A$ and $R = N_A k_B$.

An **ideal gas** is a model in which molecules are tiny compared with the space between them, do not attract or repel each other except during brief elastic collisions, and move randomly. Real gases behave nearly ideally at low pressure and at temperatures well above the point where they would condense.

When the amount of gas is fixed, the law gives a handy ratio form:

$$
\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}
$$

**Misconception:** using degrees Celsius. At 0 °C, $T$ in Celsius is zero, which would make $PV$ zero. The law only works with kelvin, where zero means the lowest possible temperature.

## Where pressure comes from

Imagine one molecule bouncing back and forth in a box. Every time it hits a wall, its momentum reverses, so the wall must exert a force on it, and by Newton's third law it exerts a force on the wall. With roughly $10^{23}$ molecules hitting every second, these tiny pushes add up to a steady, measurable pressure.

This picture explains the gas laws qualitatively:

- **More molecules** in the same volume means more collisions per second, so higher pressure.
- **Smaller volume** means molecules reach the walls more often, so higher pressure.
- **Higher temperature** means faster molecules, which hit the walls both harder and more often, so higher pressure.

## Temperature and average kinetic energy

Kinetic theory shows that the average translational kinetic energy of a gas molecule is

$$
K_\text{avg} = \frac{3}{2}k_BT
$$

This is a remarkable result: it does not depend on the type of gas. At the same temperature, a light helium atom and a heavy xenon atom have the same average kinetic energy. Temperature is, in this sense, a direct measure of average molecular kinetic energy.

**Misconception:** "Doubling the Celsius temperature doubles the kinetic energy." Going from 20 °C to 40 °C is going from 293 K to 313 K, an increase of only about 7%.

## Molecular speeds

### The rms speed

Setting $\frac{1}{2}m\overline{v^2} = \frac{3}{2}k_BT$ gives the root-mean-square speed:

$$
v_\text{rms} = \sqrt{\frac{3k_BT}{m}}
$$

where $m$ is the mass of **one molecule** in kg. (To get it from the molar mass in u, multiply by $1.66 \times 10^{-27} \text{ kg/u}$.) Because $m$ is in the denominator, lighter molecules move faster at the same temperature. That is part of why Earth's atmosphere has lost most of its hydrogen and helium.

### The Maxwell–Boltzmann distribution

Not every molecule moves at $v_\text{rms}$. Collisions constantly redistribute energy, so at any moment there is a wide range of speeds. A graph of the number of molecules vs. speed starts at zero, rises to a peak, and then has a long tail toward high speeds.

When the temperature increases:

- The peak shifts to a higher speed.
- The curve becomes lower and broader (the area under the curve, which represents the total number of molecules, stays the same).
- More molecules are found in the high-speed tail.

## Worked examples

### Example 1: Moles and molecules in a tank

A 0.0250 m³ tank holds gas at $2.00 \times 10^5$ Pa and 300 K. How many moles and how many molecules are inside?

$$
n = \frac{PV}{RT} = \frac{(2.00 \times 10^5)(0.0250)}{(8.31)(300)} = \frac{5000}{2493} \approx 2.01 \text{ mol}
$$

$$
N = \frac{PV}{k_BT} = \frac{5000}{(1.38 \times 10^{-23})(300)} \approx 1.21 \times 10^{24} \text{ molecules}
$$

Check: $nN_A = (2.006)(6.02 \times 10^{23}) \approx 1.21 \times 10^{24}$, which agrees.

### Example 2: Speed of nitrogen molecules (and reading the distribution graph)

Find the average kinetic energy and the rms speed of nitrogen molecules ($\text{N}_2$, 28.0 u) at 300 K. Then describe what happens to the speed-distribution graph at 600 K.

$$
K_\text{avg} = \frac{3}{2}k_BT = \frac{3}{2}(1.38 \times 10^{-23})(300) = 6.21 \times 10^{-21} \text{ J}
$$

Mass of one molecule: $m = (28.0)(1.66 \times 10^{-27}) = 4.65 \times 10^{-26} \text{ kg}$.

$$
v_\text{rms} = \sqrt{\frac{3(1.38 \times 10^{-23})(300)}{4.648 \times 10^{-26}}} \approx 517 \text{ m/s}
$$

At 600 K the temperature doubles, so $K_\text{avg}$ doubles and $v_\text{rms}$ increases by a factor of $\sqrt{2}$: $517 \times 1.414 \approx 731$ m/s. On the distribution graph, the peak moves to the right and drops lower, and the curve spreads out.

### Example 3: Heating a sealed rigid container

A rigid, sealed can holds air at $1.00 \times 10^5$ Pa and 27 °C. It is heated to 127 °C. What is the new pressure? Describe the graph of $P$ vs. $T$.

Convert: $T_1 = 300$ K, $T_2 = 400$ K. Volume and $n$ are constant, so $P/T$ is constant:

$$
P_2 = P_1\frac{T_2}{T_1} = (1.00 \times 10^5)\frac{400}{300} \approx 1.33 \times 10^5 \text{ Pa}
$$

A graph of $P$ vs. $T$ in kelvin is a straight line that, if extended, passes through the origin. If you plot $P$ vs. $T$ in Celsius instead, the line is still straight but crosses the temperature axis at about −273 °C, which is absolute zero.

## Check your understanding

1. Helium and oxygen are in the same room at the same temperature. Which has the greater average kinetic energy per molecule? Which has the greater rms speed?
2. Using the molecular picture, explain why squeezing a gas into half the volume at constant temperature doubles its pressure.
3. Does every molecule in a gas at 300 K move at the rms speed?

### Answers

1. Their average kinetic energies are equal, because $K_\text{avg}$ depends only on $T$. Helium has the greater rms speed because its molecules have less mass.
2. The molecules have the same average speed (same $T$), but with half the volume they hit each square meter of wall twice as often, so the force per area doubles.
3. No. Speeds follow the Maxwell–Boltzmann distribution; some molecules are much slower and some much faster. The rms speed is a kind of average.

## Related

- [Temperature, Heat, and Heat Transfer](/thermodynamics/thermal-physics/temperature-and-heat)
- [The First Law of Thermodynamics and PV Diagrams](/thermodynamics/laws/first-law-and-pv-diagrams)
- [The Second Law of Thermodynamics and Heat Engines](/thermodynamics/laws/second-law-and-heat-engines)
- [Energy](/classical-mechanics/work-energy-power/energy)
