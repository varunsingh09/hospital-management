/** Days and clock times are Indian time everywhere; the database holds UTC. */
export const IST = 5.5 * 3_600_000;
export const dayOf = (d: Date) => new Date(d.getTime() + IST).toISOString().slice(0, 10);
export const today = () => dayOf(new Date());
export const isDay = (s: string) => /^\d{4}-\d\d-\d\d$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`)) && new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;
/** Midnight in India at the beginning of a day. */
export const start = (day: string) => new Date(Date.parse(`${day}T00:00:00Z`) - IST);
export const plusDays = (day: string, n: number) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
export const weekday = (day: string) => new Date(`${day}T00:00:00Z`).getUTCDay();
export const dateText = (d: Date) => new Date(d.getTime() + IST).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const timeText = (d: Date) => new Date(d.getTime() + IST).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'UTC' });
export const year = () => String(new Date(Date.now() + IST).getUTCFullYear() % 100);
