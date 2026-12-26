import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { boot, everyOrder } from './setup.js';
let t: Awaited<ReturnType<typeof boot>>; let boss: any; const get = async (p: string) => t.call('GET', p, undefined, boss.token);
before(async () => {
  t = await boot(); boss = await t.staff('SUPER_ADMIN'); const M = t.models; const id = () => String(M.Patients.base ? new (M.Patients.base as any).Types.ObjectId() : '');
  for (const [name, city, born] of [['Zoya Khan', 'Pune', '1990-01-01'], ['asha Rao', undefined, '1960-01-01'], ['Meena Iyer', 'Agra', '2020-01-01']] as const) await t.call('POST', '/patients', { ...t.person({ confirmNew: true }), name, dateOfBirth: born, address: city ? { city } : undefined }, boss.token);
  const p: any[] = await M.Patients.find().sort({ name: 1 }).lean(); const dept: any = await M.Departments.create({ code: 'MED', name: 'Medicine', kind: 'CLINICAL' }); const docs: any[] = []; for (const role of ['DOCTOR', 'DOCTOR']) { const u = await t.staff(role); await M.Users.updateOne({ _id: u.id }, { name: docs.length ? 'Dr Anil' : 'Dr Zubin' }); docs.push(await M.Doctors.create({ userId: u.id, departmentId: dept._id, registrationNumber: `R${docs.length}`, consultationFeePaise: 100, slotMinutes: 10, schedule: [], slug: `dr-${docs.length}` })); }
  for (const [i, x] of p.entries()) { await M.Admissions.create({ number: `A${i}`, patientId: x._id, doctorId: docs[i % 2]._id, departmentId: dept._id, admittedAt: new Date(2026, 0, i + 1), reason: 'Test', payer: 'SELF', open: true, encounterId: id() }); await M.InsuranceClaims.create({ number: `C${i}`, patientId: x._id, insurer: 'Star', policyNumber: '1', kind: 'CASHLESS', status: 'DRAFT', claimedPaise: i === 1 ? undefined : 100 - i, history: [] }); }
}); after(() => t.close());

const names = (r: any) => { assert.equal(r.status, 200, JSON.stringify(r.body)); return r.body.items.map((x: any) => x.name ?? x.patient?.name); };
test('patients by name, age and city; big and small letters alike, empty ones last, over all pages', async () => {
  assert.deepEqual(names(await get('/patients?sort=name')), ['asha Rao', 'Meena Iyer', 'Zoya Khan']); assert.deepEqual(names(await get('/patients?sort=-name')), ['Zoya Khan', 'Meena Iyer', 'asha Rao']);
  assert.deepEqual(names(await get('/patients?sort=age')), ['Meena Iyer', 'Zoya Khan', 'asha Rao']); assert.deepEqual(names(await get('/patients?sort=city')), ['Meena Iyer', 'Zoya Khan', 'asha Rao']); assert.deepEqual(names(await get('/patients?sort=-city')), ['Zoya Khan', 'Meena Iyer', 'asha Rao']);
  assert.deepEqual([...names(await get('/patients?sort=city&limit=1')), ...names(await get('/patients?sort=city&limit=1&offset=1')), ...names(await get('/patients?sort=city&limit=1&offset=2'))], ['Meena Iyer', 'Zoya Khan', 'asha Rao']); const one = await get('/patients?sort=name&q=meena'); assert.deepEqual([names(one), one.body.total], [['Meena Iyer'], 1]);
});
test('names that stand in another collection: patient, doctor', async () => {
  assert.deepEqual(names(await get('/admissions?open=true&sort=patient')), ['asha Rao', 'Meena Iyer', 'Zoya Khan']); const l = (await get('/admissions?sort=doctor')).body.items.map((a: any) => a.doctor); assert.deepEqual(l, ['Dr Anil', 'Dr Zubin', 'Dr Zubin']); assert.equal((await get('/claims?sort=claimed')).body.items.at(-1).claimedPaise ?? null, null); const p = (await get('/patients?sort=name')).body.items[0].id; assert.equal((await get(`/admissions?patientId=${p}&sort=patient`)).body.total, 1); assert.equal((await get(`/admissions?patientId=${p}&sort=patient`)).body.items.length, 1);
});
test('every list: a wrong column is answered with the possible ones, and each of them works both ways with the same rows', async () => {
  const p = (await get('/patients')).body.items[0].id;
  await everyOrder(get, p);
  for (const bad of ['$where', 'name.first', '', '--name', 'constructor']) assert.equal((await get(`/patients?sort=${encodeURIComponent(bad)}`)).status, 400, bad);
});
