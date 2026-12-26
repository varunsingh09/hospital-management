/**
 * Backup files: header, then all records packed (gzip) and encrypted (AES-256-GCM) with a key made from DATA_KEY.
 * Every collection is read as it was at one and the same moment, while people go on working.
 */
import { createCipheriv, createDecipheriv, createHash, hkdfSync, randomBytes } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { copyFile, mkdir, open, readdir, rename, rm, stat, statfs } from 'node:fs/promises';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { createGunzip, createGzip } from 'node:zlib';
import mongoose from 'mongoose';
import { config } from '../config.js';
const { BSON } = mongoose.mongo; const MAGIC = Buffer.from('HMSBACKUP1\n'); const key = Buffer.from(hkdfSync('sha256', config.dataKey, '', 'hms-backup', 32)); const keyId = createHash('sha256').update(key).digest('hex').slice(0, 12);
export const FILE = /^hms-\d{8}-\d{6}-(auto|manual|before-restore)(-\d+)?\.hmsbackup$/; export const TEMP = 'restoring__';
/** Logins end with a restore; the list of backups stays as it is. */
const NEVER = ['backup_runs', 'backup_settings']; const EMPTY = ['sessions', 'login_codes'];
const models = () => Object.values(mongoose.models).filter((m) => !NEVER.includes(m.collection.name)); const db = () => mongoose.connection.db!;
export class BackupError extends Error {}
interface Header { version: 1; at: string; kind: string; keyId: string; iv: string }

const frame = (type: 'C' | 'D' | 'E', body: Uint8Array) => { const h = Buffer.alloc(5); h.write(type, 0, 'latin1'); h.writeUInt32BE(body.length, 1); return Buffer.concat([h, body]); };
export async function writeBackup(kind: string, sizeBefore = 0): Promise<{ name: string; bytes: number; records: number; warning?: string }> {
  await mkdir(config.backup.dir, { recursive: true, mode: 0o700 }); const disk = await statfs(config.backup.dir); if (disk.bavail * disk.bsize < Math.max(sizeBefore * 1.5, 50_000_000)) throw new BackupError('Not enough space on the disk');
  const now = new Date(); const local = new Date(now.getTime() + 19_800_000).toISOString().replace(/[-:]/g, '').slice(0, 15).replace('T', '-'); const there = new Set(await readdir(config.backup.dir)); const base = `hms-${local}-${kind.toLowerCase().replace('_', '-')}`; let name = `${base}.hmsbackup`; for (let n = 2; there.has(name); n++) name = `${base}-${n}.hmsbackup`;
  const iv = randomBytes(12); const header: Header = { version: 1, at: now.toISOString(), kind, keyId, iv: iv.toString('hex') }; const text = Buffer.from(JSON.stringify(header)); const size = Buffer.alloc(4); size.writeUInt32BE(text.length); const head = Buffer.concat([MAGIC, size, text]);
  const cipher = createCipheriv('aes-256-gcm', key, iv); cipher.setAAD(head); const part = join(config.backup.dir, `${name}.part`); let records = 0; const session = mongoose.connection.getClient().startSession({ snapshot: true });
  async function* read() {
    const counts: Record<string, number> = {};
    for (const m of models()) {
      const c = m.collection.name; yield frame('C', Buffer.from(c)); counts[c] = 0; if (EMPTY.includes(c)) continue; let pack: Buffer[] = []; let bytes = 0;
      for await (const d of db().collection(c).find({}, { session, raw: true, batchSize: 1000 })) { const f = frame('D', d as unknown as Uint8Array); pack.push(f); bytes += f.length; counts[c]++; records++; if (bytes > 262_144) { yield Buffer.concat(pack); pack = []; bytes = 0; } } if (pack.length) yield Buffer.concat(pack);
    }
    yield frame('E', Buffer.from(JSON.stringify(counts)));
  }
  try {
    const out = createWriteStream(part, { mode: 0o600 }); out.write(head); await pipeline(Readable.from(read()), createGzip({ level: 6 }), cipher, out);
    const f = await open(part, 'a'); try { await f.write(cipher.getAuthTag()); await f.sync(); } finally { await f.close(); } await rename(part, join(config.backup.dir, name));
  } catch (e) { await rm(part, { force: true }); throw e; } finally { await session.endSession(); }
  let warning: string | undefined; if (config.backup.copyDir) try { await mkdir(config.backup.copyDir, { recursive: true, mode: 0o700 }); await copyFile(join(config.backup.dir, name), join(config.backup.copyDir, `${name}.part`)); await rename(join(config.backup.copyDir, `${name}.part`), join(config.backup.copyDir, name)); } catch (e: any) { warning = `The second copy failed: ${e.code ?? e.message}`; }
  return { name, bytes: (await stat(join(config.backup.dir, name))).size, records, warning };
}
export async function readHeader(name: string): Promise<{ header: Header; head: Buffer; bytes: number }> {
  if (!FILE.test(name)) throw new BackupError('This is not a backup'); const f = await open(join(config.backup.dir, name), 'r').catch(() => { throw new BackupError('Backup not found'); });
  try {
    const bytes = (await f.stat()).size; const a = Buffer.alloc(MAGIC.length + 4); await f.read(a, 0, a.length, 0); const n = a.readUInt32BE(MAGIC.length); if (!a.subarray(0, MAGIC.length).equals(MAGIC) || n > 5000 || bytes < a.length + n + 16) throw new BackupError('This file is damaged or is not a backup');
    const t = Buffer.alloc(n); await f.read(t, 0, n, a.length); let header: Header; try { header = JSON.parse(t.toString()); } catch { throw new BackupError('This file is damaged or is not a backup'); }
    if (header.version !== 1) throw new BackupError('This backup was made by a newer version of the program'); if (header.keyId !== keyId) throw new BackupError('This backup was made with another DATA_KEY. Put the DATA_KEY of that time into .env first'); return { header, head: Buffer.concat([a, t]), bytes };
  } finally { await f.close(); }
}
/** Reads the whole file. Only when it has ended without an error is it proven that nobody changed it. */
async function readRecords(name: string, on: { collection: (name: string) => Promise<void>; record: (collection: string, bson: Buffer) => Promise<void> | void }) {
  const { header, head, bytes } = await readHeader(name); const path = join(config.backup.dir, name); const f = await open(path, 'r'); const tag = Buffer.alloc(16); try { await f.read(tag, 0, 16, bytes - 16); } finally { await f.close(); }
  const d = createDecipheriv('aes-256-gcm', key, Buffer.from(header.iv, 'hex')); d.setAAD(head); d.setAuthTag(tag); let rest: Buffer = Buffer.alloc(0); let at = ''; let end: Record<string, number> | null = null; const counts: Record<string, number> = {};
  try {
    await pipeline(createReadStream(path, { start: head.length, end: bytes - 17 }), d, createGunzip(), async (source) => {
      for await (const chunk of source as AsyncIterable<Buffer>) {
        const b = rest.length ? Buffer.concat([rest, chunk]) : chunk; let i = 0;
        while (b.length - i >= 5) { const n = b.readUInt32BE(i + 1); if (n > 17_000_000) throw new Error('size'); if (b.length - i - 5 < n) break; const type = String.fromCharCode(b[i]); const body = b.subarray(i + 5, i + 5 + n); i += 5 + n; if (type === 'C') { at = body.toString(); counts[at] = 0; await on.collection(at); } else if (type === 'D') { counts[at]++; await on.record(at, body); } else end = JSON.parse(body.toString()); }
        rest = Buffer.from(b.subarray(i));
      }
    });
  } catch (e: any) { if (e instanceof BackupError || e?.name?.startsWith('Mongo')) throw e; throw new BackupError('This file is damaged and cannot be used'); }
  if (!end || rest.length || JSON.stringify(end) !== JSON.stringify(counts)) throw new BackupError('This file is not complete'); return { header, counts, records: Object.values(counts).reduce((a, n) => a + n, 0) };
}
export async function checkBackup(name: string) {
  const known = new Set(models().map((m) => m.collection.name)); let admins = 0;
  const r = await readRecords(name, { collection: async (c) => { if (!known.has(c)) throw new BackupError('This backup was made by a newer version of the program. Update first'); }, record: (c, d) => { if (c === 'users') { const u = BSON.deserialize(d); if (u.role === 'SUPER_ADMIN' && u.status === 'ACTIVE') admins++; } } });
  if (!admins) throw new BackupError('There is no active super admin in this backup. Nobody could manage the hospital after restoring it'); return { at: r.header.at, records: r.records, patients: r.counts.patients ?? 0 };
}
/** Puts everything beside the present data first. Nothing of the hospital has changed when this fails. */
export async function loadBackup(name: string) {
  await dropTemp(); let list: any[] = []; let bytes = 0; let into = '';
  const flush = async () => { if (!list.length) return; const docs = list; list = []; bytes = 0; if (into !== 'audit_logs') { await db().collection(TEMP + into).insertMany(docs, { ordered: false }); return; } await db().collection(into).insertMany(docs, { ordered: false }).catch((e) => { if (e?.code !== 11000 || [e.writeErrors].flat().some((x: any) => x && x.code !== 11000)) throw e; }); }; // who did what is only ever added to
  for (const m of models()) { const c = m.collection.name; if (c === 'audit_logs') continue; const t = await db().createCollection(TEMP + c); for (const [keys, o] of m.schema.indexes()) { const { background: _, ...options } = o as any; await t.createIndex(keys as any, options); } }
  const r = await readRecords(name, { collection: async (c) => { await flush(); into = c; }, record: async (_, d) => { list.push(BSON.deserialize(d)); bytes += d.length; if (list.length >= 1000 || bytes > 8_000_000) await flush(); } }); await flush();
  const t = (c: string) => db().collection(TEMP + c);
  for (const c of await db().collection('counters').find().toArray()) await t('counters').updateOne({ _id: c._id }, { $max: { value: c.value } }, { upsert: true }); // a number that was printed on a bill is never given twice
  await t('notifications').updateMany({ $or: [{ status: 'SENDING' }, { status: 'QUEUED', sendAfter: { $not: { $gt: new Date() } } }] }, { $set: { status: 'SKIPPED', error: 'Not sent: the data was restored' } }); // old messages do not go out again
  return r.records;
}
/** Each step can be repeated: after a power cut the start of the server finishes what is left. */
export async function swapIn() { for (const c of await db().listCollections({ name: new RegExp(`^${TEMP}`) }, { nameOnly: true }).toArray()) await db().collection(c.name).rename(c.name.slice(TEMP.length), { dropTarget: true }); }
export async function dropTemp() { for (const c of await db().listCollections({ name: new RegExp(`^${TEMP}`) }, { nameOnly: true }).toArray()) await db().collection(c.name).drop(); }
export async function files() { const l = (await readdir(config.backup.dir).catch(() => [] as string[])).filter((n) => FILE.test(n)); return (await Promise.all(l.map(async (name) => { const s = await stat(join(config.backup.dir, name)).catch(() => null); const [, d, t] = name.split('-'); return s && { name, written: s.mtimeMs, bytes: s.size, at: new Date(Date.parse(`${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}T${t.slice(0, 2)}:${t.slice(2, 4)}:${t.slice(4)}Z`) - 19_800_000), kind: FILE.exec(name)![1].toUpperCase().replace('-', '_') }; }))).filter((x) => x !== null).sort((a, b) => b.at.getTime() - a.at.getTime() || b.written - a.written); }
export async function removeFile(name: string) { if (!FILE.test(name)) throw new BackupError('This is not a backup'); await rm(join(config.backup.dir, name)); if (config.backup.copyDir) await rm(join(config.backup.copyDir, name), { force: true }).catch(() => undefined); }
