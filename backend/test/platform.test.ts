import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { after, before, describe, test } from 'node:test';
import { boot } from './setup.js';

let t: Awaited<ReturnType<typeof boot>>; let root: any; let desk: any; let crypto: typeof import('../src/common/crypto.js');
before(async () => { t = await boot(); crypto = await import('../src/common/crypto.js'); root = await t.staff('SUPER_ADMIN'); desk = await t.staff('RECEPTIONIST'); });
after(() => t.close());
const register = async (x: object = {}, who = desk) => (await t.call('POST', '/patients', t.person(x), who.token)).body;

describe('login', () => {
  test('authenticator codes match the published test values', () => {
    const secret = 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ'; // RFC 6238, SHA-1
    assert.deepEqual([59, 1111111109, 1234567890, 2000000000].map((s) => crypto.totp(secret, Math.floor(s / 30))), ['287082', '081804', '005924', '279037']);
    assert.equal(crypto.decrypt(crypto.encrypt('Ünïcode 🩺')), 'Ünïcode 🩺'); assert.notEqual(crypto.encrypt('a'), crypto.encrypt('a'));
    const sealed = Buffer.from(crypto.encrypt('secret'), 'base64'); sealed[sealed.length - 1] ^= 1; assert.throws(() => crypto.decrypt(sealed.toString('base64')), 'altered data is refused');
  });
  test('five wrong passwords lock the login, also for the right one; unknown logins get the same answer', async () => {
    const u = await t.staff('NURSE'); const log = (password: string, email = u.email) => t.call('POST', '/auth/staff/login', { email, password });
    for (let i = 0; i < 5; i++) assert.equal((await log('wrong')).status, 401);
    assert.equal((await log(t.PASSWORD)).status, 423);
    assert.deepEqual((await log('wrong', 'nobody@example.com')).body, { statusCode: 401, message: 'Wrong email or password' });
    await t.models.Users.updateOne({ _id: u.id }, { lockedUntil: new Date(Date.now() - 1) }); assert.equal((await log(t.PASSWORD)).status, 200);
  });
  test('two-step login: forced setup, each code once, recovery codes once, the first token opens nothing', async () => {
    const u: any = await t.models.Users.create({ email: 'mfa@example.com', name: 'M', role: 'HOSPITAL_ADMIN', passwordHash: await crypto.hashPassword(t.PASSWORD) });
    const first = (await t.call('POST', '/auth/staff/login', { email: u.email, password: t.PASSWORD })).body;
    assert.equal(first.mfa, 'SETUP'); assert.equal(first.accessToken, undefined);
    assert.equal((await t.call('GET', '/me', undefined, first.mfaToken)).status, 401, 'the step token is not a login');
    assert.equal((await t.call('POST', '/auth/staff/mfa', { mfaToken: first.mfaToken, code: '000000' })).status, 401);
    const code = crypto.totp(first.secret, crypto.currentStep()); const done = (await t.call('POST', '/auth/staff/mfa', { mfaToken: first.mfaToken, code })).body;
    assert.equal(done.recoveryCodes.length, 8); assert.equal((await t.call('GET', '/me', undefined, done.accessToken)).body.mfa, true);
    const again = (await t.call('POST', '/auth/staff/login', { email: u.email, password: t.PASSWORD })).body; assert.equal(again.mfa, 'CODE'); assert.equal(again.secret, undefined);
    const step = (c: string) => t.call('POST', '/auth/staff/mfa', { mfaToken: again.mfaToken, code: c });
    assert.equal((await step(code)).status, 401, 'the code from the setup was used');
    const both = await Promise.all([step(done.recoveryCodes[0]), step(done.recoveryCodes[0])]); assert.deepEqual(both.map((r) => r.status).sort(), [200, 401], 'one recovery code, two uses');
    const raw = JSON.stringify(await t.models.Users.findById(u._id).lean()); assert.ok(!raw.includes(first.secret) && !raw.includes(done.recoveryCodes[1]), 'secrets are not stored readable');
    assert.equal((await t.call('POST', `/staff/${u._id}/mfa-reset`, {}, root.token)).status, 204); assert.equal((await t.call('GET', '/me', undefined, done.accessToken)).status, 401);
  });
  test('refresh: a lost answer can be repeated, a copied token ends the login', async () => {
    const u = await t.staff('NURSE'); const go = (refreshToken: string) => t.call('POST', '/auth/refresh', { refreshToken });
    await go(u.refreshToken); const second = (await go(u.refreshToken)).body; assert.ok(second.accessToken);
    const third = (await go(second.refreshToken)).body; assert.equal((await go(u.refreshToken)).status, 401); assert.equal((await t.call('GET', '/me', undefined, third.accessToken)).status, 401);
  });
  test('patient code: once, five tries, three per ten minutes', async () => {
    const mobile = '+919900099999'; const ask = () => t.call('POST', '/auth/patient/code', { mobile }); const use = (code: string) => t.call('POST', '/auth/patient/login', { mobile, code });
    await ask(); const good = t.code(mobile); const bad = good === '111111' ? '222222' : '111111';
    for (let i = 0; i < 5; i++) assert.equal((await use(bad)).status, 401); assert.equal((await use(good)).status, 401, 'after five wrong tries');
    await ask(); const twice = await Promise.all([use(t.code(mobile)), use(t.code(mobile))]); assert.deepEqual(twice.map((r) => r.status).sort(), [200, 401]);
    await ask(); assert.equal((await ask()).status, 429);
    assert.equal((await t.call('POST', '/auth/staff/login', { email: mobile, password: 'x' })).status, 401);
  });
  test('password change ends other logins; suspending ends all at once', async () => {
    const u = await t.staff('NURSE'); const other = (await t.call('POST', '/auth/staff/login', { email: u.email, password: t.PASSWORD })).body.accessToken;
    assert.equal((await t.call('POST', '/me/password', { current: 'wrong', next: 'another long password' }, u.token)).status, 400);
    assert.equal((await t.call('POST', '/me/password', { current: t.PASSWORD, next: 'another long password' }, u.token)).status, 204);
    assert.deepEqual([(await t.call('GET', '/me', undefined, u.token)).status, (await t.call('GET', '/me', undefined, other)).status], [200, 401]);
    await t.call('PATCH', `/staff/${u.id}`, { status: 'SUSPENDED' }, root.token); assert.equal((await t.call('GET', '/me', undefined, u.token)).status, 401);
    assert.equal((await t.call('POST', '/auth/staff/login', { email: u.email, password: 'another long password' })).status, 401);
  });
  test('too many calls from one address are refused', async () => {
    const r = await Promise.all(Array.from({ length: 25 }, () => t.call('POST', '/auth/staff/login', { email: 'x@example.com', password: 'x' }, undefined, { 'x-forwarded-for': '203.0.113.5' }))); assert.ok(r.some((x) => x.status === 429));
  });
});

describe('roles and permissions', () => {
  test('every role on every request: allowed exactly where the role has the permission', async () => {
    const doc = await (await fetch(`${t.base}/docs/openapi.json`)).json() as any; const { DEFAULT_ROLES } = await import('../src/common/permissions.js');
    const people: Record<string, string> = {}; for (const role of Object.keys(DEFAULT_ROLES).filter((r) => r !== 'PATIENT')) people[role] = (await t.staff(role)).token; people.PATIENT = (await t.patientLogin()).token;
    const isPublic = new Set(['GET /health', 'GET /hospital', 'GET /departments', 'GET /holidays', 'GET /doctors', 'GET /queue/display', 'GET /website', 'GET /places/states']); let checked = 0; const open: string[] = [];
    for (const [path, methods] of Object.entries<any>(doc.paths)) for (const [m, op] of Object.entries<any>(methods)) {
      const name = `${m.toUpperCase()} ${path.slice(7)}`; const url = path.slice(7).replace(/\{\w+\}/g, 'ffffffffffffffffffffffff'); const permission = op['x-permission'];
      if (['GET /doctors/{id}/slots', 'GET /places/cities', 'GET /places/pincodes'].includes(name)) continue; // public, but there is no doctor with this id
      if (name.includes(' /auth/') && !name.endsWith('logout')) continue;
      const anonymous = (await t.call(m.toUpperCase(), url, m === 'get' ? undefined : {})).status;
      if (isPublic.has(name)) { assert.equal(anonymous, 200, name); continue; }
      assert.equal(anonymous, 401, `${name} without login`);
      if (!permission) { open.push(name); continue; }
      for (const [role, token] of Object.entries(people)) {
        const { status } = await t.call(m.toUpperCase(), url, m === 'get' ? undefined : {}, token); const may = permission === 'PATIENT' ? role === 'PATIENT' : DEFAULT_ROLES[role].permissions.includes(permission);
        assert.equal(status !== 403, may, `${name} as ${role}: ${status}`); assert.ok(status < 500, `${name} as ${role}: ${status}`); checked++;
      }
    }
    assert.ok(checked > 300, `${checked} checks`); assert.ok(open.every((n) => / \/(me|notifications)/.test(n) || n.endsWith('/auth/logout')), `routes for any login: ${open}`);
  });
  test('changing a role works at once; nobody can climb', async () => {
    const lab = await t.staff('LAB_TECHNICIAN'); const set = (permissions: string[], who = root, role = 'LAB_TECHNICIAN') => t.call('PUT', `/roles/${role}`, { permissions }, who.token); const { DEFAULT_ROLES } = await import('../src/common/permissions.js');
    await set(['lab.read']); assert.equal((await t.call('GET', '/patients', undefined, lab.token)).status, 403);
    await set(DEFAULT_ROLES.LAB_TECHNICIAN.permissions); assert.equal((await t.call('GET', '/patients', undefined, lab.token)).status, 200);
    assert.deepEqual([(await set(['roles.manage'])).status, (await set(['x.y'])).status, (await set([], root, 'SUPER_ADMIN')).status], [400, 400, 400]);
    const [hr, boss] = [await t.staff('HR_MANAGER'), await t.staff('HOSPITAL_ADMIN')]; const make = (role: string, who: any, email: string) => t.call('POST', '/staff', { name: 'New Person', email, role, password: 'first long password' }, who.token);
    assert.deepEqual([(await make('SUPER_ADMIN', boss, 'a1@example.com')).status, (await make('HOSPITAL_ADMIN', hr, 'a2@example.com')).status, (await make('NURSE', hr, 'a3@example.com')).status, (await make('NURSE', hr, 'A3@example.com')).status], [400, 400, 201, 409]);
    assert.equal((await t.call('POST', `/staff/${root.id}/password`, { password: 'taken over password' }, boss.token)).status, 400);
    assert.equal((await t.call('PATCH', `/staff/${boss.id}`, { role: 'SUPER_ADMIN' }, boss.token)).status, 400);
  });
});

describe('patients', () => {
  test('UHIDs are unique and without gaps, also when many register at the same moment and some fail', async () => {
    const start = (await register()).uhid; const n0 = Number(start.slice(-6));
    const many = await Promise.all(Array.from({ length: 25 }, (_, i) => t.call('POST', '/patients', t.person({ name: `Person Number${i}`, ...(i % 5 === 4 ? { abhaNumber: '12345678901234' } : {}) }), desk.token)));
    const good = many.filter((r) => r.status === 201); assert.equal(many.filter((r) => r.status === 409).length, 4, 'one ABHA number, one patient');
    assert.deepEqual(good.map((r) => Number(r.body.uhid.slice(-6))).sort((a, b) => a - b), Array.from({ length: good.length }, (_, i) => n0 + 1 + i)); assert.match(start, /^HMS\d\d-\d{6}$/);
    const raw = JSON.stringify(await t.models.Patients.find({ 'abha.last4': '1234' }).lean()); assert.ok(!raw.includes('12345678901234'));
  });
  test('similar patients are shown first; families may share a number', async () => {
    const p = t.person({ name: 'Ravi Kumar' }); await t.call('POST', '/patients', p, desk.token);
    const again = await t.call('POST', '/patients', { ...p, name: 'Ravi K', dateOfBirth: '1990-01-01' }, desk.token); assert.equal(again.status, 409); assert.equal(again.body.similar[0].name, 'Ravi Kumar');
    assert.equal((await t.call('POST', '/patients', { ...p, confirmNew: true }, desk.token)).status, 201); assert.equal((await t.call('POST', '/patients', { ...p, name: 'Sunita Kumar', dateOfBirth: '2016-02-29' }, desk.token)).status, 201);
  });
  test('registration refuses what cannot be right', async () => {
    const send = async (x: object) => (await t.call('POST', '/patients', t.person(x), desk.token)).status;
    assert.deepEqual([await send({ dateOfBirth: '2023-02-30' }), await send({ dateOfBirth: '2999-01-01' }), await send({ mobile: '12345' }), await send({ consent: false }), await send({ role: 'x' }), await send({ name: { $gt: '' } }), await send({ dateOfBirth: undefined })], [400, 400, 400, 400, 400, 400, 400]);
    assert.equal(await send({ consent: false, source: 'EMERGENCY', dateOfBirth: undefined, ageYears: 60 }), 201);
  });
  test('search by part of name, UHID, number and mobile; patterns are plain text', async () => {
    const p = await register({ name: 'Zubin Mehta-Desai' }); const find = async (q: string) => (await t.call('GET', `/patients?q=${encodeURIComponent(q)}`, undefined, desk.token)).body.items.map((x: any) => x.id);
    for (const q of ['zub', 'desai zubin', p.uhid, p.uhid.toLowerCase().slice(0, 9), p.mobile, p.mobile.slice(3, 11)]) assert.ok((await find(q)).includes(p.id), q);
    assert.equal((await find('.*')).length > 0 && (await find('zu.in')).length, 0); assert.equal((await t.call('GET', '/patients?q[$ne]=x', undefined, desk.token)).status, 400);
    const page = (await t.call('GET', '/patients?limit=2&offset=1', undefined, desk.token)).body; assert.equal(page.items.length, 2); assert.ok(page.total > 20); assert.ok(!JSON.stringify(page).includes('"search"'));
  });
  test('two people changing the same record: the second is asked to reload; the audit log keeps both values', async () => {
    const p = await register({ name: 'Old Name' }); const change = (name: string) => t.call('PATCH', `/patients/${p.id}`, { version: p.version, name }, desk.token);
    const r = await Promise.all([change('First Name'), change('Second Name')]); assert.deepEqual(r.map((x) => x.status).sort(), [200, 409]); const won = r.find((x) => x.status === 200)!.body.name;
    const log = (await t.call('GET', `/patients/${p.id}/access-log`, undefined, root.token)).body.items.find((x: any) => x.action === 'patient.change'); assert.deepEqual(log.data, { before: { name: 'Old Name' }, after: { name: won } }); assert.equal(log.actor, 'RECEPTIONIST 2');
    assert.equal((await t.call('GET', `/patients?q=${won.split(' ')[0]}`, undefined, desk.token)).body.items[0].id, p.id, 'found under the new name');
  });
  test('medical part: care team only, an emergency needs a reason and is recorded, versions stay', async () => {
    const [doctor, stranger, nurse] = [await t.staff('DOCTOR'), await t.staff('DOCTOR'), await t.staff('NURSE')]; const p = await register(); const url = `/patients/${p.id}/medical`;
    assert.equal((await t.call('GET', url, undefined, doctor.token)).status, 403);
    assert.equal((await t.call('PUT', `/patients/${p.id}/care-team`, { userIds: [desk.id] }, desk.token)).status, 400, 'a receptionist is not care team'); await t.call('PUT', `/patients/${p.id}/care-team`, { userIds: [doctor.id, nurse.id] }, desk.token);
    const save = (version: number, who = doctor, x: object = {}) => t.call('PUT', url, { version, bloodGroup: 'O+', allergies: [{ substance: 'Penicillin', severity: 'SEVERE' }], ...x }, who.token);
    assert.deepEqual([(await save(0)).status, (await save(0)).status, (await save(1, stranger)).status, (await save(1, nurse)).status, (await save(1, desk)).status], [200, 409, 403, 403, 403]);
    assert.equal((await save(1, doctor, { allergies: [{ substance: 'x', severity: 'HUGE' }] })).status, 400); await save(1, doctor, { bloodGroup: 'A-' });
    const seen = (await t.call('GET', url, undefined, nurse.token)).body; assert.deepEqual([seen.current.bloodGroup, seen.earlier[0].bloodGroup, seen.current.version], ['A-', 'O+', 2]);
    assert.equal((await t.call('GET', url, undefined, stranger.token)).status, 403); assert.equal((await t.call('GET', `${url}?reason=Unconscious%20in%20casualty`, undefined, stranger.token)).status, 200);
    const log = (await t.call('GET', `/patients/${p.id}/access-log`, undefined, root.token)).body.items; assert.deepEqual(log[0].data, { reason: 'Unconscious in casualty' }); assert.equal(log[0].action, 'medical.emergency_access');
    await assert.rejects(t.models.MedicalSummaries.updateOne({ patientId: p.id }, { bloodGroup: 'B+' }), /only be added/); await assert.rejects(t.models.AuditLogs.deleteMany({}), /only be added/);
  });
  test('patient app: only own profiles; a front-desk record is connected only if all three match', async () => {
    const me = await t.patientLogin(); const other = await t.patientLogin(); const mine = await register({ mobile: me.mobile, name: 'Meera Pillai' });
    assert.deepEqual((await t.call('GET', '/my/patients', undefined, me.token)).body, [], 'the same number alone is not enough');
    const claim = (x: object, who = me) => t.call('POST', '/my/patients/claim', { uhid: mine.uhid, dateOfBirth: '1988-04-12', relation: 'Self', ...x }, who.token);
    assert.deepEqual([(await claim({ dateOfBirth: '1988-04-13' })).status, (await claim({}, other)).status, (await claim({ uhid: mine.uhid.toLowerCase() })).status, (await claim({})).status], [404, 404, 200, 404]);
    const own = (await t.call('GET', '/my/patients', undefined, me.token)).body; assert.equal(own[0].uhid, mine.uhid); assert.ok(!('careTeam' in own[0]));
    const child = { name: 'Anu Pillai', gender: 'FEMALE', dateOfBirth: '2018-06-01', relation: 'Daughter', consent: true };
    assert.deepEqual([(await t.call('POST', '/my/patients', child, me.token)).status, (await t.call('POST', '/my/patients', child, me.token)).status, (await t.call('POST', '/my/patients', { ...child, consent: false }, other.token)).status], [201, 409, 400]);
    for (let i = 0; i < 5; i++) await claim({}, other); assert.equal((await claim({}, other)).status, 403, 'guessing is stopped');
    assert.equal((await t.call('GET', `/patients/${mine.id}`, undefined, me.token)).status, 403);
  });
});

describe('database and settings', () => {
  test('a transaction that fails leaves nothing behind', async () => {
    const { tx, nextNumber, Departments } = t.models; await assert.rejects(tx(async (s) => { await nextNumber('roll-back', s); await Departments.create([{ code: 'GONE', name: 'Gone', kind: 'SUPPORT' }], { session: s }); throw new Error('stop'); }), /stop/);
    assert.equal(await Departments.countDocuments({ code: 'GONE' }), 0); assert.equal(await tx((s) => nextNumber('roll-back', s)), 1);
  });
  test('the database itself refuses two patients in one bed, two bookings of one slot and a charge sent twice', async () => {
    const m = t.models; const id = () => new (m.Patients.base.Types.ObjectId)(); const [bed, ward, doctor, source] = [id(), id(), id(), id()];
    const stay = (open = true) => m.BedStays.create({ admissionId: id(), bedId: bed, wardId: ward, from: new Date(), open, dailyRatePaise: 100, movedBy: id() }); const slot = (open = true) => m.Appointments.create({ patientId: id(), doctorId: doctor, departmentId: ward, startsAt: new Date('2027-01-01T05:00:00Z'), endsAt: new Date('2027-01-01T05:15:00Z'), source: 'APP', bookedBy: id(), open });
    const charge = () => m.InvoiceItems.create({ description: 'Test', kind: 'LAB', quantity: 1, unitPaise: 100, discountPaise: 0, taxablePaise: 100, taxPaise: 0, totalPaise: 100, referenceId: source, patientId: id(), addedBy: id() });
    for (const f of [stay, slot]) { await f(); await assert.rejects(f(), { code: 11000 }); await f(false); } await charge(); await assert.rejects(charge(), { code: 11000 });
    await assert.rejects(m.StockBatches.create({ medicineId: id(), batch: 'B', expiresOn: new Date(), quantity: -1, costPaise: 1, mrpPaise: 1 }), /less than/); await assert.rejects(m.Expenses.create({ category: 'a', description: 'b', amountPaise: 10.5, paidOn: new Date(), method: 'CASH', enteredBy: id() }), /whole paise/);
  });
  test('all collections of the design exist with their indexes', async () => {
    const mongo = t.models.Patients.db; const names = (await mongo.db!.listCollections().toArray()).map((c) => c.name);
    for (const c of ['users', 'roles', 'permissions', 'patients', 'doctors', 'departments', 'appointments', 'encounters', 'clinical_records', 'prescriptions', 'admissions', 'wards', 'beds', 'bed_stays', 'lab_tests', 'lab_orders', 'lab_results', 'medicines', 'stock_batches', 'stock_movements', 'invoices', 'invoice_items', 'payments', 'refunds', 'insurance_claims', 'employees', 'vendors', 'purchase_orders', 'expenses', 'notifications', 'documents', 'audit_logs', 'hospital_settings']) assert.ok(names.includes(c), c);
    const plan: any = await t.models.Patients.find({ search: /^zub/ }).explain('executionStats'); assert.ok(JSON.stringify(plan.queryPlanner.winningPlan).includes('search_1'), 'patient search uses its index');
  });
  test('dashboard counts the days in Indian time; settings apply to the next UHID', async () => {
    const before = (await t.call('GET', '/dashboard', undefined, root.token)).body; await register({ name: 'Counted Person' }); const now = (await t.call('GET', '/dashboard', undefined, root.token)).body;
    assert.deepEqual([now.patients.total - before.patients.total, now.patients.newToday - before.patients.newToday], [1, 1]); assert.equal(now.days.reduce((a: number, d: any) => a + d.patients, 0), now.patients.inPeriod);
    assert.equal((await t.call('PUT', '/settings', { name: 'City Hospital', uhidPrefix: 'CH', consentNoticeVersion: '2' }, root.token)).status, 200); assert.match((await register({ name: 'After Change' })).uhid, /^CH\d\d-/); assert.equal((await t.call('GET', '/hospital')).body.name, 'City Hospital');
  });
  test('the settings file is complete; production refuses every test value', () => {
    const listed = new Set([...readFileSync('../.env.example', 'utf8').matchAll(/^([A-Z][A-Z0-9_]*)=/gm)].map((m) => m[1])); const used = [...readFileSync('src/config.ts', 'utf8').matchAll(/(?:need|num|list|one)\('([A-Z0-9_]+)'|env\.([A-Z0-9_]+)/g)].map((m) => m[1] ?? m[2]);
    assert.deepEqual(used.filter((n) => !listed.has(n)), []);
    const run = (env: object) => spawnSync(process.execPath, ['-e', `import('./dist/src/config.js')`], { env: { PATH: process.env.PATH, ...env } as any }).stderr.toString();
    const file = Object.fromEntries([...readFileSync('../.env.example', 'utf8').matchAll(/^([A-Z][A-Z0-9_]*)=(.*)$/gm)].map((m) => [m[1], m[2]])); const err = run({ ...file, NODE_ENV: 'production' });
    for (const x of ['Swagger', 'MONGODB_URL=local', 'REDIS_URL', 'TEST_LOGIN_CODE', 'JWT_SECRET', 'DATA_KEY', 'SMS_PROVIDER', 'MFA_ROLES', 'LOG_BODIES=full']) assert.ok(err.includes(x), x);
    assert.equal(run({ ...file, NODE_ENV: 'production', LOG_BODIES: 'safe', MONGODB_URL: 'mongodb+srv://a:b@c.example.net/hms', REDIS_URL: 'redis://r', TEST_LOGIN_CODE: '', TEST_PAYMENTS: '', JWT_SECRET: 'x'.repeat(40), DATA_KEY: 'ab'.repeat(32), SMS_PROVIDER: 'msg91', MSG91_AUTH_KEY: 'k', EMAIL_PROVIDER: 'off', WHATSAPP_PROVIDER: 'off', PUSH_PROVIDER: 'off', PANEL_URL: 'https://panel.example', SWAGGER_USER: 'dev', SWAGGER_PASSWORD: 'let-me-read-this', MFA_ROLES: 'SUPER_ADMIN,HOSPITAL_ADMIN' }), '');
  });
});
