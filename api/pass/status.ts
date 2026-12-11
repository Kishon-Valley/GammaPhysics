// GET /api/pass/status → whether this browser has the pass, and whether sales are open.
import { currentPass, json, salesOpen } from '../_lib/pass.js';

export async function GET(request: Request): Promise<Response> {
  const pass = currentPass(request);
  return json({
    active: !!pass,
    email: pass?.e ?? null,
    expiresAt: pass ? new Date(pass.x * 1000).toISOString() : null,
    salesOpen: salesOpen(),
  });
}
