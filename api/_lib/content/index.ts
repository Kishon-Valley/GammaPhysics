// Pass-only practice content. It lives under api/ so it is bundled into the
// serverless functions and never shipped to the browser; it is sent only to
// pass holders by /api/pass/questions.
//
// TRUST RULE (same as the free questions): an item is served only when
// `reviewed: true`, meaning a person has worked it and checked the answer and
// explanation. PASS_SHOW_DRAFTS=true serves drafts too, for preview builds only.

import { AP1_U1 } from './ap1-u1.js';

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
}

/** Keyed by `${course}/${unit}`, using the slugs in src/data/apCourses.ts. */
const BANK: Record<string, PassMcq[]> = {
  'ap-physics-1/unit-1-kinematics': AP1_U1,
};

function visible(items: PassMcq[]): PassMcq[] {
  return process.env.PASS_SHOW_DRAFTS === 'true' ? items : items.filter((q) => q.reviewed);
}

export function passQuestions(course: string, unit: string): PassMcq[] {
  return visible(BANK[`${course}/${unit}`] ?? []);
}

/** How many questions each unit has right now (safe to show to anyone). */
export function passCatalog(): Record<string, number> {
  return Object.fromEntries(Object.entries(BANK).map(([key, items]) => [key, visible(items).length]));
}
