/** What a request does with the data: view, create, update or delete. A role can hold a right and still be kept from one of these. */
import { RequestMethod } from '@nestjs/common';
export const LIMITABLE = ['create', 'update', 'delete'] as const; export type Operation = 'view' | (typeof LIMITABLE)[number];
const ADDS = /\/(beds|staff|notes|vitals|nursing|prescriptions|medicine-orders|doses|check|consents|leaves)$/; const CHANGES = /^\/(stock\/adjust|payments\/reconcile|messages\/test)$/;
/** Cancelling counts as deleting: bills, orders and visits are never erased, only cancelled. */
export function operation(method: string, path: string): Operation {
  if (method === 'GET' || method === 'HEAD' || path.endsWith('/preview')) return 'view'; if (method === 'DELETE' || path.endsWith('/cancel')) return 'delete';
  return method === 'POST' && !CHANGES.test(path) && (!path.includes(':') || ADDS.test(path)) ? 'create' : 'update';
}
export interface RouteInfo { method: string; path: string; permission?: string; operation: Operation }
const meta = (key: string, of: object) => Reflect.getMetadata(key, of);
export function routeOf(controller: any, handler: any): RouteInfo {
  const path = `/${[meta('path', controller), meta('path', handler)].map((p) => String(p ?? '').replace(/^\/|\/$/g, '')).filter(Boolean).join('/')}`; const method = RequestMethod[meta('method', handler) ?? 0];
  return { method, path, permission: meta('permission', handler) ?? meta('permission', controller), operation: operation(method, path) };
}
/** All requests that need a right; read once from the controllers. */
let routes: RouteInfo[] = [];
export function readRoutes(controllers: any[]) { routes = controllers.flatMap((c) => Object.getOwnPropertyNames(c.prototype).map((n) => c.prototype[n]).filter((h) => typeof h === 'function' && meta('method', h) !== undefined).map((h) => routeOf(c, h))).filter((r) => r.permission); }
/** Which operations a right contains, such as patients.write: create, update. */
export const operationsOf = (permission: string) => (['view', ...LIMITABLE] as Operation[]).filter((o) => routes.some((r) => r.permission === permission && r.operation === o));
/** The requests that these limits forbid, so that the panel can leave out their buttons. */
export const blocked = (off: string[]) => routes.filter((r) => off.includes(`${r.permission}:${r.operation}`)).map((r) => `${r.method} ${r.path}`);
