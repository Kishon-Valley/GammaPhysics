// POST /api/pass/restore { email } → emails a sign-in link if that email bought the pass.
// Always answers the same way, so it cannot be used to find out who has bought.
import { hasPurchased, json, loginToken, normalizeEmail, sendLoginEmail, siteUrl } from '../_lib/pass.js';

export async function POST(request: Request): Promise<Response> {
  let body: { email?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    /* empty or invalid body */
  }
  const email = normalizeEmail(body.email);
  if (!email) return json({ error: 'invalid_email' }, 400);
  try {
    if (await hasPurchased(email)) {
      const link = `${siteUrl(request)}/api/pass/login?token=${encodeURIComponent(loginToken(email))}`;
      await sendLoginEmail(email, link);
    }
  } catch (err) {
    console.error('restore error', err);
    return json({ error: 'unavailable' }, 502);
  }
  return json({ ok: true });
}
