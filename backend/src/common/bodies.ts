/**
 * What a request brought and what it got back, made fit for the server log.
 * 'full': the values as they are, for a test system with invented people. 'safe': the structure, ids, states and counts; names, texts and medical values only as "[text, 12]".
 * In both: never a password, token, code, key or signature.
 */
import { config } from '../config.js';
const SECRET = /hash|pass(word|code)?|token|secret|otp|recover|signature|authorization|cookie|cvv|card(number)?$|api_?key|private_?key/i;
const PLAIN = /^(id|.*Ids?|status|state|role|roles|permissions?|kind|level|priority|channels?|gateway|currency|source|payer|error|statusCode|requestId|sort|order|published|active|total|limit|offset|page|count|quantity|version|.*Paise|.*At|from|to|day)$/;
const own = config.log.hide.map((x) => x.toLowerCase());
type Mode = 'safe' | 'full';
const hidden = (key: string, path: string) => SECRET.test(key) || own.includes(key.toLowerCase()) || (/^codes?$/i.test(key) && path.includes('/auth/'));
const text = (s: string) => s.replace(/\beyJ[\w-]+\.[\w-]+\.[\w-]*/g, '[token]').replace(/\bBearer\s+\S+/gi, 'Bearer [token]').replace(/\b[0-9a-f]{24}\.[\w-]{20,}/g, '[token]').replace(/otpauth:\S+/g, '[secret]');
function clean(x: any, key: string, path: string, mode: Mode, depth: number): unknown {
  if (x === undefined || x === null || typeof x === 'boolean') return x;
  if (x?._bsontype === 'Binary') return `[${x.length()} bytes]`;
  if (typeof x === 'object' && typeof x.toJSON === 'function') x = x.toJSON();
  if (typeof x === 'string') {
    if (mode === 'full') { const s = text(x); return s.length > 500 ? `${s.slice(0, 200)}... [${s.length} characters]` : s; }
    return /^[0-9a-f]{24}$/.test(x) || (PLAIN.test(key) && /^([A-Z][A-Z_]{1,40}|[a-z][\w.-]{1,40}|\d{4}-\d\d-\d\d(T[\d:.]+(Z|[+-]\d\d:\d\d))?)$/.test(x)) ? x : `[text, ${x.length}]`;
  }
  if (typeof x === 'number') return mode === 'full' || PLAIN.test(key) ? x : '[number]';
  if (x instanceof RegExp) return mode === 'full' ? String(x) : '[text]';
  if (Buffer.isBuffer(x)) return `[${x.length} bytes]`;
  if (typeof x !== 'object') return `[${typeof x}]`;
  if (depth > 6) return '[...]';
  if (Array.isArray(x)) { const some = x.slice(0, 5).map((y) => clean(y, key, path, mode, depth + 1)); return x.length > 5 ? [...some, `[and ${x.length - 5} more]`] : some; }
  return Object.fromEntries(Object.entries(x).slice(0, 60).map(([k, v]) => [k, v !== null && v !== undefined && hidden(k, path) ? '[hidden]' : clean(v, k, path, mode, depth + 1)]));
}
export const logsBodies = (path: string) => config.log.bodies !== 'off' && path.startsWith('/api/v1/') && !/^\/api\/v1\/(health|server-logs)\b/.test(path); // the log must not hold itself
export function forLog(x: unknown, path: string) {
  if (x === undefined || (x && typeof x === 'object' && !Object.keys(x).length && !Array.isArray(x))) return undefined;
  const y = clean(x, '', path, config.log.bodies as Mode, 0); const json = JSON.stringify(y) ?? ''; return json.length > config.log.bodyMax ? `${json.slice(0, config.log.bodyMax)}... [${json.length} characters]` : y;
}
