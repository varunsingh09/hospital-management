import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { config } from '../config.js';

const derive = promisify(scrypt) as (p: string, s: string, n: number) => Promise<Buffer>;
export const sha256 = (v: string) => createHash('sha256').update(v).digest('hex');
/** Lets equal values be found without storing them readable. */
export const blindIndex = (v: string) => createHmac('sha256', config.dataKey).update(v).digest('hex');
export async function hashPassword(password: string) { const salt = randomBytes(16).toString('hex'); return `${salt}:${(await derive(password, salt, 64)).toString('hex')}`; }
export async function passwordMatches(password: string, stored?: string | null) {
  const [salt, hash] = (stored ?? `${'0'.repeat(32)}:${'0'.repeat(128)}`).split(':'); // the same work for unknown logins
  return timingSafeEqual(await derive(password, salt, 64), Buffer.from(hash, 'hex')) && !!stored;
}
export function encrypt(text: string) {
  const iv = randomBytes(12); const c = createCipheriv('aes-256-gcm', config.dataKey, iv);
  const body = Buffer.concat([c.update(text, 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]).toString('base64');
}
export function decrypt(sealed: string) {
  const b = Buffer.from(sealed, 'base64'); const d = createDecipheriv('aes-256-gcm', config.dataKey, b.subarray(0, 12)); d.setAuthTag(b.subarray(12, 28));
  return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8');
}

// ---- Authenticator apps (RFC 6238) ----
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
export function newSecret() { let bits = ''; for (const b of randomBytes(20)) bits += b.toString(2).padStart(8, '0'); return bits.match(/.{5}/g)!.map((x) => B32[parseInt(x, 2)]).join(''); }
export function totp(secret: string, step: number) {
  const key = Buffer.from([...secret].map((c) => B32.indexOf(c).toString(2).padStart(5, '0')).join('').match(/.{8}/g)!.map((x) => parseInt(x, 2)));
  const m = Buffer.alloc(8); m.writeBigUInt64BE(BigInt(step));
  const h = createHmac('sha1', key).update(m).digest(); const o = h[19] & 15;
  return String((h.readUInt32BE(o) & 0x7fffffff) % 1_000_000).padStart(6, '0');
}
export const currentStep = () => Math.floor(Date.now() / 30_000);
/** The matching time step, or null. A code works once: steps up to `last` are refused. */
export function checkTotp(secret: string, code: string, last = 0): number | null { for (const d of [0, -1, 1]) { const s = currentStep() + d; if (s > last && totp(secret, s) === code) return s; } return null; }
