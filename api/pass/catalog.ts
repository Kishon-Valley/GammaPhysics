// GET /api/pass/catalog → number of pass questions per unit (public: counts only).
import { passCatalog } from '../_lib/content/index.js';
import { json } from '../_lib/pass.js';

export async function GET(): Promise<Response> {
  return json({ counts: passCatalog() });
}
