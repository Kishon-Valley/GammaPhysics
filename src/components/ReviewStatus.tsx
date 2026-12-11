import { Link } from 'react-router-dom';
import { reviewFor } from '../data/reviewStatus';
import { isUniversityLevel } from '../seo';

/** Shows whether a notes page has been checked by a person, and how to report an error. */
export const ReviewStatus = ({ pathname }: { pathname: string }) => {
  const review = reviewFor(pathname);
  const university = isUniversityLevel(pathname);
  const report = (
    <Link to={`/contact?page=${encodeURIComponent(pathname)}`} className="font-medium underline">
      Report an error
    </Link>
  );

  return (
    <div className="flex flex-col gap-2 mb-6 text-sm">
      {university && (
        <p className="px-4 py-2 text-purple-900 bg-purple-50 rounded-lg dark:bg-purple-950 dark:text-purple-100">
          <strong>University level.</strong> This page goes beyond high-school and AP Physics.
        </p>
      )}
      {review ? (
        <p className="px-4 py-2 text-green-900 bg-green-50 rounded-lg dark:bg-green-950 dark:text-green-100">
          <strong>Reviewed</strong> by {review.reviewer} on {review.date}. Spotted a mistake? {report}.
        </p>
      ) : (
        <p className="px-4 py-2 text-amber-900 bg-amber-50 rounded-lg dark:bg-amber-950 dark:text-amber-100">
          <strong>Draft.</strong> Written with AI assistance and not yet checked by a physics teacher. Spotted a mistake?{' '}
          {report}.
        </p>
      )}
    </div>
  );
};
