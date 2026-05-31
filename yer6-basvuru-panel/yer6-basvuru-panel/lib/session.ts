import { cookies } from 'next/headers';
import crypto from 'crypto';
import { SessionUser } from './types';

const COOKIE = 'yer6_session';

function secret() {
  return process.env.SESSION_SECRET || 'dev-secret-change-me';
}

export function signSession(user: SessionUser) {
  const payload = Buffer.from(JSON.stringify(user)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySession(value?: string): SessionUser | null {
  if (!value) return null;
  const [payload, sig] = value.split('.');
  if (!payload || !sig) return null;
  const good = crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return null;
  try { return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')); } catch { return null; }
}

export function getUser() {
  return verifySession(cookies().get(COOKIE)?.value);
}

export function setUser(user: SessionUser) {
  cookies().set(COOKIE, signSession(user), { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 7 });
}

export function clearUser() {
  cookies().delete(COOKIE);
}
