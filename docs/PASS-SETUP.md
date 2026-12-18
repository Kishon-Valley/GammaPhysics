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

## Adding questions
Add items to the files in `api/_lib/content/` and register them in `api/_lib/content/index.ts`, using the same course and unit slugs as `src/data/apCourses.ts`.

Each item starts as `reviewed: false`. Set `reviewed: true` only after a person has worked the problem and checked the answer and explanation.
