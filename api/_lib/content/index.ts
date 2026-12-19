// Pass-only practice content. It lives under api/ so it is bundled into the
// serverless functions and never shipped to the browser; it is sent only to
// pass holders by /api/pass/questions.
//
// TRUST RULE (same as the free questions): an item is served only when it is
// reviewed, meaning a named physics teacher or physics graduate has worked it
// and checked the answer and explanation (policy in src/data/reviewLevels.ts).
// Reviews are logged in content-review/log.csv and applied by
// `node scripts/apply-review.mjs --write`, which regenerates
// reviews.generated.ts; leave `reviewed: false` in the item sources.
// PASS_SHOW_DRAFTS=true serves drafts too, for preview builds only.

import { AP1_U1 } from './ap1-u1.js';
import { AP1_U2_U8 } from './ap1-u2-u8.js';
import { AP2_U9_U15 } from './ap2-u9-u15.js';
import { PASS_REVIEWS } from './reviews.generated.js';

/** Keep in step with REVIEW_LEVELS in src/data/reviewLevels.ts. */
export const REVIEW_LEVELS = ['ap-teacher', 'teacher', 'physics-grad', 'author-physics-grad'] as const;
export type ReviewLevel = (typeof REVIEW_LEVELS)[number];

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

export interface PassMcq {
  id: string;
  /** Markdown; maths in $...$ or $$...$$. */
  stem: string;
  choices: string[];
  answer: number;
  explanation: string;
  /** Optional link to the simulation or notes page that shows the idea. */
  seeAlso?: { title: string; url: string };
  reviewed: boolean;
  /** Reviewer's name, present only if they agreed to be credited. */
  reviewedBy?: string;
  reviewLevel?: ReviewLevel;
  /** YYYY-MM-DD */
  reviewedOn?: string;
  /** Human-written numeric check (see NumericCheck). Not a review; stripped before sending to the browser. */
  check?: NumericCheck;
}

function withCourse(course: string, byUnit: Record<string, PassMcq[]>): Record<string, PassMcq[]> {
  return Object.fromEntries(Object.entries(byUnit).map(([unit, items]) => [`${course}/${unit}`, items]));
}

/** Adds the logged review, if any, to an item. */
function withReview(q: PassMcq): PassMcq {
  const r = PASS_REVIEWS[q.id];
  return r ? { ...q, ...r, reviewed: true } : q;
}

/** Every item, reviewed or not, keyed by `${course}/${unit}` (slugs from src/data/apCourses.ts). */
export const PASS_BANK: Record<string, PassMcq[]> = Object.fromEntries(
  Object.entries({
    'ap-physics-1/unit-1-kinematics': AP1_U1,
    ...withCourse('ap-physics-1', AP1_U2_U8),
    ...withCourse('ap-physics-2', AP2_U9_U15),
  }).map(([key, items]) => [key, items.map(withReview)])
);

function visible(items: PassMcq[]): PassMcq[] {
  return process.env.PASS_SHOW_DRAFTS === 'true' ? items : items.filter((q) => q.reviewed);
}

export function passQuestions(course: string, unit: string): PassMcq[] {
  // The numeric check is a build-time tool; buyers don't need it.
  return visible(PASS_BANK[`${course}/${unit}`] ?? []).map((q) => ({ ...q, check: undefined }));
}

/** How many questions each unit has right now (safe to show to anyone). */
export function passCatalog(): Record<string, number> {
  return Object.fromEntries(Object.entries(PASS_BANK).map(([key, items]) => [key, visible(items).length]));
}

export type LevelCounts = Partial<Record<ReviewLevel | 'unlabelled', number>>;

/** Per course, how many visible questions were checked at each review level (safe to show to anyone). */
export function passLevels(): Record<string, LevelCounts> {
  const out: Record<string, LevelCounts> = {};
  for (const [key, items] of Object.entries(PASS_BANK)) {
    const course = key.split('/')[0];
    const counts = (out[course] ??= {});
    for (const q of visible(items)) {
      const level = q.reviewed && q.reviewLevel ? q.reviewLevel : 'unlabelled';
      counts[level] = (counts[level] ?? 0) + 1;
    }
  }
  return out;
}
