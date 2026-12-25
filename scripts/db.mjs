/** Looks into the database without any other tool; it only reads. npm run db | npm run db patients | npm run db patients asha | npm run db places Mysuru */
import { createRequire } from 'node:module';
process.stdout.on('error', () => process.exit()); // the reader, such as "head", has seen enough
const { MongoClient } = createRequire(new URL('../backend/', import.meta.url))('mongodb');
const url = process.env.MONGODB_URL === 'local' ? `mongodb://127.0.0.1:${process.env.MONGODB_LOCAL_PORT || 27027}/hms?replicaSet=hms` : process.env.MONGODB_URL; const [name, ...words] = process.argv.slice(2); const text = words.join(' ').trim();
const client = new MongoClient(url, { serverSelectionTimeoutMS: 5000 });
try {
  const db = (await client.connect()).db(); const names = (await db.listCollections({}, { nameOnly: true }).toArray()).map((c) => c.name).filter((n) => !n.startsWith('system.')).sort(); console.log(`Database "${db.databaseName}" on ${new URL(url).host}\n`);
  if (!name) { for (const n of names) console.log(`${String(await db.collection(n).countDocuments()).padStart(8)}  ${n}`); console.log('\nLook into one:  npm run db patients\nSearch in it:   npm run db patients asha'); }
  else if (!names.includes(name)) { console.log(`There is no collection "${name}". These exist: ${names.join(', ')}`); process.exitCode = 1; }
  else {
    const c = db.collection(name); const safe = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); const keys = new Set(); if (text) for (const d of await c.find().sort({ _id: -1 }).limit(200).toArray()) for (const [k, v] of Object.entries(d)) if (typeof v === 'string') keys.add(k);
    const filter = text ? { $or: [...keys].map((k) => ({ [k]: { $regex: safe, $options: 'i' } })) } : {}; const total = text && !keys.size ? 0 : await c.countDocuments(filter); const list = total ? await c.find(filter).sort({ _id: -1 }).limit(10).toArray() : [];
    // Secrets are not for the screen, not even as hashes.
    const show = (k, v) => (/pass|token|secret|mfa|hash|recovery/i.test(k) && v != null ? '[hidden]' : Array.isArray(v) && v.length > 5 ? [...v.slice(0, 5), `and ${v.length - 5} more`] : v);
    for (const d of list) console.log(JSON.stringify(d, show, 2)); console.log(`\n${total} records${text ? ` with "${text}"` : ''}${total > list.length ? `; the newest ${list.length} are shown` : ''}`);
  }
} catch (e) { console.error(/ECONNREFUSED|Server selection|ENOTFOUND/i.test(e.message) ? `MongoDB cannot be reached at ${new URL(url).host}.\n${process.env.MONGODB_URL === 'local' ? 'It runs only together with the program: start "npm start" in another window.' : 'Start it with: sudo systemctl start mongod'}` : e.message); process.exitCode = 1; }
finally { await client.close(); }
