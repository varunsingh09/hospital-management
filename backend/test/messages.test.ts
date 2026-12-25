/** Email over a real SMTP connection; SMS and WhatsApp against a stand-in for the providers' servers. */
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { AddressInfo } from 'node:net';
import { after, before, beforeEach, describe, test } from 'node:test';
import { SMTPServer } from 'smtp-server';
import { boot } from './setup.js';

let t: Awaited<ReturnType<typeof boot>>; let root: any; let desk: any; let box: any; let N: any; let msg: typeof import('../src/modules/notifications.js');
const mails: string[] = []; let mailWorks = true; const smtp = new SMTPServer({ authOptional: true, disabledCommands: ['STARTTLS'], onAuth: (a, _s, cb) => (a.username === 'user' && a.password === 'pass' ? cb(null, { user: 'user' }) : cb(new Error('no'))), onData: (s, _x, cb) => { let d = ''; s.on('data', (c) => { d += c; }); s.on('end', () => { if (!mailWorks) return cb(Object.assign(new Error('Try later'), { responseCode: 451 })); mails.push(d); cb(null); }); } });
const calls: { url: string; headers: any; body: any }[] = []; let answer: (url: string) => [number, unknown] = () => [200, {}]; const realFetch = globalThis.fetch;
const PHONE = '+919811100001', PHONE2 = '+919811100002';
before(async () => {
  await new Promise<void>((d) => smtp.listen(0, '127.0.0.1', d));
  globalThis.fetch = (async (url: any, o: any) => { const u = String(url); if (!/msg91|graph\.facebook|twilio/.test(u)) return realFetch(url, o); calls.push({ url: u, headers: o.headers, body: JSON.parse(o.body) }); const [status, body] = answer(u); return new Response(JSON.stringify(body), { status }); }) as any;
  t = await boot({ EMAIL_PROVIDER: 'smtp', SMTP_HOST: '127.0.0.1', SMTP_PORT: String((smtp.server.address() as AddressInfo).port), SMTP_USER: 'user', SMTP_PASSWORD: 'pass', EMAIL_FROM: 'City Hospital <no-reply@city.example>', SMS_PROVIDER: 'msg91', MSG91_AUTH_KEY: 'key91', WHATSAPP_PROVIDER: 'meta', WHATSAPP_PHONE_NUMBER_ID: '555', WHATSAPP_ACCESS_TOKEN: 'wa-token', WHATSAPP_APP_SECRET: 'app-secret', WHATSAPP_VERIFY_TOKEN: 'verify-me', MESSAGES_ONLY_TO: `${PHONE},${PHONE2},asha@example.com,Boss@Example.com` });
  msg = await import('../src/modules/notifications.js'); box = new msg.Outbox(); N = t.models.Notifications; root = await t.staff('SUPER_ADMIN'); desk = await t.staff('RECEPTIONIST');
});
after(async () => { globalThis.fetch = realFetch; await box.stop(); await t.close(); smtp.close(); });
beforeEach(async () => { calls.length = 0; mails.length = 0; mailWorks = true; answer = (u) => [200, u.includes('msg91') ? { type: 'success', message: 'req-1' } : { messages: [{ id: `wamid.${calls.length}` }] }]; await N.deleteMany({}); });
const set = async (code: string, x: object) => { const list = (await t.call('GET', '/messages/templates', undefined, root.token)).body; const { channels, title, text } = list.find((m: any) => m.id === code); const r = await t.call('PUT', `/messages/templates/${code}`, { channels, title, text, ...x }, root.token); return r.status; };
const register = async (x: object = {}) => (await t.call('POST', '/patients', t.person({ mobile: PHONE, email: 'asha@example.com', confirmNew: true, ...x }), desk.token)).body;
const all = () => N.find().sort({ channel: 1 }).lean();

describe('messages', () => {
  test('a registration goes out by email, SMS and WhatsApp in the form each provider wants', async () => {
    assert.equal(await set('PATIENT_REGISTERED', { channels: ['EMAIL', 'SMS', 'WHATSAPP'], smsTemplateId: 'dlt-1', whatsappTemplate: 'patient_registered', whatsappLanguage: 'en' }), 204);
    const p = await register({ name: 'Asha <b>Rao' }); assert.deepEqual((await all()).map((n: any) => n.status), ['QUEUED', 'QUEUED', 'QUEUED'], 'stored first'); await box.run();
    assert.deepEqual((await all()).map((n: any) => [n.channel, n.status]), [['EMAIL', 'SENT'], ['SMS', 'SENT'], ['WHATSAPP', 'SENT']]);
    const sms = calls.find((c) => c.url.includes('msg91'))!; assert.equal(sms.url, 'https://control.msg91.com/api/v5/flow'); assert.equal(sms.headers.authkey, 'key91'); assert.deepEqual(sms.body, { template_id: 'dlt-1', short_url: '0', recipients: [{ mobiles: '919811100001', name: 'Asha <b>Rao', hospital: 'Hospital', uhid: p.uhid }] });
    const wa = calls.find((c) => c.url.includes('facebook'))!; assert.equal(wa.url, 'https://graph.facebook.com/v27.0/555/messages'); assert.equal(wa.headers.authorization, 'Bearer wa-token'); assert.deepEqual(wa.body.template, { name: 'patient_registered', language: { code: 'en' }, components: [{ type: 'body', parameters: ['Asha <b>Rao', 'Hospital', p.uhid].map((text) => ({ type: 'text', text })) }] }); assert.equal(wa.body.to, '919811100001');
    assert.equal(mails.length, 1); const m = mails[0].replace(/=\r\n/g, ''); assert.ok(m.includes('Subject: Your patient number') && m.includes('no-reply@city.example') && m.includes(p.uhid)); assert.ok(!m.includes('<b>Rao</') && m.includes('Asha &#60;b&#62;Rao'), 'names cannot bring HTML along'); await box.run(); assert.equal(mails.length, 1, 'sent once');
  });
  test('no consent, no message; a refused registration leaves none', async () => {
    await register({ consent: false, source: 'EMERGENCY' }); await t.call('POST', '/patients', t.person({ mobile: PHONE, abhaNumber: '11112222333344', confirmNew: true, email: 'asha@example.com' }), desk.token); const before = await N.countDocuments(); assert.ok(before > 0);
    assert.equal((await t.call('POST', '/patients', t.person({ mobile: PHONE, abhaNumber: '11112222333344', confirmNew: true }), desk.token)).status, 409); assert.equal(await N.countDocuments(), before);
  });
  test('a test system reaches only the people on its list', async () => { await register({ mobile: '+919822200000', email: 'someone@real.example' }); await box.run(); assert.deepEqual((await all()).map((n: any) => n.status), ['SKIPPED', 'SKIPPED', 'SKIPPED']); assert.equal(calls.length + mails.length, 0); });
  test('a busy provider is tried again later, a refused number is not', async () => {
    await set('PATIENT_REGISTERED', { channels: ['EMAIL', 'WHATSAPP'], whatsappTemplate: 'patient_registered' }); mailWorks = false; answer = () => [400, { error: { code: 131026, message: 'Message undeliverable to +919811100001' } }]; await register(); await box.run();
    let [mail, wa] = await all(); assert.deepEqual([mail.status, mail.attempts, wa.status], ['QUEUED', 1, 'FAILED']); assert.ok(mail.sendAfter > new Date(Date.now() + 50_000)); assert.ok(wa.error.includes('131026') && !wa.error.includes('9811100001'), 'the number is masked');
    mailWorks = true; await N.updateOne({ _id: mail._id }, { sendAfter: new Date() }); await box.run(); [mail] = await all(); assert.equal(mail.status, 'SENT'); assert.equal(mail.error, undefined);
    answer = () => [200, { messages: [{ id: 'wamid.X' }] }]; assert.equal((await t.call('POST', `/messages/${wa._id}/retry`, {}, root.token)).status, 204); await box.run(); assert.equal((await all())[1].status, 'SENT');
    answer = () => [500, {}]; await register(); for (let i = 0; i < 6; i++) { await N.updateMany({ status: 'QUEUED' }, { sendAfter: new Date() }); await box.run(); } const last = await N.findOne({ status: 'FAILED' }).lean() as any; assert.equal(last.attempts, 5, 'gives up after five');
  });
  test('without an approved template nothing is sent, and the reason is shown', async () => { await set('PATIENT_REGISTERED', { channels: ['WHATSAPP'], whatsappTemplate: '' }); await register(); await box.run(); assert.equal(calls.length, 0); assert.match((await all())[0].error, /No approved WhatsApp template/); });
  test('several senders at the same time send each message once', async () => { await set('PATIENT_REGISTERED', { channels: ['EMAIL'] }); for (let i = 0; i < 12; i++) await register({ name: `Person ${i}` }); await Promise.all([box.run(), new msg.Outbox().run(), new msg.Outbox().run()]); assert.equal(mails.length, 12); });
  test('login codes: sent at once, never stored; a failure is told', async () => {
    await set('LOGIN_CODE', { smsTemplateId: 'otp-1' }); assert.equal((await t.call('POST', '/auth/patient/code', { mobile: PHONE2 })).status, 200); const code = t.code(PHONE2); assert.equal(calls[0].body.recipients[0].code, code); assert.ok(!JSON.stringify(await all()).includes(code));
    answer = () => [500, {}]; assert.equal((await t.call('POST', '/auth/patient/code', { mobile: PHONE2 })).status, 503);
  });
  test('staff: bell and email for security, care team and emergency access; nobody sees those of others', async () => {
    const doctor = await t.staff('DOCTOR'); const p = await register({ name: 'Private Person' }); await N.deleteMany({}); await t.call('PUT', `/patients/${p.id}/care-team`, { userIds: [doctor.id] }, desk.token); await t.call('PUT', `/patients/${p.id}/care-team`, { userIds: [doctor.id] }, desk.token);
    const mine = async (u: any) => (await t.call('GET', '/notifications', undefined, u.token)).body; let d = await mine(doctor); assert.equal(d.unread, 1, 'told once'); assert.ok(d.items[0].body.includes(p.uhid) && !JSON.stringify(d).includes('Private Person')); assert.equal(d.items[0].link, `/patients/${p.id}`);
    const other = await t.staff('DOCTOR'); await t.call('GET', `/patients/${p.id}/medical?reason=Overdose%20suspected`, undefined, other.token); const r = await mine(root); assert.ok(r.items[0].title.includes('Emergency access') && !JSON.stringify(await all()).includes('Overdose'));
    await t.call('POST', '/notifications/read', { ids: [r.items[0].id] }, doctor.token); assert.equal((await mine(root)).unread, r.unread, 'only my own can be marked'); await t.call('POST', '/notifications/read', {}, doctor.token); d = await mine(doctor); assert.deepEqual([d.unread, d.items[0].read], [0, true]); assert.equal((await t.call('GET', '/notifications?unread=true', undefined, doctor.token)).body.total, 0);
  });
  test('a changed mobile number is told to the old one', async () => { await set('PATIENT_CONTACT_CHANGED', { channels: ['SMS'], smsTemplateId: 'chg' }); const p = await register(); await N.deleteMany({}); await t.call('PATCH', `/patients/${p.id}`, { version: 0, mobile: PHONE2 }, desk.token); const n = await all(); assert.deepEqual(n.map((x: any) => x.to), [PHONE]); });
  test('announcements: only with consent, once for each address and key, not at night', async () => {
    await t.models.Patients.updateMany({}, { status: 'INACTIVE' }); const yes = await register({ name: 'Yes One' }); const child = await register({ name: 'Yes Child' }); const no = await register({ name: 'Changed Mind', mobile: PHONE2 }); await register({ name: 'Never Asked', mobile: PHONE2 }); await N.deleteMany({});
    const say = (id: string, given: boolean) => t.call('POST', `/patients/${id}/consents`, { purpose: 'HEALTH_MESSAGES', given, method: 'SIGNED_FORM', givenBy: 'X' }, desk.token); for (const x of [yes, child, no]) await say(x.id, true); await say(no.id, false);
    const b = { audience: 'PATIENTS', channels: ['WHATSAPP', 'EMAIL'], title: 'Free eye check', message: 'On Sunday from 9 am.', key: 'announce-0001', checked: true }; const { title, message, key, checked, ...who } = b;
    const see = (await t.call('POST', '/announcements/preview', who, root.token)).body; assert.deepEqual([see.people, see.channels], [2, [{ channel: 'WHATSAPP', messages: 1 }, { channel: 'EMAIL', messages: 1 }]]); assert.equal(await N.countDocuments(), 0);
    assert.equal((await t.call('POST', '/announcements', { ...b, checked: false }, root.token)).status, 400); const r = await t.call('POST', '/announcements', b, root.token); assert.deepEqual([r.status, r.body.messages], [202, 2]); assert.equal((await t.call('POST', '/announcements', b, root.token)).body.messages, 0, 'the same key'); assert.equal(await N.countDocuments(), 2);
    assert.equal((await t.call('POST', '/announcements', b, desk.token)).status, 403);
    const at = (s: string) => msg.afterQuiet(new Date(`2026-12-25T${s}:00+05:30`))?.toISOString(); assert.deepEqual([at('12:00'), at('22:30'), at('03:00'), at('09:00'), at('20:59')], [undefined, '2026-12-26T03:30:00.000Z', '2026-12-25T03:30:00.000Z', undefined, undefined]);
    const s = (await t.call('POST', '/announcements', { audience: 'STAFF', roles: ['RECEPTIONIST'], channels: ['IN_APP'], title: 'Meeting', message: 'Today at 4 pm', key: 'announce-0002', checked: true }, root.token)).body; assert.equal(s.messages, 1); assert.equal((await t.call('POST', '/announcements', { audience: 'STAFF', channels: ['SMS'], title: 'abc', message: 'abc', key: 'announce-0003', checked: true }, root.token)).status, 400);
  });
  test('WhatsApp reports: signed only, in any order; STOP withdraws the consent', async () => {
    const send = (body: object, secret = 'app-secret') => { const text = JSON.stringify(body); return realFetch(`${t.base}/api/v1/webhooks/whatsapp`, { method: 'POST', body: text, headers: { 'content-type': 'application/json', 'x-hub-signature-256': `sha256=${createHmac('sha256', secret).update(text).digest('hex')}` } }); };
    await set('PATIENT_REGISTERED', { channels: ['WHATSAPP'], whatsappTemplate: 'patient_registered' }); const p = await register(); await box.run(); const id = (await all())[0].providerId; const report = (status: string) => ({ entry: [{ changes: [{ value: { statuses: [{ id, status }] } }] }] });
    assert.equal((await send(report('read'), 'wrong')).status, 404); await send(report('read')); await send(report('delivered')); assert.equal((await all())[0].status, 'READ', 'a late report does not go back');
    await t.call('POST', `/patients/${p.id}/consents`, { purpose: 'HEALTH_MESSAGES', given: true, method: 'SIGNED_FORM', givenBy: 'X' }, desk.token); await send({ entry: [{ changes: [{ value: { messages: [{ from: '919811100001', text: { body: ' Stop ' } }] } }] }] }); const c: any = await t.models.Consents.findOne({ patientId: p.id, purpose: 'HEALTH_MESSAGES' }).sort({ createdAt: -1, _id: -1 }).lean(); assert.deepEqual([c.given, c.method], [false, 'WHATSAPP']);
    const verify = (q: string) => realFetch(`${t.base}/api/v1/webhooks/whatsapp?hub.mode=subscribe&hub.challenge=4711&hub.verify_token=${q}`); assert.equal(await (await verify('verify-me')).text(), '4711'); assert.equal((await verify('nope')).status, 404);
  });
  test('texts: only known placeholders and possible channels; the code cannot be lost', async () => { assert.deepEqual([await set('PATIENT_REGISTERED', { text: 'Your illness: {{diagnosis}}' }), await set('STAFF_CREATED', { channels: ['SMS'] }), await set('LOGIN_CODE', { text: 'Hello' }), await set('LOGIN_CODE', { channels: [] }), (await t.call('PUT', '/messages/templates/constructor', { channels: [], title: 'a', text: 'b' }, root.token)).status, await set('PATIENT_REGISTERED', { channels: [] })], [400, 400, 400, 400, 404, 204]); await register(); assert.equal(await N.countDocuments(), 0, 'switched off'); });
  test('test message and overview; keys are never shown, addresses are shortened', async () => {
    const go = (x: object) => t.call('POST', '/messages/test', x, root.token); assert.deepEqual([(await go({ channel: 'EMAIL', to: 'boss@example.com' })).status, (await go({ channel: 'EMAIL', to: 'not-listed@example.com' })).status, (await go({ channel: 'SMS', to: 'abc' })).status], [200, 400, 400]); assert.ok(mails[0].includes('Test: Your patient number'));
    await set('PATIENT_REGISTERED', { channels: ['EMAIL'] }); await register(); const s = JSON.stringify([(await t.call('GET', '/messages/setup', undefined, root.token)).body, (await t.call('GET', '/messages', undefined, root.token)).body]); for (const x of ['key91', 'wa-token', 'app-secret', '"pass"', 'asha@example.com']) assert.ok(!s.includes(x), x); assert.ok(s.includes('as...@example.com'));
  });
});
