import { collection, Id, money, oneOf, ref, sub } from './base.js';

export const ROLES = ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'DOCTOR', 'RECEPTIONIST', 'NURSE', 'PHARMACIST', 'LAB_TECHNICIAN', 'BILLING_EXECUTIVE', 'ACCOUNTANT', 'HR_MANAGER', 'PATIENT'] as const;
/** The roles that come with the program. An administrator can add more. */
export const ROLE_CODE = /^[A-Z][A-Z0-9_]{1,39}$/; export const WORKS_AS = ['DOCTOR', 'NURSE', 'OTHER'] as const;
export const GENDERS = ['FEMALE', 'MALE', 'OTHER'] as const;
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;

/** Logins of staff (email and password) and of patients (mobile number and code). */
export const Users = collection('users', {
  role: { type: String, required: true, match: ROLE_CODE }, status: oneOf(['ACTIVE', 'SUSPENDED'], 'ACTIVE'),
  name: { type: String, trim: true, maxlength: 100 },
  email: { type: String, lowercase: true, trim: true }, mobile: String,
  departmentId: ref('departments', false),
  passwordHash: String, failedLogins: { type: Number, default: 0 }, lockedUntil: Date, passwordChangedAt: Date,
  mfa: sub({ secret: String, pendingSecret: String, enabledAt: Date, lastStep: Number, recovery: [String] }),
}, [
  [{ email: 1 }, { unique: true, partialFilterExpression: { email: { $type: 'string' } } }],
  [{ mobile: 1 }, { unique: true, partialFilterExpression: { role: 'PATIENT' } }],
  [{ role: 1, status: 1, name: 1 }], [{ departmentId: 1, status: 1 }],
]);
export const Permissions = collection('permissions', { _id: String, module: { type: String, required: true }, description: { type: String, required: true } });
/** `worksAs`: doctors have a queue and nurses may open the records of their ward. `off`: operations that are taken out of a right, such as "patients.write:create". */
export const Roles = collection('roles', { _id: { type: String, match: ROLE_CODE }, name: { type: String, required: true, trim: true, maxlength: 60 }, description: { type: String, maxlength: 200 }, worksAs: oneOf(WORKS_AS, 'OTHER'), needsMfa: { type: Boolean, default: false }, permissions: [{ type: String, ref: 'permissions' }], off: [String], system: Boolean, usedAt: Date });
/** Codes of the roles that work as one of these. */
export const rolesThatAre = async (...kinds: string[]): Promise<string[]> => (await Roles.find({ worksAs: { $in: kinds } }, '_id').lean()).map((r: any) => r._id);
/** One login on one device. The refresh token itself is never stored. */
export const Sessions = collection('sessions', {
  userId: ref('users'), refreshHash: { type: String, required: true }, previousHash: String, device: { type: String, maxlength: 200 }, ip: String,
  lastUsedAt: Date, expiresAt: { type: Date, required: true }, revokedAt: Date, pushToken: { type: String, maxlength: 400 }, // of the app on this phone; ends with the login
}, [[{ userId: 1, revokedAt: 1 }], [{ pushToken: 1 }, { sparse: true }], [{ expiresAt: 1 }, { expireAfterSeconds: 0 }]]);
export const LoginCodes = collection('login_codes', { mobile: { type: String, required: true }, codeHash: { type: String, required: true }, attempts: { type: Number, default: 0 }, usedAt: Date, expiresAt: { type: Date, required: true } },
  [[{ mobile: 1, createdAt: -1 }], [{ expiresAt: 1 }, { expireAfterSeconds: 3600 }]]);

const Address = sub({ line: { type: String, maxlength: 300 }, city: { type: String, maxlength: 80 }, state: { type: String, maxlength: 80 }, pincode: { type: String, match: /^[1-9][0-9]{5}$/ } });
const Contact = sub({ name: { type: String, maxlength: 100 }, relation: { type: String, maxlength: 40 }, mobile: String });
export const Patients = collection('patients', {
  uhid: { type: String, required: true, immutable: true },
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  gender: oneOf(GENDERS), dateOfBirth: { type: Date, required: true }, dobEstimated: { type: Boolean, default: false },
  mobile: { type: String, match: /^\+91[6-9][0-9]{9}$/ }, email: { type: String, lowercase: true, trim: true }, // no number: an unknown person in the emergency department
  address: Address, emergencyContact: Contact,
  abha: sub({ encrypted: String, hash: String, last4: String }), // optional national health account number
  accountId: ref('users', false), relation: { type: String, maxlength: 40 }, // the app login this profile belongs to
  careTeam: [{ type: Id, ref: 'users' }], // doctors and nurses who may open the medical part
  status: oneOf(['ACTIVE', 'INACTIVE', 'DECEASED'], 'ACTIVE'), statusReason: String,
  registeredBy: ref('users', false), source: oneOf(['FRONT_DESK', 'APP', 'EMERGENCY'], 'FRONT_DESK'),
  search: { type: [String], required: true },
}, [
  [{ uhid: 1 }, { unique: true }],
  [{ 'abha.hash': 1 }, { unique: true, partialFilterExpression: { 'abha.hash': { $type: 'string' } } }],
  [{ search: 1 }], [{ mobile: 1, dateOfBirth: 1 }], [{ accountId: 1 }], [{ careTeam: 1, createdAt: -1 }], [{ status: 1, createdAt: -1 }],
]);
/** Consent under the DPDP Act: each decision is a new entry; the newest per purpose counts. */
export const Consents = collection('consents', {
  patientId: ref('patients'), purpose: oneOf(['TREATMENT', 'APP_ACCESS', 'INSURANCE_SHARING', 'HEALTH_MESSAGES', 'RESEARCH']), given: { type: Boolean, required: true },
  noticeVersion: { type: String, required: true }, method: oneOf(['SIGNED_FORM', 'APP', 'VERBAL_WITNESSED', 'WHATSAPP']), givenBy: { type: String, required: true, maxlength: 100 }, recordedBy: ref('users', false),
}, [[{ patientId: 1, purpose: 1, createdAt: -1 }]], { appendOnly: true });

/** Minutes since midnight, Indian time. weekday: 0 is Sunday. */
export const Hours = sub({ weekday: { type: Number, min: 0, max: 6, required: true }, fromMinute: { type: Number, min: 0, max: 1439, required: true }, toMinute: { type: Number, min: 1, max: 1440, required: true } });
const Slot = sub({ weekday: { type: Number, min: 0, max: 6, required: true }, fromMinute: { type: Number, min: 0, max: 1439, required: true }, toMinute: { type: Number, min: 1, max: 1440, required: true }, room: String });
export const Departments = collection('departments', {
  code: { type: String, required: true, uppercase: true, match: /^[A-Z]{2,6}$/ }, name: { type: String, required: true, trim: true, maxlength: 80 },
  kind: oneOf(['CLINICAL', 'DIAGNOSTIC', 'SUPPORT'], 'CLINICAL'), description: { type: String, maxlength: 1000 }, floor: { type: String, maxlength: 40 }, extension: { type: String, maxlength: 10 }, phone: { type: String, maxlength: 20 }, email: { type: String, maxlength: 100 },
  headId: ref('users', false), rooms: [{ type: String, maxlength: 40 }], hours: [Hours],
  active: { type: Boolean, default: true },
}, [[{ code: 1 }, { unique: true }], [{ active: 1, name: 1 }]]);
export const Doctors = collection('doctors', {
  userId: ref('users'), departmentId: ref('departments'), registrationNumber: { type: String, required: true }, council: String,
  qualifications: [String], specialities: [String], languages: [String], experienceYears: Number, about: { type: String, maxlength: 3000 }, photoDocumentId: ref('documents', false), slug: { type: String, required: true },
  consultationFeePaise: money(), followUpFeePaise: money(false), followUpDays: { type: Number, default: 7 }, slotMinutes: { type: Number, default: 15, min: 5, max: 120 }, schedule: [Slot],
  leaves: [sub({ from: Date, to: Date, reason: String })], listed: { type: Boolean, default: true }, active: { type: Boolean, default: true },
}, [[{ userId: 1 }, { unique: true }], [{ registrationNumber: 1 }, { unique: true }], [{ slug: 1 }, { unique: true }], [{ departmentId: 1, active: 1 }]]);
export const Employees = collection('employees', {
  userId: ref('users', false), employeeNumber: { type: String, required: true }, name: { type: String, required: true }, designation: { type: String, required: true }, departmentId: ref('departments', false),
  joinedOn: { type: Date, required: true }, leftOn: Date, kind: oneOf(['PERMANENT', 'CONTRACT', 'VISITING', 'TRAINEE'], 'PERMANENT'), monthlySalaryPaise: money(false), mobile: String, emergencyContact: Contact, shift: { type: String, enum: ['MORNING', 'EVENING', 'NIGHT', 'GENERAL'] }, punchedAt: Date,
  /** For the payroll. UAN and ESI number are encrypted. */ pay: { type: sub({ pf: { type: Boolean, default: true }, esi: { type: String, enum: ['AUTO', 'ALWAYS', 'NEVER'], default: 'AUTO' }, taxPaise: money(false), uan: String, esiNumber: String }) },
}, [[{ employeeNumber: 1 }, { unique: true }], [{ userId: 1 }, { unique: true, partialFilterExpression: { userId: { $type: 'objectId' } } }], [{ departmentId: 1, leftOn: 1 }]]);
export const Attendance = collection('attendance', { employeeId: ref('employees'), day: { type: String, required: true, match: /^\d{4}-\d\d-\d\d$/ }, shift: oneOf(['MORNING', 'EVENING', 'NIGHT', 'GENERAL']), inAt: Date, outAt: Date, /** Each time in the house; without outAt the person is still here. */ punches: [sub({ inAt: { type: Date, required: true }, outAt: Date, by: { type: String, enum: ['SELF', 'HR', 'CORRECTION'] }, ip: String })], workedMinutes: { type: Number, min: 0 }, lateMinutes: { type: Number, min: 0 }, earlyMinutes: { type: Number, min: 0 }, note: { type: String, maxlength: 300 }, status: oneOf(['PRESENT', 'ABSENT', 'HALF_DAY', 'LEAVE', 'HOLIDAY']), markedBy: ref('users', false) },
  [[{ employeeId: 1, day: 1 }, { unique: true }], [{ day: 1, status: 1 }]]);
const ShiftHours = sub({ from: { type: Number, required: true, min: 0, max: 1439 }, to: { type: Number, required: true, min: 0, max: 1439 } });
export const AttendanceSettings = collection('attendance_settings', { _id: String, selfService: { type: Boolean, default: true }, graceMinutes: { type: Number, default: 10, min: 0, max: 180 }, halfDayMinutes: { type: Number, default: 240, min: 0, max: 720 }, autoAbsent: { type: Boolean, default: false }, weeklyOff: { type: [Number], default: [0] }, networks: { type: [String], default: [] },
  shifts: { type: sub({ MORNING: ShiftHours, EVENING: ShiftHours, NIGHT: ShiftHours, GENERAL: ShiftHours }), default: () => ({ MORNING: { from: 420, to: 840 }, EVENING: { from: 840, to: 1260 }, NIGHT: { from: 1260, to: 420 }, GENERAL: { from: 540, to: 1080 } }) } });
/** "I forgot to check out": decided by somebody else. */
export const AttendanceRequests = collection('attendance_requests', { employeeId: ref('employees'), day: { type: String, required: true, match: /^\d{4}-\d\d-\d\d$/ }, inAt: { type: Date, required: true }, outAt: { type: Date, required: true }, reason: { type: String, required: true, maxlength: 300 }, status: oneOf(['REQUESTED', 'APPROVED', 'REJECTED'], 'REQUESTED'), decidedBy: ref('users', false), decidedAt: Date },
  [[{ status: 1, createdAt: 1 }], [{ employeeId: 1, day: -1 }], [{ employeeId: 1, day: 1, status: 1 }, { unique: true, partialFilterExpression: { status: 'REQUESTED' } }]]);
/** The plan of the coming days; attendance says what really happened. */
export const Duties = collection('duties', { employeeId: ref('employees'), day: { type: String, required: true, match: /^\d{4}-\d\d-\d\d$/ }, shift: oneOf(['MORNING', 'EVENING', 'NIGHT', 'GENERAL', 'OFF']), plannedBy: ref('users') }, [[{ employeeId: 1, day: 1 }, { unique: true }], [{ day: 1 }]]);
export const Leaves = collection('leaves', { employeeId: ref('employees'), kind: oneOf(['CASUAL', 'SICK', 'EARNED', 'MATERNITY', 'UNPAID']), from: { type: Date, required: true }, to: { type: Date, required: true }, reason: { type: String, maxlength: 500 }, status: oneOf(['REQUESTED', 'APPROVED', 'REJECTED', 'CANCELLED'], 'REQUESTED'), decidedBy: ref('users', false), decidedAt: Date },
  [[{ employeeId: 1, from: -1 }], [{ status: 1, from: 1 }]]);
const quota = () => ({ days: { type: Number, min: 0, max: 366, default: null }, carry: { type: Number, min: 0, max: 366, default: 0 } });
/** Days of leave in a year. `days: null`: no limit. `since`: the first year that is counted; days before are entered as a correction. */
export const LeaveRules = collection('leave_rules', { _id: String, startsIn: { type: Number, enum: [1, 4], default: 1 }, since: Number, countFreeDays: { type: Boolean, default: false }, employment: { type: [String], default: ['PERMANENT', 'CONTRACT', 'VISITING', 'TRAINEE'] }, CASUAL: quota(), SICK: quota(), EARNED: quota(), MATERNITY: quota() });
export const LeaveAdjustments = collection('leave_adjustments', { employeeId: ref('employees'), kind: oneOf(['CASUAL', 'SICK', 'EARNED', 'MATERNITY']), year: { type: Number, required: true }, days: { type: Number, required: true, min: -366, max: 366 }, reason: { type: String, required: true, maxlength: 300 }, by: ref('users') }, [[{ employeeId: 1, year: 1 }]], { appendOnly: true });
/** Papers of employees: registration, contract, training; a PRIVILEGE says what somebody may do, alone or supervised. The number and the file are encrypted. */
export const StaffDocuments = collection('staff_documents', { employeeId: ref('employees'), kind: oneOf(['REGISTRATION', 'QUALIFICATION', 'IDENTITY', 'CONTRACT', 'POLICE_CHECK', 'VACCINATION', 'TRAINING', 'PRIVILEGE', 'OTHER']), title: { type: String, required: true, maxlength: 150 }, number: String, issuedBy: { type: String, maxlength: 150 }, issuedOn: { type: String, match: /^\d{4}-\d\d-\d\d$/ }, expiresOn: { type: String, match: /^\d{4}-\d\d-\d\d$/ }, level: { type: String, enum: ['INDEPENDENT', 'SUPERVISED'] }, note: { type: String, maxlength: 500 }, file: { type: sub({ name: String, mime: String, bytes: Number }) }, checkedBy: ref('users', false), checkedAt: Date },
  [[{ employeeId: 1, kind: 1 }], [{ expiresOn: 1 }]]);
export const StaffFiles = collection('staff_files', { _id: Id, sealed: { type: String, required: true } });

/** How salaries are made up and what is taken off. Everything is off until somebody who knows the rules has entered it. Rates in hundredths of a percent. */
export const PayRules = collection('pay_rules', { _id: String, parts: { type: [sub({ name: { type: String, required: true, maxlength: 40 }, bps: { type: Number, required: true, min: 1, max: 10_000 }, wages: { type: Boolean, default: false } })], default: [] }, restName: { type: String, default: 'Salary', maxlength: 40 }, payOpenDays: { type: Boolean, default: true },
  pf: { type: sub({ on: Boolean, employeeBps: Number, employerBps: Number, ceilingPaise: Number }), default: () => ({ on: false, employeeBps: 1200, employerBps: 1200, ceilingPaise: 2_500_000 }) }, esi: { type: sub({ on: Boolean, employeeBps: Number, employerBps: Number, limitPaise: Number }), default: () => ({ on: false, employeeBps: 75, employerBps: 325, limitPaise: 2_100_000 }) }, professionalTax: { type: sub({ on: Boolean, steps: [sub({ fromPaise: money(), amountPaise: money() })] }), default: () => ({ on: false, steps: [] }) } });
export const PayRuns = collection('pay_runs', { month: { type: String, required: true, match: /^\d{4}-\d\d$/ }, status: oneOf(['DRAFT', 'APPROVED', 'PAID'], 'DRAFT'), /** Whoever prepared or changed it does not approve it. */ workedOnBy: [ref('users')], preparedAt: Date, approvedBy: ref('users', false), approvedAt: Date, paidOn: String, method: { type: String, enum: ['BANK', 'CASH', 'CHEQUE', 'UPI'] }, expenseId: ref('expenses', false) }, [[{ month: 1 }, { unique: true }]]);
const payLine = () => [sub({ name: { type: String, required: true }, paise: money() })];
/** A payslip holds every amount as it was worked out; later changes of rules or salary do not touch it. */
export const PaySlips = collection('pay_slips', { runId: ref('pay_runs'), month: { type: String, required: true }, employeeId: ref('employees'), number: { type: String, required: true }, name: { type: String, required: true }, designation: String, employeeNumber: String, monthDays: Number, employedDays: Number, openDays: Number, attendanceDays: Number, payDays: { type: Number, required: true, min: 0, max: 31 }, daysByHand: { type: Number, min: 0, max: 31 }, note: { type: String, maxlength: 300 }, monthlyPaise: money(), extras: [sub({ kind: oneOf(['EARNING', 'DEDUCTION']), name: { type: String, required: true, maxlength: 60 }, paise: money() })], earnings: payLine(), deductions: payLine(), employer: payLine(), wagesPaise: money(), grossPaise: money(), netPaise: money(), uan: String, esiNumber: String },
  [[{ runId: 1, employeeId: 1 }, { unique: true }], [{ employeeId: 1, month: -1 }]]);
