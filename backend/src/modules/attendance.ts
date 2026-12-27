/** Staff attendance: people check in and out themselves; HR sees who is here, corrects, and closes the month. */
import { BlockList, isIP } from 'node:net';
import { BadRequestException, Body, ConflictException, Controller, ForbiddenException, Get, HttpCode, NotFoundException, Post, Put, Query, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import type { ClientSession } from 'mongoose';
import { Bool, Int, Nested, OneOf, Str, Strs } from '../common/fields.js';
import { audit, Caller, Can, IdParam, Me } from '../common/http.js';
import { changed } from '../common/live.js';
import { dayOf, isDay, plusDays, start, today, weekday } from '../common/time.js';
import { Attendance, AttendanceRequests, AttendanceSettings, Departments, Duties, Employees, Holidays, Leaves, out, tx } from '../models/index.js';
const ID = /^[0-9a-f]{24}$/; const DAY = /^\d{4}-\d\d-\d\d$/; const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/; const MIN = 60_000; const OPEN_HOURS = 18; const SHIFTS = ['MORNING', 'EVENING', 'NIGHT', 'GENERAL'] as const;
type Shift = (typeof SHIFTS)[number]; interface Rules { selfService: boolean; graceMinutes: number; halfDayMinutes: number; autoAbsent: boolean; weeklyOff: number[]; networks: string[]; shifts: Record<Shift, { from: number; to: number }> }
const rules = async (): Promise<Rules> => (await AttendanceSettings.findByIdAndUpdate('attendance', {}, { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }).lean()) as any;
interface Punch { inAt: Date; outAt?: Date | null; by?: string; ip?: string }
/** Beginning and end of a shift; a night shift ends on the next day and belongs to the day on which it begins. */
export function shiftTimes(day: string, shift: Shift, r: Rules) { const { from, to } = r.shifts[shift]; const s = start(day).getTime(); return { begins: new Date(s + from * MIN), ends: new Date(s + (to <= from ? to + 1440 : to) * MIN) }; }
/** Hours worked, minutes late and early, and what the day counts as. `free`: a day on which nobody expected this person. */
export function evaluate(punches: Punch[], day: string, shift: Shift, r: Rules, free: boolean) {
  const first = punches[0].inAt; const last = punches.at(-1)!; const { begins, ends } = shiftTimes(day, shift, r); const worked = Math.floor(punches.reduce((n, p) => n + (p.outAt ? p.outAt.getTime() - p.inAt.getTime() : 0), 0) / MIN); const late = Math.floor((first.getTime() - begins.getTime()) / MIN); const early = last.outAt ? Math.floor((ends.getTime() - last.outAt.getTime()) / MIN) : 0;
  return { inAt: first, outAt: last.outAt ?? null, workedMinutes: worked, lateMinutes: !free && late > r.graceMinutes ? late : 0, earlyMinutes: !free && early > r.graceMinutes ? early : 0, status: last.outAt && worked < r.halfDayMinutes ? 'HALF_DAY' : 'PRESENT' };
}
const plannedOff = (day: string, duty: string | undefined, holiday: boolean, r: Rules) => duty === 'OFF' || (!duty && (holiday || r.weeklyOff.includes(weekday(day))));
const at = (day: string, clock: string) => new Date(start(day).getTime() + (Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3))) * MIN);
/** From two clock times on a day; an end before the beginning is on the next day. */
function times(day: string, inAt: string, outAt?: string, shift?: Shift) { const late = shift === 'NIGHT' && inAt < '12:00' ? plusDays(day, 1) : day; /* a night shift can begin after midnight */ const a = at(late, inAt); let b = outAt ? at(late, outAt) : null; if (b && b <= a) b = new Date(b.getTime() + 1440 * MIN); if (a > new Date() || (b && b > new Date())) throw new BadRequestException('This time is still to come'); if (b && b.getTime() - a.getTime() > OPEN_HOURS * 60 * MIN) throw new BadRequestException(`More than ${OPEN_HOURS} hours`); return { inAt: a, outAt: b }; }
function network(list: string[]) { const b = new BlockList(); for (const x of list) { const [ip, bits] = x.split('/'); const v = isIP(ip); if (!v || (bits !== undefined && !(/^\d+$/.test(bits) && Number(bits) <= (v === 4 ? 32 : 128)))) throw new BadRequestException(`Not a network address: ${x}`); const kind = v === 4 ? 'ipv4' : 'ipv6'; if (bits === undefined) b.addAddress(ip, kind); else b.addSubnet(ip, Number(bits), kind); } return b; }
const lastDay = (month: string) => new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5)), 0)).toISOString().slice(0, 10);
const plainIp = (ip: string) => ip.replace(/^::ffff:(?=\d+\.)/, '');
const inside = (ip: string, list: string[]) => { if (!list.length) return true; const x = plainIp(ip); return !!isIP(x) && network(list).check(x, isIP(x) === 4 ? 'ipv4' : 'ipv6'); };

class HoursIn { @Int({ max: 1439, description: 'Minutes after midnight' }) from: number; @Int({ max: 1439 }) to: number; }
class ShiftsIn { @Nested(() => HoursIn) MORNING: HoursIn; @Nested(() => HoursIn) EVENING: HoursIn; @Nested(() => HoursIn) NIGHT: HoursIn; @Nested(() => HoursIn) GENERAL: HoursIn; }
class SettingsIn { @Bool({ description: 'Staff check in and out themselves' }) selfService: boolean; @Int({ max: 180, description: 'Later than this counts as late' }) graceMinutes: number; @Int({ max: 720, description: 'Less work than this is half a day' }) halfDayMinutes: number; @Bool({ description: 'A past working day without any entry counts as absent' }) autoAbsent: boolean; @Strs({ description: 'Days without work: 0 Sunday to 6 Saturday', example: ['0'] }) weeklyOff: string[]; @Strs({ optional: true, description: 'Check-in only from these networks, such as 203.0.113.7 or 192.168.1.0/24. Empty: from everywhere' }) networks?: string[]; @Nested(() => ShiftsIn) shifts: ShiftsIn; }
class DayQuery { @Str({ optional: true, pattern: DAY }) day?: string; } class MonthQuery { @Str({ pattern: /^\d{4}-(0[1-9]|1[0-2])$/ }) month: string; }
class Entry { @Str({ pattern: ID }) employeeId: string; @Str({ pattern: DAY }) day: string; @OneOf(['PRESENT', 'ABSENT', 'HALF_DAY', 'LEAVE', 'HOLIDAY'], { optional: true, description: 'Empty: worked out from the times' }) status?: string; @Str({ optional: true, pattern: CLOCK, example: '09:05' }) in?: string; @Str({ optional: true, pattern: CLOCK, description: 'Before the beginning: on the next day' }) out?: string; @OneOf(SHIFTS, { optional: true }) shift?: Shift; @Str({ min: 3, max: 300, description: 'Why it is entered by hand' }) note: string; }
class PunchFor { @Str({ pattern: ID }) employeeId: string; @OneOf(['IN', 'OUT']) direction: 'IN' | 'OUT'; }
class Correction { @Str({ pattern: DAY }) day: string; @Str({ pattern: CLOCK }) in: string; @Str({ pattern: CLOCK }) out: string; @Str({ min: 3, max: 300 }) reason: string; }
class Decision { @OneOf(['APPROVED', 'REJECTED']) status: 'APPROVED' | 'REJECTED'; }

@ApiTags('Attendance') @ApiBearerAuth() @Controller()
export class AttendanceController {
  // ---- For everybody ----
  @Get('me/attendance') @ApiOperation({ summary: 'My attendance: whether I am checked in, and one month' })
  async mine(@Me() me: Caller, @Query() q: DayQuery) {
    const e: any = me.role === 'PATIENT' ? null : await Employees.findOne({ userId: me.id }).lean(); if (!e) return { employee: false }; if (q.day && !isDay(q.day)) throw new BadRequestException('This date does not exist'); const month = (q.day ?? today()).slice(0, 7); const r = await rules(); const [open, [row], requests] = await Promise.all([this.openOf(e._id), this.month(month, r, [e]), AttendanceRequests.find({ employeeId: e._id }).sort({ day: -1 }).limit(20).lean()]);
    const plan = await this.place(e, new Date(), r); return { employee: true, selfService: r.selfService, here: r.selfService && inside(me.ip, r.networks), checkedIn: !!open, since: open?.punches.at(-1)?.inAt ?? null, shift: plan.off ? 'OFF' : plan.shift, ...(plan.off ? {} : { begins: plan.begins, ends: plan.ends }), month, days: row.days, totals: row.totals, requests: out(requests) };
  }
  @Post('me/attendance/in') @HttpCode(200) @ApiOperation({ summary: 'Check in' }) async in(@Me() me: Caller) { return this.punch(await this.employee(me), 'IN', 'SELF', me); }
  @Post('me/attendance/out') @HttpCode(200) @ApiOperation({ summary: 'Check out' }) async out(@Me() me: Caller) { return this.punch(await this.employee(me), 'OUT', 'SELF', me); }
  @Post('me/attendance/corrections') @ApiOperation({ summary: 'Ask for a correction, for example after a forgotten check-out' })
  async ask(@Me() me: Caller, @Body() b: Correction) {
    const e: any = await Employees.findOne({ userId: me.id }).lean(); if (!e) throw new BadRequestException('Your login is not connected with an employee record. Please ask HR'); this.past(b.day); if (b.day < plusDays(today(), -45)) throw new BadRequestException('At most 45 days back'); const t = times(b.day, b.in, b.out);
    try { const r = await AttendanceRequests.create({ employeeId: e._id, day: b.day, ...t, reason: b.reason }); changed('attendance'); return out(r.toObject()); } catch (x: any) { throw x?.code === 11000 ? new ConflictException('You have asked for this day already') : x; }
  }

  // ---- For HR ----
  @Can('attendance.manage') @Get('attendance/day') @ApiOperation({ summary: 'Board of one day: who is here, late, on leave or missing' })
  async board(@Query() q: DayQuery) {
    const day = q.day ?? today(); this.past(day); const r = await rules(); const people: any[] = await this.staff(day, day); const [rows, depts, here]: any[] = await Promise.all([this.month(day.slice(0, 7), r, people, day), Departments.find({}, 'name').lean(), Attendance.find({ punches: { $elemMatch: { outAt: null } }, inAt: { $gt: new Date(Date.now() - OPEN_HOURS * 60 * MIN) } }, 'employeeId').lean()]); const inNow = new Set(here.map((x: any) => String(x.employeeId)));
    const items = rows.map((x: any, i: number) => ({ employeeId: x.employeeId, number: x.number, name: x.name, designation: x.designation, department: depts.find((d: any) => String(d._id) === String(people[i].departmentId))?.name ?? null, hereNow: inNow.has(x.employeeId), ...x.days[day] })); const n = (f: (x: any) => boolean) => items.filter(f).length;
    return { day, counts: { all: items.length, hereNow: n((x) => x.hereNow), came: n((x) => ['PRESENT', 'HALF_DAY'].includes(x.status)), late: n((x) => x.lateMinutes > 0), leave: n((x) => x.status === 'LEAVE'), missing: n((x) => ['OPEN', 'ABSENT'].includes(x.status)), requests: await AttendanceRequests.countDocuments({ status: 'REQUESTED' }) }, items };
  }
  @Can('attendance.manage') @Get('attendance/register') @ApiOperation({ summary: 'Register of a month: every day of every employee, with totals' })
  async register(@Query() q: MonthQuery) { if (q.month > today().slice(0, 7)) throw new BadRequestException('This month is still to come'); return { month: q.month, items: await this.month(q.month, await rules(), await this.staff(`${q.month}-01`, lastDay(q.month))) }; }
  @Can('attendance.manage') @Get('attendance/csv') @ApiOperation({ summary: 'Register of a month for Excel' })
  async csv(@Me() me: Caller, @Query() q: MonthQuery, @Res() res: Response) {
    const { items } = await this.register(q); const days = Array.from({ length: new Date(Date.UTC(Number(q.month.slice(0, 4)), Number(q.month.slice(5)), 0)).getUTCDate() }, (_, i) => `${q.month}-${String(i + 1).padStart(2, '0')}`); const letter: Record<string, string> = { PRESENT: 'P', HALF_DAY: 'H', ABSENT: 'A', LEAVE: 'L', HOLIDAY: 'F', WEEK_OFF: 'W', OPEN: '?' }; const cell = (v: unknown) => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s; };
    const rows = [['Number', 'Name', 'Designation', ...days.map((d) => String(Number(d.slice(8)))), 'Present', 'Half days', 'Absent', 'Leave', 'Holidays', 'Weekly off', 'Without entry', 'Times late', 'Minutes late', 'Hours worked', 'Days to pay'], ...items.map((x: any) => [x.number, x.name, x.designation, ...days.map((d) => letter[x.days[d]?.status] ?? ''), x.totals.present, x.totals.halfDays, x.totals.absent, x.totals.leave, x.totals.holidays, x.totals.weekOff, x.totals.open, x.totals.late, x.totals.lateMinutes, (x.totals.workedMinutes / 60).toFixed(1), x.totals.payDays])];
    await audit(me, 'attendance.download', { data: { month: q.month } }); res.set({ 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="attendance-${q.month}.csv"` }).send(`\ufeff${rows.map((r) => r.map(cell).join(',')).join('\r\n')}\r\n`);
  }
  @Can('attendance.manage') @Post('attendance/punch') @HttpCode(200) @ApiOperation({ summary: 'Check somebody in or out, for people without a login' })
  async punchFor(@Me() me: Caller, @Body() b: PunchFor) { const e: any = await Employees.findOne({ _id: b.employeeId, leftOn: null }).lean(); if (!e) throw new NotFoundException('Employee not found'); if (String(e.userId) === me.id) throw new ForbiddenException('Use your own check-in for yourself'); const r = await this.punch(e, b.direction, 'HR', me); await audit(me, 'attendance.punch', { targetId: e._id, data: { direction: b.direction } }); return r; }
  @Can('attendance.manage') @Put('attendance/entry') @HttpCode(204) @ApiOperation({ summary: 'Enter or correct one day of somebody else, with the reason' })
  async entry(@Me() me: Caller, @Body() b: Entry) {
    this.past(b.day); if (!b.in && !b.status) throw new BadRequestException('Enter the times or what the day counts as'); if (b.out && !b.in) throw new BadRequestException('Enter when it began too'); const e: any = await Employees.findById(b.employeeId).lean(); if (!e) throw new NotFoundException('Employee not found'); if (String(e.userId) === me.id) throw new ForbiddenException('Somebody else has to correct your own attendance');
    const before = await this.write(e, b.day, b.in ? [{ ...times(b.day, b.in, b.out, b.shift), by: 'HR' }] : [], b.shift, b.note, me, b.status); await audit(me, 'attendance.entry', { targetId: e._id, data: { ...b, before } }); changed('attendance');
  }
  @Can('attendance.manage') @Get('attendance/corrections') @ApiOperation({ summary: 'Requests for corrections, open ones first' })
  async requests() { const l: any[] = await AttendanceRequests.aggregate([{ $addFields: { w: { $cond: [{ $eq: ['$status', 'REQUESTED'] }, 0, 1] } } }, { $sort: { w: 1, day: -1 } }, { $limit: 100 }, { $project: { w: 0 } }]); const [e, a]: any[] = await Promise.all([Employees.find({ _id: { $in: l.map((x) => x.employeeId) } }, 'name designation employeeNumber userId').lean(), Attendance.find({ $or: l.length ? l.map((x) => ({ employeeId: x.employeeId, day: x.day })) : [{ _id: null }] }, 'employeeId day inAt outAt status').lean()]); return l.map((x) => { const p = e.find((y: any) => String(y._id) === String(x.employeeId)); const now = a.find((y: any) => String(y.employeeId) === String(x.employeeId) && y.day === x.day); return { ...out(x), employee: p ? out(p) : null, now: now ? { inAt: now.inAt ?? null, outAt: now.outAt ?? null, status: now.status } : null }; }); }
  @Can('attendance.manage') @Post('attendance/corrections/:id/decide') @HttpCode(204) @ApiOperation({ summary: 'Approve or reject a correction of somebody else' })
  async decide(@Me() me: Caller, @IdParam() id: string, @Body() b: Decision) {
    const x: any = await AttendanceRequests.findById(id).lean(); if (!x) throw new NotFoundException('Request not found'); const e: any = await Employees.findById(x.employeeId).lean(); if (String(e?.userId) === me.id) throw new ForbiddenException('Somebody else has to decide about your own request');
    if (!(await AttendanceRequests.updateOne({ _id: id, status: 'REQUESTED' }, { status: b.status, decidedBy: me.id, decidedAt: new Date() })).modifiedCount) throw new ConflictException('This was decided already'); if (b.status === 'APPROVED') await this.write(e, x.day, [{ inAt: x.inAt, outAt: x.outAt, by: 'CORRECTION' }], undefined, x.reason, me); await audit(me, 'attendance.correction', { targetId: e._id, data: { ...b, day: x.day } }); changed('attendance');
  }
  @Can('attendance.manage') @Get('attendance/settings') @ApiOperation({ summary: 'Shift times and rules' }) async settings(@Me() me: Caller) { const { _id, __v, createdAt, updatedAt, ...r } = (await rules()) as any; return { ...r, yourAddress: plainIp(me.ip) }; }
  @Can('attendance.manage') @Put('attendance/settings') @HttpCode(204) @ApiOperation({ summary: 'Change shift times and rules. Days that are over keep what was worked out' })
  async setSettings(@Me() me: Caller, @Body() b: SettingsIn) { const weeklyOff = [...new Set(b.weeklyOff)].map(Number); if (weeklyOff.some((d) => !Number.isInteger(d) || d < 0 || d > 6)) throw new BadRequestException('Days are 0 to 6'); for (const s of SHIFTS) if (!b.shifts?.[s] || b.shifts[s].from === b.shifts[s].to) throw new BadRequestException('Enter beginning and end of each shift'); const networks = (b.networks ?? []).map((x) => x.trim()).filter(Boolean); network(networks); await AttendanceSettings.findByIdAndUpdate('attendance', { ...b, shifts: JSON.parse(JSON.stringify(b.shifts)), weeklyOff, networks }, { upsert: true }); await audit(me, 'attendance.settings', { data: b }); changed('attendance'); }

  // ---- How it works ----
  private past(day: string) { if (!isDay(day)) throw new BadRequestException('This date does not exist'); if (day > today()) throw new BadRequestException('This day is still to come'); }
  private staff(from: string, to: string) { return Employees.find({ joinedOn: { $lt: start(plusDays(to, 1)) }, $or: [{ leftOn: null }, { leftOn: { $gte: start(from) } }] }).sort({ name: 1 }).lean() as any; }
  private async employee(me: Caller) { const e: any = me.role === 'PATIENT' ? null : await Employees.findOne({ userId: me.id, leftOn: null }).lean(); if (!e) throw new BadRequestException('Your login is not connected with an employee record. Please ask HR'); const r = await rules(); if (!r.selfService) throw new ForbiddenException('Attendance is entered by HR'); if (!inside(me.ip, r.networks)) throw new ForbiddenException('You can check in and out only in the hospital network'); return e; }
  private openOf(employeeId: unknown, s?: ClientSession): Promise<any> { return Attendance.findOne({ employeeId, punches: { $elemMatch: { outAt: null, inAt: { $gt: new Date(Date.now() - OPEN_HOURS * 60 * MIN) } } } }).sort({ day: -1 }).session(s ?? null).lean() as any; }
  /** To which day and shift a check-in at this moment belongs. */
  private async place(e: any, now: Date, r: Rules, s?: ClientSession) {
    const d = dayOf(now); const y = plusDays(d, -1); const [duties, holidays]: any[] = [await Duties.find({ employeeId: e._id, day: { $in: [y, d] } }).session(s ?? null).lean(), await Holidays.find({ day: { $in: [y, d] } }).session(s ?? null).lean()]; const duty = (x: string) => duties.find((k: any) => k.day === x)?.shift as string | undefined; const of = (day: string, shift: Shift) => ({ day, shift, off: plannedOff(day, duty(day), holidays.some((h: any) => h.day === day), r), ...shiftTimes(day, shift, r) });
    const night = duty(y) ?? e.shift; if (night === 'NIGHT') { const x = of(y, 'NIGHT'); if (!x.off && now < x.ends) return x; } const shift = duty(d); return of(d, (shift && shift !== 'OFF' ? shift : e.shift ?? 'GENERAL') as Shift);
  }
  private async punch(e: any, direction: 'IN' | 'OUT', by: 'SELF' | 'HR', me: Caller) {
    const r = await rules(); const now = new Date(); const ip = by === 'SELF' ? plainIp(me.ip) : undefined;
    const row: any = await tx(async (s) => {
      await Employees.updateOne({ _id: e._id }, { punchedAt: now }, { session: s }); /* one at a time for each person, also with two phones */ const open = await this.openOf(e._id, s);
      if (direction === 'OUT') {
        if (!open) throw new ConflictException('Not checked in. For a forgotten check-in ask for a correction'); const punches: Punch[] = open.punches; if (now.getTime() - punches.at(-1)!.inAt.getTime() < MIN) throw new ConflictException('Checked in less than a minute ago'); punches.at(-1)!.outAt = now;
        const p = await this.freeDay(e, open.day, r, s); const { status, ...x } = evaluate(punches, open.day, open.shift, r, p); return Attendance.findByIdAndUpdate(open._id, { ...x, punches, ...(open.markedBy ? {} : { status }) }, { session: s, returnDocument: 'after' }).lean();
      }
      if (open) throw new ConflictException('Checked in already'); const p = await this.place(e, now, r, s); const old: any = await Attendance.findOne({ employeeId: e._id, day: p.day }).session(s).lean(); const punches: Punch[] = [...(old?.punches ?? []), { inAt: now, by, ip }]; if (punches.length > 20) throw new ConflictException('Too many entries on this day'); const keep = old?.markedBy && ['PRESENT', 'HALF_DAY'].includes(old.status); const { status, ...x } = evaluate(punches, p.day, old?.punches?.length ? old.shift : p.shift, r, p.off);
      return Attendance.findOneAndUpdate({ employeeId: e._id, day: p.day }, { $set: { ...x, punches, shift: old?.punches?.length ? old.shift : p.shift, ...(keep ? {} : { status }) }, ...(keep ? {} : { $unset: { markedBy: 1 } }) }, { upsert: true, session: s, returnDocument: 'after' }).lean();
    });
    changed('attendance'); return { day: row.day, shift: row.shift, checkedIn: direction === 'IN', at: now, lateMinutes: row.lateMinutes ?? 0, workedMinutes: row.workedMinutes ?? 0 };
  }
  private async freeDay(e: any, day: string, r: Rules, s?: ClientSession) { const d: any = await Duties.findOne({ employeeId: e._id, day }).session(s ?? null).lean(); return plannedOff(day, d?.shift, !!(await Holidays.exists({ day }).session(s ?? null)), r); }
  /** Replaces a day. Without a chosen status it is worked out from the times. Returns what was there before. */
  private async write(e: any, day: string, punches: Punch[], shift: Shift | undefined, note: string, me: Caller, status?: string) {
    if (start(day) < new Date(dayOf(e.joinedOn) + 'T00:00:00+05:30') || (e.leftOn && start(day) > e.leftOn)) throw new BadRequestException('This person did not work here on this day'); const r = await rules();
    return tx(async (s) => {
      await Employees.updateOne({ _id: e._id }, { punchedAt: new Date() }, { session: s }); const old: any = await Attendance.findOne({ employeeId: e._id, day }).session(s).lean(); const d: any = await Duties.findOne({ employeeId: e._id, day }).session(s).lean(); const sh = shift ?? old?.shift ?? (d && d.shift !== 'OFF' ? d.shift : e.shift ?? 'GENERAL'); const x = punches.length ? evaluate(punches, day, sh, r, await this.freeDay(e, day, r, s)) : null;
      await Attendance.findOneAndUpdate({ employeeId: e._id, day }, { $set: { shift: sh, note, punches, status: status ?? x!.status, ...(x ? { inAt: x.inAt, outAt: x.outAt, workedMinutes: x.workedMinutes, lateMinutes: x.lateMinutes, earlyMinutes: x.earlyMinutes } : {}), ...(status ? { markedBy: me.id } : {}) }, $unset: { ...(x ? {} : { inAt: 1, outAt: 1, workedMinutes: 1, lateMinutes: 1, earlyMinutes: 1 }), ...(status ? {} : { markedBy: 1 }) } }, { upsert: true, session: s });
      return old ? { status: old.status, inAt: old.inAt ?? null, outAt: old.outAt ?? null } : null;
    });
  }
  /** What each day counts as: the entry, else leave, day off, holiday; a past day without anything is open, or absent if the rules say so. */
  private async month(month: string, r: Rules, people: any[], only?: string) {
    const now = today(); const count = new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5)), 0)).getUTCDate(); const days = only ? [only] : Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`); const ids = people.map((e) => e._id); const range = { $gte: days[0], $lte: days.at(-1)! };
    const [rows, duties, leaves, holidays]: any[] = await Promise.all([Attendance.find({ employeeId: { $in: ids }, day: range }).lean(), Duties.find({ employeeId: { $in: ids }, day: range }, 'employeeId day shift').lean(), Leaves.find({ employeeId: { $in: ids }, status: 'APPROVED', from: { $lte: start(days.at(-1)!) }, to: { $gte: start(days[0]) } }).lean(), Holidays.find({ day: range }).lean()]);
    const key = (id: unknown, day: string) => `${id}|${day}`; const row = new Map<string, any>(rows.map((x: any) => [key(x.employeeId, x.day), x])); const duty = new Map<string, string>(duties.map((x: any) => [key(x.employeeId, x.day), x.shift])); const holiday = new Map<string, string>(holidays.map((h: any) => [h.day, h.name]));
    return people.map((e) => {
      const joined = dayOf(e.joinedOn); const left = e.leftOn ? dayOf(e.leftOn) : null; const away = leaves.filter((l: any) => String(l.employeeId) === String(e._id)); const all: Record<string, any> = {}; const t = { present: 0, halfDays: 0, absent: 0, leave: 0, unpaidLeave: 0, holidays: 0, weekOff: 0, open: 0, late: 0, lateMinutes: 0, workedMinutes: 0, payDays: 0 };
      for (const day of days) {
        if (day < joined || (left && day > left)) continue; const a = row.get(key(e._id, day)); const l = away.find((x: any) => x.from <= start(day) && x.to >= start(day)); const plan = duty.get(key(e._id, day)); let status: string | null = a?.status ?? null; if (!status && l) status = 'LEAVE'; if (!status && plan === 'OFF') status = 'WEEK_OFF'; if (!status && !plan && holiday.has(day)) status = 'HOLIDAY'; if (!status && !plan && r.weeklyOff.includes(weekday(day))) status = 'WEEK_OFF'; if (!status && day > now) continue; if (!status) status = day < now && r.autoAbsent ? 'ABSENT' : 'OPEN';
        const forgot = !!a?.punches?.length && !a.punches.at(-1).outAt && Date.now() - a.punches.at(-1).inAt.getTime() > OPEN_HOURS * 60 * MIN;
        all[day] = { status, shift: a?.shift ?? (plan && plan !== 'OFF' ? plan : null), inAt: a?.inAt ?? null, outAt: a?.outAt ?? null, workedMinutes: a?.workedMinutes ?? 0, lateMinutes: a?.lateMinutes ?? 0, earlyMinutes: a?.earlyMinutes ?? 0, forgot, byHand: !!a?.markedBy, note: a?.note ?? null, holiday: holiday.get(day) ?? null };
        if (day > now) continue; if (status === 'PRESENT') { t.present++; t.payDays++; } if (status === 'HALF_DAY') { t.halfDays++; t.payDays += 0.5; } if (status === 'ABSENT') t.absent++; if (status === 'LEAVE') { t.leave++; if (l?.kind === 'UNPAID') t.unpaidLeave++; else t.payDays++; } if (status === 'HOLIDAY') { t.holidays++; t.payDays++; } if (status === 'WEEK_OFF') { t.weekOff++; t.payDays++; } if (status === 'OPEN') t.open++; if (a?.lateMinutes) { t.late++; t.lateMinutes += a.lateMinutes; } t.workedMinutes += a?.workedMinutes ?? 0;
      }
      return { employeeId: String(e._id), number: e.employeeNumber, name: e.name, designation: e.designation, days: all, totals: t };
    });
  }
}

/** The register of a month, for the payroll. */
export const registerOf = async (month: string) => (await new AttendanceController().register({ month })).items;
