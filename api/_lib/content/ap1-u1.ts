import type { PassMcq } from './index.js';

// Pass questions: AP Physics 1, Unit 1 (Kinematics). Drafts until a person
// has worked each one. Uses g = 9.8 m/s².

const m = String.raw;
const notes1D = { title: 'Notes: motion in one dimension', url: '/classical-mechanics/kinematics/motion-one-dimension' };
const notes2D = { title: 'Notes: motion in two dimensions', url: '/classical-mechanics/kinematics/motion-in-two-three-dimensions' };
const freeFall = { title: 'Simulation: free fall', url: '/free-fall' };

export const AP1_U1: PassMcq[] = [
  {
    id: 'pass-ap1-u1-001',
    stem: m`Car A is at rest at a traffic light. When the light turns green, car A accelerates uniformly at $2.0\ \text{m/s}^2$. At that same instant, car B passes it moving at a constant $12\ \text{m/s}$. How long after the light turns green does car A catch up with car B?`,
    choices: [m`$3.5\ \text{s}$`, m`$6.0\ \text{s}$`, m`$12\ \text{s}$`, m`$24\ \text{s}$`],
    answer: 2,
    explanation: m`They catch up when their positions are equal: $\tfrac{1}{2}at^2 = v_B t$. Dividing by $t$ (ignoring $t = 0$):

$$
t = \frac{2v_B}{a} = \frac{2(12)}{2.0} = 12\ \text{s}
$$

$6.0\ \text{s}$ is when the two cars have the same *speed*, a common trap: at that moment car B is still ahead.`,
    seeAlso: notes1D,
    reviewed: false,
  },
  {
    id: 'pass-ap1-u1-002',
    stem: m`An object moves at a constant $+6.0\ \text{m/s}$ for $4.0\ \text{s}$, then slows uniformly to rest over the next $2.0\ \text{s}$. What is its total displacement?`,
    choices: [m`$24\ \text{m}$`, m`$27\ \text{m}$`, m`$30\ \text{m}$`, m`$36\ \text{m}$`],
    answer: 2,
    explanation: m`Displacement is the area under the velocity–time graph: a rectangle plus a triangle.

$$
\Delta x = (6.0)(4.0) + \tfrac{1}{2}(6.0)(2.0) = 24 + 6.0 = 30\ \text{m}
$$`,
    seeAlso: notes1D,
    reviewed: false,
  },
  {
    id: 'pass-ap1-u1-003',
    stem: m`A ball is thrown straight up from the ground at $15\ \text{m/s}$. Ignoring air resistance, what is its maximum height?`,
    choices: [m`$7.7\ \text{m}$`, m`$11\ \text{m}$`, m`$15\ \text{m}$`, m`$23\ \text{m}$`],
    answer: 1,
    explanation: m`At the top the velocity is zero. Using $v^2 = v_0^2 - 2gh$:

$$
h = \frac{v_0^2}{2g} = \frac{(15)^2}{2(9.8)} \approx 11\ \text{m}
$$

$23\ \text{m}$ leaves out the factor of 2.`,
    seeAlso: freeFall,
    reviewed: false,
  },
  {
    id: 'pass-ap1-u1-004',
    stem: m`The ball in the previous question (thrown up at $15\ \text{m/s}$) lands back at the point it was thrown from. How long is it in the air?`,
    choices: [m`$1.5\ \text{s}$`, m`$3.1\ \text{s}$`, m`$4.6\ \text{s}$`, m`$6.1\ \text{s}$`],
    answer: 1,
    explanation: m`The trip up takes $v_0/g = 15/9.8 \approx 1.53\ \text{s}$, and without air resistance the trip down takes the same time:

$$
t = \frac{2v_0}{g} = \frac{2(15)}{9.8} \approx 3.1\ \text{s}
$$`,
    seeAlso: freeFall,
    reviewed: false,
  },
  {
    id: 'pass-ap1-u1-005',
    stem: m`A projectile is launched at $20\ \text{m/s}$ at $30^\circ$ above the horizontal over level ground. Ignoring air resistance, how far away does it land?`,
    choices: [m`$20\ \text{m}$`, m`$35\ \text{m}$`, m`$41\ \text{m}$`, m`$71\ \text{m}$`],
    answer: 1,
    explanation: m`Time of flight from the vertical motion: $t = \dfrac{2v_0\sin\theta}{g} = \dfrac{2(20)(0.50)}{9.8} \approx 2.04\ \text{s}$. Horizontal distance at constant $v_0\cos\theta$:

$$
x = (20\cos 30^\circ)(2.04) \approx (17.3)(2.04) \approx 35\ \text{m}
$$

$41\ \text{m}$ is the range at $45^\circ$, the angle of maximum range.`,
    seeAlso: notes2D,
    reviewed: false,
  },
  {
    id: 'pass-ap1-u1-006',
    stem: 'The position–time graph of an object is a straight line sloping downward. Which describes its motion?',
    choices: [
      'It is slowing down at a constant rate.',
      'It is speeding up in the negative direction.',
      'It is at rest.',
      'It moves in the negative direction at constant velocity, with zero acceleration.',
    ],
    answer: 3,
    explanation: m`The slope of a position–time graph is the velocity. A straight line has a constant slope, so the velocity is constant; a downward slope means the velocity is negative. Constant velocity means zero acceleration. Speeding up or slowing down would make the graph curve.`,
    seeAlso: notes1D,
    reviewed: false,
  },
  {
    id: 'pass-ap1-u1-007',
    stem: m`A student releases a cart from rest on a ramp and measures the time $t$ it takes to travel several distances $d$. Which graph should the student plot to get a straight line, and how is the cart's acceleration $a$ found from it?`,
    choices: [
      m`$d$ against $t^2$; the slope equals $a/2$.`,
      m`$d$ against $t$; the slope equals $a$.`,
      m`$d$ against $t^2$; the slope equals $a$.`,
      m`$d$ against $1/t$; the slope equals $2a$.`,
    ],
    answer: 0,
    explanation: m`Starting from rest with constant acceleration, $d = \tfrac{1}{2}at^2$. This has the form $y = mx$ if $y = d$ and $x = t^2$, so a graph of $d$ against $t^2$ is a straight line through the origin with slope $\tfrac{1}{2}a$. The acceleration is twice the slope. Linearizing data like this is a skill the AP exam tests directly.`,
    seeAlso: notes1D,
    reviewed: false,
  },
  {
    id: 'pass-ap1-u1-008',
    stem: m`A boat heads straight across a river at $4.0\ \text{m/s}$ relative to the water. The river flows at $3.0\ \text{m/s}$. What is the boat's speed relative to the shore?`,
    choices: [m`$1.0\ \text{m/s}$`, m`$3.5\ \text{m/s}$`, m`$5.0\ \text{m/s}$`, m`$7.0\ \text{m/s}$`],
    answer: 2,
    explanation: m`The boat's velocity relative to the shore is the vector sum of its velocity relative to the water and the water's velocity. The two are perpendicular:

$$
v = \sqrt{(4.0)^2 + (3.0)^2} = 5.0\ \text{m/s}
$$

Adding or subtracting the speeds ($7.0$ or $1.0\ \text{m/s}$) would only be right if the velocities were parallel.`,
    seeAlso: notes2D,
    reviewed: false,
  },
  {
    id: 'pass-ap1-u1-009',
    stem: m`A runner completes exactly one lap of a $400\ \text{m}$ track in $80\ \text{s}$. What are the runner's average speed and the magnitude of their average velocity for the lap?`,
    choices: [
      m`Average speed $5.0\ \text{m/s}$; average velocity $0$`,
      m`Average speed $5.0\ \text{m/s}$; average velocity $5.0\ \text{m/s}$`,
      m`Average speed $0$; average velocity $5.0\ \text{m/s}$`,
      m`Average speed $0$; average velocity $0$`,
    ],
    answer: 0,
    explanation: m`Average speed is total distance over time: $400/80 = 5.0\ \text{m/s}$. Average velocity is displacement over time; after one full lap the runner is back at the start, so the displacement, and the average velocity, are zero.`,
    seeAlso: notes1D,
    reviewed: false,
  },
  {
    id: 'pass-ap1-u1-010',
    stem: 'An object is dropped from rest. Ignoring air resistance, how far does it fall during the second second of its fall (from t = 1.0 s to t = 2.0 s)?',
    choices: [m`$4.9\ \text{m}$`, m`$9.8\ \text{m}$`, m`$14.7\ \text{m}$`, m`$19.6\ \text{m}$`],
    answer: 2,
    explanation: m`Find the total distance fallen at each time with $y = \tfrac{1}{2}gt^2$, then subtract:

$$
y(2.0) - y(1.0) = \tfrac{1}{2}(9.8)(2.0)^2 - \tfrac{1}{2}(9.8)(1.0)^2 = 19.6 - 4.9 = 14.7\ \text{m}
$$

In successive equal time intervals from rest, the distances are in the ratio $1:3:5:\dots$`,
    seeAlso: freeFall,
    reviewed: false,
  },
];
