import { createHmac, timingSafeEqual } from 'node:crypto';

// The cookie is "<expiry>.<signature>", signed with the password, so changing the password logs everyone out.
const sign = (value: string, key: string) => createHmac('sha256', key).update(value).digest('hex');
const same = (a: string, b: string) => timingSafeEqual(Buffer.from(sign(a, 'compare')), Buffer.from(sign(b, 'compare')));

export const MAX_AGE = 8 * 60 * 60; // seconds

export function passwordOk(input: string) {
  const password = process.env.ADMIN_PASSWORD;
  return !!password && same(input, password);
}

export function newToken(now = Date.now()) {
  const expires = String(now + MAX_AGE * 1000);
  return `${expires}.${sign(expires, process.env.ADMIN_PASSWORD!)}`;
}

export function tokenOk(token = '', now = Date.now()) {
  const password = process.env.ADMIN_PASSWORD;
  const [expires = '', signature = ''] = token.split('.');
  return !!password && Number(expires) > now && same(signature, sign(expires, password));
}
