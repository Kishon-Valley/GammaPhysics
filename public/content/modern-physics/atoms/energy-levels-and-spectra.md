# Atomic Energy Levels and Emission and Absorption Spectra

This page explains why electrons in atoms can only have certain energies, and how jumps between those energy levels produce the bright lines of emission spectra and the dark lines of absorption spectra. It covers the Bohr model of hydrogen, how to read an energy-level diagram, and how to calculate the energy, frequency, and wavelength of the photon emitted or absorbed in a transition.

## Key ideas

- The energy of an electron bound in an atom is **quantized**: only certain discrete values are allowed.
- When an electron drops from a higher level to a lower one, the atom emits a photon whose energy equals the difference: $E_\text{photon} = hf = E_\text{upper} - E_\text{lower}$.
- An atom absorbs a photon only if the photon's energy exactly matches the gap between two levels.
- For hydrogen, the Bohr model gives $E_n = -\dfrac{13.6 \text{ eV}}{n^2}$.
- Wavelength of the photon: $\lambda = \dfrac{hc}{\Delta E}$, where $hc = 1240 \text{ eV}\cdot\text{nm}$.

## Quantized energy

In everyday physics, energy can take any value: a ball can roll at any speed. Inside an atom it is different. Experiments in the late 1800s showed that a hot, low-density gas of a single element does not glow with a continuous rainbow. Instead it emits light at only a few sharp wavelengths, a pattern unique to each element, like a fingerprint. The explanation is that electrons in atoms can only occupy certain **energy levels**.

The lowest level is the **ground state**. Higher levels are **excited states**. An atom can be excited by absorbing a photon, by colliding with another particle, or by being heated. Excited states are unstable, and the electron soon drops back down, releasing the energy as light.

## The Bohr model of hydrogen

In 1913 Niels Bohr proposed a model of hydrogen in which the electron can only occupy orbits with specific energies:

$$
E_n = -\frac{13.6 \text{ eV}}{n^2}, \quad n = 1, 2, 3, \ldots
$$

- $n$ = principal quantum number (a positive whole number)
- $E_1 = -13.6$ eV, $E_2 = -3.40$ eV, $E_3 = -1.51$ eV, $E_4 = -0.850$ eV, ...
- As $n \to \infty$, $E_n \to 0$: the electron is no longer bound (the atom is ionized).

**Why are the energies negative?** Zero energy is defined as the electron being free and at rest far from the nucleus. A bound electron has less energy than that, so its energy is negative. The **ionization energy** of hydrogen from the ground state is therefore 13.6 eV.

The Bohr model works well for hydrogen but not for atoms with more electrons. Modern quantum mechanics replaces orbits with probability clouds, but the core idea of discrete energy levels remains correct, and the same photon-energy reasoning applies to every atom.

**The electron volt.** Atomic energies are tiny in joules, so we use the electron volt: $1 \text{ eV} = 1.60 \times 10^{-19} \text{ J}$, the energy an electron gains when accelerated through 1 volt.

## Emission and absorption

### Emission spectra

When an electron drops from level $E_\text{upper}$ to $E_\text{lower}$, a photon is emitted with

$$
E_\text{photon} = hf = \frac{hc}{\lambda} = E_\text{upper} - E_\text{lower}
$$

- $h = 6.63 \times 10^{-34}$ J·s (Planck's constant)
- $f$ = photon frequency (Hz), $\lambda$ = wavelength (m or nm)
- $c = 3.00 \times 10^8$ m/s

A convenient shortcut, when energy is in eV and wavelength in nm:

$$
\lambda(\text{nm}) = \frac{1240}{\Delta E(\text{eV})}
$$

Each possible downward jump gives one spectral line. Big jumps give high-energy, short-wavelength photons (ultraviolet); small jumps give low-energy, long-wavelength photons (visible or infrared). For hydrogen, jumps that end on $n = 2$ (the Balmer series) include the visible lines.

### Absorption spectra

If white light (all wavelengths) passes through a cool gas, atoms absorb only the photons whose energies exactly match an upward jump. Those wavelengths are missing from the transmitted light, leaving **dark lines** at the same wavelengths as the bright emission lines of that element. Astronomers use these dark lines in starlight to identify which elements are present in stars.

**Misconception:** "A brighter light gives each photon more energy." Photon energy depends only on frequency, $E = hf$. A brighter beam of the same color has more photons, not more energetic ones. If the photon energy does not match a level gap, the atom will not absorb it no matter how intense the light is. (The same idea explains the photoelectric effect, where $K_\text{max} = hf - \phi$.)

**Misconception:** "An atom can absorb part of a photon's energy." In a bound-to-bound transition, the photon is absorbed completely or not at all. (A photon with more than the ionization energy can be absorbed, with the extra energy going into the freed electron's kinetic energy.)

## Worked examples

### Example 1: The red line of hydrogen

Find the energy, wavelength, and frequency of the photon emitted when a hydrogen electron drops from $n = 3$ to $n = 2$.

$$
\Delta E = E_3 - E_2 = \left(-\frac{13.6}{9}\right) - \left(-\frac{13.6}{4}\right) = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = 1.89 \text{ eV}
$$

$$
\lambda = \frac{hc}{\Delta E} = \frac{1240 \text{ eV} \cdot \text{nm}}{1.889 \text{ eV}} \approx 656 \text{ nm}
$$

$$
f = \frac{\Delta E}{h} = \frac{(1.889)(1.60 \times 10^{-19} \text{ J})}{6.63 \times 10^{-34} \text{ J} \cdot \text{s}} \approx 4.56 \times 10^{14} \text{ Hz}
$$

A wavelength of 656 nm is red light. This is the bright red line in the hydrogen spectrum.

### Example 2: Reading an energy-level diagram

An energy-level diagram for a made-up atom shows four horizontal lines labeled $E_1 = -10.0$ eV (ground state), $E_2 = -6.0$ eV, $E_3 = -3.0$ eV, and $E_4 = -1.0$ eV.

(a) How many different photon energies can be emitted by atoms starting in $E_4$?

Every pair of levels gives one possible line: 4→3, 4→2, 4→1, 3→2, 3→1, 2→1. That is **6** lines, with energies:

| Transition | $\Delta E$ (eV) |
|---|---|
| 4 → 3 | 2.0 |
| 3 → 2 | 3.0 |
| 2 → 1 | 4.0 |
| 4 → 2 | 5.0 |
| 3 → 1 | 7.0 |
| 4 → 1 | 9.0 |

(b) Which line has the longest wavelength? The smallest energy, 4 → 3: $\lambda = 1240/2.0 = 620$ nm (orange-red, visible). The shortest wavelength is 4 → 1: $\lambda = 1240/9.0 \approx 138$ nm (ultraviolet).

(c) Cool atoms are all in the ground state. Which photon energies can they absorb? Only jumps that start at $E_1$: 4.0 eV, 7.0 eV, and 9.0 eV. A 5.0 eV photon passes straight through, even though 5.0 eV appears in the emission spectrum, because no level lies exactly 5.0 eV above the ground state.

### Example 3: Identifying an absorption

A hydrogen atom in the $n = 2$ state absorbs a photon of wavelength 486 nm. To which level does it jump?

Photon energy:

$$
E = \frac{1240}{486} \approx 2.55 \text{ eV}
$$

New energy: $-3.40 + 2.55 = -0.85$ eV. Compare with $E_4 = -13.6/16 = -0.850$ eV. The electron jumps to $n = 4$. (The reverse jump, 4 → 2, emits the blue-green 486 nm line of hydrogen.)

## Check your understanding

1. Why does each element have its own unique set of spectral lines?
2. Hydrogen's ground-state atoms are hit by photons of energy 11.0 eV. Will they be absorbed?
3. In an emission spectrum, which transition in hydrogen produces a higher-frequency photon: 2 → 1 or 3 → 2?

### Answers

1. Each element has a different nuclear charge and number of electrons, so its allowed energy levels are different. Different level gaps mean different photon energies and wavelengths.
2. No. The gap from $n = 1$ to $n = 2$ is 10.2 eV and to $n = 3$ is 12.1 eV. 11.0 eV matches no gap and is less than the 13.6 eV ionization energy, so the photon is not absorbed.
3. 2 → 1. Its energy gap (10.2 eV) is much larger than the 3 → 2 gap (1.89 eV), and higher energy means higher frequency.

## Related

- [Photons](/light/quantum/photons)
- [Photoelectric effect](/light/quantum/photoelectric)
- [Planck and blackbody radiation](/light/quantum/planck)
- [Radioactive Decay and Half-Life](/modern-physics/nuclear/radioactive-decay-and-half-life)
- [Mass-Energy Equivalence and Binding Energy](/modern-physics/nuclear/mass-energy-and-binding-energy)
