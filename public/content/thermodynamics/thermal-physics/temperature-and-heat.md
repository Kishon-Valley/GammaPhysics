# Temperature, Heat, and Heat Transfer

This page explains the difference between temperature, heat, and internal energy, and shows how to calculate the energy needed to warm a substance or change its phase using specific heat and latent heat. It also covers the three ways thermal energy moves (conduction, convection, and radiation) and the AP Physics 2 equation for the rate of heat conduction through a material.

## Key ideas

- **Temperature** measures the average kinetic energy of the particles in a substance. It is measured in kelvin (K) or degrees Celsius (°C).
- **Internal energy** is the total kinetic and potential energy of all the particles in a system.
- **Heat** ($Q$) is energy transferred because of a temperature difference. An object does not "contain" heat; it contains internal energy.
- Two objects in contact reach **thermal equilibrium** when they are at the same temperature, and then no net heat flows between them.
- Warming without a phase change: $Q = mc\Delta T$. Changing phase at constant temperature: $Q = mL$.
- Heat moves by conduction, convection, and radiation. The conduction rate is $\dfrac{Q}{\Delta t} = \dfrac{kA\,\Delta T}{L}$.

## Temperature and thermal equilibrium

Temperature tells you how energetically the particles in a substance are moving on average. When a hot object touches a cold one, faster particles in the hot object collide with slower particles in the cold object and pass on energy. This continues until both objects are at the same temperature. That final state is **thermal equilibrium**.

The idea that "if A is in equilibrium with B, and B is in equilibrium with C, then A is in equilibrium with C" is sometimes called the zeroth law of thermodynamics. It is the reason thermometers work: the thermometer (B) comes to the same temperature as whatever it touches.

In physics equations, use the **kelvin** scale whenever a formula involves temperature itself (such as the ideal gas law). The conversion is

$$
T(\text{K}) = T(^\circ\text{C}) + 273
$$

A temperature *change* is the same size in both units: a rise of 10 °C is a rise of 10 K.

## Heat vs. internal energy vs. temperature

These three words are often mixed up, so it is worth being precise.

| Quantity | What it is | SI unit |
|---|---|---|
| Temperature $T$ | Average kinetic energy per particle (an intensive property) | K |
| Internal energy $U$ | Total energy of all particles in the system | J |
| Heat $Q$ | Energy *transferred* because of a temperature difference | J |

**Misconception:** "A bathtub of warm water is hotter than a cup of boiling water because it has more heat." The bathtub has more *internal energy* because it has far more particles, but the cup has the higher *temperature*. If you put them in contact, heat would flow from the cup into the tub, because heat flows from higher to lower temperature, not from more energy to less energy.

## Specific heat: $Q = mc\Delta T$

When heat is added to a substance and it does not change phase, its temperature rises:

$$
Q = mc\Delta T
$$

- $Q$ = heat added (J). Positive if the substance gains energy, negative if it loses energy.
- $m$ = mass (kg)
- $c$ = specific heat, the energy needed to raise 1 kg by 1 K (J/(kg·K))
- $\Delta T = T_f - T_i$ = change in temperature (K or °C)

Water has an unusually large specific heat, about $4186 \text{ J/(kg}\cdot\text{K)}$. That is why coastal areas have milder climates and why water is used as a coolant. Typical values: ice about $2090 \text{ J/(kg}\cdot\text{K)}$, aluminum about $900 \text{ J/(kg}\cdot\text{K)}$, copper about $385 \text{ J/(kg}\cdot\text{K)}$.

## Phase changes and latent heat: $Q = mL$

During melting or boiling, the temperature stays constant even though heat is being added. The energy goes into breaking the bonds between particles (increasing their potential energy) rather than speeding the particles up.

$$
Q = mL
$$

- $L$ = latent heat (J/kg). Use $L_f$ for melting/freezing and $L_v$ for boiling/condensing.
- For water: $L_f \approx 3.34 \times 10^5 \text{ J/kg}$ and $L_v \approx 2.26 \times 10^6 \text{ J/kg}$.

On a **heating curve** (temperature vs. heat added, or vs. time for a steady heater), sloped segments are where one phase warms up ($Q = mc\Delta T$) and flat segments are phase changes ($Q = mL$).

## Three ways heat travels

1. **Conduction**: energy passes through a material by particle collisions, with no bulk movement of the material. Metals conduct well; air, foam, and wood conduct poorly.
2. **Convection**: a fluid (liquid or gas) carries energy as it moves. Warm fluid is less dense and rises; cooler fluid sinks and takes its place.
3. **Radiation**: energy carried by electromagnetic waves (mostly infrared at everyday temperatures). It needs no medium, which is how sunlight warms Earth across empty space. Hotter objects radiate much more strongly.

### The conduction equation

For a slab of material with a temperature difference across it,

$$
\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}
$$

- $Q/\Delta t$ = rate of heat flow, or power (W = J/s)
- $k$ = thermal conductivity of the material (W/(m·K))
- $A$ = cross-sectional area the heat flows through (m²)
- $\Delta T$ = temperature difference between the two faces (K)
- $L$ = thickness of the slab (m). Note: this $L$ is a length, not latent heat.

Heat flows faster through a material that is a good conductor (large $k$), through a larger area, across a bigger temperature difference, or through a thinner layer.

**Misconception:** "Metal is colder than wood at the same room temperature." Both are at the same temperature. Metal *feels* colder because its large $k$ conducts heat away from your hand faster.

## Worked examples

### Example 1: Warming water

How much heat is needed to warm 0.500 kg of water from 20.0 °C to 80.0 °C? Use $c = 4186 \text{ J/(kg}\cdot\text{K)}$.

$\Delta T = 80.0 - 20.0 = 60.0 \text{ K}$

$$
Q = mc\Delta T = (0.500)(4186)(60.0) = 125{,}580 \text{ J} \approx 1.26 \times 10^5 \text{ J}
$$

### Example 2: Reading a heating curve

A 0.200 kg block of ice at −10.0 °C is heated by a 500 W heater until it becomes water at 20.0 °C. Sketch of the graph in words: temperature vs. time rises steeply from −10 °C to 0 °C, stays flat at 0 °C for a long stretch, then rises again to 20 °C. Find the total heat and the length of the flat segment. Use $c_\text{ice} = 2090 \text{ J/(kg}\cdot\text{K)}$, $L_f = 3.34 \times 10^5 \text{ J/kg}$, $c_\text{water} = 4186 \text{ J/(kg}\cdot\text{K)}$.

Step 1 (warm the ice): $Q_1 = (0.200)(2090)(10.0) = 4180 \text{ J}$

Step 2 (melt the ice, the flat part): $Q_2 = (0.200)(3.34 \times 10^5) = 66{,}800 \text{ J}$

Step 3 (warm the water): $Q_3 = (0.200)(4186)(20.0) = 16{,}744 \text{ J}$

$$
Q_\text{total} = 4180 + 66{,}800 + 16{,}744 = 87{,}724 \text{ J} \approx 8.77 \times 10^4 \text{ J}
$$

The flat segment lasts $\Delta t = Q_2/P = 66{,}800 / 500 = 134 \text{ s}$. Melting takes far longer than either warming step, so the flat segment is the longest part of the graph.

### Example 3: A foam cooler

A foam cooler has walls 2.50 cm thick with total area 0.800 m² and $k = 0.033 \text{ W/(m}\cdot\text{K)}$. Inside is ice at 0 °C; outside is 25 °C. How fast does heat leak in, and how much ice melts in one hour?

$$
\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L} = \frac{(0.033)(0.800)(25)}{0.0250} = 26.4 \text{ W}
$$

In one hour: $Q = (26.4)(3600) = 95{,}040 \text{ J}$. The mass of ice melted is

$$
m = \frac{Q}{L_f} = \frac{95{,}040}{3.34 \times 10^5} \approx 0.285 \text{ kg}
$$

## Check your understanding

1. A large iron nail and a small iron nail are both at 50 °C. Which has the greater temperature, and which has the greater internal energy?
2. While a pot of water boils at 100 °C on a stove, heat keeps flowing in, yet the temperature does not rise. Where does the energy go?
3. If you double the thickness of a wall's insulation (same material and area), what happens to the rate of heat loss through it?

### Answers

1. They have the same temperature. The larger nail has more internal energy because it has more particles.
2. It goes into the phase change: separating water molecules from each other to form steam (increasing their potential energy), described by $Q = mL_v$.
3. The rate is halved, because $Q/\Delta t$ is inversely proportional to the thickness $L$.

## Related

- [The Ideal Gas Law and Kinetic Theory](/thermodynamics/thermal-physics/ideal-gas-and-kinetic-theory)
- [The First Law of Thermodynamics and PV Diagrams](/thermodynamics/laws/first-law-and-pv-diagrams)
- [The Second Law of Thermodynamics and Heat Engines](/thermodynamics/laws/second-law-and-heat-engines)
- [Energy](/classical-mechanics/work-energy-power/energy)
- [Planck and blackbody radiation](/light/quantum/planck)
