import type { PassMcq } from './index.js';

// Pass questions: AP Physics 1, Units 2-8. Drafts until a person has worked
// each one. Uses g = 9.8 m/s².

const m = String.raw;
type Link = { title: string; url: string };
const q = (id: string, stem: string, choices: string[], answer: number, explanation: string, seeAlso?: Link): PassMcq => ({
  id,
  stem,
  choices,
  answer,
  explanation,
  seeAlso,
  reviewed: false,
});

const newton: Link = { title: 'Simulation: forces and motion', url: '/simulations/newtonian-mechanics' };
const conservation: Link = { title: 'Simulation: conservation of energy and momentum', url: '/simulations/conservation-laws' };
const oscillations: Link = { title: 'Simulation: simple harmonic motion', url: '/simulations/oscillations' };
const unit = (n: number, slug: string, title: string): Link => ({ title: `Unit ${n} guide: ${title}`, url: `/ap-physics-1/${slug}` });
const u2 = unit(2, 'unit-2-force-and-translational-dynamics', 'Force and Translational Dynamics');
const u3 = unit(3, 'unit-3-work-energy-and-power', 'Work, Energy, and Power');
const u4 = unit(4, 'unit-4-linear-momentum', 'Linear Momentum');
const u5 = unit(5, 'unit-5-torque-and-rotational-dynamics', 'Torque and Rotational Dynamics');
const u6 = unit(6, 'unit-6-energy-and-momentum-of-rotating-systems', 'Energy and Momentum of Rotating Systems');
const u8 = unit(8, 'unit-8-fluids', 'Fluids');

export const AP1_U2_U8: Record<string, PassMcq[]> = {
  'unit-2-force-and-translational-dynamics': [
    q(
      'pass-ap1-u2-001',
      m`A block slides down a frictionless ramp inclined at $30^\circ$ to the horizontal. What is the magnitude of its acceleration?`,
      [m`$2.5\ \text{m/s}^2$`, m`$4.9\ \text{m/s}^2$`, m`$8.5\ \text{m/s}^2$`, m`$9.8\ \text{m/s}^2$`],
      1,
      m`Only the component of gravity along the ramp is unbalanced (the normal force balances the perpendicular component):

$$
a = g\sin\theta = (9.8)\sin 30^\circ = 4.9\ \text{m/s}^2
$$

$8.5\ \text{m/s}^2$ uses $\cos 30^\circ$, the component that the normal force cancels.`,
      newton,
    ),
    q(
      'pass-ap1-u2-002',
      m`A $4.0\ \text{kg}$ box rests without sliding on a ramp inclined at $30^\circ$. What is the magnitude of the static friction force on the box?`,
      [m`$20\ \text{N}$`, m`$34\ \text{N}$`, m`$39\ \text{N}$`, m`$0\ \text{N}$`],
      0,
      m`The box is in equilibrium, so friction exactly balances the component of gravity down the ramp:

$$
f_s = mg\sin\theta = (4.0)(9.8)\sin 30^\circ \approx 20\ \text{N}
$$

Static friction is only as large as it needs to be; $\mu_s N$ is its *maximum*, which we don't need here.`,
      u2,
    ),
    q(
      'pass-ap1-u2-003',
      'A heavy truck collides head-on with a small car. During the collision, how does the force the truck exerts on the car compare with the force the car exerts on the truck?',
      [
        'The truck exerts the larger force, because it has more mass.',
        'The car exerts the larger force, because it slows down more.',
        'It depends on which vehicle was moving faster.',
        'The forces have equal magnitudes and opposite directions.',
      ],
      3,
      m`By Newton's third law, the two forces are an interaction pair: always equal in magnitude and opposite in direction, whatever the masses or speeds. The car's *acceleration* is much larger because the same force acts on a smaller mass ($a = F/m$).`,
      u2,
    ),
    q(
      'pass-ap1-u2-004',
      m`A $10\ \text{N}$ horizontal force pushes a $3.0\ \text{kg}$ block, which in turn pushes a $2.0\ \text{kg}$ block in front of it, across a frictionless surface. What force does the $3.0\ \text{kg}$ block exert on the $2.0\ \text{kg}$ block?`,
      [m`$2.0\ \text{N}$`, m`$4.0\ \text{N}$`, m`$6.0\ \text{N}$`, m`$10\ \text{N}$`],
      1,
      m`Both blocks share one acceleration: $a = \dfrac{10}{5.0} = 2.0\ \text{m/s}^2$. The only horizontal force on the $2.0\ \text{kg}$ block is the contact force, so

$$
F = m_2 a = (2.0)(2.0) = 4.0\ \text{N}
$$

$6.0\ \text{N}$ is the net force on the $3.0\ \text{kg}$ block, not the contact force.`,
      newton,
    ),
    q(
      'pass-ap1-u2-005',
      m`A ball on a string is swung in a vertical circle of radius $0.50\ \text{m}$. What is the minimum speed it must have at the top of the circle for the string to stay taut?`,
      [m`$0\ \text{m/s}$`, m`$1.6\ \text{m/s}$`, m`$2.2\ \text{m/s}$`, m`$4.9\ \text{m/s}$`],
      2,
      m`At the top, tension and gravity both point toward the center: $T + mg = \dfrac{mv^2}{r}$. The minimum speed is when $T = 0$, so gravity alone provides the centripetal force:

$$
v = \sqrt{gr} = \sqrt{(9.8)(0.50)} \approx 2.2\ \text{m/s}
$$`,
      u2,
    ),
    q(
      'pass-ap1-u2-006',
      m`A planet has twice the mass of Earth and twice its radius. What is the gravitational field strength at its surface?`,
      [m`$2.5\ \text{m/s}^2$`, m`$4.9\ \text{m/s}^2$`, m`$9.8\ \text{m/s}^2$`, m`$20\ \text{m/s}^2$`],
      1,
      m`$g = \dfrac{GM}{R^2}$. Doubling $M$ doubles $g$; doubling $R$ divides it by 4. Overall $g$ is multiplied by $\tfrac{2}{4} = \tfrac{1}{2}$:

$$
g = \tfrac{1}{2}(9.8) = 4.9\ \text{m/s}^2
$$`,
      u2,
    ),
    q(
      'pass-ap1-u2-007',
      'A skydiver has reached terminal velocity, falling straight down at constant speed. Which statement is correct?',
      [
        'The upward air resistance force equals the skydiver’s weight, so the net force is zero.',
        'The air resistance is slightly less than the weight, so the skydiver still speeds up slowly.',
        'There is no force on the skydiver, because the velocity is constant.',
        'Gravity no longer acts once terminal velocity is reached.',
      ],
      0,
      m`Constant velocity means zero acceleration, so by Newton's second law the net force is zero. Gravity still acts; the air resistance has grown with speed until it exactly balances the weight.`,
      u2,
    ),
    q(
      'pass-ap1-u2-008',
      'Astronauts on the International Space Station, about 400 km above Earth, float as if weightless. Why?',
      [
        'Gravity is zero at that height.',
        'Gravity there is too weak to notice.',
        'The station and the astronauts are both in free fall around Earth, so nothing pushes the astronauts against the floor.',
        'The air inside the station supports them.',
      ],
      2,
      m`At $400\ \text{km}$, gravity is still about 90% as strong as at the surface. The station and everyone in it are falling toward Earth together (while moving sideways fast enough to keep missing it), so there is no normal force between astronaut and floor. "Weightless" really means "no normal force".`,
      u2,
    ),
    q(
      'pass-ap1-u2-009',
      m`A student slowly increases a horizontal pull on a $2.0\ \text{kg}$ block resting on a table. The block starts to slide when the pull reaches $8.0\ \text{N}$. What is the coefficient of static friction?`,
      [m`$0.25$`, m`$0.41$`, m`$0.82$`, m`$4.0$`],
      1,
      m`Just before sliding, static friction is at its maximum, $\mu_s N$, and equals the pull:

$$
\mu_s = \frac{F}{mg} = \frac{8.0}{(2.0)(9.8)} \approx 0.41
$$

$4.0$ forgets to multiply the mass by $g$ to get the normal force.`,
      u2,
    ),
  ],

  'unit-3-work-energy-and-power': [
    q(
      'pass-ap1-u3-001',
      m`A roller coaster car starts from rest at a height of $20\ \text{m}$. Ignoring friction, how fast is it moving when it is $5.0\ \text{m}$ above the ground?`,
      [m`$9.9\ \text{m/s}$`, m`$14\ \text{m/s}$`, m`$17\ \text{m/s}$`, m`$20\ \text{m/s}$`],
      2,
      m`The car has dropped $15\ \text{m}$. Gravitational potential energy lost becomes kinetic energy:

$$
v = \sqrt{2g\,\Delta h} = \sqrt{2(9.8)(15)} \approx 17\ \text{m/s}
$$

The mass and the shape of the track don't matter.`,
      conservation,
    ),
    q(
      'pass-ap1-u3-002',
      m`A $3.0\ \text{kg}$ block starts from rest at the top of a rough ramp $2.0\ \text{m}$ high and reaches the bottom at $5.0\ \text{m/s}$. How much mechanical energy was converted to internal energy by friction?`,
      [m`$21\ \text{J}$`, m`$38\ \text{J}$`, m`$59\ \text{J}$`, m`$96\ \text{J}$`],
      0,
      m`Potential energy lost: $mgh = (3.0)(9.8)(2.0) \approx 59\ \text{J}$. Kinetic energy gained: $\tfrac{1}{2}(3.0)(5.0)^2 = 37.5\ \text{J}$. The difference went to internal energy:

$$
59 - 37.5 \approx 21\ \text{J}
$$`,
      u3,
    ),
    q(
      'pass-ap1-u3-003',
      m`The force on an object increases steadily from $0$ to $10\ \text{N}$ as the object moves from $x = 0$ to $x = 0.40\ \text{m}$, in the direction of the force. How much work does the force do?`,
      [m`$2.0\ \text{J}$`, m`$4.0\ \text{J}$`, m`$10\ \text{J}$`, m`$25\ \text{J}$`],
      0,
      m`Work is the area under the force–position graph. Here that is a triangle:

$$
W = \tfrac{1}{2}(0.40)(10) = 2.0\ \text{J}
$$

$4.0\ \text{J}$ treats the force as $10\ \text{N}$ the whole way.`,
      u3,
    ),
    q(
      'pass-ap1-u3-004',
      'A box slides down a ramp. How much work does the normal force from the ramp do on the box?',
      ['Positive work', 'Negative work', 'Work equal to the loss of potential energy', 'Zero work'],
      3,
      m`The normal force is perpendicular to the ramp, and so to the box's displacement. $W = Fd\cos 90^\circ = 0$. A force perpendicular to the motion can change the direction of motion but never the kinetic energy.`,
      u3,
    ),
    q(
      'pass-ap1-u3-005',
      m`A $60\ \text{kg}$ student runs up a flight of stairs, rising $4.0\ \text{m}$ vertically in $5.0\ \text{s}$. What is the average power the student delivers in raising their body?`,
      [m`$48\ \text{W}$`, m`$240\ \text{W}$`, m`$470\ \text{W}$`, m`$2400\ \text{W}$`],
      2,
      m`$$
P = \frac{mgh}{t} = \frac{(60)(9.8)(4.0)}{5.0} \approx 470\ \text{W}
$$

$2400$ is roughly the energy in joules ($mgh \approx 2350\ \text{J}$), not the power. $48\ \text{W}$ leaves out $g$.`,
      u3,
    ),
    q(
      'pass-ap1-u3-006',
      m`A $0.50\ \text{kg}$ block sliding at $2.0\ \text{m/s}$ on a frictionless surface runs into a spring with spring constant $50\ \text{N/m}$. What is the maximum compression of the spring?`,
      [m`$0.10\ \text{m}$`, m`$0.20\ \text{m}$`, m`$0.40\ \text{m}$`, m`$2.0\ \text{m}$`],
      1,
      m`At maximum compression the block is momentarily at rest, so all its kinetic energy is stored in the spring: $\tfrac{1}{2}mv^2 = \tfrac{1}{2}kx^2$.

$$
x = v\sqrt{\frac{m}{k}} = (2.0)\sqrt{\frac{0.50}{50}} = 0.20\ \text{m}
$$`,
      conservation,
    ),
    q(
      'pass-ap1-u3-007',
      'A pendulum swings back and forth. Ignoring air resistance, which statement is true?',
      [
        'Its kinetic energy is the same at every point.',
        'Its gravitational potential energy is greatest at the lowest point.',
        'Its total mechanical energy is the same at every point.',
        'Its total mechanical energy is greatest at the lowest point.',
      ],
      2,
      m`With no friction or air resistance, no energy leaves the pendulum–Earth system, so kinetic plus potential energy is constant. Energy moves between the two forms: kinetic is greatest at the bottom, potential greatest at the ends of the swing.`,
      oscillations,
    ),
    q(
      'pass-ap1-u3-008',
      'A ball falls freely toward the ground. A student chooses the ball alone as the system (not the ball and Earth). How should the student explain the increase in the ball’s kinetic energy?',
      [
        'Gravitational potential energy of the ball is converted to kinetic energy.',
        'Kinetic energy is not conserved, so no explanation is needed.',
        'The ball’s internal energy is converted to kinetic energy.',
        'The gravitational force from Earth, an external force, does positive work on the ball.',
      ],
      3,
      m`Potential energy belongs to a *system* of interacting objects. With the ball alone as the system, there is no gravitational potential energy to talk about; instead Earth's gravitational force is external and does work $mgh$ on the ball. Choosing the ball–Earth system gives the potential-energy description instead. Both choices give the same answer, but the AP exam expects you to be consistent.`,
      u3,
    ),
  ],

  'unit-4-linear-momentum': [
    q(
      'pass-ap1-u4-001',
      m`A $1.0\ \text{kg}$ cart moving at $4.0\ \text{m/s}$ collides head-on and elastically with an identical cart at rest. What are the carts' velocities after the collision?`,
      [
        m`Both move at $2.0\ \text{m/s}$.`,
        m`The first cart stops; the second moves at $4.0\ \text{m/s}$.`,
        m`The first cart bounces back at $4.0\ \text{m/s}$; the second stays at rest.`,
        m`The first cart bounces back at $2.0\ \text{m/s}$; the second moves at $2.0\ \text{m/s}$.`,
      ],
      1,
      m`Only one answer conserves both momentum and kinetic energy. Equal masses in a head-on elastic collision simply exchange velocities. "Both at $2.0\ \text{m/s}$" conserves momentum but loses half the kinetic energy, which is what happens if they stick. The last choice has zero total momentum after, so it breaks momentum conservation.`,
      conservation,
    ),
    q(
      'pass-ap1-u4-002',
      m`A $0.50\ \text{kg}$ ball at rest is kicked. The force on it rises steadily from $0$ to $200\ \text{N}$ and falls steadily back to $0$, all in $0.050\ \text{s}$. How fast is the ball moving afterward?`,
      [m`$2.5\ \text{m/s}$`, m`$5.0\ \text{m/s}$`, m`$10\ \text{m/s}$`, m`$20\ \text{m/s}$`],
      2,
      m`The impulse is the area under the force–time graph, a triangle:

$$
J = \tfrac{1}{2}(200)(0.050) = 5.0\ \text{N}\cdot \text{s}
$$

The ball starts at rest, so $v = J/m = 5.0/0.50 = 10\ \text{m/s}$. $20\ \text{m/s}$ treats the force as $200\ \text{N}$ throughout.`,
      u4,
    ),
    q(
      'pass-ap1-u4-003',
      m`A $2.0\ \text{kg}$ mass sits at $x = 0$ and a $3.0\ \text{kg}$ mass sits at $x = 5.0\ \text{m}$. Where is the center of mass of the pair?`,
      [m`$x = 1.5\ \text{m}$`, m`$x = 2.0\ \text{m}$`, m`$x = 2.5\ \text{m}$`, m`$x = 3.0\ \text{m}$`],
      3,
      m`$$
x_{\text{cm}} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2} = \frac{(2.0)(0) + (3.0)(5.0)}{5.0} = 3.0\ \text{m}
$$

The center of mass is closer to the heavier object. $2.0\ \text{m}$ comes from swapping the masses.`,
      u4,
    ),
    q(
      'pass-ap1-u4-004',
      m`A $4.0\ \text{kg}$ object at rest explodes into two pieces. A $1.0\ \text{kg}$ piece moves east at $12\ \text{m/s}$. What is the velocity of the other piece?`,
      [m`$4.0\ \text{m/s}$ east`, m`$4.0\ \text{m/s}$ west`, m`$12\ \text{m/s}$ west`, m`$36\ \text{m/s}$ west`],
      1,
      m`The total momentum was zero before and stays zero. The other piece has mass $3.0\ \text{kg}$:

$$
v = -\frac{(1.0)(12)}{3.0} = -4.0\ \text{m/s}
$$

so $4.0\ \text{m/s}$ west.`,
      u4,
    ),
    q(
      'pass-ap1-u4-005',
      m`A $0.010\ \text{kg}$ bullet moving at $400\ \text{m/s}$ embeds itself in a $1.99\ \text{kg}$ block at rest on a frictionless surface. How fast do the block and bullet move together?`,
      [m`$2.0\ \text{m/s}$`, m`$4.0\ \text{m/s}$`, m`$20\ \text{m/s}$`, m`$200\ \text{m/s}$`],
      0,
      m`Momentum is conserved during the very short collision:

$$
v = \frac{(0.010)(400)}{0.010 + 1.99} = \frac{4.0}{2.0} = 2.0\ \text{m/s}
$$

Kinetic energy is not conserved: almost all of the bullet's $800\ \text{J}$ becomes internal energy.`,
      conservation,
    ),
    q(
      'pass-ap1-u4-006',
      'Two carts collide on a level track with negligible friction. Taking both carts as the system, which statement must be true?',
      [
        'Each cart’s momentum is the same before and after the collision.',
        'The total kinetic energy is the same before and after the collision.',
        'The carts exert forces of different sizes on each other if their masses differ.',
        'The total momentum of the two carts is the same before and after the collision.',
      ],
      3,
      m`No net external force acts on the two-cart system, so its total momentum is constant. The individual momenta change (that's what the collision does), kinetic energy is conserved only in elastic collisions, and the forces the carts exert on each other are always equal and opposite.`,
      conservation,
    ),
    q(
      'pass-ap1-u4-007',
      m`A $2.0\ \text{kg}$ cart moves at $+3.0\ \text{m/s}$ toward a $1.0\ \text{kg}$ cart moving at $-3.0\ \text{m/s}$. What is the velocity of the center of mass of the two carts?`,
      [m`$-1.0\ \text{m/s}$`, m`$0$`, m`$+1.0\ \text{m/s}$`, m`$+3.0\ \text{m/s}$`],
      2,
      m`$$
v_{\text{cm}} = \frac{m_1v_1 + m_2v_2}{m_1 + m_2} = \frac{(2.0)(3.0) + (1.0)(-3.0)}{3.0} = +1.0\ \text{m/s}
$$

This stays the same through the collision, whatever kind of collision it is, because no external force acts.`,
      u4,
    ),
    q(
      'pass-ap1-u4-008',
      'Two identical balls hit a wall at the same speed. Ball A bounces straight back at the same speed; ball B sticks to the wall. Which ball receives the larger impulse from the wall?',
      ['Ball A', 'Ball B', 'They receive equal impulses.', 'It depends on how long each ball is in contact with the wall.'],
      0,
      m`Impulse equals the change in momentum. Ball B goes from $mv$ to $0$, a change of $mv$. Ball A goes from $mv$ to $-mv$, a change of $2mv$, twice as much. The contact time affects the *force*, not the impulse.`,
      u4,
    ),
  ],

  'unit-5-torque-and-rotational-dynamics': [
    q(
      'pass-ap1-u5-001',
      m`A uniform $4.0\ \text{m}$ plank of mass $20\ \text{kg}$ rests on supports at its two ends. A $30\ \text{kg}$ person stands $1.0\ \text{m}$ from the left end. What upward force does the right support exert?`,
      [m`$120\ \text{N}$`, m`$170\ \text{N}$`, m`$250\ \text{N}$`, m`$320\ \text{N}$`],
      1,
      m`Take torques about the left support so its unknown force drops out. The plank's weight acts at its center, $2.0\ \text{m}$ from the left:

$$
F_R(4.0) = (20)(9.8)(2.0) + (30)(9.8)(1.0) = 392 + 294 \quad\Rightarrow\quad F_R \approx 170\ \text{N}
$$

The left support carries the rest, about $320\ \text{N}$, because the person is nearer that end.`,
      u5,
    ),
    q(
      'pass-ap1-u5-002',
      m`Two $0.50\ \text{kg}$ balls are fixed to the ends of a light rod $1.0\ \text{m}$ long. What is the rotational inertia of the system about an axis through the center of the rod, perpendicular to it?`,
      [m`$0.25\ \text{kg}\cdot \text{m}^2$`, m`$0.50\ \text{kg}\cdot \text{m}^2$`, m`$1.0\ \text{kg}\cdot \text{m}^2$`, m`$2.0\ \text{kg}\cdot \text{m}^2$`],
      0,
      m`Each ball is $0.50\ \text{m}$ from the axis:

$$
I = \sum mr^2 = 2(0.50)(0.50)^2 = 0.25\ \text{kg}\cdot \text{m}^2
$$

About one end instead, it would be $(0.50)(1.0)^2 = 0.50\ \text{kg}\cdot \text{m}^2$: rotational inertia depends on where the axis is.`,
      u5,
    ),
    q(
      'pass-ap1-u5-003',
      'A block hangs from a string wrapped around a pulley that has mass and can turn. The block is released and accelerates downward. How does the tension in the string compare with the block’s weight?',
      [
        'The tension equals the weight.',
        'The tension is greater than the weight.',
        'The tension is less than the weight.',
        'The tension is zero while the block accelerates.',
      ],
      2,
      m`The block accelerates downward, so the net force on it is downward: $mg - T = ma > 0$, which means $T < mg$. The tension is not zero, because it must exert a torque to give the pulley its angular acceleration.`,
      u5,
    ),
    q(
      'pass-ap1-u5-004',
      m`A wheel of radius $0.30\ \text{m}$ rolls without slipping at $6.0\ \text{m/s}$. What is its angular speed?`,
      [m`$1.8\ \text{rad/s}$`, m`$6.0\ \text{rad/s}$`, m`$20\ \text{rad/s}$`, m`$63\ \text{rad/s}$`],
      2,
      m`Rolling without slipping links the linear and angular speeds: $v = \omega r$.

$$
\omega = \frac{v}{r} = \frac{6.0}{0.30} = 20\ \text{rad/s}
$$`,
      u5,
    ),
    q(
      'pass-ap1-u5-005',
      m`A flywheel with rotational inertia $2.0\ \text{kg}\cdot \text{m}^2$ spins at $30\ \text{rad/s}$. A brake stops it uniformly in $10\ \text{s}$. What is the magnitude of the torque from the brake?`,
      [m`$0.67\ \text{N}\cdot \text{m}$`, m`$3.0\ \text{N}\cdot \text{m}$`, m`$6.0\ \text{N}\cdot \text{m}$`, m`$60\ \text{N}\cdot \text{m}$`],
      2,
      m`The angular acceleration is $\alpha = \Delta\omega/\Delta t = 30/10 = 3.0\ \text{rad/s}^2$. Then

$$
\tau = I\alpha = (2.0)(3.0) = 6.0\ \text{N}\cdot \text{m}
$$

$3.0$ is the angular acceleration, not the torque.`,
      u5,
    ),
    q(
      'pass-ap1-u5-006',
      'Two children ride a merry-go-round turning at constant speed. Child A sits at the edge; child B sits halfway to the center. Which statement is correct?',
      [
        'Both children have the same linear speed.',
        'Child B has twice the angular speed of child A.',
        'Child A has twice the angular speed of child B.',
        'Both have the same angular speed, and child A has twice the linear speed.',
      ],
      3,
      m`Every point on a rigid rotating object turns through the same angle in the same time, so $\omega$ is the same for both. Linear speed is $v = \omega r$, so the child at twice the radius moves twice as fast.`,
      u5,
    ),
    q(
      'pass-ap1-u5-007',
      'Which conditions must hold for a rigid object to be in static equilibrium?',
      [
        'The net force on it is zero, and the net torque on it is zero about every axis.',
        'The net force on it is zero; torque does not matter.',
        'The net torque on it is zero about its center of mass only.',
        'The forces on it all act at the same point.',
      ],
      0,
      m`Zero net force means no linear acceleration; zero net torque means no angular acceleration. When the net force is zero, a zero net torque about one axis means zero net torque about every axis, so you can choose the most convenient pivot when solving problems.`,
      u5,
    ),
    q(
      'pass-ap1-u5-008',
      m`A wheel's angular velocity increases steadily from $0$ to $8.0\ \text{rad/s}$ in $4.0\ \text{s}$. Through what angle does it turn?`,
      [m`$2.0\ \text{rad}$`, m`$8.0\ \text{rad}$`, m`$16\ \text{rad}$`, m`$32\ \text{rad}$`],
      2,
      m`The angle is the area under the angular velocity–time graph, a triangle:

$$
\Delta\theta = \tfrac{1}{2}(4.0)(8.0) = 16\ \text{rad}
$$

$32\ \text{rad}$ treats the wheel as turning at $8.0\ \text{rad/s}$ the whole time.`,
      u5,
    ),
  ],

  'unit-6-energy-and-momentum-of-rotating-systems': [
    q(
      'pass-ap1-u6-001',
      m`A $2.0\ \text{kg}$ solid cylinder ($I = \tfrac{1}{2}MR^2$) rolls without slipping at $3.0\ \text{m/s}$. What is its total kinetic energy?`,
      [m`$4.5\ \text{J}$`, m`$9.0\ \text{J}$`, m`$13.5\ \text{J}$`, m`$18\ \text{J}$`],
      2,
      m`Add translational and rotational kinetic energy, using $\omega = v/R$:

$$
K = \tfrac{1}{2}Mv^2 + \tfrac{1}{2}\left(\tfrac{1}{2}MR^2\right)\left(\frac{v}{R}\right)^2 = \tfrac{3}{4}Mv^2 = \tfrac{3}{4}(2.0)(3.0)^2 = 13.5\ \text{J}
$$

$9.0\ \text{J}$ counts only the translational part.`,
      u6,
    ),
    q(
      'pass-ap1-u6-002',
      m`A solid sphere ($I = \tfrac{2}{5}MR^2$) rolls without slipping from rest down a ramp, dropping $1.0\ \text{m}$ in height. How fast is it moving at the bottom?`,
      [m`$3.1\ \text{m/s}$`, m`$3.7\ \text{m/s}$`, m`$4.4\ \text{m/s}$`, m`$9.8\ \text{m/s}$`],
      1,
      m`For rolling, $K = \tfrac{1}{2}Mv^2 + \tfrac{1}{2}\left(\tfrac{2}{5}MR^2\right)\dfrac{v^2}{R^2} = \tfrac{7}{10}Mv^2$. Set this equal to $Mgh$:

$$
v = \sqrt{\frac{10gh}{7}} = \sqrt{\frac{10(9.8)(1.0)}{7}} \approx 3.7\ \text{m/s}
$$

$4.4\ \text{m/s}$ is the speed of an object sliding without friction; $3.1\ \text{m/s}$ is a rolling hoop.`,
      u6,
    ),
    q(
      'pass-ap1-u6-003',
      m`A $0.20\ \text{kg}$ ball on a $0.50\ \text{m}$ string moves in a horizontal circle at $4.0\ \text{m/s}$. What is the magnitude of its angular momentum about the center of the circle?`,
      [m`$0.40\ \text{kg}\cdot \text{m}^2\text{/s}$`, m`$0.80\ \text{kg}\cdot \text{m}^2\text{/s}$`, m`$1.6\ \text{kg}\cdot \text{m}^2\text{/s}$`, m`$3.2\ \text{kg}\cdot \text{m}^2\text{/s}$`],
      0,
      m`For a point mass moving perpendicular to the radius, $L = mvr$:

$$
L = (0.20)(4.0)(0.50) = 0.40\ \text{kg}\cdot \text{m}^2\text{/s}
$$`,
      u6,
    ),
    q(
      'pass-ap1-u6-004',
      'A student stands on a platform that can rotate freely. A friend throws them a ball, which they catch, aimed so that it moves past the axis rather than through it. For the system of student, platform and ball, which quantity is conserved during the catch?',
      [
        'Kinetic energy only',
        'Both kinetic energy and angular momentum',
        'Neither kinetic energy nor angular momentum',
        'Angular momentum about the axis, but not kinetic energy',
      ],
      3,
      m`No external torque acts about the platform's axis, so angular momentum about that axis is conserved, and the platform starts to turn. Catching the ball is like a perfectly inelastic collision: some kinetic energy becomes internal energy.`,
      u6,
    ),
    q(
      'pass-ap1-u6-005',
      m`A net torque of $4.0\ \text{N}\cdot \text{m}$ acts for $3.0\ \text{s}$ on a wheel at rest with rotational inertia $2.0\ \text{kg}\cdot \text{m}^2$. What angular speed does the wheel reach?`,
      [m`$0.67\ \text{rad/s}$`, m`$1.5\ \text{rad/s}$`, m`$3.0\ \text{rad/s}$`, m`$6.0\ \text{rad/s}$`],
      3,
      m`The angular impulse equals the change in angular momentum: $\tau\,\Delta t = I\,\Delta\omega$.

$$
\omega = \frac{\tau\,\Delta t}{I} = \frac{(4.0)(3.0)}{2.0} = 6.0\ \text{rad/s}
$$`,
      u6,
    ),
    q(
      'pass-ap1-u6-006',
      'A satellite moves in an elliptical orbit around Earth. Where in its orbit is its speed greatest?',
      [
        'At its farthest point from Earth',
        'The speed is the same everywhere in the orbit.',
        'At its closest point to Earth',
        'Halfway between the closest and farthest points',
      ],
      2,
      m`Gravity points toward Earth's center, so it exerts no torque about that point, and the satellite's angular momentum $L = mvr_\perp$ is conserved. Where $r$ is smallest, $v$ must be largest. (Energy gives the same answer: the satellite gains kinetic energy as it falls inward.)`,
      u6,
    ),
    q(
      'pass-ap1-u6-007',
      m`A constant torque of $5.0\ \text{N}\cdot \text{m}$ turns a wheel through $4.0\ \text{rad}$. How much work does the torque do?`,
      [m`$1.25\ \text{J}$`, m`$5.0\ \text{J}$`, m`$20\ \text{J}$`, m`$40\ \text{J}$`],
      2,
      m`Work done by a constant torque is $W = \tau\,\Delta\theta$, the rotational version of $W = Fd$:

$$
W = (5.0)(4.0) = 20\ \text{J}
$$`,
      u6,
    ),
    q(
      'pass-ap1-u6-008',
      'A disk is spun up so that its angular speed doubles. How does its rotational kinetic energy change?',
      ['It becomes four times as large.', 'It doubles.', 'It stays the same.', 'It halves.'],
      0,
      m`$K = \tfrac{1}{2}I\omega^2$ depends on the square of $\omega$. Doubling $\omega$ multiplies $K$ by $2^2 = 4$.`,
      u6,
    ),
  ],

  'unit-7-oscillations': [
    q(
      'pass-ap1-u7-001',
      m`A simple pendulum $1.0\ \text{m}$ long is taken to the Moon, where $g = 1.6\ \text{m/s}^2$. What is its period there?`,
      [m`$0.80\ \text{s}$`, m`$2.0\ \text{s}$`, m`$5.0\ \text{s}$`, m`$12\ \text{s}$`],
      2,
      m`$$
T = 2\pi\sqrt{\frac{L}{g}} = 2\pi\sqrt{\frac{1.0}{1.6}} \approx 5.0\ \text{s}
$$

On Earth the same pendulum has a period of about $2.0\ \text{s}$. Weaker gravity means a weaker restoring force and a slower swing.`,
      oscillations,
    ),
    q(
      'pass-ap1-u7-002',
      'The mass hanging on a spring is doubled. What happens to the period of oscillation?',
      [m`It is multiplied by $\sqrt{2}$.`, 'It doubles.', 'It halves.', 'It does not change.'],
      0,
      m`$T = 2\pi\sqrt{m/k}$, so the period is proportional to $\sqrt{m}$. Doubling $m$ multiplies $T$ by $\sqrt{2} \approx 1.41$.`,
      oscillations,
    ),
    q(
      'pass-ap1-u7-003',
      'The amplitude of a block–spring oscillator is doubled. What happens to its total energy and its period?',
      [
        'Energy doubles; period doubles.',
        'Energy is four times as large; period is unchanged.',
        'Energy doubles; period is unchanged.',
        'Energy is unchanged; period doubles.',
      ],
      1,
      m`The total energy equals the elastic energy at maximum stretch, $\tfrac{1}{2}kA^2$, so doubling $A$ multiplies it by 4. The period, $2\pi\sqrt{m/k}$, does not depend on amplitude: a bigger swing has farther to go but moves faster.`,
      oscillations,
    ),
    q(
      'pass-ap1-u7-004',
      m`Hanging a $0.20\ \text{kg}$ mass on a spring stretches it $0.049\ \text{m}$. The mass is then pulled down slightly and released. What is the period of its oscillation?`,
      [m`$0.071\ \text{s}$`, m`$0.22\ \text{s}$`, m`$0.44\ \text{s}$`, m`$2.8\ \text{s}$`],
      2,
      m`First find the spring constant from the equilibrium stretch: $k = \dfrac{mg}{x} = \dfrac{(0.20)(9.8)}{0.049} = 40\ \text{N/m}$. Then

$$
T = 2\pi\sqrt{\frac{m}{k}} = 2\pi\sqrt{\frac{0.20}{40}} \approx 0.44\ \text{s}
$$`,
      oscillations,
    ),
    q(
      'pass-ap1-u7-005',
      m`An object's position is $x = (0.10\ \text{m})\cos(4\pi t)$, with $t$ in seconds. What is the period of the motion?`,
      [m`$0.080\ \text{s}$`, m`$0.10\ \text{s}$`, m`$0.25\ \text{s}$`, m`$0.50\ \text{s}$`],
      3,
      m`Compare with $x = A\cos(2\pi t/T)$: $2\pi/T = 4\pi$, so

$$
T = \frac{2\pi}{4\pi} = 0.50\ \text{s}
$$

$0.10$ is the amplitude in meters, not a time.`,
      oscillations,
    ),
    q(
      'pass-ap1-u7-006',
      'At the instant an object in simple harmonic motion passes through its equilibrium position, which is true?',
      [
        'Its speed is zero and its acceleration is greatest.',
        'Its speed is zero and its acceleration is zero.',
        'Its speed is greatest and its acceleration is greatest.',
        'Its speed is greatest and its acceleration is zero.',
      ],
      3,
      m`At equilibrium the displacement is zero, so the restoring force, and the acceleration, are zero. All the energy is kinetic there, so the speed is at its maximum.`,
      oscillations,
    ),
    q(
      'pass-ap1-u7-007',
      'A block–spring oscillator has amplitude A. What fraction of its total energy is kinetic when the block is at x = A/2?',
      ['1/4', '1/2', '3/4', '1'],
      2,
      m`The elastic energy at $x = A/2$ is $\tfrac{1}{2}k(A/2)^2 = \tfrac{1}{4}\left(\tfrac{1}{2}kA^2\right)$, a quarter of the total. The rest, $\tfrac{3}{4}$, is kinetic.`,
      oscillations,
    ),
    q(
      'pass-ap1-u7-008',
      m`A student measures the period $T$ of a pendulum for several lengths $L$ and wants to find $g$ from the slope of a straight-line graph. What should they plot?`,
      [
        m`$T$ against $L$; the slope is $2\pi/g$.`,
        m`$T^2$ against $L$; the slope is $4\pi^2/g$.`,
        m`$T$ against $L^2$; the slope is $g$.`,
        m`$T^2$ against $L$; the slope is $g/4\pi^2$.`,
      ],
      1,
      m`Squaring $T = 2\pi\sqrt{L/g}$ gives $T^2 = \dfrac{4\pi^2}{g}L$: a straight line through the origin when $T^2$ is plotted against $L$, with slope $4\pi^2/g$. So $g = 4\pi^2/\text{slope}$.`,
      oscillations,
    ),
  ],

  'unit-8-fluids': [
    q(
      'pass-ap1-u8-001',
      m`In a hydraulic lift, the small piston has an area of $0.010\ \text{m}^2$ and the large piston $0.50\ \text{m}^2$. What force on the small piston will hold up a $1000\ \text{kg}$ car on the large piston?`,
      [m`$20\ \text{N}$`, m`$200\ \text{N}$`, m`$490\ \text{N}$`, m`$9800\ \text{N}$`],
      1,
      m`The pressure is the same on both pistons (Pascal's principle), so $F_1/A_1 = F_2/A_2$:

$$
F_1 = (1000)(9.8)\frac{0.010}{0.50} \approx 200\ \text{N}
$$

The small force moves through a much larger distance, so no energy is gained.`,
      u8,
    ),
    q(
      'pass-ap1-u8-002',
      m`An object weighs $10\ \text{N}$ in air and $6.0\ \text{N}$ when fully submerged in water. What is its density?`,
      [m`$400\ \text{kg/m}^3$`, m`$1500\ \text{kg/m}^3$`, m`$2500\ \text{kg/m}^3$`, m`$6000\ \text{kg/m}^3$`],
      2,
      m`The buoyant force is $10 - 6.0 = 4.0\ \text{N}$, the weight of the water displaced. The object displaces its own volume of water, so the ratio of the object's weight to the buoyant force is the ratio of densities:

$$
\rho = \frac{10}{4.0}(1000) = 2500\ \text{kg/m}^3
$$`,
      u8,
    ),
    q(
      'pass-ap1-u8-003',
      m`Water leaks from a small hole in the side of an open tank, $0.80\ \text{m}$ below the water surface. How fast does the water come out?`,
      [m`$4.0\ \text{m/s}$`, m`$5.6\ \text{m/s}$`, m`$7.8\ \text{m/s}$`, m`$16\ \text{m/s}$`],
      0,
      m`By Bernoulli's equation (Torricelli's result), the water leaves as fast as if it had fallen freely through the depth $h$:

$$
v = \sqrt{2gh} = \sqrt{2(9.8)(0.80)} \approx 4.0\ \text{m/s}
$$`,
      u8,
    ),
    q(
      'pass-ap1-u8-004',
      'Three open containers of different shapes are filled with water to the same depth. How do the water pressures at the bottoms compare?',
      [
        'Greatest in the container that holds the most water',
        'Greatest in the container with the smallest base',
        'Greatest in the container with the largest base',
        'The same in all three',
      ],
      3,
      m`Pressure in a fluid at rest depends only on depth (and the fluid's density and the air pressure above it): $P = P_0 + \rho g h$. The amount of water and the container's shape don't matter.`,
      u8,
    ),
    q(
      'pass-ap1-u8-005',
      'An ice cube floats in a full glass of water. When the ice melts, what happens to the water level?',
      ['It rises and the glass overflows.', 'It falls.', 'It stays the same.', 'It depends on the size of the ice cube.'],
      2,
      m`The floating ice displaces its own weight of water. When it melts it becomes exactly that weight of water, which fills exactly the volume it was displacing. The level doesn't change.`,
      u8,
    ),
    q(
      'pass-ap1-u8-006',
      m`Water flows at $3.0\ \text{m/s}$ through a hose with a cross-sectional area of $2.0 \times 10^{-4}\ \text{m}^2$. How long does it take to fill a $12$-liter bucket ($0.012\ \text{m}^3$)?`,
      [m`$4.0\ \text{s}$`, m`$6.0\ \text{s}$`, m`$20\ \text{s}$`, m`$40\ \text{s}$`],
      2,
      m`The volume flow rate is $Av = (2.0 \times 10^{-4})(3.0) = 6.0 \times 10^{-4}\ \text{m}^3\text{/s}$. Then

$$
t = \frac{0.012}{6.0 \times 10^{-4}} = 20\ \text{s}
$$`,
      u8,
    ),
    q(
      'pass-ap1-u8-007',
      m`Water ($\rho = 1000\ \text{kg/m}^3$) speeds up from $2.0\ \text{m/s}$ to $6.0\ \text{m/s}$ as it flows into a narrower part of a horizontal pipe. By how much does its pressure drop?`,
      [m`$2.0 \times 10^3\ \text{Pa}$`, m`$4.0 \times 10^3\ \text{Pa}$`, m`$8.0 \times 10^3\ \text{Pa}$`, m`$1.6 \times 10^4\ \text{Pa}$`],
      3,
      m`For a horizontal pipe, Bernoulli's equation gives

$$
\Delta P = \tfrac{1}{2}\rho\left(v_2^2 - v_1^2\right) = \tfrac{1}{2}(1000)(36 - 4.0) = 1.6 \times 10^4\ \text{Pa}
$$

$8.0 \times 10^3\ \text{Pa}$ comes from squaring the *difference* of the speeds instead of taking the difference of their squares.`,
      u8,
    ),
    q(
      'pass-ap1-u8-008',
      'A sealed balloon full of air is pulled down to a greater depth in a lake. What happens, and why?',
      [
        'It expands, because the buoyant force increases with depth.',
        'It shrinks, because the water pressure on it increases with depth.',
        'It stays the same size, because it is sealed.',
        'It shrinks, because the water gets colder.',
      ],
      1,
      m`Water pressure increases with depth ($P = P_0 + \rho g h$). The greater outside pressure squeezes the flexible balloon until the air inside reaches the same pressure, at a smaller volume. Its buoyant force therefore *decreases* as it goes deeper.`,
      u8,
    ),
  ],
};
