[← Back to Classical Mechanics](/classical-mechanics)

# Systems of Particles: Momentum and Collisions Overview

## Introduction

Collisions and explosions happen too quickly to follow force by force, but one quantity survives them unchanged: the total momentum of the system. This section matches AP Physics 1 Unit 4, Linear Momentum (10–15% of the exam). This page summarizes the section and links to the detailed notes.

---

## What This Section Covers

| Note | What you will learn |
|---|---|
| [Center of Mass](/classical-mechanics/systems-of-particles/center-of-mass) | Locating the center of mass and how it moves |
| [Momentum](/classical-mechanics/systems-of-particles/momentum) | Momentum, impulse, and conservation of momentum |
| [Collisions](/classical-mechanics/systems-of-particles/collisions) | Elastic and inelastic collisions in one and two dimensions |

Related: the [conservation laws simulation](/simulations/conservation-laws) and the [AP Physics 1 Unit 4 study guide](/ap-physics-1/unit-4-linear-momentum).

---

## Center of Mass

For objects along a line, the center of mass is the mass-weighted average position:

$$
x_{cm} = \frac{m_1 x_1 + m_2 x_2 + \dots}{m_1 + m_2 + \dots}
$$

A system moves as if all its mass were at the center of mass and all external forces acted there. If the net external force is zero, the center of mass keeps a constant velocity, even while the parts of the system push on each other.

---

## Momentum and Impulse

**Momentum** is mass times velocity. It is a vector:

$$
\vec{p} = m \vec{v}
$$

**Impulse** is the change in momentum produced by a force acting over a time interval:

$$
\vec{J} = \vec{F}_{avg} \Delta t = \Delta \vec{p}
$$

For a force that varies, the impulse is the **area under the force–time graph**. Impulse and momentum have the same units: $\text{kg}\cdot\text{m/s}$, which equals $\text{N}\cdot\text{s}$.

The same change in momentum can come from a large force over a short time or a small force over a long time. Air bags, crumple zones and bending your knees when you land all lengthen $\Delta t$ to reduce the force.

---

## Conservation of Momentum

If the net external force on a system is zero, its total momentum stays constant:

$$
\sum \vec{p}_i = \sum \vec{p}_f
$$

The forces between the objects in the system are internal third-law pairs, so they change individual momenta but not the total. In two dimensions, apply conservation separately to the $x$ and $y$ components.

---

## Types of Collisions

| Type | Momentum | Kinetic energy | Example |
|---|---|---|---|
| Elastic | Conserved | Conserved | Billiard balls (approximately), gas molecules |
| Inelastic | Conserved | Not conserved (some becomes thermal energy or deformation) | A car crash |
| Perfectly inelastic | Conserved | Largest possible loss | Objects that stick together |

An explosion runs a perfectly inelastic collision in reverse: the total momentum stays the same while kinetic energy increases (it comes from stored chemical or elastic energy).

---

## Common Misconceptions

1. **"Kinetic energy is conserved in every collision."** Momentum is conserved whenever the net external force is negligible; kinetic energy only in elastic collisions.
2. **"Momentum is conserved for a falling ball."** Not for the ball alone: gravity is an external force. It is conserved for the ball–Earth system.
3. **"A bigger force always means a bigger impulse."** Impulse depends on both force and time.
4. **"Momentum is a scalar."** Signs matter: a ball that bounces back has a larger change in momentum than one that stops.

---

## Worked Examples

### Example 1: Center of mass
A 2.0 kg mass sits at $x = 0$ and a 3.0 kg mass sits at $x = 1.0\ \text{m}$. Where is the center of mass?

$$
x_{cm} = \frac{(2.0)(0) + (3.0)(1.0)}{2.0 + 3.0} = 0.60\ \text{m}
$$

It is closer to the heavier mass, as expected.

### Example 2: Bat and ball
A 0.15 kg ball moving at 40 m/s is hit straight back at 50 m/s. The bat is in contact with the ball for 1.0 ms. Find the impulse and the average force.

Taking the ball's final direction as positive:

$$
\Delta p = m(v_f - v_i) = 0.15(50 - (-40)) = 13.5\ \text{kg}\cdot\text{m/s}
$$

$$
F_{avg} = \frac{\Delta p}{\Delta t} = \frac{13.5}{1.0 \times 10^{-3}} = 1.35 \times 10^4\ \text{N}
$$

### Example 3: Cars that stick together
A 1500 kg car moving at 20 m/s hits a stationary 1000 kg car, and they lock together. Find their common speed and the kinetic energy lost.

$$
v_f = \frac{(1500)(20)}{1500 + 1000} = 12\ \text{m/s}
$$

$$
K_i = \frac{1}{2}(1500)(20)^2 = 3.0 \times 10^5\ \text{J} \qquad K_f = \frac{1}{2}(2500)(12)^2 = 1.8 \times 10^5\ \text{J}
$$

So $1.2 \times 10^5\ \text{J}$ (40%) of the kinetic energy is converted into thermal energy, sound and deformation.

### Example 4: Rifle recoil
A 4.0 kg rifle fires a 0.010 kg bullet at 400 m/s. Find the rifle's recoil velocity.

The system starts at rest, so the total momentum stays zero:

$$
v_{rifle} = -\frac{m_b v_b}{m_r} = -\frac{(0.010)(400)}{4.0} = -1.0\ \text{m/s}
$$

The negative sign means the rifle moves opposite to the bullet.

---

## Try Out Questions

### Q1: A 2.0 kg cart moving at 3.0 m/s collides with and sticks to a 1.0 kg cart at rest. What is their speed afterward?
**A1**: $v_f = \dfrac{(2.0)(3.0)}{3.0} = 2.0\ \text{m/s}$.

### Q2: A force–time graph is a triangle that peaks at 600 N and lasts 0.020 s. What impulse does the force deliver?
**A2**: The area of the triangle: $J = \frac{1}{2}(600)(0.020) = 6.0\ \text{N}\cdot\text{s}$.

### Q3: A 1.0 kg ball moving at 4.0 m/s hits an identical ball at rest head-on. Afterward, the first ball stops and the second moves at 4.0 m/s. Was the collision elastic?
**A3**: Yes. Momentum is $4.0\ \text{kg}\cdot\text{m/s}$ before and after, and kinetic energy is 8.0 J before and after. In a head-on elastic collision between equal masses, the velocities are exchanged.

### Q4: Why does landing on a mat hurt less than landing on concrete?
**A4**: Your change in momentum is the same either way. The mat makes the stop take longer, so the average force $F = \Delta p / \Delta t$ is smaller.

### Q5: Two skaters at rest push off each other. The 60 kg skater moves away at 2.0 m/s. How fast does the 40 kg skater move?
**A5**: Total momentum stays zero: $(60)(2.0) = (40)v$, so $v = 3.0\ \text{m/s}$ in the opposite direction.

---

[← Back to Classical Mechanics](/classical-mechanics)
