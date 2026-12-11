# Radioactive Decay and Half-Life

This page explains the main types of radioactive decay (alpha, beta-minus, beta-plus, and gamma) and how to write balanced nuclear equations that conserve mass number and charge. It also covers half-life, activity, the random nature of individual decays, and how to use the decay equation and decay graphs to find how much of a radioactive sample remains after a given time.

## Key ideas

- Unstable nuclei decay spontaneously, emitting radiation and often turning into a different element.
- In every nuclear equation, the total **mass number** $A$ (protons + neutrons) and the total **charge** (atomic number $Z$) are conserved.
- **Alpha** ($\alpha$): emits a helium-4 nucleus; $A$ drops by 4, $Z$ drops by 2.
- **Beta-minus** ($\beta^-$): a neutron becomes a proton, emitting an electron and an antineutrino; $Z$ rises by 1.
- **Beta-plus** ($\beta^+$): a proton becomes a neutron, emitting a positron and a neutrino; $Z$ drops by 1.
- **Gamma** ($\gamma$): an excited nucleus emits a high-energy photon; $A$ and $Z$ do not change.
- The **half-life** $T_{1/2}$ is the time for half of the nuclei in a sample to decay: $N = N_0\left(\frac{1}{2}\right)^{t/T_{1/2}}$.

## Nuclear notation

A nucleus is written ${}^{A}_{Z}\text{X}$, where X is the chemical symbol, $Z$ is the atomic number (number of protons), and $A$ is the mass number (protons plus neutrons). For example, ${}^{14}_{6}\text{C}$ has 6 protons and $14 - 6 = 8$ neutrons. Isotopes of an element have the same $Z$ but different $A$.

Particles get the same notation: an alpha particle is ${}^{4}_{2}\text{He}$, an electron is ${}^{0}_{-1}\text{e}$, a positron is ${}^{0}_{+1}\text{e}$, a neutron is ${}^{1}_{0}\text{n}$, and a gamma photon is ${}^{0}_{0}\gamma$.

## Types of decay

### Alpha decay

Heavy nuclei (such as uranium and radium) often emit an alpha particle:

$$
{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}
$$

Check: top numbers $238 = 234 + 4$; bottom numbers $92 = 90 + 2$. Alpha particles are relatively massive and highly charged, so they are stopped by a sheet of paper or a few centimeters of air.

### Beta-minus decay

A nucleus with too many neutrons converts a neutron into a proton:

$$
{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}\text{e} + \bar{\nu}
$$

The antineutrino $\bar{\nu}$ has no charge and almost no mass. It was originally proposed to explain why the emitted electrons have a range of energies instead of a single value, which would otherwise seem to violate conservation of energy and momentum.

### Beta-plus decay

A nucleus with too many protons converts a proton into a neutron, emitting a positron (the antimatter partner of the electron) and a neutrino:

$$
{}^{18}_{9}\text{F} \rightarrow {}^{18}_{8}\text{O} + {}^{0}_{+1}\text{e} + \nu
$$

Fluorine-18 is used in PET (positron emission tomography) medical scans.

### Gamma decay

After an alpha or beta decay, the new nucleus is often left in an excited state. It drops to a lower energy state by emitting a gamma-ray photon, much as an excited atom emits light:

$$
{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + {}^{0}_{0}\gamma
$$

The star marks the excited nucleus. Gamma rays are very penetrating and need thick lead or concrete to be greatly reduced.

## Half-life and the decay law

### Randomness

Radioactive decay is **random**. It is impossible to predict when a particular nucleus will decay. But with huge numbers of nuclei, the fraction that decays in a given time is very predictable, just as you cannot predict one coin toss but can predict that about half of a million coins will land heads.

The **half-life** $T_{1/2}$ is the time for half of the remaining nuclei to decay. It is a fixed property of each isotope and is not changed by temperature, pressure, or chemical reactions. Known half-lives range from tiny fractions of a second to billions of years.

### The decay equation

$$
N = N_0\left(\frac{1}{2}\right)^{t/T_{1/2}}
$$

- $N_0$ = initial number of undecayed nuclei (or initial mass, or initial activity)
- $N$ = number remaining after time $t$
- $T_{1/2}$ = half-life (same time units as $t$)

After 1 half-life, $\frac{1}{2}$ remains; after 2, $\frac{1}{4}$; after 3, $\frac{1}{8}$; after 4, $\frac{1}{16}$.

**Aside:** the same law is often written $N = N_0e^{-\lambda t}$, where the decay constant is $\lambda = \dfrac{\ln 2}{T_{1/2}}$. Both forms give identical answers.

**Misconception:** "After two half-lives, the sample is all gone." After one half-life, half remains. In the next half-life, half of *that* half decays, so one quarter remains after two half-lives. The amount keeps halving and never quite reaches zero in this model.

### Activity

The **activity** of a sample is the number of decays per second, measured in becquerels ($1 \text{ Bq} = 1$ decay/s). Activity is proportional to the number of undecayed nuclei (activity $= \lambda N$, where $\lambda$ is the decay constant), so it also halves every half-life. A Geiger counter measures a count rate that is proportional to the activity.

### The decay graph

A graph of $N$ (or activity) vs. time is a smooth curve that starts at $N_0$ and drops steeply at first, then more and more slowly. It never reaches zero. You can read the half-life from any point: pick a value, find where the curve has dropped to half that value, and the time between them is $T_{1/2}$.

## Worked examples

### Example 1: Completing nuclear equations

(a) Radium-226 ($Z = 88$) undergoes alpha decay. Identify the product.

Subtract 4 from $A$ and 2 from $Z$: $A = 222$, $Z = 86$, which is radon.

$$
{}^{226}_{88}\text{Ra} \rightarrow {}^{222}_{86}\text{Rn} + {}^{4}_{2}\text{He}
$$

(b) Fill in the missing particle: ${}^{32}_{15}\text{P} \rightarrow {}^{32}_{16}\text{S} + \,? + \bar{\nu}$.

Mass numbers: $32 = 32 + A$, so $A = 0$. Charge: $15 = 16 + Z$, so $Z = -1$. The missing particle is an electron, ${}^{0}_{-1}\text{e}$, so this is beta-minus decay.

### Example 2: Using the decay equation

A medical tracer has a half-life of 6.00 hours. A patient is given 400 mg. How much remains after (a) 24.0 hours and (b) 10.0 hours?

(a) $t/T_{1/2} = 24.0/6.00 = 4$ half-lives:

$$
N = 400\left(\frac{1}{2}\right)^4 = \frac{400}{16} = 25.0 \text{ mg}
$$

(b) $t/T_{1/2} = 10.0/6.00 = 1.667$, which is not a whole number, so use a calculator:

$$
N = 400\left(\frac{1}{2}\right)^{1.667} = 400(0.315) \approx 126 \text{ mg}
$$

Check with the exponential form: $\lambda = 0.693/6.00 = 0.1155 \text{ h}^{-1}$, and $400e^{-(0.1155)(10.0)} \approx 126$ mg.

### Example 3: Reading a decay curve

A graph of measured activity vs. time for a sample shows the curve passing through 800 Bq at $t = 0$, 400 Bq at $t = 5.0$ min, and 200 Bq at $t = 10.0$ min.

(a) What is the half-life? The activity halves every 5.0 min, so $T_{1/2} = 5.0$ min.

(b) What is the activity at 20.0 min? That is 4 half-lives: $800/16 = 50$ Bq.

(c) When does the activity reach 100 Bq? $800 \rightarrow 400 \rightarrow 200 \rightarrow 100$ is 3 half-lives, so $t = 15.0$ min.

(d) A student says the sample will be completely gone at 10.0 min because 5 + 5 = 10. What is wrong? At 10.0 min, one quarter (200 Bq) of the original activity remains.

## Check your understanding

1. A nucleus emits a gamma ray. What happens to its atomic number and mass number?
2. You have a single atom of an isotope with a half-life of 1 hour. Will it definitely have decayed after 1 hour?
3. What fraction of a sample remains undecayed after 3 half-lives?

### Answers

1. Neither changes. A gamma ray is a photon with no charge and no mass number; the nucleus just loses energy.
2. No. Decay is random. There is a 50% chance it has decayed after 1 hour. Half-life describes the behavior of large numbers of nuclei.
3. $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$.

## Related

- [Mass-Energy Equivalence and Binding Energy](/modern-physics/nuclear/mass-energy-and-binding-energy)
- [Atomic Energy Levels and Spectra](/modern-physics/atoms/energy-levels-and-spectra)
- [Photons](/light/quantum/photons)
- [Energy](/classical-mechanics/work-energy-power/energy)
