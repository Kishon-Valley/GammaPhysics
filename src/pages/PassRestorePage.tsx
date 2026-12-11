import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const ERRORS: Record<string, string> = {
  expired: 'That sign-in link has expired. Ask for a new one below.',
  unpaid: "We couldn't confirm that payment. If you were charged, ask for a sign-in link below or contact us.",
  lookup: "We couldn't check your payment just now. Ask for a sign-in link below, or try again in a minute.",
  invalid: 'That link was not valid. Ask for a sign-in link below.',
};

/** /pass/restore: email a sign-in link to someone who bought the pass. */
export const PassRestorePage = () => {
  const [params] = useSearchParams();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const notice = ERRORS[params.get('error') ?? ''];

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      const r = await fetch('/api/pass/restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setState(r.ok ? 'sent' : 'error');
    } catch {
      setState('error');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold">Sign in to your pass</h1>
      {notice && <p className="p-3 mt-4 text-sm rounded-lg bg-amber-50 dark:bg-gray-800">{notice}</p>}

      {state === 'sent' ? (
        <div className="p-4 mt-6 rounded-lg bg-green-50 dark:bg-gray-800" aria-live="polite">
          <p className="font-semibold">Check your inbox.</p>
          <p className="mt-1 text-sm">
            If {email} has bought the pass, we've sent it a sign-in link. It works for 30 minutes. Check spam if it doesn't arrive.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-6">
          <label htmlFor="pass-email" className="block text-sm font-medium">
            The email you used at checkout
          </label>
          <input
            id="pass-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-lg dark:bg-gray-800 dark:border-gray-600"
          />
          <button
            type="submit"
            disabled={state === 'sending'}
            className="w-full px-5 py-2 mt-4 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60"
          >
            {state === 'sending' ? 'Sending…' : 'Email me a sign-in link'}
          </button>
          {state === 'error' && (
            <p className="mt-2 text-sm text-red-700 dark:text-red-400">Something went wrong. Please try again in a minute.</p>
          )}
        </form>
      )}
      <p className="mt-6 text-sm text-gray-600 dark:text-gray-300">
        Don't have the pass?{' '}
        <Link to="/ap-physics-pass" className="text-blue-600 underline dark:text-blue-400">
          See what's included
        </Link>
      </p>
    </div>
  );
};

export default PassRestorePage;
