# User and navigation guide

For everybody who works with the admin panel. All people in the pictures are invented.

## Contents

- [Find your way](#find-your-way)
- [What each role sees](#what-each-role-sees)
- [Where do I find it?](#where-do-i-find-it)
- [Log in](#log-in)
- [Patients](#patients)
- [Appointments and the queue](#appointments-and-the-queue)
- [The visit](#the-visit)
- [Emergency](#emergency)
- [Inpatients](#inpatients)
- [Administration](#administration)
- [Your own login](#your-own-login)
- [Messages and what to do](#messages-and-what-to-do)

## Find your way

![The parts of the panel](images/map.png)

| | |
|---|---|
| 1 | Name of the hospital |
| 2 | Menu. It shows only what your role may use |
| 3 | Your name and role, "My login" and "Log out" |
| 4 | Name of the page |
| 5 | Buttons and choices for this page, such as the period or "Register patient" |
| 6 | Content. In lists, select a row to open it |

On a phone or a narrow window the menu is hidden; open it with the button at the top left.

## What each role sees

| Role | Menu |
|---|---|
| Super admin | Everything |
| Hospital admin | Dashboard, Patients, Appointments, Emergency, Inpatients, Wards and beds, Doctors, Departments, Services and prices, Staff, Messages, Hospital settings, Audit log |
| Doctor, nurse | Patients with the medical part, Appointments, Emergency, Inpatients, Wards and beds |
| Receptionist | Patients with registration, consent and care team; Appointments, Emergency, Inpatients, Wards and beds |
| Pharmacist, lab technician | Patients, personal details only |
| Billing executive | Patients, personal details only; Appointments, Inpatients, Wards and beds |
| Accountant | Dashboard |
| HR manager | Staff |

This is the state after installation; the super admin can change it. More pages for these roles follow with the next modules. Patients do not use this panel: they get their own app.

## Where do I find it?

| I want to | Go to |
|---|---|
| Find a patient | Patients, search field |
| Register a patient | Patients, "Register patient" |
| Change address or mobile number | Patients, open the patient, Details, "Edit" |
| Record or withdraw consent | Patients, open the patient, Details, "Record consent" |
| Choose who may open the medical part | Patients, open the patient, Details, "Change care team" |
| See or write allergies, blood group, medicines | Patients, open the patient, Medical |
| See who opened a record | Patients, open the patient, "Who opened this record" |
| Book, move or cancel an appointment | Appointments |
| Add a patient without appointment | Appointments, "Add walk-in" |
| Call the next patient in | Appointments, "Call in" (doctors) |
| Write a note or a prescription | Open the visit from Appointments, Inpatients or Emergency |
| Admit, move or discharge a patient | Inpatients |
| Receive an emergency patient | Emergency |
| Change consulting hours or enter leave | Doctors |
| Show the tokens in the waiting room | Open `/waiting-room` on that screen |
| Add a staff member | Staff, "Add staff member" |
| Help after a forgotten password | Staff, "New password" beside the person |
| Help after a lost phone | Staff, "Reset two-step login" beside the person |
| Stop somebody's access at once | Staff, "Suspend" beside the person |
| Change what a role may do | Roles and permissions |
| Change hospital name, phone or UHID prefix | Hospital settings |
| Change a department: head, team, rooms, hours | Departments, open the department |
| Add a ward or beds, or mark a bed as being cleaned | Wards and beds |
| Change a price | Services and prices |
| Enter opening hours or holidays | Hospital settings |
| Tell staff or patients something | Messages, Announcement |
| Change the text of an SMS, email or WhatsApp message | Messages, Automatic messages |
| See whether a message was sent | Messages, Sent |
| See what is new for me | The bell at the top left |
| See who changed something | Audit log |
| Find out why something failed | Server log |
| Change my password | My login, bottom left |

## Log in

![Login](images/login.png)

Enter your email and password. After five wrong passwords the login is locked for 15 minutes.

If your role needs two-step login, you set it up at the first login:

![Two-step login](images/two-step.png)

1. Open an authenticator app on your phone and scan the code.
2. Enter the six digits that the app shows.
3. Keep the eight recovery codes in a safe place. Each one works once if you lose your phone.

## Patients

### Find a patient

![Patients](images/patients.png)

Type part of the name, the UHID or the mobile number. Gender, status and registration date narrow the list. "Clear filters" shows everybody again.

### Register a patient

![Register](images/register.png)

1. Select "Register patient".
2. Enter name, gender and mobile number.
3. Enter the date of birth, or choose "Only the age" if it is not known.
4. Tick the consent after the patient or guardian has read the privacy notice. In an emergency, choose "Emergency" as arrival; the consent can follow later.
5. Select "Register". The UHID is given automatically.

![A similar patient exists](images/duplicate.png)

If a similar patient has the same mobile number, the panel asks first. Select "Open" if it is the same person. Families can share a number: then select "No, register a new patient".

### The patient's record

![Patient](images/patient.png)

The wristband at the top shows whose record is open. A severe allergy appears on it in red once the medical part is open.

- **Care team:** these doctors and nurses can open the medical part.
- **Consent:** each decision is added. Earlier ones stay.
- **Change status:** makes a record inactive. Records are never deleted.

### The medical part

![Medical](images/medical.png)

Only doctors write here. Each change is saved as a new version, and earlier versions can be opened.

![Emergency access](images/emergency.png)

A doctor or nurse outside the care team can open it in an emergency by entering a reason. The name, the time and the reason are recorded, and administrators can see them.

## Appointments and the queue

![Appointments](images/appointments.png)

**Book:** select "Book appointment", choose patient, doctor, day and time. Taken times are crossed out. The patient gets a message, and a reminder one day before.

![Booking](images/book.png)

**When the patient arrives:** "Check in" gives the token. Patients without appointment: "Add walk-in".

**Changes:** "Move" and "Cancel" tell the patient automatically. "Did not come" frees the entry.

**Waiting room:** open `http://<address of the panel>/waiting-room` on a screen there. It needs no login and shows only tokens, never names.

![Waiting room](images/waiting-room.png)

## The visit

Doctors see "My patients today". Nurses can enter vitals while the patient waits. "Call in" opens the visit:

![My patients](images/my-patients.png)
![A visit](images/visit.png)

1. **Write consultation:** complaint, examination, diagnosis, advice. "Sign note" saves it.
2. **Prescribe:** if a medicine fits a recorded allergy, the panel stops and asks for a reason. This check compares names and some well-known groups; it does not replace your own check.
3. **Finish visit:** with a day for the follow-up, if needed. The patient is reminded two days before.

A signed note cannot be deleted. "Correct" saves a new version with the reason, and the earlier one stays readable. Only the author can correct a note.

## Emergency

![Emergency](images/emergency-room.png)

"Receive patient" works with what is known; an unknown person can be received without a name. The most urgent are at the top. From here you give the patient to a doctor, admit, or finish the visit. Name and mobile number can be added later in the patient's record.

## Inpatients

![Inpatients](images/admissions.png)

- **Admit patient:** only free beds are offered.
- **Move:** the old bed is marked for cleaning.
- **Nurses of the ward** can open the records of its patients during the stay. Their department must be the one of the ward.
- **Discharge:** a doctor must have signed the discharge summary.

## Administration

### Dashboard

![Dashboard](images/dashboard.png)

Choose the period at the top right.

### Doctors

![Doctors](images/doctors.png)

A doctor needs a login first (Staff), then a profile here. "Hours" sets the weekly consulting times, "Leave" closes days; the panel then lists the appointments that have to be moved.

### Departments

![Departments](images/departments.png)

The switch closes or opens a department. Select a row to open it:

![A department](images/department.png)

- **Team:** choose the head, and add or remove staff. A person belongs to one department.
- **Opening hours, rooms, contact:** "Change hours" and "Edit".
- **Services and prices** and the wards of this department.

### Wards and beds

![Wards and beds](images/wards.png)

The colour and the word on each bed show its state. Select a bed to set it free, or mark it as being cleaned or out of use. A bed with a patient cannot be changed here.

### Services and prices

![Services](images/services.png)

A new price counts from now on. The audit log keeps the old price and who changed it.

### Messages

![Automatic messages](images/messages.png)

- **Announcement:** choose who and how, then "Check who gets it". You see the number of people before anything is sent. Patients are reached only if they agreed to health messages, and not at night.
- **Automatic messages:** switch each message on or off for each channel, and change its text. `{{name}}` and the other placeholders are filled in automatically.
- **Sent:** what became of each email, SMS and WhatsApp message. Failed ones can be tried again.
- **Connection:** which provider is connected, and a test message.

No message may name an illness, a treatment or a result.

### Your notifications

![Notifications](images/bell.png)

The bell shows what is new for you, for example that you were added to a care team.

### Staff

![Staff](images/staff.png)

Suspending somebody, changing the role or setting a new password ends all of that person's logins at once.

### Roles and permissions

![Roles](images/roles.png)

Choose a role, tick what it may do and select "Save changes". It works at once. The super admin role cannot be reduced, so nobody is locked out.

### Hospital settings

![Settings](images/settings.png)

General details, opening hours, holidays, and what the website will say about the hospital. A new UHID prefix is used for new patients only. Change the version of the privacy notice whenever its text changes.

### Audit log

![Audit log](images/audit.png)

Who did what, and when. It can only be added to. Use the filter for emergency access, for example.

### Server log

![Server log](images/server-log.png)

For finding technical problems. Choose the day and "Warnings and errors". If somebody reports an error with a request number, enter the number in the search field: all lines of that request appear. The log holds no names, mobile numbers or medical details.

## Your own login

![My login](images/me.png)

Change your password, set up two-step login, and end logins on other devices. Always log out on a shared computer.

![On a phone](images/phone.png)

## Messages and what to do

| Message | What to do |
|---|---|
| Wrong email or password | Try again; after five tries the login is locked for 15 minutes |
| Too many wrong tries | Wait, or ask an administrator for a new password |
| Wrong or used code | Wait for the next code. Check that the time on your phone is set automatically |
| This login has ended | Log in again. Your password or role may have been changed |
| Your role does not allow this | Ask the super admin |
| Somebody else changed this patient in the meantime | Reload the page, look at the change, and enter yours again |
| Something went wrong on our side. Request number: ... | Give the number to your administrator |
| The server cannot be reached | Check the network; then ask your administrator |
