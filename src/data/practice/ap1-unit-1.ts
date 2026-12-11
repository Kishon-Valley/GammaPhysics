import type { McqQuestion } from './index';

// AP Physics 1, Unit 1: Kinematics. Drafts: set `reviewed: true` only after a
// person has worked each problem and checked the answer and explanation.
// Uses g = 9.8 m/s², as on the AP equation sheet.

export const AP1_UNIT_1: McqQuestion[] = [
  {
    id: 'ap1-u1-001',
    stem: 'A car starts from rest and speeds up uniformly to $24\\ \\text{m/s}$ in $6.0\\ \\text{s}$. How far does it travel in that time?',
    choices: ['36 m', '72 m', '144 m', '288 m'],
    answer: 1,
    explanation:
      'With constant acceleration, the average velocity is the mean of the initial and final velocities:\n\n$$\n\\Delta x = \\frac{v_0 + v}{2}\\,t = \\frac{0 + 24\\ \\text{m/s}}{2}(6.0\\ \\text{s}) = 72\\ \\text{m}\n$$\n\nChoice 144 m comes from forgetting to average (using $vt$ with the final speed).',
    reviewed: false,
  },
  {
    id: 'ap1-u1-002',
    stem: 'An object’s velocity decreases steadily from $+10\\ \\text{m/s}$ at $t = 0$ to $-10\\ \\text{m/s}$ at $t = 4.0\\ \\text{s}$. Which statement is true at $t = 2.0\\ \\text{s}$?',
    choices: [
      'Its velocity and acceleration are both zero.',
      'Its velocity is zero and its acceleration is $-5.0\\ \\text{m/s}^2$.',
      'Its velocity is $-5.0\\ \\text{m/s}$ and its acceleration is zero.',
      'Its displacement since $t = 0$ is zero.',
    ],
    answer: 1,
    explanation:
      'The velocity changes linearly, so it passes through zero halfway, at $t = 2.0\\ \\text{s}$. The acceleration is the slope of the velocity–time graph and is the same at every instant:\n\n$$\na = \\frac{\\Delta v}{\\Delta t} = \\frac{-10 - 10}{4.0} = -5.0\\ \\text{m/s}^2\n$$\n\nAn object can be momentarily at rest while still accelerating. The displacement from 0 to 2.0 s is the area under the graph, $\\tfrac{1}{2}(10)(2.0) = 10\\ \\text{m}$, not zero.',
    reviewed: false,
  },
  {
    id: 'ap1-u1-003',
    stem: 'A ball is thrown horizontally at $8.0\\ \\text{m/s}$ from the top of a cliff $20\\ \\text{m}$ high. Ignoring air resistance, how far from the base of the cliff does it land?',
    choices: ['8.1 m', '16 m', '20 m', '32 m'],
    answer: 1,
    explanation:
      'Treat the vertical and horizontal motions separately. Vertically the ball starts with zero velocity and falls $20\\ \\text{m}$:\n\n$$\nt = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2(20)}{9.8}} \\approx 2.0\\ \\text{s}\n$$\n\nHorizontally it moves at a constant $8.0\\ \\text{m/s}$ for that time:\n\n$$\nx = v_x t = (8.0)(2.02) \\approx 16\\ \\text{m}\n$$',
    reviewed: false,
  },
  {
    id: 'ap1-u1-004',
    stem: 'Ball A is dropped from rest. At the same instant, identical ball B is thrown horizontally from the same height. Ignoring air resistance, which ball reaches the level ground first?',
    choices: ['Ball A', 'Ball B', 'They land at the same time.', 'It depends on how fast ball B is thrown.'],
    answer: 2,
    explanation:
      'Both balls start with zero vertical velocity and have the same vertical acceleration, $g$, so their vertical motions are identical and they fall the same height in the same time. Ball B’s horizontal velocity does not affect its vertical motion; it only makes B land farther away.',
    reviewed: false,
  },
  {
    id: 'ap1-u1-005',
    stem: 'A projectile is launched at $30^\\circ$ above the horizontal over level ground. Ignoring air resistance, which describes it at the highest point of its path?',
    choices: [
      'Velocity zero; acceleration zero.',
      'Velocity zero; acceleration $g$ downward.',
      'Velocity horizontal and not zero; acceleration zero.',
      'Velocity horizontal and not zero; acceleration $g$ downward.',
    ],
    answer: 3,
    explanation:
      'At the top, only the vertical component of velocity is zero. The horizontal component, $v_0 \\cos 30^\\circ$, stays constant throughout the flight, so the velocity is horizontal and not zero. Gravity acts the whole time, so the acceleration is $g$ downward at every point, including the top.',
    reviewed: false,
  },
  {
    id: 'ap1-u1-006',
    stem: 'A stone is dropped from rest and falls freely for $3.0\\ \\text{s}$. Ignoring air resistance, what is its speed at that moment?',
    choices: ['9.8 m/s', '29 m/s', '44 m/s', '88 m/s'],
    answer: 1,
    explanation:
      'Starting from rest with constant acceleration $g$:\n\n$$\nv = g t = (9.8\\ \\text{m/s}^2)(3.0\\ \\text{s}) \\approx 29\\ \\text{m/s}\n$$\n\n44 m/s is not a speed: $44\\ \\text{m}$ is the distance fallen, $\\tfrac{1}{2} g t^2$.',
    reviewed: false,
  },
];
