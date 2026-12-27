# Architecture

```mermaid
flowchart LR
  subgraph Built
    P[Admin panel<br/>React, Ant Design] --> B[Backend<br/>NestJS]
    B --> M[(MongoDB<br/>replica set)]
    B --> R[(Redis<br/>limits)]
    B --> Z[Razorpay, Cashfree]
    B --> N[SMS, email, WhatsApp]
    B --> K[Encrypted backups<br/>every night]
  end
  W[Public website<br/>React on the server] --> B
  A[Patient app<br/>React Native] --> B
  S[Staff app<br/>React Native] --> B
  A -. in the browser .- W
  B -.-> F[(S3 documents)]
  B --> U[Firebase push]
```

Dotted parts come in later steps. The backend is one program with modules, not many small services: a bill touches beds, laboratory and pharmacy, and one transaction keeps them right.

## Folders

| | |
|---|---|
| `backend/data/india-places.json.gz` | States, cities and PIN codes of India, from the India Post directory (taken from the npm package `india-pincode` 2.5.9, MIT). The server fills the collection `places` from it |
| `backend/src/common` | Permissions, login check, limits, input rules, encryption, server log (`log.ts`, `bodies.ts`, `queries.ts`), payment gateways (`gateways.ts`), backup files (`backup.ts`), the pause during a restore (`maintenance.ts`), what a request does with the data (`operations.ts`), colour and logo, places, Swagger |
| `backend/src/models` | All collections with rules and indexes |
| `backend/src/modules` | One file per area, such as `billing.ts`, `ambulance.ts`, `attendance.ts`, `backup.ts` |
| `admin/src` | Panel. React Query holds server data, Redux Toolkit the login state and filters |
| `admin/src/theme.tsx`, `styles.css` | Look of the panel. Every shade is mixed from the one colour in the settings, for light and dark |
| `website/src` | Public website; `website/app` is the built patient app |
| `mobile/src` | Both apps: `patient`, `staff`, and what they share, such as calendar, select box and colour |
| `scripts` | Setup, start, look into the database (`db.mjs`), move the data into an installed MongoDB (`install-mongodb.sh`, `move-db.mjs`) |
| `e2e` | Browser tests |

## Main parts of the data

```mermaid
erDiagram
  patients ||--o{ consents : gives
  patients ||--o{ medical_summaries : "versions of"
  patients ||--o{ appointments : books
  doctors ||--o{ appointments : receives
  appointments ||--o| encounters : becomes
  encounters ||--o{ clinical_records : contains
  encounters ||--o{ prescriptions : contains
  encounters ||--o{ lab_orders : orders
  lab_orders ||--o{ lab_results : has
  encounters ||--o| admissions : "leads to"
  admissions ||--o{ bed_stays : uses
  beds ||--o{ bed_stays : holds
  invoices ||--o{ invoice_items : lists
  invoices ||--o{ payments : "paid by"
  payments ||--o{ refunds : "returned by"
  medicines ||--o{ stock_batches : "stored as"
  stock_batches ||--o{ stock_movements : changes
  roles ||--o{ users : "rights of"
  users ||--o| employees : "login of"
  employees ||--o{ attendance : "one a day"
  employees ||--o{ duties : planned
  employees ||--o{ leave_adjustments : "corrected by"
  employees ||--o{ staff_documents : has
  staff_documents ||--o| staff_files : scan
  admissions ||--o{ medicine_orders : has
  medicine_orders ||--o{ medicine_doses : "given or not"
  wards ||--o{ handovers : has
  pay_runs ||--o{ pay_slips : contains
  employees ||--o{ pay_slips : gets
  ambulances ||--o{ ambulance_trips : makes
  patients ||--o{ ambulance_trips : "brought by"
```

All fields: [DATABASE](DATABASE.md).

## Three flows

```mermaid
sequenceDiagram
  participant R as Reception
  participant B as Backend
  participant M as MongoDB
  R->>B: Register patient
  B->>M: Same mobile, similar name or birth date?
  B-->>R: Yes: show the similar records
  R->>B: Really new
  B->>M: One transaction: next number, patient, consent, audit entry
  B-->>R: UHID
```

```mermaid
sequenceDiagram
  participant D as Doctor
  participant B as Backend
  D->>B: Open medical part
  alt in the care team
    B-->>D: Data, access recorded
  else not in the care team
    B-->>D: Refused
    D->>B: Again, with a reason
    B-->>D: Data, emergency access recorded
  end
```

```mermaid
sequenceDiagram
  participant A as Patient app
  participant B as Backend
  participant G as Razorpay or Cashfree
  A->>B: Pay this invoice
  B->>G: Order over what is due
  B-->>A: Order
  A->>G: Payment
  par the app reports
    A->>B: Signature
  and the gateway reports
    G->>B: Signed webhook
  end
  B->>B: Checks signature and amount, books it once
  B-->>A: Receipt
```

## Money

- Amounts are whole paise and are worked out only by the backend. A request never holds a price.
- Every charge names its source (visit, test, bed day, batch sold), and the database refuses a second charge from the same source.
- An invoice is a copy. A later change of prices does not alter it. Corrections are credit notes; numbers have no gaps.
- A payment has a key. Repeating it, or a second report of the gateway, does not book it twice. If the bill was paid at the desk in the meantime, the online money becomes an advance.
- Refunds, purchases, expenses and leave are decided by somebody else than the person who asked.
- An open bill never stops a discharge.

- Payment keys are entered in the panel, tried, and stored encrypted; `.env` is the second choice. Each online payment notes which account took it, so refunds go back through that account after a change of keys.

## Roles and rights

A role is a list of rights, such as `patients.write`. Each request names the right it needs, and the backend reads the role again at every request, so a change counts at once. From a right, adding, changing or deleting can be taken out (`appointments.write:delete`); which of these a request does follows from its method and address. A role "works as" doctor, nurse or other, so own roles get the queue of a doctor or the ward access of a nurse. Three rights belong to the super admin alone: roles, backups and payment keys. The last active super admin cannot be removed.

## Attendance

One document for each person and day, with every time in the house. The day of a night shift is the one on which it begins. Leave, holidays and days off are not written into it; the register works them out from the leave requests, the holidays and the duty plan, so a later change is right by itself. A lock on the employee makes two check-ins at the same moment impossible.

**Leave balance:** nothing is stored but the rules, the requests and the corrections; the balance is worked out each time, so a new holiday or a changed rule is right at once. A request and a decision change the employee record in the same transaction, so two requests at the same moment cannot both take the last day.

**Documents of employees:** number and file are encrypted with the same key as the medical records. The file is kept apart from its description, is accepted by its content (PDF, PNG, JPEG) and is always sent as a download.

## Import and export

`modules/data-sets.ts` lists what can go out: columns, filters and the right that each kind of data, or a single column, needs. Nothing outside these lists reaches MongoDB. `modules/data-imports.ts` lists what can come in. The check and the import run the same code over the same file; only the import writes, row by row, each in its own transaction. `common/sheets.ts` reads and writes .xlsx and .csv without another package; in CSV, text that a spreadsheet would take for a formula gets an apostrophe.

## Medicines of inpatients

The times of an order are worked out, not stored (`slots` in `modules/safety.ts`); a dose without an entry is therefore always visible as late. A unique index allows one valid entry for each order and time, so two nurses cannot give the same dose. Doses when needed change the order in the same transaction, which keeps hours and number per day right also at the same moment. Orders and entries are never changed, only stopped or marked as wrong.

## Payroll

`payOf` in `modules/payroll.ts` works out one salary and nothing else, so it can be checked by hand. A payslip stores every amount; later changes of rules do not touch it. A month is a draft, then approved, then paid; everybody who worked on the draft is remembered and cannot approve it. Wages for PF and ESI are the marked parts, but at least half of everything earned (Code on Wages 2019). PF is rounded to the nearest rupee, ESI to the next one. All rates are settings.

## Backup and restore

- **Backup:** every collection is read as it was at one moment (a snapshot), while people go on working; then packed, encrypted with AES-256-GCM and a key made from `DATA_KEY`, and written under another name until it is complete. One server at a time, by a unique entry in the database.
- **Restore:** the file is read completely and its signature checked; the program closes for everybody (`503`), saves the present data, and loads the backup beside it with all indexes. Only then the collections are exchanged, one by one. If the computer fails during the exchange, the next start finishes it; before that, nothing has changed.
- **Not taken back:** numbers of bills and patients, the audit log, and the list of backups. Waiting messages of that time are not sent.

## Security

| | |
|---|---|
| Passwords | scrypt; lock after five wrong tries; the same answer for unknown logins |
| Two-step login | Each code once; recovery codes stored as hashes; required for administrators in production, and for each role on which the super admin switches it on |
| Login tokens | 15 minutes; the refresh token changes at each use, and a copied old one ends the login |
| Rights | Checked by the backend at every request; a test tries every role on every request |
| Stored data | ABHA numbers, two-step secrets, payment keys and backups encrypted with AES-256-GCM; the disk by Atlas. A MongoDB on your own computer does not encrypt its files |
| Input | Unknown fields refused; searches treated as plain text; database operators refused |
| Limits | Per login and per address |
| Audit log | Every change, and every opening of a patient record; can only be added to |
| Server log | One line per request with a number, what it brought and got back; deleted after 3 days. No secrets; no patient data with `LOG_BODIES=safe`, and production refuses `full`. [How it works](INSTALL.md#server-log) |
| Settings | Production refuses test values |
| Dangerous steps | A restore and new payment keys need the own password again |

Live updates: the backend tells open panels over Socket.IO only *that* a list changed; each panel then asks the API with its own rights. With several servers, panels at another server see the change after at most 30 seconds.

Text: every word that the panel, the website and the apps show stands in `admin/src/text`, `website/src/text` and `mobile/src/text`, one file per page and `common.ts` for words that several pages share. Change the words there, not the names on the left; `npm start` shows the new text in the panel and on the website; for the patient app on the website run `npm --prefix mobile run website` first. Texts from the server (error messages, message templates, bills) stay in the backend.

Tables: every list of the panel uses `admin/src/grid.tsx`. Long lists are paged and sorted by MongoDB (`limit`, `offset`, `sort`); `backend/src/common/sorting.ts` accepts only the columns that a list names. Short lists arrive whole and are sorted and paged in the panel.

Known limits: the refresh token is kept in the browser tab's session storage, so a script injected into the panel could read it; an httpOnly cookie is planned for step 6. No outside security test has been done.

## Tests

Backend tests run against a real MongoDB with real requests. Browser tests go through the panel as every role, and through website and both apps in the browser: colour and logo, search, calendars, booking, payment with a simulated gateway, visits, stock, bills, roles, attendance, backup with restore, and every page of the menu as every role. Backend: 190 tests, website: 8, browser: 41.

Moving the data into an installed MongoDB was tried with 15,523 records; the installation from the MongoDB packages was not tried.
