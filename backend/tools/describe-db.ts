/** Writes docs/DATABASE.md from the models: npm run describe-db */
import { writeFile } from 'node:fs/promises';
import mongoose from 'mongoose';
import * as models from '../src/models/index.js';
const all: any[] = [...new Set(Object.values(models).filter((m: any) => m?.schema && m?.collection))].sort((a: any, b: any) => a.collection.name.localeCompare(b.collection.name));
const byName = new Map(mongoose.modelNames().map((n) => [n, mongoose.model(n).collection.name])); const links = new Set<string>(); let body = '';
const type = (t: any): string => { const inner = t.embeddedSchemaType ?? t.caster; const ref = t.options?.ref ?? inner?.options?.ref; const base = t.instance === 'Array' ? `list${inner?.instance ? ` of ${inner.instance === 'ObjectId' || inner.instance === 'ObjectID' ? 'ids' : inner.instance.toLowerCase()}` : ''}` : /ObjectI/.test(t.instance) ? 'id' : t.instance === 'Embedded' ? 'object' : t.instance.toLowerCase(); return ref ? `${base} of ${byName.get(ref) ?? ref}` : base; };
for (const m of all) {
  const name = m.collection.name; const fields: string[] = [];
  m.schema.eachPath((p: string, t: any) => { if (['__v', 'createdAt', 'updatedAt'].includes(p)) return; const ref = t.options?.ref ?? (t.embeddedSchemaType ?? t.caster)?.options?.ref; if (ref && byName.get(ref)) links.add(`  ${byName.get(ref)} ||--o{ ${name} : ""`); fields.push(`| ${p} | ${type(t)} | ${t.isRequired ? 'yes' : ''} | ${(t.enumValues ?? t.options?.enum ?? []).join?.(', ') ?? ''} |`); });
  const idx = m.schema.indexes().map(([k, o]: any) => `- \`${JSON.stringify(k)}\`${o.unique ? ', unique' : ''}${o.partialFilterExpression ? `, only where \`${JSON.stringify(o.partialFilterExpression)}\`` : ''}${o.expireAfterSeconds !== undefined ? ', deletes expired entries' : ''}`);
  body += `\n## ${name}\n\n| Field | Type | Required | Values |\n|---|---|---|---|\n${fields.join('\n')}\n${idx.length ? `\nIndexes:\n\n${idx.join('\n')}\n` : ''}`;
}
await writeFile('../docs/DATABASE.md', `# Database\n\nMongoDB, ${all.length} collections. This file is written from the models in \`backend/src/models\` by \`npm --prefix backend run describe-db\`.\n
- **Money** is a whole number of paise. **Times** are UTC; days are counted in Indian time.
- **Nothing is deleted.** Records get a status. Exceptions: expired logins, old messages, and \`places\`, which is read again from its file after an update. Audit log, consents, medical summaries, clinical records and stock movements can only be added to; the models refuse changes.
- **Rules that must always hold are unique indexes**, so they hold when two people act at the same moment: one booking per doctor and time, one patient per bed, one charge per source.
- **Changes to several collections run in a transaction**: UHID, patient, consent and audit entry together. That is why MongoDB must be a replica set; Atlas always is, and \`npm run mongodb\` sets up an installed one.
- **\`__v\`** is the version. A change names the version it has seen and is refused if somebody was faster.
- **\`places\`** holds states, cities and PIN codes of India for the lists in address forms. An entry without \`source\` was added by the hospital and survives updates.\n\n## Relations\n\n\`\`\`mermaid\nerDiagram\n${[...links].join('\n')}\n\`\`\`\n${body}`);
console.log(`${all.length} collections, ${links.size} relations`); process.exit(0);
