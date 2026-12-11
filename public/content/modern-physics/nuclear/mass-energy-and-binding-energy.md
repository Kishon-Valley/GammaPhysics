# Mass-Energy Equivalence, Mass Defect, and Nuclear Binding Energy

This page explains Einstein's equation E = mc² and how it accounts for the energy stored in atomic nuclei. You will learn what the mass defect and binding energy of a nucleus are, how to calculate them from atomic masses, how to read the binding energy per nucleon curve, and why both nuclear fission of heavy nuclei and fusion of light nuclei release energy.

## Key ideas

- Mass and energy are equivalent: $E = mc^2$. A change in mass corresponds to a change in energy, $\Delta E = (\Delta m)c^2$.
- A nucleus has **less** mass than the separate protons and neutrons that make it up. The missing mass is the **mass defect**.
- The **binding energy** is the energy needed to pull a nucleus completely apart into separate nucleons. It equals the mass defect times $c^2$.
- In atomic mass units: $1 \text{ u} = 931.5 \text{ MeV}/c^2 = 1.66 \times 10^{-27} \text{ kg}$.
- Binding energy per nucleon peaks near iron-56 and nickel-62 (about 8.8 MeV per nucleon). Fusion of light nuclei and fission of heavy nuclei both move toward this peak and release energy.

## Mass-energy equivalence

In 1905 Albert Einstein showed, as a consequence of special relativity, that mass is a form of energy:

$$
E = mc^2
$$

- $E$ = rest energy (J)
- $m$ = mass (kg)
- $c = 3.00 \times 10^8$ m/s = speed of light

Because $c^2$ is enormous ($9.00 \times 10^{16} \text{ m}^2/\text{s}^2$), a tiny amount of mass corresponds to a huge amount of energy. Whenever a system releases energy, its mass decreases by $\Delta m = \Delta E / c^2$. In chemical reactions this change is far too small to measure, but in nuclear reactions it is a noticeable fraction of the mass.

**Misconception:** "In nuclear reactions, mass is destroyed and converted into energy, so the number of particles goes down." The number of protons and neutrons (mass number) is conserved in ordinary nuclear reactions. What changes is how tightly they are bound: the products are more tightly bound, so their total mass is slightly smaller, and the difference appears as kinetic energy of the products and as radiation.

### Units for nuclear calculations

Working in kilograms and joules is possible but clumsy. Nuclear physicists use:

- **Atomic mass unit:** $1 \text{ u} = 1.66 \times 10^{-27}$ kg
- **Mega-electron volt:** $1 \text{ MeV} = 10^6 \text{ eV} = 1.60 \times 10^{-13}$ J
- **Conversion:** a mass of 1 u is equivalent to 931.5 MeV of energy

So to convert a mass difference in u directly to energy, multiply by 931.5 MeV/u.

## Mass defect and binding energy

Protons and neutrons (together called **nucleons**) are held in the nucleus by the strong nuclear force. To separate a nucleus into individual nucleons, you would have to supply energy. Conversely, when nucleons come together to form a nucleus, that same energy is released. Because the bound nucleus has less energy, it also has less mass.

$$
\Delta m = (\text{mass of separate nucleons}) - (\text{mass of nucleus})
$$

$$
E_B = (\Delta m)c^2
$$

- $\Delta m$ = mass defect (kg or u)
- $E_B$ = binding energy (J or MeV)

**Using atomic masses.** Tables list the mass of neutral **atoms**, which include electrons. If you use the mass of hydrogen-1 atoms (1.007825 u) for the protons, the electrons are automatically balanced: $Z$ hydrogen atoms contain $Z$ electrons, the same number as the neutral atom you are comparing to. So for a nucleus with $Z$ protons and $N$ neutrons:

$$
\Delta m = Z\,m_\text{H} + N\,m_\text{n} - m_\text{atom}
$$

**Misconception:** "A nucleus with a large binding energy has a lot of energy stored in it, ready to be released." Binding energy is energy that has *already been released* when the nucleus formed. A larger binding energy means the nucleus is harder to break apart, which means it is more stable.

## The binding energy per nucleon curve

To compare the stability of different nuclei, divide the binding energy by the number of nucleons $A$. A graph of binding energy per nucleon (vertical axis, in MeV) against mass number $A$ (horizontal axis) has a characteristic shape:

- It starts very low for hydrogen-2 (about 1.1 MeV per nucleon).
- It rises steeply through the light nuclei, with a noticeable spike at helium-4 (about 7.1 MeV per nucleon), which is unusually stable.
- It reaches a broad maximum of about 8.8 MeV per nucleon near iron-56 and nickel-62. These are the most tightly bound nuclei.
- It then slowly decreases for heavier nuclei, falling to about 7.6 MeV per nucleon for uranium.

Any reaction that moves nuclei **up** the curve, toward the peak, releases energy:

- **Fusion:** joining light nuclei (left side of the peak) into a heavier one. This powers the Sun and other stars, and requires extremely high temperatures so the positively charged nuclei can get close enough to fuse.
- **Fission:** splitting a heavy nucleus (right side of the peak), such as uranium-235, into two medium-mass nuclei. This is the energy source of nuclear power plants.

Fusing nuclei heavier than iron, or splitting nuclei lighter than iron, would move *down* the curve and would require energy instead of releasing it.

## Worked examples

### Example 1: Binding energy of helium-4

Find the mass defect, binding energy, and binding energy per nucleon of helium-4 (2 protons, 2 neutrons). Atomic masses: hydrogen-1 = 1.007825 u, neutron = 1.008665 u, helium-4 = 4.002603 u.

Mass of the separate parts:

$$
2(1.007825) + 2(1.008665) = 2.015650 + 2.017330 = 4.032980 \text{ u}
$$

Mass defect:

$$
\Delta m = 4.032980 - 4.002603 = 0.030377 \text{ u}
$$

Binding energy:

$$
E_B = (0.030377 \text{ u})(931.5 \text{ MeV/u}) \approx 28.3 \text{ MeV}
$$

Per nucleon: $28.3 / 4 \approx 7.07$ MeV per nucleon.

In joules: $(28.3 \times 10^6)(1.60 \times 10^{-19}) \approx 4.53 \times 10^{-12}$ J. (Using $\Delta m = (0.030377)(1.66 \times 10^{-27}) = 5.04 \times 10^{-29}$ kg and $E = mc^2$ gives $4.54 \times 10^{-12}$ J; the tiny difference comes from rounding the constants.)

### Example 2: Energy released in a fusion reaction

The deuterium–tritium fusion reaction studied for future fusion power plants is

$$
{}^{2}_{1}\text{H} + {}^{3}_{1}\text{H} \rightarrow {}^{4}_{2}\text{He} + {}^{1}_{0}\text{n}
$$

Atomic masses: ${}^{2}\text{H}$ = 2.014102 u, ${}^{3}\text{H}$ = 3.016049 u, ${}^{4}\text{He}$ = 4.002603 u, neutron = 1.008665 u. Find the energy released.

Mass before: $2.014102 + 3.016049 = 5.030151$ u

Mass after: $4.002603 + 1.008665 = 5.011268$ u

$$
\Delta m = 5.030151 - 5.011268 = 0.018883 \text{ u}
$$

$$
\Delta E = (0.018883)(931.5) \approx 17.6 \text{ MeV}
$$

The products have less mass, so 17.6 MeV is released, mostly as kinetic energy of the neutron and helium nucleus. (Electrons balance here: two on the left, two in the helium atom on the right.)

### Example 3: Estimating fission energy from the curve

Reading a binding energy per nucleon graph, uranium-235 is at about 7.6 MeV per nucleon, while typical fission fragments (mass numbers around 90 to 145) sit at about 8.5 MeV per nucleon. Estimate the energy released when one uranium-235 nucleus splits.

Each of the roughly 235 nucleons becomes more tightly bound by about $8.5 - 7.6 = 0.9$ MeV:

$$
\Delta E \approx 235 \times 0.9 \text{ MeV} \approx 210 \text{ MeV}
$$

This rough estimate is close to the measured value of about 200 MeV per fission. Compare with a typical chemical reaction, which releases only a few eV per molecule: fission releases tens of millions of times more energy per particle.

## Check your understanding

1. Which has more mass: a helium-4 atom, or two hydrogen-1 atoms plus two separate neutrons?
2. Why does fusing two iron nuclei not release energy?
3. A nucleus emits a gamma ray. Does its mass change?

### Answers

1. The separate hydrogen atoms and neutrons. Forming the nucleus releases binding energy, so the helium atom has less mass (by 0.030377 u).
2. Iron is already at the peak of the binding energy per nucleon curve. A heavier product would have a lower binding energy per nucleon, so the reaction would require energy rather than release it.
3. Yes, very slightly. The nucleus loses energy $E = hf$, so its mass decreases by $\Delta m = E/c^2$.

## Related

- [Radioactive Decay and Half-Life](/modern-physics/nuclear/radioactive-decay-and-half-life)
- [Atomic Energy Levels and Spectra](/modern-physics/atoms/energy-levels-and-spectra)
- [Energy](/classical-mechanics/work-energy-power/energy)
- [Photons](/light/quantum/photons)
