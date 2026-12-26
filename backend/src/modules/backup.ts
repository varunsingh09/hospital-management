/** Backup and restore of all data. Only for the super admin. */
import { createReadStream } from 'node:fs';
import { join } from 'node:path';
import { BadRequestException, Body, ConflictException, Controller, Delete, Get, HttpCode, HttpException, Logger, NotFoundException, Post, Put, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { BackupError, checkBackup, dropTemp, FILE, files, loadBackup, readHeader, removeFile, swapIn, writeBackup } from '../common/backup.js';
import { passwordMatches } from '../common/crypto.js';
import { Bool, Int, Str } from '../common/fields.js';
import { audit, Caller, Can, IdParam, Limit, Me } from '../common/http.js';
import { background, close, isClosed, open } from '../common/maintenance.js';
import { dayOf, IST, plusDays, start } from '../common/time.js';
import { config } from '../config.js';
import { BackupRuns, BackupSettings, out, Users } from '../models/index.js';
import { holdersOf, notify } from './notifications.js';
const log = new Logger('Backup'); const HOUR = 3_600_000; const pause = (ms: number) => new Promise((d) => setTimeout(d, ms));
export interface Plan { enabled: boolean; fromHour: number; toHour: number; keepDays: number; catchUp: boolean; createdAt?: Date }
export const plan = async (): Promise<Plan> => (await BackupSettings.findByIdAndUpdate('backup', {}, { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }).lean()) as any;
/** The night to which this moment belongs, in Indian time; null outside the chosen hours. From 22 to 2 is one night too. */
export function nightOf(now: Date, p: Plan): string | null { const h = new Date(now.getTime() + IST).getUTCHours(); const d = dayOf(now); return p.fromHour < p.toHour ? (h >= p.fromHour && h < p.toHour ? d : null) : h >= p.fromHour ? d : h < p.toHour ? plusDays(d, -1) : null; }
/** The last night whose hours have ended or begun. */
const lastNight = (now: Date, p: Plan) => { const at = new Date(now.getTime() + IST).getUTCHours() >= p.fromHour ? dayOf(now) : plusDays(dayOf(now), -1); return at; };
const why = (e: any) => { if (e instanceof BackupError) return e.message; log.error(e?.message ?? String(e), e?.stack); return e?.code === 'ENOSPC' ? 'Not enough space on the disk' : ['EACCES', 'EROFS', 'EPERM'].includes(e?.code) ? 'The program may not write into the folder for backups' : 'Internal error, see the server log'; };
async function begin(kind: string, x: object = {}) { try { return (await BackupRuns.create({ kind, busy: true, ...x })) as any; } catch (e: any) { throw e?.code === 11000 ? new ConflictException('A backup or a restore is running already') : e; } }
const end = (id: unknown, x: object) => BackupRuns.updateOne({ _id: id }, { ...x, finishedAt: new Date(), $unset: { busy: 1, phase: 1 } });
async function make(run: any) {
  try { const before: any = await BackupRuns.findOne({ state: 'DONE', bytes: { $gt: 0 } }).sort({ createdAt: -1 }).lean(); const r = await writeBackup(run.kind, before?.bytes); await end(run._id, { state: 'DONE', ...r }); log.log(`${r.name}: ${r.records} records, ${Math.ceil(r.bytes / 1024)} KB`); if (r.warning) log.warn(r.warning); return r; }
  catch (e) { await end(run._id, { state: 'FAILED', error: why(e) }); throw e; }
}
/** Old automatic files go only after a new one has succeeded; the newest three always stay, and so does everything made by hand. */
async function tidy(p: Plan) { const l = (await files()).filter((f) => f.kind !== 'MANUAL'); for (const f of l.slice(3)) if (f.at.getTime() < Date.now() - p.keepDays * 24 * HOUR) { await removeFile(f.name); log.log(`${f.name} deleted, older than ${p.keepDays} days`); } }
/** Called every minute. One good backup a night, three tries, a quarter of an hour apart. */
export async function nightly(now = new Date()) {
  const p = await plan(); if (!p.enabled) return; const inside = nightOf(now, p); const night = inside ?? (p.catchUp ? lastNight(now, p) : null); if (!night) return; if (!inside && p.createdAt && start(night).getTime() + p.fromHour * HOUR < p.createdAt.getTime()) return; // that night was before the first start
  const runs: any[] = await BackupRuns.find({ kind: 'AUTO', night }).sort({ createdAt: -1 }).lean(); if (runs.some((r) => r.state !== 'FAILED') || runs.length >= 3 || (runs[0] && now.getTime() - runs[0].createdAt.getTime() < 900_000)) return;
  let run: any; try { run = await begin('AUTO', { night }); } catch { return; /* another one is running; the next minute tries again */ }
  try { await make(run); await tidy(p).catch((e) => log.warn(`Old backups not deleted: ${e.message}`)); } catch { const last = (await BackupRuns.countDocuments({ kind: 'AUTO', night })) >= 3; log.error(`The automatic backup failed${last ? ' three times' : ', it will be tried again'}`); if (last) { const r: any = await BackupRuns.findById(run._id).lean(); await notify('BACKUP_FAILED', await holdersOf('backups.manage'), { reason: r.error }, { link: '/backups' }); } }
}
/** Too long without a good backup, for the start page. */
export async function backupLate() { const p = await plan(); if (!p.enabled) return false; const l: any = await BackupRuns.findOne({ state: 'DONE', kind: { $ne: 'RESTORE' } }).sort({ createdAt: -1 }).lean(); return Date.now() - (l?.createdAt ?? p.createdAt!).getTime() > 36 * HOUR; }
/** Before anything else at the start: a restore that was cut off is finished if it had begun to swap, otherwise forgotten. */
export async function recover() {
  const half: any = await BackupRuns.findOne({ kind: 'RESTORE', state: 'RUNNING' }).lean(); if (half?.phase === 'SWAPPING') { await swapIn(); await end(half._id, { state: 'DONE' }); log.warn('A restore that was cut off is finished now'); } else await dropTemp();
  await BackupRuns.updateMany({ state: 'RUNNING' }, { state: 'FAILED', error: 'The server stopped meanwhile', finishedAt: new Date(), $unset: { busy: 1, phase: 1 } });
}
async function restore(run: any, name: string, me: Caller, prepare: () => Promise<void>) {
  try {
    if (!(await close())) throw new BackupError('Somebody was still working. Please try again');
    const safe = await writeBackup('BEFORE_RESTORE'); await BackupRuns.create({ kind: 'BEFORE_RESTORE', state: 'DONE', finishedAt: new Date(), byName: me.name, ...safe });
    const records = await loadBackup(name); await BackupRuns.updateOne({ _id: run._id }, { phase: 'SWAPPING' }); await swapIn(); await prepare(); // what a newer version of the program needs is filled in again
    await end(run._id, { state: 'DONE', records }); await audit(me, 'backup.restore', { data: { name, records, before: safe.name } }); log.warn(`Restored from ${name}: ${records} records. The data of before is in ${safe.name}`);
  } catch (e) { const swapping = (await BackupRuns.findById(run._id).lean().catch(() => null) as any)?.phase === 'SWAPPING'; const error = why(e); if (swapping) { log.error('The restore stopped while swapping. The server ends now; the next start finishes it'); process.exitCode = 1; process.kill(process.pid, 'SIGTERM'); return; } await dropTemp().catch(() => undefined); await end(run._id, { state: 'FAILED', error }); log.error(`Restore failed, nothing was changed: ${error}`); }
  open();
}
let prepare: () => Promise<void> = async () => undefined; export const afterRestore = (f: () => Promise<void>) => { prepare = f; };
export function startBackups() { const t = setInterval(() => void background(() => nightly()).catch((e) => log.error(e.message, e.stack)), 60_000); return () => clearInterval(t); }

class PlanChange { @Bool() enabled: boolean; @Int({ max: 23, description: 'First hour, Indian time' }) fromHour: number; @Int({ max: 23, description: 'The backup begins before this hour' }) toHour: number; @Int({ min: 1, max: 3650, description: 'Older automatic backups are deleted' }) keepDays: number; @Bool({ description: 'If the computer was off at night: after the next start' }) catchUp: boolean; }
class Sure { @Str({ max: 200, description: 'Your own password' }) password: string; }
const Name = () => IdParam('name', FILE); const plain = async <T>(p: Promise<T>) => { try { return await p; } catch (e: any) { throw e instanceof BackupError ? (e.message === 'Backup not found' ? new NotFoundException(e.message) : new BadRequestException(e.message)) : e; } };
@ApiTags('Backup') @ApiBearerAuth() @Controller('backups')
export class BackupController {
  @Can('backups.manage') @Get() @ApiOperation({ summary: 'Backups, what runs now, and the settings' })
  async list() {
    const [settings, l, runs]: any[] = await Promise.all([plan(), files(), BackupRuns.find().sort({ createdAt: -1 }).limit(500).lean()]); const running = runs.find((r: any) => r.state === 'RUNNING'); const { _id, __v, createdAt, updatedAt, ...s } = settings;
    return { settings: s, folder: config.backup.dir, copyFolder: config.backup.copyDir, late: await backupLate(), running: running ? { kind: running.kind, since: running.createdAt } : null, items: l.map((f: any) => { const r = runs.find((x: any) => x.name === f.name && x.kind !== 'RESTORE'); const { written, ...file } = f; return { ...file, records: r?.records ?? null, by: r?.byName ?? null, warning: r?.warning ?? null }; }), history: runs.filter((r: any) => r.kind === 'RESTORE' || r.state === 'FAILED').slice(0, 10).map((r: any) => { const { busy, phase, ...x } = out(r); return x; }) };
  }
  @Can('backups.manage') @Post() @HttpCode(202) @ApiOperation({ summary: 'Make a backup now. People can go on working' })
  async now(@Me() me: Caller) { const run = await begin('MANUAL', { by: me.id, byName: me.name }); await audit(me, 'backup.make'); void background(() => make(run)).catch(() => undefined); return { id: String(run._id) }; }
  @Can('backups.manage') @Put('settings') @HttpCode(204) @ApiOperation({ summary: 'When automatic backups run and how long they are kept' })
  async settings(@Me() me: Caller, @Body() b: PlanChange) { if (b.fromHour === b.toHour) throw new BadRequestException('The two times must be different'); await BackupSettings.findByIdAndUpdate('backup', b, { upsert: true }); await audit(me, 'backup.settings', { data: b }); }
  @Can('backups.manage') @Get(':name/file') @ApiOperation({ summary: 'Download a backup. It is encrypted and needs the DATA_KEY of this hospital' })
  async file(@Me() me: Caller, @Name() name: string, @Res() res: Response) { const { bytes } = await plain(readHeader(name)); await audit(me, 'backup.download', { data: { name } }); res.set({ 'content-type': 'application/octet-stream', 'content-length': String(bytes), 'content-disposition': `attachment; filename="${name}"` }); createReadStream(join(config.backup.dir, name)).on('error', () => res.destroy()).pipe(res); }
  @Can('backups.manage') @Post(':name/check') @HttpCode(200) @ApiOperation({ summary: 'Read the whole file and say whether it can be restored. Changes nothing' })
  async check(@Name() name: string) { return plain(checkBackup(name)); }
  @Can('backups.manage') @Limit(5) @Post(':name/restore') @HttpCode(202) @ApiOperation({ summary: 'Replace all data by this backup. The present data is saved first; all logins end' })
  async restore(@Me() me: Caller, @Name() name: string, @Body() b: Sure) {
    const u: any = await Users.findById(me.id, 'passwordHash').lean(); if (!(await passwordMatches(b.password, u?.passwordHash))) throw new HttpException('This is not your password', 400); await plain(checkBackup(name));
    const run = await begin('RESTORE', { by: me.id, byName: me.name, name, phase: 'LOADING' }); setImmediate(() => void restore(run, name, me, prepare)); return { id: String(run._id) };
  }
  @Can('backups.manage') @Delete(':name') @HttpCode(204) @ApiOperation({ summary: 'Delete a backup. The newest one stays' })
  async remove(@Me() me: Caller, @Name() name: string) { const l = await files(); if (!l.some((f) => f.name === name)) throw new NotFoundException('Backup not found'); if (l[0].name === name) throw new BadRequestException('This is the newest backup. Make a new one first'); await removeFile(name); await audit(me, 'backup.delete', { data: { name } }); }
}
/** For tests. */
export async function idle() { while (isClosed() || (await BackupRuns.exists({ busy: true }))) await pause(30); }
