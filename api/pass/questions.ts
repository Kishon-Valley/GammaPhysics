// GET /api/pass/questions?course=ap-physics-1&unit=unit-1-kinematics → pass-only questions.
import { passQuestions } from '../_lib/content/index.js';
import { currentPass, json } from '../_lib/pass.js';

export async function GET(request: Request): Promise<Response> {
  if (!currentPass(request)) return json({ error: 'no_pass' }, 401);
  const params = new URL(request.url).searchParams;
  const course = params.get('course') ?? '';
  const unit = params.get('unit') ?? '';
  if (!/^ap-physics-[12]$/.test(course) || !/^unit-[a-z0-9-]+$/.test(unit)) return json({ error: 'bad_request' }, 400);
  return json({ questions: passQuestions(course, unit) });
}
