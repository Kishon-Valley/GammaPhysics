// POST /api/pass/logout → removes the pass from this browser (it can be restored by email).
import { clearCookie, json } from '../_lib/pass.js';

export async function POST(request: Request): Promise<Response> {
  return json({ ok: true }, 200, { 'Set-Cookie': clearCookie(request) });
}
