/** Visits of every kind with notes, vitals and prescriptions; admission, bed changes and discharge; the emergency department. */
import { BadRequestException, Body, ConflictException, Controller, ForbiddenException, Get, HttpCode, NotFoundException, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { randomUUID } from 'node:crypto';
import type { ClientSession } from 'mongoose';
import { conflicts } from '../common/allergy.js';
import { Int, Nested, Num, OneOf, PageQuery, Str } from '../common/fields.js';
import { sorted } from '../common/sorting.js';
import { audit, Caller, Can, IdParam, Me, PatientOnly } from '../common/http.js';
import { changed } from '../common/live.js';
import { dateText, isDay, start, today } from '../common/time.js';
import { Admissions, Appointments, BedStays, Beds, ClinicalRecords, Departments, Doctors, Encounters, GENDERS, MedicalSummaries, numbered, out, Patients, Prescriptions, tx, Users, Wards } from '../models/index.js';
import { mustWrite, openMedical, patientOr404 } from './access.js';
import { account, chargeBeds } from './billing.js';
import { notify, patientTarget } from './notifications.js';
import { register } from './patients.js';
import { stopAll } from './safety.js';

const ID = /^[0-9a-f]{24}$/; const DAY = /^\d{4}-\d\d-\d\d$/;
class Reason { @Str({ optional: true, min: 5, max: 300, description: 'Only in an emergency, when you are not in the care team' }) reason?: string; }
class Diagnosis { @Str({ max: 200 }) name: string; @Str({ optional: true, max: 20, description: 'ICD-10' }) code?: string; @OneOf(['PROVISIONAL', 'CONFIRMED']) certainty: string; }
class Text { @Str({ optional: true, min: 0, max: 3000 }) complaint?: string; @Str({ optional: true, min: 0, max: 5000 }) history?: string; @Str({ optional: true, min: 0, max: 5000 }) examination?: string; @Str({ optional: true, min: 0, max: 5000 }) advice?: string; @Str({ optional: true, min: 0, max: 8000 }) body?: string; }
const NOTES = ['CONSULTATION', 'PROGRESS_NOTE', 'OPERATION_NOTE', 'DISCHARGE_SUMMARY'];
class NoteParts { @Nested(() => Text) text?: Text; @Nested(() => Diagnosis, true) diagnoses?: Diagnosis[]; @Str({ optional: true, pattern: DAY }) followUpOn?: string; }
class Note extends NoteParts { @OneOf(NOTES) kind: string; }
class Correction extends NoteParts { @Int({ min: 1, description: 'The version you have seen' }) version: number; @Str({ min: 3, max: 300 }) changeReason: string; }
class VitalsIn {
  @Int({ optional: true, min: 30, max: 300 }) systolic?: number; @Int({ optional: true, min: 10, max: 200 }) diastolic?: number; @Int({ optional: true, min: 10, max: 300 }) pulse?: number; @Num({ optional: true, min: 25, max: 45 }) temperatureC?: number; @Int({ optional: true, min: 0, max: 100 }) spo2?: number; @Int({ optional: true, min: 2, max: 90 }) respiration?: number;
  @Num({ optional: true, min: 0.3, max: 400 }) weightKg?: number; @Num({ optional: true, min: 20, max: 250 }) heightCm?: number; @Int({ optional: true, min: 10, max: 1500 }) glucoseMgDl?: number; @Int({ optional: true, max: 10 }) painScore?: number;
}
class Nursing { @OneOf(['NURSING_NOTE', 'MEDICINE_GIVEN', 'INTAKE_OUTPUT']) kind: string; @Str({ min: 2, max: 3000 }) body: string; }
class Item { @Str({ max: 150 }) name: string; @Str({ optional: true, pattern: ID }) medicineId?: string; @Str({ optional: true, min: 0, max: 40 }) strength?: string; @Str({ optional: true, min: 0, max: 40 }) form?: string; @Str({ max: 60, example: '1 tablet' }) dose: string; @Str({ max: 60, example: '1-0-1' }) frequency: string; @Int({ optional: true, min: 1, max: 365 }) days?: number; @Int({ optional: true, max: 10_000 }) quantity?: number; @Str({ optional: true, min: 0, max: 300 }) instructions?: string; }
class NewPrescription { @Nested(() => Item, true) items: Item[]; @Str({ optional: true, min: 0, max: 2000 }) advice?: string; @Str({ optional: true, min: 10, max: 300, description: 'Why it is given although an allergy is recorded' }) allergyOverride?: string; }
class Finish { @Str({ optional: true, pattern: DAY }) followUpOn?: string; }
class Attendant { @Str({ optional: true, min: 0, max: 100 }) name?: string; @Str({ optional: true, min: 0, max: 40 }) relation?: string; @Str({ optional: true, pattern: /^\+91[6-9]\d{9}$/ }) mobile?: string; }
class NewAdmission { @Str({ pattern: ID }) patientId: string; @Str({ pattern: ID }) doctorId: string; @Str({ pattern: ID }) bedId: string; @Str({ min: 3, max: 1000 }) reason: string; @Str({ optional: true, pattern: DAY }) expectedDischargeOn?: string; @Nested(() => Attendant) attendant?: Attendant; @OneOf(['SELF', 'INSURANCE', 'GOVERNMENT_SCHEME', 'CORPORATE'], { optional: true }) payer = 'SELF'; @Str({ optional: true, pattern: ID, description: 'The emergency visit that led to it' }) emergencyId?: string; }
class MoveBed { @Str({ pattern: ID }) bedId: string; @Str({ min: 3, max: 300 }) reason: string; }
class Discharge { @OneOf(['RECOVERED', 'REFERRED', 'AGAINST_ADVICE', 'DECEASED']) kind: string; }
class AdmissionSearch extends PageQuery { @OneOf(['true'], { optional: true, description: 'Only those who are in the hospital now' }) open?: string; @OneOf(['ADMITTED', 'DISCHARGE_PLANNED', 'DISCHARGED'], { optional: true }) status?: string; @Str({ optional: true, pattern: ID }) wardId?: string; @Str({ optional: true, pattern: ID }) patientId?: string; }
const TRIAGE = ['RED', 'ORANGE', 'YELLOW', 'GREEN', 'BLUE'];
class NewEmergency {
  @OneOf(TRIAGE, { description: 'RED first: life in danger' }) triage: string; @Str({ min: 2, max: 1000 }) complaint: string; @Str({ optional: true, pattern: ID, description: 'If the patient is known' }) patientId?: string;
  @Str({ optional: true, min: 2, max: 100, description: 'Empty: unknown person' }) name?: string; @OneOf(GENDERS, { optional: true }) gender?: string; @Int({ optional: true, max: 130 }) ageYears?: number; @Str({ optional: true, pattern: /^\+91[6-9]\d{9}$/ }) mobile?: string;
}
class EmergencyChange { @OneOf(TRIAGE, { optional: true }) triage?: string; @Str({ optional: true, pattern: ID }) doctorId?: string; }
class EmergencyEnd { @OneOf(['DISCHARGED', 'REFERRED', 'LEFT', 'DECEASED']) outcome: string; }

const day = (d?: string) => { if (d === undefined) return undefined; if (!isDay(d)) throw new BadRequestException('This date does not exist'); return start(d); };
const encounter = async (id: string) => { const e: any = await Encounters.findById(id).lean(); if (!e) throw new NotFoundException('Visit not found'); return e; };
const mustBeOpen = (e: any) => { if (e.status !== 'OPEN') throw new ConflictException('This visit is closed. Add a correction to the existing note instead'); };
const doctorOf = async (me: Caller) => { const d: any = await Doctors.findOne({ userId: me.id }).lean(); if (!d) throw new BadRequestException('Your doctor profile is missing. An administrator creates it under Doctors'); return d; };
async function people(ids: unknown[]) { return new Map((await Users.find({ _id: { $in: ids } }, 'name').lean()).map((u: any) => [String(u._id), u.name as string])); }
async function doctorNames(ids: unknown[]) { const d: any[] = await Doctors.find({ _id: { $in: ids } }, 'userId').lean(); const n = await people(d.map((x) => x.userId)); return new Map(d.map((x) => [String(x._id), n.get(String(x.userId))])); }
/** The newest version of each note, with its number of versions. */
async function notesOf(filter: object) {
  const all: any[] = await ClinicalRecords.find(filter).sort({ createdAt: 1, version: 1 }).lean(); const n = await people(all.map((r) => r.authorId)); const latest = new Map<string, any>(); for (const r of all) latest.set(r.recordId, { ...out(r), author: n.get(String(r.authorId)) ?? '', firstWrittenAt: latest.get(r.recordId)?.firstWrittenAt ?? r.createdAt }); return [...latest.values()].reverse();
}
const allergiesOf = async (patientId: unknown) => ((await MedicalSummaries.findOne({ patientId }).sort({ version: -1 }).lean()) as any)?.allergies ?? [];

@ApiTags('Visits and records') @ApiBearerAuth() @Controller()
export class EncountersController {
  @Can('clinical.read') @Get('patients/:id/encounters') @ApiOperation({ summary: 'All visits of a patient with notes and prescriptions, newest first' })
  async history(@Me() me: Caller, @IdParam() id: string, @Query() q: Reason) {
    await openMedical(me, id, q.reason); const list: any[] = await Encounters.find({ patientId: id }).sort({ startedAt: -1 }).limit(100).lean(); const [n, notes, rx] = await Promise.all([doctorNames(list.map((e) => e.doctorId)), notesOf({ patientId: id }), Prescriptions.find({ patientId: id }).sort({ signedAt: -1 }).lean() as any]);
    return list.map((e) => ({ ...out(e), doctor: n.get(String(e.doctorId)) ?? null, notes: notes.filter((r) => r.encounterId === String(e._id)), prescriptions: out(rx.filter((p: any) => String(p.encounterId) === String(e._id))) }));
  }
  @Can('clinical.read') @Get('encounters/:id') @ApiOperation({ summary: 'One visit: patient, allergies, notes, vitals, prescriptions' })
  async one(@Me() me: Caller, @IdParam() id: string, @Query() q: Reason) {
    const e = await encounter(id); const p = await openMedical(me, e.patientId, q.reason); const [notes, rx, summary, n, a, dept]: any[] = await Promise.all([notesOf({ encounterId: id }), Prescriptions.find({ encounterId: id }).sort({ signedAt: -1 }).lean(), MedicalSummaries.findOne({ patientId: e.patientId }).sort({ version: -1 }).lean(), doctorNames([e.doctorId]), Admissions.findOne({ encounterId: id }).lean(), Departments.findById(e.departmentId, 'name').lean()]);
    return { ...out(e), doctor: n.get(String(e.doctorId)) ?? null, department: dept?.name ?? null, patient: { id: String(p._id), uhid: p.uhid, name: p.name, gender: p.gender, dateOfBirth: p.dateOfBirth, mobile: p.mobile, status: p.status }, summary: summary ? out(summary) : null, notes, prescriptions: out(rx), admissionId: a ? String(a._id) : null };
  }
  private async write(me: Caller, e: any, x: object, s?: ClientSession) { const [r] = await ClinicalRecords.create([{ recordId: randomUUID(), version: 1, patientId: e.patientId, encounterId: e._id, authorId: me.id, signedAt: new Date(), ...x }], { session: s }); return r; }
  @Can('clinical.write') @Post('encounters/:id/notes') @ApiOperation({ summary: 'Signed note, diagnosis or discharge summary' })
  async note(@Me() me: Caller, @IdParam() id: string, @Body() b: Note) {
    const e = await encounter(id); await mustWrite(me, e.patientId); mustBeOpen(e); if (!Object.values(b.text ?? {}).some((v) => v?.trim()) && !b.diagnoses?.length) throw new BadRequestException('The note is empty');
    const r = await this.write(me, e, { kind: b.kind, text: b.text, diagnoses: b.diagnoses, followUpOn: day(b.followUpOn) }); await audit(me, 'medical.note', { patientId: e.patientId, targetId: r._id, data: { kind: b.kind } }); return { ...out(r.toObject()), author: me.name };
  }
  @Can('clinical.write') @Put('records/:recordId') @ApiOperation({ summary: 'Correct my own note. The earlier version stays readable' })
  async correct(@Me() me: Caller, @IdParam('recordId', /^[0-9a-f-]{36}$/) recordId: string, @Body() b: Correction) {
    const old: any = await ClinicalRecords.findOne({ recordId }).sort({ version: -1 }).lean(); if (!old || !NOTES.includes(old.kind)) throw new NotFoundException('Note not found'); await mustWrite(me, old.patientId); if (String(old.authorId) !== me.id) throw new ForbiddenException('Only the author can correct a note. Write a new one instead'); if (old.version !== b.version) throw new ConflictException('This note was corrected in the meantime. Reload and try again');
    const { _id, createdAt, __v, ...rest } = old; const r = await ClinicalRecords.create({ ...rest, version: old.version + 1, text: b.text ?? old.text, diagnoses: b.diagnoses ?? old.diagnoses, followUpOn: b.followUpOn ? day(b.followUpOn) : old.followUpOn, changeReason: b.changeReason, signedAt: new Date() }); await audit(me, 'medical.note_correct', { patientId: old.patientId, targetId: r._id, data: { version: r.version } }); return { ...out(r.toObject()), author: me.name };
  }
  @Can('clinical.read') @Get('records/:recordId') @ApiOperation({ summary: 'All versions of a note' })
  async versions(@Me() me: Caller, @IdParam('recordId', /^[0-9a-f-]{36}$/) recordId: string) { const all: any[] = await ClinicalRecords.find({ recordId }).sort({ version: -1 }).lean(); if (!all.length) throw new NotFoundException('Note not found'); await openMedical(me, all[0].patientId); const n = await people(all.map((r) => r.authorId)); return all.map((r) => ({ ...out(r), author: n.get(String(r.authorId)) ?? '' })); }
  /** Vitals are measured before the doctor sees the patient, so writing them does not need the care team. Reading does. */
  @Can('nursing.write') @Post('encounters/:id/vitals') @ApiOperation({ summary: 'Vitals of an open visit' })
  async vitals(@Me() me: Caller, @IdParam() id: string, @Body() b: VitalsIn) { const e = await encounter(id); mustBeOpen(e); if (!Object.values(b).some((v) => v !== undefined)) throw new BadRequestException('Enter at least one value'); if (b.systolic && b.diastolic && b.systolic <= b.diastolic) throw new BadRequestException('The upper blood pressure must be higher than the lower one'); const r = await this.write(me, e, { kind: 'VITALS', vitals: { ...b, takenAt: new Date(), takenBy: me.id } }); await audit(me, 'medical.vitals', { patientId: e.patientId, targetId: r._id }); return { ...out(r.toObject()), author: me.name }; }
  @Can('nursing.write') @Post('encounters/:id/nursing') @ApiOperation({ summary: 'Nursing note, medicine given, intake and output' })
  async nursing(@Me() me: Caller, @IdParam() id: string, @Body() b: Nursing) { const e = await encounter(id); await mustWrite(me, e.patientId); mustBeOpen(e); const r = await this.write(me, e, { kind: b.kind, text: { body: b.body } }); await audit(me, 'medical.note', { patientId: e.patientId, targetId: r._id, data: { kind: b.kind } }); return { ...out(r.toObject()), author: me.name }; }

  @Can('prescriptions.write') @Post('encounters/:id/prescriptions') @ApiOperation({ summary: 'Prescribe. 409 with the allergies if one fits, unless allergyOverride says why' })
  async prescribe(@Me() me: Caller, @IdParam() id: string, @Body() b: NewPrescription) {
    const e = await encounter(id); await mustWrite(me, e.patientId); mustBeOpen(e); if (!b.items?.length) throw new BadRequestException('Add at least one medicine'); const d = await doctorOf(me); const allergies = await allergiesOf(e.patientId);
    const found = b.items.flatMap((i) => conflicts(i.name, allergies).map((a: any) => ({ medicine: i.name, substance: a.substance, severity: a.severity, reaction: a.reaction ?? null }))); if (found.length && !b.allergyOverride) throw new ConflictException({ message: 'This patient has a recorded allergy that fits', allergies: found });
    const r = await tx(async (s) => { const [r] = await Prescriptions.create([{ number: await numbered('RX', s), patientId: e.patientId, encounterId: id, doctorId: d._id, signedAt: new Date(), advice: b.advice, items: b.items, ...(found.length ? { allergyOverride: b.allergyOverride } : {}) }], { session: s }); await audit(me, found.length ? 'medical.prescribe_despite_allergy' : 'medical.prescribe', { patientId: e.patientId, targetId: r._id, data: found.length ? { reason: b.allergyOverride } : undefined }, s); return r; }); changed('prescriptions'); return out(r.toObject());
  }
  @Can('prescriptions.write') @Post('prescriptions/:id/cancel') @HttpCode(204) @ApiOperation({ summary: 'Cancel my prescription, as long as nothing was dispensed' })
  async stop(@Me() me: Caller, @IdParam() id: string) { const d = await doctorOf(me); const r: any = await Prescriptions.findOneAndUpdate({ _id: id, doctorId: d._id, status: 'ACTIVE' }, { status: 'CANCELLED' }).lean(); if (!r) throw new ConflictException('Only your own prescription, before anything was dispensed'); await audit(me, 'medical.prescription_cancel', { patientId: r.patientId, targetId: id }); changed('prescriptions'); }

  @Can('clinical.write') @Post('encounters/:id/finish') @HttpCode(204) @ApiOperation({ summary: 'End an outpatient visit' })
  async finish(@Me() me: Caller, @IdParam() id: string, @Body() b: Finish) {
    const e = await encounter(id); const p = await mustWrite(me, e.patientId); if (e.kind !== 'OPD') throw new BadRequestException('Use discharge for this visit'); mustBeOpen(e); if (!(await ClinicalRecords.exists({ encounterId: id, kind: 'CONSULTATION' }))) throw new BadRequestException('Write the consultation note first'); const on = day(b.followUpOn); if (b.followUpOn && b.followUpOn <= today()) throw new BadRequestException('The follow-up must be a coming day');
    await tx(async (s) => { if (!(await Encounters.updateOne({ _id: id, status: 'OPEN' }, { status: 'CLOSED', endedAt: new Date() }, { session: s })).modifiedCount) throw new ConflictException('This visit is closed already'); await Appointments.updateOne({ _id: e.appointmentId }, { status: 'COMPLETED', finishedAt: new Date() }, { session: s }); await audit(me, 'medical.visit_finish', { patientId: e.patientId, targetId: id }, s);
      if (on) await notify('FOLLOW_UP', [patientTarget(p)], { date: dateText(on) }, { session: s, sendAfter: new Date(Math.max(Date.now(), on.getTime() - 2 * 86_400_000 + 9 * 3_600_000)), referenceId: e._id }); }); changed('appointments', p.accountId);
  }
}

async function takeBed(bedId: string, admissionId: unknown, s: ClientSession) { const bed: any = await Beds.findOneAndUpdate({ _id: bedId, status: 'AVAILABLE' }, { status: 'OCCUPIED', currentAdmissionId: admissionId }, { session: s }).lean(); if (!bed) throw new ConflictException('This bed is no longer free'); const ward: any = await Wards.findOne({ _id: bed.wardId, active: true }).session(s).lean(); if (!ward) throw new ConflictException('This ward is closed'); return { bed, ward }; }
async function admissionView(list: any[]) {
  const [patients, n, stays] = await Promise.all([Patients.find({ _id: { $in: list.map((a) => a.patientId) } }, 'name uhid gender dateOfBirth mobile').lean() as any, doctorNames(list.map((a) => a.doctorId)), BedStays.find({ admissionId: { $in: list.map((a) => a._id) } }).sort({ from: 1 }).lean() as any]);
  const [beds, wards]: any[] = await Promise.all([Beds.find({ _id: { $in: stays.map((x: any) => x.bedId) } }, 'number').lean(), Wards.find({ _id: { $in: stays.map((x: any) => x.wardId) } }, 'name').lean()]); const bed = new Map(beds.map((b: any) => [String(b._id), b.number])); const ward = new Map(wards.map((w: any) => [String(w._id), w.name])); const p = new Map(patients.map((x: any) => [String(x._id), out(x)]));
  return list.map((a) => { const mine = stays.filter((x: any) => String(x.admissionId) === String(a._id)).map((x: any) => ({ bed: bed.get(String(x.bedId)), ward: ward.get(String(x.wardId)), from: x.from, to: x.to ?? null })); return { ...out(a), patient: p.get(String(a.patientId)), doctor: n.get(String(a.doctorId)) ?? '', stays: mine, bed: mine.find((x: any) => !x.to) ?? null }; });
}

@ApiTags('Admissions') @ApiBearerAuth() @Controller('admissions')
export class AdmissionsController {
  @Can('admissions.read') @Get() @ApiOperation({ summary: 'Inpatients' })
  async list(@Query() q: AdmissionSearch) {
    const filter: any = { ...(q.open ? { open: true } : {}), ...(q.status ? { status: q.status } : {}), ...(q.patientId ? { patientId: q.patientId } : {}) }; if (q.wardId) filter._id = { $in: (await BedStays.find({ wardId: q.wardId, open: true }, 'admissionId').lean()).map((x: any) => x.admissionId) };
    const [items, total] = await Promise.all([sorted(Admissions, filter, q, { number: 'number', patient: { through: [[Patients, 'patientId']], field: 'name' }, doctor: { through: [[Doctors, 'doctorId'], [Users, 'userId']], field: 'name' }, admittedAt: 'admittedAt', status: 'status' }, () => Admissions.find(filter).sort({ open: -1, admittedAt: -1 }).skip(q.offset).limit(q.limit).lean()), Admissions.countDocuments(filter)]); return { items: await admissionView(items), total };
  }
  private async get(id: string) { const a: any = await Admissions.findById(id).lean(); if (!a) throw new NotFoundException('Admission not found'); return a; }
  @Can('admissions.read') @Get(':id') @ApiOperation({ summary: 'One admission with all beds' }) async one(@IdParam() id: string) { return (await admissionView([await this.get(id)]))[0]; }
  @Can('admissions.write') @Post() @ApiOperation({ summary: 'Admit into a free bed' })
  async admit(@Me() me: Caller, @Body() b: NewAdmission) {
    const p = await patientOr404(b.patientId); if (p.status !== 'ACTIVE') throw new BadRequestException('This patient record is not active'); const d: any = await Doctors.findOne({ _id: b.doctorId, active: true }).lean(); if (!d) throw new BadRequestException('Doctor not found'); const until = day(b.expectedDischargeOn); if (b.expectedDischargeOn && b.expectedDischargeOn < today()) throw new BadRequestException('The expected discharge must not be in the past');
    const a = await tx(async (s) => {
      if (await Admissions.exists({ patientId: p._id, open: true }).session(s)) throw new ConflictException('This patient is admitted already'); const now = new Date();
      if (b.emergencyId && !(await Encounters.updateOne({ _id: b.emergencyId, patientId: p._id, kind: 'EMERGENCY', status: 'OPEN' }, { status: 'CLOSED', outcome: 'ADMITTED', endedAt: now }, { session: s })).modifiedCount) throw new ConflictException('The emergency visit is closed already');
      const number = await numbered('IP', s); const [e] = await Encounters.create([{ number: `${number}`, patientId: p._id, kind: 'IPD', departmentId: d.departmentId, doctorId: d._id, complaint: b.reason, startedAt: now }], { session: s });
      const [a] = await Admissions.create([{ number, patientId: p._id, encounterId: e._id, departmentId: d.departmentId, doctorId: d._id, admittedAt: now, expectedDischargeOn: until, reason: b.reason, attendant: b.attendant, payer: b.payer }], { session: s });
      const { bed, ward } = await takeBed(b.bedId, a._id, s); await BedStays.create([{ admissionId: a._id, bedId: bed._id, wardId: ward._id, from: now, dailyRatePaise: ward.dailyRatePaise, movedBy: me.id }], { session: s }); await Patients.updateOne({ _id: p._id }, { $addToSet: { careTeam: d.userId } }, { session: s });
      await audit(me, 'admission.create', { patientId: p._id, targetId: a._id, data: { number, bed: bed.number, ward: ward.name } }, s); await notify('ADMITTED', [patientTarget(p)], { number }, { session: s }); return a;
    }).catch((e) => { throw e?.code === 11000 ? new ConflictException('This patient or bed was just taken. Reload and try again') : e; }); changed('admissions'); return (await admissionView([a.toObject()]))[0];
  }
  @Can('admissions.write') @Post(':id/move') @HttpCode(200) @ApiOperation({ summary: 'Move to another free bed; the old one is marked for cleaning' })
  async move(@Me() me: Caller, @IdParam() id: string, @Body() b: MoveBed) {
    const a = await this.get(id); if (!a.open) throw new ConflictException('This patient is discharged');
    await tx(async (s) => { const now = new Date(); const old: any = await BedStays.findOneAndUpdate({ admissionId: id, open: true }, { open: false, to: now }, { session: s }).lean(); if (!old) throw new ConflictException('This patient is discharged'); const { bed, ward } = await takeBed(b.bedId, a._id, s); await Beds.updateOne({ _id: old.bedId }, { status: 'CLEANING', $unset: { currentAdmissionId: 1 } }, { session: s });
      await BedStays.create([{ admissionId: id, bedId: bed._id, wardId: ward._id, from: now, dailyRatePaise: ward.dailyRatePaise, movedBy: me.id }], { session: s }); await audit(me, 'admission.move', { patientId: a.patientId, targetId: id, data: { bed: bed.number, ward: ward.name, reason: b.reason } }, s); }); changed('admissions'); return (await admissionView([await this.get(id)]))[0];
  }
  @Can('admissions.write') @Post(':id/plan-discharge') @HttpCode(204) @ApiOperation({ summary: 'Tell everybody that the discharge is being prepared' }) async plan(@Me() me: Caller, @IdParam() id: string) { const a: any = await Admissions.findOneAndUpdate({ _id: id, status: 'ADMITTED' }, { status: 'DISCHARGE_PLANNED' }).lean(); if (!a) throw new ConflictException('The discharge is planned already'); await audit(me, 'admission.plan_discharge', { patientId: a.patientId, targetId: id }); changed('admissions'); }
  @Can('admissions.write') @Post(':id/discharge') @HttpCode(200) @ApiOperation({ summary: 'Discharge. Needs a signed discharge summary. Answers with what is still to be paid; an open bill does not stop it' })
  async discharge(@Me() me: Caller, @IdParam() id: string, @Body() b: Discharge) {
    const a = await this.get(id); if (!a.open) throw new ConflictException('This patient is discharged already'); if (!(await ClinicalRecords.exists({ encounterId: a.encounterId, kind: 'DISCHARGE_SUMMARY' }))) throw new BadRequestException('A doctor has to sign the discharge summary first'); // an open bill never keeps a patient in the hospital
    await tx(async (s) => { const now = new Date(); if (!(await Admissions.updateOne({ _id: id, open: true }, { status: 'DISCHARGED', open: false, dischargedAt: now, dischargeKind: b.kind }, { session: s })).modifiedCount) throw new ConflictException('This patient is discharged already'); const stay: any = await BedStays.findOneAndUpdate({ admissionId: id, open: true }, { open: false, to: now }, { session: s }).lean(); await Beds.updateOne({ _id: stay.bedId }, { status: 'CLEANING', $unset: { currentAdmissionId: 1 } }, { session: s }); await stopAll(id, me, now, s); await Encounters.updateOne({ _id: a.encounterId }, { status: 'CLOSED', endedAt: now, outcome: b.kind === 'DECEASED' ? 'DECEASED' : b.kind === 'REFERRED' ? 'REFERRED' : 'DISCHARGED' }, { session: s });
      if (b.kind === 'DECEASED') await Patients.updateOne({ _id: a.patientId }, { status: 'DECEASED', statusReason: `Admission ${a.number}` }, { session: s }); else await notify('DISCHARGED', [patientTarget(await Patients.findById(a.patientId).session(s).lean())], { number: a.number }, { session: s }); await audit(me, 'admission.discharge', { patientId: a.patientId, targetId: id, data: b }, s); }); await chargeBeds(await this.get(id), me.id); changed('admissions'); changed('billing'); return { balancePaise: (await account(String(a.patientId), me.id)).balancePaise };
  }
}

@ApiTags('Emergency') @ApiBearerAuth() @Controller('emergency')
export class EmergencyController {
  @Can('emergency.manage') @Get() @ApiOperation({ summary: 'Everybody in the emergency department, most urgent first' })
  async board() {
    const list: any[] = await Encounters.find({ kind: 'EMERGENCY', status: 'OPEN' }).lean(); const [p, n]: any[] = await Promise.all([Patients.find({ _id: { $in: list.map((e) => e.patientId) } }, 'name uhid gender dateOfBirth dobEstimated mobile').lean(), doctorNames(list.map((e) => e.doctorId))]); const patients = new Map(p.map((x: any) => [String(x._id), out(x)]));
    return list.sort((a, b) => TRIAGE.indexOf(a.triage) - TRIAGE.indexOf(b.triage) || a.startedAt - b.startedAt).map((e) => ({ ...out(e), patient: patients.get(String(e.patientId)), doctor: n.get(String(e.doctorId)) ?? null }));
  }
  @Can('emergency.manage') @Post() @ApiOperation({ summary: 'Receive a patient, known or unknown. Treatment never waits for papers' })
  async receive(@Me() me: Caller, @Body() b: NewEmergency) {
    const dept: any = await Departments.findOne({ code: 'EMER' }).lean() ?? await Departments.findOne({ active: true }).lean(); if (!dept) throw new BadRequestException('Create a department with the code EMER first'); if (b.patientId) await patientOr404(b.patientId); else if (!b.gender) throw new BadRequestException('Choose the gender, or OTHER if it is not known');
    const e = await tx(async (s) => { const id = b.patientId ?? (await register(s, me, { name: b.name ?? 'Unknown person', gender: b.gender!, ageYears: b.ageYears ?? 40, mobile: b.mobile }, { source: 'EMERGENCY', consent: false, method: 'VERBAL_WITNESSED' }))._id; if (await Encounters.exists({ patientId: id, kind: 'EMERGENCY', status: 'OPEN' }).session(s)) throw new ConflictException('This patient is in the emergency department already');
      const [e] = await Encounters.create([{ number: await numbered('EM', s), patientId: id, kind: 'EMERGENCY', departmentId: dept._id, triage: b.triage, complaint: b.complaint, startedAt: new Date() }], { session: s }); await audit(me, 'emergency.receive', { patientId: id, targetId: e._id, data: { triage: b.triage } }, s); return e; }); changed('emergency'); return out(e.toObject());
  }
  @Can('emergency.manage') @Patch(':id') @HttpCode(204) @ApiOperation({ summary: 'New urgency, or the doctor who takes over' })
  async change(@Me() me: Caller, @IdParam() id: string, @Body() b: EmergencyChange) { const d: any = b.doctorId && await Doctors.findOne({ _id: b.doctorId, active: true }).lean(); if (b.doctorId && !d) throw new BadRequestException('Doctor not found'); const e: any = await Encounters.findOneAndUpdate({ _id: id, kind: 'EMERGENCY', status: 'OPEN' }, { ...b }).lean(); if (!e) throw new NotFoundException('Not in the emergency department'); if (d) await Patients.updateOne({ _id: e.patientId }, { $addToSet: { careTeam: d.userId } }); await audit(me, 'emergency.change', { patientId: e.patientId, targetId: id, data: { ...b, before: e.triage } }); changed('emergency'); }
  @Can('emergency.manage') @Post(':id/finish') @HttpCode(204) @ApiOperation({ summary: 'End the visit. To admit the patient, use /admissions with emergencyId' })
  async finish(@Me() me: Caller, @IdParam() id: string, @Body() b: EmergencyEnd) {
    const e = await encounter(id); if (e.kind !== 'EMERGENCY') throw new NotFoundException('Not in the emergency department'); if (b.outcome !== 'LEFT' && !(await ClinicalRecords.exists({ encounterId: id, kind: { $in: NOTES } }))) throw new BadRequestException('A doctor has to write a note first'); if (!(await Encounters.updateOne({ _id: id, status: 'OPEN' }, { status: 'CLOSED', outcome: b.outcome, endedAt: new Date() })).modifiedCount) throw new ConflictException('This visit is closed already');
    if (b.outcome === 'DECEASED') await Patients.updateOne({ _id: e.patientId }, { status: 'DECEASED', statusReason: `Emergency ${e.number}` }); await audit(me, 'emergency.finish', { patientId: e.patientId, targetId: id, data: b }); changed('emergency');
  }
}

/** What patients may read in the app: signed prescriptions, visits and discharge summaries. Nursing notes and working notes are explained by the doctor. */
@ApiTags('Patient app') @ApiBearerAuth() @PatientOnly() @Controller('my/records')
export class MyRecordsController {
  @Get(':patientId') @ApiOperation({ summary: 'Medical summary, visits, prescriptions and discharge summaries of one family member' })
  async mine(@Me() me: Caller, @IdParam('patientId') id: string) {
    if (!(await Patients.exists({ _id: id, accountId: me.id, status: 'ACTIVE' }))) throw new NotFoundException('Patient not found'); await audit(me, 'medical.view', { patientId: id });
    const [summary, visits, rx, notes]: any[] = await Promise.all([MedicalSummaries.findOne({ patientId: id }).sort({ version: -1 }).lean(), Encounters.find({ patientId: id, status: { $ne: 'CANCELLED' } }, 'number kind startedAt endedAt status doctorId').sort({ startedAt: -1 }).limit(100).lean(), Prescriptions.find({ patientId: id, status: { $ne: 'CANCELLED' } }, 'number signedAt items advice doctorId encounterId').sort({ signedAt: -1 }).limit(100).lean(), notesOf({ patientId: id, kind: { $in: ['DISCHARGE_SUMMARY', 'CONSULTATION'] } })]); const n = await doctorNames([...visits, ...rx].map((x: any) => x.doctorId));
    return { summary: summary ? out({ bloodGroup: summary.bloodGroup, allergies: summary.allergies, conditions: summary.conditions, currentMedicines: summary.currentMedicines, updatedAt: summary.createdAt }) : null, visits: visits.map((v: any) => ({ ...out(v), doctor: n.get(String(v.doctorId)) ?? null, advice: notes.find((r: any) => r.encounterId === String(v._id) && r.kind === 'CONSULTATION')?.text?.advice ?? null, followUpOn: notes.find((r: any) => r.encounterId === String(v._id) && r.followUpOn)?.followUpOn ?? null })), prescriptions: rx.map((r: any) => ({ ...out(r), doctor: n.get(String(r.doctorId)) ?? null })), dischargeSummaries: notes.filter((r: any) => r.kind === 'DISCHARGE_SUMMARY') };
  }
}
