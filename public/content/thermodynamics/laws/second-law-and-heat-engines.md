# The Second Law of Thermodynamics, Entropy, and Heat Engines

This page explains the second law of thermodynamics: why heat flows naturally from hot to cold, what entropy means as the spreading out of energy, and why no engine can turn all of its heat into work. It covers heat engines, refrigerators, and heat pumps, how to calculate efficiency, and the Carnot limit on the best possible efficiency between two temperatures.

## Key ideas

- Heat flows spontaneously from a hotter object to a colder one, never the reverse on its own.
- **Entropy** is a measure of how spread out energy is, or equivalently how many microscopic arrangements (microstates) are consistent with what we observe. The total entropy of an isolated system never decreases.
- A **heat engine** takes in heat $Q_H$ from a hot reservoir, does work $W$, and exhausts heat $Q_C$ to a cold reservoir: $Q_H = W + Q_C$.
- Efficiency: $e = \dfrac{W}{Q_H}$. It is always less than 1.
- The maximum (Carnot) efficiency is $e_\text{max} = 1 - \dfrac{T_C}{T_H}$, with temperatures in kelvin.
- A **refrigerator** or heat pump uses work to move heat from cold to hot.

## Statements of the second law

The first law says energy is conserved, but it does not say which way a process will go. A hot cup of coffee cooling down in a room and a cool cup spontaneously heating up while the room gets colder would both conserve energy, yet only the first ever happens. The second law captures this one-way behavior. It can be stated in several equivalent ways:

1. **Heat flow:** heat does not flow spontaneously from a colder object to a hotter one.
2. **Engines:** no cyclic device can take heat from a single reservoir and convert it entirely into work. Some heat must always be exhausted to a colder reservoir.
3. **Entropy:** in any natural process, the total entropy of an isolated system increases (or, for an idealized reversible process, stays the same).

## Entropy as spreading of energy

Think about a drop of food coloring in a glass of water. The molecules spread out until the color is uniform, and they never gather themselves back into a drop. Why? There are vastly more arrangements (microstates) in which the dye is spread throughout the glass than arrangements in which it is all in one spot. Random molecular motion simply wanders into the overwhelmingly more likely spread-out arrangements.

Energy behaves the same way. When a hot object touches a cold one, energy spreads out from the concentrated (hot) region until it is shared evenly. The spread-out state has higher entropy.

- Entropy increases when a solid melts, a liquid evaporates, a gas expands into a larger volume, or two objects at different temperatures reach equilibrium.
- Entropy of one part of a system **can** decrease (water freezing in a freezer, a living cell building proteins), but only if the entropy of the surroundings increases by at least as much.

**Misconception:** "Entropy is just messiness." Messiness is a helpful picture, but the precise idea is about the number of microscopic ways energy and particles can be arranged. A tidy-looking crystal of ice melting into a puddle is an increase in entropy because the molecules gain many more possible positions and motions.

## Heat engines

A heat engine runs in a cycle. Each cycle it:

1. absorbs heat $Q_H$ from a hot reservoir at temperature $T_H$,
2. does useful work $W$ on its surroundings,
3. exhausts the remaining heat $Q_C$ to a cold reservoir at temperature $T_C$.

Because the engine returns to its starting state, $\Delta U = 0$ over a cycle, and energy conservation gives (using magnitudes)

$$
Q_H = W + Q_C
$$

The **efficiency** is the fraction of input heat that becomes work:

$$
e = \frac{W}{Q_H} = \frac{Q_H - Q_C}{Q_H} = 1 - \frac{Q_C}{Q_H}
$$

On a PV diagram, an engine's cycle runs **clockwise**, and the area inside the loop equals the work done by the gas per cycle.

## The Carnot limit

The French engineer Sadi Carnot showed that the most efficient possible engine operating between two temperatures depends only on those temperatures:

$$
e_\text{max} = 1 - \frac{T_C}{T_H}
$$

- $T_H$ and $T_C$ must be in **kelvin**.
- No real engine reaches this limit because of friction, heat leaks, and processes that happen too quickly to be reversible.
- Efficiency can only reach 1 (100%) if $T_C = 0$ K, which is impossible. So every engine wastes some heat. This is why power plants have cooling towers and cars have radiators.

**Misconception:** using Celsius in the Carnot formula. This always overestimates the efficiency, sometimes wildly (see Example 2).

## Refrigerators and heat pumps

A refrigerator is a heat engine run in reverse (a **counterclockwise** cycle on a PV diagram). Work $W$ is done on the working fluid, which lets it absorb heat $Q_C$ from the cold inside of the fridge and dump heat $Q_H$ into the warmer kitchen:

$$
Q_H = Q_C + W
$$

This does not violate the second law, because heat is not flowing from cold to hot *on its own*; work must be supplied. A heat pump for a house is the same device, used to move heat from cold outdoor air into a warm home. Its usefulness is often measured by the coefficient of performance (heat moved divided by work input), which can be greater than 1 because the device moves energy rather than creating it.

## Worked examples

### Example 1: Efficiency from heat flows

Each cycle, an engine absorbs 2000 J from a hot reservoir and exhausts 1400 J to a cold reservoir. Find the work output and the efficiency.

$$
W = Q_H - Q_C = 2000 - 1400 = 600 \text{ J}
$$

$$
e = \frac{W}{Q_H} = \frac{600}{2000} = 0.300 = 30.0\%
$$

### Example 2: Checking an inventor's claim

An inventor says her engine runs between a boiler at 527 °C and the outside air at 27 °C with an efficiency of 70%. Is this possible?

Convert to kelvin: $T_H = 527 + 273 = 800$ K and $T_C = 27 + 273 = 300$ K.

$$
e_\text{max} = 1 - \frac{T_C}{T_H} = 1 - \frac{300}{800} = 0.625 = 62.5\%
$$

The claimed 70% is greater than the Carnot limit, so the claim is impossible. (If you mistakenly used Celsius, you would get $1 - 27/527 \approx 0.949$, or about 95%, and wrongly decide the claim was reasonable.)

### Example 3: Reading an energy-flow diagram for a refrigerator

An energy-flow diagram for a refrigerator shows a box (the refrigerator) with an arrow labeled 300 J entering from a "cold reservoir" box below, an arrow labeled 100 J entering from the side labeled "work input," and an arrow leaving to a "hot reservoir" box above. Find the heat delivered to the hot reservoir and the coefficient of performance.

Energy in must equal energy out over a cycle:

$$
Q_H = Q_C + W = 300 + 100 = 400 \text{ J}
$$

Coefficient of performance (heat removed from the cold side per joule of work):

$$
\text{COP} = \frac{Q_C}{W} = \frac{300}{100} = 3.00
$$

The arrow to the hot reservoir must be the widest one on the diagram: the kitchen always receives more heat than was removed from the food. That is why the coils on the back of a fridge feel warm.

## Check your understanding

1. Why can't a ship power itself by extracting heat from the ocean and converting all of it into work?
2. When water freezes in a freezer, its entropy decreases. Why doesn't this break the second law?
3. To raise the maximum efficiency of an engine, should you raise $T_H$ or lower $T_C$? Does either reach 100%?

### Answers

1. That would be a cyclic device converting heat from a single reservoir entirely into work, which the second law forbids. An engine needs a colder reservoir to exhaust heat into.
2. The freezer exhausts heat into the kitchen, and the entropy increase of the kitchen is larger than the entropy decrease of the water, so the total entropy still increases.
3. Either one increases $1 - T_C/T_H$. Neither can make it 100%, because that would require $T_C = 0$ K or an infinite $T_H$.

## Related

- [The First Law of Thermodynamics and PV Diagrams](/thermodynamics/laws/first-law-and-pv-diagrams)
- [The Ideal Gas Law and Kinetic Theory](/thermodynamics/thermal-physics/ideal-gas-and-kinetic-theory)
- [Temperature, Heat, and Heat Transfer](/thermodynamics/thermal-physics/temperature-and-heat)
- [Work](/classical-mechanics/work-energy-power/work)
- [Energy](/classical-mechanics/work-energy-power/energy)
