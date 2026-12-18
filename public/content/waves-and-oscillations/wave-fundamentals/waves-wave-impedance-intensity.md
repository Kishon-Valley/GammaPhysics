[← Back to Waves and Oscillations](/content/waves-and-oscillations)

# Wave Impedance and Intensity

## Introduction

Intensity measures how much energy a wave delivers per second to each square metre, and impedance measures how strongly a medium "pushes back" against being set in motion. Together they explain why sound fades with distance, why ultrasound scans need gel, and why most sound bounces off the surface of water. Intensity and the inverse-square law are high-school topics; wave impedance goes beyond AP Physics and the WASSCE syllabus.

---

## Wave Impedance

**Wave impedance** ($Z$) characterizes how a medium responds to a wave: it is the ratio of the driving "push" (force or pressure) to the resulting particle velocity:

$$
Z = \frac{F}{v_{particle}} \quad \text{(string)} \qquad Z = \frac{p}{v_{particle}} \quad \text{(sound)}
$$

For different wave types, impedance takes specific forms:

1. **Waves on a string**, with linear mass density $\mu$ (kg/m) and tension $F_T$ (N):

   $$
   Z = \sqrt{\mu F_T} = \mu v
   $$

2. **Sound waves in a fluid**, with density $\rho$ (kg/m³) and speed of sound $c$ (m/s):

   $$
   Z = \rho c
   $$

   This is measured in $\text{kg}/(\text{m}^2\cdot\text{s})$, also called rayls.

3. **Electromagnetic waves in a vacuum**, with $\mu_0$ the permeability and $\varepsilon_0$ the permittivity of free space:

   $$
   Z_0 = \sqrt{\frac{\mu_0}{\varepsilon_0}} \approx 377\ \Omega
   $$

---

## Wave Intensity

**Intensity** is the power carried per unit area perpendicular to the direction of travel, measured in $\text{W/m}^2$:

$$
I = \frac{P}{A}
$$

For different wave types:

1. **Waves on a string.** A string has no cross-sectional area to speak of, so we use the average **power** carried along it, for amplitude $A$ and angular frequency $\omega$:

   $$
   P_{avg} = \frac{1}{2}\sqrt{\mu F_T}\,\omega^2 A^2 = \frac{1}{2} Z \omega^2 A^2
   $$

2. **Sound waves**, with $p_{rms}$ the root-mean-square pressure amplitude:

   $$
   I = \frac{p_{rms}^2}{Z} = \frac{p_{rms}^2}{\rho c}
   $$

3. **Electromagnetic waves**, with RMS fields $E_{rms}$ and $B_{rms} = E_{rms}/c$:

   $$
   I = \frac{E_{rms}^2}{Z_0} = \frac{c B_{rms}^2}{\mu_0}
   $$

In every case, intensity is proportional to the **square of the amplitude**: doubling the amplitude quadruples the intensity.

### Intensity and Distance

A point source of power $P$ spreads its energy over a sphere of area $4\pi r^2$, so the intensity follows the inverse-square law:

$$
I = \frac{P}{4\pi r^2}
$$

### Energy Density

The average energy per unit volume of a sound wave with displacement amplitude $A$ is

$$
u = \frac{1}{2}\rho\,\omega^2 A^2
$$

and intensity is energy density times wave speed:

$$
I = u\,c = \frac{1}{2}\rho c\,\omega^2 A^2 = \frac{1}{2} Z \omega^2 A^2
$$

(For a string, the energy per unit length is $\frac{1}{2}\mu\omega^2 A^2$, and multiplying by $v$ gives the power above.)

---

## Impedance Matching: Reflection and Transmission

When a wave meets a boundary between media with impedances $Z_1$ and $Z_2$ (at normal incidence), part is reflected and part transmitted. The fractions of the **intensity** reflected and transmitted are

$$
R_I = \left(\frac{Z_2 - Z_1}{Z_2 + Z_1}\right)^2 \qquad T_I = \frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}
$$

and $R_I + T_I = 1$, because energy is conserved. When $Z_1 = Z_2$ (matched impedances) nothing is reflected; the bigger the mismatch, the more is reflected.

The **amplitude** reflection coefficient is $r = \dfrac{Z_2 - Z_1}{Z_2 + Z_1}$, so $R_I = r^2$. A negative $r$ means the reflected wave is inverted, as when a pulse on a light string reflects from a heavy one.

### Applications

1. **Acoustics**: horns on musical instruments and loudspeakers match the impedance of the vibrating source to the air; soft materials in concert halls absorb sound.
2. **Medical ultrasound**: gel removes the air gap between the probe and the skin, because air and tissue are badly mismatched.
3. **Electronics**: cables, antennas and amplifiers are matched so that signals are not reflected back and power transfer is maximized.

---

## Practical Formulas

### Sound intensity level

The decibel scale compares an intensity with the threshold of hearing, $I_0 = 10^{-12}\ \text{W/m}^2$:

$$
\beta = 10\log_{10}\left(\frac{I}{I_0}\right)\ \text{dB}
$$

### Maximum power transfer

Power transfers best from a source to a load when their impedances are matched:

$$
Z_{load} = Z_{source}
$$

### Standing wave ratio (SWR)

When a wave partly reflects (for example in a transmission line), the incident and reflected waves form a partial standing wave. The ratio of maximum to minimum amplitude uses the amplitude coefficient $r$:

$$
\text{SWR} = \frac{1 + \lvert r \rvert}{1 - \lvert r \rvert}
$$

A perfectly matched line has $r = 0$ and SWR = 1.

---

## Common Misconceptions

1. **"Intensity is proportional to amplitude."** It is proportional to amplitude squared.
2. **"Impedance is only an electrical idea."** Every medium that carries waves has an impedance; electrical impedance is one example.
3. **"A wave entering a denser medium always transmits less."** What matters is the impedance mismatch, not the density alone.

---

## Worked Examples

### Example 1: Sound from air into water
Air has $\rho = 1.2\ \text{kg/m}^3$ and $c = 343\ \text{m/s}$; water has $\rho = 1000\ \text{kg/m}^3$ and $c = 1480\ \text{m/s}$. What fraction of the sound intensity enters the water?

$$
Z_{air} = (1.2)(343) \approx 412\ \text{kg}/(\text{m}^2\cdot\text{s}) \qquad Z_{water} = (1000)(1480) = 1.48 \times 10^6\ \text{kg}/(\text{m}^2\cdot\text{s})
$$

$$
T_I = \frac{4(412)(1.48 \times 10^6)}{(412 + 1.48 \times 10^6)^2} \approx 1.1 \times 10^{-3}
$$

Only about 0.11% is transmitted; 99.9% is reflected. That is why sounds from above the water are hard to hear when you are under it.

### Example 2: A loudspeaker
A small loudspeaker radiates 10 W of sound equally in all directions. Find the intensity and the sound level 5.0 m away.

$$
I = \frac{10}{4\pi(5.0)^2} \approx 0.032\ \text{W/m}^2 \qquad \beta = 10\log_{10}\left(\frac{0.032}{10^{-12}}\right) \approx 105\ \text{dB}
$$

### Example 3: Power along a string
A string with $\mu = 0.010\ \text{kg/m}$ is under 100 N of tension. A 50 Hz wave of amplitude 5.0 mm travels along it. What average power does it carry?

$$
Z = \sqrt{(0.010)(100)} = 1.0\ \text{kg/s} \qquad P_{avg} = \frac{1}{2}(1.0)(2\pi \times 50)^2(0.0050)^2 \approx 1.2\ \text{W}
$$

### Example 4: Sunlight
Sunlight reaching the ground has an intensity of about $1000\ \text{W/m}^2$. What is the RMS electric field?

$$
E_{rms} = \sqrt{I Z_0} = \sqrt{(1000)(377)} \approx 610\ \text{V/m}
$$

---

## Try Out Questions

### Q1: You move from 2.0 m to 4.0 m away from a point source of sound. By how much do the intensity and the sound level change?
**A1**: The intensity falls to a quarter. The sound level drops by $10\log_{10}4 \approx 6.0\ \text{dB}$.

### Q2: The amplitude of a wave on a string is tripled while the frequency stays the same. By what factor does the power change?
**A2**: Power is proportional to $A^2$, so it increases by a factor of 9.

### Q3: Two strings with the same impedance are joined. What fraction of a wave's energy is reflected at the joint?
**A3**: None: with $Z_1 = Z_2$, $R_I = 0$, and the whole wave passes through.

### Q4: Why does an ultrasound scan need gel between the probe and the skin?
**A4**: Without gel there is a thin layer of air. Air's impedance is thousands of times smaller than tissue's, so almost all the ultrasound would reflect at the air layer. The gel's impedance is close to that of tissue, so most of the energy enters the body.

---

[← Back to Waves and Oscillations](/content/waves-and-oscillations)
