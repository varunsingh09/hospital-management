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
- [x] Requests and answers in the server log with secrets hidden, old days deleted (3 days)
- [x] State, city and PIN code of India as three lists that depend on each other
- [x] Data moved into an installed MongoDB with a comparison of every record; `npm run db` to look at records
- [ ] The installation of MongoDB itself by `npm run mongodb`, tried on a real Ubuntu
- [x] Email (SMTP), SMS (MSG91, Twilio), WhatsApp (Meta) and notifications in the panel, with retries, own texts, announcements and a log
- [x] Departments with head, team, rooms, hours; wards and beds; services and prices; holidays and facilities

## Step 3: treatment
- [x] Doctors with schedules and leave
- [x] Appointments, reminders, queue with live updates (Socket.IO), screen for the waiting room
- [x] OPD: vitals, notes with versions, prescriptions with allergy check (the check must be reviewed by a pharmacist)
- [x] IPD: admission, bed changes, nursing entries, discharge
- [x] Emergency: triage, unknown patients, admission

## Step 4: services and money
- [x] Laboratory and radiology: orders, samples, results with limits, critical values, release, report as PDF
- [x] Pharmacy: stock by batch, first to expire is given first, purchases with approval, vendors, warnings
- [x] Operations with safety checklist
- [x] Ambulance: vehicles, calls, trips, price on the bill
- [x] Billing: automatic charges, GST, invoices as PDF, advance, refunds with a second person, insurance claims
- [x] Equipment, housekeeping, general store, biomedical waste register, data protection desk
- [x] Import and export: Excel and CSV with filters and chosen columns, lists checked before they come in
- [x] Medicine schedule of inpatients with second look and wristband, handover between shifts, incident reports
- [x] Payroll: rules, month from the attendance, approval, payslips
- [x] Leave balance, documents of employees with expiry, allowed procedures of surgeons
- [x] HR, attendance, leave, expenses, dashboard figures, reports for Excel, feedback
- [x] Razorpay and Cashfree in the backend, with signed reports of the gateway
- [ ] Try Razorpay and Cashfree with real test accounts (needs your keys; so far only with a simulated gateway)
- [ ] Limits of the laboratory tests set by your laboratory; GST rates and invoice form checked by your accountant

## Step 5: website and apps
- [x] New look for panel, website and apps: one colour and logo from the settings, start page for each role, search, dark mode, more sections on the website
- [x] Public website with search engine support, texts written in the panel, booking
- [x] Patient app and staff app (React Native, one project), tested in the browser
- [x] Push messages (Firebase) in the backend, tested with a simulated Firebase
- [x] Calendar for every date, gender from a list
- [x] Consent, access list, duty plan, hourly check of online payments
- [ ] Build and test both apps on real Android phones and iPhones
- [ ] Firebase project of the hospital, stores

## Step 6: ready for production
- [x] Own roles; add, change and delete can be limited for each right; the last super admin always stays
- [x] Staff attendance with check-in, register and corrections
- [x] Payment gateways connected in the panel
- [x] Backup every night, restore in the panel
- [ ] A backup restored on a second computer, tried by you
- [ ] Docker, CI/CD, AWS, S3
- [ ] Load test, outside security test
- [ ] Legal, security and medical review

## Needed from you, later
- Hospital name, logo, address, GSTIN, registration number
- Fees, test list with limits, and medicine list. The present ones are invented examples
- Accounts: Razorpay or Cashfree, SMS sender with DLT registration, WhatsApp, Atlas, AWS, Apple and Google
