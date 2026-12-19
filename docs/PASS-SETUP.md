# AP Physics Exam Pass: setup and launch checklist

The pass is a $35 one-time purchase through Stripe Checkout. It gives access until 31 August 2027.

**How it works**
- There are no accounts and no database. Stripe is the only record of who has paid.
- Buying sets a signed, HttpOnly cookie (`gp_pass`) in the buyer's browser.
- On another device, the buyer enters their email at `/pass/restore`. The site checks Stripe for their purchase and emails them a sign-in link that works for 30 minutes.
- Pass questions live in `api/_lib/content/`. They are served only to pass holders by `/api/pass/questions`, and never appear in the public JavaScript.

Sales stay **closed** until `PASS_SALES_OPEN=true`. While closed, `/ap-physics-pass` says the pass opens in early 2027.

## 1. Stripe (do this in test mode first)
1. Go to Dashboard → Product catalog → Add product.
   - Name: **AP Physics Exam Pass**
   - Price: **$35.00 USD**, one-time
2. Copy the price ID (`price_...`).
3. Go to Developers → API keys and copy the **secret key**.
   - For testing, use `sk_test_...`.
   - In production, use `sk_live_...`, or better, a restricted key with write access to Checkout Sessions and **Customers**, and read access to PaymentIntents and Charges. (Customers write access is for the sign-in email rate limit below. Without it the limit can't be stored and fails open: buyers can still sign in, but the per-email limit is off.)
4. (Optional) Turn on **Stripe Tax** and set `STRIPE_AUTOMATIC_TAX=true`.
   - US states tax digital products differently.
   - A small seller is usually below every state's registration threshold, but check this with an accountant.
5. Under Settings → Customer emails, turn on **successful payment receipts**.

## 2. Sign-in emails (Resend)
1. Create a free account at resend.com and add the domain `gammaphysics.app`.
2. Add the DNS records Resend shows you, then wait for the domain to verify.
3. Create an API key.

## 3. Vercel environment variables (Settings → Environment Variables)
| Name | Value |
|---|---|
| `STRIPE_SECRET_KEY` | from step 1.3 (test key in Preview, live key in Production) |
| `STRIPE_PRICE_ID` | from step 1.2 (the test and live prices have different IDs) |
| `PASS_SECRET` | a long random string, e.g. the output of `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Changing it signs everyone out, but they can sign back in by email. |
| `RESEND_API_KEY` | from step 2.3 |
| `EMAIL_FROM` | `GammaPhysics <pass@gammaphysics.app>` |
| `PUBLIC_SITE_URL` | `https://www.gammaphysics.app` |
| `PASS_SALES_OPEN` | leave unset until launch, then `true` |
| `WAITLIST_OPEN` | leave unset. `true` lets `/api/waitlist` accept sign-ups. Only with your OK (it collects emails). |
| `VITE_WAITLIST_OPEN` | leave unset. `true` shows the waitlist form and the privacy-page section (read at build time; redeploy). Set together with `WAITLIST_OPEN`. |
| `RESEND_SEGMENT_ID` | the Resend segment for the waitlist (see `launch/waitlist/SETUP.md`); the API key needs Full access to add contacts |
| `PASS_BETA` | leave unset. `true` shows the beta label (below) on `/ap-physics-pass` and `/pass`. Only with your OK on the beta launch (decision D5). |
| `PASS_SHOW_DRAFTS` | `true` **only** in a preview environment you use for review; never in Production |

Redeploy after changing variables.

## 4. Before opening sales
- [ ] Enough **reviewed** pass questions to be worth $35. A reasonable bar is about 10 per unit for all 15 units. `/api/pass/catalog` shows the live counts.
- [ ] Read `/terms` and `/privacy` and change anything that isn't right for you. They are plain-language drafts, not legal advice.
- [ ] Do a test purchase in Stripe test mode with card `4242 4242 4242 4242`.
  - You should land on `/pass` as signed in.
  - Sign out, then use `/pass/restore`. The email should arrive and its link should sign you in.
  - Ask again straight away: the page says "sent" but no second email arrives (2-minute cooldown). The test customer in Stripe should now show `gp_login_last` and `gp_login_day` metadata.
- [ ] Refund the test payment in Stripe, then sign in by email again. The refunded purchase should no longer be found.
- [ ] Switch the keys and price ID to live mode, set `PASS_SALES_OPEN=true` in Production, and redeploy.
- [ ] Make one real purchase yourself, then refund it.

## Sign-in email rate limits
`/api/pass/restore` limits sign-in emails so nobody can flood a buyer's inbox. There are no new environment variables.
- **Per buyer:** at most one email every 2 minutes and 5 per UTC day. With no database, these counts are stored on the buyer's Stripe Customer as metadata (`gp_login_last`, `gp_login_day`). You can see or clear them in the Stripe Dashboard under the customer's Metadata.
- **When a buyer is limited**, the page still says the link was sent (so the form never reveals who bought). The previous link keeps working for 30 minutes, and they can try again after the cooldown.
- **Per IP:** 10 requests per 10 minutes, then the endpoint answers 429 and the form shows its generic error. This is held in memory, so it is best effort: each warm serverless instance counts separately and resets on a cold start. It reduces hammering of Stripe; the per-buyer limit is what protects inboxes.
- **If Stripe can't read or write the metadata** (for example, a restricted key without Customers access), the email is sent anyway and the error is logged. A real buyer is never locked out by a misconfiguration.
- The limits are constants in `api/_lib/pass.ts` (`LOGIN_EMAIL_COOLDOWN_SECONDS`, `LOGIN_EMAILS_PER_DAY`, `IP_LIMIT`, `IP_WINDOW_MS`).

## Refunds
Refund in the Stripe Dashboard. A refunded or disputed purchase can no longer be restored by email. A cookie already set on the buyer's device keeps working until it expires, so if that matters, rotate `PASS_SECRET`.

## Beta label (decision D5; not switched on)
If you approve a beta launch, set `PASS_BETA=true` and paste this text, unchanged, into the Stripe product's **Description** (Product catalog → AP Physics Exam Pass → Edit). It is the same text the site shows (`src/components/BetaLabel.tsx`):

> Beta (spring 2027). Every question in the pass has been worked through and checked by a named person: a physics graduate or teacher. Each question shows who checked it. Not every question has yet been checked by an AP Physics teacher; those that have say so. If you spot a mistake, use "Report an error". We fix confirmed errors within 48 hours and list them in the public change log. Full refund within 7 days, no questions asked. GammaPhysics is independent and not endorsed by the College Board.

Keep it true: only switch it on when every live pass question has a review level, and only while you can fix reported errors within 48 hours and log them in `content-review/fixes.csv` (shown on `/changelog`).

## Adding questions
Add items to the files in `api/_lib/content/` and register them in `api/_lib/content/index.ts`, using the same course and unit slugs as `src/data/apCourses.ts`.

Each item starts as `reviewed: false`, and stays that way in the source file. To mark items reviewed:
1. The reviewer must be a real, named physics teacher or physics graduate who worked each item without looking at the key first (policy in `src/data/reviewLevels.ts`). AI checks, scripts and anonymous reports never count.
2. Add one row per item to `content-review/log.csv`: `id,reviewer,level,date,verdict,note,credit` (level: `ap-teacher`, `teacher`, `physics-grad`, or `author-physics-grad`; verdict `ok` or `fix`; credit `yes` to show their name).
3. Run `node scripts/apply-review.mjs` (dry run), then `node scripts/apply-review.mjs --write`. It refuses rows with a blank or AI reviewer, an unknown id, a bad level or a future date, and regenerates `src/data/reviews.generated.ts` and `api/_lib/content/reviews.generated.ts`.
4. When you fix a reported error, add a row to `content-review/fixes.csv` (`date,item,what_changed`); it appears on `/changelog`.

`/api/pass/catalog` returns `{ counts, levels }`: questions per unit, and per course the number checked at each review level. The pass page shows these, generated, never hard-coded.
