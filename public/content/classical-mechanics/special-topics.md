[← Back to Classical Mechanics](/classical-mechanics)

# Special Topics in Mechanics: Section Overview

## Introduction

This section goes beyond AP Physics 1 and the WASSCE syllabus. It looks at mechanics from accelerating reference frames and introduces the reformulations of Newton's laws used in university physics. Read it once you are comfortable with forces, energy and momentum. This page summarizes the section and links to the detailed notes.

---

## What This Section Covers

| Note | What you will learn |
|---|---|
| [Non-Inertial Reference Frames](/classical-mechanics/special-topics/non-inertial-frames) | Accelerating and rotating frames, and fictitious forces |
| [Advanced Mechanics](/classical-mechanics/special-topics/advanced-mechanics) | Lagrangian and Hamiltonian mechanics, rigid bodies and chaos |

A longer treatment of accelerating frames is in [non-inertial reference frames](/classical-mechanics/non-inertial-frames/non-inertial-reference-frames).

---

## Non-Inertial Frames

Newton's laws hold in **inertial** frames: frames that are not accelerating. In a frame with acceleration $\vec{a}_{frame}$, objects behave as if an extra **fictitious force** acted on each one:

$$
\vec{F}_{fict} = -m\,\vec{a}_{frame}
$$

It is called fictitious because no object exerts it: it comes from describing motion from an accelerating viewpoint. In a rotating frame with angular velocity $\vec{\omega}$, two fictitious forces appear: the **centrifugal force**, of size $m\omega^2 r$ and directed away from the axis, and the **Coriolis force**, $-2m\,\vec{\omega} \times \vec{v}$, which acts only on objects moving relative to the rotating frame. The Coriolis force sets the direction in which large storm systems rotate.

---

## Lagrangian and Hamiltonian Mechanics

Instead of forces, the **Lagrangian** approach starts from energies. With kinetic energy $T$ and potential energy $V$:

$$
L = T - V
$$

The equation of motion for each coordinate $q$ follows from the Euler–Lagrange equation:

$$
\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}}\right) - \frac{\partial L}{\partial q} = 0
$$

This makes problems with constraints (beads on wires, double pendulums) much easier, because constraint forces never need to be found. The **Hamiltonian** $H$, which for most mechanical systems equals the total energy $T + V$, is the starting point for quantum mechanics.

---

## Worked Examples

### Example 1: Pendulum in an accelerating car
A small mass hangs from the ceiling of a car accelerating forward at $3.0\ \text{m/s}^2$. At what angle does the string hang?

In the car's frame, the mass feels gravity $mg$ downward and a fictitious force $ma$ backward. The string lines up with their resultant:

$$
\tan\theta = \frac{a}{g} = \frac{3.0}{9.8} \quad\Rightarrow\quad \theta \approx 17^\circ
$$

The string tilts backward from the vertical. In the road's (inertial) frame, the same answer comes from the horizontal component of the tension providing the acceleration.

### Example 2: A mass on a spring, the Lagrangian way
For a mass $m$ on a spring of stiffness $k$, $T = \frac{1}{2} m \dot{x}^2$ and $V = \frac{1}{2} k x^2$, so $L = \frac{1}{2} m \dot{x}^2 - \frac{1}{2} k x^2$. The Euler–Lagrange equation gives

$$
m\ddot{x} + k x = 0
$$

which is Newton's second law with $F = -kx$: simple harmonic motion with $\omega = \sqrt{k/m}$.

---

## Try Out Questions

### Q1: You stand on a scale in an elevator accelerating downward at $2.0\ \text{m/s}^2$. Using the elevator's frame, explain why the scale reads less than your weight.
**A1**: In the elevator's frame, a fictitious force $m a$ acts upward (opposite to the frame's downward acceleration). The scale only has to support $m(g - a) = m(9.8 - 2.0)$, so it reads about 80% of your weight.

### Q2: Is the centrifugal force a third-law partner of the centripetal force?
**A2**: No. The centrifugal force exists only in the rotating frame and has no partner, because no object exerts it. In an inertial frame there is no centrifugal force at all; there is only the real net inward force.

---

[← Back to Classical Mechanics](/classical-mechanics)
