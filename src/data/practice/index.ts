// AP-style practice questions, grouped by course and unit.
//
// TRUST RULE: a question is shown on the live site only when it is reviewed,
// meaning a named physics teacher or physics graduate has worked the problem
// and checked the answer and explanation (policy in src/data/reviewLevels.ts).
// Reviews are logged in content-review/log.csv and applied by
// `node scripts/apply-review.mjs --write`, which regenerates
// src/data/reviews.generated.ts; leave `reviewed: false` in the item sources.
// Unreviewed questions are displayed only in local development (`npm run dev`)
// so a reviewer can check them. (They are still present in the production
// JavaScript, just never rendered.)

import { AP1_UNIT_1 } from './ap1-unit-1';
import { AP1_UNITS_2_8 } from './ap1-units-2-8';
import { AP2_UNITS_9_15 } from './ap2-units-9-15';
import { QUESTION_REVIEWS } from '../reviews.generated';
import type { ReviewMeta } from '../reviewLevels';

/**
 * Optional numeric check, written by a person who has worked the question, for
 * scripts/verify-numeric.mjs: `compute` is an expression over `givens` whose value
 * should match the number in the keyed choice (relative `tolerance`, default 0.02).
 * Functions: sqrt, abs, exp, ln, log10, sin/cos/tan (radians), sind/cosd/tand (degrees),
 * asin/acos/atan (+ d versions), min, max, hypot; constant pi; operators + - * / ^.
 * A passing check is a signal only and never makes a question reviewed.
 */
export interface NumericCheck {
  givens?: Record<string, number>;
  compute: string;
  tolerance?: number;
}

export interface McqQuestion extends ReviewMeta {
  id: string;
  /** Markdown; maths in $...$ or $$...$$. */
  stem: string;
  choices: string[];
  /** Index into `choices`. */
  answer: number;
  /** Markdown worked explanation. */
  explanation: string;
  reviewed: boolean;
  /** Human-written numeric check (see NumericCheck). Not a review. */
  check?: NumericCheck;
}

function prefixKeys(course: string, byUnit: Record<string, McqQuestion[]>) {
  return Object.fromEntries(Object.entries(byUnit).map(([unit, qs]) => [`${course}/${unit}`, qs]));
}

/** Adds the logged review, if any, to a question. */
function withReview(q: McqQuestion): McqQuestion {
  const r = QUESTION_REVIEWS[q.id];
  return r ? { ...q, ...r, reviewed: true } : q;
}

/** Every question, reviewed or not, keyed by `${course}/${unit}`. Used by the build scripts too. */
export const PRACTICE_BANK: Record<string, McqQuestion[]> = Object.fromEntries(
  Object.entries({
    'ap-physics-1/unit-1-kinematics': AP1_UNIT_1,
    ...prefixKeys('ap-physics-1', AP1_UNITS_2_8),
    ...prefixKeys('ap-physics-2', AP2_UNITS_9_15),
  }).map(([key, qs]) => [key, qs.map(withReview)])
);

/** Questions that may be shown in this build. */
export function practiceFor(course: string, unit: string): McqQuestion[] {
  const all = PRACTICE_BANK[`${course}/${unit}`] ?? [];
  return import.meta.env.DEV ? all : all.filter((q) => q.reviewed);
}

/** Reviewed questions only, in every build (for printable sheets). */
export function reviewedPracticeFor(course: string, unit: string): McqQuestion[] {
  return (PRACTICE_BANK[`${course}/${unit}`] ?? []).filter((q) => q.reviewed);
}
