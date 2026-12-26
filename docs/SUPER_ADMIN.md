# Super admin: control and navigation guide

For the person who runs the whole system. The daily work of doctors, nurses and the front desk is in the [user guide](USER_GUIDE.md).

## Contents

- [What only the super admin can do](#what-only-the-super-admin-can-do)
- [Log in](#log-in)
- [The menu](#the-menu)
- [I want to](#i-want-to)
- [Staff logins](#staff-logins)
- [Roles and permissions](#roles-and-permissions)
- [Backup and restore](#backup-and-restore)
- [Online payments](#online-payments)
- [Hospital settings](#hospital-settings)
- [Audit log and server log](#audit-log-and-server-log)
- [What to check](#what-to-check)
- [In an emergency](#in-an-emergency)
- [Protection rules](#protection-rules)

## What only the super admin can do

| Control | Super admin | Hospital admin |
|---|:-:|:-:|
| Add, change and delete roles | yes | never |
| Back up and restore all data | yes | never |
| Set up online payments and their keys | yes | never |
| Change the login of a super admin, or make somebody one | yes | never |
| Read the server log | yes | no, can be allowed |
| Write medical notes, prescribe, enter and release results, dispense | yes | no, can be allowed |
| Open the medical part of a patient record | yes | no, can be allowed |
| Staff logins, departments, prices, hospital settings, audit log | yes | yes, can be taken away |

"Can be allowed" means: tick it under Roles and permissions. "Never" cannot be given to any other role.

The super admin can open every medical record. Each opening is recorded, and the patient sees in the app who did it. Use an ordinary role for daily work and this login only for running the system.

## Log in

1. Open the panel, on this computer http://localhost:5180.
2. Enter your email and password. After the installation the login is `owner@test.local`; the password is `ADMIN_PASSWORD` in the file `.env`.
3. If two-step login is on, enter the six digits from your authenticator app.
4. Change the first password: select your name at the bottom left, then "My login". Turn on two-step login there and keep the recovery codes in a safe place.

## The menu

![The menu of the super admin](images/super-admin-menu.png)

The super admin sees every page. Select a group to open or close it. Ctrl and K finds any page or patient. A red star marks what only the super admin has.

| Group | Page | What you control there |
|---|---|---|
| | Start | Figures of the hospital, and "Needs attention": stock, refunds, ambulance papers, a missing backup |
| Care | Patients | Register, change, deactivate; care team, consent, who opened a record |
| | Appointments | Bookings and the queue of today |
| | Emergency | Patients in the emergency room by urgency |
| | Ambulance | Calls, trips, vehicles, prices and papers |
| | Inpatients | Admission, move, discharge |
| | Operations | Plan and safety checklist |
| Lab and pharmacy | Laboratory | Orders, results, tests with prices and limits |
| | Pharmacy | Dispensing, stock, purchases, vendors |
| Money | Bills and payments | Invoices, payments, refunds, discounts |
| | **Online payments** * | Razorpay and Cashfree: connect, on and off |
| | Insurance | Claims from request to payment |
| | Accounts and reports | Income, expenses, reports as CSV for Excel |
| Hospital | Departments | Departments, their head and staff |
| | Doctors | Profiles, fees, consulting hours, leave |
| | Wards and beds | Wards, beds, price per day |
| | Services and prices | The price list for bills |
| | Website | Texts, packages, questions, open positions |
| People | Staff logins | Who can log in, with which role |
| | Attendance | Who is here, register of the month, corrections, shift times |
| | Employees | Records, duty plan, leave, salaries |
| | Messages | Announcements, automatic messages, what was sent |
| | Feedback | What patients say, with your answer |
| System | Hospital settings | Name, address, colour, logo, opening hours, holidays |
| | **Backup and restore** * | Save and bring back all data |
| | **Roles and permissions** * | What each role may do |
| | Audit log | Who did what |
| | **Server log** * | Requests and errors of the program |

\* Only for the super admin after installation. The server log can be allowed to others, the rest cannot.

## I want to

| I want to | Go to |
|---|---|
| Give somebody a login | People, Staff logins, "Add staff member" |
| Stop somebody at once | People, Staff logins, "Suspend" |
| Help after a lost password | People, Staff logins, "New password" |
| Help after a lost phone | People, Staff logins, "Reset two-step login" |
| Make a new kind of job, such as Head nurse | System, Roles and permissions, "Add role" |
| Forbid deleting or cancelling, but allow the rest | System, Roles and permissions, column "Delete or cancel" |
| Require two-step login for a role | System, Roles and permissions, "Edit role" |
| Save all data now | System, Backup and restore, "Back up now" |
| Change the time of the nightly backup | System, Backup and restore, "Change settings" |
| Bring back lost data | System, Backup and restore, "Restore" |
| Change name, colour, logo, holidays | System, Hospital settings |
| See who changed something | System, Audit log |
| Find out why something failed | System, Server log |
| See who is at work, or change shift times | People, Attendance |
| Tell all staff something | People, Messages, Announcement |
| Change a price | Hospital, Services and prices; tests under Laboratory; ambulances under Ambulance |
| Let patients pay online, or stop it | Money, Online payments |
| Decide a refund | Money, Bills and payments |

## Staff logins

![Staff logins](images/staff.png)

1. Select "Add staff member".
2. Enter name, email, role and department, and a first password of at least 12 characters. Pass it on by a safe route.
3. A doctor also needs a profile: Hospital, Doctors, "Add doctor".

| Button | What happens |
|---|---|
| Edit | Name, role, department, mobile number. A new role works from the next click |
| New password | All logins of this person end |
| Reset two-step login | Shown if it is on. The person sets it up again |
| Suspend, Restore | A suspended person is logged out everywhere at once |

Logins are suspended, never deleted, so that old entries keep their names. Your own line has no buttons.

**A second super admin** is useful for the day on which you cannot log in. Give this role to very few people.

## Roles and permissions

![Roles and permissions](images/roles.png)

1. Choose a role at the top left. Below it you see how many people have it.
2. Tick what it may do. In each line you can take out **Add**, **Change**, or **Delete or cancel**.
3. Select "Save changes". The server follows at once; people who are logged in may have to reload the page to see other buttons.

- **Add role:** a name, and a role to begin with. "Works as" says whether these people have the queue of a doctor or the ward access of a nurse.
- **Edit role:** name, description, two-step login.
- **Delete role:** only for roles that you added. If people have it, you choose their new role first.

Example, a booking desk that cannot cancel: "Add role", name "Booking desk", begin with Receptionist; then take out "Delete or cancel" in the line "Book, move and cancel appointments", and save.

All first rights are listed in the file `docs/ROLES.md`.

## Backup and restore

![Backup and restore](images/backups.png)

**Every night between 2 and 4** the program saves all data by itself. The computer and the program have to be running then. If the computer is off at night, switch on "Later, if the computer was off" in the settings, or change the hours.

| Button | What it does |
|---|---|
| Back up now | A backup at any time. People can go on working |
| Change settings | On or off, hours, how many days automatic backups are kept |
| Check | Reads the whole file and says whether it can be restored. Changes nothing |
| Download | The encrypted file, for another disk |
| Restore | Replaces all data by the state of that time |
| Delete | Deletes one backup. The newest one stays |

### Restore step by step

![Restore](images/restore.png)

1. Ask everybody to stop working.
2. Select "Check" at the backup, then "Restore".
3. Read the warning, type RESTORE and enter your password.
4. Wait until the login page appears. Do not switch the computer off.
5. Log in with the password of that time and look at the start page.

What was entered after that backup disappears. The state before the restore is saved by itself: restore the backup "Before a restore" to go back.

### Keep the backups safe

- The files are in the folder that the page shows. **If this disk breaks, they are lost too.** Set `BACKUP_COPY_DIR` in `.env` to a folder on another disk, or download a backup every week.
- They can only be opened with the `DATA_KEY` in `.env`. Keep a copy of `.env` in a safe place, not beside the backups.
- Try a restore on another computer every three months. The [installation guide](INSTALL.md) says how.

## Online payments

![Online payments](images/gateways.png)

1. Open Money, Online payments, and select "Connect" at Razorpay or Cashfree.
2. Paste the two keys from the dashboard of the gateway, and enter your own password.
3. Done: the keys are tried, the gateway is on, and patients see the button on their bill.

Begin with test keys and pay one bill as a patient. Then select "Change keys" and enter the real ones. The switch turns a gateway off at once. Before real patients pay, switch the "Test payment" off. If somebody else may know a key, make a new one at the gateway and enter it here.

## Hospital settings

![Hospital settings](images/settings.png)

Name, address, phone numbers, GSTIN, opening hours, holidays, colour and logo. They appear in the panel, on the website, in both apps and on printed papers. A new prefix for patient numbers counts only for new patients.

Technical settings, such as SMS and email, are in the file `.env`. The [installation guide](INSTALL.md) explains them.

## Audit log and server log

![Audit log](images/audit.png)

**Audit log:** who did what, when, and from which address. Choose an area at the top, for example "Emergency access to records", "Roles" or "Backup and restore". Nobody can change or delete an entry in the panel, and a restore keeps it.

![Server log](images/server-log.png)

**Server log:** each request with its answer, and errors. If somebody reports a request number, search for it here. Files are deleted after 3 days (setting `LOG_KEEP_DAYS`).

## What to check

| When | What |
|---|---|
| Every day | Start page, "Needs attention". Is there a backup of last night? |
| Every week | Audit log, "Emergency access to records". Failed messages under Messages, Sent |
| Every month | Staff logins: suspend people who left. A backup on another disk |
| Every three months | Try a restore on another computer. Go through the rights of each role |

## In an emergency

| What happened | What to do |
|---|---|
| Somebody else may know a password | Staff logins, "New password". All logins of that person end |
| A staff member leaves | Staff logins, "Suspend" |
| Your own password may be known | "My login": change it and end the other logins |
| You cannot log in | Another super admin sets a new password. After five wrong tries the login is locked for 15 minutes |
| Many records are wrong or gone | Stop the work, "Back up now", then restore the last good backup |
| The start page says that there is no backup | "Back up now". Then look at "Restores and failed backups" for the reason |
| "The data of the hospital is being restored" | Wait. It ends by itself |
| The panel does not open | Look at the window in which `npm start` runs |

## Protection rules

- Nobody can suspend the own login or change the own role, not even the super admin.
- The last active super admin always stays, also if two super admins remove each other at the same moment.
- No other role can get the right to change roles, to restore data or to change payment keys.
- A hospital admin cannot change a super admin and cannot give system rights that he or she does not have.
- A restore needs your password. A damaged file, or one without an active super admin, is refused before anything changes.
- The server checks every rule. Hiding a button is only for a clear screen.
