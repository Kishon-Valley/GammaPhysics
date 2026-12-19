// EXAMPLE ITEMS FOR `node scripts/verify-numeric.mjs --self-test` ONLY.
// These are made-up test items, not site content: they are never shown,
// sold or counted, and they are not anyone's review. Real `check` blocks are
// written by a person who has worked the question, in the question source.
import type { NumericCheck } from '../../src/data/practice/index.ts';

interface ExampleItem {
  id: string;
  stem: string;
  choices: string[];
  answer: number;
  check: NumericCheck;
  /** What the self-test expects the script to report. */
  expect: 'pass' | 'fail' | 'warn';
}

export const EXAMPLE_ITEMS: ExampleItem[] = [
  {
    // EXAMPLE 1: correct key, so the check should pass.
    id: 'EXAMPLE-correct-key',
    stem: 'EXAMPLE: a ball is dropped from rest from 20 m. How long does it take to fall? (g = 9.8 m/s²)',
    choices: ['1.4 s', '2.0 s', '2.9 s', '4.1 s'],
    answer: 1,
    check: { givens: { h: 20, g: 9.8 }, compute: 'sqrt(2 * h / g)', tolerance: 0.02 },
    expect: 'pass',
  },
  {
    // EXAMPLE 2: deliberately wrong key (should be B), so the check should fail.
    id: 'EXAMPLE-wrong-key',
    stem: 'EXAMPLE: a block slides down a frictionless 30° ramp. What is its acceleration? (g = 9.8 m/s²)',
    choices: ['$2.5\\ \\text{m/s}^2$', '$4.9\\ \\text{m/s}^2$', '$8.5\\ \\text{m/s}^2$', '$9.8\\ \\text{m/s}^2$'],
    answer: 2,
    check: { givens: { g: 9.8, theta: 30 }, compute: 'g * sind(theta)' },
    expect: 'fail',
  },
  {
    // EXAMPLE 3: two choices within tolerance of the answer, so the key is ambiguous.
    id: 'EXAMPLE-ambiguous-choices',
    stem: 'EXAMPLE: a 1.2 × 10³ N force acts on a 400 kg cart. What is its acceleration?',
    choices: ['$3.0\\ \\text{m/s}^2$', '$3.05\\ \\text{m/s}^2$', '$1.2 \\times 10^{3}\\ \\text{m/s}^2$', '$0.33\\ \\text{m/s}^2$'],
    answer: 0,
    check: { givens: { F: 1.2e3, m: 400 }, compute: 'F / m', tolerance: 0.02 },
    expect: 'warn',
  },
];
