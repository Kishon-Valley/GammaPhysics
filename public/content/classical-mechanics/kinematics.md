[← Back to Classical Mechanics](/classical-mechanics)

# Kinematics: Describing Motion

## Introduction

Kinematics describes *how* things move (position, velocity and acceleration) without asking *why* they move. It is the first unit of AP Physics 1 (Unit 1, 10–15% of the exam) and the language every later topic uses: forces, energy, momentum and rotation all build on it. This page summarizes the whole section and links to the detailed notes.

---

## What This Section Covers

| Note | What you will learn |
|---|---|
| [Motion in One Dimension](/classical-mechanics/kinematics/motion-one-dimension) | Position, displacement, velocity, acceleration, free fall and motion graphs |
| [Motion in Two and Three Dimensions](/classical-mechanics/kinematics/motion-in-two-three-dimensions) | Vectors and components, projectile motion, relative motion |
| [Circular Motion](/classical-mechanics/kinematics/circular-motion) | Uniform circular motion and centripetal acceleration |

Related: the [Free Fall simulation](/free-fall) and the [AP Physics 1 Unit 1 study guide](/ap-physics-1/unit-1-kinematics).

---

## Key Quantities

### Position and displacement
**Position** $x$ is where an object is relative to a chosen origin. **Displacement** is the change in position:

$$
\Delta x = x_f - x_i
$$

Displacement is a vector (it has a sign or direction). **Distance** is the total path length and is never negative. A runner who completes one lap of a 400 m track has traveled 400 m but has zero displacement.

### Velocity and speed
**Average velocity** is displacement divided by time:

$$
v_{avg} = \frac{\Delta x}{\Delta t}
$$

**Average speed** is distance divided by time. **Instantaneous velocity** is the velocity at one moment; on a position–time graph it is the slope of the tangent line.

### Acceleration
**Average acceleration** is the rate of change of velocity:

$$
a_{avg} = \frac{\Delta v}{\Delta t}
$$

An object speeds up when its velocity and acceleration point the same way, and slows down when they point in opposite directions. The sign of $a$ alone does not tell you whether the object is speeding up.

### Vectors and components
In two dimensions, resolve each vector into perpendicular components. For a velocity of magnitude $v$ at angle $\theta$ above the $+x$ axis:

$$
v_x = v\cos\theta \qquad v_y = v\sin\theta
$$

The $x$ and $y$ motions can then be treated as two separate one-dimensional problems that share the same time $t$.

---

## Equations for Constant Acceleration
These are the kinematics equations on the AP Physics 1 equation sheet. They apply **only when acceleration is constant**:

$$
v_x = v_{x0} + a_x t
$$

$$
x = x_0 + v_{x0} t + \frac{1}{2} a_x t^2
$$

$$
v_x^2 = v_{x0}^2 + 2 a_x (x - x_0)
$$

Choose a positive direction first and keep the signs of every quantity consistent with it.

---

## Reading Motion Graphs

| Graph | Slope gives | Area under the curve gives |
|---|---|---|
| Position vs. time | Velocity | (not used) |
| Velocity vs. time | Acceleration | Displacement |
| Acceleration vs. time | (not used in AP Physics 1) | Change in velocity |

A straight, sloped line on a velocity–time graph means constant acceleration. A curved position–time graph means the velocity is changing.

---

## Free Fall
An object moving only under gravity (air resistance neglected) has a constant downward acceleration of magnitude $g \approx 9.8\ \text{m/s}^2$ near Earth's surface, whether it is moving up, moving down, or momentarily at rest at the top of its path. With up as positive, $a_y = -g$.

---

## Projectile Motion
A projectile launched near Earth's surface (no air resistance) has:
- **Horizontal motion:** constant velocity, $a_x = 0$, so $x = v_{x0} t$.
- **Vertical motion:** constant acceleration $a_y = -g$.

The two motions are independent but last the same time. For a launch and landing at the **same height**, the range is

$$
R = \frac{v_0^2 \sin 2\theta}{g}
$$

which is largest at $\theta = 45^\circ$. This shortcut does not apply when the launch and landing heights differ.

---

## Relative Motion
Velocities add as vectors. If object A moves with velocity $\vec{v}_{AB}$ relative to B, and B moves with $\vec{v}_{BG}$ relative to the ground, then

$$
\vec{v}_{AG} = \vec{v}_{AB} + \vec{v}_{BG}
$$

Example: a passenger walking forward at 1.5 m/s on a train moving at 20 m/s has a velocity of 21.5 m/s relative to the ground.

---

## Common Misconceptions
1. **"Zero velocity means zero acceleration."** At the top of a vertical throw the velocity is zero, but the acceleration is still $9.8\ \text{m/s}^2$ downward.
2. **"Negative acceleration means slowing down."** An object moving in the negative direction with negative acceleration is speeding up.
3. **"A heavier object falls faster."** Without air resistance, all objects fall with the same acceleration $g$.
4. **"A projectile's horizontal velocity changes."** With no air resistance, $v_x$ stays constant for the whole flight; only $v_y$ changes.

---

## Worked Examples

### Example 1: Speeding up
A car moving at 5.0 m/s accelerates at a constant $2.0\ \text{m/s}^2$ for 4.0 s. Find its final velocity and its displacement.

$$
v = v_0 + a t = 5.0 + (2.0)(4.0) = 13\ \text{m/s}
$$

$$
\Delta x = v_0 t + \frac{1}{2} a t^2 = (5.0)(4.0) + \frac{1}{2}(2.0)(4.0)^2 = 20 + 16 = 36\ \text{m}
$$

Check: $v^2 = v_0^2 + 2a\Delta x = 25 + 2(2.0)(36) = 169$, so $v = 13\ \text{m/s}$.

### Example 2: Ball thrown straight up
A ball is thrown upward at 15 m/s. How long does it take to reach the top, and how high does it rise?

At the top $v = 0$. With up as positive and $a = -9.8\ \text{m/s}^2$:

$$
t = \frac{0 - 15}{-9.8} \approx 1.5\ \text{s}
$$

$$
h = \frac{v_0^2}{2g} = \frac{(15)^2}{2(9.8)} \approx 11\ \text{m}
$$

### Example 3: Horizontal launch
A ball rolls off a 20 m high cliff at 8.0 m/s horizontally. How far from the base of the cliff does it land?

Vertical: it starts with $v_{y0} = 0$ and falls 20 m.

$$
t = \sqrt{\frac{2h}{g}} = \sqrt{\frac{2(20)}{9.8}} \approx 2.0\ \text{s}
$$

Horizontal: $x = v_x t = (8.0)(2.02) \approx 16\ \text{m}$.

---

## Try Out Questions

### Q1: A runner completes one 400 m lap in 80 s and finishes where she started. What are her average speed and average velocity?
**A1**: Average speed $= 400\ \text{m} / 80\ \text{s} = 5.0\ \text{m/s}$. Her displacement is zero, so her average velocity is $0$.

### Q2: A velocity–time graph is a straight line from 0 m/s at $t = 0$ to 12 m/s at $t = 4.0$ s. Find the acceleration and the displacement.
**A2**: The acceleration is the slope: $a = 12 / 4.0 = 3.0\ \text{m/s}^2$. The displacement is the area of the triangle: $\Delta x = \frac{1}{2}(4.0)(12) = 24\ \text{m}$.

### Q3: A stone is dropped from rest and falls for 2.0 s. How fast is it moving and how far has it fallen?
**A3**: $v = g t = (9.8)(2.0) = 19.6\ \text{m/s}$, and $d = \frac{1}{2} g t^2 = \frac{1}{2}(9.8)(2.0)^2 = 19.6\ \text{m}$.

### Q4: A ball is launched at 20 m/s at 30° above level ground. Find its time of flight, its range, and its speed at the highest point.
**A4**: $v_x = 20\cos 30^\circ \approx 17.3\ \text{m/s}$ and $v_{y0} = 20\sin 30^\circ = 10\ \text{m/s}$.
Time of flight: $t = \frac{2 v_{y0}}{g} = \frac{2(10)}{9.8} \approx 2.04\ \text{s}$.
Range: $R = v_x t \approx (17.3)(2.04) \approx 35\ \text{m}$ (the same as $\frac{v_0^2 \sin 60^\circ}{g}$).
At the top $v_y = 0$, so the speed is $v_x \approx 17.3\ \text{m/s}$, and the acceleration is still $9.8\ \text{m/s}^2$ downward.

---

[← Back to Classical Mechanics](/classical-mechanics)
