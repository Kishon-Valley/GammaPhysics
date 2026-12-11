// Human review record for notes pages. A page is a "draft" until a qualified
// reviewer has checked it against the AP course framework and a standard
// textbook. Add an entry only after a real review, e.g.:
//
//   '/classical-mechanics/kinematics/motion-one-dimension': {
//     reviewer: 'Jane Doe, high-school physics teacher',
//     date: '2027-01-15',
//   },

export interface Review {
  reviewer: string;
  date: string; // YYYY-MM-DD
}

export const REVIEWED: Record<string, Review> = {};

export function reviewFor(pathname: string): Review | undefined {
  return REVIEWED[pathname];
}
