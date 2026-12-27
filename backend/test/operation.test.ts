/** Server log and API documentation. */
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { boot } from './setup.js';

const dir = mkdtempSync(join(tmpdir(), 'hms-log-')); writeFileSync(join(dir, 'server-2020-01-01.log'), 'old'); writeFileSync(join(dir, 'other-2020-01-01.log'), 'not ours');
let t: Awaited<ReturnType<typeof boot>>; let root: any; let log: typeof import('../src/common/log.js');
before(async () => { t = await boot({ LOG_LEVEL: 'debug', LOG_FORMAT: 'json', LOG_DIR: dir, LOG_SLOW_MS: '100000', LOG_BODIES: 'safe', LOG_KEEP_DAYS: '3', LOG_QUERIES: 'all', LOG_QUERY_MS: '100000', LOG_HIDE: 'city', SWAGGER_USER: 'dev', SWAGGER_PASSWORD: 'let-me-read-this', SWAGGER_PATH: 'help/api', SWAGGER_TITLE: 'City API', SWAGGER_TRY_IT_OUT: 'false', TEST_LOGIN_CODE: '' }); log = await import('../src/common/log.js'); root = await t.staff('SUPER_ADMIN'); });
after(() => t.close());
const file = () => join(dir, readdirSync(dir).filter((f) => f.startsWith('server-')).sort().at(-1)!);
const lines = async () => { await new Promise((d) => setTimeout(d, 60)); return readFileSync(file(), 'utf8').trim().split('\n').map((l) => JSON.parse(l)); };

describe('server log', () => {
  test('one line per request, with number, status, time and who; a given number is kept', async () => {
    const id = 'my-request-0001'; const r = await fetch(`${t.base}/api/v1/me?secret=yes`, { headers: { authorization: `Bearer ${root.token}`, 'x-request-id': id } }); assert.equal(r.headers.get('x-request-id'), id);
    const mine = (await lines()).filter((l) => l.requestId === id && l.area === 'Request'); assert.equal(mine.length, 1); const [l] = mine;
    assert.deepEqual([l.level, l.area, l.method, l.path, l.status, l.userId, l.role], ['info', 'Request', 'GET', '/api/v1/me', 200, root.id, 'SUPER_ADMIN']); assert.ok(Number.isInteger(l.ms) && Date.parse(l.time));
    const bad = await fetch(`${t.base}/api/v1/me`, { headers: { 'x-request-id': 'a\tb {"level"}' } }); assert.match(bad.headers.get('x-request-id')!, /^[0-9a-f-]{36}$/); assert.equal((await lines()).at(-1).level, 'warn', 'refused requests are warnings');
  });
  test('nothing about patients, passwords, codes or tokens gets into the file', async () => {
    const desk = await t.staff('RECEPTIONIST'); const doctor = await t.staff('DOCTOR'); const person = t.person({ name: 'Zenobia Secretname', email: 'zenobia@secret.example', abhaNumber: '91234567890123' });
    const p = (await t.call('POST', '/patients', person, desk.token)).body; await t.call('POST', '/patients', person, desk.token); await t.call('POST', '/patients', { ...person, confirmNew: true }, desk.token);
    await t.call('GET', '/patients?q=Zenobia', undefined, desk.token); await t.call('GET', `/patients?q=${encodeURIComponent(person.mobile)}`, undefined, desk.token); await t.call('GET', `/patients/${p.id}/medical?reason=Overdose%20suspected`, undefined, doctor.token); await t.call('GET', '/patients/Zenobia%20Secretname', undefined, desk.token);
    const app = await t.patientLogin('+919811122233'); await t.call('POST', '/auth/refresh', { refreshToken: desk.refreshToken }); await t.call('POST', '/auth/staff/login', { email: desk.email, password: 'wrong-password-typed' });
    await lines(); const text = readFileSync(file(), 'utf8');
    for (const x of ['ecretname', 'secret.example', person.mobile, person.mobile.slice(3), '9811122233', '91234567890123', 'Overdose', 'wrong-password-typed', t.PASSWORD, desk.token, desk.refreshToken, app.token, p.uhid, `"${t.code('+919811122233')}"`]) assert.ok(!text.includes(x), `${x} is in the log`);
    assert.ok(text.includes(p.id), 'the id is, so that a problem can be followed');
  });
  test('unexpected errors: the caller gets a number, the log the cause, masked', async () => {
    const real = t.models.Departments.find; (t.models.Departments as any).find = () => { throw new Error('dup key: { mobile: "+919812345678" } for asha@example.com at mongodb+srv://hms:pa55@db.example.net/x'); };
    const r = await t.call('GET', '/departments'); (t.models.Departments as any).find = real;
    assert.equal(r.status, 500); assert.equal(r.body.message, 'Something went wrong on our side'); assert.ok(!JSON.stringify(r.body).includes('dup'));
    const [error, request] = (await lines()).filter((l) => l.requestId === r.body.requestId); assert.equal(error.level, 'error'); assert.match(error.stack, /at /); assert.equal(request.status, 500);
    for (const x of ['9812345678', 'asha@', 'pa55']) assert.ok(!JSON.stringify(error).includes(x), x); assert.ok(error.message.includes('mongodb+srv://[hidden] db.example.net'));
  });
  test('masking leaves ids, dates and amounts alone', () => {
    for (const x of ['6b2e38a29e5ed53cab804244', '2026-12-25T10:48:00.000Z', 'SDH26-000001', '/api/v1/patients/6b2e38a29e5ed53cab804244/medical', '110000 paise', '3f2504e0-4f89-11d3-9a0c-0305e82c3301', 'http://localhost:4000/docs', '127.0.0.1']) assert.equal(log.mask(x), x);
    assert.equal(log.mask('call 98123 45678 or +91 98123-45678, card 4111 1111 1111 1111, Bearer abc.def, asha.rao@example.co.in'), 'call [mobile] or [mobile], card [number], Bearer [token] [email]');
  });
  test('a locked login and a copied refresh token are warnings', async () => {
    const u = await t.staff('NURSE'); for (let i = 0; i < 5; i++) await t.call('POST', '/auth/staff/login', { email: u.email, password: 'wrong' }); const v = await t.staff('NURSE'); const next = (await t.call('POST', '/auth/refresh', { refreshToken: v.refreshToken })).body; await t.call('POST', '/auth/refresh', { refreshToken: next.refreshToken }); await t.call('POST', '/auth/refresh', { refreshToken: v.refreshToken });
    const w = (await lines()).filter((l) => l.area === 'Login').map((l) => l.message); assert.ok(w.some((m) => m.includes(`Login ${u.id} locked`))); assert.ok(w.some((m) => m.includes('may have been copied')));
  });
  test('request and response: safe keeps structure and ids, full the values, off nothing; secrets never', async () => {
    const { config } = await import('../src/config.js'); const desk = await t.staff('RECEPTIONIST'); const person = { ...t.person({ name: 'Zubeda Fullname' }), address: { city: 'Hiddenpur' } }; const last = async (path: string) => (await lines()).filter((l) => l.path === path).at(-1); const set = (x: string) => { (config.log as any).bodies = x; };
    const id = (await t.call('POST', '/patients', person, desk.token)).body.id; let l = await last('/api/v1/patients'); assert.match(l.request.name, /^\[text, 15\]$/); assert.equal(l.response.id, id); assert.equal(l.response.status, 'ACTIVE'); assert.ok(!JSON.stringify(l).includes('Zubeda'));
    try {
      set('full'); await t.call('GET', '/patients?q=Zubeda&limit=1', undefined, desk.token); l = await last('/api/v1/patients'); assert.equal(l.query.q, 'Zubeda'); assert.equal(l.response.items[0].name, 'Zubeda Fullname'); assert.ok(!JSON.stringify(l).includes('Hiddenpur'), 'LOG_HIDE');
      const inside = (await t.call('POST', '/auth/staff/login', { email: desk.email, password: t.PASSWORD })).body; l = await last('/api/v1/auth/staff/login'); assert.equal(l.request.email, desk.email); assert.deepEqual([l.request.password, l.response.accessToken, l.response.refreshToken], ['[hidden]', '[hidden]', '[hidden]']);
      const app = await t.patientLogin('+919811144455'); await t.call('POST', '/auth/refresh', { refreshToken: inside.refreshToken }); const admin = await t.staff('HOSPITAL_ADMIN'); const text = readFileSync(file(), 'utf8'); for (const x of [t.PASSWORD, inside.accessToken, inside.refreshToken, app.token, admin.token, 'otpauth:', `"${t.code('+919811144455')}"`]) assert.ok(!text.includes(x), `${x.slice(0, 12)} is in the log`);
      await t.call('GET', '/server-logs?limit=5', undefined, root.token); assert.equal((await last('/api/v1/server-logs')).response, undefined, 'the log does not hold itself');
      (config.log as any).bodyMax = 200; await t.call('GET', '/departments', undefined, desk.token); await t.call('GET', '/me', undefined, desk.token); l = await last('/api/v1/me'); assert.match(l.response, /\.\.\. \[\d+ characters\]$/); assert.ok(l.response.length < 240); (config.log as any).bodyMax = 4000;
      set('off'); await t.call('GET', '/me', undefined, desk.token); l = await last('/api/v1/me'); assert.equal(l.response, undefined);
    } finally { set('safe'); }
  });
  test('queries to MongoDB: with the request, values as LOG_BODIES says, never a secret; slow ones are warnings', async () => {
    const { config } = await import('../src/config.js'); const c = config.log as any; const desk = await t.staff('RECEPTIONIST'); const id = 'query-test-0001'; const ask = async (rid: string, path: string) => { await fetch(`${t.base}/api/v1${path}`, { headers: { authorization: `Bearer ${desk.token}`, 'x-request-id': rid } }); return (await lines()).filter((l) => l.requestId === rid && l.area === 'Database'); };
    let q = await ask(id, '/patients?q=Zubeda&limit=1'); const find = q.find((l) => l.message.startsWith('patients.find ')); assert.ok(find, 'patients.find is there'); assert.match(find.message, /^patients\.find \d+ ms, \d+ records?$/); assert.equal(find.level, 'info'); assert.ok(!JSON.stringify(q).toLowerCase().includes('zubeda')); assert.equal(find.mongo.lsid, undefined);
    try {
      c.bodies = 'full'; q = await ask('query-test-0002', '/patients?q=Zubeda&limit=1'); assert.ok(JSON.stringify(q).toLowerCase().includes('zubeda')); assert.ok(q.find((l) => l.message.startsWith('patients.find '))!.mongo.filter);
      const before = (await lines()).length; const nurse = await t.staff('NURSE'); const inside = (await t.call('POST', '/auth/staff/login', { email: nurse.email, password: t.PASSWORD })).body; await t.call('POST', '/auth/refresh', { refreshToken: inside.refreshToken }); await t.patientLogin('+919811166677'); const text = JSON.stringify((await lines()).slice(before).filter((l) => l.area === 'Database')); assert.ok(text.includes('users.find'));
      const user: any = await t.models.Users.findOne({ email: nurse.email }).lean(); for (const x of [t.PASSWORD, user.passwordHash, inside.refreshToken, inside.refreshToken.split('.')[1], `"${t.code('+919811166677')}"`]) assert.ok(!text.includes(x), `${String(x).slice(0, 12)} is in the log`); for (const [, k] of text.matchAll(/"([^"]*(?:[Hh]ash|[Tt]oken|[Ss]ecret)[^"]*)":"(?!\[hidden\])/g)) assert.fail(`${k} is shown`);
      c.queries = 'slow'; assert.equal((await ask('query-test-0003', '/patients')).length, 0); c.queryMs = 0; q = await ask('query-test-0004', '/patients'); assert.ok(q.length && q.every((l) => l.level === 'warn' && l.message.endsWith(' slow')));
      c.queries = 'all'; c.queryMs = 100_000; const n = (await lines()).filter((l) => l.area === 'Database').length; const seen = (await t.call('GET', '/server-logs?area=Database&limit=5', undefined, root.token)).body; assert.ok(seen.items.length && seen.items.every((l: any) => l.area === 'Database')); const other = (await t.call('GET', '/server-logs?area=-Database&limit=50', undefined, root.token)).body; assert.ok(other.items.length && other.items.every((l: any) => l.area !== 'Database')); assert.equal((await lines()).filter((l) => l.area === 'Database').length, n, 'reading the log adds nothing');
    } finally { c.bodies = 'safe'; c.queries = 'all'; c.queryMs = 100_000; }
  });
  test('only the last days are kept', () => {
    const d = (n: number) => new Date(Date.now() + 5.5 * 3_600_000 - n * 86_400_000).toISOString().slice(0, 10); for (const n of [1, 2, 3, 4]) writeFileSync(join(dir, `server-${d(n)}.log`), ''); log.cleanLogs(); assert.deepEqual([1, 2, 3, 4].map((n) => existsSync(join(dir, `server-${d(n)}.log`))), [true, true, false, false]); for (const n of [1, 2]) unlinkSync(join(dir, `server-${d(n)}.log`));
  });
  test('old days are deleted, other files are not; only this user can read the file', () => { assert.ok(!existsSync(join(dir, 'server-2020-01-01.log'))); assert.ok(existsSync(join(dir, 'other-2020-01-01.log'))); if (process.platform !== 'win32') assert.equal(statSync(file()).mode & 0o777, 0o600); });
  test('the panel reads it: newest first, by level and text; no other file can be asked for', async () => {
    await t.call('GET', '/nothing-here'); const get = (q: string) => t.call('GET', `/server-logs?${q}`, undefined, root.token); const all = (await get('level=debug&limit=5')).body;
    assert.equal(all.on, true); assert.equal(all.days.length, 1); assert.equal(all.items.length, 5); assert.ok(all.items[0].time >= all.items[4].time); assert.ok(all.total > 20);
    const warn = (await get('level=warn&limit=100')).body.items; assert.ok(warn.length && warn.every((l: any) => ['warn', 'error'].includes(l.level))); assert.equal((await get('q=NOTHING-here')).body.items[0].status, 404);
    assert.deepEqual([(await get('day=../../etc/passwd')).status, (await get('day=2020-01-01')).body.total, (await t.call('GET', '/server-logs', undefined, (await t.staff('HOSPITAL_ADMIN')).token)).status], [400, 0, 403]);
  });
});
describe('API documentation', () => {
  const page = (path: string, login = 'dev:let-me-read-this') => fetch(`${t.base}/${path}`, login ? { headers: { authorization: `Basic ${Buffer.from(login).toString('base64')}` } } : {});
  test('address, title and login come from the settings', async () => {
    for (const p of ['help/api', 'help/api/openapi.json', 'help/api/openapi.yaml', 'help/api/swagger-ui-init.js']) assert.deepEqual([(await page(p, '')).status, (await page(p, 'dev:wrong')).status, (await page(p)).status], [401, 401, 200], p);
    assert.equal((await page('docs')).status, 404); assert.match(await (await page('help/api')).text(), /<title>City API/); assert.match(await (await page('help/api/swagger-ui-init.js')).text(), /"supportedSubmitMethods": \[\]/);
  });
  test('every request has a summary, a group, its right, its errors and a real answer', async () => {
    const doc = await (await page('help/api/openapi.json')).json() as any; const tags = doc.tags.map((x: any) => x.name); const ids = new Set(); let n = 0;
    for (const [path, methods] of Object.entries<any>(doc.paths)) for (const [m, op] of Object.entries<any>(methods)) {
      const name = `${m} ${path}`; n++; assert.ok(op.summary && op.description && tags.includes(op.tags[0]), name); assert.ok(op.responses[429] && (!op.security || op.responses[401]), name); ids.add(op.operationId);
      assert.ok((op.parameters ?? []).every((x: any) => ['path', 'query'].includes(x.in)), `${name} asks for a header, which blocks Execute`); if (op.requestBody) assert.ok(op.requestBody.content['application/json']?.example ?? (op.requestBody.content['application/pdf'] ?? op.requestBody.content['application/octet-stream'])?.schema.format === 'binary', `${name} has no example body`);
      const ok = Object.keys(op.responses).find((c) => c.startsWith('2'))!; if (ok !== '204') { const [type, x] = Object.entries<any>(op.responses[ok].content ?? {})[0] ?? []; assert.ok(type === 'application/json' ? x.example !== undefined : x?.schema.format === 'binary', `${name} has no example: run npm run document-api`); }
    }
    assert.equal(ids.size, n);
  });
});
