// POST /api/pass/restore { email } → emails a sign-in link if that email bought the pass.
// Always answers the same way, so it cannot be used to find out who has bought.
// Rate limits (see _lib/pass.ts): per IP (best effort, in memory) and per buyer
// (at most one email every 2 minutes and 5 a day, stored on the Stripe Customer).
import {
  clientIp,
  findPurchase,
  ipAllowed,
  json,
  loginToken,
  normalizeEmail,
  reserveLoginEmail,
  sendLoginEmail,
  siteUrl,
} from '../_lib/pass.js';

export async function POST(request: Request): Promise<Response> {
  // Same answer for every email, so it reveals nothing about purchases.
  if (!ipAllowed(clientIp(request))) return json({ error: 'rate_limited' }, 429);

  let body: { email?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    /* empty or invalid body */
  }
  const email = normalizeEmail(body.email);
  if (!email) return json({ error: 'invalid_email' }, 400);
  try {
    const purchase = await findPurchase(email);
    if (purchase) {
      let allowed = true;
      try {
        allowed = await reserveLoginEmail(purchase);
      } catch (err) {
        // Can't read or write the limit (e.g. a restricted key without Customers access):
        // fail open so a real buyer can still sign in.
        console.error('restore rate-limit error', err);
      }
      // When limited we still answer { ok: true }; the earlier link keeps working for 30 minutes.
      if (allowed) {
        const link = `${siteUrl(request)}/api/pass/login?token=${encodeURIComponent(loginToken(email))}`;
        await sendLoginEmail(email, link);
      }
    }
  } catch (err) {
    console.error('restore error', err);
    return json({ error: 'unavailable' }, 502);
  }
  return json({ ok: true });
}
