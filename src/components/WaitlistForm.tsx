import { useState, type FormEvent } from 'react';

/**
 * Waitlist sign-up is OFF unless the site is built with VITE_WAITLIST_OPEN=true
 * (and the server has WAITLIST_OPEN=true). Turning it on starts collecting
 * email addresses, so it needs the owner's OK; the privacy-page section uses
 * the same flag.
 */
export const WAITLIST_OPEN = import.meta.env.VITE_WAITLIST_OPEN === 'true';

// Launch timing and price aren't decided yet (decision D5), so the copy promises
// neither. Once they are, this can become e.g. "Planned for mid-February 2027 as
// a beta at $25." Only ever write a date or price you will honour.
const LAUNCH_LINE = 'Planned for February 2027.';

type State = 'idle' | 'sending' | 'done' | 'error' | 'rate_limited';

/** One-email-when-the-pass-opens sign-up. Renders nothing while the waitlist is off. */
export const WaitlistForm = ({ className = '', source }: { className?: string; source: string }) => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'student' | 'parent' | 'teacher'>('student');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<State>('idle');

  if (!WAITLIST_OPEN) return null;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      const r = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role, website }),
      });
      setState(r.ok ? 'done' : r.status === 429 ? 'rate_limited' : 'error');
    } catch {
      setState('error');
    }
  };

  return (
    <section
      aria-labelledby={`waitlist-${source}`}
      className={`p-5 border border-blue-200 rounded-xl bg-blue-50 dark:bg-gray-800 dark:border-gray-700 ${className}`}
    >
      <p id={`waitlist-${source}`}>
        <strong>Get one email when the AP Physics Exam Pass opens.</strong> {LAUNCH_LINE} We'll also send one short study email a month until
        the May exams. Unsubscribe anytime. If you're under 13, please ask a parent to sign up.
      </p>
      {state === 'done' ? (
        <p className="mt-3 font-medium" role="status">
          Thanks, you're on the list.
        </p>
      ) : (
        <form onSubmit={submit} className="flex flex-wrap items-end gap-3 mt-4">
          <label className="flex flex-col text-sm">
            Email
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-3 py-2 mt-1 text-base border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-600"
            />
          </label>
          <label className="flex flex-col text-sm">
            I'm a
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as typeof role)}
              className="px-3 py-2 mt-1 text-base border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-600"
            >
              <option value="student">student</option>
              <option value="parent">parent</option>
              <option value="teacher">teacher</option>
            </select>
          </label>
          {/* Honeypot for bots: hidden from people and screen readers. */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="absolute w-px h-px opacity-0 -left-[9999px]"
          />
          <button
            type="submit"
            disabled={state === 'sending'}
            className="px-5 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60"
          >
            {state === 'sending' ? 'Adding…' : 'Notify me'}
          </button>
          {state === 'error' && <p className="w-full text-sm text-red-700 dark:text-red-400">Something went wrong. Please try again later.</p>}
          {state === 'rate_limited' && <p className="w-full text-sm text-red-700 dark:text-red-400">Too many tries. Please try again in an hour.</p>}
          <p className="w-full text-xs text-gray-600 dark:text-gray-400">
            We store only your email and role, with our email provider Resend. See the{' '}
            <a href="/privacy" className="underline">
              privacy policy
            </a>
            .
          </p>
        </form>
      )}
    </section>
  );
};
