/** Talks to the backend. The access token lives in memory, the refresh token in this tab only. */
import { left, store } from './store';
let access: string | null = null; let refreshing: Promise<boolean> | null = null;
export class ApiError extends Error { constructor(readonly status: number, message: string, readonly body: any = null) { super(message); } }
export const accessToken = () => access;
export function keep(t: { accessToken: string; refreshToken: string } | null) { access = t?.accessToken ?? null; if (t) sessionStorage.setItem('refresh', t.refreshToken); else sessionStorage.removeItem('refresh'); }
async function send(method: string, path: string, body?: unknown) {
  try { return await fetch(`/api/v1${path}`, { method, body: body === undefined ? undefined : JSON.stringify(body), headers: { 'content-type': 'application/json', ...(access ? { authorization: `Bearer ${access}` } : {}) } }); }
  catch { throw new ApiError(0, 'The server cannot be reached. Check your connection.'); }
}
/** Requests at the same time share one refresh. Only a clear "no" ends the login, never a busy server. */
const refresh = () => refreshing ??= (async () => {
  const r = await send('POST', '/auth/refresh', { refreshToken: sessionStorage.getItem('refresh') ?? '-' });
  if (!r.ok && r.status !== 401) throw new ApiError(r.status, 'The server is busy. Try again shortly.');
  keep(r.ok ? await r.json() : null); return r.ok;
})().finally(() => { refreshing = null; });
export async function api<T = any>(method: string, path: string, body?: unknown): Promise<T> {
  const inside = store.getState().session.inside;
  if (!access && inside) await refresh();
  let r = await send(method, path, body);
  if (r.status === 401 && inside) { if (await refresh()) r = await send(method, path, body); if (r.status === 401) { keep(null); store.dispatch(left()); } }
  const text = await r.text(); let data: any = null; try { data = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
  if (!r.ok) throw new ApiError(r.status, Array.isArray(data?.message) ? data.message.join('. ') : `${data?.message ?? `The request failed (${r.status})`}${data?.requestId ? `. Request number: ${data.requestId.slice(0, 8)}` : ''}`, data);
  return data;
}
/** Fetches a file with the login and hands it to the browser. */
export async function download(path: string, name: string) { await api('GET', '/me'); const r = await send('GET', path); if (!r.ok) throw new ApiError(r.status, 'The file could not be made. Try again.'); const url = URL.createObjectURL(await r.blob()); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 10_000); }
export async function logOut() { await api('POST', '/auth/logout').catch(() => undefined); keep(null); store.dispatch(left()); }
