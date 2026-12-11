import { Link, useParams } from 'react-router-dom';
import { ApCourse, findUnit, Link as UnitLink } from '../data/apCourses';
import { NotFoundPage } from './NotFoundPage';
import { practiceFor } from '../data/practice';

const LinkList = ({ items }: { items: UnitLink[] }) => (
  <ul className="space-y-2">
    {items.map((item) => (
      <li key={item.url}>
        <Link to={item.url} className="text-blue-600 hover:underline dark:text-blue-400">
          {item.title}
        </Link>
      </li>
    ))}
  </ul>
);

/** One AP unit: summary, key ideas, and where to study it on GammaPhysics. */
export const ApUnitPage = ({ courseSlug }: { courseSlug: ApCourse['slug'] }) => {
  const { unitSlug } = useParams();
  const found = findUnit(courseSlug, unitSlug);
  if (!found) return <NotFoundPage />;
  const { course, unit } = found;
  const index = course.units.indexOf(unit);
  const prev = course.units[index - 1];
  const next = course.units[index + 1];
  const practiceCount = practiceFor(course.slug, unit.slug).length;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to={`/${course.slug}`} className="text-sm text-blue-600 hover:underline dark:text-blue-400">
        ← {course.title}
      </Link>
      <p className="mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400">
        {course.shortTitle} · Unit {unit.number} · {unit.weight} of the exam
      </p>
      <h1 className="mt-1 mb-4 text-3xl font-bold sm:text-4xl">{unit.title}</h1>
      <p className="mb-8 text-lg text-gray-700 dark:text-gray-300">{unit.summary}</p>

      <section className="p-6 mb-8 rounded-xl bg-blue-50 dark:bg-gray-800">
        <h2 className="mb-3 text-xl font-semibold">Key ideas</h2>
        <ul className="pl-5 space-y-2 list-disc">
          {unit.keyIdeas.map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-xl font-semibold">Study notes</h2>
        <LinkList items={unit.notes} />
      </section>

      {unit.sims.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">Interactive simulations</h2>
          <LinkList items={unit.sims} />
        </section>
      )}

      <section className="mb-8">
        <h2 className="mb-3 text-xl font-semibold">Practice</h2>
        {practiceCount > 0 ? (
          <Link
            to={`/practice/${course.slug}/${unit.slug}`}
            className="inline-block px-5 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            {practiceCount} practice questions with worked answers
          </Link>
        ) : (
          <p className="text-gray-600 dark:text-gray-400">
            AP-style practice questions for this unit are being written and reviewed.
          </p>
        )}
      </section>

      {unit.beyond.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-1 text-xl font-semibold">Going further</h2>
          <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
            Beyond what {course.shortTitle} asks for: useful for AP Physics C or university courses.
          </p>
          <LinkList items={unit.beyond} />
        </section>
      )}

      <nav className="flex justify-between gap-4 pt-6 mt-10 border-t border-gray-200 dark:border-gray-700" aria-label="Units">
        {prev ? (
          <Link to={`/${course.slug}/${prev.slug}`} className="text-blue-600 hover:underline dark:text-blue-400">
            ← Unit {prev.number}: {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/${course.slug}/${next.slug}`} className="text-right text-blue-600 hover:underline dark:text-blue-400">
            Unit {next.number}: {next.title} →
          </Link>
        )}
      </nav>
    </div>
  );
};

export default ApUnitPage;
