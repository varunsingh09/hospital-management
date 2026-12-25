# Architecture

```mermaid
flowchart LR
  subgraph Built
    P[Admin panel<br/>React, Ant Design] --> B[Backend<br/>NestJS]
    B --> M[(MongoDB<br/>replica set)]
    B --> R[(Redis<br/>limits)]
    B --> Z[Razorpay, Cashfree]
    B --> N[SMS, email, WhatsApp]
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
| `backend/src/common` | Permissions, login check, limits, input rules, encryption, server log (`log.ts`, `bodies.ts`, `queries.ts`), colour and logo, places, Swagger |
| `backend/src/models` | All collections with rules and indexes |
| `backend/src/modules` | One file per area |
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

## Security

| | |
|---|---|
| Passwords | scrypt; lock after five wrong tries; the same answer for unknown logins |
| Two-step login | Each code once; recovery codes stored as hashes; required for administrators in production |
| Login tokens | 15 minutes; the refresh token changes at each use, and a copied old one ends the login |
| Rights | Checked by the backend at every request; a test tries every role on every request |
| Stored data | ABHA numbers and two-step secrets encrypted with AES-256-GCM; the disk by Atlas. A MongoDB on your own computer does not encrypt its files |
| Input | Unknown fields refused; searches treated as plain text; database operators refused |
| Limits | Per login and per address |
| Audit log | Every change, and every opening of a patient record; can only be added to |
| Server log | One line per request with a number, what it brought and got back; deleted after 3 days. No secrets; no patient data with `LOG_BODIES=safe`, and production refuses `full`. [How it works](INSTALL.md#server-log) |
| Settings | Production refuses test values |

Live updates: the backend tells open panels over Socket.IO only *that* a list changed; each panel then asks the API with its own rights. With several servers, panels at another server see the change after at most 30 seconds.

Known limits: the refresh token is kept in the browser tab's session storage, so a script injected into the panel could read it; an httpOnly cookie is planned for step 6. No outside security test has been done.

## Tests

Backend tests run against a real MongoDB with real requests. Browser tests go through the panel as every role, and through website and both apps in the browser: colour and logo, search, calendars, booking, payment with a simulated gateway, visits, stock and bills. Backend: 98 tests, website: 8, browser: 14.

Moving the data into an installed MongoDB was tried with 15,523 records; the installation from the MongoDB packages was not tried.
