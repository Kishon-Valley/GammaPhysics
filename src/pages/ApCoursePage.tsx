import { Link } from 'react-router-dom';
import { ApCourse, findCourse } from '../data/apCourses';
import { WaitlistForm } from '../components/WaitlistForm';

/** Landing page for one AP course: every unit with its exam weighting. */
export const ApCoursePage = ({ courseSlug }: { courseSlug: ApCourse['slug'] }) => {
  const course = findCourse(courseSlug)!;
  const other = courseSlug === 'ap-physics-1' ? findCourse('ap-physics-2')! : findCourse('ap-physics-1')!;

  return (
    <div className="max-w-5xl mx-auto">
      <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Free AP study guide</p>
      <h1 className="mt-1 mb-3 text-3xl font-bold sm:text-4xl">{course.title}</h1>
      <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">
        Every unit of the {course.shortTitle} course, with its share of the exam, the key ideas, and links to notes and
        interactive simulations. Exam weightings come from the{' '}
        <a href={course.collegeBoardUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline dark:text-blue-400">
          College Board course page
        </a>
        .
      </p>

      <ol className="grid gap-4 sm:grid-cols-2">
        {course.units.map((unit) => (
          <li key={unit.slug}>
            <Link
              to={`/${course.slug}/${unit.slug}`}
              className="flex flex-col h-full p-5 transition-shadow bg-white border border-gray-200 rounded-xl hover:shadow-lg dark:bg-gray-800 dark:border-gray-700"
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">Unit {unit.number}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">{unit.weight} of exam</span>
              </span>
              <span className="mt-1 text-lg font-semibold">{unit.title}</span>
              <span className="mt-2 text-gray-600 dark:text-gray-300">{unit.summary}</span>
            </Link>
          </li>
        ))}
      </ol>

      <WaitlistForm source="course" className="mt-10" />

      <p className="mt-10 text-gray-600 dark:text-gray-300">
        Also see the{' '}
        <Link to={`/${other.slug}`} className="text-blue-600 underline dark:text-blue-400">
          {other.title}
        </Link>{' '}
        study guide.
      </p>
    </div>
  );
};

export default ApCoursePage;
