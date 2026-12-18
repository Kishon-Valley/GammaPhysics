[← Back to Classical Mechanics](/classical-mechanics)

# Gravitation: Section Overview

## Introduction

The force that makes an apple fall also keeps the Moon in orbit. Newton's law of universal gravitation links the two, and with it you can predict the speed and period of any satellite. In AP Physics 1, gravitational force and fields appear in Unit 2, Force and Translational Dynamics, and orbits in Unit 6, Energy and Momentum of Rotating Systems. This page summarizes the section and links to the detailed notes.

---

## What This Section Covers

| Note | What you will learn |
|---|---|
| [Newton's Law of Universal Gravitation](/classical-mechanics/gravitation/universal-gravitation) | The inverse-square law, gravitational fields, and $g$ on other planets |
| [Motion of Planets and Satellites](/classical-mechanics/gravitation/planetary-motion) | Circular orbits, Kepler's laws, and orbital energy |

Related: the [AP Physics 1 Unit 2 study guide](/ap-physics-1/unit-2-force-and-translational-dynamics) and the [Unit 6 study guide](/ap-physics-1/unit-6-energy-and-momentum-of-rotating-systems).

---

## Universal Gravitation

Every pair of masses attracts with a force proportional to the product of the masses and inversely proportional to the square of the distance between their centers:

$$
F_g = \frac{G m_1 m_2}{r^2} \qquad G = 6.67 \times 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2
$$

The **gravitational field** of a planet of mass $M$ at distance $r$ from its center is the force per unit mass:

$$
g = \frac{G M}{r^2}
$$

At Earth's surface this gives $g \approx 9.8\ \text{N/kg}$, which is the same as $9.8\ \text{m/s}^2$.

---

## Circular Orbits

For a satellite in a circular orbit, gravity supplies the centripetal force:

$$
\frac{G M m}{r^2} = \frac{m v^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{G M}{r}}
$$

The orbital speed does not depend on the satellite's mass. Using $v = 2\pi r / T$ gives Kepler's third law:

$$
T^2 = \frac{4\pi^2}{G M} r^3
$$

Astronauts in orbit feel weightless because they and their spacecraft are in free fall together, not because gravity is absent: at the height of the International Space Station, $g$ is still about 90% of its surface value.

---

## Gravitational Potential Energy and Kepler's Laws

For two masses a distance $r$ apart, with zero potential energy at infinite separation:

$$
U_G = -\frac{G m_1 m_2}{r}
$$

Near Earth's surface, changes in this energy reduce to $\Delta U = m g \Delta h$. The speed needed to escape a planet from its surface is $v_{esc} = \sqrt{2 G M / R}$.

**Kepler's laws:**
1. Planets move in ellipses with the Sun at one focus.
2. A line from the Sun to a planet sweeps out equal areas in equal times. This is conservation of angular momentum: a planet moves fastest when it is closest to the Sun.
3. $T^2 \propto r^3$ (for ellipses, $r$ is the semi-major axis).

---

## Common Misconceptions

1. **"There is no gravity in space."** Gravity weakens with distance but never reaches zero; orbiting astronauts are in free fall.
2. **"Heavier satellites need to orbit faster."** The orbital speed $\sqrt{GM/r}$ depends only on the planet's mass and the orbit radius.
3. **"Doubling the distance halves the force."** It is an inverse-square law: doubling the distance cuts the force to a quarter.
4. **"The Moon pulls on Earth less than Earth pulls on the Moon."** The forces are a third-law pair and are equal in size; the Moon simply has much less mass, so it accelerates more.

---

## Worked Examples

### Example 1: Two people
Find the gravitational force between a 70 kg person and a 60 kg person standing 1.0 m apart.

$$
F_g = \frac{(6.67 \times 10^{-11})(70)(60)}{(1.0)^2} \approx 2.8 \times 10^{-7}\ \text{N}
$$

That is far too small to notice, which is why gravity only matters when at least one mass is enormous.

### Example 2: Space station orbit
A space station orbits 400 km above Earth's surface. Find its speed and period. (Earth: $M = 5.97 \times 10^{24}\ \text{kg}$, $R = 6.37 \times 10^6\ \text{m}$.)

The orbit radius is $r = 6.37 \times 10^6 + 4.0 \times 10^5 = 6.77 \times 10^6\ \text{m}$.

$$
v = \sqrt{\frac{(6.67 \times 10^{-11})(5.97 \times 10^{24})}{6.77 \times 10^6}} \approx 7.7 \times 10^3\ \text{m/s}
$$

$$
T = \frac{2\pi r}{v} = \frac{2\pi(6.77 \times 10^6)}{7.7 \times 10^3} \approx 5.5 \times 10^3\ \text{s} \approx 92\ \text{min}
$$

### Example 3: Another planet
A planet has twice Earth's mass and twice Earth's radius. What is $g$ at its surface?

$$
g = \frac{G(2M)}{(2R)^2} = \frac{2}{4}\cdot\frac{G M}{R^2} = \frac{9.8}{2} = 4.9\ \text{m/s}^2
$$

---

## Try Out Questions

### Q1: The distance between two objects is tripled. What happens to the gravitational force between them?
**A1**: It falls to $1/3^2 = 1/9$ of its original value.

### Q2: Satellite B orbits at four times the radius of satellite A. How do their periods compare?
**A2**: $T \propto r^{3/2}$, so $T_B = 4^{3/2}\,T_A = 8\,T_A$.

### Q3: Where in its elliptical orbit is a comet moving fastest, and why?
**A3**: At its closest point to the Sun. Gravity exerts no torque about the Sun, so angular momentum $m v r$ is conserved (at the closest and farthest points, where velocity is perpendicular to the radius); a smaller $r$ means a larger $v$.

### Q4: What is the escape speed from Earth's surface?
**A4**: $v_{esc} = \sqrt{\dfrac{2 G M}{R}} = \sqrt{\dfrac{2(6.67 \times 10^{-11})(5.97 \times 10^{24})}{6.37 \times 10^6}} \approx 1.1 \times 10^4\ \text{m/s}$, about 11 km/s.

---

[← Back to Classical Mechanics](/classical-mechanics)
