[← Back to Classical Mechanics](/classical-mechanics)

# Rotational Motion: Section Overview

## Introduction

Everything you learned about straight-line motion has a rotational twin: angle for position, torque for force, rotational inertia for mass and angular momentum for momentum. This section covers AP Physics 1 Unit 5, Torque and Rotational Dynamics (10–15% of the exam), and Unit 6, Energy and Momentum of Rotating Systems (5–8%). This page summarizes the section and links to the detailed notes.

---

## What This Section Covers

| Note | What you will learn |
|---|---|
| [Angular Kinematics](/classical-mechanics/rotational-motion/angular-kinematics) | Angular position, velocity and acceleration |
| [Rotational Kinematics](/classical-mechanics/rotational-motion/rotational-kinematics) | The constant angular acceleration equations, and linking angular and linear motion |
| [Rotational Dynamics](/classical-mechanics/rotational-motion/rotational-dynamics) | Torque, rotational inertia, and Newton's second law for rotation |
| [Rolling Motion](/classical-mechanics/rotational-motion/rolling-motion) | Rolling without slipping and the energy of rolling objects |

Related: the [AP Physics 1 Unit 5 study guide](/ap-physics-1/unit-5-torque-and-rotational-dynamics) and the [Unit 6 study guide](/ap-physics-1/unit-6-energy-and-momentum-of-rotating-systems).

---

## Linear and Rotational Quantities

| Linear | Rotational | Link for a point at radius $r$ |
|---|---|---|
| Position $x$ (m) | Angle $\theta$ (rad) | $s = r\theta$ |
| Velocity $v$ (m/s) | Angular velocity $\omega$ (rad/s) | $v = r\omega$ |
| Acceleration $a$ (m/s²) | Angular acceleration $\alpha$ (rad/s²) | $a_t = r\alpha$ |
| Mass $m$ | Rotational inertia $I$ | $I = \sum m r^2$ |
| Force $F$ | Torque $\tau$ | $\tau = r F \sin\theta$ |
| $\sum F = m a$ | $\sum \tau = I \alpha$ | |
| $K = \frac{1}{2} m v^2$ | $K = \frac{1}{2} I \omega^2$ | |
| $p = m v$ | $L = I \omega$ | |

With constant angular acceleration, the kinematics equations carry over directly, for example $\omega = \omega_0 + \alpha t$ and $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$.

---

## Torque and Rotational Inertia

**Torque** measures how effectively a force turns an object about an axis. With $r$ the distance from the axis to where the force acts and $\theta$ the angle between $\vec{r}$ and $\vec{F}$:

$$
\tau = r F \sin\theta
$$

Torque is measured in $\text{N}\cdot\text{m}$. A force through the axis, or along the line from the axis, produces no torque.

**Rotational inertia** depends on how mass is distributed about the axis: mass farther from the axis counts more.

| Object (mass $M$) | Axis | $I$ |
|---|---|---|
| Point mass at distance $r$ | | $M r^2$ |
| Thin hoop, radius $R$ | Center | $M R^2$ |
| Solid disk or cylinder, radius $R$ | Center | $\frac{1}{2} M R^2$ |
| Solid sphere, radius $R$ | Center | $\frac{2}{5} M R^2$ |
| Thin rod, length $L$ | Center | $\frac{1}{12} M L^2$ |
| Thin rod, length $L$ | One end | $\frac{1}{3} M L^2$ |

For an axis parallel to one through the center of mass and a distance $d$ from it, $I = I_{cm} + M d^2$.

An object is in **equilibrium** when both $\sum \vec{F} = 0$ and $\sum \tau = 0$ about any axis.

---

## Energy and Angular Momentum

A rotating object has rotational kinetic energy $\frac{1}{2} I \omega^2$. An object **rolling without slipping** has $v_{cm} = R\omega$, and its kinetic energy is shared between translation and rotation:

$$
K = \frac{1}{2} M v_{cm}^2 + \frac{1}{2} I_{cm} \omega^2
$$

**Angular momentum** is $L = I\omega$. A net external torque changes it ($\tau \Delta t = \Delta L$). If the net external torque is zero, angular momentum is conserved: $I_i \omega_i = I_f \omega_f$.

---

## Common Misconceptions

1. **"Torque only depends on the size of the force."** Where and in which direction the force acts matter just as much.
2. **"Rotational inertia is just mass."** The same mass spread farther from the axis has a larger $I$.
3. **"A skater who pulls in her arms keeps the same kinetic energy."** Angular momentum is conserved; kinetic energy increases, because she does work pulling her arms in.
4. **"All round objects roll down a ramp at the same rate."** The object with the smallest $I / (M R^2)$ puts the least energy into rotation and wins.

---

## Worked Examples

### Example 1: Spinning up a wheel
A wheel starts from rest with a constant angular acceleration of $2.0\ \text{rad/s}^2$. Find its angular velocity and the angle turned after 5.0 s.

$$
\omega = \alpha t = (2.0)(5.0) = 10\ \text{rad/s} \qquad \theta = \frac{1}{2}\alpha t^2 = \frac{1}{2}(2.0)(5.0)^2 = 25\ \text{rad}
$$

### Example 2: Balancing a seesaw
A 30 kg child sits 2.0 m from the pivot of a seesaw. Where must a 40 kg child sit on the other side to balance it?

Equal and opposite torques about the pivot:

$$
(30)(9.8)(2.0) = (40)(9.8)\,d \quad\Rightarrow\quad d = 1.5\ \text{m}
$$

### Example 3: Pulling a rope wound on a disk
A rope is wound around a solid disk (mass 2.0 kg, radius 0.20 m) on a fixed, frictionless axle. A 4.0 N pull is applied tangentially. Find the angular acceleration.

$$
I = \frac{1}{2} M R^2 = \frac{1}{2}(2.0)(0.20)^2 = 0.040\ \text{kg}\cdot\text{m}^2 \qquad \tau = R F = (0.20)(4.0) = 0.80\ \text{N}\cdot\text{m}
$$

$$
\alpha = \frac{\tau}{I} = \frac{0.80}{0.040} = 20\ \text{rad/s}^2
$$

### Example 4: Spinning skater
A skater spins at 2.0 rev/s with rotational inertia $3.0\ \text{kg}\cdot\text{m}^2$, then pulls her arms in to $1.0\ \text{kg}\cdot\text{m}^2$. Find her new rate of spin.

$$
I_i \omega_i = I_f \omega_f \quad\Rightarrow\quad \omega_f = \frac{(3.0)(2.0)}{1.0} = 6.0\ \text{rev/s}
$$

Her kinetic energy $\frac{L^2}{2I}$ triples, because $I$ falls to a third while $L$ stays the same.

### Example 5: Ball rolling down a ramp
A solid ball rolls without slipping from rest down a ramp, dropping a height of 1.0 m. How fast is it moving at the bottom?

With $I = \frac{2}{5} M R^2$ and $\omega = v/R$:

$$
M g h = \frac{1}{2} M v^2 + \frac{1}{2}\left(\frac{2}{5} M R^2\right)\left(\frac{v}{R}\right)^2 = \frac{7}{10} M v^2
$$

$$
v = \sqrt{\frac{10 g h}{7}} = \sqrt{\frac{10(9.8)(1.0)}{7}} \approx 3.7\ \text{m/s}
$$

A block sliding down a frictionless ramp would reach $\sqrt{2 g h} \approx 4.4\ \text{m/s}$, because none of its energy goes into rotation.

---

## Try Out Questions

### Q1: A hoop and a solid disk of the same mass and radius roll from rest down the same ramp. Which reaches the bottom first?
**A1**: The disk. It has the smaller $I/(MR^2)$ ($\frac{1}{2}$ against 1), so less of its energy goes into rotation and it moves faster at every height.

### Q2: You push with 20 N on the end of a 0.30 m wrench. What torque do you produce if you push perpendicular to the wrench, and if you push at 30° to it?
**A2**: Perpendicular: $\tau = (0.30)(20) = 6.0\ \text{N}\cdot\text{m}$. At 30°: $\tau = (0.30)(20)\sin 30^\circ = 3.0\ \text{N}\cdot\text{m}$.

### Q3: Convert 120 revolutions per minute to radians per second.
**A3**: $\omega = \dfrac{120 \times 2\pi}{60} = 4\pi \approx 12.6\ \text{rad/s}$.

### Q4: A uniform rod (mass 3.0 kg, length 2.0 m) is pivoted at one end, held horizontal, and released. What is its angular acceleration just after release?
**A4**: Gravity acts at the center, 1.0 m from the pivot: $\tau = (3.0)(9.8)(1.0) = 29.4\ \text{N}\cdot\text{m}$. With $I = \frac{1}{3}(3.0)(2.0)^2 = 4.0\ \text{kg}\cdot\text{m}^2$, $\alpha = 29.4 / 4.0 \approx 7.4\ \text{rad/s}^2$.

### Q5: A solid disk with $I = 0.50\ \text{kg}\cdot\text{m}^2$ spins at 4.0 rad/s. What is its rotational kinetic energy?
**A5**: $K = \frac{1}{2} I \omega^2 = \frac{1}{2}(0.50)(4.0)^2 = 4.0\ \text{J}$.

---

[← Back to Classical Mechanics](/classical-mechanics)
