[← Back to Light](/content/light)

# Optical Laws: Reflection, Refraction and Total Internal Reflection

## Introduction

Geometric optics treats light as rays that travel in straight lines until they meet a boundary between two materials. At that boundary, three laws decide what happens: the law of reflection, Snell's law of refraction, and the condition for total internal reflection. Together they explain mirrors, lenses, rainbows, optical fibers and why a straw looks bent in a glass of water. They are the foundation of AP Physics 2 Unit 13, Geometric Optics.

Related notes: [Reflection and Refraction](/light/geometrical/reflection-refraction), [Mirrors and Lenses](/light/geometrical/mirrors-lenses), [Optical Instruments](/light/geometrical/optical-instruments), and the [AP Physics 2 Unit 13 study guide](/ap-physics-2/unit-13-geometric-optics).

---

## Index of Refraction
Light travels at $c = 3.00 \times 10^8\ \text{m/s}$ in a vacuum and more slowly in a material. The **index of refraction** compares the two speeds:

$$
n = \frac{c}{v}
$$

Because $v \le c$, every material has $n \ge 1$.

| Material | Approximate $n$ |
|---|---|
| Vacuum | 1 (exactly) |
| Air | 1.0003 (usually taken as 1.00) |
| Water | 1.33 |
| Typical glass | 1.50 |
| Diamond | 2.42 |

When light crosses into a new material its **frequency stays the same** (it is set by the source), so its wavelength changes: $\lambda_n = \dfrac{\lambda_{vacuum}}{n}$.

---

## Law of Reflection
All angles in optics are measured from the **normal**, the line perpendicular to the surface at the point where the ray hits it. For a ray reflecting off any surface:

$$
\theta_{reflection} = \theta_{incidence}
$$

The incident ray, the reflected ray and the normal all lie in the same plane. A smooth surface gives **specular** reflection (a clear image, as in a mirror). A rough surface reflects each part of the beam off a differently tilted patch, which gives **diffuse** reflection (no image), even though the law holds at every point.

---

## Snell's Law of Refraction
When light passes from material 1 into material 2, it changes direction according to

$$
n_1 \sin\theta_1 = n_2 \sin\theta_2
$$

- Entering a material with a **larger** $n$ (light slows down): the ray bends **toward** the normal.
- Entering a material with a **smaller** $n$ (light speeds up): the ray bends **away from** the normal.
- A ray along the normal ($\theta_1 = 0$) does not bend, although its speed still changes.

Some light is usually reflected at the boundary as well, so a refracted ray is generally accompanied by a weaker reflected ray.

---

## Total Internal Reflection
When light goes from a higher index to a lower index ($n_1 > n_2$), the refracted ray bends away from the normal. As the angle of incidence increases, the refracted ray approaches $90^\circ$. The angle of incidence at which it reaches $90^\circ$ is the **critical angle**:

$$
\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)
$$

For any angle of incidence greater than $\theta_c$, no light is refracted: **all** of it is reflected back into the first material. This is total internal reflection.

| Boundary | Critical angle |
|---|---|
| Water to air ($n = 1.33$) | about $48.8^\circ$ |
| Glass to air ($n = 1.50$) | about $41.8^\circ$ |
| Diamond to air ($n = 2.42$) | about $24.4^\circ$ |

Total internal reflection traps light inside optical fibers and makes diamonds sparkle. It **cannot** happen when light enters a material with a higher index of refraction.

---

## Dispersion
The index of refraction depends slightly on wavelength. In glass and water, violet light has a slightly higher $n$ than red light, so it bends more. A prism therefore spreads white light into a spectrum, and the same effect, together with reflection inside raindrops, produces rainbows.

---

## Apparent Depth
Refraction at a flat surface makes underwater objects look closer to the surface than they are. Viewed from almost directly above, the apparent depth is

$$
d_{apparent} \approx d_{real} \frac{n_{observer}}{n_{object}}
$$

A pool 2.0 m deep looks about $2.0 / 1.33 \approx 1.5\ \text{m}$ deep. The approximation holds only for viewing close to the normal.

---

## Common Misconceptions
1. **"Angles are measured from the surface."** They are always measured from the normal.
2. **"Light changes color (frequency) in water."** Frequency stays the same; only the speed and wavelength change.
3. **"Total internal reflection can happen going into glass."** It needs light traveling toward a material with a *lower* index of refraction.
4. **"Light bends because the surface pushes it."** It bends because its speed changes at the boundary.

---

## Worked Examples

### Example 1: Air into water
Light in air strikes a water surface ($n = 1.33$) at $40^\circ$ from the normal. Find the angle of refraction.

$$
\sin\theta_2 = \frac{n_1 \sin\theta_1}{n_2} = \frac{(1.00)\sin 40^\circ}{1.33} = \frac{0.643}{1.33} = 0.483 \quad\Rightarrow\quad \theta_2 \approx 28.9^\circ
$$

The ray bends toward the normal, as expected when light slows down.

### Example 2: Speed and wavelength in glass
Light with a wavelength of 600 nm in air enters glass with $n = 1.50$. Find its speed and wavelength in the glass.

$$
v = \frac{c}{n} = \frac{3.00 \times 10^8}{1.50} = 2.00 \times 10^8\ \text{m/s} \qquad \lambda_n = \frac{600\ \text{nm}}{1.50} = 400\ \text{nm}
$$

### Example 3: Will it escape?
A ray inside a glass block ($n = 1.50$) hits the glass–air surface at $45^\circ$ from the normal. Does it leave the glass?

$$
\theta_c = \sin^{-1}\left(\frac{1.00}{1.50}\right) \approx 41.8^\circ
$$

Since $45^\circ > 41.8^\circ$, the ray is totally internally reflected and stays in the glass.

---

## Try Out Questions

### Q1: Light travels at $2.25 \times 10^8\ \text{m/s}$ in a liquid. What is the liquid's index of refraction?
**A1**: $n = \dfrac{c}{v} = \dfrac{3.00 \times 10^8}{2.25 \times 10^8} = 1.33$ (the value for water).

### Q2: A ray passes from glass ($n = 1.50$) into water ($n = 1.33$) at $30^\circ$ from the normal. Find the angle of refraction.
**A2**: $\sin\theta_2 = \dfrac{(1.50)\sin 30^\circ}{1.33} = \dfrac{0.750}{1.33} = 0.564$, so $\theta_2 \approx 34.3^\circ$. The ray bends away from the normal because water has the lower index.

### Q3: What is the critical angle for light going from diamond ($n = 2.42$) into air?
**A3**: $\theta_c = \sin^{-1}\left(\dfrac{1.00}{2.42}\right) \approx 24.4^\circ$.

### Q4: A fish is 1.2 m below the surface of a still pond. Viewed from directly above, how deep does it appear?
**A4**: $d_{apparent} \approx \dfrac{1.2}{1.33} \approx 0.90\ \text{m}$. It looks closer to the surface than it really is.

---

[← Back to Light](/content/light)
