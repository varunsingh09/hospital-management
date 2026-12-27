/** A real MongoDB replica set for every run, real HTTP. Set TEST_MONGODB_URL to use your own; its database is dropped. */
import assert from 'node:assert/strict';
import { MongoMemoryReplSet } from 'mongodb-memory-server-core';
import mongoose from 'mongoose';
import { AddressInfo } from 'node:net';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

process.env.RATE_PER_LOGIN = '2000'; /* the sorting tests ask for every column of every list */ process.env.MONGOMS_DOWNLOAD_DIR ??= resolve('../.data/mongodb-program'); // the program that setup has downloaded
export async function boot(extra: Record<string, string> = {}) {
  const own = process.env.TEST_MONGODB_URL ? null : await MongoMemoryReplSet.create({ replSet: { count: 1, storageEngine: 'wiredTiger' } });
  Object.assign(process.env, { MONGODB_URL: own ? own.getUri('hms_test') : process.env.TEST_MONGODB_URL, REDIS_URL: '', LOG_LEVEL: 'off', LOG_DIR: '', BACKUP_DIR: mkdtempSync(join(tmpdir(), 'hms-backup-')), BACKUP_COPY_DIR: '', TRUST_PROXY_HOPS: '1', TEST_LOGIN_CODE: '', MFA_ROLES: 'HOSPITAL_ADMIN', LOCK_MINUTES: '15', ...extra });
  const { createApp } = await import('../src/app.js'); const models = await import('../src/models/index.js'); const { hashPassword } = await import('../src/common/crypto.js'); const { SmsSender } = await import('../src/modules/auth.js');
  const app = await createApp(); await app.listen(0);
  const base = `http://localhost:${(app.getHttpServer().address() as AddressInfo).port}`;
  let ip = 0;
  async function call(method: string, path: string, body?: unknown, token?: string, headers: Record<string, string> = {}) {
    const res = await fetch(`${base}/api/v1${path}`, { method, body: body === undefined ? undefined : JSON.stringify(body), headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.1.${(++ip >> 8) & 255}.${ip & 255}`, ...(token ? { authorization: `Bearer ${token}` } : {}), ...headers } });
    const text = await res.text(); return { status: res.status, body: text ? JSON.parse(text) : null } as { status: number; body: any };
  }
  const PASSWORD = 'a long test password'; const hash = await hashPassword(PASSWORD);
  let n = 0;
  async function staff(role: string) {
    const email = `u${++n}@example.com`; const u: any = await models.Users.create({ email, name: `${role} ${n}`, role, passwordHash: hash });
    let r = (await call('POST', '/auth/staff/login', { email, password: PASSWORD })).body;
    if (r.mfa === 'SETUP') { const { totp, currentStep } = await import('../src/common/crypto.js'); r = (await call('POST', '/auth/staff/mfa', { mfaToken: r.mfaToken, code: totp(r.secret, currentStep()) })).body; }
    return { id: String(u._id), email, token: r.accessToken as string, refreshToken: r.refreshToken as string };
  }
  const code = (mobile: string) => app.get(SmsSender).sent.get(mobile)!;
  async function patientLogin(mobile = `+9199000${String(10_000 + ++n)}`) { await call('POST', '/auth/patient/code', { mobile }); const r = await call('POST', '/auth/patient/login', { mobile, code: code(mobile) }); return { mobile, token: r.body.accessToken as string, id: r.body.user.id as string }; }
  const person = (x: object = {}) => ({ name: 'Asha Rao', gender: 'FEMALE', dateOfBirth: '1988-04-12', mobile: `+9198000${String(10_000 + ++n)}`, consent: true, ...x });
  return { app, base, call, staff, code, patientLogin, person, models, PASSWORD, close: async () => { if (!own) await mongoose.connection.dropDatabase(); await app.close(); await own?.stop(); } };
}
/** Sorts every list by each of its columns, both ways: the rows stay the same ones. */
export async function everyOrder(get: (path: string) => Promise<{ status: number; body: any }>, p: string) {
  for (const path of ['/patients', `/patients/${p}/access-log`, '/staff', '/audit-logs', '/server-logs', '/ambulance-trips', '/invoices', '/refunds', '/claims', '/leaves', '/incidents', '/equipment', '/equipment-jobs', '/store-items', '/store-requests', '/waste/bags', '/waste/collections', '/privacy-requests', '/data-breaches', '/expenses', '/feedback', '/services', '/appointments', '/admissions', '/lab/orders', '/medicines', '/purchase-orders', '/pharmacy/queue', '/notifications', '/messages']) {
    const wrong = await get(`${path}?sort=password`); if (wrong.status === 404) assert.fail(path); assert.equal(wrong.status, 400, path); const columns = wrong.body.message.split(': ')[1].split(', ');
    const all = (await get(`${path}?limit=100`)).body.items.map((x: any) => x.id).sort();
    for (const c of columns) for (const s of [c, `-${c}`]) { const r = await get(`${path}?limit=100&sort=${s}`); assert.equal(r.status, 200, `${path} ${s} ${JSON.stringify(r.body)}`); if (!path.includes('log')) assert.deepEqual(r.body.items.map((x: any) => x.id).sort(), all, `${path} ${s}`); }
  }
}
