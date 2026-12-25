/** Colour and logo of the hospital, set in the panel. They are read before the first screen is drawn, because every style is made from them. */
import { SERVER } from './config';
import { storage } from './storage';
const KEY = 'brand'; const good = (x: unknown): x is string => typeof x === 'string' && /^#[0-9a-f]{6}$/i.test(x);
export const brand: { color: string; logo: string | null } = { color: '#0f6b66', logo: null };
const use = (h: any) => { if (good(h?.color)) brand.color = h.color; brand.logo = typeof h?.logo === 'string' ? h.logo : null; };
/** The kept colour is there at once; the newest one is waited for only shortly. */
export async function loadBrand() {
  const kept = await storage.get(KEY).then((x) => (x ? JSON.parse(x) : null)).catch(() => null); use(kept);
  const newest = fetch(`${SERVER}/api/v1/hospital`).then((r) => (r.ok ? r.json() : null)).then((h) => { if (!h) return null; const n = { color: h.brandColor, logo: h.logo ?? null }; void storage.set(KEY, JSON.stringify(n)).catch(() => undefined); return n; }).catch(() => null);
  const n = await Promise.race([newest, new Promise<null>((ok) => setTimeout(() => ok(null), kept ? 700 : 3000))]); if (n) use(n);
}
export const mix = (a: string, b: string, part: number) => { const n = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const [x, y] = [n(a), n(b)]; return `#${x.map((v, i) => Math.round(v * part + y[i] * (1 - part)).toString(16).padStart(2, '0')).join('')}`; };
