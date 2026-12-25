# Architecture

```mermaid
flowchart LR
  subgraph Built
    P[Admin panel<br/>React, Ant Design] --> B[Backend<br/>NestJS]
    B --> M[(MongoDB<br/>replica set)]
    B --> R[(Redis<br/>limits)]
  end
  W[Public website] -.-> B
  A[Patient app] -.-> B
  S[Staff app] -.-> B
  B -.-> F[(S3 documents)]
  B -.-> Z[Razorpay, Cashfree]
  B -.-> N[SMS, email, WhatsApp, push]
```

Dotted parts come in later steps. The backend is one program with modules, not many small services: a bill touches beds, laboratory and pharmacy, and one transaction keeps them right.

## Folders

| | |
|---|---|
| `backend/src/common` | Permissions, login check, limits, input rules, encryption, server log, Swagger |
| `backend/src/models` | All collections with rules and indexes |
| `backend/src/modules` | One file per area |
| `admin/src` | Panel. React Query holds server data, Redux Toolkit the login state and filters |
| `scripts` | Setup and start |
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
```

All fields: [DATABASE](DATABASE.md).

## Two flows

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

## Security

| | |
|---|---|
| Passwords | scrypt; lock after five wrong tries; the same answer for unknown logins |
| Two-step login | Each code once; recovery codes stored as hashes; required for administrators in production |
| Login tokens | 15 minutes; the refresh token changes at each use, and a copied old one ends the login |
| Rights | Checked by the backend at every request; a test tries every role on every request |
| Stored data | ABHA numbers and two-step secrets encrypted with AES-256-GCM; the disk by Atlas |
| Input | Unknown fields refused; searches treated as plain text; database operators refused |
| Limits | Per login and per address |
| Audit log | Every change, and every opening of a patient record; can only be added to |
| Server log | One line per request with a number, for finding problems; no patient data. [How it works](INSTALL.md#server-log) |
| Settings | Production refuses test values |

Live updates: the backend tells open panels over Socket.IO only *that* a list changed; each panel then asks the API with its own rights. With several servers, panels at another server see the change after at most 30 seconds.

Known limits: the refresh token is kept in the browser tab's session storage, so a script injected into the panel could read it; an httpOnly cookie is planned for step 6. No outside security test has been done.

## Tests

Backend tests run against a real MongoDB with real requests. Browser tests go through the panel as owner, receptionist and doctors.
