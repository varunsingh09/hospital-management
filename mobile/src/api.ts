/** Talks to the backend. The refresh token lies in the safe storage of the phone, the access token only in memory. */
import { QueryClient, useMutation, useQuery } from '@tanstack/react-query';
import { create } from 'zustand';
import { SERVER } from './config';
import { storage } from './storage';
import { TEXT } from './text/api';
const KEY = 'refresh-token'; let access: string | null = null; let refreshing: Promise<boolean> | null = null;
/** status 0: the server was not reached, so nobody knows whether the request had an effect. */
export class ApiError extends Error { constructor(readonly status: number, message: string, readonly body?: any) { super(message); } }
// 'always': without internet an action fails at once. The default would hold it back and send it by itself later.
export const queryClient = new QueryClient({ defaultOptions: { mutations: { networkMode: 'always' }, queries: { networkMode: 'always', staleTime: 10_000, retry: (n, e) => n < 2 && !(e instanceof ApiError && e.status >= 400 && e.status < 500) } } });
export const useLogin = create<{ state: 'loading' | 'in' | 'out' }>(() => ({ state: 'loading' }));
async function keep(t: { accessToken: string; refreshToken: string } | null) { access = t?.accessToken ?? null; if (t) await storage.set(KEY, t.refreshToken); else await storage.remove(KEY); }
async function send(method: string, path: string, body?: unknown): Promise<Response> {
  const stop = new AbortController(); const timer = setTimeout(() => stop.abort(), 25_000);
  try { return await fetch(`${SERVER}/api/v1${path}`, { method, signal: stop.signal, body: body === undefined ? undefined : JSON.stringify(body), headers: { 'content-type': 'application/json', ...(access ? { authorization: `Bearer ${access}` } : {}) } }); } catch { throw new ApiError(0, TEXT.noConnectionCheckYourInternetAnd); } finally { clearTimeout(timer); }
}
/** Requests at the same time share one refresh. */
const refresh = () => refreshing ??= (async () => { const refreshToken = await storage.get(KEY); if (!refreshToken) return false; const r = await send('POST', '/auth/refresh', { refreshToken }); if (!r.ok && r.status !== 401) throw new ApiError(r.status, TEXT.theServerIsBusyTryAgain); await keep(r.ok ? await r.json() : null); return r.ok; })().finally(() => { refreshing = null; });
export async function api<T = any>(method: string, path: string, body?: unknown): Promise<T> {
  const inside = useLogin.getState().state === 'in'; if (!access && inside) await refresh(); let r = await send(method, path, body);
  if (r.status === 401 && inside) { if (await refresh()) r = await send(method, path, body); if (r.status === 401) await end(); }
  const text = await r.text(); let data: any; try { data = text ? JSON.parse(text) : undefined; } catch { /* not JSON */ }
  if (!r.ok) throw new ApiError(r.status, Array.isArray(data?.message) ? data.message.join('. ') : data?.message ?? TEXT.somethingWentWrongTryAgain, data); return data as T;
}
/** A token that is valid now, for files. */
export async function token() { await api('GET', '/me'); return access!; }
export async function restore() { useLogin.setState({ state: (await storage.get(KEY)) ? 'in' : 'out' }); }
export async function enter(t: { accessToken: string; refreshToken: string }) { queryClient.clear(); await keep(t); useLogin.setState({ state: 'in' }); }
async function end() { await keep(null); queryClient.clear(); useLogin.setState({ state: 'out' }); }
export async function logOut() { await api('POST', '/auth/logout').catch(() => undefined); await end(); }
export const useGet = <T = any>(path: string | null, every?: number) => useQuery({ queryKey: [path], enabled: !!path, refetchInterval: every, queryFn: () => api<T>('GET', path!) });
/** Sends something; afterwards everything on the screen is read again. */
export const useSend = () => useMutation({ mutationFn: (a: { method?: string; path: string; body?: unknown }) => api(a.method ?? 'POST', a.path, a.body), onSuccess: () => queryClient.invalidateQueries() });
