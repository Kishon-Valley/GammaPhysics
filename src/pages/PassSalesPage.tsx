import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { PASS, startCheckout, usePassCatalog, usePassStatus, type PassCatalog } from '../data/pass';
import { AP_COURSES } from '../data/apCourses';
import { LEVEL_PHRASE, REVIEW_LEVELS } from '../data/reviewLevels';
import { BetaLabel } from '../components/BetaLabel';
import { WAITLIST_OPEN, WaitlistForm } from '../components/WaitlistForm';

const INCLUDED = [
  'Extra AP-style multiple-choice questions for every AP Physics 1 and AP Physics 2 unit, beyond the free sets.',
  'A worked explanation for every question, including why the tempting wrong answers are wrong.',
  'Links from questions to the interactive simulation or notes page that shows the idea.',
  'Progress saved on your device, so you can see which questions you have already got right.',
];

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** Live counts per course and per review level, generated from /api/pass/catalog (never hard-coded). */
function catalogSummary({ counts, levels }: PassCatalog) {
  const courses = AP_COURSES.map((course) => {
    const perUnit = course.units.map((u) => counts[`${course.slug}/${u.slug}`] ?? 0);
    return {
      course,
      total: perUnit.reduce((a, b) => a + b, 0),
      units: perUnit.filter((n) => n > 0).length,
      of: course.units.length,
    };
  });
  const total = courses.reduce((a, c) => a + c.total, 0);
  if (total === 0) return null;
  const live = courses
    .filter((c) => c.total > 0)
    .map((c) => `${plural(c.total, 'checked question')} across ${c.units} of ${c.of} ${c.course.shortTitle} units`)
    .join(', and ');
  const byLevel = REVIEW_LEVELS.map((level) => {
    const n = Object.values(levels).reduce((a, l) => a + (l[level] ?? 0), 0);
    return n > 0 ? `${n} ${LEVEL_PHRASE[level]}` : null;
  }).filter(Boolean);
  const unfinished = courses.filter((c) => c.units < c.of).map((c) => c.course.shortTitle);
  return { live, byLevel, unfinished };
}

const COMING = [
  'Free-response practice in the current AP exam question types, with scoring guides.',
  'Timed mixed-unit practice sets for the weeks before the exam.',
];

/** /ap-physics-pass: what the paid pass is, its price, and how to buy or restore it. */
export const PassSalesPage = () => {
  const status = usePassStatus();
  const catalog = usePassCatalog();
  const [params] = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const summary = catalog ? catalogSummary(catalog) : null;
  const s = status && status !== 'error' ? status : null;

  const buy = async () => {
    setBusy(true);
    setError(null);
    try {
      window.location.href = await startCheckout();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not start checkout.');
      setBusy(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <p className="text-sm font-semibold tracking-wide text-blue-600 uppercase dark:text-blue-400">For AP Physics 1 and 2 students</p>
      <h1 className="mt-2 text-4xl font-bold">{PASS.name}</h1>
      <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
        More AP-style practice for the units you find hardest, with worked explanations tied to GammaPhysics' interactive simulations. Every
        question is checked by a person before it goes in. The notes, simulations and free practice sets stay free.
      </p>

      {s?.beta && <BetaLabel className="mt-6" />}

      {params.get('checkout') === 'cancelled' && (
        <p className="p-3 mt-6 text-sm rounded-lg bg-gray-100 dark:bg-gray-800">Checkout was cancelled. You have not been charged.</p>
      )}

      <section className="p-6 mt-8 border border-blue-200 rounded-2xl bg-blue-50 dark:bg-gray-800 dark:border-gray-700">
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-bold">{PASS.price}</span>
          <span className="text-gray-600 dark:text-gray-300">one-time payment, no subscription</span>
        </div>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
          Access until {PASS.accessUntil}, after the 2027 exams and score release. {PASS.refundDays}-day money-back guarantee.
        </p>

        <div className="mt-5">
          {s?.active ? (
            <Link to="/pass" className="inline-block px-6 py-3 font-medium text-white bg-green-600 rounded-lg hover:bg-green-700">
              You have the pass: go to your practice
            </Link>
          ) : s?.salesOpen ? (
            <button
              type="button"
              onClick={buy}
              disabled={busy}
              className="px-6 py-3 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60"
            >
              {busy ? 'Opening secure checkout…' : `Get the pass for ${PASS.price}`}
            </button>
          ) : s ? (
            WAITLIST_OPEN ? (
              <WaitlistForm source="pass" />
            ) : (
              <p className="font-medium">The pass opens in early 2027, once the first question sets have been reviewed.</p>
            )
          ) : status === 'error' ? (
            <p className="font-medium">The pass is not available right now.</p>
          ) : (
            <p className="text-gray-500">Checking availability…</p>
          )}
          {error && <p className="mt-2 text-sm text-red-700 dark:text-red-400">{error}</p>}
          {!s?.active && (
            <p className="mt-3 text-sm">
              Already bought it?{' '}
              <Link to="/pass/restore" className="text-blue-600 underline dark:text-blue-400">
                Get a sign-in link by email
              </Link>
            </p>
          )}
        </div>
        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
          Payment is handled by Stripe; GammaPhysics never sees your card details. Students under 18 should ask a parent or guardian to buy
          or approve the purchase.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">What you get</h2>
        {summary && (
          <div className="mt-2 space-y-2 text-gray-700 dark:text-gray-300">
            <p>
              Live now: {summary.live}. We add more each week until the May exams.
            </p>
            {summary.byLevel.length > 0 && (
              <p>
                Checked {summary.byLevel.join(', ')}. Each question shows who checked it.
              </p>
            )}
            {summary.unfinished.length > 0 && (
              <p>
                {summary.unfinished.join(' and ')} sets are still being added. If you only take{' '}
                {summary.unfinished.join(' or ')}, you may want to wait; either way, you can get a full refund within {PASS.refundDays} days.
              </p>
            )}
          </div>
        )}
        <ul className="mt-4 space-y-3">
          {INCLUDED.map((item) => (
            <li key={item} className="flex gap-3">
              <CheckCircle2 className="flex-none w-5 h-5 mt-0.5 text-green-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <h3 className="mt-8 text-lg font-semibold">Being added before the exams</h3>
        <ul className="mt-2 space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
          {COMING.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Questions</h2>
        <dl className="mt-4 space-y-5">
          <div>
            <dt className="font-semibold">Is this an official AP product?</dt>
            <dd className="mt-1 text-gray-700 dark:text-gray-300">
              No. GammaPhysics is independent. The questions are written to match the College Board's course description for AP Physics 1
              and 2, but they are not past exam questions, and we can't promise any particular score.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">How do I use it on another device?</dt>
            <dd className="mt-1 text-gray-700 dark:text-gray-300">
              Enter the email you paid with on the <Link to="/pass/restore" className="text-blue-600 underline dark:text-blue-400">sign-in page</Link>{' '}
              and we'll email you a link. There's no password to remember.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">What if it isn't for me?</dt>
            <dd className="mt-1 text-gray-700 dark:text-gray-300">
              Email us through the <Link to="/contact?page=/ap-physics-pass" className="text-blue-600 underline dark:text-blue-400">contact page</Link>{' '}
              within {PASS.refundDays} days of buying and we'll refund you in full. See the{' '}
              <Link to="/terms" className="text-blue-600 underline dark:text-blue-400">terms</Link> and{' '}
              <Link to="/privacy" className="text-blue-600 underline dark:text-blue-400">privacy policy</Link>.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
};

export default PassSalesPage;
