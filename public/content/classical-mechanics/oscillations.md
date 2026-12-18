[← Back to Classical Mechanics](/classical-mechanics)

# Oscillations: Section Overview

## Introduction

A mass on a spring, a pendulum, a guitar string and the atoms in a solid all oscillate in the same way when they are disturbed slightly from equilibrium. This section matches AP Physics 1 Unit 7, Oscillations (5–8% of the exam), and prepares you for waves and sound in AP Physics 2. This page summarizes the section and links to the detailed notes.

---

## What This Section Covers

| Note | What you will learn |
|---|---|
| [Simple Harmonic Motion](/classical-mechanics/oscillations/simple-harmonic-motion) | Restoring forces, period and frequency, and position–time graphs |
| [Energy in SHM](/classical-mechanics/oscillations/energy-in-shm) | How energy moves between kinetic and potential forms |
| [Damped Oscillations](/classical-mechanics/oscillations/damped-oscillations) | How friction and drag make oscillations die away |
| [Driven Oscillations and Resonance](/classical-mechanics/oscillations/driven-oscillations) | Forcing an oscillator, and resonance |

Related: the [simple harmonic motion simulation](/simulations/oscillations) and the [AP Physics 1 Unit 7 study guide](/ap-physics-1/unit-7-oscillations).

---

## Simple Harmonic Motion

**Simple harmonic motion (SHM)** happens when the restoring force is proportional to the displacement from equilibrium and points back toward it:

$$
F = -k x
$$

The position then varies sinusoidally with time. Starting from the maximum displacement $A$ (the **amplitude**):

$$
x(t) = A \cos(2\pi f t)
$$

The **period** $T$ is the time for one full cycle, and the **frequency** is $f = 1/T$.

| Oscillator | Period |
|---|---|
| Mass $m$ on a spring of stiffness $k$ | $T = 2\pi\sqrt{\dfrac{m}{k}}$ |
| Simple pendulum of length $L$ (small angles) | $T = 2\pi\sqrt{\dfrac{L}{g}}$ |

The period does **not** depend on the amplitude (for a pendulum, as long as the angle stays small, roughly under 15°). A mass hanging on a vertical spring oscillates with the same period as a horizontal one; gravity only shifts the equilibrium position.

---

## Speed, Acceleration and Energy

- At the ends ($x = \pm A$) the object is momentarily at rest and its acceleration is largest.
- At equilibrium ($x = 0$) the net force and acceleration are zero and the speed is largest.

For a mass on a spring, the total mechanical energy stays constant (without friction) and depends on the amplitude:

$$
E = \frac{1}{2} k A^2 = \frac{1}{2} m v^2 + \frac{1}{2} k x^2
$$

So the maximum speed is $v_{max} = A\sqrt{k/m}$.

---

## Damping and Resonance

Real oscillators lose energy to friction or drag, so the amplitude shrinks over time: this is **damping**. When a periodic force drives an oscillator at a frequency close to its natural frequency, the amplitude grows large: this is **resonance**. It explains a child pushed on a swing, a wine glass shattered by sound, and why engineers design bridges and buildings to avoid it.

---

## Common Misconceptions

1. **"A bigger swing takes longer."** For SHM, the period is independent of amplitude: a larger amplitude means a larger maximum speed.
2. **"The acceleration is zero at the ends because the object stops there."** The velocity is zero at the ends, but the restoring force, and so the acceleration, is at its maximum.
3. **"A heavier pendulum bob swings more slowly."** A pendulum's period depends only on $L$ and $g$, not on the mass.
4. **"Every vibration is simple harmonic."** Only when the restoring force is proportional to displacement. A pendulum at large angles is not exactly SHM.

---

## Worked Examples

### Example 1: Mass on a spring
A 0.50 kg mass oscillates on a spring with $k = 200\ \text{N/m}$. Find the period and frequency.

$$
T = 2\pi\sqrt{\frac{0.50}{200}} = 2\pi(0.050) \approx 0.31\ \text{s} \qquad f = \frac{1}{T} \approx 3.2\ \text{Hz}
$$

### Example 2: Pendulum
Find the period of a 1.0 m pendulum on Earth.

$$
T = 2\pi\sqrt{\frac{1.0}{9.8}} \approx 2.0\ \text{s}
$$

### Example 3: Energy and maximum speed
The mass in Example 1 is pulled 0.10 m from equilibrium and released. Find its total energy and maximum speed.

$$
E = \frac{1}{2}(200)(0.10)^2 = 1.0\ \text{J} \qquad v_{max} = \sqrt{\frac{2E}{m}} = \sqrt{\frac{2(1.0)}{0.50}} = 2.0\ \text{m/s}
$$

### Example 4: Speed partway through
For the same oscillator, how fast is the mass moving when it is 0.050 m from equilibrium?

$$
\frac{1}{2} m v^2 = E - \frac{1}{2} k x^2 = 1.0 - \frac{1}{2}(200)(0.050)^2 = 0.75\ \text{J}
$$

$$
v = \sqrt{\frac{2(0.75)}{0.50}} \approx 1.7\ \text{m/s}
$$

---

## Try Out Questions

### Q1: The mass on a spring is doubled. By what factor does the period change?
**A1**: $T \propto \sqrt{m}$, so the period increases by a factor of $\sqrt{2} \approx 1.41$.

### Q2: The amplitude of a mass–spring oscillator is doubled. What happens to the period and to the total energy?
**A2**: The period is unchanged. The energy $\frac{1}{2} k A^2$ becomes four times larger.

### Q3: A pendulum clock is taken to the Moon, where $g = 1.6\ \text{m/s}^2$. By what factor does its period change?
**A3**: $T \propto 1/\sqrt{g}$, so the period increases by $\sqrt{9.8 / 1.6} \approx 2.5$. The clock runs slow.

### Q4: A 0.20 kg mass hung on a vertical spring stretches it by 0.049 m. What is the period of its vertical oscillations?
**A4**: At equilibrium $k x = m g$, so $k = (0.20)(9.8)/0.049 = 40\ \text{N/m}$. Then $T = 2\pi\sqrt{0.20/40} \approx 0.44\ \text{s}$.

### Q5: Where in the cycle is the kinetic energy of a mass on a spring equal to its potential energy?
**A5**: When $\frac{1}{2} k x^2 = \frac{1}{2} E = \frac{1}{4} k A^2$, so at $x = \pm A/\sqrt{2} \approx \pm 0.71 A$.

---

[← Back to Classical Mechanics](/classical-mechanics)
