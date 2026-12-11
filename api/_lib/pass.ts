// Shared helpers for the AP Physics Exam Pass.
//
// Design: Stripe is the only record of who has paid (no database). A purchase
// is a paid Checkout Session tagged with metadata.product = PASS_PRODUCT. Access
// on a device is an HttpOnly cookie holding a signed token. On a new device the
// buyer asks for a sign-in link by email; we look their purchase up in Stripe.
//
// Environment variables (set in Vercel → Settings → Environment Variables):
//   STRIPE_SECRET_KEY     sk_test_... for testing, sk_live_... in production
//   STRIPE_PRICE_ID       price_... for the pass (one-time price)
//   PASS_SECRET           long random string used to sign access tokens
//   PASS_SALES_OPEN       "true" to accept payments; anything else keeps sales closed
//   PASS_EXPIRES          optional ISO date access ends (default 2027-08-31T23:59:59Z)
//   PASS_SHOW_DRAFTS      optional "true" to serve unreviewed questions (preview/testing only)
//   STRIPE_AUTOMATIC_TAX  optional "true" if Stripe Tax is set up
//   RESEND_API_KEY        for sign-in emails (resend.com)
//   EMAIL_FROM            e.g. "GammaPhysics <pass@gammaphysics.app>" (a verified Resend domain)
//   PUBLIC_SITE_URL       optional, e.g. https://www.gammaphysics.app

import crypto from 'node:crypto';
import Stripe from 'stripe';

export const PASS_PRODUCT = 'ap-physics-pass-2027';
export const COOKIE = 'gp_pass';
const LOGIN_LINK_MINUTES = 30;

export function env(name: string): string {
  return process.env[name] ?? '';
}

export function passExpiry(): number {
  const t = Date.parse(env('PASS_EXPIRES') || '2027-08-31T23:59:59Z');
  return Math.floor(t / 1000);
}

export function salesOpen(): boolean {
  return env('PASS_SALES_OPEN') === 'true';
}

export function siteUrl(request: Request): string {
  return (env('PUBLIC_SITE_URL') || new URL(request.url).origin).replace(/\/+$/, '');
}

let stripeClient: Stripe | null = null;
export function stripe(): Stripe {
  const key = env('STRIPE_SECRET_KEY');
  if (!key) throw new Error('STRIPE_SECRET_KEY is not set');
  stripeClient ??= new Stripe(key);
  return stripeClient;
}

// ---------- signed tokens ----------

type TokenKind = 'pass' | 'login';
interface TokenPayload {
  k: TokenKind;
  e: string; // email
  x: number; // expiry, unix seconds
}

const b64url = (buf: Buffer) => buf.toString('base64url');

function secret(): string {
  const s = env('PASS_SECRET');
  if (s.length < 32) throw new Error('PASS_SECRET must be set to at least 32 characters');
  return s;
}

export function signToken(kind: TokenKind, email: string, expiresAt: number): string {
  const body = b64url(Buffer.from(JSON.stringify({ k: kind, e: email, x: expiresAt } satisfies TokenPayload)));
  const sig = b64url(crypto.createHmac('sha256', secret()).update(body).digest());
  return `${body}.${sig}`;
}

export function verifyToken(token: string | undefined | null, kind: TokenKind): TokenPayload | null {
  if (!token) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const expected = crypto.createHmac('sha256', secret()).update(body).digest();
  const given = Buffer.from(sig, 'base64url');
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as TokenPayload;
    if (p.k !== kind || typeof p.e !== 'string' || typeof p.x !== 'number') return null;
    if (p.x < Date.now() / 1000) return null;
    return p;
  } catch {
    return null;
  }
}

export function loginToken(email: string): string {
  return signToken('login', email, Math.floor(Date.now() / 1000) + LOGIN_LINK_MINUTES * 60);
}

// ---------- cookies and responses ----------

export function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get('cookie') ?? '';
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}

function cookieHeader(value: string, maxAge: number, request: Request): string {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return `${COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

export function passCookie(email: string, request: Request): string {
  const exp = passExpiry();
  return cookieHeader(signToken('pass', email, exp), Math.max(0, exp - Math.floor(Date.now() / 1000)), request);
}

export function clearCookie(request: Request): string {
  return cookieHeader('', 0, request);
}

/** The pass holder's email, or null if this request has no valid pass. */
export function currentPass(request: Request): TokenPayload | null {
  return verifyToken(readCookie(request, COOKIE), 'pass');
}

const NO_STORE = { 'Cache-Control': 'private, no-store' };

export function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...NO_STORE, ...headers },
  });
}

export function redirect(location: string, headers: Record<string, string> = {}): Response {
  return new Response(null, { status: 303, headers: { Location: location, ...NO_STORE, ...headers } });
}

// ---------- purchases (Stripe is the source of truth) ----------

export function normalizeEmail(email: unknown): string | null {
  if (typeof email !== 'string') return null;
  const e = email.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 254 ? e : null;
}

/** True if this Checkout Session is a paid, unrefunded purchase of the pass. */
export function isValidPurchase(session: Stripe.Checkout.Session): boolean {
  if (session.metadata?.product !== PASS_PRODUCT) return false;
  if (session.status !== 'complete' || session.payment_status !== 'paid') return false;
  const pi = session.payment_intent;
  if (pi && typeof pi === 'object') {
    const charge = pi.latest_charge;
    if (charge && typeof charge === 'object' && (charge.refunded || charge.disputed)) return false;
  }
  return true;
}

export async function hasPurchased(email: string): Promise<boolean> {
  const sessions = await stripe().checkout.sessions.list({
    customer_details: { email },
    status: 'complete',
    limit: 20,
    expand: ['data.payment_intent.latest_charge'],
  });
  return sessions.data.some(isValidPurchase);
}

// ---------- email ----------

export async function sendLoginEmail(to: string, link: string): Promise<void> {
  const key = env('RESEND_API_KEY');
  const from = env('EMAIL_FROM');
  if (!key || !from) throw new Error('RESEND_API_KEY and EMAIL_FROM must be set to send sign-in links');
  const text = [
    'Here is your sign-in link for the GammaPhysics AP Physics Exam Pass:',
    '',
    link,
    '',
    `The link works for ${LOGIN_LINK_MINUTES} minutes. If you did not ask for it, you can ignore this email.`,
  ].join('\n');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject: 'Your GammaPhysics sign-in link', text }),
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}: ${await res.text()}`);
}
