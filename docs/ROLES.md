# Roles and permissions

The state after installation. The super admin can change every role except the own one in the panel, add and delete own roles, and take adding, changing or deleting out of a single right. The backend checks these rights at every request.

Patients have none of these rights: the app gives them only their own profiles.

| Module | Right | Super admin | Hospital admin | Doctor | Receptionist | Nurse | Pharmacist | Lab technician | Billing executive | Accountant | HR manager |
|---|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Patients | Find patients and see their personal details | yes | yes | yes | yes | yes | yes | yes | yes |  |  |
| Patients | Register patients and change personal details | yes | yes |  | yes |  |  |  |  |  |  |
| Patients | Deactivate or restore a patient record | yes | yes |  |  |  |  |  |  |  |  |
| Medical records | Open the medical part of a patient record | yes |  | yes |  | yes |  |  |  |  |  |
| Medical records | Write medical notes, allergies and conditions | yes |  | yes |  |  |  |  |  |  |  |
| Medical records | Open medical records without belonging to the care team | yes |  |  |  |  |  |  |  |  |  |
| Medical records | Choose the care team of a patient | yes | yes |  | yes |  |  |  |  |  |  |
| Medical records | Prescribe medicines | yes |  | yes |  |  |  |  |  |  |  |
| Appointments | See appointments | yes | yes | yes | yes | yes |  |  | yes |  |  |
| Appointments | Book, move and cancel appointments | yes | yes | yes | yes |  |  |  |  |  |  |
| Inpatients | See admissions, wards and beds | yes | yes | yes | yes | yes |  |  | yes |  |  |
| Inpatients | Admit, move and discharge patients | yes | yes | yes | yes |  |  |  |  |  |  |
| Inpatients | Receive and sort emergency patients | yes | yes | yes | yes | yes |  |  |  |  |  |
| Inpatients | Set up wards and beds | yes | yes |  |  |  |  |  |  |  |  |
| Inpatients | Record vitals, nursing notes, medicines given and handovers | yes |  | yes |  | yes |  |  |  |  |  |
| Inpatients | Plan operations | yes | yes | yes |  |  |  |  |  |  |  |
| Ambulance | See ambulances and trips | yes | yes | yes | yes | yes |  |  |  |  |  |
| Ambulance | Take calls and send ambulances | yes | yes |  | yes | yes |  |  |  |  |  |
| Ambulance | Add and change ambulances and their prices | yes | yes |  |  |  |  |  |  |  |  |
| Laboratory | See test orders and results | yes | yes | yes |  | yes |  | yes |  |  |  |
| Laboratory | Order tests | yes | yes | yes |  |  |  |  |  |  |  |
| Laboratory | Collect samples and enter results | yes |  |  |  |  |  | yes |  |  |  |
| Laboratory | Release results to the patient | yes |  | yes |  |  |  |  |  |  |  |
| Pharmacy | See medicines and stock | yes | yes | yes |  | yes | yes |  |  |  |  |
| Pharmacy | Dispense medicines | yes |  |  |  |  | yes |  |  |  |  |
| Pharmacy | Change stock, purchases and vendors | yes | yes |  |  |  | yes |  |  |  |  |
| Billing | See bills and payments | yes | yes |  | yes |  |  |  | yes | yes |  |
| Billing | Create bills and take payments | yes | yes |  | yes |  |  |  | yes |  |  |
| Billing | Approve refunds and discounts | yes | yes |  |  |  |  |  |  | yes |  |
| Billing | Work on insurance claims | yes | yes |  |  |  |  |  | yes |  |  |
| Billing | Set up online payments: gateways and their keys | yes |  |  |  |  |  |  |  |  |  |
| Accounts | Approve expenses | yes | yes |  |  |  |  |  |  |  |  |
| Accounts | See revenue, expenses and financial reports | yes | yes |  |  |  |  |  |  | yes |  |
| Accounts | Enter expenses | yes | yes |  |  |  |  |  |  | yes |  |
| Staff | See staff | yes | yes |  |  |  |  |  |  |  | yes |
| Staff | Create and change staff logins | yes | yes |  |  |  |  |  |  |  | yes |
| Staff | See and correct attendance, decide about corrections | yes | yes |  |  |  |  |  |  |  | yes |
| Staff | Attendance, leave, salaries, payroll and papers of employees | yes | yes |  |  |  |  |  |  |  | yes |
| Hospital | Change departments | yes | yes |  |  |  |  |  |  |  |  |
| Hospital | Change services and prices | yes | yes |  |  |  |  |  |  |  |  |
| Hospital | Change doctor profiles and schedules | yes | yes |  |  |  |  |  |  |  |  |
| Hospital | Change the public website | yes | yes |  |  |  |  |  |  |  |  |
| Upkeep | Equipment: add, repair, service | yes | yes |  |  |  |  |  |  |  |  |
| Upkeep | Work on housekeeping tasks and clean beds | yes | yes |  | yes | yes |  |  |  |  |  |
| Upkeep | General store: stock and requests | yes | yes |  |  |  |  |  |  |  |  |
| Upkeep | Enter biomedical waste | yes | yes |  |  | yes |  | yes |  |  |  |
| Upkeep | Hand waste over to the treatment facility | yes | yes |  |  |  |  |  |  |  |  |
| System | Data protection: requests and data breaches | yes | yes |  |  |  |  |  |  |  |  |
| Hospital | See and work on incident reports | yes | yes |  |  |  |  |  |  |  |  |
| Hospital | Read patient feedback | yes | yes |  |  |  |  |  |  |  |  |
| Messages | Send announcements | yes | yes |  |  |  |  |  |  |  |  |
| Messages | Set up automatic messages and see what was sent | yes | yes |  |  |  |  |  |  |  |  |
| Hospital | See dashboard and patient reports | yes | yes |  |  |  |  |  |  | yes |  |
| System | Import and export files, within the other rights | yes | yes |  |  |  |  |  |  |  |  |
| System | Change hospital settings | yes | yes |  |  |  |  |  |  |  |  |
| System | Change what each role may do | yes |  |  |  |  |  |  |  |  |  |
| System | Read the audit log | yes | yes |  |  |  |  |  |  |  |  |
| System | Read the server log | yes |  |  |  |  |  |  |  |  |  |
| System | Back up and restore all data | yes |  |  |  |  |  |  |  |  |  |

Opening the medical part also needs a place in the care team, or a reason in an emergency.
