/**
 * npm run document-api: starts a throw-away server, runs every request below with curl, and writes from the real answers
 * docs/API.md, docs/openapi.json and the examples of the Swagger page. Stops if a request is missing or fails. Needs bash and curl.
 */
import { MongoMemoryReplSet } from 'mongodb-memory-server-core';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PERMISSIONS, DEFAULT_ROLES } from '../src/common/permissions.js';
import { currentStep, totp } from '../src/common/crypto.js';

process.env.MONGOMS_DOWNLOAD_DIR ??= resolve('../.data/mongodb-program');
const mongo = await MongoMemoryReplSet.create({ replSet: { count: 1, storageEngine: 'wiredTiger' } }); const PORT = '4180';
const env = { ...process.env, PORT, MONGODB_URL: mongo.getUri('hms_docs'), LOG_LEVEL: 'info', LOG_FORMAT: '', LOG_DIR: resolve('../.data/logs-docs'), MFA_ROLES: '', SWAGGER_ENABLED: 'true', SWAGGER_PATH: 'docs', SWAGGER_USER: '', SWAGGER_PASSWORD: '', SWAGGER_TITLE: '' };
const [bad] = await once(spawn(process.execPath, ['dist/tools/seed.js'], { env, stdio: ['ignore', 'ignore', 'inherit'] }), 'exit'); if (bad) throw new Error('seed failed');
const server = spawn(process.execPath, ['dist/src/main.js'], { env, stdio: ['ignore', 'ignore', 'inherit'] });
const stop = async (e?: unknown) => { if (e) console.error(e); server.kill(); await mongo.stop(); if (e) process.exit(1); };
process.on('uncaughtException', stop); process.on('unhandledRejection', stop);
while (!(await fetch(`http://localhost:${PORT}/api/v1/health`).catch(() => null))?.ok) await new Promise((d) => setTimeout(d, 200));

type Call = { name: string; body?: any; cmd: string; status: number; answer: any; note: string }; const calls = new Map<string, Call>();
const V: Record<string, string> = { API: `http://localhost:${PORT}/api/v1` };
const get = (o: any, path: string) => path.split('.').reduce((x, k) => x?.[k], o);
async function call(name: string, o: { url?: string; as?: string; body?: any; save?: Record<string, string>; note?: string; hidden?: boolean; expect?: number } = {}) {
  const [method, path] = name.split(' '); const parts = [`curl${method === 'GET' ? '' : ` -X ${method}`} "$API${o.url ?? path}"`]; let end = '';
  if (o.as) parts.push(`-H "Authorization: Bearer $${o.as}"`);
  if (o.body !== undefined) { parts.push('-H "Content-Type: application/json"'); const json = JSON.stringify(o.body); if (json.includes('$') || json.includes("'")) { parts.push('-d @- <<EOF'); end = `\n${JSON.stringify(o.body, null, 2)}\nEOF`; } else parts.push(`-d '${json}'`); }
  const cmd = parts.join(' \\\n  ') + end; const p = spawn('bash', ['-c', cmd.replace('curl', 'curl -s -w "\\n%{http_code}"')], { env: { ...process.env, ...V } }); let text = ''; p.stdout.on('data', (d) => { text += d; }); await once(p, 'close');
  const at = text.lastIndexOf('\n'); const status = Number(text.slice(at + 1)); const answer = text.slice(0, at).trim() ? JSON.parse(text.slice(0, at)) : null;
  if (o.expect ? status !== o.expect : status < 200 || status > 299) throw new Error(`${cmd}\n${text}`);
  for (const [k, from] of Object.entries(o.save ?? {})) V[k] = String(get(answer, from));
  if (!o.hidden) calls.set(name, { name, body: o.body, cmd, status, answer, note: o.note ?? '' });
  return answer;
}
const A = 'ADMIN', D = 'DOCTOR', R = 'DESK', P = 'PATIENT_TOKEN';
await call('GET /health', { note: 'For a load balancer or monitoring.' }); await call('GET /hospital'); await call('GET /departments', { save: { DEPARTMENT: '0.id' } });
await call('POST /auth/staff/login', { body: { email: 'owner@test.local', password: 'test-owner-password' }, save: { ADMIN: 'accessToken' }, note: 'If two-step login is on for this person, the answer is `{"mfa":"CODE","mfaToken":"..."}`; continue with the next request. `{"mfa":"SETUP", "secret", "uri", ...}` means it has to be set up first: show `uri` as a QR code. After five wrong passwords the login is locked for 15 minutes (`423`).' });
await call('POST /auth/staff/login', { body: { email: 'doctor@test.local', password: 'test-staff-password' }, save: { DOCTOR: 'accessToken' }, hidden: true }); await call('POST /auth/staff/login', { body: { email: 'reception@test.local', password: 'test-staff-password' }, save: { DESK: 'accessToken', REFRESH: 'refreshToken' }, hidden: true });
await call('GET /me', { as: R, note: 'The apps use `permissions` to decide what to show. The server checks them again at every request.' });
const start = await call('POST /me/mfa/start', { as: A, note: 'Show `uri` as a QR code. Nothing changes until the next request.' }); V.CODE = totp(start.secret, currentStep());
await call('POST /me/mfa/confirm', { as: A, body: { code: '$CODE' }, save: { RECOVERY_CODE: 'recoveryCodes.0' }, note: 'The six digits from the authenticator app. The recovery codes are shown only here.' });
await call('POST /auth/staff/login', { body: { email: 'owner@test.local', password: 'test-owner-password' }, save: { MFA_TOKEN: 'mfaToken' }, hidden: true });
V.CODE = V.RECOVERY_CODE; await call('POST /auth/staff/mfa', { body: { mfaToken: '$MFA_TOKEN', code: '$CODE' }, save: { ADMIN: 'accessToken' }, note: '`code` is the one from the authenticator app, or a recovery code. Each works once. After a setup the answer also holds `recoveryCodes`.' });
await call('POST /auth/refresh', { body: { refreshToken: '$REFRESH' }, save: { DESK: 'accessToken', REFRESH: 'refreshToken' }, note: 'Store the new refresh token each time. The old one works only until the new one is used, so a request whose answer was lost can be repeated. Using an older one ends the login, because it may have been copied.' });
await call('POST /auth/patient/code', { body: { mobile: '+919812345678' }, note: 'On a test server the code is `TEST_LOGIN_CODE` from `.env`.' }); await call('POST /auth/patient/login', { body: { mobile: '+919812345678', code: '123456' }, save: { PATIENT_TOKEN: 'accessToken' }, note: 'The code works once, for five minutes and five tries.' });

await call('POST /patients', { as: R, body: { name: 'Sunita Bose', gender: 'FEMALE', dateOfBirth: '1988-04-12', mobile: '+919812345678', email: 'sunita@example.com', address: { line: '12 Example Street', city: 'Bengaluru', state: 'Karnataka', pincode: '560001' }, emergencyContact: { name: 'Anil Bose', relation: 'Husband', mobile: '+919812345679' }, consent: true, consentMethod: 'SIGNED_FORM' }, save: { PATIENT: 'id', UHID: 'uhid' }, note: 'If the date of birth is not known, send `ageYears` instead. `409` with a list `similar` means that this person may exist already: show the list, and send `confirmNew: true` only if it really is somebody new. With `source: "EMERGENCY"` the consent can follow later.' });
await call('GET /patients', { url: '/patients?q=sunita&status=ACTIVE&limit=20&offset=0', as: R, note: '`q` finds the start of any part of the name, the UHID or the mobile number.' });
await call('GET /patients/{id}', { url: '/patients/$PATIENT', as: R });
await call('PATCH /patients/{id}', { url: '/patients/$PATIENT', as: R, body: { version: 0, mobile: '+919812345678', email: 'sunita.bose@example.com' }, note: 'Send only what changes, and the `version` you have seen. `409` means that somebody else was faster: read the record again.' });
await call('GET /staff/clinical', { as: R }); const clinical = await call('GET /staff/clinical', { as: R, hidden: true }); V.DOCTOR_ID = clinical.find((x: any) => x.name === 'Dr Arjun Iyer').id;
await call('PUT /patients/{id}/care-team', { url: '/patients/$PATIENT/care-team', as: R, body: { userIds: ['$DOCTOR_ID'] }, note: 'Replaces the whole list.' });
await call('POST /patients/{id}/consents', { url: '/patients/$PATIENT/consents', as: R, body: { purpose: 'HEALTH_MESSAGES', given: true, method: 'SIGNED_FORM', givenBy: 'Sunita Bose' }, note: 'To withdraw, send the same with `given: false`. Earlier decisions stay.' });
await call('PUT /patients/{id}/medical', { url: '/patients/$PATIENT/medical', as: D, body: { version: 0, bloodGroup: 'O+', allergies: [{ substance: 'Penicillin', reaction: 'Rash', severity: 'SEVERE' }], conditions: [{ name: 'Asthma', since: '2015' }], currentMedicines: ['Example inhaler, when needed'], notes: '' }, note: '`version` is the one you have seen, `0` for the first. Send the complete summary; it is saved as a new version.' });
await call('GET /patients/{id}/medical', { url: '/patients/$PATIENT/medical', as: D, note: 'Only for the care team. In an emergency others add `?reason=Unconscious%20in%20casualty`; the reason is recorded.' });
await call('POST /patients/{id}/status', { url: '/patients/$PATIENT/status', as: A, body: { status: 'ACTIVE', reason: 'Checked at the front desk' } }); await call('GET /patients/{id}/access-log', { url: '/patients/$PATIENT/access-log?limit=20', as: A });

await call('POST /my/patients/claim', { as: P, body: { uhid: '$UHID', dateOfBirth: '1988-04-12', relation: 'Self' }, note: 'UHID, date of birth and the mobile number of this login must all match. After five wrong tries the answer is `403`.' });
await call('POST /my/patients', { as: P, body: { name: 'Anu Bose', gender: 'FEMALE', dateOfBirth: '2018-06-01', relation: 'Daughter', consent: true } }); await call('GET /my/patients', { as: P });

await call('GET /settings', { as: A }); await call('PUT /settings', { as: A, body: { name: 'Sanjeevani Demo Hospital', uhidPrefix: 'SDH', consentNoticeVersion: '1', address: 'Demo address, Bengaluru 560001', phone: '+91 80 0000 0000', emergencyPhone: '+91 80 0000 0001' } });
await call('GET /departments/all', { as: A }); await call('POST /departments', { as: A, body: { code: 'NEUR', name: 'Neurology', kind: 'CLINICAL', floor: 'Second floor' }, save: { NEW_DEPARTMENT: 'id' } }); await call('PATCH /departments/{id}', { url: '/departments/$NEW_DEPARTMENT', as: A, body: { extension: '204', active: true }, note: '`active: false` closes a department. It is not deleted.' });
await call('GET /departments/{id}', { url: '/departments/$NEW_DEPARTMENT', as: A }); await call('POST /departments/{id}/staff', { url: '/departments/$NEW_DEPARTMENT/staff', as: A, body: { userId: '$DOCTOR_ID' } }); await call('DELETE /departments/{id}/staff/{userId}', { url: '/departments/$NEW_DEPARTMENT/staff/$DOCTOR_ID', as: A });
await call('POST /wards', { as: A, body: { code: 'W9', name: 'Day care ward', kind: 'DAY_CARE', dailyRatePaise: 150000, floor: 'Ground floor' }, save: { WARD: 'id' } }); await call('POST /wards/{id}/beds', { url: '/wards/$WARD/beds', as: A, body: { from: 901, count: 3 }, save: { BED: '0.id', BED_2: '1.id' } }); await call('PATCH /beds/{id}', { url: '/beds/$BED', as: A, body: { status: 'CLEANING' } }); await call('DELETE /beds/{id}', { url: '/beds/$BED_2', as: A }); await call('PATCH /wards/{id}', { url: '/wards/$WARD', as: A, body: { dailyRatePaise: 160000 }, note: 'Send only what changes. An empty text for `departmentId` takes the department away.' }); await call('GET /wards', { as: A });
await call('POST /services', { as: A, body: { code: 'ECG-1', name: 'ECG', kind: 'PROCEDURE', pricePaise: 30000 }, save: { SERVICE: 'id' } }); await call('PATCH /services/{id}', { url: '/services/$SERVICE', as: A, body: { pricePaise: 35000 } }); await call('GET /services', { url: '/services?q=ecg', as: A });
await call('POST /holidays', { as: A, body: { day: '2027-08-15', name: 'Independence Day' }, save: { HOLIDAY: 'id' } }); await call('GET /holidays'); await call('DELETE /holidays/{id}', { url: '/holidays/$HOLIDAY', as: A });
await call('GET /messages/templates', { as: A, note: '`possible` are the channels that this message can use, `channels` those that are on. `vars` are the placeholders for the text.' }); await call('PUT /messages/templates/{code}', { url: '/messages/templates/PATIENT_REGISTERED', as: A, body: { channels: ['SMS', 'EMAIL'], title: 'Your patient number', text: 'Dear {{name}}, you are registered at {{hospital}}. Your patient number (UHID) is {{uhid}}.', smsTemplateId: '', whatsappTemplate: '' }, note: 'For SMS and WhatsApp the text must be the one that was approved; enter the approved template beside it.' });
await call('GET /messages/setup', { as: A }); await call('POST /messages/test', { as: A, body: { channel: 'EMAIL', to: 'you@example.com' }, note: '`502` with the answer of the provider if it was refused.' }); await call('GET /messages', { url: '/messages?channel=SMS&limit=20', as: A, note: '`SENT` means that the provider has accepted it. WhatsApp also reports `DELIVERED` and `READ`.' });
V.FAILED = '000000000000000000000000'; await call('POST /messages/{id}/retry', { url: '/messages/$FAILED/retry', as: A, expect: 404, note: 'Answers `204`; here there is no failed message with this id. After a failure the server tries again by itself after 1, 5, 30 and 120 minutes.' });
await call('POST /announcements/preview', { as: A, body: { audience: 'STAFF', roles: ['DOCTOR', 'NURSE'], channels: ['IN_APP', 'EMAIL'] } }); await call('POST /announcements', { as: A, body: { audience: 'STAFF', roles: ['DOCTOR', 'NURSE'], channels: ['IN_APP'], title: 'Fire drill', message: 'Fire drill today at 4 pm.', key: 'fire-drill-2026-12', checked: true }, note: 'Patients are reached only if they agreed to health messages, and not during the quiet hours. The same `key` never sends twice.' });
await call('GET /notifications', { as: D }); await call('POST /notifications/read', { as: D, body: {}, note: 'Send `ids` to mark only some.' });
await call('GET /dashboard', { as: A, url: '/dashboard?from=2026-12-01T00:00:00%2B05:30', note: 'Days are counted in Indian time.' }); await call('GET /server-logs', { url: '/server-logs?level=info&limit=20', as: A, note: 'Shows the files of the server that answers. Search for the number from `X-Request-Id` to follow one request. With `LOG_DIR` empty, `on` is `false`.' });
await call('POST /staff', { as: A, body: { name: 'Ritu Das', email: 'ritu@example.com', role: 'NURSE', password: 'a first long password', departmentId: '$DEPARTMENT', mobile: '+919812345670' }, save: { STAFF: 'id' }, note: 'Nobody can give a role with more rights than their own.' });
await call('GET /staff', { url: '/staff?role=NURSE&status=ACTIVE&limit=20', as: A }); await call('PATCH /staff/{id}', { url: '/staff/$STAFF', as: A, body: { status: 'ACTIVE', name: 'Ritu Das' }, note: '`status: "SUSPENDED"` ends all logins of this person at once.' });
await call('POST /staff/{id}/password', { url: '/staff/$STAFF/password', as: A, body: { password: 'another long password' } }); await call('POST /staff/{id}/mfa-reset', { url: '/staff/$STAFF/mfa-reset', as: A });
await call('GET /roles', { as: A }); await call('PUT /roles/{code}', { url: '/roles/LAB_TECHNICIAN', as: A, body: { permissions: DEFAULT_ROLES.LAB_TECHNICIAN.permissions }, note: 'Send the complete list. The super admin role cannot be changed.' }); await call('GET /audit-logs', { url: '/audit-logs?action=patient.&limit=20', as: A });
await call('GET /me/sessions', { as: R }); const other = await call('POST /auth/staff/login', { body: { email: 'reception@test.local', password: 'test-staff-password' }, hidden: true }); V.SESSION = other.refreshToken.split('.')[0]; await call('DELETE /me/sessions/{id}', { url: '/me/sessions/$SESSION', as: R });
await call('POST /me/password', { as: R, body: { current: 'test-staff-password', next: 'my new long password' } }); await call('POST /auth/logout', { as: R });

/** Long lists are cut to their first entry, tokens shortened. */
const short = (v: any): any => Array.isArray(v) ? v.slice(0, typeof v[0] === 'object' ? 1 : 4).map(short) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, short(x)])) : typeof v === 'string' && v.length > 60 && !v.includes(' ') ? `${v.slice(0, 24)}...` : v;
writeFileSync('src/common/examples.ts', `/** Written by \`npm run document-api\`: real answers of a test server. */\nexport const EXAMPLES: Record<string, unknown> = ${JSON.stringify(Object.fromEntries([...calls.values()].filter((c) => c.answer !== null && c.status < 300).map((c) => [c.name, short(c.answer)])), null, 1)};
/** Bodies that work, for "Try it out". */
export const BODIES: Record<string, unknown> = ${JSON.stringify(Object.fromEntries([...calls.values()].filter((c) => c.body !== undefined).map((c) => [c.name, c.body])), null, 1)};\n`);
const spec: any = await (await fetch(`http://localhost:${PORT}/docs/openapi.json`)).json(); await stop();
for (const [path, ms] of Object.entries<any>(spec.paths)) for (const [m, op] of Object.entries<any>(ms)) { const c = calls.get(`${m.toUpperCase()} ${path.slice(7)}`)!; if (c?.body !== undefined) op.requestBody.content['application/json'].example = c.body; if (!c) throw new Error(`No example for ${m} ${path}. Add a call in tools/document-api.ts`); if (c.answer !== null && c.status < 300) op.responses[c.status] = { description: 'Done', content: { 'application/json': { example: short(c.answer) } } }; }
writeFileSync('../docs/openapi.json', JSON.stringify(spec, null, 1));

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9 -]/g, '').replaceAll(' ', '-'); const schema = (r: any) => spec.components.schemas[r.$ref.split('/').at(-1)];
const kind = (s: any): [string, string] => { s = s.allOf?.[0] ?? s; if (s.$ref) return ['object', Object.keys(schema(s).properties).map((k) => `\`${k}\``).join(', ')]; const item = s.items?.$ref ? schema(s.items) : null; const type = s.type === 'array' ? (item ? 'list of objects' : 'list of texts') : s.format === 'date-time' ? 'time' : ({ string: 'text', number: 'number', integer: 'number', boolean: 'true or false', object: 'object' } as any)[s.type] ?? s.type; return [type, [item && `each with ${Object.keys(item.properties).map((k) => `\`${k}\``).join(', ')}`, s.enum && `one of ${s.enum.map((e: string) => `\`${e}\``).join(', ')}`, s.maximum < 1_000_000 && `${s.minimum} to ${s.maximum}`, s.minLength > 1 && `at least ${s.minLength} characters`, s.default !== undefined && `default \`${s.default}\``].filter(Boolean).join('; ')]; };
const table = (rows: [string, any, boolean, string?][]) => ['| Name | Type | Needed | Notes |', '|---|---|---|---|', ...rows.map(([n, s, needed, d]) => { const [t, x] = kind(s); return `| \`${n}\` | ${t} | ${needed ? 'yes' : 'no'} | ${[d, x].filter(Boolean).join('. ')} |`; })].join('\n');
const groups: Record<string, [string, any, any][]> = {}; for (const [path, ms] of Object.entries<any>(spec.paths)) for (const [m, op] of Object.entries<any>(ms)) (groups[op.tags[0]] ??= []).push([`${m.toUpperCase()} ${path.slice(7)}`, op, ms]);
const order = spec.tags.map((t: any) => t.name as string); const o: string[] = [readFileSync('tools/api-intro.md', 'utf8').trim(), ''];
o[0] = o[0].replace('<!-- contents -->', [...['Start here', 'Rules for all requests', 'Errors'], ...order].map((t) => `- [${t}](#${slug(t)})`).join('\n'));
for (const tag of order) {
  o.push(`## ${tag}\n`, `${spec.tags.find((t: any) => t.name === tag).description}\n`);
  for (const [name, op] of groups[tag]) {
    const c = calls.get(name)!; const right = op['x-permission']; o.push(`### ${name}\n`, `${op.summary.replace(/\.$/, '')}. ${!op.security ? 'No login needed.' : !right ? 'For every login.' : right === 'PATIENT' ? 'Only for patients.' : `Right: \`${right}\` (${PERMISSIONS[right][1].toLowerCase()}).`} ${c.note}`.trim() + '\n');
    const q = (op.parameters ?? []).filter((x: any) => x.in === 'query'); if (q.length) o.push('Query:\n', `${table(q.map((x: any) => [x.name, x.schema, x.required, x.description]))}\n`);
    const b = op.requestBody?.content['application/json'].schema; if (b) { const s = schema(b); o.push('Body:\n', `${table(Object.entries<any>(s.properties).map(([k, x]) => [k, x, (s.required ?? []).includes(k), x.description]))}\n`); }
    const cut = JSON.stringify(short(c.answer)) !== JSON.stringify(c.answer); o.push(`\`\`\`bash\n${c.cmd}\n\`\`\`\n`, c.answer === null ? `Answer: \`${c.status}\`, no content.\n` : `Answer: \`${c.status}\`${cut ? ', shortened' : ''}\n\n\`\`\`json\n${JSON.stringify(short(c.answer), null, 2)}\n\`\`\`\n`);
  }
}
writeFileSync('../docs/API.md', o.join('\n')); console.log(`${calls.size} requests run and documented`); process.exit(0);
