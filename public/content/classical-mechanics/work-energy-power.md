[← Back to Classical Mechanics](/classical-mechanics)

# Work, Energy and Power: Section Overview

## Introduction

Energy is the most useful bookkeeping tool in mechanics: instead of tracking forces moment by moment, you compare the energy of a system before and after. This section matches AP Physics 1 Unit 3, Work, Energy, and Power, one of the two most heavily weighted units (18–23% of the exam). This page summarizes the section and links to the detailed notes.

---

## What This Section Covers

| Note | What you will learn |
|---|---|
| [Work](/classical-mechanics/work-energy-power/work) | Work done by constant and varying forces, and the work–energy theorem |
| [Energy](/classical-mechanics/work-energy-power/energy) | Kinetic and potential energy, and conservation of mechanical energy |
| [Power](/classical-mechanics/work-energy-power/power) | The rate of doing work, and $P = Fv$ |

Related: the [conservation laws simulation](/simulations/conservation-laws) and the [AP Physics 1 Unit 3 study guide](/ap-physics-1/unit-3-work-energy-and-power).

---

## Work

A force does **work** on an object when the object moves with a component of its displacement along the force. For a constant force $F$ at angle $\theta$ to a displacement $d$:

$$
W = F d \cos\theta
$$

Work is a scalar measured in joules ($1\ \text{J} = 1\ \text{N}\cdot\text{m}$).

- $\theta < 90^\circ$: positive work (the force speeds the object up).
- $\theta = 90^\circ$: zero work. The normal force on a block sliding along a level floor does no work.
- $\theta > 90^\circ$: negative work. Kinetic friction on a sliding block does negative work.

For a force that changes with position, the work is the **area under the force–position graph**.

---

## Kinetic Energy and the Work–Energy Theorem

$$
K = \frac{1}{2} m v^2
$$

The net work done on an object equals its change in kinetic energy:

$$
W_{net} = \Delta K
$$

---

## Potential Energy and Conservation of Energy

Potential energy belongs to a **system** of interacting objects, not to one object alone.

| System | Potential energy |
|---|---|
| Object and Earth, near the surface | $U_g = m g h$ (relative to a chosen zero level) |
| Spring stretched or compressed by $x$ | $U_s = \dfrac{1}{2} k x^2$ |
| Two masses a distance $r$ apart | $U_G = -\dfrac{G m_1 m_2}{r}$ |

If only conservative forces (gravity, ideal springs) do work inside the system and no external work is done, the **mechanical energy** stays constant:

$$
K_i + U_i = K_f + U_f
$$

When friction acts, some mechanical energy becomes thermal energy. Including the work $W_{other}$ done by friction and other non-conservative or external forces:

$$
K_i + U_i + W_{other} = K_f + U_f
$$

---

## Power

Power is the rate at which work is done or energy is transferred, measured in watts ($1\ \text{W} = 1\ \text{J/s}$):

$$
P_{avg} = \frac{W}{\Delta t} = \frac{\Delta E}{\Delta t}
$$

For a constant force along the direction of motion, the instantaneous power is $P = F v$.

---

## Common Misconceptions

1. **"Work is done whenever a force acts."** Holding a heavy box still does no work on it: there is no displacement.
2. **"Work can't be negative."** Any force with a component opposite to the displacement does negative work and removes energy.
3. **"An object has potential energy."** Gravitational potential energy belongs to the object–Earth system. Choose the system before you write the energy equation.
4. **"Power and energy are the same."** A small motor and a large motor can do the same work; the more powerful one does it faster.

---

## Worked Examples

### Example 1: Falling ball
A 2.0 kg ball is dropped from rest 5.0 m above the ground. Ignoring air resistance, how fast is it moving just before it lands?

Mechanical energy of the ball–Earth system is conserved: $m g h = \frac{1}{2} m v^2$, so

$$
v = \sqrt{2 g h} = \sqrt{2(9.8)(5.0)} \approx 9.9\ \text{m/s}
$$

The mass cancels, so any object dropped from 5.0 m lands at the same speed.

### Example 2: Spring launcher
A spring with $k = 400\ \text{N/m}$ is compressed 0.10 m and launches a 0.50 kg block across a frictionless floor. Find the block's speed.

$$
\frac{1}{2} k x^2 = \frac{1}{2}(400)(0.10)^2 = 2.0\ \text{J}
$$

$$
v = \sqrt{\frac{2K}{m}} = \sqrt{\frac{2(2.0)}{0.50}} \approx 2.8\ \text{m/s}
$$

### Example 3: Sliding to a slower speed
A 3.0 kg block slides 4.0 m across a floor with $\mu_k = 0.25$, starting at 6.0 m/s. What is its final speed?

Friction does work $W_f = -\mu_k m g d = -(0.25)(3.0)(9.8)(4.0) = -29.4\ \text{J}$. The initial kinetic energy is $\frac{1}{2}(3.0)(6.0)^2 = 54\ \text{J}$, so

$$
K_f = 54 - 29.4 = 24.6\ \text{J} \qquad v_f = \sqrt{\frac{2(24.6)}{3.0}} \approx 4.0\ \text{m/s}
$$

### Example 4: Average power of a car
A 1000 kg car speeds up from rest to 20 m/s in 8.0 s on a level road. Ignoring friction and air resistance, what average power does the engine deliver?

$$
\Delta K = \frac{1}{2}(1000)(20)^2 = 2.0 \times 10^5\ \text{J} \qquad P_{avg} = \frac{2.0 \times 10^5}{8.0} = 2.5 \times 10^4\ \text{W} = 25\ \text{kW}
$$

---

## Try Out Questions

### Q1: A child pulls a sled 10 m with a 50 N force directed 60° above the horizontal. How much work does the force do?
**A1**: $W = F d \cos\theta = (50)(10)(\cos 60^\circ) = 250\ \text{J}$.

### Q2: A pendulum bob is released from rest 0.20 m above its lowest point. How fast is it moving at the bottom?
**A2**: $v = \sqrt{2 g h} = \sqrt{2(9.8)(0.20)} \approx 2.0\ \text{m/s}$. The string's tension is always perpendicular to the motion, so it does no work.

### Q3: A motor lifts a 200 kg load at a constant 0.50 m/s. What power does it deliver?
**A3**: At constant velocity the lifting force equals the weight, $F = (200)(9.8) = 1960\ \text{N}$, so $P = F v = (1960)(0.50) = 980\ \text{W}$.

### Q4: A satellite moves in a circular orbit at constant speed. How much work does gravity do on it during one orbit?
**A4**: Zero. Gravity points toward the center, perpendicular to the velocity at every instant, so the satellite's kinetic energy does not change.

### Q5: A car's speed doubles. By what factor does its kinetic energy change, and what does that mean for its braking distance with the same braking force?
**A5**: Kinetic energy is proportional to $v^2$, so it quadruples. The friction work needed to stop the car is four times larger, so the braking distance is four times longer.

---

[← Back to Classical Mechanics](/classical-mechanics)
