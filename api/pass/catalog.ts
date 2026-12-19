// GET /api/pass/catalog → public counts only:
//   counts: questions per `${course}/${unit}`
//   levels: per course, questions per review level ('unlabelled' = drafts in preview, or reviewed without a level)
import { passCatalog, passLevels } from '../_lib/content/index.js';
import { json } from '../_lib/pass.js';

export async function GET(): Promise<Response> {
  return json({ counts: passCatalog(), levels: passLevels() });
}
