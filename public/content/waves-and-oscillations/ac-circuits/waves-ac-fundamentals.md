[← Back to Waves and Oscillations](/content/waves-and-oscillations)

# Electrical Oscillations: LC Circuits, AC and Resonance

## Introduction

A capacitor and an inductor connected together form an oscillator: charge sloshes back and forth between them exactly as a mass bounces on a spring. This page treats alternating current (AC) as an oscillation, using what you know about simple harmonic motion, driven oscillators and resonance. AC circuits are not part of AP Physics 1 or 2, but they are in the WASSCE physics syllabus. For phasors, impedance calculations and power in AC circuits, see [AC fundamentals](/electromagnetism/ac-circuits/ac-fundamentals) in the electromagnetism notes.

---

## The LC Oscillator

Charge a capacitor $C$ and connect it across an inductor $L$:

1. The capacitor discharges and current builds up in the inductor. The inductor opposes the change in current, so the current grows gradually.
2. When the capacitor is empty, the current is at its maximum and all the energy is in the inductor's magnetic field.
3. The inductor keeps the current flowing, charging the capacitor the other way round.
4. The process reverses, and the cycle repeats.

The charge on the capacitor varies like the position of a mass on a spring:

$$
q(t) = Q_0 \cos(\omega t) \qquad \omega = \frac{1}{\sqrt{L C}} \qquad f = \frac{1}{2\pi\sqrt{L C}}
$$

The total energy stays constant (with no resistance), moving between the capacitor and the inductor:

$$
\frac{q^2}{2C} + \frac{1}{2} L I^2 = \frac{Q_0^2}{2C}
$$

---

## The Mechanical Analogy

| Mass on a spring | LC circuit |
|---|---|
| Displacement $x$ | Charge $q$ |
| Velocity $v$ | Current $I$ |
| Mass $m$ (inertia) | Inductance $L$ (opposes changes in current) |
| Spring stiffness $k$ | $1/C$ |
| Elastic energy $\frac{1}{2} k x^2$ | Electric energy $\dfrac{q^2}{2C}$ |
| Kinetic energy $\frac{1}{2} m v^2$ | Magnetic energy $\frac{1}{2} L I^2$ |
| $\omega = \sqrt{k/m}$ | $\omega = 1/\sqrt{L C}$ |
| Friction or drag (damping) | Resistance $R$ |
| Periodic driving force | AC voltage source |

Every result from [simple harmonic motion](/classical-mechanics/oscillations/simple-harmonic-motion), [damped oscillations](/classical-mechanics/oscillations/damped-oscillations) and [driven oscillations](/classical-mechanics/oscillations/driven-oscillations) carries over by swapping the symbols.

---

## Alternating Current as a Driving Force

An AC source produces a voltage that oscillates sinusoidally:

$$
V(t) = V_0 \sin(2\pi f t)
$$

Meters and power ratings use the **root-mean-square** value. For a sinusoid, $V_{rms} = V_0 / \sqrt{2}$: mains electricity of 230 V rms (Ghana and much of West Africa, at 50 Hz) has a peak of about 325 V. In the United States the mains supply is 120 V rms at 60 Hz.

Capacitors and inductors oppose AC by an amount that depends on frequency, called **reactance** (in ohms):

$$
X_L = 2\pi f L \qquad X_C = \frac{1}{2\pi f C}
$$

An inductor resists fast changes, so $X_L$ grows with frequency. A capacitor has more time to charge and block the current at low frequency, so $X_C$ falls as frequency rises.

---

## Resonance in a Series RLC Circuit

In a resistor, inductor and capacitor in series driven by an AC source, the total opposition to current is the **impedance**:

$$
Z = \sqrt{R^2 + (X_L - X_C)^2} \qquad I_0 = \frac{V_0}{Z}
$$

Just as a driven mass on a spring responds most strongly near its natural frequency, the current is largest when $X_L = X_C$. Then $Z = R$, its smallest value, at the **resonant frequency**:

$$
f_0 = \frac{1}{2\pi\sqrt{L C}}
$$

This is the same as the LC circuit's natural frequency. A smaller resistance gives a taller, sharper resonance peak, just as a lightly damped oscillator does. For a series circuit the sharpness is measured by the quality factor $Q = \dfrac{1}{R}\sqrt{\dfrac{L}{C}}$.

![RLC resonance: impedance and phase against frequency](/content/images/electromagnetism/ac-circuits/reactance_impedance/resonance_circuit.svg)

Radio tuners use this: turning the dial changes $C$, so the circuit resonates with one station's frequency and responds weakly to the others.

---

## Common Misconceptions

1. **"The capacitor is empty, so the current must be zero."** It is the other way round: when the charge is zero, the current is at its maximum, just as a mass on a spring moves fastest at equilibrium.
2. **"Inductors and capacitors use up energy like resistors."** Ideal ones only store energy and return it; only resistance turns electrical energy into thermal energy.
3. **"230 V mains never exceeds 230 V."** 230 V is the rms value; the voltage peaks at about 325 V.
4. **"Resonance means the impedance is largest."** In a series RLC circuit, resonance gives the smallest impedance and the largest current.

---

## Worked Examples

### Example 1: An LC oscillator
A 1.0 μF capacitor charged to 10 V is connected across a 10 mH inductor. Find the frequency of oscillation and the maximum current.

$$
\omega = \frac{1}{\sqrt{(10 \times 10^{-3})(1.0 \times 10^{-6})}} = 1.0 \times 10^4\ \text{rad/s} \qquad f = \frac{\omega}{2\pi} \approx 1.6\ \text{kHz}
$$

The energy starts in the capacitor: $U = \frac{1}{2} C V^2 = \frac{1}{2}(1.0 \times 10^{-6})(10)^2 = 5.0 \times 10^{-5}\ \text{J}$. When it is all in the inductor:

$$
\frac{1}{2} L I_{max}^2 = 5.0 \times 10^{-5} \quad\Rightarrow\quad I_{max} = \sqrt{\frac{2(5.0 \times 10^{-5})}{10 \times 10^{-3}}} = 0.10\ \text{A}
$$

### Example 2: Tuning a radio
A radio's tuning circuit has a 100 μH inductor. What capacitance makes it resonate at 1.0 MHz?

$$
C = \frac{1}{4\pi^2 f^2 L} = \frac{1}{4\pi^2 (1.0 \times 10^6)^2 (100 \times 10^{-6})} \approx 2.5 \times 10^{-10}\ \text{F} = 250\ \text{pF}
$$

### Example 3: Driving off resonance
A series circuit has $R = 100\ \Omega$, $L = 50\ \text{mH}$ and $C = 10\ \mu\text{F}$, driven at 120 V rms. Compare the rms current at 60 Hz with the current at resonance.

At 60 Hz: $X_L = 2\pi(60)(0.050) \approx 18.8\ \Omega$ and $X_C = \dfrac{1}{2\pi(60)(10 \times 10^{-6})} \approx 265\ \Omega$, so

$$
Z = \sqrt{100^2 + (18.8 - 265)^2} \approx 266\ \Omega \qquad I_{rms} = \frac{120}{266} \approx 0.45\ \text{A}
$$

At resonance, $f_0 = \dfrac{1}{2\pi\sqrt{(0.050)(10 \times 10^{-6})}} \approx 225\ \text{Hz}$ and $Z = R$, so $I_{rms} = 120 / 100 = 1.2\ \text{A}$: more than twice as large.

---

## Try Out Questions

### Q1: The capacitance in an LC circuit is doubled. What happens to the frequency of oscillation?
**A1**: $f \propto 1/\sqrt{C}$, so it falls by a factor of $\sqrt{2}$ (to about 71% of its value).

### Q2: What is the peak voltage of a 120 V rms supply?
**A2**: $V_0 = \sqrt{2}\,V_{rms} = \sqrt{2}(120) \approx 170\ \text{V}$.

### Q3: The frequency of an AC supply is increased. What happens to the reactance of an inductor and of a capacitor?
**A3**: The inductor's reactance $2\pi f L$ increases; the capacitor's reactance $1/(2\pi f C)$ decreases.

### Q4: In an LC oscillator with no resistance, the maximum charge on the capacitor is $Q_0$. When the charge is $Q_0/2$, what fraction of the energy is in the inductor?
**A4**: The capacitor's energy is proportional to $q^2$, so it holds $(1/2)^2 = 1/4$ of the total. The inductor holds the other $3/4$.

---

## Related

- [AC fundamentals](/electromagnetism/ac-circuits/ac-fundamentals): phasors, impedance, power factor and AC power.
- [Driven oscillations and resonance](/classical-mechanics/oscillations/driven-oscillations): the mechanical version of this page.
- [Waves learning path](/topic/waves): where oscillations fit in the study of waves.
