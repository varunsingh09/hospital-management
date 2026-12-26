/** How the hospital is organised: departments, wards and beds, services with prices, holidays. */
import { BadRequestException, Body, ConflictException, Controller, Delete, Get, HttpCode, NotFoundException, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Bool, Int, Nested, OneOf, PageQuery, Str, Strs } from '../common/fields.js';
import { sorted } from '../common/sorting.js';
import { today } from '../common/time.js';
import { audit, Caller, Can, IdParam, Me, Public, startsWith } from '../common/http.js';
import { Beds, BedStays, Departments, Holidays, out, Services, tx, Users, Wards } from '../models/index.js';

export { today };
export class OpenHours { @Int({ max: 6, description: '0 is Sunday' }) weekday: number; @Int({ max: 1439, description: 'Minutes since midnight: 540 is 9:00' }) fromMinute: number; @Int({ min: 1, max: 1440 }) toMinute: number; }
export function checkHours(hours?: OpenHours[]) {
  for (const [i, a] of (hours ?? []).entries()) {
    if (a.fromMinute >= a.toMinute) throw new BadRequestException('Closing time must be after opening time');
    if (hours!.slice(i + 1).some((b) => b.weekday === a.weekday && a.fromMinute < b.toMinute && b.fromMinute < a.toMinute)) throw new BadRequestException('Two opening times of the same day overlap');
  }
}
export async function bedCounts() {
  const open = (await Wards.find({ active: true }, '_id').lean()).map((w: any) => w._id); const rows: any[] = await Beds.aggregate([{ $match: { wardId: { $in: open } } }, { $group: { _id: '$status', n: { $sum: 1 } } }]);
  const n = (s: string) => rows.find((r) => r._id === s)?.n ?? 0; return { total: rows.reduce((a, r) => a + r.n, 0), available: n('AVAILABLE'), occupied: n('OCCUPIED') + n('RESERVED'), cleaning: n('CLEANING'), maintenance: n('MAINTENANCE') };
}
const ID = /^[0-9a-f]{24}$/; const KINDS = ['CLINICAL', 'DIAGNOSTIC', 'SUPPORT'];
class DepartmentParts {
  @Str({ optional: true, min: 0, max: 1000 }) description?: string; @Str({ optional: true, min: 0, max: 40 }) floor?: string; @Str({ optional: true, min: 0, max: 10 }) extension?: string; @Str({ optional: true, min: 0, max: 20 }) phone?: string; @Str({ optional: true, min: 0, max: 100, pattern: /^$|^[^@\s]+@[^@\s]+\.[^@\s]+$/ }) email?: string;
  @Str({ optional: true, min: 0, pattern: /^$|^[0-9a-f]{24}$/, description: 'Staff id of the head of department. Empty text: nobody' }) headId?: string; @Strs({ optional: true, description: 'Consulting or treatment rooms' }) rooms?: string[]; @Nested(() => OpenHours, true) hours?: OpenHours[];
}
class NewDepartment extends DepartmentParts { @Str({ pattern: /^[A-Z]{2,6}$/, example: 'CARD' }) code: string; @Str({ max: 80, example: 'Cardiology' }) name: string; @OneOf(KINDS) kind: string; }
class DepartmentChange extends DepartmentParts { @Str({ optional: true, max: 80 }) name?: string; @OneOf(KINDS, { optional: true }) kind?: string; @Bool({ optional: true }) active?: boolean; }
class TeamMember { @Str({ pattern: ID }) userId: string; }
const WARDS = ['GENERAL', 'SEMI_PRIVATE', 'PRIVATE', 'ICU', 'NICU', 'EMERGENCY', 'DAY_CARE']; const GENDER = ['ANY', 'FEMALE', 'MALE'];
class NewWard { @Str({ pattern: /^[A-Z0-9-]{1,10}$/, example: 'W2' }) code: string; @Str({ max: 80 }) name: string; @OneOf(WARDS) kind: string; @Int({ max: 100_000_000, description: 'Price of a bed for one day, in paise' }) dailyRatePaise: number; @Str({ optional: true, pattern: ID }) departmentId?: string; @Str({ optional: true, min: 0, max: 40 }) floor?: string; @OneOf(GENDER, { optional: true }) gender = 'ANY'; }
class WardChange { @Str({ optional: true, max: 80 }) name?: string; @OneOf(WARDS, { optional: true }) kind?: string; @Int({ optional: true, max: 100_000_000 }) dailyRatePaise?: number; @Str({ optional: true, min: 0, pattern: /^$|^[0-9a-f]{24}$/ }) departmentId?: string; @Str({ optional: true, min: 0, max: 40 }) floor?: string; @OneOf(GENDER, { optional: true }) gender?: string; @Bool({ optional: true }) active?: boolean; }
class NewBeds { @Int({ min: 1, max: 9999, description: 'First number', example: 201 }) from: number; @Int({ min: 1, max: 100, description: 'How many beds' }) count: number; @Str({ optional: true, min: 0, max: 6, pattern: /^[A-Z0-9-]*$/, description: 'Put before each number' }) prefix?: string; }
class BedChange { @OneOf(['AVAILABLE', 'CLEANING', 'MAINTENANCE']) status: string; }
const SERVICES = ['CONSULTATION', 'PROCEDURE', 'LAB', 'PACKAGE', 'OTHER'];
class NewService { @Str({ pattern: /^[A-Z0-9-]{2,15}$/, example: 'CONS-CARD' }) code: string; @Str({ max: 150 }) name: string; @OneOf(SERVICES) kind: string; @Int({ max: 1_000_000_000, description: 'In paise: 80000 is ₹800' }) pricePaise: number; @Int({ optional: true, max: 2800, description: 'GST in basis points: 1800 is 18%. 0: exempt' }) gstBps = 0; @Str({ optional: true, pattern: ID }) departmentId?: string; @Str({ optional: true, min: 0, max: 300 }) note?: string; }
class ServiceChange { @Str({ optional: true, max: 150 }) name?: string; @OneOf(SERVICES, { optional: true }) kind?: string; @Int({ optional: true, max: 1_000_000_000 }) pricePaise?: number; @Int({ optional: true, max: 2800 }) gstBps?: number; @Str({ optional: true, min: 0, pattern: /^$|^[0-9a-f]{24}$/ }) departmentId?: string; @Str({ optional: true, min: 0, max: 300 }) note?: string; @Bool({ optional: true }) active?: boolean; }
class ServiceSearch extends PageQuery { @Str({ optional: true, description: 'Part of the name, or start of the code' }) q?: string; @Str({ optional: true, pattern: ID }) departmentId?: string; @OneOf(['true', 'false'], { optional: true }) active?: string; }
class NewHoliday { @Str({ pattern: /^\d{4}-\d\d-\d\d$/, example: '2027-01-26' }) day: string; @Str({ max: 100, example: 'Republic Day' }) name: string; }

/** An empty text for an id means: take it away. */
function changes(b: object, ...ids: string[]) { const e = Object.entries(b).filter(([, v]) => v !== undefined); const gone = e.filter(([k, v]) => ids.includes(k) && v === ''); return { $set: Object.fromEntries(e.filter((x) => !gone.includes(x))), ...(gone.length ? { $unset: Object.fromEntries(gone.map(([k]) => [k, 1])) } : {}) }; }
/** What was, and what is now, for the audit log. */
const difference = (old: any, now: any, b: object) => { const keys = Object.keys(b).filter((k) => JSON.stringify(out(old[k] ?? null)) !== JSON.stringify(out(now[k] ?? null))); return { before: Object.fromEntries(keys.map((k) => [k, out(old[k] ?? null)])), after: Object.fromEntries(keys.map((k) => [k, out(now[k] ?? null)])) }; };
const PUBLIC = 'code name kind description floor phone hours';

@ApiTags('Departments and wards') @Controller()
export class FacilityController {
  // ---- Departments ----
  @Public() @Get('departments') @ApiOperation({ summary: 'Open departments' }) async departments() { return out(await Departments.find({ active: true }, PUBLIC).sort({ name: 1 }).lean()); }
  @ApiBearerAuth() @Can('departments.manage') @Get('departments/all') @ApiOperation({ summary: 'All departments, closed ones too, with head and size of the team' })
  async allDepartments() {
    const [list, team] = await Promise.all([Departments.find().sort({ active: -1, name: 1 }).lean() as any, Users.aggregate([{ $match: { departmentId: { $ne: null }, status: 'ACTIVE', role: { $ne: 'PATIENT' } } }, { $group: { _id: '$departmentId', n: { $sum: 1 } } }])]);
    const heads = new Map((await Users.find({ _id: { $in: list.map((d: any) => d.headId).filter(Boolean) } }, 'name').lean()).map((u: any) => [String(u._id), u.name])); const n = new Map(team.map((t: any) => [String(t._id), t.n]));
    return list.map((d: any) => ({ ...out(d), head: heads.get(String(d.headId)) ?? null, staff: n.get(String(d._id)) ?? 0 }));
  }
  @ApiBearerAuth() @Can('departments.manage') @Get('departments/:id') @ApiOperation({ summary: 'One department with its head, team, services and wards' })
  async department(@IdParam() id: string) {
    const d: any = await Departments.findById(id).lean(); if (!d) throw new NotFoundException('Department not found');
    const [head, staff, services, wards] = await Promise.all([d.headId ? Users.findById(d.headId, 'name role email mobile').lean() : null, Users.find({ departmentId: id, status: 'ACTIVE', role: { $ne: 'PATIENT' } }, 'name role email mobile').sort({ role: 1, name: 1 }).lean(), Services.find({ departmentId: id }).sort({ active: -1, name: 1 }).lean(), this.wardList({ departmentId: id })]);
    return { ...out(d), head: out(head), staff: out(staff), services: out(services), wards };
  }
  private async checkHead(id?: string) { if (id && !(await Users.exists({ _id: id, status: 'ACTIVE', role: { $ne: 'PATIENT' } }))) throw new BadRequestException('The head must be an active staff member'); }
  private async checkDepartment(id?: string) { if (id && !(await Departments.exists({ _id: id }))) throw new BadRequestException('Department not found'); }
  @ApiBearerAuth() @Can('departments.manage') @Post('departments') @ApiOperation({ summary: 'Add a department' })
  async addDepartment(@Me() me: Caller, @Body() b: NewDepartment) { checkHours(b.hours); await this.checkHead(b.headId); const { headId, ...rest } = b; const d = await Departments.create({ ...rest, ...(headId ? { headId } : {}) }); await audit(me, 'department.create', { targetId: d._id, data: b }); return out(d.toObject()); }
  @ApiBearerAuth() @Can('departments.manage') @Patch('departments/:id') @ApiOperation({ summary: 'Change or close a department' })
  async changeDepartment(@Me() me: Caller, @IdParam() id: string, @Body() b: DepartmentChange) {
    checkHours(b.hours); await this.checkHead(b.headId); const old = await Departments.findByIdAndUpdate(id, changes(b, 'headId')).lean(); if (!old) throw new NotFoundException('Department not found');
    const now = await Departments.findById(id).lean(); await audit(me, 'department.change', { targetId: id, data: difference(old, now, b) }); return out(now);
  }
  @ApiBearerAuth() @Can('departments.manage') @Post('departments/:id/staff') @HttpCode(204) @ApiOperation({ summary: 'Put a staff member into this department; it leaves the earlier one' })
  async join(@Me() me: Caller, @IdParam() id: string, @Body() b: TeamMember) { await this.checkDepartment(id); if (!(await Users.updateOne({ _id: b.userId, role: { $ne: 'PATIENT' } }, { departmentId: id })).matchedCount) throw new NotFoundException('Staff member not found'); await audit(me, 'department.staff_add', { targetId: b.userId, data: { departmentId: id } }); }
  @ApiBearerAuth() @Can('departments.manage') @Delete('departments/:id/staff/:userId') @HttpCode(204) @ApiOperation({ summary: 'Take a staff member out of this department. The login stays' })
  async leave(@Me() me: Caller, @IdParam() id: string, @IdParam('userId') userId: string) {
    if (!(await Users.updateOne({ _id: userId, departmentId: id }, { $unset: { departmentId: 1 } })).matchedCount) throw new NotFoundException('This person is not in the department');
    await Departments.updateOne({ _id: id, headId: userId }, { $unset: { headId: 1 } }); await audit(me, 'department.staff_remove', { targetId: userId, data: { departmentId: id } });
  }

  // ---- Wards and beds ----
  private async wardList(filter: object = {}) {
    const wards: any[] = await Wards.find(filter).sort({ active: -1, code: 1 }).lean(); const beds: any[] = await Beds.find({ wardId: { $in: wards.map((w) => w._id) } }, 'wardId number status').lean();
    beds.sort((a, b) => a.number.localeCompare(b.number, 'en', { numeric: true })); return wards.map((w) => ({ ...out(w), beds: beds.filter((b) => String(b.wardId) === String(w._id)).map((b) => ({ id: String(b._id), number: b.number, status: b.status })) }));
  }
  @ApiBearerAuth() @Can('admissions.read') @Get('wards') @ApiOperation({ summary: 'Wards with their beds' }) async wards() { return this.wardList(); }
  @ApiBearerAuth() @Can('beds.manage') @Post('wards') @ApiOperation({ summary: 'Add a ward' })
  async addWard(@Me() me: Caller, @Body() b: NewWard) { await this.checkDepartment(b.departmentId); const w = await Wards.create({ ...b }); await audit(me, 'ward.create', { targetId: w._id, data: b }); return { ...out(w.toObject()), beds: [] }; }
  @ApiBearerAuth() @Can('beds.manage') @Patch('wards/:id') @HttpCode(204) @ApiOperation({ summary: 'Change or close a ward. A ward with patients cannot be closed' })
  async changeWard(@Me() me: Caller, @IdParam() id: string, @Body() b: WardChange) {
    await this.checkDepartment(b.departmentId); if (b.active === false && (await Beds.exists({ wardId: id, status: { $in: ['OCCUPIED', 'RESERVED'] } }))) throw new ConflictException('There are patients or reservations in this ward');
    const old = await Wards.findByIdAndUpdate(id, changes(b, 'departmentId')).lean(); if (!old) throw new NotFoundException('Ward not found'); await audit(me, 'ward.change', { targetId: id, data: difference(old, await Wards.findById(id).lean(), b) });
  }
  @ApiBearerAuth() @Can('beds.manage') @Post('wards/:id/beds') @ApiOperation({ summary: 'Add beds with consecutive numbers' })
  async addBeds(@Me() me: Caller, @IdParam() id: string, @Body() b: NewBeds) {
    if (!(await Wards.exists({ _id: id }))) throw new NotFoundException('Ward not found'); const numbers = Array.from({ length: b.count }, (_, i) => `${b.prefix ?? ''}${b.from + i}`);
    const there = (await Beds.find({ wardId: id, number: { $in: numbers } }, 'number').lean()).map((x: any) => x.number); if (there.length) throw new ConflictException(`These beds exist already: ${there.slice(0, 5).join(', ')}`);
    const beds = await tx((s) => Beds.create(numbers.map((number) => ({ wardId: id, number })), { session: s, ordered: true })); await audit(me, 'bed.create', { targetId: id, data: { numbers } }); return beds.map((x: any) => ({ id: String(x._id), number: x.number, status: x.status }));
  }
  @ApiBearerAuth() @Can('beds.manage') @Patch('beds/:id') @HttpCode(204) @ApiOperation({ summary: 'Free, being cleaned or out of use. Not for a bed with a patient' })
  async changeBed(@Me() me: Caller, @IdParam() id: string, @Body() b: BedChange) {
    const old: any = await Beds.findOneAndUpdate({ _id: id, status: { $nin: ['OCCUPIED', 'RESERVED'] } }, { status: b.status }).lean(); // one step, so that an admission at the same moment wins or loses cleanly
    if (!old) { if (await Beds.exists({ _id: id })) throw new ConflictException('This bed is occupied or reserved'); throw new NotFoundException('Bed not found'); } await audit(me, 'bed.change', { targetId: id, data: { number: old.number, before: old.status, after: b.status } });
  }
  @ApiBearerAuth() @Can('beds.manage') @Delete('beds/:id') @HttpCode(204) @ApiOperation({ summary: 'Remove a bed that was entered by mistake. A bed that was ever used stays' })
  async removeBed(@Me() me: Caller, @IdParam() id: string) {
    if (await BedStays.exists({ bedId: id })) throw new ConflictException('This bed was used for patients. Set it to "out of use" instead'); const old: any = await Beds.findOneAndDelete({ _id: id, status: { $nin: ['OCCUPIED', 'RESERVED'] } }).lean();
    if (!old) throw new NotFoundException('Bed not found, or in use'); await audit(me, 'bed.remove', { targetId: id, data: { number: old.number, wardId: String(old.wardId) } });
  }

  // ---- Services and prices ----
  @ApiBearerAuth() @Can('services.manage') @Get('services') @ApiOperation({ summary: 'Services with prices' })
  async services(@Query() q: ServiceSearch) {
    const filter: any = { ...(q.departmentId ? { departmentId: q.departmentId } : {}), ...(q.active ? { active: q.active === 'true' } : {}) }; if (q.q) filter.$or = [{ code: startsWith(q.q.toUpperCase()) }, { name: new RegExp(startsWith(q.q).source.slice(1), 'i') }];
    const [items, total] = await Promise.all([sorted(Services, filter, q, { code: 'code', name: 'name', kind: 'kind', price: 'pricePaise', gst: 'gstBps', active: 'active' }, () => Services.find(filter).sort({ active: -1, name: 1 }).skip(q.offset).limit(q.limit).lean()), Services.countDocuments(filter)]); return { items: out(items), total };
  }
  @ApiBearerAuth() @Can('services.manage') @Post('services') @ApiOperation({ summary: 'Add a service' })
  async addService(@Me() me: Caller, @Body() b: NewService) { await this.checkDepartment(b.departmentId); const s = await Services.create({ ...b }); await audit(me, 'service.create', { targetId: s._id, data: b }); return out(s.toObject()); }
  @ApiBearerAuth() @Can('services.manage') @Patch('services/:id') @HttpCode(204) @ApiOperation({ summary: 'Change a service or its price. The audit log keeps the old price' })
  async changeService(@Me() me: Caller, @IdParam() id: string, @Body() b: ServiceChange) { await this.checkDepartment(b.departmentId); const old = await Services.findByIdAndUpdate(id, changes(b, 'departmentId')).lean(); if (!old) throw new NotFoundException('Service not found'); await audit(me, 'service.change', { targetId: id, data: difference(old, await Services.findById(id).lean(), b) }); }

  // ---- Holidays ----
  @Public() @Get('holidays') @ApiOperation({ summary: 'Holidays from the beginning of this year' }) async holidays() { return out(await Holidays.find({ day: { $gte: `${today().slice(0, 4)}-01-01` } }).sort({ day: 1 }).lean()); }
  @ApiBearerAuth() @Can('settings.manage') @Post('holidays') @ApiOperation({ summary: 'Add a holiday' })
  async addHoliday(@Me() me: Caller, @Body() b: NewHoliday) { const d = new Date(`${b.day}T00:00:00Z`); if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== b.day) throw new BadRequestException('This date does not exist'); const h = await Holidays.create({ ...b }); await audit(me, 'holiday.create', { targetId: h._id, data: b }); return out(h.toObject()); }
  @ApiBearerAuth() @Can('settings.manage') @Delete('holidays/:id') @HttpCode(204) @ApiOperation({ summary: 'Remove a holiday' })
  async removeHoliday(@Me() me: Caller, @IdParam() id: string) { const h: any = await Holidays.findByIdAndDelete(id).lean(); if (!h) throw new NotFoundException('Holiday not found'); await audit(me, 'holiday.remove', { targetId: id, data: { day: h.day, name: h.name } }); }
}
