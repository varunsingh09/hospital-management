/** Sorting of long lists in the database, over all pages. Every list names the columns that can be sorted; nothing else reaches MongoDB. */
import { BadRequestException } from '@nestjs/common';
import { PageQuery } from './fields.js';

/** A field that is always filled, or anything that can be empty (then the empty ones stand last), or a field of another collection found over one or two references. */
export type Column = string | { value: unknown } | { through: [model: any, reference: string][]; field: string; otherwise?: string };
const BY_LETTER = { locale: 'en' };

export function direction(q: PageQuery, columns: string[]) {
  if (!q.sort) return null; const down = q.sort.startsWith('-'); const key = down ? q.sort.slice(1) : q.sort;
  if (!columns.includes(key)) throw new BadRequestException(`This list can be sorted by: ${columns.join(', ')}`); return { key, way: down ? -1 as const : 1 as const };
}
/** One page of a list in the wanted order; without `sort` the usual order of this list. */
export async function sorted(model: any, filter: object, q: PageQuery, columns: Record<string, Column>, usual: () => PromiseLike<unknown>, fields?: string): Promise<any[]> {
  const d = direction(q, Object.keys(columns)); if (!d) return (await usual()) as any[]; const c = columns[d.key];
  if (typeof c === 'string') return model.find(filter, fields).collation(BY_LETTER).sort({ [c]: d.way, _id: d.way }).skip(q.offset).limit(q.limit).lean();
  const hops = 'through' in c ? c.through.flatMap(([m, reference], i) => [{ $lookup: { from: m.collection.name, localField: i ? `h${i - 1}.${reference}` : reference, foreignField: '_id', as: `h${i}` } }]) : [];
  const value = 'through' in c ? { $ifNull: [{ $first: `$h${c.through.length - 1}.${c.field}` }, c.otherwise ?? null] } : c.value;
  const order: any[] = await model.aggregate([{ $match: model.find().cast(model, { ...filter }) }, ...hops, { $project: { k: value } }, { $set: { empty: { $in: [{ $ifNull: ['$k', ''] }, ['']] } } }, { $sort: { empty: 1, k: d.way, _id: d.way } }, { $skip: q.offset }, { $limit: q.limit }, { $project: { _id: 1 } }]).collation(BY_LETTER);
  const rows = new Map(((await model.find({ _id: { $in: order.map((o) => o._id) } }, fields).lean()) as any[]).map((r) => [String(r._id), r])); return order.map((o) => rows.get(String(o._id))).filter(Boolean);
}
/** The same for a list that is already in memory. */
export function sortedHere<T>(list: T[], q: PageQuery, columns: string[]): T[] {
  const d = direction(q, columns); if (!d) return list; const v = (x: any) => { const y = x[d.key]; return y === undefined || y === '' ? null : y; };
  return [...list].sort((x, y) => { const [a, b] = [v(x), v(y)]; if (a === null || b === null) return (a === null ? 1 : 0) - (b === null ? 1 : 0); return d.way * (typeof a === 'string' ? a.localeCompare(String(b), 'en') : Number(a) - Number(b)); });
}
