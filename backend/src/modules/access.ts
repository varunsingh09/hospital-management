/** Who may open the medical part of a patient: one rule for every module. */
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { audit, Caller } from '../common/http.js';
import { Admissions, BedStays, Patients, Users, Wards } from '../models/index.js';
import { holdersOf, notify } from './notifications.js';

export async function patientOr404(id: unknown): Promise<any> { const p: any = await Patients.findById(id).lean(); if (!p) throw new NotFoundException('Patient not found'); return p; }
/** The care team; a role with "clinical.all"; and nurses of the ward in which the patient lies now. */
export async function mayOpen(me: Caller, p: any): Promise<boolean> {
  if (!me.permissions.includes('clinical.read')) return false;
  if (me.permissions.includes('clinical.all') || p.careTeam.some((x: unknown) => String(x) === me.id)) return true;
  if (me.worksAs !== 'NURSE') return false;
  const [u, a]: any[] = await Promise.all([Users.findById(me.id, 'departmentId').lean(), Admissions.findOne({ patientId: p._id, open: true }, '_id').lean()]); if (!u?.departmentId || !a) return false;
  const stay: any = await BedStays.findOne({ admissionId: a._id, open: true }, 'wardId').lean(); return !!stay && !!(await Wards.exists({ _id: stay.wardId, departmentId: u.departmentId }));
}
/** Every opening is recorded. Without belonging to the team it needs a reason, and the administrators are told. */
export async function openMedical(me: Caller, id: unknown, reason?: string) {
  const p = await patientOr404(id);
  if (await mayOpen(me, p)) { await audit(me, 'medical.view', { patientId: id }); return p; }
  if (!reason) throw new ForbiddenException('You are not in this patient\'s care team. In an emergency, give a reason; it is recorded');
  await audit(me, 'medical.emergency_access', { patientId: id, data: { reason } });
  await notify('EMERGENCY_ACCESS', (await holdersOf('audit.read')).filter((t) => String(t.userId) !== me.id), { who: me.name, uhid: p.uhid }, { link: `/patients/${id}` }); // the reason stays in the log: it can be medical
  return p;
}
export async function mustWrite(me: Caller, id: unknown) { const p = await patientOr404(id); if (!(await mayOpen(me, p))) throw new ForbiddenException('Only the care team can write in this record'); return p; }
