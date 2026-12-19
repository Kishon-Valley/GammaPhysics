import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PASS } from '../data/pass';
import { WAITLIST_OPEN } from '../components/WaitlistForm';

// Plain-language terms and privacy policy for the free site and the AP Physics
// Exam Pass. Drafted for the site owner to review before sales open; not legal
// advice. Keep these in step with what the code actually does.

// The waitlist section appears only when the waitlist is switched on (VITE_WAITLIST_OPEN).
const UPDATED = WAITLIST_OPEN ? 'December 19, 2026' : 'December 11, 2026';

const Page = ({ title, children }: { title: string; children: ReactNode }) => (
  <article className="max-w-3xl mx-auto prose dark:prose-invert">
    <h1>{title}</h1>
    <p className="text-sm text-gray-500">Last updated {UPDATED}</p>
    {children}
  </article>
);

const contact = (
  <Link to="/contact" className="text-blue-600 dark:text-blue-400">
    contact page
  </Link>
);

export const TermsPage = () => (
  <Page title="Terms of Use">
    <p>
      GammaPhysics (gammaphysics.app) is run by LMTSOFTWARE. By using the site you agree to these terms. If you have a question, use the{' '}
      {contact}.
    </p>
    <h2>The free site</h2>
    <p>
      The notes, simulations and free practice sets are free to use for your own learning and in your classroom. Teachers may share links and
      embed the simulations. Please don't copy our pages wholesale onto other sites.
    </p>
    <h2>The {PASS.name}</h2>
    <ul>
      <li>
        The pass is a one-time payment of {PASS.price} (US dollars, plus any tax shown at checkout). It is not a subscription and does not
        renew.
      </li>
      <li>It gives one person access to the pass questions until {PASS.accessUntil}.</li>
      <li>
        It is for your own use. Please don't share your sign-in links or the pass questions. We may end access that is clearly being shared.
      </li>
      <li>
        Refunds: if you ask through the {contact} within {PASS.refundDays} days of buying, we will refund you in full. After that, refunds are
        at our discretion. A refunded pass stops working.
      </li>
      <li>We add questions over time. We describe what is available now on the pass page and do not promise any particular number.</li>
      <li>Payments are processed by Stripe. We never see or store your card details.</li>
      <li>If you are under 18, a parent or guardian should buy the pass or approve the purchase.</li>
    </ul>
    <h2>Accuracy and results</h2>
    <p>
      We check questions and notes carefully, and every pass question is reviewed by a person before it is published, but mistakes can happen.
      Please report any you find. Our practice is not a past AP exam, and we can't promise any exam score.
    </p>
    <h2>Trademarks</h2>
    <p>
      AP® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, GammaPhysics.
    </p>
    <h2>Changes</h2>
    <p>
      If we change these terms we will update the date above. Changes won't take away access you have already paid for.
    </p>
  </Page>
);

export const PrivacyPage = () => (
  <Page title="Privacy Policy">
    <p>
      We collect as little as we can. GammaPhysics has no user accounts, and we don't sell personal information or use advertising trackers. If you
      have a question, use the {contact}.
    </p>
    <h2>What we collect, and why</h2>
    <ul>
      <li>
        <strong>Site statistics.</strong> We use Vercel Web Analytics to count page views. It does not use cookies or identify you
        personally.
      </li>
      <li>
        <strong>Contact form.</strong> If you write to us, we receive your name, email address and message so we can reply. The form is sent
        through EmailJS.
      </li>
      <li>
        <strong>Buying the pass.</strong> Stripe handles checkout. We can see your email address, the billing details Stripe asks for (such as
        name, country or postal code) and the payment status. We don't receive your card details. Stripe's own privacy policy covers the data it processes.
      </li>
      <li>
        <strong>Sign-in links.</strong> If you ask for a sign-in link, we look up your email in Stripe to check for a purchase, and send the link
        through our email provider, Resend.
      </li>
    </ul>
    {WAITLIST_OPEN && (
      <>
        <h2>Waitlist emails</h2>
        <ul>
          <li>
            <strong>What we collect.</strong> If you join the AP Physics Exam Pass waitlist, we collect your email address and whether you
            are a student, parent or teacher. Nothing else.
          </li>
          <li>
            <strong>Why.</strong> To send you one email when the pass opens, and one short study email a month until the May 2027 AP exams.
          </li>
          <li>
            <strong>Who processes it.</strong> Our email provider, Resend, stores the list and sends the emails for us.
          </li>
          <li>
            <strong>Unsubscribing and deletion.</strong> Every email has an unsubscribe link. To have your address deleted, use the {contact}.
          </li>
          <li>
            <strong>How long we keep it.</strong> We delete the waitlist by August 31, 2027. If you buy the pass, your purchase record is
            kept as described below.
          </li>
          <li>If you're under 13, please ask a parent or guardian to sign up instead.</li>
        </ul>
      </>
    )}
    <h2>Cookies and storage on your device</h2>
    <ul>
      <li>
        <strong>gp_pass</strong>: a cookie that keeps the pass unlocked on your device. It holds your email address and the access end date,
        signed so it can't be altered. Sign out on the pass page to remove it.
      </li>
      <li>
        Your theme choice and your practice progress are saved in your browser's local storage. They stay on your device and are not sent to
        us.
      </li>
    </ul>
    <h2>Children</h2>
    <p>
      The site is written for high school and college students. It is not directed at children under 13, and we don't knowingly collect
      personal information from them. If you think a child under 13 has sent us information, contact us and we will delete it.
    </p>
    <h2>Keeping and deleting your information</h2>
    <p>
      Purchase records are kept by Stripe for as long as tax and accounting rules require. Contact messages are kept only as long as we need
      them to reply. To ask what we hold about you, or to have it deleted where we're allowed to, use the {contact}.
    </p>
  </Page>
);
