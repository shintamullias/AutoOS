import { createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE = 'tgb_admin';
const MAX_AGE = 60 * 60 * 24 * 7;
const secret = () => 'tgb:' + (process.env.ADMIN_PASSWORD || '');
const sign = (v) => createHmac('sha256', secret()).update(v).digest('base64url');

export const passwordSet = () => Boolean(process.env.ADMIN_PASSWORD);

export function checkPassword(input) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || typeof input !== 'string') return false;
  const a = Buffer.from(sign(input));
  const b = Buffer.from(sign(pw));
  return a.length === b.length && timingSafeEqual(a, b);
}

export function login(cookies, secure) {
  const exp = String(Date.now() + MAX_AGE * 1000);
  cookies.set(COOKIE, `${exp}.${sign(exp)}`, { httpOnly: true, sameSite: 'lax', secure, path: '/', maxAge: MAX_AGE });
}

export function logout(cookies) {
  cookies.delete(COOKIE, { path: '/' });
}

export function isAuthed(cookies) {
  if (!passwordSet()) return false;
  const v = cookies.get(COOKIE)?.value;
  if (!v) return false;
  const [exp, sig] = v.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}

// Batas percobaan login sederhana per instance.
const attempts = new Map();
export function rateLimited(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  attempts.set(ip, list);
  return list.length > 8;
}
