import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findUnit } from '../data/apCourses';
import { loadProgress, saveResult } from '../data/pass';
import { McqCard, type McqLike } from '../components/McqCard';
import { NotFoundPage } from './NotFoundPage';

type Load = { state: 'loading' } | { state: 'no_pass' } | { state: 'error' } | { state: 'ok'; questions: McqLike[] };

/** /pass/:course/:unit: pass-only questions, fetched from the server for pass holders. */
export const PassSetPage = () => {
  const { course: courseSlug, unit: unitSlug } = useParams();
  const found = findUnit(courseSlug, unitSlug);
  const [load, setLoad] = useState<Load>({ state: 'loading' });
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!found) return;
    setProgress(loadProgress());
    const q = new URLSearchParams({ course: found.course.slug, unit: found.unit.slug });
    fetch(`/api/pass/questions?${q}`, { credentials: 'same-origin' })
      .then(async (r) => {
        if (r.status === 401) return setLoad({ state: 'no_pass' });
        if (!r.ok) return setLoad({ state: 'error' });
        const d = (await r.json()) as { questions: McqLike[] };
        setLoad({ state: 'ok', questions: d.questions });
      })
      .catch(() => setLoad({ state: 'error' }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseSlug, unitSlug]);

  if (!found) return <NotFoundPage />;
  const { course, unit } = found;

  const questions = load.state === 'ok' ? load.questions : [];
  const right = questions.filter((q) => progress[q.id]).length;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/pass" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
        ← All pass units
      </Link>
      <h1 className="mt-2 text-3xl font-bold">
        {course.shortTitle} Unit {unit.number}: {unit.title}
      </h1>

      {load.state === 'loading' && <p className="mt-6 text-gray-500">Loading questions…</p>}
      {load.state === 'error' && <p className="mt-6">Couldn't load the questions. Please try again.</p>}
      {load.state === 'no_pass' && (
        <p className="mt-6">
          These questions are part of the AP Physics Exam Pass.{' '}
          <Link to="/pass/restore" className="text-blue-600 underline dark:text-blue-400">
            Sign in
          </Link>{' '}
          or{' '}
          <Link to="/ap-physics-pass" className="text-blue-600 underline dark:text-blue-400">
            find out more
          </Link>
          .
        </p>
      )}
      {load.state === 'ok' && questions.length === 0 && <p className="mt-6">Questions for this unit are on their way.</p>}
      {questions.length > 0 && (
        <>
          <p className="mt-2 mb-8 text-gray-600 dark:text-gray-300">
            {right} of {questions.length} answered correctly on this device.{' '}
            <Link to={`/${course.slug}/${unit.slug}`} className="text-blue-600 underline dark:text-blue-400">
              Review the unit guide
            </Link>
          </p>
          <div className="space-y-6">
            {questions.map((q, i) => (
              <McqCard key={q.id} q={q} number={i + 1} previous={progress[q.id]} onChecked={(ok) => setProgress(saveResult(q.id, ok))} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default PassSetPage;
