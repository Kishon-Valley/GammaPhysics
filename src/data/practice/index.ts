// AP-style practice questions, grouped by course and unit.
//
// TRUST RULE: a question is shown on the live site only when `reviewed: true`,
// meaning a person has worked the problem and checked the answer and
// explanation. Unreviewed questions are displayed only in local development
// (`npm run dev`) so a reviewer can check them. (They are still present in the
// production JavaScript, just never rendered.)

import { AP1_UNIT_1 } from './ap1-unit-1';

export interface McqQuestion {
  id: string;
  /** Markdown; maths in $...$ or $$...$$. */
  stem: string;
  choices: string[];
  /** Index into `choices`. */
  answer: number;
  /** Markdown worked explanation. */
  explanation: string;
  reviewed: boolean;
}

const BANK: Record<string, McqQuestion[]> = {
  'ap-physics-1/unit-1-kinematics': AP1_UNIT_1,
};

/** Questions that may be shown in this build. */
export function practiceFor(course: string, unit: string): McqQuestion[] {
  const all = BANK[`${course}/${unit}`] ?? [];
  return import.meta.env.DEV ? all : all.filter((q) => q.reviewed);
}
