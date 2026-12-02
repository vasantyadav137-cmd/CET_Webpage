import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'mahasci_admin_session';

function getSigningSecret(): string {
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.ADMIN_PASSWORD || '';
  return secret;
}

export function createAdminSessionToken(): string {
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  const secret = getSigningSecret();
  return crypto
    .createHmac('sha256', secret)
    .update(`admin-verified:${adminPassword}`)
    .digest('hex');
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token || !process.env.ADMIN_PASSWORD) {
    return false;
  }
  const expected = createAdminSessionToken();
  const tokenBuf = Buffer.from(token);
  const expectedBuf = Buffer.from(expected);
  if (tokenBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(tokenBuf, expectedBuf);
}

export function isAdminAuthenticated(): boolean {
  const cookieStore = cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
