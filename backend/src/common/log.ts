/**
 * The log of the server: console, and one file per day. For running the system, not for proof: who opened which patient record is in audit_logs.
 * Never in it: request bodies, search texts, passwords, tokens, login codes. Mobile numbers, emails and long numbers in error texts are masked.
 */
import type { LoggerService } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';
import { createWriteStream, mkdirSync, readdirSync, unlinkSync, WriteStream } from 'node:fs';
import { open } from 'node:fs/promises';
import { join } from 'node:path';
import { config } from '../config.js';

export const LEVELS = ['debug', 'info', 'warn', 'error'] as const;
export type Level = (typeof LEVELS)[number];
/** What belongs to the request being handled; every line written meanwhile carries it. */
const current = new AsyncLocalStorage<{ requestId: string; userId?: string; role?: string }>();
export const requestId = () => current.getStore()?.requestId;
export function setUser(userId: string, role: string) { const s = current.getStore(); if (s) { s.userId = userId; s.role = role; } }

export const mask = (text: string) => text
  .replace(/(mongodb(?:\+srv)?|rediss?):\/\/[^@\s/]*@/g, '$1://[hidden] ')
  .replace(/dup key: \{.*\}/g, 'dup key: [hidden]').replace(/for value ".*?"( \(type)/g, 'for value [hidden]$1')
  .replace(/\beyJ[\w-]+\.[\w-]+\.[\w-]*/g, '[token]').replace(/\bBearer\s+\S+/gi, 'Bearer [token]').replace(/\b[0-9a-f]{24}\.[\w-]{20,}/g, '[token]')
  .replace(/[^\s@"'<>:=,(]+@[^\s@"'<>,)]+\.[a-z]{2,}/gi, '[email]')
  .replace(/(?<![\w-])(?:\+91[ -]?)?[6-9]\d{4}[ -]?\d{5}(?![\w-])/g, '[mobile]').replace(/(?<![\w-])(?:\d[ -]?){12,19}(?![\w-])/g, '[number]');

/** The day in Indian time, like all days in this system. */
const dayOf = (t: number) => new Date(t + 5.5 * 3_600_000).toISOString().slice(0, 10);
const FILE = /^server-(\d{4}-\d{2}-\d{2})\.log$/;
let file: { day: string; stream: WriteStream } | null = null; let fileBroken = false;
const problem = (e: Error) => { if (!fileBroken) { fileBroken = true; process.stderr.write(`The log file cannot be written (${e.message}); logging goes on in the console\n`); } };
export const logDays = () => { try { return readdirSync(config.log.dir!).map((f) => FILE.exec(f)?.[1]).filter((d): d is string => !!d).sort().reverse(); } catch { return []; } };
function toFile(line: string) {
  if (!config.log.dir) return;
  const day = dayOf(Date.now());
  if (file?.day !== day) {
    file?.stream.end(); fileBroken = false;
    try { mkdirSync(config.log.dir, { recursive: true, mode: 0o700 }); } catch (e: any) { problem(e); }
    const stream = createWriteStream(join(config.log.dir, `server-${day}.log`), { flags: 'a', mode: 0o600 }).on('error', problem); // a full disk must not stop the hospital
    file = { day, stream };
    const oldest = dayOf(Date.now() - (config.log.keepDays - 1) * 86_400_000);
    for (const d of logDays()) if (d < oldest) try { unlinkSync(join(config.log.dir, `server-${d}.log`)); } catch { /* next time */ }
  }
  if (!fileBroken) file!.stream.write(line);
}
export const closeLog = () => new Promise<void>((done) => { if (!file) return done(); const { stream } = file; file = null; if (fileBroken) return done(); stream.end(done); });

const COLOR: Record<Level, string> = { debug: '90', info: '32', warn: '33', error: '31' };
export function write(level: Level, area: string, message: string, more: Record<string, unknown> = {}) {
  if (config.log.level === 'off' || LEVELS.indexOf(level) < LEVELS.indexOf(config.log.level as Level)) return;
  const text = mask(message); const stack = typeof more.stack === 'string' ? mask(more.stack) : undefined; const x = { ...current.getStore(), ...more, stack };
  const json = `${JSON.stringify({ time: new Date().toISOString(), level, area, message: text, ...x })}\n`;
  if (config.log.json) process.stdout.write(json);
  else {
    const l = process.stdout.isTTY && !process.env.NO_COLOR ? `\x1b[${COLOR[level]}m${level.padEnd(5)}\x1b[0m` : level.padEnd(5);
    process.stdout.write(`${new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(11, 23)} ${l} ${area.padEnd(8)} ${text}${x.role ? ` ${x.role}` : ''}${x.requestId ? ` [${x.requestId.slice(0, 8)}]` : ''}${stack ? `\n${stack}` : ''}\n`);
  }
  toFile(json);
}
/** For a login code on a developer's screen. Never reaches the file, and the setting that uses it is refused in production. */
export const screenOnly = (text: string) => { if (config.log.level !== 'off') process.stdout.write(`${text}\n`); };

/** What NestJS and `new Logger('Area')` write goes the same way. Its list of routes is for debugging. */
export class ServerLog implements LoggerService {
  private put(level: Level, message: any, rest: any[]) {
    const area = typeof rest.at(-1) === 'string' ? rest.at(-1) : 'Server'; const text = message instanceof Error ? message.message : typeof message === 'string' ? message : JSON.stringify(message);
    const stack = message instanceof Error ? message.stack : rest.length > 1 && typeof rest[0] === 'string' ? rest[0] : undefined;
    write(level === 'info' && /^(RouterExplorer|RoutesResolver|InstanceLoader)$/.test(area) ? 'debug' : level, area, text, { stack });
  }
  log(m: any, ...r: any[]) { this.put('info', m, r); } warn(m: any, ...r: any[]) { this.put('warn', m, r); } error(m: any, ...r: any[]) { this.put('error', m, r); } fatal(m: any, ...r: any[]) { this.put('error', m, r); } debug(m: any, ...r: any[]) { this.put('debug', m, r); } verbose(m: any, ...r: any[]) { this.put('debug', m, r); }
}

/** Only what an address of this server can hold: small words and ids. Anything else could be a name that somebody typed. */
const cleanPath = (url: string) => mask(url.split('?')[0].slice(0, 200).split('/').map((x) => (/^[a-z0-9._-]{0,40}$/.test(x) ? x : '[...]')).join('/'));
/** One line per request. The address is written without its question-mark part, because that can hold names and reasons. */
export function requestLog(req: Request, res: Response, next: NextFunction) {
  const given = req.headers['x-request-id']; const id = typeof given === 'string' && /^[\w-]{8,64}$/.test(given) ? given : randomUUID(); const from = performance.now();
  res.setHeader('X-Request-Id', id);
  const store: { requestId: string; userId?: string; role?: string } = { requestId: id };
  current.run(store, () => {
    let written = false;
    const done = (finished: boolean) => {
      if (written) return; written = true;
      const ms = Math.round(performance.now() - from); const status = finished ? res.statusCode : 499; const path = cleanPath(req.originalUrl); const slow = ms >= config.log.slowMs;
      const level: Level = status >= 500 ? 'error' : slow || [401, 403, 423, 429, 499].includes(status) ? 'warn' : path.endsWith('/health') ? 'debug' : 'info';
      current.run(store, () => write(level, 'Request', `${req.method} ${path} ${status} ${ms} ms${slow ? ' slow' : ''}${finished ? '' : ' (caller went away)'}`, { method: req.method, path, status, ms, ip: req.ip }));
    };
    res.on('finish', () => done(true)); res.on('close', () => done(false));
    next();
  });
}

/** Newest first, for the panel. Reads at most the last 8 MB of the day. */
export async function readLog(day: string, o: { level: Level; q?: string; limit: number; offset: number }) {
  if (!logDays().includes(day)) return { items: [], total: 0 };
  const f = await open(join(config.log.dir!, `server-${day}.log`));
  try {
    const { size } = await f.stat(); const length = Math.min(size, 8_000_000); const { buffer } = await f.read(Buffer.alloc(length), 0, length, size - length);
    const lines = buffer.toString('utf8').split('\n'); if (length < size) lines.shift();
    const min = LEVELS.indexOf(o.level); const q = o.q?.toLowerCase(); const found: any[] = [];
    for (const line of lines.reverse()) {
      if (!line || (q && !line.toLowerCase().includes(q))) continue;
      let x: any; try { x = JSON.parse(line); } catch { continue; }
      if (LEVELS.indexOf(x.level) >= min) found.push(x);
    }
    return { items: found.slice(o.offset, o.offset + o.limit).map((x, i) => ({ id: `${o.offset + i}`, ...x })), total: found.length };
  } finally { await f.close(); }
}
