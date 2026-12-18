[← Back to Classical Mechanics](/classical-mechanics)

# Fluid Mechanics: Section Overview

## Introduction

Liquids and gases flow, so instead of tracking individual objects we describe them with density, pressure and flow rate. This section matches AP Physics 1 Unit 8, Fluids (10–15% of the exam). This page summarizes the section and links to the detailed notes.

---

## What This Section Covers

| Note | What you will learn |
|---|---|
| [Fluid Statics](/classical-mechanics/fluid-mechanics/fluid-statics) | Density, pressure at depth, Pascal's principle and buoyancy |
| [Fluid Dynamics](/classical-mechanics/fluid-mechanics/fluid-dynamics) | The continuity equation and Bernoulli's equation |

Related: the [AP Physics 1 Unit 8 study guide](/ap-physics-1/unit-8-fluids).

---

## Density and Pressure

**Density** is mass per unit volume, $\rho = m / V$, in $\text{kg/m}^3$. Water has $\rho \approx 1000\ \text{kg/m}^3$.

**Pressure** is the perpendicular force per unit area, $P = F / A$, measured in pascals ($1\ \text{Pa} = 1\ \text{N/m}^2$). Atmospheric pressure at sea level is about $1.01 \times 10^5\ \text{Pa}$.

In a fluid at rest, pressure increases with depth $h$ below the surface:

$$
P = P_0 + \rho g h
$$

$P$ is the **absolute** pressure; $\rho g h$ alone is the **gauge** pressure (the amount above atmospheric). The pressure depends only on depth, not on the shape of the container.

**Pascal's principle:** a pressure change applied to an enclosed fluid is transmitted to every part of the fluid. A hydraulic lift uses this: $F_1 / A_1 = F_2 / A_2$, so a small force on a small piston supports a large force on a large piston.

---

## Buoyancy

A fluid pushes up on a submerged object with a **buoyant force** equal to the weight of the fluid the object displaces (Archimedes' principle):

$$
F_b = \rho_{fluid} V_{displaced}\, g
$$

The buoyant force exists because the pressure on the bottom of the object is greater than on its top. A floating object displaces its own weight of fluid, so the fraction of it below the surface is $\rho_{object} / \rho_{fluid}$.

---

## Fluids in Motion

For an ideal fluid (incompressible, no viscosity, steady flow), the volume flow rate is the same everywhere along a pipe. This is the **continuity equation**:

$$
A_1 v_1 = A_2 v_2
$$

**Bernoulli's equation** is conservation of energy per unit volume along a streamline:

$$
P_1 + \frac{1}{2}\rho v_1^2 + \rho g y_1 = P_2 + \frac{1}{2}\rho v_2^2 + \rho g y_2
$$

Where a horizontal pipe narrows, the fluid speeds up and its pressure drops. For a hole a depth $h$ below the open surface of a large tank, the outflow speed is $v = \sqrt{2 g h}$ (Torricelli's result), the same speed as an object falling a height $h$.

---

## Common Misconceptions

1. **"Heavy objects sink and light ones float."** It depends on density, not weight: a steel ship floats because it displaces its full weight of water.
2. **"The buoyant force depends on how deep the object is."** For a fully submerged object in a liquid of constant density, it depends only on the volume displaced.
3. **"Pressure is greater in a wide container."** At the same depth in the same liquid, the pressure is the same whatever the container's shape.
4. **"Faster fluid has higher pressure."** In a horizontal pipe, it is the reverse: faster flow means lower pressure.

---

## Worked Examples

### Example 1: Pressure under water
Find the gauge and absolute pressure 10 m below the surface of a freshwater lake.

$$
P_{gauge} = \rho g h = (1000)(9.8)(10) = 9.8 \times 10^4\ \text{Pa}
$$

$$
P = P_0 + \rho g h \approx 1.01 \times 10^5 + 0.98 \times 10^5 \approx 2.0 \times 10^5\ \text{Pa}
$$

That is about twice atmospheric pressure.

### Example 2: Hydraulic lift
A hydraulic lift has a small piston of area $0.010\ \text{m}^2$ and a large piston of area $0.50\ \text{m}^2$. What force on the small piston supports a 1500 kg car?

$$
F_1 = F_2 \frac{A_1}{A_2} = (1500)(9.8)\left(\frac{0.010}{0.50}\right) = 294\ \text{N}
$$

The small piston must move 50 times farther than the car rises, so the work done is the same.

### Example 3: Floating ice
Ice has a density of $917\ \text{kg/m}^3$. What fraction of an ice cube floats below the surface of fresh water?

$$
\frac{\rho_{ice}}{\rho_{water}} = \frac{917}{1000} \approx 0.92
$$

About 92% of the ice is below the surface.

### Example 4: Narrowing hose
Water flows at 2.0 m/s through a hose. The nozzle has a quarter of the hose's cross-sectional area. How fast does water leave the nozzle?

$$
v_2 = v_1 \frac{A_1}{A_2} = (2.0)(4) = 8.0\ \text{m/s}
$$

---

## Try Out Questions

### Q1: A 0.50 kg block with a volume of $2.0 \times 10^{-4}\ \text{m}^3$ is placed in water. Does it float? What is its apparent weight when fully submerged?
**A1**: Fully submerged, $F_b = (1000)(2.0 \times 10^{-4})(9.8) = 1.96\ \text{N}$, less than its weight of $(0.50)(9.8) = 4.9\ \text{N}$, so it sinks. Its apparent weight is $4.9 - 1.96 \approx 2.9\ \text{N}$. (Its density is $2500\ \text{kg/m}^3$, more than water's.)

### Q2: Water in a horizontal pipe speeds up from 1.0 m/s to 3.0 m/s. By how much does the pressure drop?
**A2**: $\Delta P = \frac{1}{2}\rho(v_2^2 - v_1^2) = \frac{1}{2}(1000)(3.0^2 - 1.0^2) = 4000\ \text{Pa}$.

### Q3: Water leaks from a small hole 0.80 m below the surface of a large open tank. How fast does it come out?
**A3**: $v = \sqrt{2 g h} = \sqrt{2(9.8)(0.80)} \approx 4.0\ \text{m/s}$.

### Q4: Why does a dam need to be thicker at the bottom than at the top?
**A4**: The water pressure on the dam increases with depth ($P = P_0 + \rho g h$), so the force per unit area is largest at the bottom.

---

[← Back to Classical Mechanics](/classical-mechanics)
