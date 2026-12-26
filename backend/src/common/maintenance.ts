/** While data is restored, nobody works: requests get 503, and background work waits. */
import type { NextFunction, Request, Response } from 'express';
let closed = false; let working = 0;
export const isClosed = () => closed; export const open = () => { closed = false; };
/** No new work from now on; false if the running work did not end in time. */
export async function close(waitMs = 30_000) { closed = true; for (const end = Date.now() + waitMs; working; await new Promise((d) => setTimeout(d, 50))) if (Date.now() > end) { closed = false; return false; } return true; }
export function gate(_: Request, res: Response, next: NextFunction) {
  if (closed) { res.status(503).set('retry-after', '10').json({ statusCode: 503, message: 'The data of the hospital is being restored. Please wait a few minutes' }); return; }
  working++; res.once('close', () => { working--; }); next();
}
/** For timers: runs only while the hospital is open, and a restore waits for its end. */
export async function background(run: () => Promise<unknown>) { if (closed) return; working++; try { await run(); } finally { working--; } }
