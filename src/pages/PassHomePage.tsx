import { Link, useSearchParams } from 'react-router-dom';
import { AP_COURSES } from '../data/apCourses';
import { PASS, usePassCatalog, usePassStatus } from '../data/pass';
import { BetaLabel } from '../components/BetaLabel';

/** /pass: the pass holder's list of units, or a prompt to buy or sign in. */
export const PassHomePage = () => {
  const status = usePassStatus();
  const counts = usePassCatalog()?.counts;
  const [params] = useSearchParams();

  if (status === null) return <p className="text-gray-500">Loading…</p>;
  if (status === 'error') return <p>The pass is not available right now. Please try again later.</p>;

  if (!status.active) {
    return (
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-3xl font-bold">{PASS.name}</h1>
        <p className="mt-4 text-gray-700 dark:text-gray-300">This page is for pass holders. This browser isn't signed in.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <Link to="/pass/restore" className="px-5 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
            I bought it: email me a sign-in link
          </Link>
          <Link to="/ap-physics-pass" className="px-5 py-2 font-medium border border-blue-600 rounded-lg text-blue-700 dark:text-blue-300">
            About the pass
          </Link>
        </div>
      </div>
    );
  }

  const signOut = async () => {
    await fetch('/api/pass/logout', { method: 'POST' });
    window.location.href = '/ap-physics-pass';
  };

  return (
    <div className="max-w-4xl mx-auto">
      {status.beta && <BetaLabel className="mb-6" />}
      {params.get('welcome') && (
        <div className="p-4 mb-6 border border-green-300 rounded-lg bg-green-50 dark:bg-green-950 dark:border-green-800">
          <p className="font-semibold">Thanks for buying the pass!</p>
          <p className="text-sm">
            A receipt is on its way from Stripe. To use the pass on another device, sign in there with {status.email}.
          </p>
        </div>
      )}
      <h1 className="text-3xl font-bold">{PASS.name}</h1>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        Signed in as {status.email}. Access until {PASS.accessUntil}.{' '}
        <button type="button" onClick={signOut} className="text-blue-600 underline dark:text-blue-400">
          Sign out on this device
        </button>
      </p>

      {AP_COURSES.map((course) => (
        <section key={course.slug} className="mt-8">
          <h2 className="text-2xl font-bold">{course.title}</h2>
          <ul className="grid gap-3 mt-4 sm:grid-cols-2">
            {course.units.map((unit) => {
              const n = counts?.[`${course.slug}/${unit.slug}`] ?? 0;
              return (
                <li key={unit.slug}>
                  {n > 0 ? (
                    <Link
                      to={`/pass/${course.slug}/${unit.slug}`}
                      className="block p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-500 dark:bg-gray-800 dark:border-gray-700"
                    >
                      <span className="text-sm text-blue-600 dark:text-blue-400">Unit {unit.number}</span>
                      <span className="block font-semibold">{unit.title}</span>
                      <span className="text-sm text-gray-600 dark:text-gray-300">{n} questions</span>
                    </Link>
                  ) : (
                    <div className="p-4 border border-gray-200 border-dashed rounded-xl dark:border-gray-700">
                      <span className="text-sm text-gray-500">Unit {unit.number}</span>
                      <span className="block font-semibold text-gray-500">{unit.title}</span>
                      <span className="text-sm text-gray-500">{counts ? 'Questions coming soon' : 'Loading…'}</span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
};

export default PassHomePage;
