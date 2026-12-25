/** Every question to MongoDB in the server log, as LOG_QUERIES says: collection, kind, time, number of records, and what was asked. Values follow LOG_BODIES; secrets are always hidden. */
import type { mongo } from 'mongoose';
import { config } from '../config.js';
import { forLog } from './bodies.js';
import { inside, isQuiet, write } from './log.js';
/** The parts worth reading; the rest is session and cluster bookkeeping. */
const PARTS: Record<string, string[]> = { find: ['filter', 'projection', 'sort', 'skip', 'limit'], aggregate: ['pipeline'], count: ['query'], distinct: ['key', 'query'], insert: ['documents'], update: ['updates'], delete: ['deletes'], findAndModify: ['query', 'update', 'remove', 'upsert', 'sort'] };
const records = (kind: string, r: any) => (kind === 'find' || kind === 'aggregate' ? r?.cursor?.firstBatch?.length : kind === 'distinct' ? r?.values?.length : kind === 'findAndModify' ? (r?.value ? 1 : 0) : r?.n);
export function logQueries(client: mongo.MongoClient) {
  if (config.log.queries === 'off' || config.log.level === 'off') return;
  const open = new Map<string, { kind: string; collection: string; command: any; run: (f: () => void) => void; request: boolean }>(); const id = (e: any) => `${e.address}/${e.connectionId}/${e.requestId}`;
  const end = (e: any, error?: Error) => {
    const q = open.get(id(e)); if (!q) return; open.delete(id(e)); const ms = Math.round(Number(e.duration)); const slow = ms >= config.log.queryMs;
    if (!error && !slow && (config.log.queries === 'slow' || !q.request)) return; // the clockwork in the background asks all day; only what is slow or fails there is of interest
    const n = error ? undefined : records(q.kind, e.reply);
    q.run(() => write(error ? 'error' : slow ? 'warn' : 'info', 'Database', `${q.collection}.${q.kind} ${ms} ms${n === undefined ? '' : `, ${n} ${n === 1 ? 'record' : 'records'}`}${slow ? ' slow' : ''}${error ? ` failed: ${error.name} ${(error as any).code ?? ''}` : ''}`, { ms, mongo: config.log.bodies === 'off' ? undefined : forLog(Object.fromEntries((PARTS[q.kind] ?? []).filter((k) => q.command[k] !== undefined && !(typeof q.command[k] === 'object' && !Object.keys(q.command[k]).length)).map((k) => [k, q.command[k]])), '') }));
  };
  client.on('commandStarted', (e) => { if (!PARTS[e.commandName] || isQuiet()) return; const [run, request] = inside(); open.set(id(e), { kind: e.commandName, collection: String(e.command[e.commandName]), command: e.command, run, request }); });
  client.on('commandSucceeded', (e) => end(e)); client.on('commandFailed', (e) => end(e, e.failure as Error));
}
