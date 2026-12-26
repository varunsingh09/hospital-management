/** Messages inside the system and by email, SMS and WhatsApp. They are stored with the change that causes them, and sent afterwards. */
import { BadRequestException, Body, Controller, Get, Headers, HttpCode, HttpException, Logger, NotFoundException, Param, Post, Put, Query, RawBodyRequest, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiExcludeEndpoint, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { ClientSession } from 'mongoose';
import { closeMail, deliver, isOn, mayReach, Outside, provider, SendError } from '../common/channels.js';
import { sha256 } from '../common/crypto.js';
import { Bool, OneOf, PageQuery, Str, Strs } from '../common/fields.js';
import { sorted } from '../common/sorting.js';
import { audit, Caller, Can, IdParam, Limit, Me, Public } from '../common/http.js';
import { Channel, CHANNELS, COMMON, emailHtml, EventCode, EventDef, EVENTS, fill, varsIn } from '../common/messages.js';
import { changed } from '../common/live.js';
import { config } from '../config.js';
import { background, isClosed } from '../common/maintenance.js';
import { Consents, HospitalSettings, MessageTemplates, Notifications, out, Patients, Roles, Sessions, Users } from '../models/index.js';

const log = new Logger('Messages'); const DAY = 86_400_000;
const def = (code: string) => EVENTS[code as EventCode] as EventDef | undefined;
async function template(code: EventCode, s?: ClientSession) { const d = def(code)!; const own: any = await MessageTemplates.findById(code).session(s ?? null).lean(); return { channels: d.on, title: d.title, text: d.text, ...own }; }
async function common(s?: ClientSession) { const h: any = await HospitalSettings.findById('hospital').session(s ?? null).lean(); return { hospital: h.name as string, phone: (h.phone || 'the front desk') as string }; }
/** Announcements do not wake anybody up. */
export function afterQuiet(now = new Date()): Date | undefined {
  const [from, to] = config.messages.quiet.split('-').map(Number); if (!config.messages.quiet || from === to) return undefined;
  const local = new Date(now.getTime() + 5.5 * 3_600_000); const hour = local.getUTCHours(); if (!(from < to ? hour >= from && hour < to : hour >= from || hour < to)) return undefined;
  local.setUTCHours(to, 0, 0, 0); if (hour >= to) local.setUTCDate(local.getUTCDate() + 1); return new Date(local.getTime() - 5.5 * 3_600_000);
}

export interface Target { userId?: unknown; patientId?: unknown; email?: string | null; mobile?: string | null; vars?: Record<string, string> }
export const staffTarget = (u: any): Target => ({ userId: u._id, email: u.email, vars: { name: u.name ?? '' } });
export const patientTarget = (p: any): Target => ({ userId: p.accountId, patientId: p._id, email: p.email, mobile: p.mobile, vars: { name: p.name, uhid: p.uhid } });
interface Extra { session?: ClientSession; link?: string; dedupe?: string; channels?: Channel[]; sendAfter?: Date; referenceId?: unknown }
async function rows(code: EventCode, targets: Target[], vars: Record<string, string>, o: Extra) {
  const t = await template(code, o.session); const base = await common(o.session); const channels = (o.channels ?? t.channels) as Channel[]; const list: any[] = []; const expiresAt = new Date(Date.now() + config.messages.keepDays * DAY);
  const phones = new Map<string, string[]>(); if (channels.includes('PUSH') && isOn('PUSH')) for (const s of await Sessions.find({ userId: { $in: targets.map((x) => x.userId).filter(Boolean) }, revokedAt: null, expiresAt: { $gt: new Date() }, pushToken: { $exists: true } }, 'userId pushToken').session(o.session ?? null).lean() as any[]) phones.set(String(s.userId), [...(phones.get(String(s.userId)) ?? []), s.pushToken]);
  for (const x of targets) for (const channel of channels) {
    const all: Record<string, string> = { ...base, ...x.vars, ...vars }; const row = { event: code, channel, userId: x.userId ?? undefined, patientId: x.patientId ?? undefined, title: fill(t.title, all).slice(0, 200), body: fill(t.text, all).slice(0, 2000), vars: Object.fromEntries(varsIn(t.text).map((k) => [k, all[k] ?? ''])), link: o.link, referenceId: o.referenceId, expiresAt: new Date(Math.max(expiresAt.getTime(), (o.sendAfter?.getTime() ?? 0) + 30 * DAY)) };
    if (channel === 'IN_APP') { if (x.userId) list.push({ ...row, ...(o.sendAfter ? { sendAfter: o.sendAfter } : { status: 'SENT', sentAt: new Date() }), ...(o.dedupe ? { dedupeKey: `${o.dedupe}:IN_APP:${x.userId}` } : {}) }); continue; }
    if (channel === 'PUSH') { for (const to of phones.get(String(x.userId)) ?? []) list.push({ ...row, to, sendAfter: o.sendAfter ?? new Date(), ...(o.dedupe ? { dedupeKey: `${o.dedupe}:PUSH:${sha256(to)}` } : {}) }); continue; } // the phones that are logged in at this moment
    const to = channel === 'EMAIL' ? x.email : x.mobile; if (!to || !isOn(channel)) continue;
    const reach = mayReach(channel, to); list.push({ ...row, to, sendAfter: o.sendAfter ?? new Date(), ...(reach ? {} : { status: 'SKIPPED', error: 'Test system: this address is not in MESSAGES_ONLY_TO' }), ...(o.dedupe ? { dedupeKey: `${o.dedupe}:${channel}:${sha256(to)}` } : {}) }); // families share a number: one message
  }
  return list;
}
/** Stores the messages of an event. Inside a transaction they exist only if the change itself does. */
export async function notify(code: EventCode, targets: Target[], vars: Record<string, string> = {}, o: Extra = {}) { const list = await rows(code, targets, vars, o); if (list.length) await Notifications.create(list, { session: o.session, ordered: true }); }
/** Messages about this that have not gone out yet are no longer true. */
export const recall = (referenceId: unknown, session?: ClientSession) => Notifications.updateMany({ referenceId, status: 'QUEUED' }, { status: 'SKIPPED', error: 'No longer needed' }, { session });
/** Everybody whose role holds a right, for example to be told about an emergency access. */
export async function holdersOf(permission: string) { const roles = (await Roles.find({ permissions: permission }, '_id').lean()).map((r: any) => r._id); return (await Users.find({ role: { $in: roles }, status: 'ACTIVE' }).lean()).map(staffTarget); }
/** Goes out at once and is stored without the code. */
export async function sendLoginCode(mobile: string, code: string) {
  const t = await template('LOGIN_CODE'); const vars = { ...(await common()), code }; const row = { event: 'LOGIN_CODE', channel: 'SMS', to: mobile, title: 'Login code', body: 'Login code (not stored)', attempts: 1, expiresAt: new Date(Date.now() + config.messages.keepDays * DAY) };
  if (!mayReach('SMS', mobile)) { await Notifications.create({ ...row, status: 'SKIPPED', error: 'Test system: this address is not in MESSAGES_ONLY_TO' }); return; }
  try { const providerId = await deliver('SMS', { to: mobile, title: t.title, text: fill(t.text, vars), vars, order: varsIn(t.text), smsTemplateId: t.smsTemplateId }); await Notifications.create({ ...row, status: 'SENT', sentAt: new Date(), providerId }); }
  catch (e: any) { await Notifications.create({ ...row, status: 'FAILED', error: e.message }); log.error(`Login code not sent: ${e.message}`); throw new HttpException('The code could not be sent. Please try again, or call the hospital', 503); }
}

const WAIT = [1, 5, 30, 120].map((m) => m * 60_000); // after the first, second ... failure; the fifth is the last
/** Takes waiting messages one by one. Several servers can do this together: each message is claimed first. */
export class Outbox {
  private timer: NodeJS.Timeout | null = null; private busy: Promise<void> | null = null;
  start() { this.timer = setInterval(() => { this.busy ??= background(() => this.run()).catch((e) => log.error(e.message, e.stack)).finally(() => { this.busy = null; }); }, 2000); }
  async stop() { if (this.timer) clearInterval(this.timer); this.timer = null; await this.busy; closeMail(); }
  async run() {
    // Claimed, but the server stopped meanwhile. Sent once more rather than lost.
    await Notifications.updateMany({ status: 'SENDING', updatedAt: { $lt: new Date(Date.now() - 600_000) } }, { status: 'QUEUED' });
    await Promise.all(Array.from({ length: 5 }, async () => { while (!isClosed() && await this.one()) { if (!this.timer && this.busy) return; } }));
  }
  private async one(): Promise<boolean> {
    const n: any = await Notifications.findOneAndUpdate({ status: 'QUEUED', sendAfter: { $lte: new Date() } }, { status: 'SENDING', $inc: { attempts: 1 } }, { sort: { sendAfter: 1 }, returnDocument: 'after' }).lean();
    if (!n) return false;
    if (n.channel === 'IN_APP') { await Notifications.updateOne({ _id: n._id }, { status: 'SENT', sentAt: new Date() }); changed('notifications', n.userId); return true; }
    try {
      const t: any = await template(n.event); const { hospital, phone } = await common();
      const foot = n.event === 'ANNOUNCEMENT' && n.patientId ? `You receive this because you agreed to health messages from ${hospital}. To stop them, call ${phone}.` : `Sent automatically by ${hospital}. Please do not reply. Questions: ${phone}.`;
      const providerId = await deliver(n.channel, { to: n.to, title: n.title, text: n.channel === 'EMAIL' ? `${n.body}${n.link ? `\n\n${config.messages.panelUrl}${n.link}` : ''}\n\n${foot}` : n.body, html: n.channel === 'EMAIL' ? emailHtml({ hospital, title: n.title, text: n.body, link: n.link && config.messages.panelUrl + n.link, foot }) : undefined, vars: n.vars ?? {}, link: n.link, order: Object.keys(n.vars ?? {}), smsTemplateId: t.smsTemplateId, whatsappTemplate: t.whatsappTemplate, whatsappLanguage: t.whatsappLanguage });
      await Notifications.updateOne({ _id: n._id, status: 'SENDING' }, { status: 'SENT', sentAt: new Date(), ...(providerId ? { providerId } : {}), $unset: { error: 1 } });
    } catch (e: any) {
      if (e instanceof SendError && e.gone) await Sessions.updateMany({ pushToken: n.to }, { $unset: { pushToken: 1 } }); // the app was removed from this phone
      const last = (e instanceof SendError && e.permanent) || n.attempts > WAIT.length; const error = e instanceof SendError ? e.message : 'Internal error, see the server log';
      if (!(e instanceof SendError)) log.error(e.message, e.stack);
      await Notifications.updateOne({ _id: n._id }, last ? { status: 'FAILED', error } : { status: 'QUEUED', error, sendAfter: new Date(Date.now() + WAIT[n.attempts - 1]) });
      log.warn(`${n.channel} message ${n._id} ${last ? 'failed' : `not sent (try ${n.attempts}), will be tried again`}: ${error}`);
    }
    return true;
  }
}

class Mine extends PageQuery { @OneOf(['true', 'false'], { optional: true, description: 'Only those not read yet' }) unread?: string; }
class ReadIds { @Strs({ optional: true, description: 'Empty: all' }) ids?: string[]; }
class SentSearch extends PageQuery { @OneOf(['EMAIL', 'SMS', 'WHATSAPP', 'PUSH'], { optional: true }) channel?: string; @OneOf(['QUEUED', 'SENDING', 'SENT', 'DELIVERED', 'READ', 'FAILED', 'SKIPPED'], { optional: true }) status?: string; @OneOf(Object.keys(EVENTS), { optional: true }) event?: string; }
class TemplateChange {
  @Strs({ description: 'IN_APP, EMAIL, SMS, WHATSAPP, PUSH. Empty: this message is off' }) channels: string[]; @Str({ max: 150 }) title: string; @Str({ max: 1000 }) text: string;
  @Str({ optional: true, min: 0, max: 60, pattern: /^[\w-]*$/, description: 'Template id of MSG91, whose text is approved by DLT' }) smsTemplateId?: string; @Str({ optional: true, min: 0, max: 100, pattern: /^[a-z0-9_]*$/, description: 'Name of the template approved by WhatsApp' }) whatsappTemplate?: string; @Str({ optional: true, max: 10, pattern: /^[a-z]{2,3}(_[A-Z]{2})?$/, example: 'en' }) whatsappLanguage?: string;
}
class TestMessage { @OneOf(['EMAIL', 'SMS', 'WHATSAPP']) channel: Outside; @Str({ max: 200, description: 'Email address, or mobile as +919812345678' }) to: string; }
class Audience { @OneOf(['STAFF', 'PATIENTS']) audience: 'STAFF' | 'PATIENTS'; @Strs({ optional: true, description: 'Only these staff roles. Empty: all' }) roles?: string[]; @Strs({ description: 'For staff IN_APP, PUSH and EMAIL; for patients also SMS and WHATSAPP' }) channels: string[]; }
class Announcement extends Audience { @Str({ min: 3, max: 100 }) title: string; @Str({ min: 3, max: 900 }) message: string; @Str({ pattern: /^[\w-]{8,64}$/, description: 'Any unique text. The same key never sends twice' }) key: string; @Bool({ description: 'I have checked that it holds nothing about a patient, an illness or a result' }) checked: boolean; }

@ApiTags('Notifications') @ApiBearerAuth() @Controller('notifications')
export class NotificationsController {
  @Get() @ApiOperation({ summary: 'My notifications, newest first. For staff and patients' })
  async mine(@Me() me: Caller, @Query() q: Mine) {
    const own = { userId: me.id, channel: 'IN_APP', status: { $in: ['SENT', 'READ'] } }; const filter = { ...own, ...(q.unread === 'true' ? { status: 'SENT' } : {}) };
    const [items, total, unread] = await Promise.all([sorted(Notifications, filter, q, { createdAt: 'createdAt', title: 'title' }, () => Notifications.find(filter, 'event title body link status createdAt readAt').sort({ createdAt: -1 }).skip(q.offset).limit(q.limit).lean(), 'event title body link status createdAt readAt'), Notifications.countDocuments(filter), Notifications.countDocuments({ ...own, status: 'SENT' })]);
    return { items: items.map((n: any) => { const { status, ...x } = out(n); return { ...x, read: status === 'READ' }; }), total, unread };
  }
  @Post('read') @HttpCode(204) @ApiOperation({ summary: 'Mark mine as read' })
  async read(@Me() me: Caller, @Body() b: ReadIds) { if (b.ids?.some((x) => !/^[0-9a-f]{24}$/.test(x))) throw new BadRequestException('Not a valid id'); await Notifications.updateMany({ userId: me.id, channel: 'IN_APP', status: 'SENT', ...(b.ids?.length ? { _id: { $in: b.ids } } : {}) }, { status: 'READ', readAt: new Date() }); }
}

const SENT = 'event channel to title body status attempts error sentAt sendAfter createdAt';
const hide = (to?: string) => (!to ? '' : to.length > 60 ? 'a phone' : to.includes('@') ? to.replace(/^(.{1,2})[^@]*/, '$1...') : `${to.slice(0, 5)}...${to.slice(-4)}`);
@ApiTags('Messages') @ApiBearerAuth() @Controller()
export class MessagesController {
  @Can('notifications.manage') @Get('messages') @ApiOperation({ summary: 'What was sent by email, SMS, WhatsApp and push' })
  async sent(@Query() q: SentSearch) {
    const filter: any = { channel: q.channel ?? { $ne: 'IN_APP' }, ...(q.status ? { status: q.status } : {}), ...(q.event ? { event: q.event } : {}) };
    const [items, total] = await Promise.all([sorted(Notifications, filter, q, { createdAt: 'createdAt', channel: 'channel', title: 'title', status: 'status' }, () => Notifications.find(filter, SENT).sort({ createdAt: -1 }).skip(q.offset).limit(q.limit).lean(), SENT), Notifications.countDocuments(filter)]);
    return { items: items.map((n: any) => ({ ...out(n), to: hide(n.to) })), total };
  }
  @Can('notifications.manage') @Post('messages/:id/retry') @HttpCode(204) @ApiOperation({ summary: 'Try a failed message again' })
  async retry(@IdParam() id: string) { if (!(await Notifications.updateOne({ _id: id, status: 'FAILED', event: { $ne: 'LOGIN_CODE' } }, { status: 'QUEUED', attempts: 0, sendAfter: new Date() })).modifiedCount) throw new NotFoundException('No failed message with this id'); }
  @Can('notifications.manage') @Get('messages/setup') @ApiOperation({ summary: 'Which providers are connected, and how the last 24 hours went. Keys are never shown' })
  async setup() {
    const counts: any[] = await Notifications.aggregate([{ $match: { channel: { $ne: 'IN_APP' }, createdAt: { $gt: new Date(Date.now() - DAY) } } }, { $group: { _id: { c: '$channel', s: '$status' }, n: { $sum: 1 } } }]);
    const n = (c: string, ...s: string[]) => counts.filter((x) => x._id.c === c && s.includes(x._id.s)).reduce((a, x) => a + x.n, 0);
    return { testSystem: !config.production, onlyTo: config.messages.onlyTo.length, quietHours: config.messages.quiet, channels: (Object.keys(provider) as Outside[]).map((c) => ({ channel: c, provider: provider[c], sent: n(c, 'SENT', 'DELIVERED', 'READ'), waiting: n(c, 'QUEUED', 'SENDING'), failed: n(c, 'FAILED'), skipped: n(c, 'SKIPPED') })) };
  }
  @Can('notifications.manage') @Post('messages/test') @HttpCode(200) @Limit(10) @ApiOperation({ summary: 'Send a test message now' })
  async test(@Me() me: Caller, @Body() b: TestMessage) {
    if (!(b.channel === 'EMAIL' ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/ : /^\+91[6-9]\d{9}$/).test(b.to)) throw new BadRequestException(b.channel === 'EMAIL' ? 'Enter an email address' : 'Enter a mobile number as +919812345678');
    if (!isOn(b.channel)) throw new BadRequestException('This channel is off in .env');
    if (!mayReach(b.channel, b.to)) throw new BadRequestException('This is a test system: add the address to MESSAGES_ONLY_TO in .env first');
    const base = await common(); const t: any = await template('PATIENT_REGISTERED'); const vars: Record<string, string> = { ...base, name: 'Test Person', uhid: 'TEST-000000' }; const text = fill(t.text, vars);
    await audit(me, 'message.test', { data: { channel: b.channel } });
    try { const id = await deliver(b.channel, { to: b.to, title: `Test: ${fill(t.title, vars)}`, text, html: emailHtml({ hospital: base.hospital, title: `Test: ${fill(t.title, vars)}`, text, foot: 'This is a test.' }), vars, order: varsIn(t.text), smsTemplateId: t.smsTemplateId, whatsappTemplate: t.whatsappTemplate, whatsappLanguage: t.whatsappLanguage }); return { sent: true, provider: provider[b.channel], providerId: id ?? null }; }
    catch (e: any) { throw new HttpException(e.message, 502); }
  }
  @Can('notifications.manage') @Get('messages/templates') @ApiOperation({ summary: 'The automatic messages with their texts and channels' })
  async templates() { return Promise.all((Object.keys(EVENTS) as EventCode[]).map(async (id) => { const d = def(id)!; const { _id, __v, createdAt, updatedAt, ...t } = await template(id); return { id, name: d.name, audience: d.audience, possible: d.channels, fixed: !!d.fixed, vars: [...d.vars, ...COMMON], ...t, original: { title: d.title, text: d.text, channels: d.on } }; })); }
  @Can('notifications.manage') @Put('messages/templates/:code') @HttpCode(204) @ApiOperation({ summary: 'Change text, channels and the approved templates of one message' })
  async change(@Me() me: Caller, @Param('code') code: string, @Body() b: TemplateChange) {
    const d = Object.hasOwn(EVENTS, code) ? def(code) : undefined; if (!d) throw new NotFoundException('There is no such message');
    const wrong = b.channels.filter((c) => !d.channels.includes(c as Channel)); if (wrong.length) throw new BadRequestException(`Not possible for this message: ${wrong.join(', ')}`);
    const unknown = varsIn(b.title + b.text).filter((v) => ![...d.vars, ...COMMON].includes(v)); if (unknown.length) throw new BadRequestException(`Unknown placeholder: ${unknown.map((v) => `{{${v}}}`).join(', ')}`);
    if (d.fixed && (d.vars.some((v) => !varsIn(b.title + b.text).includes(v)) || (code === 'LOGIN_CODE' && !b.channels.includes('SMS')))) throw new BadRequestException(`This message needs ${d.vars.map((v) => `{{${v}}}`).join(' and ')}${code === 'LOGIN_CODE' ? ' and the channel SMS' : ''}`);
    await MessageTemplates.findOneAndUpdate({ _id: { $eq: code } }, { ...b, channels: [...new Set(b.channels)] }, { upsert: true }); await audit(me, 'message.template', { targetId: code, data: b });
  }

  private async recipients(b: Audience): Promise<Target[]> {
    const allowed = b.audience === 'STAFF' ? ['IN_APP', 'PUSH', 'EMAIL'] : [...CHANNELS]; if (!b.channels.length || b.channels.some((c) => !allowed.includes(c as Channel))) throw new BadRequestException(`Choose from: ${allowed.join(', ')}`);
    if (b.audience === 'STAFF') {
      if (b.roles?.length && (b.roles.includes('PATIENT') || (await Roles.countDocuments({ _id: { $in: b.roles } })) !== new Set(b.roles).size)) throw new BadRequestException('Unknown role');
      return (await Users.find({ role: b.roles?.length ? { $in: b.roles } : { $ne: 'PATIENT' }, status: 'ACTIVE' }, 'name email').lean()).map(staffTarget);
    }
    // Only patients whose latest decision on health messages is "yes".
    const agreed = await Consents.aggregate([{ $match: { purpose: 'HEALTH_MESSAGES' } }, { $sort: { patientId: 1, createdAt: -1, _id: -1 } }, { $group: { _id: '$patientId', given: { $first: '$given' } } }, { $match: { given: true } }]);
    return (await Patients.find({ _id: { $in: agreed.map((x) => x._id) }, status: 'ACTIVE' }, 'name uhid mobile email accountId').lean()).map(patientTarget);
  }
  private async count(list: Target[], channels: string[]) { const phones = channels.includes('PUSH') && isOn('PUSH') ? await Sessions.countDocuments({ userId: { $in: list.map((x) => x.userId).filter(Boolean) }, revokedAt: null, expiresAt: { $gt: new Date() }, pushToken: { $exists: true } }) : 0; return channels.map((channel) => ({ channel, messages: channel === 'PUSH' ? phones : channel !== 'IN_APP' && !isOn(channel as Outside) ? 0 : new Set(list.map((x) => (channel === 'IN_APP' ? x.userId && String(x.userId) : channel === 'EMAIL' ? x.email : x.mobile)).filter(Boolean)).size })); }
  @Can('notifications.send') @Post('announcements/preview') @HttpCode(200) @ApiOperation({ summary: 'How many people an announcement would reach. Sends nothing' })
  async preview(@Body() b: Audience) { const list = await this.recipients(b); return { people: list.length, channels: await this.count(list, b.channels), waitsUntil: (b.audience === 'PATIENTS' && afterQuiet()) || null }; }
  @Can('notifications.send') @Post('announcements') @HttpCode(202) @Limit(10) @ApiOperation({ summary: 'Send an announcement to staff, or to patients who agreed to health messages' })
  async announce(@Me() me: Caller, @Body() b: Announcement) {
    if (!b.checked) throw new BadRequestException('Please confirm that you have checked the text');
    const list = await this.recipients(b); const waits = b.audience === 'PATIENTS' ? afterQuiet() : undefined; let messages = 0;
    for (let i = 0; i < list.length; i += 500) {
      const docs = await rows('ANNOUNCEMENT', list.slice(i, i + 500), { title: b.title, message: b.message }, { dedupe: `announcement:${b.key}`, channels: b.channels as Channel[], sendAfter: waits });
      try { messages += (await Notifications.insertMany(docs, { ordered: false })).length; } catch (e: any) { if (e?.code !== 11000) throw e; messages += e.insertedDocs?.length ?? e.result?.insertedCount ?? 0; } // sent before with the same key, or a shared number
    }
    await audit(me, 'message.announcement', { data: { title: b.title, audience: b.audience, roles: b.roles, channels: b.channels, people: list.length, messages } });
    return { people: list.length, messages, waitsUntil: waits ?? null };
  }
}

const RANK: Record<string, number> = { SENDING: 0, SENT: 1, DELIVERED: 2, READ: 3 };
/** WhatsApp reports here what became of a message, and what people answer. */
@Controller('webhooks/whatsapp')
export class WhatsAppWebhook {
  private equal = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
  @Public() @Limit(60) @Get() @ApiExcludeEndpoint()
  verify(@Req() req: Request) { const q = req.query; const { verifyToken } = config.messages.meta; if (!verifyToken || q['hub.mode'] !== 'subscribe' || !this.equal(String(q['hub.verify_token'] ?? ''), verifyToken)) throw new NotFoundException(); return String(q['hub.challenge'] ?? '').replace(/[^\w-]/g, ''); }
  @Public() @Limit(6000) @Post() @HttpCode(200) @ApiExcludeEndpoint()
  async report(@Req() req: RawBodyRequest<Request>, @Headers('x-hub-signature-256') signature = '') {
    const { appSecret } = config.messages.meta; if (!appSecret || !req.rawBody || !this.equal(signature, `sha256=${createHmac('sha256', appSecret).update(req.rawBody).digest('hex')}`)) throw new NotFoundException();
    for (const e of (req.body as any)?.entry ?? []) for (const c of e.changes ?? []) {
      for (const s of c.value?.statuses ?? []) {
        const status = { sent: 'SENT', delivered: 'DELIVERED', read: 'READ', failed: 'FAILED' }[String(s.status)]; if (!status || typeof s.id !== 'string') continue;
        const earlier = status === 'FAILED' ? ['SENDING', 'SENT'] : Object.keys(RANK).filter((x) => RANK[x] < RANK[status]); // reports can arrive late and in any order
        await Notifications.updateOne({ providerId: { $eq: s.id }, status: { $in: earlier } }, { status, ...(status === 'READ' ? { readAt: new Date() } : {}), ...(status === 'FAILED' ? { error: `WhatsApp ${Number(s.errors?.[0]?.code) || ''}: ${String(s.errors?.[0]?.title ?? 'not delivered').slice(0, 200)}` } : {}) });
      }
      for (const x of c.value?.messages ?? []) if (/^\s*(stop|unsubscribe|band karo|बंद)\s*[.!]?\s*$/i.test(String(x.text?.body ?? x.button?.text ?? ''))) await this.stop(`+${String(x.from).replace(/\D/g, '')}`);
    }
    return { received: true };
  }
  /** "STOP" withdraws the consent to health messages, for everybody with this number. */
  private async stop(mobile: string) {
    const { consentNoticeVersion } = await HospitalSettings.findById('hospital').lean() as any;
    for (const p of await Patients.find({ mobile }).lean() as any[]) {
      const last: any = await Consents.findOne({ patientId: p._id, purpose: 'HEALTH_MESSAGES' }).sort({ createdAt: -1 }).lean(); if (!last?.given) continue;
      await Consents.create({ patientId: p._id, purpose: 'HEALTH_MESSAGES', given: false, noticeVersion: consentNoticeVersion, method: 'WHATSAPP', givenBy: 'Reply STOP' }); await audit(null, 'patient.consent', { patientId: p._id, data: { purpose: 'HEALTH_MESSAGES', given: false, by: 'WhatsApp reply STOP' } });
    }
  }
}
