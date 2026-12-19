// Who checked a question or note, and the exact badge text shown for it.
//
// Policy (approved 2026-12-18, decision D2): `reviewed: true` needs a real,
// named person who is a physics teacher (AP or other level) or holds a physics
// (or physics-education / engineering-physics) degree, who worked the item
// without looking at the key first. AI tools, scripts, anonymous reports and
// student checks never count. Reviews are recorded in content-review/log.csv
// and applied with `node scripts/apply-review.mjs --write`.
//
// Keep REVIEW_LEVELS in step with api/_lib/content/index.ts and
// scripts/apply-review.mjs.

export const REVIEW_LEVELS = ['ap-teacher', 'teacher', 'physics-grad', 'author-physics-grad'] as const;
export type ReviewLevel = (typeof REVIEW_LEVELS)[number];

export interface ReviewMeta {
  /** Reviewer's name, present only if they agreed to be credited. */
  reviewedBy?: string;
  reviewLevel?: ReviewLevel;
  /** YYYY-MM-DD */
  reviewedOn?: string;
}

/**
 * The site author's physics qualification, e.g. 'BSc Physics, University of Ghana'.
 * Leave empty unless the author really holds a physics degree or has taught physics
 * (decision D1). While empty, "author" reviews are refused and never shown.
 */
export const AUTHOR_QUALIFICATION = '';

/** How each level is described in counts, e.g. "12 by an AP Physics teacher". */
export const LEVEL_PHRASE: Record<ReviewLevel, string> = {
  'ap-teacher': 'by an AP Physics teacher',
  teacher: 'by a physics teacher',
  'physics-grad': 'by a physics graduate',
  'author-physics-grad': "by the site's author",
};

/**
 * The exact badge text for a reviewed item, or null if it has no review level
 * (reviewed items without a level show no badge). The name is left out when the
 * reviewer didn't agree to be credited.
 */
export function badgeText(meta: ReviewMeta): string | null {
  const { reviewLevel: level, reviewedOn: date } = meta;
  if (!level || !date) return null;
  const who = meta.reviewedBy?.trim();
  const detail = (first?: string) => `(${first ? `${first}, ` : ''}${date})`;
  switch (level) {
    case 'ap-teacher':
      return `Checked by an AP Physics teacher ${detail(who)}`;
    case 'teacher':
      return `Checked by a physics teacher ${detail(who)}`;
    case 'physics-grad':
      return `Checked by a physics graduate ${detail(who)}`;
    case 'author-physics-grad':
      return AUTHOR_QUALIFICATION ? `Checked by the site's author ${detail(AUTHOR_QUALIFICATION)}` : null;
    default:
      return null;
  }
}
