/** Runs a MongoDB for development only: downloaded once, data in .data/mongodb. Not started when MONGODB_URL points elsewhere. */
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createConnection } from 'node:net';

const port = () => Number(process.env.MONGODB_LOCAL_PORT || 27027);
const inUse = (p) => new Promise((done) => { const s = createConnection({ host: '127.0.0.1', port: p }).once('connect', () => { s.destroy(); done(true); }).once('error', () => done(false)); });
/** Returns a function that stops it, or null if none is needed or one is running already. */
export async function startLocalMongo() {
  if (process.env.MONGODB_URL !== 'local' || (await inUse(port()))) return null;
  const { MongoMemoryReplSet } = createRequire(new URL('../backend/', import.meta.url))('mongodb-memory-server-core');
  const dbPath = new URL('../.data/mongodb', import.meta.url).pathname;
  mkdirSync(dbPath, { recursive: true });
  console.log('Starting MongoDB (the first time it is downloaded, about 100 MB)');
  process.env.MONGOMS_DOWNLOAD_DIR ??= new URL('../.data/mongodb-program', import.meta.url).pathname;
  const create = (binary) => new MongoMemoryReplSet({ binary, replSet: { name: 'hms', count: 1, storageEngine: 'wiredTiger', ip: '127.0.0.1' }, instanceOpts: [{ port: port(), dbPath, storageEngine: 'wiredTiger' }] });
  let set; let binary;
  for (let round = 1; ; round++) {
    set = create(binary);
    try { await set.start(); if (set.servers[0].instanceInfo.port !== port()) throw new Error('lock: the earlier MongoDB is still stopping'); break; } catch (e) {
      const text = `${e.message} ${e.cause?.message}`;
      await set.stop({ doCleanup: false }).catch(() => undefined);
      if (!binary && !process.env.MONGOMS_VERSION && /download|status code|403|404/i.test(text)) { console.log('That version is not available for this system; trying MongoDB 8.0'); binary = { version: '8.0.12' }; continue; }
      // Started again soon after a stop, MongoDB is still busy with its own configuration for a moment.
      if (round >= 6 || !/replSet|configuration|primary|election|lock|interrupted|closed|ECONN|handshake/i.test(text)) throw e;
      await new Promise((d) => setTimeout(d, 1500 * round));
    }
  }
  await set.waitUntilRunning();
  return () => set.stop({ doCleanup: false });
}
