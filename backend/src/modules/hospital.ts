import { BadRequestException, Body, Controller, Get, HttpCode, NotFoundException, Param, Patch, Post, Put, Query, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiExcludeEndpoint, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { BRAND, contrastWithWhite, readLogo } from '../common/brand.js';
import { hashPassword } from '../common/crypto.js';
import { Nested, OneOf, PageQuery, Str, Strs, When } from '../common/fields.js';
import { audit, Caller, Can, IdParam, Me, Public, startsWith } from '../common/http.js';
import { LEVELS, logDays, readLog } from '../common/log.js';
import { config } from '../config.js';
import { PERMISSIONS } from '../common/permissions.js';
import { Admissions, Appointments, AuditLogs, Beds, BrandFiles, Departments, Doctors, Encounters, Holidays, HospitalSettings, out, Patients, Permissions, Roles, ROLES, Users, Wards } from '../models/index.js';
import { endLogins } from './auth.js';
import { freeSlots } from './appointments.js';
import { bedCounts, checkHours, OpenHours, today } from './facility.js';
import { notify, staffTarget } from './notifications.js';

const STAFF = ROLES.filter((r) => r !== 'PATIENT');
const MAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/; const ID = /^[0-9a-f]{24}$/;
class StaffSearch extends PageQuery { @Str({ optional: true }) q?: string; @OneOf(STAFF, { optional: true }) role?: string; @OneOf(['ACTIVE', 'SUSPENDED'], { optional: true }) status?: string; }
class NewStaff { @Str({ min: 2, max: 100 }) name: string; @Str({ pattern: MAIL }) email: string; @OneOf(STAFF) role: string; @Str({ min: 12, max: 200, description: 'First password; ask the person to change it' }) password: string; @Str({ optional: true, pattern: /^\+91[6-9][0-9]{9}$/ }) mobile?: string; @Str({ optional: true, pattern: ID }) departmentId?: string; }
class StaffChange { @Str({ optional: true, min: 2, max: 100 }) name?: string; @OneOf(STAFF, { optional: true }) role?: string; @OneOf(['ACTIVE', 'SUSPENDED'], { optional: true }) status?: string; @Str({ optional: true, pattern: /^\+91[6-9][0-9]{9}$/ }) mobile?: string; @Str({ optional: true, pattern: ID }) departmentId?: string; }
class NewPassword { @Str({ min: 12, max: 200 }) password: string; }
class RoleChange { @Strs() permissions: string[]; }
class Logo { @Str({ min: 0, max: 165_000, pattern: /^$|^data:image\/(png|jpeg);base64,/, description: 'data:image/png;base64,...' }) image: string; }
class SettingsChange {
  @Str({ optional: true, min: 0, pattern: /^$|^#[0-9a-f]{6}$/, example: '#0f6b66', description: 'Colour of the hospital. Empty: the original one' }) brandColor?: string;
  @Str({ max: 120 }) name: string; @Str({ optional: true, min: 0, max: 200 }) legalName?: string; @Str({ optional: true, min: 0, max: 500 }) address?: string; @Str({ optional: true, min: 0, max: 20 }) phone?: string; @Str({ optional: true, min: 0, max: 20 }) emergencyPhone?: string; @Str({ optional: true, min: 0, max: 100 }) email?: string;
  @Str({ optional: true, min: 0, pattern: /^$|^\d{2}[A-Z]{5}\d{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/ }) gstin?: string; @Str({ optional: true, min: 0, max: 60 }) registrationNumber?: string; @Str({ pattern: /^[A-Z]{2,5}$/, description: 'For new UHIDs; existing ones stay' }) uhidPrefix: string; @Str({ max: 40, description: 'Change it whenever the text of the privacy notice changes' }) consentNoticeVersion: string;
  @Str({ optional: true, min: 0, max: 200, pattern: /^$|^https?:\/\/\S+$/ }) website?: string; @Str({ optional: true, min: 0, max: 2000 }) about?: string; @Strs({ optional: true, description: 'Such as Ambulance, Parking, Blood bank' }) facilities?: string[]; @Nested(() => OpenHours, true) hours?: OpenHours[];
}
class Period { @When({ optional: true }) from?: string; @When({ optional: true }) to?: string; }
class LogSearch extends PageQuery { @Str({ optional: true, description: 'Start of the action, such as patient.' }) action?: string; @When({ optional: true }) from?: string; @When({ optional: true }) to?: string; }

class ServerLogSearch extends PageQuery { @Str({ optional: true, pattern: /^\d{4}-\d{2}-\d{2}$/, description: 'Indian date; default: the newest' }) day?: string; @OneOf(LEVELS, { optional: true, description: 'This level and more serious ones' }) level: (typeof LEVELS)[number] = 'info'; @Str({ optional: true, max: 100, description: 'Any text, such as a request number' }) q?: string; @Str({ optional: true, max: 30, pattern: /^-?[A-Za-z]+$/, description: 'Part, such as Request or Database; -Database: all others' }) area?: string; }

/** Colour and logo, as everybody may see them. */
async function look() { const h: any = await HospitalSettings.findById('hospital', 'brandColor logoAt').lean(); return { brandColor: h.brandColor || BRAND, logo: h.logoAt ? `/api/v1/hospital/logo?v=${h.logoAt.getTime()}` : null, logoAt: undefined }; }
@ApiTags('Hospital')@Controller()
export class HospitalController {
  @Public() @Get('health') @ApiOperation({ summary: 'Up, with a working database' }) async health() { await HospitalSettings.findById('hospital', '_id').lean(); return { status: 'ok' }; }
  @Public() @Get('hospital') @ApiOperation({ summary: 'Name, contact, opening hours, facilities and the next holidays, for website and apps' })
  async hospital() { return { ...out(await HospitalSettings.findById('hospital', '-_id name address phone emergencyPhone email website about facilities hours brandColor logoAt').lean()), ...(await look()), holidays: out(await Holidays.find({ day: { $gte: today() } }, '-_id day name').sort({ day: 1 }).limit(10).lean()) }; }
  @Public() @Get('hospital/logo') @ApiExcludeEndpoint() async logo(@Res() res: Response) { const l: any = await BrandFiles.findById('logo').lean(); if (!l) throw new NotFoundException('No logo'); res.set({ 'content-type': l.mime, 'cache-control': 'public, max-age=86400', 'content-security-policy': "default-src 'none'", 'cross-origin-resource-policy': 'cross-origin' }).send(Buffer.from(l.data.buffer ?? l.data)); }
  @ApiBearerAuth() @Can('settings.manage') @Put('settings/logo') @HttpCode(204) @ApiOperation({ summary: 'Logo for panel, website, apps and printed papers. PNG or JPEG, at most 120 KB. Empty: no logo' })
  async setLogo(@Me() me: Caller, @Body() b: Logo) { if (!b.image) { await BrandFiles.deleteOne({ _id: 'logo' }); await HospitalSettings.updateOne({ _id: 'hospital' }, { $unset: { logoAt: 1 } }); } else { const l = readLogo(b.image); if (!l) throw new BadRequestException('Send a PNG or JPEG picture of at most 120 KB'); await BrandFiles.findByIdAndUpdate('logo', l, { upsert: true }); await HospitalSettings.updateOne({ _id: 'hospital' }, { logoAt: new Date() }); } await audit(me, 'settings.logo', { data: { removed: !b.image } }); }
  @ApiBearerAuth() @Can('settings.manage') @Get('settings') @ApiOperation({ summary: 'Hospital settings' }) async settings() { return out(await HospitalSettings.findById('hospital').lean()); }
  @ApiBearerAuth() @Can('settings.manage') @Put('settings') @ApiOperation({ summary: 'Change hospital settings' })
  async setSettings(@Me() me: Caller, @Body() b: SettingsChange) { checkHours(b.hours); if (b.brandColor && contrastWithWhite(b.brandColor) < 4.5) throw new BadRequestException('White text on this colour is hard to read. Please choose a darker one'); const s = await HospitalSettings.findByIdAndUpdate('hospital', b, { returnDocument: 'after' }).lean(); await audit(me, 'settings.change', { data: b }); return out(s); }

  @ApiBearerAuth() @Can('logs.read') @Get('server-logs') @ApiOperation({ summary: 'Log of this server, newest first' })
  async serverLogs(@Query() q: ServerLogSearch) { const days = logDays(); return { on: !!config.log.dir && config.log.level !== 'off', days, ...(await readLog(q.day ?? days[0] ?? '', q)) }; }

  @ApiBearerAuth() @Can('reports.read') @Get('dashboard') @ApiOperation({ summary: 'Key figures of the modules that exist; default: last 30 days' })
  async dashboard(@Query() q: Period) {
    const to = q.to ? new Date(q.to) : new Date(); const from = q.from ? new Date(q.from) : new Date(Date.now() - 29 * 86_400_000);
    const today0 = new Date(Math.floor((Date.now() + 5.5 * 3_600_000) / 86_400_000) * 86_400_000 - 5.5 * 3_600_000);
    const range = { createdAt: { $gte: from, $lte: to } };
    const [total, newToday, inPeriod, days, genders, sources, staff, departments, beds, visits, inpatients, emergency, doctors] = await Promise.all([
      Patients.countDocuments(), Patients.countDocuments({ createdAt: { $gte: today0 } }), Patients.countDocuments(range),
      Patients.aggregate([{ $match: range }, { $group: { _id: { $dateToString: { date: '$createdAt', format: '%Y-%m-%d', timezone: 'Asia/Kolkata' } }, patients: { $sum: 1 } } }, { $sort: { _id: 1 } }]),
      Patients.aggregate([{ $match: range }, { $group: { _id: '$gender', patients: { $sum: 1 } } }, { $sort: { patients: -1 } }]), Patients.aggregate([{ $match: range }, { $group: { _id: '$source', patients: { $sum: 1 } } }, { $sort: { patients: -1 } }]),
      Users.countDocuments({ role: { $ne: 'PATIENT' }, status: 'ACTIVE' }), Departments.countDocuments({ active: true }), bedCounts(),
      Appointments.aggregate([{ $match: { startsAt: { $gte: today0, $lt: new Date(today0.getTime() + 86_400_000) } } }, { $group: { _id: '$status', n: { $sum: 1 } } }]), Admissions.countDocuments({ open: true }), Encounters.countDocuments({ kind: 'EMERGENCY', status: 'OPEN' }), Doctors.find({ active: true }).lean() as any,
    ]);
    const length = to.getTime() - from.getTime(); const earlier = { $gte: new Date(from.getTime() - length - 1), $lt: from }; const [beforePatients, beforeOpd, hours, wards, bedList]: any[] = await Promise.all([Patients.countDocuments({ createdAt: earlier }), Encounters.countDocuments({ kind: 'OPD', status: { $ne: 'CANCELLED' }, startedAt: earlier }), Appointments.aggregate([{ $match: { startsAt: { $gte: today0, $lt: new Date(today0.getTime() + 86_400_000) }, status: { $ne: 'CANCELLED' } } }, { $group: { _id: { $hour: { date: '$startsAt', timezone: 'Asia/Kolkata' } }, n: { $sum: 1 }, done: { $sum: { $cond: [{ $eq: ['$status', 'COMPLETED'] }, 1, 0] } } } }, { $sort: { _id: 1 } }]), Wards.find({ active: true }, 'name').sort({ name: 1 }).lean(), Beds.find({ status: { $ne: 'RETIRED' } }, 'wardId status').lean()]);
    const opd = await Encounters.countDocuments({ kind: 'OPD', status: { $ne: 'CANCELLED' }, startedAt: range.createdAt }); const free = await Promise.all(doctors.map((d: any) => freeSlots(d, today(), new Date(0)))); const visit = (...s: string[]) => visits.filter((v: any) => s.includes(v._id)).reduce((a: number, v: any) => a + v.n, 0);
    return { from, to, before: { patients: beforePatients, opd: beforeOpd }, hours: hours.map((h: any) => ({ hour: h._id, appointments: h.n, done: h.done })), wards: wards.map((w: any) => { const l = bedList.filter((b: any) => String(b.wardId) === String(w._id)); return { name: w.name, total: l.length, occupied: l.filter((b: any) => b.status === 'OCCUPIED').length }; }).filter((w: any) => w.total), patients: { total, newToday, inPeriod }, days: days.map((d) => ({ day: d._id, patients: d.patients })), genders: genders.map((g) => ({ gender: g._id, patients: g.patients })), sources: sources.map((g) => ({ source: g._id, patients: g.patients })), staff, departments, beds, appointments: { today: visit('BOOKED', 'CHECKED_IN', 'IN_CONSULTATION', 'COMPLETED', 'NO_SHOW'), waiting: visit('CHECKED_IN'), done: visit('COMPLETED'), missed: visit('NO_SHOW'), cancelled: visit('CANCELLED') }, opd, inpatients, emergency, doctors: { total: doctors.length, today: free.filter((f) => f.length).length } };
  }
}

@ApiTags('Staff and roles') @ApiBearerAuth() @Controller()
export class StaffController {
  @Can('staff.read') @Get('staff') @ApiOperation({ summary: 'Staff logins' })
  async list(@Query() q: StaffSearch) {
    const filter: any = { role: q.role ?? { $ne: 'PATIENT' }, ...(q.status ? { status: q.status } : {}) };
    if (q.q) filter.$or = [{ email: startsWith(q.q.toLowerCase()) }, { name: new RegExp(startsWith(q.q).source.replace('^', '(^|\\s)'), 'i') }];
    const [items, total] = await Promise.all([Users.find(filter, 'name email mobile role status departmentId mfa.enabledAt createdAt').sort({ name: 1 }).skip(q.offset).limit(q.limit).lean(), Users.countDocuments(filter)]);
    return { items: items.map((u: any) => ({ ...out(u), mfaOn: !!u.mfa?.enabledAt })), total };
  }
  /** For choosing a care team: names only, for those who may choose. */
  @Can('careteam.manage') @Get('staff/clinical') @ApiOperation({ summary: 'Active doctors and nurses, names only' })
  async clinical() { return out(await Users.find({ role: { $in: ['DOCTOR', 'NURSE'] }, status: 'ACTIVE' }, 'name role').sort({ role: 1, name: 1 }).lean()); }

  /** Nobody can hand out or take away more than they have themselves. */
  private async guard(me: Caller, ...roles: string[]) {
    if (me.role === 'SUPER_ADMIN') return;
    if (roles.includes('SUPER_ADMIN')) throw new BadRequestException('Only a super admin can do this for a super admin');
    for (const r of await Roles.find({ _id: { $in: roles } }).lean() as any[]) {
      const more = r.permissions.filter((p: string) => ['staff.manage', 'roles.manage', 'settings.manage', 'audit.read'].includes(p) && !me.permissions.includes(p));
      if (more.length) throw new BadRequestException(`Your own role may not manage a ${r.name}`);
    }
  }
  @Can('staff.manage') @Post('staff') @ApiOperation({ summary: 'Create a staff login' })
  async create(@Me() me: Caller, @Body() b: NewStaff) {
    await this.guard(me, b.role);
    const { password, ...rest } = b;
    const u = await Users.create({ ...rest, passwordHash: await hashPassword(password) });
    await audit(me, 'staff.create', { targetId: u._id, data: { email: b.email, role: b.role } }); await notify('STAFF_CREATED', [staffTarget(u)], { email: u.email }, { link: '/me' });
    return { id: String(u._id), name: u.name, email: u.email, role: u.role, status: u.status };
  }
  @Can('staff.manage') @Patch('staff/:id') @HttpCode(204) @ApiOperation({ summary: 'Change role, department or status. Suspending ends all logins at once' })
  async change(@Me() me: Caller, @IdParam() id: string, @Body() b: StaffChange) {
    const u: any = await Users.findOne({ _id: id, role: { $ne: 'PATIENT' } }).lean();
    if (!u) throw new NotFoundException('Staff member not found');
    if (id === me.id && (b.role || b.status)) throw new BadRequestException('You cannot change your own role or status');
    await this.guard(me, u.role, ...(b.role ? [b.role] : []));
    await Users.updateOne({ _id: id }, { ...b });
    if (b.status === 'SUSPENDED') await endLogins(id);
    await audit(me, 'staff.change', { targetId: id, data: b });
  }
  @Can('staff.manage') @Post('staff/:id/password') @HttpCode(204) @ApiOperation({ summary: 'New password after a lost one; ends all logins. Two-step login stays on' })
  async password(@Me() me: Caller, @IdParam() id: string, @Body() b: NewPassword) { const u = await this.target(me, id); await Users.updateOne({ _id: u._id }, { passwordHash: await hashPassword(b.password), failedLogins: 0, $unset: { lockedUntil: 1 } }); await endLogins(id); await audit(me, 'staff.password', { targetId: id }); await notify('STAFF_SECURITY', [staffTarget(u)], { what: 'an administrator set a new password for you' }); }
  @Can('staff.manage') @Post('staff/:id/mfa-reset') @HttpCode(204) @ApiOperation({ summary: 'Turn two-step login off after a lost phone; ends all logins' })
  async mfa(@Me() me: Caller, @IdParam() id: string) { const u = await this.target(me, id); await Users.updateOne({ _id: u._id }, { $unset: { mfa: 1 } }); await endLogins(id); await audit(me, 'staff.mfa_reset', { targetId: id }); await notify('STAFF_SECURITY', [staffTarget(u)], { what: 'an administrator turned your two-step login off' }); }
  private async target(me: Caller, id: string) { const u: any = await Users.findOne({ _id: id, role: { $ne: 'PATIENT' } }).lean(); if (!u) throw new NotFoundException('Staff member not found'); await this.guard(me, u.role); return u; }

  @Can('roles.manage') @Get('roles') @ApiOperation({ summary: 'Roles and all permissions' })
  async roles() { const order = Object.keys(PERMISSIONS); return { roles: out((await Roles.find({ _id: { $ne: 'PATIENT' } }).lean()).sort((a: any, b: any) => ROLES.indexOf(a._id) - ROLES.indexOf(b._id))), permissions: out((await Permissions.find().lean()).sort((a: any, b: any) => order.indexOf(a._id) - order.indexOf(b._id))) }; }
  @Can('roles.manage') @Put('roles/:code') @HttpCode(204) @ApiOperation({ summary: 'Choose what a role may do; works at once' })
  async setRole(@Me() me: Caller, @Param('code') code: string, @Body() b: RoleChange) {
    if (code === 'SUPER_ADMIN' || code === 'PATIENT') throw new BadRequestException('This role cannot be changed');
    const unknown = b.permissions.filter((p) => !PERMISSIONS[p] || p === 'roles.manage');
    if (unknown.length) throw new BadRequestException(`Cannot be given to a role: ${unknown.join(', ')}`);
    const old: any = await Roles.findOneAndUpdate({ _id: { $eq: code } }, { permissions: [...new Set(b.permissions)] }).lean();
    if (!old) throw new NotFoundException('Role not found');
    await audit(me, 'role.change', { targetId: code, data: { added: b.permissions.filter((p) => !old.permissions.includes(p)), removed: old.permissions.filter((p: string) => !b.permissions.includes(p)) } });
  }
  @Can('audit.read') @Get('audit-logs') @ApiOperation({ summary: 'Who did what' })
  async logs(@Query() q: LogSearch) {
    const filter: any = { ...(q.action ? { action: startsWith(q.action) } : {}), ...(q.from || q.to ? { createdAt: { ...(q.from ? { $gte: new Date(q.from) } : {}), ...(q.to ? { $lte: new Date(q.to) } : {}) } } : {}) };
    const [rows, total] = await Promise.all([AuditLogs.find(filter).sort({ createdAt: -1 }).skip(q.offset).limit(q.limit).lean() as any, AuditLogs.countDocuments(filter)]);
    const [people, patients] = await Promise.all([Users.find({ _id: { $in: rows.map((r: any) => r.actorId) } }, 'name mobile').lean(), Patients.find({ _id: { $in: rows.map((r: any) => r.patientId).filter(Boolean) } }, 'uhid').lean()]);
    const name = new Map(people.map((u: any) => [String(u._id), u.name ?? u.mobile])); const uhid = new Map(patients.map((p: any) => [String(p._id), p.uhid]));
    return { items: rows.map((r: any) => ({ ...out(r), actor: name.get(String(r.actorId)) ?? '', uhid: uhid.get(String(r.patientId)) ?? null })), total };
  }
}
