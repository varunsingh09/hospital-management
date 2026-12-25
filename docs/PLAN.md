# Plan and progress

The order is the one recommended in the brief. A step is ticked only when it is built and tested.

## Step 1: design
- [x] Requirements, architecture, all collections with indexes and relations
- [x] Screen designs for website, patient app, staff app and coming panel modules

## Step 2: base
- [x] Login for staff and patients, two-step login, sessions
- [x] 11 roles with rights, audit log
- [x] Patients, UHID, consent, care team, medical summary, emergency access
- [x] Departments, staff logins, hospital settings, dashboard for patients
- [x] Admin panel for all of the above, one-step start
- [x] Server log with request numbers, page in the panel
- [x] Swagger with examples and settings, API reference with curl, installation and user guide, PDFs

- [x] Email (SMTP), SMS (MSG91, Twilio), WhatsApp (Meta) and notifications in the panel, with retries, own texts, announcements and a log
- [x] Departments with head, team, rooms, hours; wards and beds; services and prices; holidays and facilities

## Step 3: treatment
- [x] Doctors with schedules and leave
- [x] Appointments, reminders, queue with live updates (Socket.IO), screen for the waiting room
- [x] OPD: vitals, notes with versions, prescriptions with allergy check (the check must be reviewed by a pharmacist)
- [x] IPD: admission, bed changes, nursing entries, discharge
- [x] Emergency: triage, unknown patients, admission

## Step 4: services and money
- [ ] Laboratory and radiology
- [ ] Pharmacy, stock, purchases, vendors
- [ ] Operations
- [ ] Billing, Razorpay, Cashfree, refunds, insurance
- [ ] HR, attendance, leave, accounts, reports, feedback

## Step 5: website and apps
- [ ] Public website with search engine support
- [ ] Patient app and staff app (React Native)
- [ ] Push messages in the apps (Firebase)

## Step 6: ready for production
- [ ] Docker, CI/CD, AWS, S3, backup and restore
- [ ] Load test, outside security test
- [ ] Legal, security and medical review

## Needed from you, later
- Hospital name, logo, address, GSTIN, registration number
- Fees, test list and medicine list for steps 3 and 4
- Accounts: Razorpay or Cashfree, SMS sender with DLT registration, WhatsApp, Atlas, AWS, Apple and Google
