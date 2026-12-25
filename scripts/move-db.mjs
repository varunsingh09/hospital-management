/** Copies the hospital database from the MongoDB of this project (.data/mongodb) into an installed one, compares both and then changes .env. Used by install-mongodb.sh. */
import { createHash } from 'node:crypto';
import { chmodSync, copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { startLocalMongo } from './mongo.mjs';
process.chdir(fileURLToPath(new URL('..', import.meta.url))); process.loadEnvFile('.env');
const { MongoClient } = createRequire(new URL('../backend/', import.meta.url))('mongodb');
const [what, target] = process.argv.slice(2); const port = process.env.PORT || 4000; const wait = (ms) => new Promise((d) => setTimeout(d, ms));
const fail = (text) => { console.error(`\nStopped: ${text}`); process.exit(1); };
if (process.env.MONGODB_URL !== 'local') fail('MONGODB_URL in .env is not "local", so there is nothing to move.');
if ((await fetch(`http://localhost:${port}/api/v1/health`).catch(() => null))?.ok) fail('the program is running. Stop it with Ctrl+C in its window, then run this again.');
if (!existsSync('.data/mongodb/WiredTiger')) fail('there is no data in .data/mongodb. Run: npm run setup');
if (what === 'check') process.exit(0);
if (what !== 'move' || !/^mongodb:\/\//.test(target ?? '')) fail('use: npm run mongodb');

/** A new replica set has to be started once; one that runs already is left alone. */
async function prepare(url) {
  const { host, searchParams } = new URL(url); const set = searchParams.get('replicaSet'); const direct = new MongoClient(`mongodb://${host}/?directConnection=true`, { serverSelectionTimeoutMS: 20_000 }); await direct.connect();
  try {
    const admin = direct.db('admin'); try { await admin.command({ replSetGetStatus: 1 }); } catch (e) { if (e.codeName !== 'NotYetInitialized') throw e; await admin.command({ replSetInitiate: { _id: set, members: [{ _id: 0, host }] } }); }
    for (let i = 0; i < 60; i++) { if ((await admin.command({ hello: 1 })).isWritablePrimary) return; await wait(500); } throw new Error('the replica set has no primary');
  } finally { await direct.close(); }
}
/** Fingerprint of all records, byte by byte. */
async function print(collection) { const h = createHash('sha256'); let n = 0; for await (const doc of collection.find({}, { raw: true }).sort({ _id: 1 }).allowDiskUse()) { h.update(doc); n++; } return { n, hash: h.digest('hex') }; }
const collections = async (db) => (await db.listCollections().toArray()).filter((c) => c.type === 'collection' && !c.name.startsWith('system.')).sort((a, b) => a.name.localeCompare(b.name));

let stopSource = null; const clients = []; let begun = null;
try {
  await prepare(target); stopSource = await startLocalMongo();
  const open = async (url) => { const c = new MongoClient(url, { serverSelectionTimeoutMS: 20_000 }); clients.push(c); return (await c.connect()).db(); };
  const from = await open(`mongodb://127.0.0.1:${process.env.MONGODB_LOCAL_PORT || 27027}/hms?replicaSet=hms`); const to = await open(target);
  const list = await collections(from); if (!list.length) throw new Error('the old database is empty.');
  // A database "hms" that somebody created by hand is welcome as long as nothing is in it. Records are never overwritten.
  const there = await collections(to); const full = []; for (const { name } of there) { const n = await to.collection(name).countDocuments({}, { limit: 1 }); if (n) full.push(`${name} (${await to.collection(name).countDocuments()})`); }
  if (full.length) throw new Error(`the database "hms" of the installed MongoDB already holds records: ${full.join(', ')}. I do not overwrite them.`);
  for (const { name } of there) await to.collection(name).drop(); if (there.length) console.log(`The database "hms" exists and is empty; it is used.`);
  begun = to; let total = 0;
  for (const { name, options } of list) {
    const a = from.collection(name); const b = await to.createCollection(name, options); let batch = [];
    const flush = async () => { if (batch.length) await b.insertMany(batch, { ordered: true }); batch = []; };
    for await (const doc of a.find({}, { promoteValues: false, promoteLongs: false, bsonRegExp: true }).sort({ _id: 1 }).allowDiskUse()) { batch.push(doc); if (batch.length === 500) await flush(); } await flush();
    const [x, y] = [await print(a), await print(b)]; if (x.n !== y.n || x.hash !== y.hash) throw new Error(`"${name}" is not the same in both databases.`);
    // Indexes last: one of them deletes expired logins, and that would disturb the comparison.
    const indexes = (await a.listIndexes().toArray()).filter((i) => i.name !== '_id_').map(({ v, ns, ...i }) => i); if (indexes.length) await b.createIndexes(indexes);
    if ((await b.listIndexes().toArray()).length !== indexes.length + 1) throw new Error(`"${name}" has not all its indexes.`); total += x.n; if (x.n) console.log(`  ${name.padEnd(26)} ${String(x.n).padStart(7)} records, the same in both`);
  }
  copyFileSync('.env', '.data/env-before-mongodb'); chmodSync('.data/env-before-mongodb', 0o600); const old = readFileSync('.env', 'utf8'); const now = old.replace(/^MONGODB_URL=.*$/m, () => `MONGODB_URL=${target}`); if (now === old) throw new Error('the line MONGODB_URL was not found in .env.'); writeFileSync('.env', now); begun = null;
  console.log(`\nDone: ${list.length} collections with ${total} records are in the installed MongoDB.\n.env now says MONGODB_URL=${target}\nThe old data stays in .data/mongodb as a backup. To go back, write MONGODB_URL=local into .env.\nStart as always: npm start`);
} catch (e) {
  if (begun) await begun.dropDatabase().catch(() => undefined); // only what this run has begun itself
  console.error(`\nStopped: ${e.message}\nNothing was changed in the old database or in .env.`); process.exitCode = 1;
} finally { for (const c of clients) await c.close(); await stopSource?.(); }
