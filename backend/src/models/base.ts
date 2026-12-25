/** Every collection is declared here in the same way: fields with validation, and the indexes its queries and rules need. */
import mongoose, { ClientSession, IndexDefinition, IndexOptions, Model, Schema, SchemaDefinition } from 'mongoose';

mongoose.set('runValidators', true);   // updates are validated like new documents
mongoose.set('strictQuery', 'throw');  // a typing mistake in a filter must not return everything
export const Id = Schema.Types.ObjectId;
export const ref = (to: string, required = true) => ({ type: Id, ref: to, required });
export const money = (required = true) => ({ type: Number, required, validate: { validator: Number.isSafeInteger, message: 'Amounts are whole paise' } });
export const oneOf = (values: readonly string[], initial?: string) => ({ type: String, enum: values, required: true, ...(initial ? { default: initial } : {}) });
export const sub = (fields: SchemaDefinition) => new Schema(fields, { _id: false });
type Index = [IndexDefinition, IndexOptions?];

/** appendOnly: documents can be added, never changed or removed (audit log, stock movements, clinical versions). */
export function collection(name: string, fields: SchemaDefinition, indexes: Index[] = [], o: { appendOnly?: boolean } = {}): Model<any> {
  const schema = new Schema(fields as any, { collection: name, timestamps: o.appendOnly ? { createdAt: true, updatedAt: false } : true, minimize: false, optimisticConcurrency: true, strict: 'throw' });
  for (const [keys, options] of indexes) schema.index(keys, options);
  if (o.appendOnly) {
    const refuse = function () { throw new Error(`${name} can only be added to`); };
    for (const hook of ['updateOne', 'updateMany', 'findOneAndUpdate', 'findOneAndReplace', 'replaceOne', 'deleteOne', 'deleteMany', 'findOneAndDelete'] as const) schema.pre(hook as any, refuse);
    schema.pre('save', function () { if (!this.isNew) refuse(); });
  }
  return mongoose.model(name, schema);
}

/** All or nothing. Needs a replica set, which Atlas always is. */
export const tx = <T>(run: (s: ClientSession) => Promise<T>): Promise<T> => mongoose.connection.transaction(run, { readConcern: { level: 'snapshot' }, writeConcern: { w: 'majority' } }) as Promise<T>;

const Counters = collection('counters', { _id: String, value: { type: Number, required: true } });
/** Gapless numbers inside a transaction: UHID, invoices, lab orders. */
export async function nextNumber(name: string, s: ClientSession): Promise<number> {
  return (await Counters.findOneAndUpdate({ _id: name }, { $inc: { value: 1 } }, { upsert: true, returnDocument: 'after', session: s }).lean() as any).value;
}

/** Such as IP26-000042: letters, year, number without gaps. */
export async function numbered(prefix: string, s: ClientSession) { const y = String(new Date(Date.now() + 5.5 * 3_600_000).getUTCFullYear() % 100); return `${prefix}${y}-${String(await nextNumber(`${prefix}-${y}`, s)).padStart(6, '0')}`; }

/** What leaves the API: id instead of _id, no internal fields. */
export function out(v: any): any {
  if (Array.isArray(v)) return v.map(out);
  if (v instanceof mongoose.Types.ObjectId) return v.toString();
  if (v && typeof v === 'object' && !(v instanceof Date)) return Object.fromEntries(Object.entries(v).filter(([k]) => !['__v', 'search', 'passwordHash', 'mfa', 'abha'].includes(k)).map(([k, x]) => [k === '_id' ? 'id' : k, out(x)]));
  return v;
}
