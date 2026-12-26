/** Ambulances: vehicles, calls, trips and what they cost. */
import { BadRequestException, Body, ConflictException, Controller, Get, HttpCode, NotFoundException, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Bool, Int, Num, OneOf, PageQuery, Str, When } from '../common/fields.js';
import { sorted } from '../common/sorting.js';
import { audit, Caller, Can, IdParam, Me } from '../common/http.js';
import { changed } from '../common/live.js';
import { isDay, plusDays, start, today } from '../common/time.js';
import { Ambulances, AmbulanceTrips, numbered, out, Patients, tx } from '../models/index.js';
import { patientOr404 } from './access.js';
import { charge } from './billing.js';
const ID = /^[0-9a-f]{24}$/; const DAY = /^$|^\d{4}-\d\d-\d\d$/; const MOBILE = /^\+91[6-9]\d{9}$/; const MOBILE_OR_NONE = /^$|^\+91[6-9]\d{9}$/;
const KINDS = ['BASIC', 'ADVANCED', 'TRANSPORT', 'NEONATAL']; const PAPERS = ['insuranceUntil', 'fitnessUntil', 'pollutionUntil'] as const;
/** The next step from each state. */
const NEXT: Record<string, string[]> = { ASSIGNED: ['ON_THE_WAY', 'CANCELLED'], ON_THE_WAY: ['PATIENT_ON_BOARD', 'CANCELLED'], PATIENT_ON_BOARD: ['COMPLETED'], REQUESTED: ['CANCELLED'], COMPLETED: [], CANCELLED: [] };
class VehicleParts {
  @Str({ optional: true, min: 0, max: 100 }) driver?: string; @Str({ optional: true, min: 0, pattern: MOBILE_OR_NONE }) driverMobile?: string; @Str({ optional: true, min: 0, max: 500, description: 'What is on board' }) equipment?: string; @Str({ optional: true, min: 0, max: 300 }) note?: string;
  @Int({ optional: true, max: 100_000_000, description: 'Price of a trip, in paise' }) baseFarePaise?: number; @Int({ optional: true, max: 1000, description: 'Kilometres that the price of a trip includes' }) freeKm?: number; @Int({ optional: true, max: 10_000_000, description: 'Each further kilometre, in paise' }) perKmPaise?: number;
  @Str({ optional: true, min: 0, pattern: DAY }) insuranceUntil?: string; @Str({ optional: true, min: 0, pattern: DAY }) fitnessUntil?: string; @Str({ optional: true, min: 0, pattern: DAY }) pollutionUntil?: string;
}
class NewVehicle extends VehicleParts { @Str({ pattern: /^[A-Za-z0-9 -]{4,15}$/, example: 'KA01AB1234' }) plate: string; @Str({ max: 60 }) name: string; @OneOf(KINDS) kind: string; }
class VehicleChange extends VehicleParts { @Str({ optional: true, max: 60 }) name?: string; @OneOf(KINDS, { optional: true }) kind?: string; @Bool({ optional: true, description: 'In the workshop' }) outOfService?: boolean; @Bool({ optional: true, description: 'false: sold or no longer used' }) active?: boolean; }
class Crew { @Str({ optional: true, max: 100, description: 'Empty: the usual driver of the ambulance' }) driver?: string; @Str({ optional: true, pattern: MOBILE }) driverMobile?: string; @Str({ optional: true, max: 100, description: 'Nurse or technician who goes along' }) attendant?: string; }
class Assign extends Crew { @Str({ pattern: ID }) ambulanceId: string; }
class NewCall extends Crew {
  @OneOf(['PICKUP', 'DROP', 'TRANSFER'], { description: 'To the hospital, home, or to another hospital' }) kind: string; @Bool({ optional: true }) urgent?: boolean; @Str({ max: 100 }) callerName: string; @Str({ pattern: MOBILE, example: '+919812345678' }) callerMobile: string; @Str({ optional: true, pattern: ID }) patientId?: string; @Str({ optional: true, max: 100, description: 'If the patient is not registered yet' }) patientName?: string;
  @Str({ max: 300 }) pickup: string; @Str({ max: 300 }) destination: string; @When({ optional: true, description: 'Empty: now' }) plannedAt?: string; @Str({ optional: true, max: 500 }) reason?: string; @Str({ optional: true, pattern: ID, description: 'Send this ambulance at once' }) ambulanceId?: string;
}
class Step { @OneOf(['ON_THE_WAY', 'PATIENT_ON_BOARD', 'COMPLETED', 'CANCELLED']) status: string; @Num({ optional: true, min: 0, max: 3000, description: 'Needed at the end' }) km?: number; @Str({ optional: true, min: 3, max: 300, description: 'Why nothing is charged' }) freeReason?: string; @Str({ optional: true, min: 3, max: 300, description: 'Needed to cancel' }) reason?: string; }
class WhoIsIt { @Str({ pattern: ID }) patientId: string; }
class TripSearch extends PageQuery { @OneOf(['true', 'false'], { optional: true }) open?: string; @Str({ optional: true, pattern: /^\d{4}-\d\d-\d\d$/, description: 'Day of the call' }) day?: string; @Str({ optional: true, pattern: ID }) ambulanceId?: string; }
const checkDays = (b: VehicleParts) => { for (const k of PAPERS) if (b[k] && !isDay(b[k]!)) throw new BadRequestException('This date does not exist'); };
/** Empty text takes a value away. */
const update = (b: object) => { const e = Object.entries(b).filter(([, v]) => v !== undefined); const gone = e.filter(([, v]) => v === '').map(([k]) => [k, 1]); return { $set: Object.fromEntries(e.filter(([, v]) => v !== '')), ...(gone.length ? { $unset: Object.fromEntries(gone) } : {}) }; };
const fare = (a: any, km: number) => Math.round(a.baseFarePaise + Math.max(0, km - a.freeKm) * a.perKmPaise);
/** Papers that have run out or do so within 30 days. Trips are still possible: an emergency never waits for paperwork. */
const papers = (a: any) => PAPERS.filter((k) => a[k] && a[k] <= plusDays(today(), 30)).map((k) => ({ paper: k.replace('Until', ''), until: a[k], over: a[k] < today() }));
export const ambulanceAlerts = async () => { const [l, waiting] = await Promise.all([Ambulances.find({ active: true }, PAPERS.join(' ')).lean(), AmbulanceTrips.countDocuments({ status: 'REQUESTED', $or: [{ plannedAt: null }, { plannedAt: { $lt: new Date(Date.now() + 3_600_000) } }] })]); return { ambulancePapers: l.filter((a) => papers(a).length).length, ambulanceWaiting: waiting }; };

@ApiTags('Ambulance') @ApiBearerAuth() @Controller()
export class AmbulanceController {
  @Can('ambulance.read') @Get('ambulances') @ApiOperation({ summary: 'Ambulances, whether they are free, and papers that run out' })
  async vehicles() { const [l, busy]: any[] = await Promise.all([Ambulances.find().sort({ active: -1, name: 1 }).lean(), AmbulanceTrips.find({ busy: true }, 'number ambulanceId status').lean()]); return l.map((a: any) => { const trip = busy.find((t: any) => String(t.ambulanceId) === String(a._id)); return { ...out(a), state: !a.active ? 'CLOSED' : trip ? 'ON_TRIP' : a.outOfService ? 'OUT_OF_SERVICE' : 'FREE', trip: trip ? { id: String(trip._id), number: trip.number, status: trip.status } : null, papers: a.active ? papers(a) : [] }; }); }
  @Can('ambulance.fleet') @Post('ambulances') @ApiOperation({ summary: 'Add an ambulance' })
  async add(@Me() me: Caller, @Body() b: NewVehicle) { checkDays(b); const plate = b.plate.toUpperCase().replace(/[ -]/g, ''); try { const a = await Ambulances.create({ ...update(b).$set, plate }); await audit(me, 'ambulance.create', { targetId: a._id, data: { plate, name: b.name } }); changed('ambulance'); return out(a.toObject()); } catch (e: any) { throw e?.code === 11000 ? new ConflictException('This number plate is entered already') : e; } }
  @Can('ambulance.fleet') @Patch('ambulances/:id') @HttpCode(204) @ApiOperation({ summary: 'Change an ambulance, send it to the workshop or take it out for good' })
  async change(@Me() me: Caller, @IdParam() id: string, @Body() b: VehicleChange) { checkDays(b); if (b.active === false && (await AmbulanceTrips.exists({ ambulanceId: id, busy: true }))) throw new ConflictException('This ambulance is on a trip'); if (!(await Ambulances.findByIdAndUpdate(id, update(b)).lean())) throw new NotFoundException('Ambulance not found'); await audit(me, 'ambulance.change', { targetId: id, data: b }); changed('ambulance'); }

  @Can('ambulance.read') @Get('ambulance-trips') @ApiOperation({ summary: 'Calls and trips. Open ones: urgent first, then the oldest; otherwise the newest first' })
  async trips(@Query() q: TripSearch) {
    if (q.day && !isDay(q.day)) throw new BadRequestException('This date does not exist'); const f: any = { ...(q.open ? { open: q.open === 'true' } : {}), ...(q.ambulanceId ? { ambulanceId: q.ambulanceId } : {}), ...(q.day ? { createdAt: { $gte: start(q.day), $lt: start(plusDays(q.day, 1)) } } : {}) };
    const [l, total]: any[] = await Promise.all([sorted(AmbulanceTrips, f, q, { createdAt: 'createdAt', patient: { through: [[Patients, 'patientId']], field: 'name', otherwise: '$patientName' }, kind: 'kind', ambulance: { through: [[Ambulances, 'ambulanceId']], field: 'name' }, km: { value: '$km' }, price: { value: '$farePaise' }, status: 'status' }, () => AmbulanceTrips.find(f).sort(q.open === 'true' ? { urgent: -1, createdAt: 1 } : { createdAt: -1 }).skip(q.offset).limit(q.limit).lean()), AmbulanceTrips.countDocuments(f)]);
    const [a, p]: any[] = await Promise.all([Ambulances.find({ _id: { $in: l.map((t: any) => t.ambulanceId).filter(Boolean) } }, 'plate name').lean(), Patients.find({ _id: { $in: l.map((t: any) => t.patientId).filter(Boolean) } }, 'name uhid gender dateOfBirth').lean()]); const one = (list: any[], id: unknown) => { const x = list.find((y) => String(y._id) === String(id)); return x ? out(x) : null; };
    return { items: l.map((t: any) => ({ ...out(t), ambulance: one(a, t.ambulanceId), patient: one(p, t.patientId), next: NEXT[t.status] })), total };
  }
  @Can('ambulance.manage') @Post('ambulance-trips') @ApiOperation({ summary: 'Take a call; with `ambulanceId` that ambulance is sent at once' })
  async call(@Me() me: Caller, @Body() b: NewCall) {
    const { ambulanceId, driver, driverMobile, attendant, ...rest } = b; if (b.patientId) await patientOr404(b.patientId); if (b.plannedAt && new Date(b.plannedAt) < new Date(Date.now() - 3_600_000)) throw new BadRequestException('This time is over'); const crew = ambulanceId ? await this.crew({ ambulanceId, driver, driverMobile, attendant }) : {};
    const t = await this.oneTrip(() => tx(async (s) => { const [x] = await AmbulanceTrips.create([{ ...rest, ...crew, number: await numbered('AM', s), takenBy: me.id }], { session: s }); await audit(me, 'ambulance.call', { patientId: b.patientId, targetId: x._id, data: { number: x.number, kind: b.kind, ambulanceId } }, s); return x; })); changed('ambulance'); return out(t.toObject());
  }
  @Can('ambulance.manage') @Post('ambulance-trips/:id/assign') @HttpCode(204) @ApiOperation({ summary: 'Send an ambulance, or another one if the first breaks down' })
  async assign(@Me() me: Caller, @IdParam() id: string, @Body() b: Assign) {
    const crew = await this.crew(b); const t: any = await this.find(id); const again = t.status === 'ON_THE_WAY' ? { status: 'ASSIGNED', leftAt: null } : {};
    const r = await this.oneTrip(() => AmbulanceTrips.updateOne({ _id: id, status: { $in: ['REQUESTED', 'ASSIGNED', 'ON_THE_WAY'] } }, { ...crew, ...again })); if (!r.modifiedCount) throw new ConflictException('The patient is on board already, or the trip is over'); await audit(me, 'ambulance.assign', { patientId: t.patientId, targetId: id, data: { ...b, before: t.ambulanceId ? String(t.ambulanceId) : undefined } }); changed('ambulance');
  }
  @Can('ambulance.manage') @Post('ambulance-trips/:id/step') @ApiOperation({ summary: 'Next step. At the end the price is worked out and charged to the patient' })
  async step(@Me() me: Caller, @IdParam() id: string, @Body() b: Step) {
    const t: any = await this.find(id); if (!NEXT[t.status].includes(b.status)) throw new ConflictException('This is not possible in the present state'); if (b.status === 'CANCELLED' && !b.reason) throw new BadRequestException('Enter the reason'); if (b.status === 'COMPLETED' && b.km === undefined) throw new BadRequestException('Enter the kilometres');
    const now = new Date(); const a: any = b.status === 'COMPLETED' ? await Ambulances.findById(t.ambulanceId).lean() : null; const farePaise = a ? (b.freeReason ? 0 : fare(a, b.km!)) : undefined;
    const set: any = b.status === 'ON_THE_WAY' ? { leftAt: now } : b.status === 'PATIENT_ON_BOARD' ? { onBoardAt: now } : { endedAt: now, open: false, busy: false, ...(b.status === 'CANCELLED' ? { cancelReason: b.reason } : { km: b.km, farePaise, freeReason: b.freeReason }) };
    await tx(async (s) => { if (!(await AmbulanceTrips.updateOne({ _id: id, status: t.status, ambulanceId: t.ambulanceId ?? null }, { ...set, status: b.status }, { session: s, omitUndefined: true } as any)).modifiedCount) throw new ConflictException('Somebody else changed this trip in the meantime'); if (farePaise && t.patientId) await this.bill({ ...t, km: b.km, farePaise }, me, s); await audit(me, 'ambulance.step', { patientId: t.patientId, targetId: id, data: { ...b, farePaise } }, s); });
    changed('ambulance'); if (farePaise && t.patientId) changed('billing'); return { farePaise: farePaise ?? null, charged: !!farePaise && !!t.patientId };
  }
  @Can('ambulance.manage') @Post('ambulance-trips/:id/patient') @HttpCode(204) @ApiOperation({ summary: 'Say who it was, once the patient is registered. A finished trip is then charged' })
  async who(@Me() me: Caller, @IdParam() id: string, @Body() b: WhoIsIt) {
    await patientOr404(b.patientId); const t: any = await this.find(id); if (t.patientId) throw new ConflictException('The patient of this trip is entered already'); if (t.status === 'CANCELLED') throw new ConflictException('This trip was cancelled');
    await tx(async (s) => { const x: any = await AmbulanceTrips.findOneAndUpdate({ _id: id, patientId: null }, { patientId: b.patientId }, { session: s, returnDocument: 'after' }).lean(); if (!x) throw new ConflictException('The patient of this trip is entered already'); if (x.farePaise) await this.bill(x, me, s); await audit(me, 'ambulance.patient', { patientId: b.patientId, targetId: id }, s); }); changed('ambulance'); changed('billing');
  }

  private bill = (t: any, me: Caller, s: any) => charge({ patientId: t.patientId, kind: 'OTHER', description: `Ambulance ${t.number}, ${t.km} km`, unitPaise: t.farePaise, referenceId: t._id }, me.id, s);
  private async find(id: string) { const t = await AmbulanceTrips.findById(id).lean(); if (!t) throw new NotFoundException('Trip not found'); return t; }
  private async crew(b: Assign) { const a: any = await Ambulances.findOne({ _id: b.ambulanceId, active: true }).lean(); if (!a) throw new NotFoundException('Ambulance not found'); if (a.outOfService) throw new ConflictException('This ambulance is out of service'); return { ambulanceId: a._id, driver: b.driver ?? a.driver ?? null, driverMobile: b.driverMobile ?? (b.driver && b.driver !== a.driver ? null : a.driverMobile) ?? null, attendant: b.attendant ?? null, status: 'ASSIGNED', busy: true, assignedAt: new Date() }; }
  /** The unique index decides when two people send the same ambulance at the same moment. */
  private oneTrip = async <T>(f: () => Promise<T>) => { try { return await f(); } catch (e: any) { throw e?.code === 11000 && e.keyPattern?.ambulanceId ? new ConflictException('This ambulance is on another trip') : e; } };
}
