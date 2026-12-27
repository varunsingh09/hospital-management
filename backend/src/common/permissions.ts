/** Every permission and which role has it at first. The super admin can change roles in the panel; the super admin role always has everything. */
export const PERMISSIONS: Record<string, [module: string, description: string]> = {
  'patients.read': ['Patients', 'Find patients and see their personal details'], 'patients.write': ['Patients', 'Register patients and change personal details'], 'patients.status': ['Patients', 'Deactivate or restore a patient record'],
  'clinical.read': ['Medical records', 'Open the medical part of a patient record'], 'clinical.write': ['Medical records', 'Write medical notes, allergies and conditions'], 'clinical.all': ['Medical records', 'Open medical records without belonging to the care team'], 'careteam.manage': ['Medical records', 'Choose the care team of a patient'], 'prescriptions.write': ['Medical records', 'Prescribe medicines'],
  'appointments.read': ['Appointments', 'See appointments'], 'appointments.write': ['Appointments', 'Book, move and cancel appointments'],
  'admissions.read': ['Inpatients', 'See admissions, wards and beds'], 'admissions.write': ['Inpatients', 'Admit, move and discharge patients'], 'emergency.manage': ['Inpatients', 'Receive and sort emergency patients'], 'beds.manage': ['Inpatients', 'Set up wards and beds'], 'nursing.write': ['Inpatients', 'Record vitals, nursing notes, medicines given and handovers'], 'ot.manage': ['Inpatients', 'Plan operations'],
  'ambulance.read': ['Ambulance', 'See ambulances and trips'], 'ambulance.manage': ['Ambulance', 'Take calls and send ambulances'], 'ambulance.fleet': ['Ambulance', 'Add and change ambulances and their prices'],
  'lab.read': ['Laboratory', 'See test orders and results'], 'lab.order': ['Laboratory', 'Order tests'], 'lab.write': ['Laboratory', 'Collect samples and enter results'], 'lab.release': ['Laboratory', 'Release results to the patient'],
  'pharmacy.read': ['Pharmacy', 'See medicines and stock'], 'pharmacy.dispense': ['Pharmacy', 'Dispense medicines'], 'inventory.manage': ['Pharmacy', 'Change stock, purchases and vendors'],
  'billing.read': ['Billing', 'See bills and payments'], 'billing.write': ['Billing', 'Create bills and take payments'], 'refunds.approve': ['Billing', 'Approve refunds and discounts'], 'insurance.manage': ['Billing', 'Work on insurance claims'],
  'gateways.manage': ['Billing', 'Set up online payments: gateways and their keys'],
  'expenses.approve': ['Accounts', 'Approve expenses'], 'accounts.read': ['Accounts', 'See revenue, expenses and financial reports'], 'expenses.write': ['Accounts', 'Enter expenses'],
  'equipment.manage': ['Upkeep', 'Equipment: add, repair, service'], 'housekeeping.manage': ['Upkeep', 'Work on housekeeping tasks and clean beds'], 'store.manage': ['Upkeep', 'General store: stock and requests'], 'waste.write': ['Upkeep', 'Enter biomedical waste'], 'waste.manage': ['Upkeep', 'Hand waste over to the treatment facility'],
  'privacy.manage': ['System', 'Data protection: requests and data breaches'],
  'incidents.manage': ['Hospital', 'See and work on incident reports'],
  'staff.read': ['Staff', 'See staff'], 'staff.manage': ['Staff', 'Create and change staff logins'], 'attendance.manage': ['Staff', 'See and correct attendance, decide about corrections'], 'hr.manage': ['Staff', 'Attendance, leave, salaries, payroll and papers of employees'],
  'departments.manage': ['Hospital', 'Change departments'], 'services.manage': ['Hospital', 'Change services and prices'], 'doctors.manage': ['Hospital', 'Change doctor profiles and schedules'], 'website.manage': ['Hospital', 'Change the public website'], 'feedback.read': ['Hospital', 'Read patient feedback'], 'notifications.send': ['Messages', 'Send announcements'], 'notifications.manage': ['Messages', 'Set up automatic messages and see what was sent'], 'reports.read': ['Hospital', 'See dashboard and patient reports'],
  'data.manage': ['System', 'Import and export files, within the other rights'],
  'settings.manage': ['System', 'Change hospital settings'], 'roles.manage': ['System', 'Change what each role may do'], 'audit.read': ['System', 'Read the audit log'], 'logs.read': ['System', 'Read the server log'], 'backups.manage': ['System', 'Back up and restore all data'],
};
/** Whoever has one of these could take over everything, so no other role can get them. */
export const ONLY_SUPER_ADMIN = ['roles.manage', 'backups.manage', 'gateways.manage'];
const all = Object.keys(PERMISSIONS);
const only = (...prefixes: string[]) => all.filter((p) => prefixes.some((x) => p === x || (x.endsWith('.') && p.startsWith(x))));
export const DEFAULT_ROLES: Record<string, { name: string; permissions: string[] }> = {
  SUPER_ADMIN: { name: 'Super admin', permissions: all },
  HOSPITAL_ADMIN: { name: 'Hospital admin', permissions: all.filter((p) => !['roles.manage', 'backups.manage', 'gateways.manage', 'logs.read', 'clinical.write', 'clinical.all', 'clinical.read', 'prescriptions.write', 'lab.write', 'lab.release', 'nursing.write', 'pharmacy.dispense'].includes(p)) },
  DOCTOR: { name: 'Doctor', permissions: only('emergency.manage', 'ambulance.read', 'patients.read', 'clinical.read', 'clinical.write', 'prescriptions.write', 'appointments.', 'admissions.', 'nursing.write', 'ot.manage', 'lab.read', 'lab.order', 'lab.release', 'pharmacy.read') },
  RECEPTIONIST: { name: 'Receptionist', permissions: only('emergency.manage', 'ambulance.read', 'ambulance.manage', 'patients.read', 'patients.write', 'careteam.manage', 'appointments.', 'admissions.', 'billing.read', 'billing.write', 'housekeeping.manage') },
  NURSE: { name: 'Nurse', permissions: only('emergency.manage', 'ambulance.read', 'ambulance.manage', 'patients.read', 'clinical.read', 'appointments.read', 'admissions.read', 'nursing.write', 'lab.read', 'pharmacy.read', 'waste.write', 'housekeeping.manage') },
  PHARMACIST: { name: 'Pharmacist', permissions: only('patients.read', 'pharmacy.', 'inventory.manage') },
  LAB_TECHNICIAN: { name: 'Lab technician', permissions: only('patients.read', 'lab.read', 'lab.write', 'waste.write') },
  BILLING_EXECUTIVE: { name: 'Billing executive', permissions: only('patients.read', 'appointments.read', 'admissions.read', 'billing.read', 'billing.write', 'insurance.manage') },
  ACCOUNTANT: { name: 'Accountant', permissions: only('billing.read', 'accounts.read', 'expenses.write', 'refunds.approve', 'reports.read') },
  HR_MANAGER: { name: 'HR manager', permissions: only('staff.', 'attendance.manage', 'hr.manage') },
  PATIENT: { name: 'Patient', permissions: [] },
};
