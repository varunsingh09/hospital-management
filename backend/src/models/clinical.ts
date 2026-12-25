import { collection, money, oneOf, ref, sub } from './base.js';

/** The short medical part of a patient, shown first in every emergency. Each change is a new version; the newest counts. */
export const MedicalSummaries = collection('medical_summaries', {
  patientId: ref('patients'), version: { type: Number, required: true, min: 1 }, bloodGroup: String,
  allergies: [sub({ substance: { type: String, required: true, maxlength: 100 }, reaction: { type: String, maxlength: 200 }, severity: oneOf(['MILD', 'MODERATE', 'SEVERE']) })],
  conditions: [sub({ name: { type: String, required: true, maxlength: 150 }, since: { type: String, maxlength: 20 } })], currentMedicines: [{ type: String, maxlength: 200 }], notes: { type: String, maxlength: 2000 }, authorId: ref('users'),
}, [[{ patientId: 1, version: -1 }, { unique: true }]], { appendOnly: true });

export const Appointments = collection('appointments', {
  patientId: ref('patients'), doctorId: ref('doctors'), departmentId: ref('departments'), startsAt: { type: Date, required: true }, endsAt: { type: Date, required: true }, token: Number,
  kind: oneOf(['NEW', 'FOLLOW_UP', 'TELECONSULTATION'], 'NEW'), source: oneOf(['FRONT_DESK', 'APP', 'WEBSITE', 'PHONE']), reason: { type: String, maxlength: 500 },
  status: oneOf(['HELD', 'BOOKED', 'CHECKED_IN', 'IN_CONSULTATION', 'COMPLETED', 'CANCELLED', 'NO_SHOW'], 'BOOKED'), holdUntil: Date, open: { type: Boolean, default: true }, cancelReason: { type: String, maxlength: 300 }, checkedInAt: Date, startedAt: Date, finishedAt: Date, encounterId: ref('encounters', false), invoiceId: ref('invoices', false), bookedBy: ref('users'),
}, [
  [{ doctorId: 1, startsAt: 1 }, { unique: true, partialFilterExpression: { open: true } }], // the database itself refuses a double booking
  [{ patientId: 1, startsAt: -1 }], [{ departmentId: 1, startsAt: 1 }], [{ startsAt: 1, status: 1 }], [{ status: 1, holdUntil: 1 }],
]);
const Vitals = sub({ takenAt: { type: Date, required: true }, takenBy: ref('users'), systolic: Number, diastolic: Number, pulse: Number, temperatureC: Number, spo2: { type: Number, min: 0, max: 100 }, respiration: Number, weightKg: Number, heightCm: Number, glucoseMgDl: Number, painScore: { type: Number, min: 0, max: 10 } });
/** One visit: outpatient, emergency or the whole inpatient stay. */
export const Encounters = collection('encounters', {
  number: { type: String, required: true }, patientId: ref('patients'), kind: oneOf(['OPD', 'IPD', 'EMERGENCY']), departmentId: ref('departments'), doctorId: ref('doctors', false), appointmentId: ref('appointments', false),
  triage: { type: String, enum: ['RED', 'ORANGE', 'YELLOW', 'GREEN', 'BLUE'] }, complaint: { type: String, maxlength: 1000 }, startedAt: { type: Date, required: true }, endedAt: Date, status: oneOf(['OPEN', 'CLOSED', 'CANCELLED'], 'OPEN'), outcome: { type: String, enum: ['DISCHARGED', 'ADMITTED', 'REFERRED', 'LEFT', 'DECEASED'] },
}, [[{ number: 1 }, { unique: true }], [{ patientId: 1, startedAt: -1 }], [{ kind: 1, status: 1, startedAt: -1 }], [{ doctorId: 1, startedAt: -1 }], [{ appointmentId: 1 }, { unique: true, partialFilterExpression: { appointmentId: { $type: 'objectId' } } }]]);
/** Notes, vitals, nursing charts, discharge summaries. A correction is a new version of the same record; the old one stays readable. */
export const ClinicalRecords = collection('clinical_records', {
  recordId: { type: String, required: true }, version: { type: Number, required: true, min: 1 }, patientId: ref('patients'), encounterId: ref('encounters'), kind: oneOf(['CONSULTATION', 'PROGRESS_NOTE', 'VITALS', 'NURSING_NOTE', 'MEDICINE_GIVEN', 'INTAKE_OUTPUT', 'OPERATION_NOTE', 'DISCHARGE_SUMMARY']),
  text: sub({ complaint: String, history: String, examination: String, advice: String, body: String }), diagnoses: [sub({ code: String, name: { type: String, required: true }, certainty: oneOf(['PROVISIONAL', 'CONFIRMED']) })], vitals: Vitals, followUpOn: Date,
  authorId: ref('users'), signedAt: Date, changeReason: { type: String, maxlength: 300 },
}, [[{ recordId: 1, version: -1 }, { unique: true }], [{ patientId: 1, createdAt: -1 }], [{ encounterId: 1, kind: 1, createdAt: -1 }]], { appendOnly: true });
export const Prescriptions = collection('prescriptions', {
  number: { type: String, required: true }, patientId: ref('patients'), encounterId: ref('encounters'), doctorId: ref('doctors'), signedAt: { type: Date, required: true }, status: oneOf(['ACTIVE', 'PARTLY_DISPENSED', 'DISPENSED', 'CANCELLED'], 'ACTIVE'), replacesId: ref('prescriptions', false), advice: { type: String, maxlength: 2000 },
  allergyOverride: { type: String, maxlength: 300 }, items: { type: [sub({ medicineId: ref('medicines', false), name: { type: String, required: true }, strength: String, form: String, dose: { type: String, required: true }, frequency: { type: String, required: true }, days: { type: Number, min: 1, max: 365 }, quantity: { type: Number, min: 0 }, dispensed: { type: Number, default: 0 }, instructions: String })], validate: { validator: (v: unknown[]) => v.length > 0 && v.length <= 40, message: '1 to 40 medicines' } },
}, [[{ number: 1 }, { unique: true }], [{ patientId: 1, signedAt: -1 }], [{ encounterId: 1 }], [{ status: 1, signedAt: 1 }]]);

export const Wards = collection('wards', { departmentId: ref('departments', false), code: { type: String, required: true, uppercase: true }, name: { type: String, required: true }, kind: oneOf(['GENERAL', 'SEMI_PRIVATE', 'PRIVATE', 'ICU', 'NICU', 'EMERGENCY', 'DAY_CARE']), floor: String, gender: { type: String, enum: ['ANY', 'FEMALE', 'MALE'], default: 'ANY' }, dailyRatePaise: money(), active: { type: Boolean, default: true } }, [[{ code: 1 }, { unique: true }]]);
export const Beds = collection('beds', { wardId: ref('wards'), number: { type: String, required: true }, status: oneOf(['AVAILABLE', 'RESERVED', 'OCCUPIED', 'CLEANING', 'MAINTENANCE'], 'AVAILABLE'), currentAdmissionId: ref('admissions', false) }, [[{ wardId: 1, number: 1 }, { unique: true }], [{ status: 1, wardId: 1 }]]);
export const Admissions = collection('admissions', {
  number: { type: String, required: true }, patientId: ref('patients'), encounterId: ref('encounters'), departmentId: ref('departments'), doctorId: ref('doctors'), admittedAt: { type: Date, required: true }, expectedDischargeOn: Date, reason: { type: String, required: true, maxlength: 1000 }, attendant: sub({ name: String, relation: String, mobile: String }),
  payer: oneOf(['SELF', 'INSURANCE', 'GOVERNMENT_SCHEME', 'CORPORATE'], 'SELF'), depositPaise: money(false), status: oneOf(['ADMITTED', 'DISCHARGE_PLANNED', 'DISCHARGED', 'CANCELLED'], 'ADMITTED'), dischargedAt: Date, dischargeKind: { type: String, enum: ['RECOVERED', 'REFERRED', 'AGAINST_ADVICE', 'DECEASED'] }, open: { type: Boolean, default: true },
}, [[{ number: 1 }, { unique: true }], [{ patientId: 1 }, { unique: true, partialFilterExpression: { open: true } }], [{ status: 1, admittedAt: -1 }], [{ doctorId: 1, status: 1 }]]);
/** Which bed, from when to when: the basis for bed charges. Written in the same transaction as the bed's status. */
export const BedStays = collection('bed_stays', { admissionId: ref('admissions'), bedId: ref('beds'), wardId: ref('wards'), from: { type: Date, required: true }, to: Date, open: { type: Boolean, default: true }, dailyRatePaise: money(), movedBy: ref('users') }, [
  [{ bedId: 1 }, { unique: true, partialFilterExpression: { open: true } }], [{ admissionId: 1 }, { unique: true, partialFilterExpression: { open: true } }], [{ admissionId: 1, from: 1 }]]);
export const Operations = collection('operations', { patientId: ref('patients'), admissionId: ref('admissions', false), theatre: { type: String, required: true }, procedure: { type: String, required: true }, surgeonId: ref('doctors'), team: [sub({ userId: ref('users'), duty: String })], startsAt: { type: Date, required: true }, endsAt: { type: Date, required: true }, status: oneOf(['PLANNED', 'IN_PROGRESS', 'COMPLETED', 'POSTPONED', 'CANCELLED'], 'PLANNED'), checklist: [sub({ step: String, doneBy: ref('users', false), at: Date })] },
  [[{ theatre: 1, startsAt: 1 }], [{ surgeonId: 1, startsAt: 1 }], [{ patientId: 1, startsAt: -1 }]]);

export const LabTests = collection('lab_tests', { code: { type: String, required: true, uppercase: true }, name: { type: String, required: true }, section: oneOf(['PATHOLOGY', 'BIOCHEMISTRY', 'MICROBIOLOGY', 'HAEMATOLOGY', 'RADIOLOGY', 'CARDIOLOGY']), sample: String, pricePaise: money(), hoursToReport: Number, active: { type: Boolean, default: true },
  parameters: [sub({ code: String, name: { type: String, required: true }, unit: String, ranges: [sub({ gender: String, fromAgeDays: Number, toAgeDays: Number, low: Number, high: Number, criticalLow: Number, criticalHigh: Number, text: String })] })] }, [[{ code: 1 }, { unique: true }], [{ section: 1, active: 1, name: 1 }]]);
export const LabOrders = collection('lab_orders', { number: { type: String, required: true }, patientId: ref('patients'), encounterId: ref('encounters', false), orderedBy: ref('users'), priority: oneOf(['ROUTINE', 'URGENT', 'STAT'], 'ROUTINE'), tests: [sub({ testId: ref('lab_tests'), code: String, name: String, pricePaise: money(), status: oneOf(['ORDERED', 'COLLECTED', 'IN_PROGRESS', 'RESULTED', 'RELEASED', 'REJECTED', 'CANCELLED'], 'ORDERED') })], sampleBarcode: String, collectedAt: Date, collectedBy: ref('users', false), status: oneOf(['ORDERED', 'COLLECTED', 'IN_PROGRESS', 'PARTLY_RELEASED', 'RELEASED', 'CANCELLED'], 'ORDERED') },
  [[{ number: 1 }, { unique: true }], [{ patientId: 1, createdAt: -1 }], [{ status: 1, priority: 1, createdAt: 1 }], [{ sampleBarcode: 1 }, { unique: true, partialFilterExpression: { sampleBarcode: { $type: 'string' } } }]]);
/** Patients see a result only after release. A correction is a new version. */
export const LabResults = collection('lab_results', { orderId: ref('lab_orders'), testId: ref('lab_tests'), patientId: ref('patients'), version: { type: Number, required: true, min: 1 }, values: [sub({ code: String, name: String, value: String, unit: String, range: String, flag: { type: String, enum: ['NORMAL', 'LOW', 'HIGH', 'CRITICAL'] } })], impression: { type: String, maxlength: 5000 }, documentId: ref('documents', false), enteredBy: ref('users'), releasedBy: ref('users', false), releasedAt: Date, changeReason: String },
  [[{ orderId: 1, testId: 1, version: -1 }, { unique: true }], [{ patientId: 1, releasedAt: -1 }]]);
