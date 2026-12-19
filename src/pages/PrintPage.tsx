import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { findUnit } from '../data/apCourses';
import { PRACTICE_BANK, reviewedPracticeFor } from '../data/practice';
import { badgeText } from '../data/reviewLevels';
import { SITE_URL } from '../seo';

// Answer keys (?key=1) are shown only in local development (`npm run dev`) or
// in a build with VITE_PRINT_ANSWER_KEY=true (for producing PDFs; keep it off in
// Production). Later, a Classroom/School licence cookie will unlock them too
// (main plan Spec 2, steps 2-6, not built yet).
const KEY_ALLOWED = import.meta.env.DEV || import.meta.env.VITE_PRINT_ANSWER_KEY === 'true';

const Md = ({ children }: { children: string }) => (
  <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
    {children}
  </ReactMarkdown>
);

const LETTERS = 'ABCDEFGH';

/**
 * /print/:course/:unit: a print-ready sheet of a unit's checked free questions.
 * ?key=1 adds the answer key and explanations (see KEY_ALLOWED). In development,
 * ?drafts=1 includes unchecked drafts, marked "DRAFT: not for sale or classroom use".
 */
export const PrintPage = () => {
  const { course: courseSlug, unit: unitSlug } = useParams();
  const [params] = useSearchParams();
  const found = findUnit(courseSlug, unitSlug);
  if (!found) {
    return (
      <p className="p-8">
        No such unit. <Link to="/teachers" className="underline">Back to the teachers page</Link>.
      </p>
    );
  }
  const { course, unit } = found;
  const drafts = import.meta.env.DEV && params.get('drafts') === '1';
  const questions = drafts ? PRACTICE_BANK[`${course.slug}/${unit.slug}`] ?? [] : reviewedPracticeFor(course.slug, unit.slug);
  const wantKey = params.get('key') === '1';
  const showKey = wantKey && KEY_ALLOWED;
  const onlineUrl = `${SITE_URL}/practice/${course.slug}/${unit.slug}`;
  const title = `${course.shortTitle} Unit ${unit.number}: ${unit.title}`;

  return (
    <div className="max-w-3xl px-6 py-8 mx-auto text-black bg-white print:p-0 print:max-w-none">
      <style>{'@page { margin: 16mm 14mm; } @media print { html, body { background: #fff !important; } }'}</style>

      <div className="flex flex-wrap items-center gap-3 p-4 mb-6 text-sm border border-gray-300 rounded-lg print:hidden">
        <button type="button" onClick={() => window.print()} className="px-4 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
          Print / Save as PDF
        </button>
        {KEY_ALLOWED ? (
          <Link to={wantKey ? '?' : '?key=1'} className="text-blue-700 underline">
            {wantKey ? 'Hide the answer key' : 'Add the answer key'}
          </Link>
        ) : (
          wantKey && <span>The answer key isn't available here.</span>
        )}
        <Link to="/teachers" className="ml-auto text-blue-700 underline">
          Teachers page
        </Link>
      </div>

      {drafts && (
        <p className="p-3 mb-4 font-bold text-center text-red-800 border-2 border-red-700">
          DRAFT: includes unchecked questions. Not for sale or classroom use.
        </p>
      )}

      <header className="pb-3 mb-6 border-b-2 border-black">
        <p className="text-sm">GammaPhysics practice sheet</p>
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="grid grid-cols-3 gap-6 mt-4 text-sm">
          <span>Name: ______________________</span>
          <span>Class: ____________</span>
          <span>Date: ____________</span>
        </div>
      </header>

      {questions.length === 0 ? (
        <p>No checked questions for this unit yet.</p>
      ) : (
        <ol className="space-y-6">
          {questions.map((q, i) => (
            <li key={q.id} className="break-inside-avoid">
              <div className="flex gap-2">
                <span className="font-bold">{i + 1}.</span>
                <div className="flex-1 prose-sm prose max-w-none">
                  <Md>{q.stem}</Md>
                </div>
              </div>
              <ol className="mt-2 ml-6 space-y-1">
                {q.choices.map((c, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="font-semibold">({LETTERS[j]})</span>
                    <span className="prose-sm prose max-w-none [&>p]:m-0">
                      <Md>{c}</Md>
                    </span>
                  </li>
                ))}
              </ol>
              {drafts && !q.reviewed && <p className="mt-1 ml-6 text-xs font-bold text-red-800">DRAFT: not checked</p>}
            </li>
          ))}
        </ol>
      )}

      {showKey && questions.length > 0 && (
        <section className="pt-6 mt-10 border-t-2 border-black print:break-before-page">
          <h2 className="text-xl font-bold">Answer key: {title}</h2>
          <ol className="mt-4 space-y-5">
            {questions.map((q, i) => {
              const badge = badgeText(q);
              return (
                <li key={q.id} className="break-inside-avoid">
                  <p className="font-bold">
                    {i + 1}. ({LETTERS[q.answer]})
                  </p>
                  <div className="prose-sm prose max-w-none">
                    <Md>{q.explanation}</Md>
                  </div>
                  {badge && <p className="text-xs text-gray-700">{badge}</p>}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <footer className="pt-3 mt-10 text-xs text-gray-700 border-t border-gray-400">
        <p>
          These questions are free online, with instant feedback and worked explanations: {onlineUrl}. Found a mistake? Report it at{' '}
          {SITE_URL}/contact.
        </p>
        <p className="mt-1">
          © GammaPhysics. You may copy this sheet for your own classes. AP® is a trademark registered by the College Board, which is not affiliated
          with, and does not endorse, GammaPhysics.
        </p>
      </footer>
    </div>
  );
};

export default PrintPage;
