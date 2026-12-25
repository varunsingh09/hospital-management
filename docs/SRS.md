# Requirements

Status: **built** means implemented and tested. Everything else is a requirement for a later step ([PLAN](PLAN.md)).

## Purpose

One system for a hospital: a control panel for the administration, a public website, an app for patients and an app for staff, all on one backend and one database.

## Users

Super admin (owner), hospital admin, doctor, receptionist, nurse, pharmacist, lab technician, billing executive, accountant, HR manager, patient. Rights: [ROLES](ROLES.md).

## Functions

| Module | What it must do | Rules that must never break | Status |
|---|---|---|---|
| Login | Password for staff, code by SMS for patients, two-step login, recovery codes, list of logins | Lock after wrong tries; a stolen refresh token ends the login | built (SMS provider: step 6) |
| Roles | Rights per role, changeable | The backend checks every request; nobody can give a higher role than allowed | built |
| Patients, UHID | Register, search, change, consent, family in the app | One UHID each, no gaps; similar patients are shown first | built (app screens: step 5) |
| Medical summary | Blood group, allergies, conditions, medicines | Care team only; emergency needs a reason; versions stay | built |
| Departments, staff, settings, audit log | Manage, search | Audit log can only be added to | built |
| Doctors | Profile, registration number, fees, weekly schedule, leave | | step 3 |
| Appointments | Book, move, cancel, check in, queue with tokens | Never two bookings for one doctor and time | step 3 |
| OPD | Vitals, notes, diagnosis, prescription, follow-up | Signed notes are corrected by an addition; allergy check | step 3 |
| IPD, wards, beds | Admit, move, nursing notes, medicines given, discharge summary | One patient per bed; each bed day is charged once | step 3 |
| Emergency | Quick registration, triage level, move to IPD | Treatment never waits for paperwork | step 3 |
| Laboratory, radiology | Orders, samples, results, approval, PDF | Patients see a result only after release; critical values must be acknowledged | step 4 |
| Pharmacy, stock, purchases | Dispense, batches, expiry, vendors, orders | Stock never below zero; expired batches are refused | step 4 |
| Operations | Plan, team, checklist, notes, items used | One operation per theatre and time | step 4 |
| Billing, payments, refunds | Bill from all modules, GST, advance, Razorpay, Cashfree | Amounts from the server only; signed webhooks; each payment counts once; final bills never change | step 4 |
| Insurance, TPA | Pre-authorisation, claim, settlement | Needs the patient's consent for sharing | step 4 |
| HR, attendance, leave, accounts | Employees, shifts, expenses, profit and loss | | step 4 |
| Feedback, reports, notifications | SMS, email, WhatsApp, push | No medical details in a message | steps 4 and 5 |
| Website, patient app, staff app | See [designs](design/screens.html) | | step 5 |

## Other requirements

- **Security:** see [ARCHITECTURE](ARCHITECTURE.md#security).
- **Privacy:** consent with purpose and version of the notice, withdrawal, and a record of who opened what. The design follows the ideas of the DPDP Act 2023; whether it meets the law must be confirmed by a lawyer.
- **ABDM/ABHA:** optional. The number is stored encrypted if the patient gives it. A connection to ABDM needs its own registration and approval, and is not planned in steps 1 to 6.
- **Speed (target, not measured yet):** lists and searches under 500 ms with 500,000 patients.
- **Access:** works by keyboard, on a phone, and never tells something by colour alone.
- **Backup (step 6):** continuous Atlas backup, with a restore tried out every three months.
- **Before use with patients:** legal, security and medical review.
