import { BadRequestException, Body, ConflictException, Controller, ForbiddenException, Get, HttpCode, NotFoundException, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ClientSession } from 'mongoose';
import { blindIndex, encrypt } from '../common/crypto.js';
import { Bool, Int, Nested, OneOf, PageQuery, Str, Strs, When } from '../common/fields.js';
import { sorted } from '../common/sorting.js';
import { audit, Caller, Can, IdParam, Me, PatientOnly, startsWith } from '../common/http.js';
import { mayOpen, mustWrite, openMedical } from './access.js';
import { notify, patientTarget, staffTarget } from './notifications.js';
import { AuditLogs, BLOOD_GROUPS, Consents, GENDERS, HospitalSettings, MedicalSummaries, nextNumber, out, Patients, Roles, rolesThatAre, tx, Users } from '../models/index.js';

const MOBILE = /^\+91[6-9][0-9]{9}$/; const DAY = /^\d{4}-\d\d-\d\d$/;
class Address { @Str({ optional: true, max: 300 }) line?: string; @Str({ optional: true, max: 80 }) city?: string; @Str({ optional: true, max: 80 }) state?: string; @Str({ optional: true, pattern: /^[1-9][0-9]{5}$/, example: '560001' }) pincode?: string; }
class Contact { @Str({ optional: true, max: 100 }) name?: string; @Str({ optional: true, max: 40 }) relation?: string; @Str({ optional: true, pattern: MOBILE }) mobile?: string; }
class Details {
  @Str({ min: 2, max: 100, example: 'Asha Rao' }) name: string;
  @OneOf(GENDERS) gender: string;
  @Str({ optional: true, pattern: DAY, example: '1988-04-12', description: 'Date of birth, or send ageYears' }) dateOfBirth?: string;
  @Int({ optional: true, max: 130, description: 'If the date of birth is not known' }) ageYears?: number;
  @Str({ optional: true, pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/ }) email?: string;
  @Nested(() => Address) address?: Address;
  @Nested(() => Contact) emergencyContact?: Contact;
}
class NewPatient extends Details {
  @Str({ pattern: MOBILE, example: '+919876543210' }) mobile: string;
  @Str({ optional: true, pattern: /^\d{14}$/, description: 'ABHA number, only if the patient wants to give it. Stored encrypted' }) abhaNumber?: string;
  @Bool({ description: 'The patient agreed to the privacy notice for treatment' }) consent: boolean;
  @OneOf(['SIGNED_FORM', 'VERBAL_WITNESSED'], { optional: true }) consentMethod = 'SIGNED_FORM';
  @OneOf(['FRONT_DESK', 'EMERGENCY'], { optional: true, description: 'EMERGENCY: consent can follow later' }) source = 'FRONT_DESK';
  @Bool({ optional: true, description: 'Register although a similar patient exists' }) confirmNew?: boolean;
}
class PatientChange {
  @Int({ description: 'The version you have seen; 409 if somebody changed the record since' }) version: number;
  @Str({ optional: true, min: 2, max: 100 }) name?: string; @OneOf(GENDERS, { optional: true }) gender?: string; @Str({ optional: true, pattern: DAY }) dateOfBirth?: string; @Str({ optional: true, pattern: MOBILE }) mobile?: string;
  @Str({ optional: true, pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/ }) email?: string; @Nested(() => Address) address?: Address; @Nested(() => Contact) emergencyContact?: Contact;
}
class Search extends PageQuery {
  @Str({ optional: true, description: 'Start of UHID, mobile number or any part of the name' }) q?: string;
  @OneOf(GENDERS, { optional: true }) gender?: string; @OneOf(['ACTIVE', 'INACTIVE', 'DECEASED'], { optional: true }) status?: string;
  @When({ optional: true, description: 'Registered from' }) from?: string; @When({ optional: true }) to?: string;
}
class StatusChange { @OneOf(['ACTIVE', 'INACTIVE', 'DECEASED']) status: string; @Str({ max: 300 }) reason: string; }
class CareTeam { @Strs({ description: 'Ids of doctors and nurses' }) userIds: string[]; }
class OwnConsent { @OneOf(['INSURANCE_SHARING', 'HEALTH_MESSAGES', 'RESEARCH']) purpose: string; @Bool() given: boolean; }
class NewConsent { @OneOf(['TREATMENT', 'APP_ACCESS', 'INSURANCE_SHARING', 'HEALTH_MESSAGES', 'RESEARCH']) purpose: string; @Bool() given: boolean; @OneOf(['SIGNED_FORM', 'VERBAL_WITNESSED']) method: string; @Str({ max: 100, description: 'Patient or guardian' }) givenBy: string; }
class Allergy { @Str({ max: 100 }) substance: string; @Str({ optional: true, max: 200 }) reaction?: string; @OneOf(['MILD', 'MODERATE', 'SEVERE']) severity: string; }
class Condition { @Str({ max: 150 }) name: string; @Str({ optional: true, max: 20 }) since?: string; }
class Summary {
  @Int({ description: 'The version you have seen; 0 for the first' }) version: number; @OneOf(BLOOD_GROUPS, { optional: true }) bloodGroup?: string;
  @Nested(() => Allergy, true) allergies: Allergy[] = []; @Nested(() => Condition, true) conditions: Condition[] = []; @Strs({ optional: true }) currentMedicines: string[] = []; @Str({ optional: true, min: 0, max: 2000 }) notes?: string;
}
class Reason { @Str({ optional: true, min: 5, max: 300, description: 'Only for an emergency, if you are not in the care team. It is recorded' }) reason?: string; }
class Claim { @Str({ example: 'HMS26-000001' }) uhid: string; @Str({ pattern: DAY }) dateOfBirth: string; @Str({ max: 40, example: 'Mother' }) relation: string; }
class OwnPatient extends Details { @Str({ max: 40, example: 'Self' }) relation: string; @Bool() consent: boolean; }

export const words = (name: string) => name.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
export const searchText = (p: { name: string; uhid: string; mobile?: string }) => [...new Set([...words(p.name), p.uhid.toLowerCase(), p.uhid.toLowerCase().split('-')[1].replace(/^0+/, ''), ...(p.mobile ? [p.mobile.slice(3)] : [])])];
function birth(d: { dateOfBirth?: string; ageYears?: number }) {
  if (d.dateOfBirth) {
    const at = new Date(`${d.dateOfBirth}T00:00:00Z`);
    if (Number.isNaN(at.getTime()) || at.toISOString().slice(0, 10) !== d.dateOfBirth || at > new Date() || at.getUTCFullYear() < 1890) throw new BadRequestException('This date of birth is not possible');
    return { dateOfBirth: at, dobEstimated: false };
  }
  if (d.ageYears === undefined) throw new BadRequestException('Enter the date of birth or the age');
  return { dateOfBirth: new Date(Date.UTC(new Date().getUTCFullYear() - d.ageYears, 0, 1)), dobEstimated: true };
}
const show = (p: any) => ({ ...out(p), version: p.__v, abhaLast4: p.abha?.last4 ?? null });
const LIST = 'uhid name gender dateOfBirth dobEstimated mobile status createdAt address.city';

/** Creates the record, its UHID and the consent together, or nothing at all. */
export async function register(s: ClientSession, me: Caller, b: Details & { mobile?: string; abhaNumber?: string }, x: { source: string; consent: boolean; method: string; accountId?: string; relation?: string }) {
  const settings: any = await HospitalSettings.findById('hospital').session(s).lean();
  const year = new Date(Date.now() + 5.5 * 3_600_000).getUTCFullYear() % 100;
  const uhid = `${settings.uhidPrefix}${year}-${String(await nextNumber(`uhid-${year}`, s)).padStart(6, '0')}`;
  const [p] = await Patients.create([{ uhid, name: b.name, gender: b.gender, ...birth(b), mobile: b.mobile, email: b.email, address: b.address, emergencyContact: b.emergencyContact, source: x.source, registeredBy: me.id, accountId: x.accountId, relation: x.relation, search: searchText({ ...b, uhid }),
    ...(b.abhaNumber ? { abha: { encrypted: encrypt(b.abhaNumber), hash: blindIndex(b.abhaNumber), last4: b.abhaNumber.slice(-4) } } : {}) }], { session: s });
  if (x.consent) await Consents.create([{ patientId: p._id, purpose: 'TREATMENT', given: true, noticeVersion: settings.consentNoticeVersion, method: x.method, givenBy: b.name, recordedBy: me.id }], { session: s });
  await audit(me, 'patient.register', { patientId: p._id, data: { uhid, source: x.source } }, s);
  if (x.consent) await notify('PATIENT_REGISTERED', [patientTarget(p)], {}, { session: s }); // without consent, as in an emergency, nobody is told that this person is here
  return p;
}

@ApiTags('Patients') @ApiBearerAuth() @Controller('patients')
export class PatientsController {
  @Can('patients.read') @Get() @ApiOperation({ summary: 'Find patients' })
  async list(@Query() q: Search) {
    const filter: any = { ...(q.gender ? { gender: q.gender } : {}), ...(q.status ? { status: q.status } : {}) };
    if (q.from || q.to) filter.createdAt = { ...(q.from ? { $gte: new Date(q.from) } : {}), ...(q.to ? { $lte: new Date(q.to) } : {}) };
    const text = q.q?.trim().toLowerCase();
    if (text) { const digits = text.replace(/^\+91|\s/g, ''); const parts = /^\d{4,}$/.test(digits) ? [digits] : /^[a-z]+\d\d-/.test(text) ? [text] : words(text); filter.$and = parts.map((w) => ({ search: startsWith(w) })); }
    const [items, total] = await Promise.all([sorted(Patients, filter, q, { uhid: 'uhid', name: 'name', age: { value: { $subtract: [0, { $toLong: '$dateOfBirth' }] } }, gender: 'gender', city: { value: '$address.city' }, createdAt: 'createdAt', status: 'status' }, () => Patients.find(filter, LIST).sort({ createdAt: -1, _id: -1 }).skip(q.offset).limit(q.limit).lean(), LIST), Patients.countDocuments(filter)]);
    return { items: out(items), total };
  }

  @Can('patients.write') @Post() @ApiOperation({ summary: 'Register a patient and assign the UHID. 409 with similar patients unless confirmNew is set' })
  async create(@Me() me: Caller, @Body() b: NewPatient) {
    if (!b.consent && b.source !== 'EMERGENCY') throw new BadRequestException('Registration needs the patient\'s consent. Only an emergency can go first');
    const born = birth(b);
    if (!b.confirmNew) {
      const similar = await Patients.find({ mobile: b.mobile, $or: [{ dateOfBirth: born.dateOfBirth }, { search: words(b.name)[0] }] }, LIST).limit(5).lean();
      if (similar.length) throw new ConflictException({ message: 'This patient may be registered already', similar: out(similar) });
    }
    return show((await tx((s) => register(s, me, b, { source: b.source, consent: b.consent, method: b.consentMethod }))).toObject());
  }

  private async find(id: string) { const p: any = await Patients.findById(id).lean(); if (!p) throw new NotFoundException('Patient not found'); return p; }

  @Can('patients.read') @Get(':id') @ApiOperation({ summary: 'Personal details, consent and care team. Opening is recorded' })
  async one(@Me() me: Caller, @IdParam() id: string) {
    const p = await this.find(id);
    const [consents, team] = await Promise.all([Consents.find({ patientId: id }).sort({ createdAt: -1 }).lean(), Users.find({ _id: { $in: p.careTeam } }, 'name role').lean()]);
    await audit(me, 'patient.view', { patientId: id });
    return { ...show(p), careTeam: out(team), consents: out(consents), mayOpenMedical: await mayOpen(me, p) };
  }

  @Can('patients.write') @Patch(':id') @ApiOperation({ summary: 'Change personal details; every change is kept in the audit log' })
  async change(@Me() me: Caller, @IdParam() id: string, @Body() b: PatientChange) {
    const { version, dateOfBirth, ...rest } = b;
    const set: any = { ...Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== undefined)), ...(dateOfBirth ? birth({ dateOfBirth }) : {}) };
    return tx(async (s) => {
      const old: any = await Patients.findById(id).session(s).lean();
      if (!old) throw new NotFoundException('Patient not found');
      if (old.__v !== version) throw new ConflictException('Somebody else changed this patient in the meantime. Reload and try again');
      const now = { ...old, ...set }; set.search = searchText(now);
      const p: any = await Patients.findOneAndUpdate({ _id: id, __v: version }, { $set: set, $inc: { __v: 1 } }, { returnDocument: 'after', session: s }).lean();
      const changed = Object.keys(set).filter((k) => k !== 'search' && JSON.stringify(out(old[k])) !== JSON.stringify(out(p[k])));
      await audit(me, 'patient.change', { patientId: id, data: { before: Object.fromEntries(changed.map((k) => [k, old[k] ?? null])), after: Object.fromEntries(changed.map((k) => [k, p[k]])) } }, s);
      const moved = ['mobile', 'email'].filter((k) => changed.includes(k) && old[k]);
      if (moved.length) await notify('PATIENT_CONTACT_CHANGED', [{ ...patientTarget(old), mobile: moved.includes('mobile') ? old.mobile : null, email: moved.includes('email') ? old.email : null }], {}, { session: s });
      return show(p);
    });
  }

  @Can('patients.status') @Post(':id/status') @HttpCode(204) @ApiOperation({ summary: 'Deactivate or restore. Patient records are never deleted here: the law asks to keep them' })
  async status(@Me() me: Caller, @IdParam() id: string, @Body() b: StatusChange) {
    if (!(await Patients.updateOne({ _id: id }, { status: b.status, statusReason: b.reason, $inc: { __v: 1 } })).matchedCount) throw new NotFoundException('Patient not found');
    await audit(me, 'patient.status', { patientId: id, data: b });
  }
  @Can('careteam.manage') @Put(':id/care-team') @HttpCode(204) @ApiOperation({ summary: 'Doctors and nurses who may open the medical part' })
  async team(@Me() me: Caller, @IdParam() id: string, @Body() b: CareTeam) {
    const ids = [...new Set(b.userIds)];
    if (ids.some((x) => !/^[0-9a-f]{24}$/.test(x)) || (await Users.countDocuments({ _id: { $in: ids }, role: { $in: await rolesThatAre('DOCTOR', 'NURSE') }, status: 'ACTIVE' })) !== ids.length) throw new BadRequestException('Only active doctors and nurses can be in the care team');
    const old: any = await Patients.findOneAndUpdate({ _id: id }, { careTeam: ids }).lean(); if (!old) throw new NotFoundException('Patient not found');
    await audit(me, 'patient.care_team', { patientId: id, data: b });
    const added = ids.filter((x) => x !== me.id && !old.careTeam.some((y: unknown) => String(y) === x));
    if (added.length) await notify('CARE_TEAM_ADDED', (await Users.find({ _id: { $in: added } }).lean()).map(staffTarget), { uhid: old.uhid }, { link: `/patients/${id}` });
  }
  @Can('patients.write') @Post(':id/consents') @ApiOperation({ summary: 'Record that consent was given or withdrawn' })
  async consent(@Me() me: Caller, @IdParam() id: string, @Body() b: NewConsent) {
    await this.find(id);
    const settings: any = await HospitalSettings.findById('hospital').lean();
    const c = await Consents.create({ ...b, patientId: id, noticeVersion: settings.consentNoticeVersion, recordedBy: me.id });
    await audit(me, 'patient.consent', { patientId: id, data: { purpose: b.purpose, given: b.given } });
    return out(c.toObject());
  }

  // ---- Medical part ----
  @Can('clinical.read') @Get(':id/medical') @ApiOperation({ summary: 'Blood group, allergies, conditions. Care team, or an emergency with a reason' })
  async medical(@Me() me: Caller, @IdParam() id: string, @Query() q: Reason) {
    await openMedical(me, id, q.reason);
    const versions: any[] = await MedicalSummaries.find({ patientId: id }).sort({ version: -1 }).limit(50).lean();
    const authors = new Map((await Users.find({ _id: { $in: versions.map((v) => v.authorId) } }, 'name').lean()).map((u: any) => [String(u._id), u.name]));
    const named = versions.map((v) => ({ ...out(v), author: authors.get(String(v.authorId)) ?? '' }));
    return { current: named[0] ?? null, earlier: named.slice(1) };
  }
  @Can('clinical.write') @Put(':id/medical') @ApiOperation({ summary: 'Save a new version; earlier ones stay readable' })
  async saveMedical(@Me() me: Caller, @IdParam() id: string, @Body() b: Summary) {
    await mustWrite(me, id);
    const latest: any = await MedicalSummaries.findOne({ patientId: id }).sort({ version: -1 }).lean();
    if ((latest?.version ?? 0) !== b.version) throw new ConflictException('Somebody else changed this record in the meantime. Reload and try again');
    const { version, ...rest } = b;
    const saved = await MedicalSummaries.create({ ...rest, patientId: id, version: version + 1, authorId: me.id }); // the unique index settles two writers at the same moment
    await audit(me, 'medical.write', { patientId: id, data: { version: version + 1 } });
    return { ...out(saved.toObject()), author: me.name };
  }
  @Can('audit.read') @Get(':id/access-log') @ApiOperation({ summary: 'Who opened or changed this record' })
  async log(@IdParam() id: string, @Query() q: PageQuery) {
    const rows = await sorted(AuditLogs, { patientId: id }, q, { createdAt: 'createdAt', actorRole: 'actorRole', action: 'action' }, () => AuditLogs.find({ patientId: id }).sort({ createdAt: -1 }).skip(q.offset).limit(q.limit).lean());
    const names = new Map((await Users.find({ _id: { $in: rows.map((r) => r.actorId) } }, 'name mobile').lean()).map((u: any) => [String(u._id), u.name ?? u.mobile]));
    return { items: rows.map((r) => ({ ...out(r), actor: names.get(String(r.actorId)) ?? '' })), total: await AuditLogs.countDocuments({ patientId: id }) };
  }
}

/** What the patient app uses. A login sees only profiles that belong to it. */
@ApiTags('Patient app') @ApiBearerAuth() @PatientOnly() @Controller('my/patients')
export class MyPatientsController {
  private async own(me: Caller, id: string) { const p: any = await Patients.findOne({ _id: id, accountId: me.id, status: 'ACTIVE' }).lean(); if (!p) throw new NotFoundException('Patient not found'); return p; }
  @Get(':id/consents') @ApiOperation({ summary: 'What I agreed to: the newest decision for each purpose' })
  async consents(@Me() me: Caller, @IdParam() id: string) { await this.own(me, id); const m = new Map<string, any>(); for (const c of await Consents.find({ patientId: id }).sort({ createdAt: -1, _id: -1 }).lean() as any[]) if (!m.has(c.purpose)) m.set(c.purpose, c); return [...m.values()].map((c) => ({ purpose: c.purpose, given: c.given, at: c.createdAt, noticeVersion: c.noticeVersion })); }
  @Post(':id/consents') @ApiOperation({ summary: 'Agree, or take it back. Consent to treatment is changed at the hospital' })
  async decide(@Me() me: Caller, @IdParam() id: string, @Body() b: OwnConsent) { const p = await this.own(me, id); const h: any = await HospitalSettings.findById('hospital').lean(); await Consents.create({ purpose: b.purpose, given: b.given, patientId: id, noticeVersion: h.consentNoticeVersion, method: 'APP', givenBy: p.relation === 'Self' ? p.name : `Login of ${p.name}`.slice(0, 100) }); await audit(me, 'patient.consent', { patientId: id, data: { purpose: b.purpose, given: b.given } }); return this.consents(me, id); }
  @Get(':id/access') @ApiOperation({ summary: 'Who opened the medical part of this record in the last year' })
  async access(@Me() me: Caller, @IdParam() id: string) { await this.own(me, id); const rows: any[] = await AuditLogs.find({ patientId: id, action: /^medical\./, actorId: { $ne: me.id }, createdAt: { $gt: new Date(Date.now() - 365 * 86_400_000) } }).sort({ createdAt: -1 }).limit(100).lean(); const u = new Map(((await Users.find({ _id: { $in: rows.map((r) => r.actorId) } }, 'name role').lean()) as any[]).map((x) => [String(x._id), x])); const names = new Map((await Roles.find({}, 'name').lean()).map((r: any) => [r._id, r.name])); const called = (code: string) => names.get(code) ?? code; return rows.map((r) => ({ name: u.get(String(r.actorId))?.name ?? '', role: u.get(String(r.actorId))?.role ?? r.actorRole, roleName: called(u.get(String(r.actorId))?.role ?? r.actorRole), emergency: r.action === 'medical.emergency_access', at: r.createdAt })); }
  @Get() @ApiOperation({ summary: 'My profile and those of my family' })
  async mine(@Me() me: Caller) { return (await Patients.find({ accountId: me.id, status: 'ACTIVE' }).sort({ createdAt: 1 }).lean()).map((p: any) => { const { registeredBy, careTeam, source, statusReason, ...rest } = show(p); return rest; }); }
  @Post() @ApiOperation({ summary: 'Register myself or a family member' })
  async add(@Me() me: Caller, @Body() b: OwnPatient) {
    if (!b.consent) throw new BadRequestException('Please agree to the privacy notice first');
    const u: any = await Users.findById(me.id).lean();
    const similar = await Patients.countDocuments({ mobile: u.mobile, dateOfBirth: birth(b).dateOfBirth, search: words(b.name)[0] });
    if (similar) throw new ConflictException('This person is registered with your mobile number already. Connect the record with its UHID instead');
    if ((await Patients.countDocuments({ accountId: me.id })) >= 12) throw new BadRequestException('At most 12 profiles per login');
    return show((await tx((s) => register(s, me, { ...b, mobile: u.mobile }, { source: 'APP', consent: true, method: 'APP', accountId: me.id, relation: b.relation }))).toObject());
  }
  @Post('claim') @HttpCode(200) @ApiOperation({ summary: 'Connect a record made at the front desk: UHID, date of birth and the same mobile number must match' })
  async claim(@Me() me: Caller, @Body() b: Claim) {
    if ((await AuditLogs.countDocuments({ actorId: me.id, action: 'patient.claim_failed', createdAt: { $gt: new Date(Date.now() - 3_600_000) } })) >= 5) throw new ForbiddenException('Too many tries. Please ask at the front desk');
    const u: any = await Users.findById(me.id).lean();
    const p: any = await Patients.findOneAndUpdate({ uhid: b.uhid.trim().toUpperCase(), mobile: u.mobile, ...birth(b), status: 'ACTIVE', accountId: null }, { accountId: me.id, relation: b.relation }, { returnDocument: 'after' }).lean();
    if (!p) { await audit(me, 'patient.claim_failed'); throw new NotFoundException('No record matches. Check UHID and date of birth, or ask at the front desk whether your mobile number is right'); }
    await audit(me, 'patient.claim', { patientId: p._id }); await notify('PATIENT_APP_CONNECTED', [patientTarget(p)]);
    return show(p);
  }
}
