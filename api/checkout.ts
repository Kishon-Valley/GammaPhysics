// POST /api/checkout → { url } of a Stripe Checkout page for the pass.
import { PASS_PRODUCT, env, json, salesOpen, siteUrl, stripe } from './_lib/pass.js';

export async function POST(request: Request): Promise<Response> {
  if (!salesOpen()) return json({ error: 'sales_closed' }, 503);
  const price = env('STRIPE_PRICE_ID');
  if (!price) return json({ error: 'not_configured' }, 500);
  const site = siteUrl(request);
  try {
    const session = await stripe().checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price, quantity: 1 }],
      // Stripe fills in {CHECKOUT_SESSION_ID}; activate checks the payment and sets the access cookie.
      success_url: `${site}/api/pass/activate?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/ap-physics-pass?checkout=cancelled`,
      customer_creation: 'always',
      allow_promotion_codes: true,
      automatic_tax: { enabled: env('STRIPE_AUTOMATIC_TAX') === 'true' },
      metadata: { product: PASS_PRODUCT },
      payment_intent_data: { metadata: { product: PASS_PRODUCT } },
    });
    return json({ url: session.url });
  } catch (err) {
    console.error('checkout error', err);
    return json({ error: 'checkout_failed' }, 502);
  }
}
