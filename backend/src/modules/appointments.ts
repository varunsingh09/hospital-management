/** Doctors with their times, appointments, and the queue in front of each room. */
import { BadRequestException, Body, ConflictException, Controller, Delete, ForbiddenException, Get, HttpCode, NotFoundException, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { ClientSession } from 'mongoose';
import { Bool, Int, Nested, OneOf, PageQuery, Str, Strs } from '../common/fields.js';
import { sorted } from '../common/sorting.js';
import { audit, Caller, Can, IdParam, Me, PatientOnly, Public } from '../common/http.js';
import { changed } from '../common/live.js';
import { dateText, dayOf, isDay, plusDays, start, timeText, today, weekday } from '../common/time.js';
import { Appointments, Departments, Doctors, Encounters, Holidays, nextNumber, numbered, out, Patients, rolesThatAre, tx, Users } from '../models/index.js';
import { patientOr404 } from './access.js';
import { charge, uncharge } from './billing.js';
import { checkHours } from './facility.js';
import { notify, patientTarget, recall } from './notifications.js';

const ID = /^[0-9a-f]{24}$/; const DAY = /^\d{4}-\d\d-\d\d$/; const AHEAD = 90;
class Slot { @Int({ max: 6, description: '0 is Sunday' }) weekday: number; @Int({ max: 1439, description: 'Minutes since midnight' }) fromMinute: number; @Int({ min: 1, max: 1440 }) toMinute: number; @Str({ optional: true, min: 0, max: 40 }) room?: string; }
class DoctorParts {
  @Str({ optional: true, max: 150 }) council?: string; @Strs({ optional: true, description: 'Such as MBBS, MD' }) qualifications?: string[]; @Strs({ optional: true }) specialities?: string[]; @Strs({ optional: true }) languages?: string[]; @Int({ optional: true, max: 70 }) experienceYears?: number; @Str({ optional: true, min: 0, max: 3000 }) about?: string;
  @Int({ optional: true, max: 100_000_000, description: 'In paise' }) followUpFeePaise?: number; @Int({ optional: true, max: 90, description: 'Within so many days a visit counts as follow-up' }) followUpDays?: number; @Int({ optional: true, min: 5, max: 120 }) slotMinutes?: number; @Nested(() => Slot, true) schedule?: Slot[]; @Bool({ optional: true, description: 'Shown on the website and in the app' }) listed?: boolean;
}
class NewDoctor extends DoctorParts { @Str({ pattern: ID, description: 'A staff login with the role doctor' }) userId: string; @Str({ pattern: ID }) departmentId: string; @Str({ max: 60, description: 'Medical council registration' }) registrationNumber: string; @Int({ max: 100_000_000, description: 'In paise' }) consultationFeePaise: number; }
class DoctorChange extends DoctorParts { @Str({ optional: true, pattern: ID }) departmentId?: string; @Str({ optional: true, max: 60 }) registrationNumber?: string; @Int({ optional: true, max: 100_000_000 }) consultationFeePaise?: number; @Bool({ optional: true }) active?: boolean; }
class Leave { @Str({ pattern: DAY }) from: string; @Str({ pattern: DAY }) to: string; @Str({ optional: true, min: 0, max: 200 }) reason?: string; }
class DoctorSearch { @Str({ optional: true, pattern: ID }) departmentId?: string; @Str({ optional: true, description: 'Part of the name or a speciality' }) q?: string; }
class DayQuery { @Str({ pattern: DAY, description: 'Indian date' }) day: string; }
const STATES = ['BOOKED', 'CHECKED_IN', 'IN_CONSULTATION', 'COMPLETED', 'CANCELLED', 'NO_SHOW']; const KINDS = ['NEW', 'FOLLOW_UP'];
class AppointmentSearch extends PageQuery { @Str({ optional: true, pattern: DAY }) day?: string; @Str({ optional: true, pattern: ID }) doctorId?: string; @Str({ optional: true, pattern: ID }) patientId?: string; @OneOf(STATES, { optional: true }) status?: string; @OneOf(['true'], { optional: true, description: 'Only mine, for a doctor' }) mine?: string; }
class NewAppointment { @Str({ pattern: ID }) patientId: string; @Str({ pattern: ID }) doctorId: string; @Str({ description: 'Beginning of a free slot', example: '2027-01-04T09:00:00+05:30' }) startsAt: string; @OneOf(KINDS, { optional: true }) kind = 'NEW'; @Str({ optional: true, min: 0, max: 500 }) reason?: string; @OneOf(['FRONT_DESK', 'PHONE'], { optional: true }) source = 'FRONT_DESK'; }
class WalkIn { @Str({ pattern: ID }) patientId: string; @Str({ pattern: ID }) doctorId: string; @OneOf(KINDS, { optional: true }) kind = 'NEW'; @Str({ optional: true, min: 0, max: 500 }) reason?: string; }
class Move { @Str({ description: 'Beginning of a free slot' }) startsAt: string; }
class Cancel { @Str({ min: 3, max: 300 }) reason: string; }
class OwnAppointment { @Str({ pattern: ID }) patientId: string; @Str({ pattern: ID }) doctorId: string; @Str() startsAt: string; @Str({ optional: true, min: 0, max: 500 }) reason?: string; }

const open = { active: true }; const names = async (ids: unknown[]) => new Map((await Users.find({ _id: { $in: ids } }, 'name').lean()).map((u: any) => [String(u._id), u.name]));
async function doctorView(list: any[], all = false) {
  const [n, d] = await Promise.all([names(list.map((x) => x.userId)), Departments.find({ _id: { $in: list.map((x) => x.departmentId) } }, 'name').lean()]); const dept = new Map(d.map((x: any) => [String(x._id), x.name]));
  return list.map((x) => { const { leaves, userId, active, listed, registrationNumber, createdAt, updatedAt, ...rest } = out(x); return { ...rest, name: n.get(String(userId)) ?? '', department: dept.get(String(x.departmentId)) ?? '', registrationNumber, ...(all ? { userId, active, listed, leaves } : {}) }; });
}
/** Free times of a doctor on one day: the weekly schedule, without holidays, leave, taken and past times. */
export async function freeSlots(doctor: any, day: string, now = new Date()): Promise<{ startsAt: Date; room?: string; free: boolean }[]> {
  if (!isDay(day) || day < today() || day > plusDays(today(), AHEAD) || !doctor.active) return [];
  const at = start(day); if (doctor.leaves.some((l: any) => dayOf(l.from) <= day && day <= dayOf(l.to)) || (await Holidays.exists({ day }))) return [];
  const taken = new Set((await Appointments.find({ doctorId: doctor._id, open: true, startsAt: { $gte: at, $lt: start(plusDays(day, 1)) } }, 'startsAt').lean()).map((a: any) => a.startsAt.getTime())); const list = [];
  for (const s of doctor.schedule.filter((x: any) => x.weekday === weekday(day)).sort((a: any, b: any) => a.fromMinute - b.fromMinute)) for (let m = s.fromMinute; m + doctor.slotMinutes <= s.toMinute; m += doctor.slotMinutes) { const startsAt = new Date(at.getTime() + m * 60_000); if (startsAt > now) list.push({ startsAt, room: s.room, free: !taken.has(startsAt.getTime()) }); }
  return list;
}
const activeDoctor = async (id: string) => { const d: any = ID.test(id) && await Doctors.findOne({ _id: id, ...open }).lean(); if (!d) throw new NotFoundException('Doctor not found'); return d; };
const moment = async (a: any, s?: ClientSession) => { const d: any = await Doctors.findById(a.doctorId, 'userId').session(s ?? null).lean(); const u: any = await Users.findById(d.userId, 'name').session(s ?? null).lean(); return { date: dateText(a.startsAt), time: timeText(a.startsAt), doctor: u.name as string }; };
async function slotAt(doctor: any, startsAt: string) { const at = new Date(startsAt); const slot = !Number.isNaN(at.getTime()) && (await freeSlots(doctor, dayOf(at))).find((x) => x.startsAt.getTime() === at.getTime()); if (!slot) throw new BadRequestException('The doctor has no consulting time then'); if (!slot.free) throw new ConflictException('This time was just taken. Please choose another one'); return at; }
const taken = (e: any) => { throw e?.code === 11000 ? new ConflictException('This time was just taken. Please choose another one') : e; };
async function remind(a: any, p: any, s: ClientSession) { const at = new Date(a.startsAt.getTime() - 86_400_000); if (at > new Date()) await notify('APPOINTMENT_REMINDER', [patientTarget(p)], await moment(a, s), { session: s, sendAfter: at, referenceId: a._id, link: '/appointments' }); }
/** Books a slot. Two people may ask for the same one at the same moment: the unique index lets one of them win. */
async function book(me: Caller, p: any, doctor: any, x: { startsAt: string; kind: string; reason?: string; source: string }) {
  if (p.status !== 'ACTIVE') throw new BadRequestException('This patient record is not active'); const at = await slotAt(doctor, x.startsAt); const day = dayOf(at);
  if (await Appointments.exists({ patientId: p._id, doctorId: doctor._id, open: true, startsAt: { $gte: start(day), $lt: start(plusDays(day, 1)) } })) throw new ConflictException('This patient has an appointment with this doctor on that day already');
  const a = await tx(async (s) => {
    const [a] = await Appointments.create([{ patientId: p._id, doctorId: doctor._id, departmentId: doctor.departmentId, startsAt: at, endsAt: new Date(at.getTime() + doctor.slotMinutes * 60_000), kind: x.kind, reason: x.reason, source: x.source, bookedBy: me.id }], { session: s });
    await audit(me, 'appointment.book', { patientId: p._id, targetId: a._id }, s); await notify('APPOINTMENT_BOOKED', [patientTarget(p)], await moment(a, s), { session: s, referenceId: a._id, link: '/appointments' }); await remind(a, p, s); return a;
  }).catch(taken); changed('appointments', p.accountId); return a;
}
async function cancel(me: Caller, a: any, reason: string, status = 'CANCELLED') {
  await tx(async (s) => {
    if (!(await Appointments.updateOne({ _id: a._id, status: { $in: ['BOOKED', 'CHECKED_IN'] } }, { status, open: false, cancelReason: reason }, { session: s })).modifiedCount) throw new ConflictException('This appointment can no longer be cancelled');
    if (a.encounterId) { await Encounters.updateOne({ _id: a.encounterId }, { status: 'CANCELLED', endedAt: new Date() }, { session: s }); await uncharge('CONSULTATION', a._id, 'Appointment cancelled', s); } await recall(a._id, s); await audit(me, 'appointment.cancel', { patientId: a.patientId, targetId: a._id, data: { reason, status } }, s);
    if (status === 'CANCELLED' && a.startsAt > new Date()) await notify('APPOINTMENT_CANCELLED', [patientTarget(await Patients.findById(a.patientId).session(s).lean())], await moment(a, s), { session: s });
  }); changed('appointments');
}
async function view(list: any[]) {
  const [patients, doctors] = await Promise.all([Patients.find({ _id: { $in: list.map((a) => a.patientId) } }, 'name uhid gender dateOfBirth mobile').lean(), Doctors.find({ _id: { $in: list.map((a) => a.doctorId) } }, 'userId schedule').lean()]); const n = await names(doctors.map((d: any) => d.userId)); const p = new Map(patients.map((x: any) => [String(x._id), out(x)])); const d = new Map(doctors.map((x: any) => [String(x._id), n.get(String(x.userId))]));
  return list.map((a) => ({ ...out(a), patient: p.get(String(a.patientId)), doctor: d.get(String(a.doctorId)) }));
}

@ApiTags('Doctors') @Controller('doctors')
export class DoctorsController {
  @Public() @Get() @ApiOperation({ summary: 'Doctors for website and app' })
  async list(@Query() q: DoctorSearch) {
    let l = await doctorView(await Doctors.find({ ...open, listed: true, ...(q.departmentId ? { departmentId: q.departmentId } : {}) }).lean()); const t = q.q?.trim().toLowerCase(); if (t) l = l.filter((d) => [d.name, d.department, ...d.specialities].some((x: string) => x.toLowerCase().includes(t))); return l.sort((a, b) => a.name.localeCompare(b.name));
  }
  @ApiBearerAuth() @Can('doctors.manage') @Get('all') @ApiOperation({ summary: 'All doctors, also those who are not shown' }) async all() { return (await doctorView(await Doctors.find().lean(), true)).sort((a, b) => a.name.localeCompare(b.name)); }
  @Public() @Get(':id/slots') @ApiOperation({ summary: 'Times of a doctor on one day, free and taken' }) async slots(@IdParam() id: string, @Query() q: DayQuery) { return freeSlots(await activeDoctor(id), q.day); }
  private check(b: { schedule?: Slot[] }) { checkHours(b.schedule); }
  @ApiBearerAuth() @Can('doctors.manage') @Post() @ApiOperation({ summary: 'Doctor profile for a staff login' })
  async add(@Me() me: Caller, @Body() b: NewDoctor) {
    this.check(b); const u: any = await Users.findOne({ _id: b.userId, role: { $in: await rolesThatAre('DOCTOR') }, status: 'ACTIVE' }).lean(); if (!u) throw new BadRequestException('Choose an active staff login whose role works as doctor'); if (!(await Departments.exists({ _id: b.departmentId }))) throw new BadRequestException('Department not found');
    const slug = `${u.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${String(u._id).slice(-4)}`; const d = await Doctors.create({ ...b, slug }); await Users.updateOne({ _id: b.userId }, { departmentId: b.departmentId }); await audit(me, 'doctor.create', { targetId: d._id, data: b }); return (await doctorView([d.toObject()], true))[0];
  }
  @ApiBearerAuth() @Can('doctors.manage') @Patch(':id') @HttpCode(204) @ApiOperation({ summary: 'Change profile, fees or weekly times. Booked appointments stay' })
  async change(@Me() me: Caller, @IdParam() id: string, @Body() b: DoctorChange) { this.check(b); if (b.departmentId && !(await Departments.exists({ _id: b.departmentId }))) throw new BadRequestException('Department not found'); if (!(await Doctors.updateOne({ _id: id }, { ...b })).matchedCount) throw new NotFoundException('Doctor not found'); await audit(me, 'doctor.change', { targetId: id, data: b }); changed('doctors'); }
  @ApiBearerAuth() @Can('doctors.manage') @Post(':id/leaves') @ApiOperation({ summary: 'Leave. Answers with the appointments that are booked in this time' })
  async leave(@Me() me: Caller, @IdParam() id: string, @Body() b: Leave) {
    if (!isDay(b.from) || !isDay(b.to) || b.to < b.from || b.to > plusDays(b.from, 366)) throw new BadRequestException('Check the dates'); if (!(await Doctors.updateOne({ _id: id }, { $push: { leaves: { from: start(b.from), to: start(b.to), reason: b.reason } } })).matchedCount) throw new NotFoundException('Doctor not found');
    await audit(me, 'doctor.leave', { targetId: id, data: b }); return { appointments: await view(await Appointments.find({ doctorId: id, status: 'BOOKED', startsAt: { $gte: start(b.from), $lt: start(plusDays(b.to, 1)) } }).sort({ startsAt: 1 }).lean()) };
  }
  @ApiBearerAuth() @Can('doctors.manage') @Delete(':id/leaves/:from') @HttpCode(204) @ApiOperation({ summary: 'Take a leave back; from is its first day' })
  async back(@Me() me: Caller, @IdParam() id: string, @IdParam('from', DAY) from: string) { if (!isDay(from) || !(await Doctors.updateOne({ _id: id, 'leaves.from': start(from) }, { $pull: { leaves: { from: start(from) } } })).modifiedCount) throw new NotFoundException('No leave begins on this day'); await audit(me, 'doctor.leave_back', { targetId: id, data: { from } }); }
}

@ApiTags('Appointments') @ApiBearerAuth() @Controller('appointments')
export class AppointmentsController {
  @Can('appointments.read') @Get() @ApiOperation({ summary: 'Appointments, by time' })
  async list(@Me() me: Caller, @Query() q: AppointmentSearch) {
    if (q.day && !isDay(q.day)) throw new BadRequestException('This date does not exist'); const filter: any = { ...(q.doctorId ? { doctorId: q.doctorId } : {}), ...(q.patientId ? { patientId: q.patientId } : {}), ...(q.status ? { status: q.status } : {}), ...(q.day ? { startsAt: { $gte: start(q.day), $lt: start(plusDays(q.day, 1)) } } : {}) };
    if (q.mine) filter.doctorId = ((await Doctors.findOne({ userId: me.id }, '_id').lean()) as any)?._id ?? null;
    const [items, total] = await Promise.all([sorted(Appointments, filter, q, { token: { value: '$token' }, startsAt: 'startsAt', patient: { through: [[Patients, 'patientId']], field: 'name' }, doctor: { through: [[Doctors, 'doctorId'], [Users, 'userId']], field: 'name' }, kind: 'kind', status: 'status' }, () => Appointments.find(filter).sort({ startsAt: q.patientId ? -1 : 1 }).skip(q.offset).limit(q.limit).lean()), Appointments.countDocuments(filter)]); return { items: await view(items), total };
  }
  @Can('appointments.write') @Post() @ApiOperation({ summary: 'Book a free time' }) async add(@Me() me: Caller, @Body() b: NewAppointment) { return (await view([(await book(me, await patientOr404(b.patientId), await activeDoctor(b.doctorId), b)).toObject()]))[0]; }
  private async one(id: string) { const a: any = await Appointments.findById(id).lean(); if (!a) throw new NotFoundException('Appointment not found'); return a; }
  /** Arrived: gets the next token of this doctor for today, and a visit in the record. */
  private async arrive(me: Caller, a: any, s: ClientSession) {
    const token = await nextNumber(`token-${a.doctorId}-${today()}`, s); const [e] = await Encounters.create([{ number: await numbered('OP', s), patientId: a.patientId, kind: 'OPD', departmentId: a.departmentId, doctorId: a.doctorId, appointmentId: a._id, complaint: a.reason, startedAt: new Date() }], { session: s });
    const done = await Appointments.findOneAndUpdate({ _id: a._id, status: 'BOOKED' }, { status: 'CHECKED_IN', token, checkedInAt: new Date(), encounterId: e._id }, { session: s, returnDocument: 'after' }).lean(); if (!done) throw new ConflictException('This patient is checked in already, or the appointment is closed');
    const d: any = await Doctors.findById(a.doctorId, 'userId').session(s).lean(); await Patients.updateOne({ _id: a.patientId }, { $addToSet: { careTeam: d.userId } }, { session: s }); await recall(a._id, s); const fee: any = await Doctors.findById(a.doctorId, 'consultationFeePaise followUpFeePaise').session(s).lean(); const doctor = (await moment(a, s)).doctor; await charge({ patientId: a.patientId, encounterId: e._id, kind: 'CONSULTATION', description: `${a.kind === 'FOLLOW_UP' ? 'Follow-up' : 'Consultation'}, ${doctor}`, unitPaise: a.kind === 'FOLLOW_UP' ? fee.followUpFeePaise ?? fee.consultationFeePaise : fee.consultationFeePaise, referenceId: a._id }, me.id, s); await audit(me, 'appointment.check_in', { patientId: a.patientId, targetId: a._id, data: { token } }, s); return done;
  }
  @Can('appointments.write') @Post('walk-in') @ApiOperation({ summary: 'Patient without appointment: straight into the queue' })
  async walkIn(@Me() me: Caller, @Body() b: WalkIn) {
    const [p, d] = [await patientOr404(b.patientId), await activeDoctor(b.doctorId)]; if (p.status !== 'ACTIVE') throw new BadRequestException('This patient record is not active'); const now = new Date();
    if (await Appointments.exists({ patientId: b.patientId, doctorId: b.doctorId, open: true, status: { $in: ['BOOKED', 'CHECKED_IN', 'IN_CONSULTATION'] }, startsAt: { $gte: start(today()), $lt: start(plusDays(today(), 1)) } })) throw new ConflictException('This patient has an appointment with this doctor today already');
    const a = await tx(async (s) => { const [x] = await Appointments.create([{ patientId: b.patientId, doctorId: b.doctorId, departmentId: d.departmentId, startsAt: now, endsAt: new Date(now.getTime() + d.slotMinutes * 60_000), kind: b.kind, reason: b.reason, source: 'FRONT_DESK', bookedBy: me.id }], { session: s }); return this.arrive(me, x, s); }).catch(taken); changed('appointments'); return (await view([a]))[0];
  }
  @Can('appointments.write') @Post(':id/check-in') @HttpCode(200) @ApiOperation({ summary: 'The patient has arrived: gets a token' })
  async checkIn(@Me() me: Caller, @IdParam() id: string) { const a = await this.one(id); if (dayOf(a.startsAt) !== today()) throw new BadRequestException('Check-in is possible on the day of the appointment'); const r = await tx((s) => this.arrive(me, a, s)); changed('appointments'); return (await view([r]))[0]; }
  @Can('appointments.write') @Post(':id/move') @HttpCode(200) @ApiOperation({ summary: 'Another time with the same doctor' })
  async move(@Me() me: Caller, @IdParam() id: string, @Body() b: Move) {
    const a = await this.one(id); if (a.status !== 'BOOKED') throw new ConflictException('Only a booked appointment can be moved'); const doctor = await activeDoctor(String(a.doctorId)); const at = await slotAt(doctor, b.startsAt);
    const r = await tx(async (s) => { const n: any = await Appointments.findOneAndUpdate({ _id: id, status: 'BOOKED' }, { startsAt: at, endsAt: new Date(at.getTime() + doctor.slotMinutes * 60_000) }, { session: s, returnDocument: 'after' }).lean(); if (!n) throw new ConflictException('Only a booked appointment can be moved'); const p: any = await Patients.findById(a.patientId).session(s).lean(); await recall(a._id, s); await notify('APPOINTMENT_MOVED', [patientTarget(p)], await moment(n, s), { session: s, referenceId: n._id, link: '/appointments' }); await remind(n, p, s); await audit(me, 'appointment.move', { patientId: a.patientId, targetId: id, data: { from: a.startsAt, to: at } }, s); return n; }).catch(taken); changed('appointments'); return (await view([r]))[0];
  }
  @Can('appointments.write') @Post(':id/cancel') @HttpCode(204) @ApiOperation({ summary: 'Cancel; the patient is told' }) async cancel(@Me() me: Caller, @IdParam() id: string, @Body() b: Cancel) { await cancel(me, await this.one(id), b.reason); }
  @Can('appointments.write') @Post(':id/no-show') @HttpCode(204) @ApiOperation({ summary: 'The patient did not come' }) async missed(@Me() me: Caller, @IdParam() id: string) { const a = await this.one(id); if (a.startsAt > new Date()) throw new BadRequestException('The appointment is still to come'); if (a.status !== 'BOOKED') throw new ConflictException('This patient has arrived, or the appointment is closed'); await cancel(me, a, 'Did not come', 'NO_SHOW'); }
  @Can('clinical.write') @Post(':id/start') @HttpCode(200) @ApiOperation({ summary: 'Call the patient in. Only the doctor of this appointment' })
  async begin(@Me() me: Caller, @IdParam() id: string) {
    const a = await this.one(id); if (!(await Doctors.exists({ _id: a.doctorId, userId: me.id }))) throw new ForbiddenException('This is the appointment of another doctor'); if (a.status === 'IN_CONSULTATION') return { encounterId: String(a.encounterId) };
    const n = await Appointments.findOneAndUpdate({ _id: id, status: 'CHECKED_IN' }, { status: 'IN_CONSULTATION', startedAt: new Date() }).lean(); if (!n) throw new ConflictException('The patient is not checked in'); await audit(me, 'appointment.start', { patientId: a.patientId, targetId: id }); changed('appointments'); return { encounterId: String(a.encounterId) };
  }
}

/** For the screen in the waiting room: tokens only, never a name. */
@ApiTags('Appointments') @Controller('queue')
export class QueueController {
  @Public() @Get('display') @ApiOperation({ summary: 'Token of each doctor today, for the screen in the waiting room' })
  async display() {
    const list: any[] = await Appointments.find({ startsAt: { $gte: start(today()), $lt: start(plusDays(today(), 1)) }, status: { $in: ['CHECKED_IN', 'IN_CONSULTATION'] } }, 'doctorId token status').sort({ token: 1 }).lean(); const doctors = await doctorView(await Doctors.find({ _id: { $in: [...new Set(list.map((a) => String(a.doctorId)))] } }).lean());
    return doctors.map((d) => ({ doctor: d.name, department: d.department, room: d.schedule.find((s: any) => s.weekday === weekday(today()))?.room ?? null, now: list.find((a) => String(a.doctorId) === d.id && a.status === 'IN_CONSULTATION')?.token ?? null, next: list.filter((a) => String(a.doctorId) === d.id && a.status === 'CHECKED_IN').map((a) => a.token).slice(0, 5) }));
  }
}

@ApiTags('Patient app') @ApiBearerAuth() @PatientOnly() @Controller('my/appointments')
export class MyAppointmentsController {
  private mine = async (me: Caller) => (await Patients.find({ accountId: me.id }, '_id').lean()).map((p: any) => p._id);
  @Get() @ApiOperation({ summary: 'Appointments of my family, newest first' })
  async list(@Me() me: Caller) { return (await view(await Appointments.find({ patientId: { $in: await this.mine(me) } }).sort({ startsAt: -1 }).limit(100).lean())).map(({ bookedBy, invoiceId, ...a }) => a); }
  @Post() @ApiOperation({ summary: 'Book for me or a family member' })
  async add(@Me() me: Caller, @Body() b: OwnAppointment) {
    const p: any = await Patients.findOne({ _id: b.patientId, accountId: me.id }).lean(); if (!p) throw new NotFoundException('Patient not found'); if ((await Appointments.countDocuments({ patientId: { $in: await this.mine(me) }, status: 'BOOKED', startsAt: { $gt: new Date() } })) >= 6) throw new BadRequestException('At most 6 coming appointments. Please call for more'); const d = await activeDoctor(b.doctorId); if (!d.listed) throw new NotFoundException('Doctor not found');
    return (await view([(await book(me, p, d, { startsAt: b.startsAt, reason: b.reason, kind: 'NEW', source: 'APP' })).toObject()]))[0];
  }
  @Post(':id/cancel') @HttpCode(204) @ApiOperation({ summary: 'Cancel, up to 2 hours before' })
  async cancel(@Me() me: Caller, @IdParam() id: string) { const a: any = await Appointments.findOne({ _id: id, patientId: { $in: await this.mine(me) } }).lean(); if (!a) throw new NotFoundException('Appointment not found'); if (a.startsAt.getTime() - Date.now() < 7_200_000) throw new BadRequestException('Less than 2 hours before, please call the hospital'); await cancel(me, a, 'Cancelled in the app'); }
}
