// Human review record for notes pages. A page is a "draft" until a named
// physics teacher or physics graduate has checked it against the AP course
// framework and a standard textbook (policy in ./reviewLevels.ts).
//
// Don't edit this by hand: log the review in content-review/log.csv with the
// page path as the id (e.g. /classical-mechanics/kinematics/motion-one-dimension)
// and run `node scripts/apply-review.mjs --write`.

import { NOTES_REVIEWS } from './reviews.generated';
import type { ReviewLevel, ReviewMeta } from './reviewLevels';

export interface Review extends ReviewMeta {
  reviewLevel: ReviewLevel;
  reviewedOn: string; // YYYY-MM-DD
}

export const REVIEWED: Record<string, Review> = NOTES_REVIEWS;

export function reviewFor(pathname: string): Review | undefined {
  return REVIEWED[pathname];
}
