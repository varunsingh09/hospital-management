# Requirements

Status: **built** means implemented and tested. Everything else is a requirement for a later step ([PLAN](PLAN.md)).

## Purpose

One system for a hospital: a control panel for the administration, a public website, an app for patients and an app for staff, all on one backend and one database.

## Users

Super admin (owner), hospital admin, doctor, receptionist, nurse, pharmacist, lab technician, billing executive, accountant, HR manager, patient. Rights: [ROLES](ROLES.md).

## Functions

| Module | What it must do | Rules that must never break | Status |
|---|---|---|---|
| Login | Password for staff, code by SMS for patients, two-step login, recovery codes, list of logins | Lock after wrong tries; a stolen refresh token ends the login | built (MSG91 and Twilio not yet tried with real accounts) |
| Roles | Rights per role; own roles can be added, changed and deleted; adding, changing and deleting can be limited for each right | The backend checks every request; nobody can give a higher role than allowed; one super admin always stays | built |
| Backup and restore | Every night and by hand, encrypted; check, download, restore | Only the super admin; a damaged file changes nothing; the present data is saved before a restore | built |
| Patients, UHID | Register, search, change, consent, family in the app; gender, state, city and PIN code from lists | One UHID each, no gaps; similar patients are shown first | built |
| Medical summary | Blood group, allergies, conditions, medicines | Care team only; emergency needs a reason; versions stay | built |
| Departments, staff, settings, audit log | Manage, search; colour and logo for panel, website, apps and prints | Audit log can only be added to | built |
| Doctors | Profile, registration number, fees, weekly schedule, leave | | built |
| Appointments | Book from a calendar up to 90 days ahead, move, cancel, check in, queue with tokens | Never two bookings for one doctor and time | built |
| OPD | Vitals, notes, diagnosis, prescription, follow-up | Signed notes are corrected by an addition; allergy check | built |
| IPD, wards, beds | Admit, move, nursing notes, medicines given, discharge summary | One patient per bed; each bed day is charged once | built |
| Emergency | Quick registration, triage level, move to IPD | Treatment never waits for paperwork | built |
| Laboratory, radiology | Orders, samples, results, approval, PDF | Patients see a result only after release; critical values must be acknowledged | built (images of radiology: step 6, with S3) |
| Pharmacy, stock, purchases | Dispense, batches, expiry, vendors, orders | Stock never below zero; expired batches are refused | built |
| Ambulance | Vehicles, papers, calls, trips, price | One trip per ambulance at a time; the server works out the price | built (no tracking on a map) |
| Operations | Plan, checklist, operation note | One operation per theatre and time | built (items used are charged by hand) |
| Billing, payments, refunds | Bill from all modules, GST, advance; Razorpay and Cashfree connected and switched in the panel | Amounts from the server only; signed webhooks; each payment counts once; final bills never change; payment keys only by the super admin, never shown again | built (gateways not yet tried with real accounts) |
| Insurance, TPA | Pre-authorisation, claim, settlement | Needs the patient's consent for sharing | built (documents are sent outside the system) |
| Attendance | Check-in by staff, board, register, corrections, shifts | One entry per person and day; nobody corrects the own one | built (no fingerprint machine) |
| Upkeep | Equipment with faults and services, housekeeping, general store with requests | Stock never below zero; a request is given out once | built |
| Law | Biomedical waste by colour with handing over, data requests, data breaches | 48 hours for waste, 90 days for requests, 72 hours for a breach report | built; sends nothing to authorities |
| Import and export | Any list or report as Excel or CSV with filters and columns; master data from a file | Within the rights of the role; every download is recorded | built |
| Patient safety | Medicine schedule with second look, handover, incidents | An allergy or a wrong wristband stops a dose | built |
| HR, leave, accounts | Employees, leave with balance, documents with expiry, allowed procedures of surgeons, payroll with payslips, expenses, income and result | Nobody approves the own request | built |
| Feedback, reports, notifications | SMS, email, WhatsApp, push | No medical details in a message | built (push not yet tried with a real Firebase project) |
| Website, patient app, staff app | Booking, payment, records, consent; queue, notes, prescriptions, vitals, duty plan | Patients see only the own family; a time is booked once | built (not yet run on real phones) |

## Other requirements

- **Security:** see [ARCHITECTURE](ARCHITECTURE.md#security).
- **Privacy:** consent with purpose and version of the notice, withdrawal, and a record of who opened what. The design follows the ideas of the DPDP Act 2023; whether it meets the law must be confirmed by a lawyer.
- **ABDM/ABHA:** optional. The number is stored encrypted if the patient gives it. A connection to ABDM needs its own registration and approval, and is not planned in steps 1 to 6.
- **Server log:** every request and its answer with a number; secrets always hidden; deleted after 3 days (setting). With real patients without names and medical values.
- **Speed (target, not measured yet):** lists and searches under 500 ms with 500,000 patients.
- **Access:** light and dark, works by keyboard, on a phone, and never tells something by colour alone.
- **Backup:** every night between 2 and 4 (setting), encrypted, restore by the super admin in the panel. In production also continuous Atlas backup. Try a restore every three months.
- **Before use with patients:** legal, security and medical review.
