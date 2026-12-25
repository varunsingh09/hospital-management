/** Everything on the website comes from the backend and is kept for a short time, so that a busy website does not burden the hospital. */
const API = (process.env.API_URL || `http://127.0.0.1:${process.env.PORT || 4000}`).replace(/\/$/, '');
const kept = new Map<string, { until: number; value: Promise<any> }>();
/** If the backend is away for a moment, the last answer is used for up to an hour. */
export function get<T = any>(path: string, seconds = 60): Promise<T> {
  const old = kept.get(path); const now = Date.now(); if (old && old.until > now) return old.value;
  const value: Promise<any> = (async () => { const r = await fetch(`${API}/api/v1${path}`, { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw Object.assign(new Error(`${path} ${r.status}`), { status: r.status }); return r.json(); })()
    .catch((e) => { if (old && e.status === undefined && old.until > now - 3_600_000) return old.value; kept.delete(path); throw e; });
  kept.set(path, { until: now + seconds * 1000, value }); if (kept.size > 2000) kept.delete(kept.keys().next().value!); return value;
}
export { API };
export interface Doctor { id: string; name: string; slug: string; department: string; departmentId: string; qualifications: string[]; specialities: string[]; languages: string[]; experienceYears?: number; about?: string; consultationFeePaise: number; registrationNumber: string; schedule: { weekday: number; fromMinute: number; toMinute: number }[] }
export interface Slot { startsAt: string; free: boolean }
const IST = 5.5 * 3_600_000; export const day = (n = 0) => new Date(Date.now() + IST + n * 86_400_000).toISOString().slice(0, 10);
/** So many days ahead can be booked, as in the backend. */
export const AHEAD = 90; export const bookable = (d: string | null) => (d && /^\d{4}-\d\d-\d\d$/.test(d) && !Number.isNaN(Date.parse(d)) && d >= day() && d <= day(AHEAD) ? d : '');
export const slots = (doctor: string, on: string) => get<Slot[]>(`/doctors/${doctor}/slots?day=${on}`, 20).then((l) => l.filter((s) => s.free), () => []);
/** The next free times within a week. */
export async function next(doctor: string, count = 3) { const found: Slot[] = []; for (let n = 0; n < 7 && found.length < count; n++) found.push(...(await slots(doctor, day(n)))); return found.slice(0, count); }
