import { Link } from 'react-router-dom';

// Exact wording from the zero-budget plan, section 1c. Shown only while the
// server says the pass is in beta (PASS_BETA=true), which needs the owner's OK
// (decision D5). Paste the same text into the Stripe product description
// (docs/PASS-SETUP.md). Every claim in it must stay true:
//   - only reviewed items are served (api/_lib/content/index.ts),
//   - every question card has a "Report an error" link and its badge,
//   - confirmed errors are fixed within 48 hours and listed on /changelog.
export const BETA_LABEL_TEXT =
  'Beta (spring 2027). Every question in the pass has been worked through and checked by a named person: a physics graduate or teacher. Each question shows who checked it. Not every question has yet been checked by an AP Physics teacher; those that have say so. If you spot a mistake, use "Report an error". We fix confirmed errors within 48 hours and list them in the public change log. Full refund within 7 days, no questions asked. GammaPhysics is independent and not endorsed by the College Board.';

export const BetaLabel = ({ className = '' }: { className?: string }) => (
  <aside
    aria-label="Beta notice"
    className={`p-4 text-sm border rounded-xl border-amber-300 bg-amber-50 text-amber-950 dark:bg-amber-950 dark:border-amber-800 dark:text-amber-50 ${className}`}
  >
    <strong>Beta (spring 2027).</strong> Every question in the pass has been worked through and checked by a named person: a physics graduate
    or teacher. Each question shows who checked it. Not every question has yet been checked by an AP Physics teacher; those that have say so.
    If you spot a mistake, use &ldquo;Report an error&rdquo;. We fix confirmed errors within 48 hours and list them in the public{' '}
    <Link to="/changelog" className="underline">
      change log
    </Link>
    . Full refund within 7 days, no questions asked. GammaPhysics is independent and not endorsed by the College Board.
  </aside>
);
