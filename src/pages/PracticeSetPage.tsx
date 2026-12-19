import { Link, useParams } from 'react-router-dom';
import { findUnit } from '../data/apCourses';
import { practiceFor } from '../data/practice';
import { McqCard } from '../components/McqCard';
import { WaitlistForm } from '../components/WaitlistForm';
import { NotFoundPage } from './NotFoundPage';

/** Practice questions for one AP unit, e.g. /practice/ap-physics-1/unit-1-kinematics. */
export const PracticeSetPage = () => {
  const { course: courseSlug, unit: unitSlug } = useParams();
  const found = findUnit(courseSlug, unitSlug);
  if (!found) return <NotFoundPage />;
  const { course, unit } = found;
  const questions = practiceFor(course.slug, unit.slug);
  const unitUrl = `/${course.slug}/${unit.slug}`;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to={unitUrl} className="text-sm text-blue-600 hover:underline dark:text-blue-400">
        ← {course.shortTitle} Unit {unit.number}: {unit.title}
      </Link>
      <h1 className="mt-2 mb-2 text-3xl font-bold">
        {course.shortTitle} Unit {unit.number} Practice: {unit.title}
      </h1>

      {questions.length === 0 ? (
        <div className="p-6 mt-6 text-center rounded-xl bg-blue-50 dark:bg-gray-800">
          <p className="mb-4 text-lg">
            Practice questions for this unit are being written. We publish each one only after a named physics teacher or physics graduate
            has worked it and checked the answer.
          </p>
          <Link to={unitUrl} className="inline-block px-6 py-3 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
            Study the unit notes
          </Link>
        </div>
      ) : (
        <>
          <p className="mb-8 text-gray-600 dark:text-gray-300">
            Multiple-choice questions in the AP style. Pick an answer, check it, then read the worked explanation.
          </p>
          <div className="space-y-6">
            {questions.map((q, i) => (
              <McqCard key={q.id} q={q} number={i + 1} />
            ))}
          </div>
        </>
      )}
      <WaitlistForm source="practice" className="mt-10" />
    </div>
  );
};

export default PracticeSetPage;
