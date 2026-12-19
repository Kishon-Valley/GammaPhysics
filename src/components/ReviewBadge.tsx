import { badgeText, type ReviewMeta } from '../data/reviewLevels';

/**
 * The exact "Checked by ..." badge for a reviewed question, or nothing if it has
 * no review level. (Unreviewed questions are never shown in production.)
 */
export const ReviewBadge = ({ meta, className = '' }: { meta: ReviewMeta & { reviewed?: boolean }; className?: string }) => {
  const text = meta.reviewed === false ? null : badgeText(meta);
  if (!text) return null;
  return <p className={`text-sm text-green-800 dark:text-green-300 ${className}`}>{text}</p>;
};
