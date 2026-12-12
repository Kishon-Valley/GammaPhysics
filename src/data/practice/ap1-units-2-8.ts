import type { McqQuestion } from './index';

// AP Physics 1, Units 2-8. Drafts: set `reviewed: true` only after a person has
// worked each problem and checked the answer and explanation.
// Uses g = 9.8 m/s², as on the AP equation sheet.

const m = String.raw;

export const AP1_UNITS_2_8: Record<string, McqQuestion[]> = {
  'unit-2-force-and-translational-dynamics': [
    {
      id: 'ap1-u2-001',
      stem: m`A $5.0\ \text{kg}$ box is pulled across a level floor by a horizontal $30\ \text{N}$ force. The coefficient of kinetic friction is $0.20$. What is the box's acceleration?`,
      choices: [m`$2.0\ \text{m/s}^2$`, m`$4.0\ \text{m/s}^2$`, m`$6.0\ \text{m/s}^2$`, m`$8.0\ \text{m/s}^2$`],
      answer: 1,
      explanation: m`The normal force equals the weight, $mg = (5.0)(9.8) = 49\ \text{N}$, so kinetic friction is $\mu_k N = (0.20)(49) = 9.8\ \text{N}$. Newton's second law:

$$
a = \frac{F - f_k}{m} = \frac{30 - 9.8}{5.0} \approx 4.0\ \text{m/s}^2
$$

$6.0\ \text{m/s}^2$ ignores friction.`,
      reviewed: false,
    },
    {
      id: 'ap1-u2-002',
      stem: m`A $60\ \text{kg}$ person stands on a bathroom scale in an elevator that is accelerating upward at $2.0\ \text{m/s}^2$. What does the scale read?`,
      choices: [m`$120\ \text{N}$`, m`$470\ \text{N}$`, m`$590\ \text{N}$`, m`$710\ \text{N}$`],
      answer: 3,
      explanation: m`The scale reads the normal force. Taking up as positive, $N - mg = ma$, so

$$
N = m(g + a) = (60)(9.8 + 2.0) \approx 710\ \text{N}
$$

The normal force must exceed the weight ($590\ \text{N}$) to give the person an upward acceleration. $470\ \text{N}$ would be the reading for a downward acceleration.`,
      reviewed: false,
    },
    {
      id: 'ap1-u2-003',
      stem: m`A $2.0\ \text{kg}$ block on a frictionless table is connected by a light string over a light, frictionless pulley to a hanging $3.0\ \text{kg}$ block. What is the magnitude of the acceleration of the blocks?`,
      choices: [m`$3.9\ \text{m/s}^2$`, m`$5.9\ \text{m/s}^2$`, m`$9.8\ \text{m/s}^2$`, m`$15\ \text{m/s}^2$`],
      answer: 1,
      explanation: m`Treat both blocks as one system of mass $5.0\ \text{kg}$. The only unbalanced external force along the direction of motion is the weight of the hanging block (the tension is internal):

$$
a = \frac{m_2 g}{m_1 + m_2} = \frac{(3.0)(9.8)}{5.0} \approx 5.9\ \text{m/s}^2
$$

The answer must be less than $g$, because the hanging block also has to drag the block on the table.`,
      reviewed: false,
    },
    {
      id: 'ap1-u2-004',
      stem: m`A $0.50\ \text{kg}$ puck on a frictionless table moves in a horizontal circle of radius $0.80\ \text{m}$ at a constant $4.0\ \text{m/s}$, held by a string tied to a fixed peg. What is the tension in the string?`,
      choices: [m`$2.5\ \text{N}$`, m`$5.0\ \text{N}$`, m`$10\ \text{N}$`, m`$20\ \text{N}$`],
      answer: 2,
      explanation: m`The tension is the only horizontal force, so it provides the centripetal force:

$$
T = \frac{mv^2}{r} = \frac{(0.50)(4.0)^2}{0.80} = 10\ \text{N}
$$`,
      reviewed: false,
    },
    {
      id: 'ap1-u2-005',
      stem: 'A satellite is moved to an orbit whose distance from the center of Earth is twice as large. By what factor does the gravitational force on it change?',
      choices: ['It becomes one-quarter as large.', 'It becomes half as large.', 'It stays the same.', 'It becomes twice as large.'],
      answer: 0,
      explanation: m`Newton's law of gravitation is an inverse-square law, $F = \dfrac{Gm_1m_2}{r^2}$. Doubling $r$ multiplies $r^2$ by 4, so the force becomes $\tfrac{1}{4}$ as large.`,
      reviewed: false,
    },
  ],

  'unit-3-work-energy-and-power': [
    {
      id: 'ap1-u3-001',
      stem: m`A $2.0\ \text{kg}$ ball is dropped from rest from a height of $5.0\ \text{m}$. Ignoring air resistance, how fast is it moving just before it hits the ground?`,
      choices: [m`$7.0\ \text{m/s}$`, m`$9.9\ \text{m/s}$`, m`$49\ \text{m/s}$`, m`$98\ \text{m/s}$`],
      answer: 1,
      explanation: m`Gravitational potential energy becomes kinetic energy: $mgh = \tfrac{1}{2}mv^2$. The mass cancels:

$$
v = \sqrt{2gh} = \sqrt{2(9.8)(5.0)} \approx 9.9\ \text{m/s}
$$`,
      reviewed: false,
    },
    {
      id: 'ap1-u3-002',
      stem: m`A $20\ \text{N}$ force pulls a box $5.0\ \text{m}$ along a level floor. The force is directed $60^\circ$ above the horizontal. How much work does this force do on the box?`,
      choices: [m`$0\ \text{J}$`, m`$50\ \text{J}$`, m`$87\ \text{J}$`, m`$100\ \text{J}$`],
      answer: 1,
      explanation: m`Only the component of force along the displacement does work:

$$
W = Fd\cos\theta = (20)(5.0)\cos 60^\circ = 50\ \text{J}
$$

$87\ \text{J}$ uses $\sin 60^\circ$, the component perpendicular to the motion, which does no work.`,
      reviewed: false,
    },
    {
      id: 'ap1-u3-003',
      stem: m`A spring with spring constant $200\ \text{N/m}$ is compressed $0.10\ \text{m}$ and used to launch a $0.050\ \text{kg}$ ball along a frictionless horizontal surface. What is the ball's speed after it leaves the spring?`,
      choices: [m`$2.0\ \text{m/s}$`, m`$4.5\ \text{m/s}$`, m`$6.3\ \text{m/s}$`, m`$20\ \text{m/s}$`],
      answer: 2,
      explanation: m`The spring's elastic potential energy becomes the ball's kinetic energy:

$$
\tfrac{1}{2}kx^2 = \tfrac{1}{2}(200)(0.10)^2 = 1.0\ \text{J}
$$

$$
v = \sqrt{\frac{2K}{m}} = \sqrt{\frac{2(1.0)}{0.050}} \approx 6.3\ \text{m/s}
$$

$4.5\ \text{m/s}$ comes from dropping the $\tfrac{1}{2}$ on the kinetic-energy side only.`,
      reviewed: false,
    },
    {
      id: 'ap1-u3-004',
      stem: m`A motor lifts a $50\ \text{kg}$ crate straight up at a constant speed of $2.0\ \text{m/s}$. What power does the motor deliver to the crate?`,
      choices: [m`$100\ \text{W}$`, m`$490\ \text{W}$`, m`$980\ \text{W}$`, m`$1960\ \text{W}$`],
      answer: 2,
      explanation: m`At constant speed the lifting force equals the weight, $mg = 490\ \text{N}$. Power is force times velocity along the force:

$$
P = Fv = (490)(2.0) = 980\ \text{W}
$$`,
      reviewed: false,
    },
    {
      id: 'ap1-u3-005',
      stem: m`A box slides across a level floor with an initial speed of $4.0\ \text{m/s}$. The coefficient of kinetic friction is $0.25$. How far does it slide before stopping?`,
      choices: [m`$0.82\ \text{m}$`, m`$1.6\ \text{m}$`, m`$3.3\ \text{m}$`, m`$6.5\ \text{m}$`],
      answer: 2,
      explanation: m`Friction does negative work equal to the box's initial kinetic energy: $\mu_k mg\,d = \tfrac{1}{2}mv^2$. The mass cancels:

$$
d = \frac{v^2}{2\mu_k g} = \frac{(4.0)^2}{2(0.25)(9.8)} \approx 3.3\ \text{m}
$$`,
      reviewed: false,
    },
  ],

  'unit-4-linear-momentum': [
    {
      id: 'ap1-u4-001',
      stem: m`A $2.0\ \text{kg}$ cart moving at $3.0\ \text{m/s}$ collides with a stationary $1.0\ \text{kg}$ cart on a level, frictionless track. The carts stick together. What is their speed after the collision?`,
      choices: [m`$1.0\ \text{m/s}$`, m`$1.5\ \text{m/s}$`, m`$2.0\ \text{m/s}$`, m`$3.0\ \text{m/s}$`],
      answer: 2,
      explanation: m`Momentum is conserved because no net external horizontal force acts:

$$
v_f = \frac{m_1 v_1}{m_1 + m_2} = \frac{(2.0)(3.0)}{3.0} = 2.0\ \text{m/s}
$$`,
      reviewed: false,
    },
    {
      id: 'ap1-u4-002',
      stem: m`In the collision above (a $2.0\ \text{kg}$ cart at $3.0\ \text{m/s}$ sticks to a stationary $1.0\ \text{kg}$ cart), how much kinetic energy is converted to other forms?`,
      choices: [m`$0\ \text{J}$`, m`$3.0\ \text{J}$`, m`$6.0\ \text{J}$`, m`$9.0\ \text{J}$`],
      answer: 1,
      explanation: m`Before: $K = \tfrac{1}{2}(2.0)(3.0)^2 = 9.0\ \text{J}$. After: $K = \tfrac{1}{2}(3.0)(2.0)^2 = 6.0\ \text{J}$. The difference, $3.0\ \text{J}$, becomes internal energy and sound. Kinetic energy is never conserved in a collision where the objects stick together.`,
      reviewed: false,
    },
    {
      id: 'ap1-u4-003',
      stem: m`A $0.15\ \text{kg}$ baseball moving at $40\ \text{m/s}$ is hit straight back toward the pitcher at $50\ \text{m/s}$. What is the magnitude of the impulse the bat gives the ball?`,
      choices: [m`$1.5\ \text{N}\cdot \text{s}$`, m`$6.0\ \text{N}\cdot \text{s}$`, m`$7.5\ \text{N}\cdot \text{s}$`, m`$13.5\ \text{N}\cdot \text{s}$`],
      answer: 3,
      explanation: m`Impulse equals the change in momentum. The direction reverses, so the velocities have opposite signs:

$$
J = m\,\Delta v = (0.15)\bigl(50 - (-40)\bigr) = 13.5\ \text{N}\cdot \text{s}
$$

$1.5\ \text{N}\cdot \text{s}$ comes from subtracting the speeds and ignoring the change of direction.`,
      reviewed: false,
    },
    {
      id: 'ap1-u4-004',
      stem: 'An egg dropped onto a pillow does not break, but the same egg dropped from the same height onto a hard floor does. Which statement best explains this?',
      choices: [
        'The pillow gives the egg a smaller impulse.',
        'The pillow gives the egg a larger impulse over a longer time.',
        'Momentum is not conserved when the egg hits the floor.',
        'The pillow gives the egg the same impulse over a longer time, so the average force is smaller.',
      ],
      answer: 3,
      explanation: m`In both cases the egg goes from the same speed to rest, so its change in momentum, and therefore the impulse $F\,\Delta t$, is the same. The pillow stretches the stopping time $\Delta t$, so the average force $F = \Delta p / \Delta t$ is smaller.`,
      reviewed: false,
    },
    {
      id: 'ap1-u4-005',
      stem: m`Two ice skaters, of masses $60\ \text{kg}$ and $40\ \text{kg}$, stand at rest and push off each other. The $60\ \text{kg}$ skater moves away at $2.0\ \text{m/s}$. Ignoring friction, how fast does the $40\ \text{kg}$ skater move?`,
      choices: [m`$1.3\ \text{m/s}$`, m`$2.0\ \text{m/s}$`, m`$3.0\ \text{m/s}$`, m`$5.0\ \text{m/s}$`],
      answer: 2,
      explanation: m`The total momentum starts at zero and stays zero, so the skaters' momenta are equal and opposite:

$$
v_2 = \frac{m_1 v_1}{m_2} = \frac{(60)(2.0)}{40} = 3.0\ \text{m/s}
$$

The lighter skater moves faster.`,
      reviewed: false,
    },
  ],

  'unit-5-torque-and-rotational-dynamics': [
    {
      id: 'ap1-u5-001',
      stem: m`A $40\ \text{N}$ force is applied to the end of a $0.25\ \text{m}$ wrench. The force makes an angle of $30^\circ$ with the wrench handle. What is the magnitude of the torque about the bolt?`,
      choices: [m`$5.0\ \text{N}\cdot \text{m}$`, m`$8.7\ \text{N}\cdot \text{m}$`, m`$10\ \text{N}\cdot \text{m}$`, m`$160\ \text{N}\cdot \text{m}$`],
      answer: 0,
      explanation: m`Only the component of force perpendicular to the lever arm produces torque:

$$
\tau = rF\sin\theta = (0.25)(40)\sin 30^\circ = 5.0\ \text{N}\cdot \text{m}
$$

$10\ \text{N}\cdot \text{m}$ is the torque if the force were perpendicular to the handle; $8.7\ \text{N}\cdot \text{m}$ uses $\cos 30^\circ$.`,
      reviewed: false,
    },
    {
      id: 'ap1-u5-002',
      stem: m`A $30\ \text{kg}$ child sits $2.0\ \text{m}$ from the pivot of a seesaw. Where must a $40\ \text{kg}$ child sit on the other side for the seesaw to balance? (Treat the seesaw as uniform and pivoted at its center.)`,
      choices: [m`$1.0\ \text{m}$ from the pivot`, m`$1.5\ \text{m}$ from the pivot`, m`$2.0\ \text{m}$ from the pivot`, m`$2.7\ \text{m}$ from the pivot`],
      answer: 1,
      explanation: m`For rotational equilibrium the torques about the pivot must balance: $m_1 g\,r_1 = m_2 g\,r_2$.

$$
r_2 = \frac{m_1 r_1}{m_2} = \frac{(30)(2.0)}{40} = 1.5\ \text{m}
$$

The heavier child sits closer to the pivot.`,
      reviewed: false,
    },
    {
      id: 'ap1-u5-003',
      stem: m`A wheel starts from rest and speeds up uniformly to $12\ \text{rad/s}$ in $4.0\ \text{s}$. Through what angle does it turn in that time?`,
      choices: [m`$12\ \text{rad}$`, m`$24\ \text{rad}$`, m`$48\ \text{rad}$`, m`$96\ \text{rad}$`],
      answer: 1,
      explanation: m`With constant angular acceleration, the average angular velocity is the mean of the initial and final values:

$$
\Delta\theta = \frac{\omega_0 + \omega}{2}\,t = \frac{0 + 12}{2}(4.0) = 24\ \text{rad}
$$`,
      reviewed: false,
    },
    {
      id: 'ap1-u5-004',
      stem: m`A disk with rotational inertia $0.50\ \text{kg}\cdot \text{m}^2$ about its axle has a net torque of $2.0\ \text{N}\cdot \text{m}$ applied to it. What is its angular acceleration?`,
      choices: [m`$0.25\ \text{rad/s}^2$`, m`$1.0\ \text{rad/s}^2$`, m`$2.5\ \text{rad/s}^2$`, m`$4.0\ \text{rad/s}^2$`],
      answer: 3,
      explanation: m`Newton's second law for rotation, $\tau_{\text{net}} = I\alpha$:

$$
\alpha = \frac{\tau}{I} = \frac{2.0}{0.50} = 4.0\ \text{rad/s}^2
$$`,
      reviewed: false,
    },
    {
      id: 'ap1-u5-005',
      stem: 'A thin hoop and a solid disk have the same mass and the same radius. Each rotates about an axis through its center, perpendicular to its face. Which has the larger rotational inertia?',
      choices: ['The hoop', 'The disk', 'They are equal.', 'It depends on how fast they rotate.'],
      answer: 0,
      explanation: m`Rotational inertia depends on how far the mass is from the axis ($I = \sum mr^2$). All of the hoop's mass is at the full radius $R$, giving $I = MR^2$; much of the disk's mass is closer to the center, giving $I = \tfrac{1}{2}MR^2$.`,
      reviewed: false,
    },
  ],

  'unit-6-energy-and-momentum-of-rotating-systems': [
    {
      id: 'ap1-u6-001',
      stem: m`A flywheel with rotational inertia $2.0\ \text{kg}\cdot \text{m}^2$ spins at $3.0\ \text{rad/s}$. What is its rotational kinetic energy?`,
      choices: [m`$3.0\ \text{J}$`, m`$6.0\ \text{J}$`, m`$9.0\ \text{J}$`, m`$18\ \text{J}$`],
      answer: 2,
      explanation: m`$$
K = \tfrac{1}{2}I\omega^2 = \tfrac{1}{2}(2.0)(3.0)^2 = 9.0\ \text{J}
$$`,
      reviewed: false,
    },
    {
      id: 'ap1-u6-002',
      stem: 'A spinning ice skater pulls in their arms, halving their rotational inertia. Ignoring friction with the ice, what happens to their angular speed and their rotational kinetic energy?',
      choices: [
        'Angular speed doubles; kinetic energy stays the same.',
        'Angular speed stays the same; kinetic energy halves.',
        'Angular speed quadruples; kinetic energy quadruples.',
        'Angular speed doubles; kinetic energy doubles.',
      ],
      answer: 3,
      explanation: m`No external torque acts, so angular momentum $L = I\omega$ is conserved: halving $I$ doubles $\omega$. The kinetic energy can be written $K = \dfrac{L^2}{2I}$; with $L$ fixed and $I$ halved, $K$ doubles. The extra energy comes from the work the skater's muscles do pulling their arms in.`,
      reviewed: false,
    },
    {
      id: 'ap1-u6-003',
      stem: 'A solid sphere and a thin hoop are released from rest side by side at the top of the same incline and roll down without slipping. Which reaches the bottom first?',
      choices: ['The solid sphere', 'The hoop', 'They arrive together.', 'It depends on their masses.'],
      answer: 0,
      explanation: m`Both convert the same fraction of gravitational energy per kilogram, but the hoop must put a larger share of it into rotation ($I = MR^2$ versus $\tfrac{2}{5}MR^2$ for the sphere). The sphere therefore has more translational kinetic energy, and a higher speed, at every point. Mass and radius cancel, so the result does not depend on them.`,
      reviewed: false,
    },
    {
      id: 'ap1-u6-004',
      stem: m`A disk with rotational inertia $0.40\ \text{kg}\cdot \text{m}^2$ spins at $10\ \text{rad/s}$ on a frictionless axle. An identical, non-rotating disk is dropped onto it, on the same axle, and the two stick together. What is their final angular speed?`,
      choices: [m`$2.5\ \text{rad/s}$`, m`$5.0\ \text{rad/s}$`, m`$10\ \text{rad/s}$`, m`$20\ \text{rad/s}$`],
      answer: 1,
      explanation: m`Angular momentum is conserved: $I\omega_0 = (2I)\omega_f$, so

$$
\omega_f = \frac{\omega_0}{2} = 5.0\ \text{rad/s}
$$

This is the rotational version of a perfectly inelastic collision, so kinetic energy is lost.`,
      reviewed: false,
    },
  ],

  'unit-7-oscillations': [
    {
      id: 'ap1-u7-001',
      stem: m`A $0.50\ \text{kg}$ block on a horizontal frictionless surface is attached to a spring with spring constant $50\ \text{N/m}$. What is the period of its oscillation?`,
      choices: [m`$0.10\ \text{s}$`, m`$0.63\ \text{s}$`, m`$1.6\ \text{s}$`, m`$6.3\ \text{s}$`],
      answer: 1,
      explanation: m`$$
T = 2\pi\sqrt{\frac{m}{k}} = 2\pi\sqrt{\frac{0.50}{50}} = 2\pi(0.10) \approx 0.63\ \text{s}
$$

The period does not depend on the amplitude.`,
      reviewed: false,
    },
    {
      id: 'ap1-u7-002',
      stem: 'The length of a simple pendulum is made four times as long. What happens to its period (for small swings)?',
      choices: ['It halves.', 'It stays the same.', 'It doubles.', 'It becomes four times as long.'],
      answer: 2,
      explanation: m`$T = 2\pi\sqrt{L/g}$, so the period is proportional to $\sqrt{L}$. Multiplying $L$ by 4 multiplies $T$ by $\sqrt{4} = 2$.`,
      reviewed: false,
    },
    {
      id: 'ap1-u7-003',
      stem: m`The block-spring system above ($m = 0.50\ \text{kg}$, $k = 50\ \text{N/m}$) oscillates with an amplitude of $0.20\ \text{m}$. What is the block's maximum speed?`,
      choices: [m`$0.20\ \text{m/s}$`, m`$1.0\ \text{m/s}$`, m`$2.0\ \text{m/s}$`, m`$10\ \text{m/s}$`],
      answer: 2,
      explanation: m`All the energy is elastic at the turning points and all kinetic at equilibrium:

$$
\tfrac{1}{2}kA^2 = \tfrac{1}{2}mv_{\max}^2 \quad\Rightarrow\quad v_{\max} = A\sqrt{\frac{k}{m}} = (0.20)(10) = 2.0\ \text{m/s}
$$`,
      reviewed: false,
    },
    {
      id: 'ap1-u7-004',
      stem: 'For an object in simple harmonic motion, where is the magnitude of its acceleration greatest?',
      choices: [
        'At the equilibrium position, where its speed is greatest',
        'Halfway between equilibrium and maximum displacement',
        'The acceleration is the same everywhere.',
        'At the points of maximum displacement, where its speed is zero',
      ],
      answer: 3,
      explanation: m`The restoring force, and so the acceleration, is proportional to the displacement ($F = -kx$). It is greatest at the turning points, where the object is momentarily at rest, and zero as it passes through equilibrium at top speed.`,
      reviewed: false,
    },
  ],

  'unit-8-fluids': [
    {
      id: 'ap1-u8-001',
      stem: m`What is the gauge pressure (the pressure above atmospheric) $10\ \text{m}$ below the surface of a freshwater lake? Take the density of water as $1000\ \text{kg/m}^3$.`,
      choices: [m`$9.8 \times 10^3\ \text{Pa}$`, m`$9.8 \times 10^4\ \text{Pa}$`, m`$1.0 \times 10^5\ \text{Pa}$`, m`$2.0 \times 10^5\ \text{Pa}$`],
      answer: 1,
      explanation: m`$$
P_{\text{gauge}} = \rho g h = (1000)(9.8)(10) = 9.8 \times 10^4\ \text{Pa}
$$

Adding atmospheric pressure ($1.0 \times 10^5\ \text{Pa}$) gives the absolute pressure, about $2.0 \times 10^5\ \text{Pa}$.`,
      reviewed: false,
    },
    {
      id: 'ap1-u8-002',
      stem: m`A block with a volume of $2.0 \times 10^{-3}\ \text{m}^3$ is held completely under water. What buoyant force does the water exert on it?`,
      choices: [m`$2.0\ \text{N}$`, m`$9.8\ \text{N}$`, m`$20\ \text{N}$`, m`$200\ \text{N}$`],
      answer: 2,
      explanation: m`By Archimedes' principle, the buoyant force equals the weight of the water displaced:

$$
F_b = \rho_{\text{water}} V g = (1000)(2.0 \times 10^{-3})(9.8) \approx 20\ \text{N}
$$

It does not depend on what the block is made of.`,
      reviewed: false,
    },
    {
      id: 'ap1-u8-003',
      stem: m`A wooden block of density $600\ \text{kg/m}^3$ floats in fresh water. What fraction of the block's volume is below the surface?`,
      choices: ['0.40', '0.60', '1.0', '1.7'],
      answer: 1,
      explanation: m`A floating object displaces its own weight of water: $\rho_{\text{block}} V g = \rho_{\text{water}} V_{\text{sub}} g$. So

$$
\frac{V_{\text{sub}}}{V} = \frac{\rho_{\text{block}}}{\rho_{\text{water}}} = \frac{600}{1000} = 0.60
$$`,
      reviewed: false,
    },
    {
      id: 'ap1-u8-004',
      stem: m`Water flows at $2.0\ \text{m/s}$ through a pipe with cross-sectional area $4.0\ \text{cm}^2$. The pipe narrows to $1.0\ \text{cm}^2$. What is the water's speed in the narrow section?`,
      choices: [m`$0.50\ \text{m/s}$`, m`$2.0\ \text{m/s}$`, m`$4.0\ \text{m/s}$`, m`$8.0\ \text{m/s}$`],
      answer: 3,
      explanation: m`The continuity equation, $A_1 v_1 = A_2 v_2$, says the volume flow rate is the same everywhere in the pipe:

$$
v_2 = \frac{A_1 v_1}{A_2} = \frac{(4.0)(2.0)}{1.0} = 8.0\ \text{m/s}
$$`,
      reviewed: false,
    },
    {
      id: 'ap1-u8-005',
      stem: 'In the horizontal pipe above, how does the water pressure in the narrow section compare with the pressure in the wide section?',
      choices: ['It is lower.', 'It is the same.', 'It is higher.', 'It cannot be determined without the density.'],
      answer: 0,
      explanation: m`For a horizontal pipe, Bernoulli's equation gives $P + \tfrac{1}{2}\rho v^2 = \text{constant}$. Where the speed is higher, the pressure must be lower. (The water speeds up because the higher pressure behind it pushes it into the narrow section.)`,
      reviewed: false,
    },
  ],
};
