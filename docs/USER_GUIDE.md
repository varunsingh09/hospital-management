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
- [Ambulance](#ambulance)
- [Operations](#operations)
- [Laboratory and radiology](#laboratory-and-radiology)
- [Pharmacy](#pharmacy)
- [Bills and payments](#bills-and-payments)
- [Online payments](#online-payments)
- [Insurance](#insurance)
- [Accounts and reports](#accounts-and-reports)
- [Attendance](#attendance)
- [Employees](#employees)
- [Payroll](#payroll)
- [Upkeep](#upkeep)
- [Administration](#administration)
- [Website](#website)
- [Patient app](#patient-app)
- [Staff app](#staff-app)
- [Your own login](#your-own-login)
- [Messages and what to do](#messages-and-what-to-do)

## Find your way

![The parts of the panel](images/map.png)

| | |
|---|---|
| 1 | Logo and name of the hospital. Leads to the start page |
| 2 | Menu in groups. Select a group to open or close it. It shows only what your role may use |
| 3 | Your name and role. Select your name for "My login"; the button beside it logs you out |
| 4 | Search, on every page. The button to the left of it makes the menu narrow or wide |
| 5 | Light or dark, and the bell with your notifications |
| 6 | The most frequent actions |
| 7 | Content. In lists, select a row to open it |

On a phone or a narrow window the menu is hidden; open it with the button at the top left.

### Dates

Every date field in the panel, on the website and in the apps opens a calendar. You can also type the date, such as 12/04/1988. Select the month or the year at the top of the calendar to jump further.

### Tables

![Patients, sorted by name](images/tables.png)

- **Sort:** select the name of a column. The first time sorts upwards, the second downwards, the third brings back the usual order. A yellow arrow shows which column counts, and the names of the columns stay in view when you scroll down. Long lists are sorted over all pages, not only the one you see; empty fields stand last. Columns without arrows cannot be sorted.
- **Colours:** the bar at the start of a row has the colour of its status: red needs attention, yellow waits, blue is in work, green is fine. The status stands there as a word too. Roles, departments and kinds always keep the same colour.
- **Tools above the table:** find a word in short lists (long lists have their own search field above), choose the columns, make the rows lower so that more fit on the screen, and load again. This browser remembers the columns and the row height. "Sorted by" shows the order; select it to go back to the usual one.
- **Keyboard:** in lists that open a page, the arrow keys go from row to row and Enter opens the row.
- **Pages:** the bar below shows which rows you see and how many there are. Choose 10, 25, 50 or 100 rows at its right end; this browser remembers it for every table. Short tables of up to 10 rows inside a page have no bar.

### Search

![Search](images/search.png)

Press Ctrl and K (on a Mac Cmd and K), or select the search field. Type the name, UHID or mobile number of a patient, or the name of a page, such as "holidays". Enter opens the marked line, the arrow keys choose another one.

### Light and dark

![Dark](images/dark.png)

Select the sun or moon at the top right: light, dark, or the same as your computer. The choice is kept in this browser.

### The start page

Everybody begins here after logging in. What you see depends on your role: a doctor sees the own queue, inpatients and open tests; the pharmacy sees the waiting prescriptions; owners and administrators see the figures of the hospital (see [Figures on the start page](#figures-on-the-start-page)).

![Start page of a doctor](images/doctor-start.png)

## What each role sees

| Role | Menu |
|---|---|
| Super admin | Everything |
| Hospital admin | Everything except the medical part, entering results, dispensing, Online payments, Backup and restore, Roles and permissions, and Server log |
| Doctor | Patients with the medical part, Appointments, Emergency, Ambulance (to look at), Inpatients, Operations, Wards and beds, Laboratory, Pharmacy (stock) |
| Nurse | The same, and sends ambulances; a nurse ticks the checklist of an operation but does not plan it |
| Receptionist | Patients with registration, consent and care team; Appointments, Emergency, Ambulance, Inpatients, Operations, Wards and beds, Bills and payments |
| Pharmacist | Patients, personal details only; Pharmacy with stock, purchases and vendors |
| Lab technician | Patients, personal details only; Laboratory |
| Billing executive | Patients, personal details only; Appointments, Inpatients, Operations, Wards and beds, Bills and payments, Insurance |
| Accountant | Figures on the start page, Bills and payments, Accounts and reports. Approves refunds and purchases |
| HR manager | Staff, Attendance, Employees, Payroll |

This is the state after installation; the super admin can change it. Everybody can ask for leave under "My login". Patients do not use this panel: they get their own app.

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
| Take a call and send an ambulance | Ambulance, "New call" |
| Add an ambulance, change its price or papers | Ambulance, Ambulances |
| Plan an operation | Operations |
| Order a test | Open the visit, "Order tests" |
| Enter or release a result | Laboratory, open the order |
| Give the medicines of a prescription | Pharmacy, Prescriptions, "Dispense" |
| See what is running low or expires | Pharmacy, Medicines and stock |
| Order medicines, or enter what has arrived | Pharmacy, Purchases |
| Take a payment or an advance | Bills and payments, choose the patient |
| Make an invoice, or print it | Bills and payments, choose the patient |
| Give a discount | Bills and payments, open charge, "Discount" (accountant, administrator) |
| Pay money back | Bills and payments, payment, "Refund"; somebody else approves it under Refunds |
| See income and expenses, download reports | Accounts and reports |
| Check in or out | Start page |
| See who is here, correct attendance, register of the month | Attendance |
| Plan duties, decide about leave | Employees |
| Change a text on the website | Website |
| Give medicines, medicine round | Medicine round |
| Hand the ward over to the next shift | Handover |
| Report a mistake or near miss | Incidents |
| Report a fault, ask for cleaning | Housekeeping |
| Machines, service, calibration | Equipment |
| Ask for gloves, paper and the like | General store |
| Enter or hand over biomedical waste | Biomedical waste |
| Requests about personal data, data breaches | Data protection |
| Download data or reports for Excel, bring in a list | Import and export |
| Ask for leave, see the days left and own documents | My login |
| Prepare, approve and pay salaries, salary rules | Payroll |
| Own payslips | My login |
| Days of leave in a year, balances, documents of employees | Employees |
| Change consulting hours or enter leave of a doctor | Doctors |
| Show the tokens in the waiting room | Open `/waiting-room` on that screen |
| Add a staff member | Staff logins, "Add staff member" |
| Help after a forgotten password | Staff logins, "New password" beside the person |
| Help after a lost phone | Staff logins, "Reset two-step login" beside the person |
| Stop somebody's access at once | Staff logins, "Suspend" beside the person |
| Connect or switch off a payment gateway | Online payments |
| Back up or restore all data | Backup and restore |
| Add, change or delete a role, choose what it may do | Roles and permissions |
| Change hospital name, phone or UHID prefix | Hospital settings |
| Change a department: head, team, rooms, hours | Departments, open the department |
| Add a ward or beds, or mark a bed as being cleaned | Wards and beds |
| Change a price | Services and prices |
| Enter opening hours or holidays | Hospital settings |
| Tell staff or patients something | Messages, Announcement |
| Change the text of an SMS, email or WhatsApp message | Messages, Automatic messages |
| See whether a message was sent | Messages, Sent |
| See what is new for me | The bell at the top right |
| Find a patient or a page quickly | Ctrl and K |
| Change to dark | The sun at the top right |
| Change the colour or the logo | Hospital settings, "Colour and logo" |
| Answer a common question on the website | Website, "Questions and answers" |
| See who changed something | Audit log |
| Find out why something failed | Server log |
| Change my password | My login, bottom left |

## Log in

![Login](images/login.png)

Enter your email and password. After five wrong passwords the login is locked for 15 minutes.

On the start page, select "Check in" when you begin to work and "Check out" when you go (see [Attendance](#attendance)). If you do not see it, your login is not connected with an employee yet; ask HR.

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
2. Enter the name and the mobile number, and select the gender.
3. Enter the date of birth, or choose "Only the age" if it is not known.
4. For the address, select the state, then the city or town, then the PIN code. Each list depends on the one before, so another state empties city and PIN code. Type a few letters to search. Older names work too, such as Bangalore for Bengaluru, and a PIN code can be found by the name of its post office. If a small town is missing, choose the nearest one and write the town into the address line.
5. Tick the consent after the patient or guardian has read the privacy notice. In an emergency, choose "Emergency" as arrival; the consent can follow later.
6. Select "Register". The UHID is given automatically.

![State, city and PIN code](images/address.png)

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
- **Discharge:** a doctor must have signed the discharge summary. The panel then shows what is still to be paid; an open bill does not stop the discharge.

### Medicine schedule

![Medicine schedule](images/medicine-schedule.png)

Every stay has a medicine schedule in its page. It is for the ward; prescriptions stay for medicines that the pharmacy gives out.

- **Doctors** select "Order medicine": at fixed times, when needed (with the hours between and the most in 24 hours), or once. A recorded allergy that fits stops the order until there is a reason. An order is never changed: stop it and write a new one. At the discharge all orders end.
- **Nurses** work with "Medicine round": what is late, due now or within two hours, bed by bed. "Give" enters the dose. Scan or type the number on the wristband; a wrong one is refused. If a dose was not given, choose why and write a note; more than an hour away from its time needs a note too. A dose can be entered up to 24 hours later.
- **High risk** (such as insulin, heparin, opioids): a second person looks at medicine, dose and patient and selects "Second look" in the own login. Within the next hour somebody else gives it.
- **Wrong entry:** only the person who wrote it, with a reason. It stays readable, crossed out.

![Medicine round](images/medicine-round.png)

The allergy check compares names and a few families of medicines. It knows no interactions and no maximum doses. The round is also in the staff app, under Wards.

### Handover

![Handover](images/handover.png)

At the end of a shift select "Write handover". The page shows the last vitals, late medicines, open tests and allergies of everybody in the ward; write how the patient is, what is to do, and what to watch for. "Hand over" sends it, and it cannot be changed afterwards. Somebody of the next shift reads it and selects "I take over".

Nurses see the wards of their department, so the department must be entered in their staff login and in the ward.

## Ambulance

![Calls and trips](images/ambulance.png)

1. **New call:** who calls, where to pick up, and whether it goes to this hospital, home or to another hospital. The patient does not have to be registered. Choose a free ambulance at once or later with "Send ambulance". Emergencies are at the top.
2. **Has left, Patient on board, Finish trip:** each step keeps its time. If an ambulance breaks down before the patient is on board, use "Other ambulance". One ambulance can have only one trip at a time.
3. **Price:** at the end you enter the kilometres. The panel works out the price and adds it to the bill of the patient. "Free of charge" needs a reason.
4. **Patient not known yet:** use "Enter patient" when the person is registered, also after the trip, under "Earlier trips". The price then goes to the bill.

![Ambulances](images/ambulances.png)

**Ambulances** shows which ones are free. Here the administrator adds an ambulance with its driver, equipment, prices and the last day of insurance, fitness and pollution certificate. A paper that runs out within 30 days is marked here and on the start page; it does not stop a trip. The prices of the example ambulances are invented: enter your own before use. The panel does not show where an ambulance is on a map.

## Operations

![Operations](images/operations.png)

"Plan operation" refuses a time at which the theatre, the surgeon or the patient is taken. After you choose the surgeon, you see which procedures this person is allowed to do. The operation can begin when the first six points of the safety checklist are ticked, and end when the instruments are counted. The operation note is written in the stay ("Add note").

## Laboratory and radiology

![Work list](images/laboratory.png)

1. **Doctor:** in the visit, "Order tests". The charge is added by itself.
2. **Laboratory:** open the order, "Sample taken", and write the order number on the tube. X-ray and ultrasound need no sample. "Sample not usable" tells the doctor.
3. **Laboratory:** "Enter result". The panel marks low, high and critical values.
4. **Doctor:** check, then "Release to the patient". Only now the patient can read it, and gets a message without any result in it. "Report as PDF" prints it.

![An order](images/lab-order.png)

A critical value is reported to the doctor at once and stays at the top of the page until somebody of the care team selects "I have read it". A released result can only be corrected with a reason; it then has to be released again.

**Tests and prices:** the administrator sets tests, prices and limits. The limits that come with the installation are examples. Your laboratory must set its own before use.

## Pharmacy

![Prescriptions](images/pharmacy.png)

**Prescriptions:** "Dispense" suggests the medicine and the number. The batch that expires first is taken, and the charge is added by itself. A line can be left empty or given in part. Recorded allergies are checked once more. "Sell without prescription" works only for medicines that do not need one.

![Dispense](images/dispense.png)

**Medicines and stock:** the list shows what is running low and what expires within 90 days. Select a row for batches and movements; "Change stock" records expired, damaged or returned packs, and corrections after counting.

![Stock](images/stock.png)

**Purchases:** "New order" goes to an accountant or administrator for approval. When the goods come, "Goods arrived" takes batch, expiry date and printed price, and puts them into stock.

![Purchases](images/purchases.png)

## Bills and payments

![Invoices](images/billing.png)

Choose the patient at the top right, or an invoice from the list:

![Account of a patient](images/account.png)

1. **Open charges** come by themselves: consultations at check-in, each night in a bed, tests, medicines. "Add charge" adds a service from the price list.
2. **Issue invoice** takes all open charges, or only those you tick. An issued invoice never changes.
3. **Take payment** for an invoice. "PDF" prints it. Never enter a card number, only the number on the slip.
4. **Take advance** before an operation or a stay, for example. The next invoice uses it by itself.
5. **Refund** asks for money back. Somebody with the right to approve decides under "Refunds"; online payments then go back by themselves, cash is handed out.

![Refunds](images/refunds.png)

An invoice on which nothing was paid can be cancelled; its number stays in the books.

## Online payments

![Online payments](images/gateways.png)

Only the super admin sees this page. It decides how patients pay their bills on the website and in the patient app.

1. Select "Connect" at Razorpay or Cashfree. You need an account there.
2. Paste the two keys and enter your own password. The keys are tried at once; no money moves.
3. The gateway is on. Patients see its button on their bill, no restart needed. "Test" shows that the keys are for test payments.

- **The switch** at the right turns a gateway off at once. Payments that were begun before still arrive.
- **Change keys:** refunds of older payments still go through the account that took the money.
- **Button for patients:** the text on the button and which gateway comes first.
- **Webhook:** enter the address that the page shows at the gateway, so that a payment counts even if the patient closes the page. Without it the program asks the gateway once an hour. The gateway can reach only a server on the internet.
- **Test payment** marks a bill as paid without money. Switch it off before real patients use the program.
- Cashfree works on the website; the phone app uses Razorpay.
- Card numbers never reach the hospital. Without any gateway the bill says "Please pay at the hospital".

## Insurance

![Claims](images/insurance.png)

"New claim", then "Next step" each time something happens: pre-authorisation, submission, question, approval, settlement. "Settled" books the money of the insurer on the invoice; what is left stays with the patient. Papers are sent to the insurer outside this system.

## Accounts and reports

![Figures](images/accounts.png)

Choose the period at the top right. Below the charts are the figures for each department and doctor, and reports for Excel. Income counts payments received, not invoices written.

**Expenses:** entered by the accountant, approved by an administrator. Only approved ones count.

![Expenses](images/expenses.png)

## Attendance

![Attendance of today](images/attendance-day.png)

**For everybody:** the start page of the panel and "Me" in the staff app have the button "Check in", and later "Check out". You can check in again after a break; the break is not counted. Under "My login" you see your month. If you forgot something, select "Ask for a correction" there.

**For HR** (People, Attendance):

- **Day:** who is here now, who is late, on leave or missing. Select a number to see only these people. "Check in" is for people without a login; "Correct" enters times or what the day counts as, with a reason.
- **Month:** every day of every employee, with the hours worked, how often somebody was late, and the days to pay. "For Excel" downloads it. Approved leave, holidays and days off appear by themselves.
- **Corrections:** approve or reject what staff ask for. Nobody can decide about or correct the own attendance.
- **Settings:** times of the shifts, minutes until somebody counts as late, hours for half a day, weekly days off, and whether a working day without an entry counts as absent. Check-in can be limited to the network of the hospital, so that nobody checks in from home.

![Register of the month](images/attendance-month.png)

The duty plan says which shift somebody has. Without a plan the usual shift of the employee counts. A night shift belongs to the day on which it begins. If somebody forgets to check out, "No check-out" is shown after 18 hours. A login must be connected with an employee: People, Employees, "Edit", field "Login".

The days to pay in this register count only days with an entry. The [Payroll](#payroll) can also pay days without one. There is no connection to a fingerprint machine.

## Employees

![Employees](images/employees.png)

Employees are all people who work here; Staff are the logins. Connect the two under "Edit", so that the person can ask for leave.

**Attendance by hand:** staff can check in themselves, see [Attendance](#attendance). For a paper list open this tab, choose the day, mark each person or "Mark the rest present", then save. The columns at the right count the month.

![Attendance](images/attendance.png)

**Duty plan:** choose the shift of each person for the coming days. Everybody sees the own plan in the staff app.

**Leave:** approve or reject requests. For a doctor, also enter the days under Doctors, "Leave": this closes the appointment times. Before leave begins, the person can take the request back.

**Leave balance:** how many days each person has left in this leave year. Point at a number to see how it is made up.

![Leave balance](images/leave-balance.png)

1. Select "Days in a year" and enter the days for casual, sick, earned and maternity leave. Empty means no limit, and until you enter something, nothing is limited.
2. Enter what each person had left before, or has used already, with "Correct" and a reason.

From then on nobody can ask for more than is left, and you cannot approve more. Unpaid leave has no limit. Days off and holidays inside a leave are not counted, unless you choose so; the weekly days off come from Attendance, "Settings". Somebody who joins during the year gets a part of the days. The leave year can begin in January or April. Enter the days that your contracts and the law of your state give; the program does not know them.

![Days in a year](images/leave-days.png)

**Documents:** select "Documents" in the row of a person for registration, degrees, contract, police check, vaccination and training. Add a file (PDF, PNG or JPEG, up to 3 MB), and select "I have seen the original" after comparing it. Nobody can do this for the own documents, and after a change it has to be done again. Numbers and files are stored encrypted, and every opening is recorded. For Aadhaar, enter only the last four digits.

![Documents of an employee](images/staff-documents.png)

**Documents that run out:** everything that has run out or does so within 60 days. The start page of the hospital admin shows the number too.

**Allowed procedures:** for a surgeon, add a document of the kind "Allowed procedure" for each operation, "Alone" or "Supervised". Whoever plans an operation sees this list after choosing the surgeon. It informs and does not block.

## Payroll

![Payroll](images/payroll.png)

Under People, Payroll. HR prepares the salaries, somebody else approves them. The program moves no money and sends nothing to the authorities.

**Once, at the beginning:**

1. Enter the monthly salary of each person under Employees, "Edit".
2. Select "Salary rules" and set the parts of the salary, provident fund (PF), ESI and professional tax. Everything is off at the start. **Let your accountant check the rules first:** the rates shown are those found in December 2026, and the professional tax depends on your state.
3. Under "Pay details", enter UAN and ESI number, who does not take part, and the monthly income tax that your accountant has worked out. The program does not work out income tax.

![Salary rules](images/payroll-rules.png)

**Every month, from its last day:**

1. Check the attendance, then choose the month and select "Prepare". Absence, half days and unpaid leave lower the salary by the calendar days of the month; whoever joined or left during the month gets a part.
2. Look at every line. "Without entry" are days for which there is no attendance; they are paid, unless the rules say otherwise. Point at "Earned" or "Taken off" to see the parts. "Change" adds overtime, a bonus or an advance to take back, or sets the days by hand with a reason. After a later change of attendance, salary or rules select "Work out again"; your changes stay.
3. Somebody with the right to approve expenses, who has not worked on this month, selects "Approve month". From then on everybody finds the own payslip under My login and gets a message without amounts.
4. "For Excel" gives the list for the bank and the accountant. After paying at your bank, select "Mark as paid": the sum is entered as the expense "Salaries". Enter PF, ESI and tax as expenses yourself when you pay them.

"Open again" makes an approved month a draft, as long as it is not marked as paid. Nobody can change the own pay.

## Upkeep

### Equipment

![Equipment](images/equipment.png)

Every machine with maker, serial number, warranty, service contract, calibration and the days between two services. "Due next" shows what comes first; the start page counts what is late or due within 30 days. "Plan" enters a service or a calibration, "Finish" under "Faults and services" closes it: a service counts from that day, a calibration gets its new end.

Everybody on the staff can report a fault under Housekeeping, "Report a fault". With "It cannot be used any more" the machine is shown as in repair until somebody finishes the work.

### Housekeeping

![Housekeeping](images/housekeeping.png)

"Ask for something" is for all staff: cleaning, a spill, linen, a small repair. Nurses, reception and administrators see all tasks, urgent ones first, and the beds that wait after a discharge. "Is clean" makes a bed free again.

### General store

![General store](images/store.png)

For everything that is not a medicine. "Goods in or out" is the only way to change a quantity, and each movement stays readable. All staff can "Ask the store"; under "Requests" the store gives out what is there, or refuses with a reason. A list of items can come from a file, see [Import and export](#import-and-export).

### Biomedical waste

![Biomedical waste](images/waste.png)

Nurses and laboratory enter each bag with colour and weight, and the barcode if there is one. Bags that stay longer than 48 hours are marked, also on the start page. Administrators select the bags (or none for all) and "Hand over" with facility, vehicle and person. "By month" gives the kilograms for the monthly record on your website and for the yearly report (Form IV, due by 30 June for the year before). The program sends nothing to the authorities, and prints no barcodes.

## Administration

### Figures on the start page

![Start page of the owner](images/dashboard.png)

The upper part is about today: appointments by the hour, emergency, beds, income. "Needs attention" leads to open tests, medicines that run low, documents of staff that run out, refunds to decide, new feedback, calls that wait for an ambulance, and for the super admin a missing backup. Below, "How the hospital is doing" compares a period of your choice with the same number of days before it.

### Feedback

![Feedback](images/feedback.png)

Patients give it in the app. The answer you write is shown to them.

### Incidents

![Incidents](images/incidents.png)

Everybody on the staff can report a mistake or a near miss under Hospital, Incidents, also without a name. A report without a name holds no name, and neither does the audit log; the technical server log can still show who was logged in, for the few days that it is kept.

Whoever has the right "See and work on incident reports" (at the start the hospital admin) is told at once and selects "Review": why it happened, measures, what was learned. A report can be closed when the cause is written and all measures are done; the own report is closed by somebody else. The lessons are shown to the person who reported it.

### Doctors

![Doctors](images/doctors.png)

A doctor needs a login first (Staff logins), then a profile here. "Hours" sets the weekly consulting times, "Leave" closes days; the panel then lists the appointments that have to be moved.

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

### Staff logins

![Staff](images/staff.png)

Suspending somebody or setting a new password ends all of that person's logins at once. A new role works from the next click.

**Super admin:** only this role can do everything. Nobody can suspend the own login or change the own role, not even the super admin. Only a super admin can change the login of another super admin or make somebody a super admin, and the last one always stays. Logins are suspended, never deleted, so that the audit log keeps its names.

### Roles and permissions

![Roles](images/roles.png)

Only the super admin can use this page.

- **Choose what a role may do:** choose the role, tick its rights and select "Save changes". It works at once.
- **View, Add, Change, Delete or cancel:** each right shows which of these it contains. Take a tick away to forbid only that part, for example booking appointments but not cancelling them. The buttons for it disappear from the panel; the server refuses it in any case. Bills, orders and visits are never erased, so there the last column means cancelling. An empty place means that the right has nothing of this kind.
- **Add role:** enter a name such as "Head nurse" and choose a role to begin with. "Works as" matters for two kinds: a doctor has an own queue and can get a doctor profile; a nurse can open the records of patients in the own ward.
- **Edit role:** name, description, and whether two-step login is needed.
- **Delete role:** possible for roles that you added. If people have the role, you choose which one they get instead. The ten roles that came with the program stay, but you can take away their rights.

The super admin role cannot be reduced, so nobody is locked out, and no other role can get the right to change roles. When an update brings new rights, tick them yourself for the roles that you added.

### Import and export

For the hospital admin and the super admin (right "Import and export files"), under System.

**Export:**

![Export](images/export.png)

1. Choose the data: more than 50 kinds, from patients, visits and invoices to stock, salaries, attendance and the audit log, and reports such as income per day.
2. Set the period and the filters, and tick the columns. The page shows how many rows fit and the first ten. Your columns are remembered in this browser.
3. "Download Excel" (up to 50,000 rows) or "Download CSV" (up to 200,000).

Everybody sees only the data that the own role may see. Medical records (notes, prescriptions, laboratory results, medicines given) can only be taken out by a role that may open every record; at the start this is the super admin alone. Every download is in the audit log and under "History". The file itself is not protected: keep it safe and delete it when it is no longer needed.

**Import:** patients, employees, departments, services and prices, holidays, medicines, vendors, opening stock, equipment, general store, expenses.

![Import](images/import.png)

1. Choose what you bring in, and "Download template", or use your own file (.xlsx or .csv, at most 5,000 rows, names of the columns in the first line).
2. "Choose file". Nothing is written yet: the page shows which column was found for what, how many rows are new or there already, and every mistake with its row. Correct a wrong column in the list.
3. "What is there already" decides whether known records are left alone or changed. Patients are known by UHID, employees by number, the others by code or name. Empty cells change nothing.
4. "Import". With mistakes it is only possible after "Leave out the rows with mistakes".

New patients get a UHID and no message. Enter "Yes" under "Agreed to treatment" only if you have the signed form. Imported expenses wait for approval. Bills, payments and medical records cannot be imported, because their numbers and signatures only arise in the program. Make a backup before a large import.

### Backup and restore

![Backup and restore](images/backups.png)

Only the super admin sees this page. The [super admin guide](SUPER_ADMIN.md) has it step by step.

- **Every night** between 2 and 4 the program makes a backup by itself; the computer has to be on. "Change settings" sets the hours, how many days backups are kept, and whether a missed backup is made after the next start.
- **Back up now:** at any time, also while people work.
- **Check** reads the whole file and says whether it can be restored. It changes nothing.
- **Download:** keep one on another disk from time to time. The file is encrypted.
- **Restore** replaces all data by the state of that time. What was entered since then disappears, so use it only when data is lost or wrong. The present data is saved first; to go back, restore the backup "Before a restore". You type RESTORE and your password. Nobody can work for a short time, and everybody logs in again with the password of that time. Online payments made after the backup have to be entered again.
- If there was no good backup for 36 hours, the start page says so. If a backup fails three times in a night, the super admins get a message.

### Hospital settings

![Settings](images/settings.png)

General details, opening hours, holidays, and what the website will say about the hospital. A new UHID prefix is used for new patients only. Change the version of the privacy notice whenever its text changes.

**Colour and logo:** choose one of eight colours or your own. The panel shows it at once, but only to you; "Save colour" changes it for everybody: panel, website, both apps, and printed bills and reports. Colours on which white text would be hard to read are refused. The logo is a PNG or JPEG file. The website shows the new look after about a minute, the apps when they are opened the next time. The icon of the apps on the phone is part of the build and stays.

![Colour and logo](images/colour.png)

### Data protection

![Data protection](images/privacy.png)

For the law on personal data (DPDP Act 2023). Its duties for hospitals begin on 13 May 2027.

- **Requests:** what people ask about their data: a copy, a correction, erasure, taking back a consent, a complaint. Enter each one, also from the phone or by letter. The answer is due within 90 days. Check who is asking and enter how; then "Copy of the data" makes a PDF without the medical part.
- **Erasure:** nothing is deleted by itself. Medical records and bills have to be kept for the time that the law gives; decide with somebody who knows these times.
- **Data breaches:** enter one at once, also when little is known. The page counts the 72 hours for the detailed report to the Data Protection Board. It can be closed when the report was sent, the people were told, and the measures are written.

The program sends nothing to the Board, to CERT-In or to the people. Ask your lawyer in a real case. Patients cannot send requests from the app yet; the desk enters them.

### Audit log

![Audit log](images/audit.png)

Who did what, and when. It can only be added to. Use the filter for emergency access, for example.

### Server log

![Server log](images/server-log.png)

![Queries to the database](images/queries.png)

For finding technical problems. Choose the day and "Warnings and errors". If somebody reports an error with a request number, enter the number in the search field: all lines of that request appear. "Request and response" under a line shows what was sent and what came back; passwords and codes are hidden. Queries to the database are left out at first; choose "Database queries" or "All parts". It shows what was asked of the database, and how long it took. Whether names and medical values are shown depends on the setting `LOG_BODIES`. Days older than the set number (normally 3) are deleted by themselves.

## Website

![Website](images/website-full.png)

Under "Website" you write the texts: pages, services, facilities, health packages, careers, news for the start page, and questions with answers. The start page shows, from top to bottom: search and the next free times, emergency number and hours, news, departments, how a visit works, doctors, health packages, the patient app, facilities, questions and answers, address and opening hours. A part without content is left out. "Hide" takes a text off the website without deleting it. A change appears after about a minute.

Doctors, free times, departments, opening hours, phone and address come from their own pages in the panel. A doctor who is "not shown" does not appear.

![A doctor on the website](images/website-doctor.png)

On "Doctors" and on the page of a doctor, the calendar in the field "Day" leads to any day of the next 90.

Selecting a free time leads to the patient login, and after the login the time is still chosen.

## Patient app

It works on the phone and, under "Patient login", in the browser.

| ![Login](images/app-login.png) | ![Start](images/app-home.png) | ![Bill](images/app-bill.png) |
|---|---|---|
| Mobile number, then a code. No password | Next visit, bills, notifications | See and pay a bill, download it |

| ![Booking](images/app-book.png) | ![Calendar](images/app-calendar.png) |
|---|---|
| Choose day and time; taken ones are crossed out | Every day that can be booked |

| ![Records](images/app-records.png) | ![Report](images/app-report.png) | ![Privacy](images/app-privacy.png) |
|---|---|---|
| Reports, prescriptions, visits, summary | Values outside the normal range are named | Consent, and who opened the record |

- **Calendar:** "Open calendar" shows all days that can be booked, up to 90 days ahead. The date of birth can be typed, or chosen with the calendar button: year, month, day.
- **First login:** mobile number, code, then register (name, gender from the list, date of birth) or connect the record with the patient number (UHID).
- **Family:** "Add a person" under Profile. A tap on the wristband changes the person.
- **Cancel a visit:** until 2 hours before.

## Staff app

For doctors and nurses on their way through the house. The login is the same as in the panel.

| ![Today](images/staff-today.png) | ![Visit](images/staff-visit.png) | ![Prescription](images/staff-prescribe.png) |
|---|---|---|
| Queue and critical results | Notes, tests, vitals | The allergy check works as in the panel |

| ![Wards](images/staff-wards.png) | ![Me](images/staff-me.png) |
|---|---|
| Inpatients by bed | Check in and out, duty plan, leave, notifications |

The days of a leave can be typed or chosen from the calendar. When you finish a visit, "On a date" opens the calendar for the follow-up.

"Scan a wristband" opens the right patient. The printed or shown QR code holds only the patient number.

## Your own login

![My login](images/me.png)

See your attendance and ask for a correction, ask for leave and see how many days are left, take a request back, open your payslips and your documents that HR has entered, change your password, set up two-step login, and end logins on other devices. Always log out on a shared computer.

![On a phone](images/phone.png)

## Messages and what to do

| Message | What to do |
|---|---|
| Not enough days of casual leave | Choose fewer days or unpaid leave, or ask HR to correct your balance |
| Wrong email or password | Try again; after five tries the login is locked for 15 minutes |
| Too many wrong tries | Wait, or ask an administrator for a new password |
| Wrong or used code | Wait for the next code. Check that the time on your phone is set automatically |
| This login has ended | Log in again. Your password or role may have been changed |
| Your role does not allow this | Ask the super admin |
| Somebody else changed this patient in the meantime | Reload the page, look at the change, and enter yours again |
| This is more than what is still to be paid | Somebody else took a payment in the meantime. Reload the page |
| Only ... in stock | Give less, or enter the goods that have arrived |
| Somebody else has to decide about your own request | Ask a colleague with the same right |
| Your login is not connected with an employee record | Ask HR to choose your login under Employees |
| Checked in already; Not checked in | Reload the page. For a forgotten time ask for a correction under "My login" |
| You can check in and out only in the hospital network | Use the WLAN of the hospital |
| Your role may not delete or cancel this | The super admin has taken this out of your role |
| The data of the hospital is being restored | Wait a few minutes, then log in again |
| Something went wrong on our side. Request number: ... | Give the number to your administrator |
| The server cannot be reached | Check the network; then ask your administrator |
