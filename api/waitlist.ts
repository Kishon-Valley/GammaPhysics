// POST /api/waitlist { email, role: 'student'|'parent'|'teacher', website } → { ok: true }
//
// Adds the email to the pass waitlist in Resend (free tier). Stores nothing
// else, here or anywhere. OFF unless WAITLIST_OPEN=true (the owner's OK is
// needed: it starts collecting email addresses). The form is shown only when
// the site is built with VITE_WAITLIST_OPEN=true; turn both on together, with
// the privacy-page section (also gated by VITE_WAITLIST_OPEN).
//
// Environment variables:
//   WAITLIST_OPEN        "true" to accept sign-ups
//   RESEND_API_KEY       a Resend key with full access (contacts need more than "sending access")
//   RESEND_SEGMENT_ID    the Resend segment for the waitlist (Audience → Segments)
// In Resend, create a contact property "role" (type string) first, or sign-ups fail.
import { clientIp, env, json, normalizeEmail } from './_lib/pass.js';

const ROLES = ['student', 'parent', 'teacher'] as const;
type Role = (typeof ROLES)[number];

// At most 5 sign-ups per IP per hour. In memory, so best effort: each warm
// serverless instance counts separately and resets on a cold start.
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;
const hits = new Map<string, number[]>();

export function waitlistIpAllowed(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  const allowed = recent.length < LIMIT;
  if (allowed) recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const key of [...hits.keys()].slice(0, 1000)) hits.delete(key);
  return allowed;
}

export async function POST(request: Request): Promise<Response> {
  if (env('WAITLIST_OPEN') !== 'true') return json({ error: 'waitlist_closed' }, 503);

  let body: { email?: unknown; role?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad_request' }, 400);
  }
  // Honeypot: people never see or fill the "website" field; bots often do.
  if (typeof body.website === 'string' && body.website.trim() !== '') return json({ ok: true });

  const email = normalizeEmail(body.email);
  const role = ROLES.includes(body.role as Role) ? (body.role as Role) : null;
  if (!email || !role) return json({ error: 'invalid' }, 400);

  if (!waitlistIpAllowed(clientIp(request))) return json({ error: 'rate_limited' }, 429);

  const key = env('RESEND_API_KEY');
  const segment = env('RESEND_SEGMENT_ID');
  if (!key || !segment) {
    console.error('waitlist: RESEND_API_KEY and RESEND_SEGMENT_ID must be set');
    return json({ error: 'not_configured' }, 500);
  }

  try {
    const res = await fetch('https://api.resend.com/contacts', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, unsubscribed: false, properties: { role }, segments: [{ id: segment }] }),
    });
    // Already on the list: treat as success, so the form never reveals who signed up.
    if (!res.ok && res.status !== 409) {
      console.error('waitlist: Resend error', res.status, await res.text());
      return json({ error: 'failed' }, 502);
    }
  } catch (err) {
    console.error('waitlist: network error', err);
    return json({ error: 'failed' }, 502);
  }
  return json({ ok: true });
}
