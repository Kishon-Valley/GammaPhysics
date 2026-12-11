// GET /api/pass/activate?session_id=cs_... (Stripe's success_url).
// Confirms the payment with Stripe, sets the access cookie and sends the buyer to the pass.
import { isValidPurchase, normalizeEmail, passCookie, redirect, stripe } from '../_lib/pass.js';

export async function GET(request: Request): Promise<Response> {
  const id = new URL(request.url).searchParams.get('session_id') ?? '';
  if (!/^cs_[A-Za-z0-9_]+$/.test(id)) return redirect('/pass/restore?error=invalid');
  try {
    const session = await stripe().checkout.sessions.retrieve(id, { expand: ['payment_intent.latest_charge'] });
    const email = normalizeEmail(session.customer_details?.email);
    if (!email || !isValidPurchase(session)) return redirect('/pass/restore?error=unpaid');
    return redirect('/pass?welcome=1', { 'Set-Cookie': passCookie(email, request) });
  } catch (err) {
    console.error('activate error', err);
    return redirect('/pass/restore?error=lookup');
  }
}
