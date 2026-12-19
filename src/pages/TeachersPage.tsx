import { Link } from 'react-router-dom';
import { AP_COURSES } from '../data/apCourses';
import { reviewedPracticeFor } from '../data/practice';

// Build-time flags (Vercel env vars, read when the site is built). Both are OFF
// unless set to "true", and each needs the owner's OK:
//   VITE_SHOW_CLASSROOM_LICENCE  shows the Classroom/School licence offer. Turn on only once
//                                the licence checkout (main plan Spec 2, steps 2-6) is live.
//   VITE_SHOW_VOLUNTEER_OFFER    shows the free-licence-for-checking line (decision D4).
const SHOW_LICENCE = import.meta.env.VITE_SHOW_CLASSROOM_LICENCE === 'true';
const SHOW_VOLUNTEER = import.meta.env.VITE_SHOW_VOLUNTEER_OFFER === 'true';

const link = 'text-blue-600 underline dark:text-blue-400';

/** /teachers: what's free for AP Physics classrooms, privacy, review status and accessibility. */
export const TeachersPage = () => {
  const units = AP_COURSES.flatMap((course) =>
    course.units.map((unit) => ({ course, unit, n: reviewedPracticeFor(course.slug, unit.slug).length }))
  );
  const checked = units.filter((u) => u.n > 0);
  const totalChecked = checked.reduce((a, u) => a + u.n, 0);

  return (
    <div className="max-w-3xl mx-auto">
      <p className="text-sm font-semibold tracking-wide text-blue-600 uppercase dark:text-blue-400">For AP Physics 1 and 2 teachers</p>
      <h1 className="mt-2 text-4xl font-bold">GammaPhysics in your classroom</h1>
      <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
        Free interactive simulations, unit study guides and practice questions for AP Physics 1 and 2. Students don't need accounts, and you
        can share or embed everything below.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Free for your classroom</h2>
        <ul className="mt-4 space-y-4">
          <li>
            <strong>Interactive simulations.</strong> Free fall with air resistance, forces and motion, conservation of energy and momentum,
            and simple harmonic motion. Each one has a <em>Share to Google Classroom</em> button and an embed code for your own site or LMS.{' '}
            <Link to="/simulations" className={link}>
              Browse the simulations
            </Link>
            .
          </li>
          <li>
            <strong>Unit study guides.</strong> Every unit of{' '}
            <Link to="/ap-physics-1" className={link}>
              AP Physics 1
            </Link>{' '}
            and{' '}
            <Link to="/ap-physics-2" className={link}>
              AP Physics 2
            </Link>
            , with exam weightings, key ideas, notes and the matching simulation.
          </li>
          <li>
            <strong>Practice questions with worked explanations.</strong>{' '}
            {totalChecked > 0
              ? `${totalChecked} checked question${totalChecked === 1 ? '' : 's'} across ${checked.length} unit${checked.length === 1 ? '' : 's'} so far.`
              : 'The first checked practice sets are being prepared.'}{' '}
            We publish a question only after a named physics teacher or physics graduate has worked it and checked the answer. Each one says who
            checked it.
          </li>
          <li>
            <strong>Printable sheets.</strong>{' '}
            {checked.length > 0 ? (
              <>
                A print-ready version of each unit's checked questions, with space for names, that you can save as a PDF:
                <ul className="mt-2 ml-5 space-y-1 list-disc">
                  {checked.map(({ course, unit, n }) => (
                    <li key={`${course.slug}/${unit.slug}`}>
                      <Link to={`/print/${course.slug}/${unit.slug}`} className={link}>
                        {course.shortTitle} Unit {unit.number}: {unit.title}
                      </Link>{' '}
                      ({n} question{n === 1 ? '' : 's'})
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              "Print-ready sheets appear here as each unit's questions are checked."
            )}
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Student privacy</h2>
        <p className="mt-3 text-gray-700 dark:text-gray-300">
          Students need no accounts, and GammaPhysics collects no student names or email addresses. The simulations and practice questions run
          in the browser. We count page views with Vercel Web Analytics, which uses no cookies and doesn't identify anyone. Details are in the{' '}
          <Link to="/privacy" className={link}>
            privacy policy
          </Link>
          .
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">How the questions are checked</h2>
        <p className="mt-3 text-gray-700 dark:text-gray-300">
          Questions are drafted with AI assistance, then worked independently by a named physics teacher or physics graduate before they go
          live. Each question shows who checked it and when, and AI checks never count. Every question has a "Report an error" link; fixed
          mistakes are listed in the{' '}
          <Link to="/changelog" className={link}>
            corrections log
          </Link>
          .
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Accessibility</h2>
        <p className="mt-3 text-gray-700 dark:text-gray-300">
          Support is partial. The notes and practice questions are ordinary web pages that work with a keyboard and screen readers. Most
          simulation controls are standard sliders and buttons, but the animations themselves have no text description yet, and rotating or
          zooming the 3D views needs a mouse or touch screen. If something blocks one of your students,{' '}
          <Link to="/contact?page=/teachers" className={link}>
            tell us
          </Link>{' '}
          and we'll prioritise it.
        </p>
      </section>

      {SHOW_LICENCE && (
        <section className="p-6 mt-10 border border-blue-200 rounded-2xl bg-blue-50 dark:bg-gray-800 dark:border-gray-700">
          <h2 className="text-2xl font-bold">Classroom and School licences</h2>
          <p className="mt-3 text-gray-700 dark:text-gray-300">
            Everything above stays free. A Classroom licence ($59, spring 2027) gives your classes a class code for the AP Physics Exam Pass
            practice, with no student emails collected, plus printable answer keys. A School licence ($299) covers every teacher and student at
            one school site.{' '}
            <Link to="/contact?page=/teachers" className={link}>
              Request a quote or pay by purchase order
            </Link>
            .
          </p>
        </section>
      )}

      {SHOW_VOLUNTEER && (
        <p className="p-4 mt-6 rounded-lg bg-green-50 text-green-900 dark:bg-green-950 dark:text-green-100">
          Teachers who check one unit's questions get a free Classroom licence for 2026-27 and credit on that unit (if they want it).{' '}
          <Link to="/contact?page=/teachers" className="underline">
            Get in touch
          </Link>
          .
        </p>
      )}

      <p className="mt-10 text-gray-700 dark:text-gray-300">
        Questions or suggestions?{' '}
        <Link to="/contact?page=/teachers" className={link}>
          Use the contact page
        </Link>
        .
      </p>
      <p className="mt-6 text-xs text-gray-500 dark:text-gray-400">
        GammaPhysics is independent. AP® is a trademark registered by the College Board, which is not affiliated with, and does not endorse,
        GammaPhysics.
      </p>
    </div>
  );
};

export default TeachersPage;
