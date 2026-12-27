/** Talks to the backend. The access token lives in memory, the refresh token in this tab only. */
import { left, store } from './store';
import { TEXT } from './text/api';
let access: string | null = null; let refreshing: Promise<boolean> | null = null;
export class ApiError extends Error { constructor(readonly status: number, message: string, readonly body: any = null) { super(message); } }
export const accessToken = () => access;
export function keep(t: { accessToken: string; refreshToken: string } | null) { access = t?.accessToken ?? null; if (t) sessionStorage.setItem('refresh', t.refreshToken); else sessionStorage.removeItem('refresh'); }
async function send(method: string, path: string, body?: unknown, extra: Record<string, string> = {}) {
  const file = body instanceof File ? body : null;
  try { return await fetch(`/api/v1${path}`, { method, body: file ?? (body === undefined ? undefined : JSON.stringify(body)), headers: { ...(file ? { 'content-type': file.type || 'application/octet-stream', 'x-file-name': encodeURIComponent(file.name) } : { 'content-type': 'application/json' }), ...extra, ...(access ? { authorization: `Bearer ${access}` } : {}) } }); }
  catch { throw new ApiError(0, TEXT.theServerCannotBeReachedCheck); }
}
/** Requests at the same time share one refresh. Only a clear "no" ends the login, never a busy server. */
const refresh = () => refreshing ??= (async () => {
  const r = await send('POST', '/auth/refresh', { refreshToken: sessionStorage.getItem('refresh') ?? '-' });
  if (!r.ok && r.status !== 401) throw new ApiError(r.status, TEXT.theServerIsBusyTryAgain);
  keep(r.ok ? await r.json() : null); return r.ok;
})().finally(() => { refreshing = null; });
export async function api<T = any>(method: string, path: string, body?: unknown, extra?: Record<string, string>): Promise<T> {
  const inside = store.getState().session.inside;
  if (!access && inside) await refresh();
  let r = await send(method, path, body, extra);
  if (r.status === 401 && inside) { if (await refresh()) r = await send(method, path, body, extra); if (r.status === 401) { keep(null); store.dispatch(left()); } }
  const text = await r.text(); let data: any = null; try { data = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
  if (!r.ok) throw new ApiError(r.status, Array.isArray(data?.message) ? data.message.join('. ') : `${data?.message ?? TEXT.theRequestFailed(r.status)}${data?.requestId ? TEXT.requestNumber(data.requestId.slice(0, 8)) : ''}`, data);
  return data;
}
/** Sends one file as it is. */
export const upload = (path: string, file: File) => api('PUT', path, file);
/** A list from a file: checked, or brought in. The options go in a header, because the file is the body. */
export const importFile = (path: string, file: File, options: object) => api('POST', path, new File([file], file.name, { type: 'application/octet-stream' }), { 'x-import-options': encodeURIComponent(JSON.stringify(options)) });
/** Fetches a file with the login and hands it to the browser. */
export async function download(path: string, name: string, body?: object) { await api('GET', '/me'); const r = await send(body ? 'POST' : 'GET', path, body); if (!r.ok) { const why = await r.json().catch(() => null); throw new ApiError(r.status, typeof why?.message === 'string' && r.status < 500 ? why.message : TEXT.theFileCouldNotBeMade); } const url = URL.createObjectURL(await r.blob()); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 10_000); }
export async function logOut() { await api('POST', '/auth/logout').catch(() => undefined); keep(null); store.dispatch(left()); }
