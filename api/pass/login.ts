// GET /api/pass/login?token=... (the link in the sign-in email).
import { passCookie, redirect, verifyToken } from '../_lib/pass.js';

export async function GET(request: Request): Promise<Response> {
  const token = new URL(request.url).searchParams.get('token');
  const login = verifyToken(token, 'login');
  if (!login) return redirect('/pass/restore?error=expired');
  return redirect('/pass', { 'Set-Cookie': passCookie(login.e, request) });
}
