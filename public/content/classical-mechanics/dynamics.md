[← Back to Classical Mechanics](/classical-mechanics)

# Dynamics: Forces and Newton's Laws

## Introduction

Dynamics explains *why* objects move the way they do: forces change motion. It corresponds to AP Physics 1 Unit 2, Force and Translational Dynamics, one of the two most heavily weighted units (18–23% of the exam). This page summarizes the section and links to the detailed notes.

---

## What This Section Covers

| Note | What you will learn |
|---|---|
| [Newton's Laws of Motion](/classical-mechanics/dynamics/newtons-laws) | Inertia, $\sum \vec{F} = m\vec{a}$, and action–reaction pairs |
| [Forces](/classical-mechanics/dynamics/forces) | Gravity, normal force, tension, friction and spring forces |
| [Applications of Newton's Laws](/classical-mechanics/dynamics/applications-newtons-laws) | Inclines, pulleys, connected objects and circular motion |

Related: the [Newton's Laws simulation](/simulations/newtonian-mechanics) and the [AP Physics 1 Unit 2 study guide](/ap-physics-1/unit-2-force-and-translational-dynamics).

---

## Systems and Forces
A **force** is a push or pull from an interaction between two objects. It is a vector, measured in newtons ($1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$).

Before applying Newton's laws, choose a **system** (the object or group of objects you are analyzing). Forces from outside the system are external; forces between parts of the system are internal and cancel in pairs. A system can be modeled as a single object located at its **center of mass**.

---

## Newton's Three Laws

1. **First law (inertia):** if the net external force on a system is zero, its velocity stays constant (it stays at rest or keeps moving in a straight line at constant speed).
2. **Second law:** the acceleration of a system is proportional to the net external force and in the same direction:

$$
\vec{a} = \frac{\sum \vec{F}}{m}
$$

3. **Third law:** if object A exerts a force on object B, then B exerts a force on A that is equal in magnitude and opposite in direction. The two forces act on **different** objects, so they never cancel each other.

---

## Common Forces

| Force | Expression | Notes |
|---|---|---|
| Weight (gravitational force near Earth) | $F_g = m g$ | Points down; $g \approx 9.8\ \text{m/s}^2$ |
| Normal force | $F_N$ | Perpendicular to the surface; found from Newton's second law, **not** always equal to $mg$ |
| Tension | $F_T$ | Pulls along a rope or string; the same throughout an ideal (massless) rope |
| Static friction | $f_s \le \mu_s F_N$ | Takes whatever value (up to the maximum) is needed to prevent slipping |
| Kinetic friction | $f_k = \mu_k F_N$ | Opposes the sliding; usually $\mu_k < \mu_s$ |
| Spring force (Hooke's law) | $F_s = -k\Delta x$ | Restoring: points opposite the stretch or compression |
| Universal gravitation | $F_g = \dfrac{G m_1 m_2}{r^2}$ | $G = 6.67 \times 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$ |

Near a planet of mass $M$ and at distance $r$ from its center, the gravitational field is $g = \dfrac{G M}{r^2}$.

---

## Solving Dynamics Problems
1. **Choose the system** and draw a **free-body diagram**: one arrow for each force, starting at the object.
2. **Choose axes.** On an incline, tilt them so one axis lies along the slope.
3. **Write Newton's second law for each axis:** $\sum F_x = m a_x$ and $\sum F_y = m a_y$.
4. **Solve,** then check units, signs, and whether the answer is reasonable.

---

## Circular Motion
An object moving in a circle of radius $r$ at constant speed $v$ accelerates toward the center:

$$
a_c = \frac{v^2}{r}
$$

The net force toward the center must be $\sum F_c = \dfrac{m v^2}{r}$. "Centripetal force" is not a new kind of force: it is the name for the net inward force supplied by tension, friction, gravity, the normal force, or a combination of them.

---

## Common Misconceptions
1. **"Moving objects need a net force to keep moving."** A net force changes velocity; constant velocity needs zero net force.
2. **"The normal force always equals $mg$."** On an incline $F_N = mg\cos\theta$, and in an accelerating elevator $F_N = m(g + a)$ (taking up as positive).
3. **"Weight and the normal force are a third-law pair."** Both act on the same object, so they cannot be. The pair to Earth's pull on you is your pull on Earth.
4. **"Static friction always equals $\mu_s F_N$."** That is only its maximum value.

---

## Worked Examples

### Example 1: Frictionless incline
A block slides down a frictionless ramp inclined at $30^\circ$. Find its acceleration.

Along the slope, the only force component is $mg\sin\theta$, so

$$
a = g\sin\theta = (9.8)(\sin 30^\circ) = 4.9\ \text{m/s}^2
$$

### Example 2: Pulling against friction
A 5.0 kg box is pulled across a level floor by a 30 N horizontal force. The coefficient of kinetic friction is 0.20. Find the acceleration.

$$
F_N = mg = (5.0)(9.8) = 49\ \text{N} \qquad f_k = \mu_k F_N = (0.20)(49) = 9.8\ \text{N}
$$

$$
a = \frac{30 - 9.8}{5.0} \approx 4.0\ \text{m/s}^2
$$

### Example 3: Elevator
A 60 kg person stands on a scale in an elevator that accelerates upward at $2.0\ \text{m/s}^2$. What does the scale read?

$$
F_N - mg = ma \quad\Rightarrow\quad F_N = m(g + a) = 60(9.8 + 2.0) = 708\ \text{N}
$$

The scale reads about 710 N, more than the person's weight of 588 N.

### Example 4: Atwood machine
Masses of 3.0 kg and 2.0 kg hang from the two ends of a light string over an ideal pulley. Find the acceleration and the tension.

Treating both masses as one system, the net external force is the difference in their weights:

$$
a = \frac{(m_1 - m_2) g}{m_1 + m_2} = \frac{(3.0 - 2.0)(9.8)}{5.0} = 1.96\ \text{m/s}^2
$$

For the 2.0 kg mass (moving up): $F_T - m_2 g = m_2 a$, so $F_T = 2.0(9.8 + 1.96) \approx 23.5\ \text{N}$.

### Example 5: Car on a flat curve
How fast can a car take a flat curve of radius 50 m if the coefficient of static friction is 0.80?

Static friction supplies the centripetal force: $\mu_s m g = \dfrac{m v^2}{r}$, so

$$
v_{max} = \sqrt{\mu_s g r} = \sqrt{(0.80)(9.8)(50)} \approx 20\ \text{m/s}
$$

The mass cancels, so the answer is the same for a car or a truck.

---

## Try Out Questions

### Q1: A 1200 kg car brakes uniformly from 20 m/s to rest in 4.0 s. What is the magnitude of the net force on it?
**A1**: $a = \Delta v / \Delta t = -20 / 4.0 = -5.0\ \text{m/s}^2$, so $|\sum F| = m|a| = (1200)(5.0) = 6000\ \text{N}$.

### Q2: A 10 kg crate rests on a floor with $\mu_s = 0.50$ and $\mu_k = 0.30$. You push horizontally with 40 N. Does it move, and what is the friction force?
**A2**: The maximum static friction is $\mu_s m g = (0.50)(10)(9.8) = 49\ \text{N}$. Since 40 N is less than that, the crate stays at rest and static friction is exactly 40 N.

### Q3: A spring with $k = 200\ \text{N/m}$ is stretched 0.15 m. How large is the spring force?
**A3**: $|F_s| = k|\Delta x| = (200)(0.15) = 30\ \text{N}$, directed back toward the unstretched position.

### Q4: What is the gravitational field strength at a height above Earth's surface equal to Earth's radius?
**A4**: The distance from Earth's center doubles, so $g$ falls by a factor of $2^2 = 4$: $g = 9.8 / 4 \approx 2.5\ \text{m/s}^2$.

### Q5: A ball on a 0.80 m string is swung in a vertical circle. What is the minimum speed at the top for the string to stay taut?
**A5**: At the minimum speed the tension is zero and gravity alone provides the centripetal force: $mg = \dfrac{m v^2}{r}$, so $v = \sqrt{g r} = \sqrt{(9.8)(0.80)} = 2.8\ \text{m/s}$.

---

[← Back to Classical Mechanics](/classical-mechanics)
