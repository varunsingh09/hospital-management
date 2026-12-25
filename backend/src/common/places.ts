/** Fills the collection "places". The file comes with the program; after an update with a newer file it is read again. Entries without `source` were added by the hospital and stay. */
import { Logger } from '@nestjs/common';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { Places } from '../models/index.js';
interface File { also: Record<string, string[]>; areas: Record<string, string>; states: Record<string, Record<string, string[]>> }
export async function loadPlaces() {
  const file = await readFile(new URL('../../../data/india-places.json.gz', import.meta.url)); const source = createHash('sha256').update(file).digest('hex').slice(0, 16);
  const { also, areas, states }: File = JSON.parse(gunzipSync(file).toString()); const now = new Date(); let n = 0;
  const total = Object.values(states).reduce((sum, c) => sum + Object.keys(c).length, 0); if ((await Places.countDocuments({ source })) === total && !(await Places.exists({ source: { $exists: true, $ne: source } }))) return; // counted, so that an interrupted start is completed
  const all = Object.entries(states).flatMap(([state, cities]) => Object.entries(cities).map(([city, codes]) => ({ updateOne: { filter: { state, city }, update: { $set: { state, city, also: also[city] ?? [], pincodes: codes.map((code) => ({ code, area: areas[code] ?? '' })), source, updatedAt: now }, $setOnInsert: { createdAt: now } }, upsert: true } })));
  for (let i = 0; i < all.length; i += 2000) { await Places.collection.bulkWrite(all.slice(i, i + 2000) as any, { ordered: false }).catch((e) => { if (e?.code !== 11000) throw e; /* a second server filled it at the same moment */ }); n += Math.min(2000, all.length - i); }
  await Places.collection.deleteMany({ source: { $exists: true, $ne: source } }); new Logger('Places').log(`${n} cities and towns of India loaded`);
}
