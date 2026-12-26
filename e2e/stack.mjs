/** A fresh MongoDB, the example data and the backend. Needs "npm run build" in backend/. */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
const backend = new URL('../backend/', import.meta.url);
const { MongoMemoryReplSet } = createRequire(backend)('mongodb-memory-server-core');
process.env.MONGOMS_DOWNLOAD_DIR ??= new URL('../.data/mongodb-program', import.meta.url).pathname;
const mongo = await MongoMemoryReplSet.create({ replSet: { count: 1, storageEngine: 'wiredTiger' } });
process.loadEnvFile('../.env.example');
const env = { ...process.env, MONGODB_URL: mongo.getUri('hms_e2e'), LOG_FORMAT: 'text', BACKUP_DIR: mkdtempSync(join(tmpdir(), 'hms-e2e-backup-')), LOG_DIR: mkdtempSync(join(tmpdir(), 'hms-e2e-log-')) };
// not execFileSync: this process has to keep reading MongoDB's output, or MongoDB stops
const [failed] = await once(spawn(process.execPath, ['dist/tools/seed.js'], { cwd: backend, env, stdio: 'inherit' }), 'exit');
if (failed) { await mongo.stop(); process.exit(1); }
const p = spawn(process.execPath, ['dist/src/main.js'], { cwd: backend, env, stdio: 'inherit' });
const stop = async (code) => { p.kill(); await mongo.stop(); process.exit(code); };
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => stop(0));
p.on('exit', () => stop(1));
