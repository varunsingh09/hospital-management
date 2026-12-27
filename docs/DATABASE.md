# Database

MongoDB, 77 collections. This file is written from the models in `backend/src/models` by `npm --prefix backend run describe-db`.

- **Money** is a whole number of paise. **Times** are UTC; days are counted in Indian time.
- **Nothing is deleted.** Records get a status. Exceptions: expired logins, old messages, and `places`, which is read again from its file after an update. Audit log, consents, medical summaries, clinical records and stock movements can only be added to; the models refuse changes.
- **Rules that must always hold are unique indexes**, so they hold when two people act at the same moment: one booking per doctor and time, one patient per bed, one charge per source.
- **Changes to several collections run in a transaction**: UHID, patient, consent and audit entry together. That is why MongoDB must be a replica set; Atlas always is, and `npm run mongodb` sets up an installed one.
- **`__v`** is the version. A change names the version it has seen and is refused if somebody was faster.
- **`places`** holds states, cities and PIN codes of India for the lists in address forms. An entry without `source` was added by the hospital and survives updates.

## Relations

```mermaid
erDiagram
  patients ||--o{ admissions : ""
  encounters ||--o{ admissions : ""
  departments ||--o{ admissions : ""
  doctors ||--o{ admissions : ""
  patients ||--o{ ambulance_trips : ""
  ambulances ||--o{ ambulance_trips : ""
  users ||--o{ ambulance_trips : ""
  patients ||--o{ appointments : ""
  doctors ||--o{ appointments : ""
  departments ||--o{ appointments : ""
  encounters ||--o{ appointments : ""
  invoices ||--o{ appointments : ""
  users ||--o{ appointments : ""
  employees ||--o{ attendance : ""
  users ||--o{ attendance : ""
  employees ||--o{ attendance_requests : ""
  users ||--o{ attendance_requests : ""
  users ||--o{ audit_logs : ""
  patients ||--o{ audit_logs : ""
  users ||--o{ backup_runs : ""
  admissions ||--o{ bed_stays : ""
  beds ||--o{ bed_stays : ""
  wards ||--o{ bed_stays : ""
  users ||--o{ bed_stays : ""
  wards ||--o{ beds : ""
  admissions ||--o{ beds : ""
  patients ||--o{ clinical_records : ""
  encounters ||--o{ clinical_records : ""
  users ||--o{ clinical_records : ""
  patients ||--o{ consents : ""
  users ||--o{ consents : ""
  users ||--o{ data_breaches : ""
  users ||--o{ departments : ""
  users ||--o{ doctors : ""
  departments ||--o{ doctors : ""
  documents ||--o{ doctors : ""
  patients ||--o{ documents : ""
  users ||--o{ documents : ""
  employees ||--o{ duties : ""
  users ||--o{ duties : ""
  users ||--o{ employees : ""
  departments ||--o{ employees : ""
  patients ||--o{ encounters : ""
  departments ||--o{ encounters : ""
  doctors ||--o{ encounters : ""
  appointments ||--o{ encounters : ""
  departments ||--o{ equipment : ""
  vendors ||--o{ equipment : ""
  equipment ||--o{ equipment_jobs : ""
  users ||--o{ equipment_jobs : ""
  vendors ||--o{ expenses : ""
  documents ||--o{ expenses : ""
  users ||--o{ expenses : ""
  patients ||--o{ feedback : ""
  encounters ||--o{ feedback : ""
  doctors ||--o{ feedback : ""
  wards ||--o{ handovers : ""
  users ||--o{ handovers : ""
  users ||--o{ housekeeping_tasks : ""
  patients ||--o{ incidents : ""
  users ||--o{ incidents : ""
  patients ||--o{ insurance_claims : ""
  admissions ||--o{ insurance_claims : ""
  invoices ||--o{ insurance_claims : ""
  documents ||--o{ insurance_claims : ""
  patients ||--o{ invoice_items : ""
  encounters ||--o{ invoice_items : ""
  admissions ||--o{ invoice_items : ""
  invoices ||--o{ invoice_items : ""
  users ||--o{ invoice_items : ""
  invoices ||--o{ invoices : ""
  patients ||--o{ invoices : ""
  encounters ||--o{ invoices : ""
  admissions ||--o{ invoices : ""
  users ||--o{ invoices : ""
  patients ||--o{ lab_orders : ""
  encounters ||--o{ lab_orders : ""
  users ||--o{ lab_orders : ""
  lab_orders ||--o{ lab_results : ""
  lab_tests ||--o{ lab_results : ""
  patients ||--o{ lab_results : ""
  documents ||--o{ lab_results : ""
  users ||--o{ lab_results : ""
  employees ||--o{ leave_adjustments : ""
  users ||--o{ leave_adjustments : ""
  employees ||--o{ leaves : ""
  users ||--o{ leaves : ""
  patients ||--o{ medical_summaries : ""
  users ||--o{ medical_summaries : ""
  medicine_orders ||--o{ medicine_doses : ""
  admissions ||--o{ medicine_doses : ""
  patients ||--o{ medicine_doses : ""
  users ||--o{ medicine_doses : ""
  admissions ||--o{ medicine_orders : ""
  encounters ||--o{ medicine_orders : ""
  patients ||--o{ medicine_orders : ""
  users ||--o{ medicine_orders : ""
  medicines ||--o{ medicine_orders : ""
  users ||--o{ notifications : ""
  patients ||--o{ notifications : ""
  patients ||--o{ operations : ""
  admissions ||--o{ operations : ""
  doctors ||--o{ operations : ""
  users ||--o{ patients : ""
  users ||--o{ pay_runs : ""
  expenses ||--o{ pay_runs : ""
  pay_runs ||--o{ pay_slips : ""
  employees ||--o{ pay_slips : ""
  patients ||--o{ payments : ""
  invoices ||--o{ payments : ""
  users ||--o{ payments : ""
  patients ||--o{ prescriptions : ""
  encounters ||--o{ prescriptions : ""
  doctors ||--o{ prescriptions : ""
  prescriptions ||--o{ prescriptions : ""
  patients ||--o{ privacy_requests : ""
  users ||--o{ privacy_requests : ""
  vendors ||--o{ purchase_orders : ""
  users ||--o{ purchase_orders : ""
  payments ||--o{ refunds : ""
  invoices ||--o{ refunds : ""
  patients ||--o{ refunds : ""
  users ||--o{ refunds : ""
  permissions ||--o{ roles : ""
  departments ||--o{ services : ""
  users ||--o{ sessions : ""
  employees ||--o{ staff_documents : ""
  users ||--o{ staff_documents : ""
  medicines ||--o{ stock_batches : ""
  vendors ||--o{ stock_batches : ""
  purchase_orders ||--o{ stock_batches : ""
  medicines ||--o{ stock_movements : ""
  stock_batches ||--o{ stock_movements : ""
  users ||--o{ stock_movements : ""
  store_items ||--o{ store_movements : ""
  departments ||--o{ store_movements : ""
  store_requests ||--o{ store_movements : ""
  users ||--o{ store_movements : ""
  departments ||--o{ store_requests : ""
  users ||--o{ store_requests : ""
  departments ||--o{ users : ""
  departments ||--o{ wards : ""
  users ||--o{ waste_bags : ""
  waste_collections ||--o{ waste_bags : ""
  users ||--o{ waste_collections : ""
```

## admissions

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| patientId | id of patients | yes |  |
| encounterId | id of encounters | yes |  |
| departmentId | id of departments | yes |  |
| doctorId | id of doctors | yes |  |
| admittedAt | date | yes |  |
| expectedDischargeOn | date |  |  |
| reason | string | yes |  |
| attendant | object |  |  |
| payer | string | yes | SELF, INSURANCE, GOVERNMENT_SCHEME, CORPORATE |
| depositPaise | number |  |  |
| status | string | yes | ADMITTED, DISCHARGE_PLANNED, DISCHARGED, CANCELLED |
| dischargedAt | date |  |  |
| dischargeKind | string |  | RECOVERED, REFERRED, AGAINST_ADVICE, DECEASED |
| open | boolean |  |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"patientId":1}`, unique, only where `{"open":true}`
- `{"status":1,"admittedAt":-1}`
- `{"doctorId":1,"status":1}`

## ambulance_trips

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| kind | string | yes | PICKUP, DROP, TRANSFER |
| urgent | boolean |  |  |
| callerName | string | yes |  |
| callerMobile | string | yes |  |
| patientId | id of patients |  |  |
| patientName | string |  |  |
| pickup | string | yes |  |
| destination | string | yes |  |
| plannedAt | date |  |  |
| reason | string |  |  |
| status | string | yes | REQUESTED, ASSIGNED, ON_THE_WAY, PATIENT_ON_BOARD, COMPLETED, CANCELLED |
| open | boolean |  |  |
| busy | boolean |  |  |
| ambulanceId | id of ambulances |  |  |
| driver | string |  |  |
| driverMobile | string |  |  |
| attendant | string |  |  |
| assignedAt | date |  |  |
| leftAt | date |  |  |
| onBoardAt | date |  |  |
| endedAt | date |  |  |
| km | number |  |  |
| farePaise | number |  |  |
| freeReason | string |  |  |
| cancelReason | string |  |  |
| takenBy | id of users | yes |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"ambulanceId":1}`, unique, only where `{"busy":true}`
- `{"open":1,"createdAt":-1}`
- `{"createdAt":-1}`
- `{"patientId":1,"createdAt":-1}`

## ambulances

| Field | Type | Required | Values |
|---|---|---|---|
| plate | string | yes |  |
| name | string | yes |  |
| kind | string | yes | BASIC, ADVANCED, TRANSPORT, NEONATAL |
| driver | string |  |  |
| driverMobile | string |  |  |
| equipment | string |  |  |
| baseFarePaise | number | yes |  |
| freeKm | number | yes |  |
| perKmPaise | number | yes |  |
| insuranceUntil | string |  |  |
| fitnessUntil | string |  |  |
| pollutionUntil | string |  |  |
| outOfService | boolean |  |  |
| note | string |  |  |
| active | boolean |  |  |
| _id | id |  |  |

Indexes:

- `{"plate":1}`, unique

## appointments

| Field | Type | Required | Values |
|---|---|---|---|
| patientId | id of patients | yes |  |
| doctorId | id of doctors | yes |  |
| departmentId | id of departments | yes |  |
| startsAt | date | yes |  |
| endsAt | date | yes |  |
| token | number |  |  |
| kind | string | yes | NEW, FOLLOW_UP, TELECONSULTATION |
| source | string | yes | FRONT_DESK, APP, WEBSITE, PHONE |
| reason | string |  |  |
| status | string | yes | HELD, BOOKED, CHECKED_IN, IN_CONSULTATION, COMPLETED, CANCELLED, NO_SHOW |
| holdUntil | date |  |  |
| open | boolean |  |  |
| cancelReason | string |  |  |
| checkedInAt | date |  |  |
| startedAt | date |  |  |
| finishedAt | date |  |  |
| encounterId | id of encounters |  |  |
| invoiceId | id of invoices |  |  |
| bookedBy | id of users | yes |  |
| _id | id |  |  |

Indexes:

- `{"doctorId":1,"startsAt":1}`, unique, only where `{"open":true}`
- `{"patientId":1,"startsAt":-1}`
- `{"departmentId":1,"startsAt":1}`
- `{"startsAt":1,"status":1}`
- `{"status":1,"holdUntil":1}`

## attendance

| Field | Type | Required | Values |
|---|---|---|---|
| employeeId | id of employees | yes |  |
| day | string | yes |  |
| shift | string | yes | MORNING, EVENING, NIGHT, GENERAL |
| inAt | date |  |  |
| outAt | date |  |  |
| punches | list of documentarrayelement |  |  |
| workedMinutes | number |  |  |
| lateMinutes | number |  |  |
| earlyMinutes | number |  |  |
| note | string |  |  |
| status | string | yes | PRESENT, ABSENT, HALF_DAY, LEAVE, HOLIDAY |
| markedBy | id of users |  |  |
| _id | id |  |  |

Indexes:

- `{"employeeId":1,"day":1}`, unique
- `{"day":1,"status":1}`

## attendance_requests

| Field | Type | Required | Values |
|---|---|---|---|
| employeeId | id of employees | yes |  |
| day | string | yes |  |
| inAt | date | yes |  |
| outAt | date | yes |  |
| reason | string | yes |  |
| status | string | yes | REQUESTED, APPROVED, REJECTED |
| decidedBy | id of users |  |  |
| decidedAt | date |  |  |
| _id | id |  |  |

Indexes:

- `{"status":1,"createdAt":1}`
- `{"employeeId":1,"day":-1}`
- `{"employeeId":1,"day":1,"status":1}`, unique, only where `{"status":"REQUESTED"}`

## attendance_settings

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  |  |
| selfService | boolean |  |  |
| graceMinutes | number |  |  |
| halfDayMinutes | number |  |  |
| autoAbsent | boolean |  |  |
| weeklyOff | list of number |  |  |
| networks | list of string |  |  |
| shifts | object |  |  |

## audit_logs

| Field | Type | Required | Values |
|---|---|---|---|
| actorId | id of users |  |  |
| actorRole | string |  |  |
| action | string | yes |  |
| patientId | id of patients |  |  |
| targetId | string |  |  |
| data | mixed |  |  |
| ip | string |  |  |
| _id | id |  |  |

Indexes:

- `{"createdAt":-1}`
- `{"patientId":1,"createdAt":-1}`
- `{"actorId":1,"createdAt":-1}`
- `{"action":1,"createdAt":-1}`

## backup_runs

| Field | Type | Required | Values |
|---|---|---|---|
| kind | string | yes | AUTO, MANUAL, BEFORE_RESTORE, RESTORE |
| state | string | yes | RUNNING, DONE, FAILED |
| phase | string |  | LOADING, SWAPPING |
| busy | boolean |  |  |
| night | string |  |  |
| name | string |  |  |
| by | id of users |  |  |
| byName | string |  |  |
| bytes | number |  |  |
| records | number |  |  |
| finishedAt | date |  |  |
| error | string |  |  |
| warning | string |  |  |
| _id | id |  |  |

Indexes:

- `{"busy":1}`, unique, only where `{"busy":true}`
- `{"createdAt":-1}`
- `{"night":1,"kind":1}`

## backup_settings

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  |  |
| enabled | boolean |  |  |
| fromHour | number |  |  |
| toHour | number |  |  |
| keepDays | number |  |  |
| catchUp | boolean |  |  |

## bed_stays

| Field | Type | Required | Values |
|---|---|---|---|
| admissionId | id of admissions | yes |  |
| bedId | id of beds | yes |  |
| wardId | id of wards | yes |  |
| from | date | yes |  |
| to | date |  |  |
| open | boolean |  |  |
| dailyRatePaise | number | yes |  |
| movedBy | id of users | yes |  |
| _id | id |  |  |

Indexes:

- `{"bedId":1}`, unique, only where `{"open":true}`
- `{"admissionId":1}`, unique, only where `{"open":true}`
- `{"admissionId":1,"from":1}`

## beds

| Field | Type | Required | Values |
|---|---|---|---|
| wardId | id of wards | yes |  |
| number | string | yes |  |
| status | string | yes | AVAILABLE, RESERVED, OCCUPIED, CLEANING, MAINTENANCE |
| currentAdmissionId | id of admissions |  |  |
| _id | id |  |  |

Indexes:

- `{"wardId":1,"number":1}`, unique
- `{"status":1,"wardId":1}`

## brand_files

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  | logo |
| mime | string | yes | image/png, image/jpeg |
| data | buffer | yes |  |

## clinical_records

| Field | Type | Required | Values |
|---|---|---|---|
| recordId | string | yes |  |
| version | number | yes |  |
| patientId | id of patients | yes |  |
| encounterId | id of encounters | yes |  |
| kind | string | yes | CONSULTATION, PROGRESS_NOTE, VITALS, NURSING_NOTE, MEDICINE_GIVEN, INTAKE_OUTPUT, OPERATION_NOTE, DISCHARGE_SUMMARY |
| text | object |  |  |
| diagnoses | list of documentarrayelement |  |  |
| vitals | object |  |  |
| followUpOn | date |  |  |
| authorId | id of users | yes |  |
| signedAt | date |  |  |
| changeReason | string |  |  |
| _id | id |  |  |

Indexes:

- `{"recordId":1,"version":-1}`, unique
- `{"patientId":1,"createdAt":-1}`
- `{"encounterId":1,"kind":1,"createdAt":-1}`

## consents

| Field | Type | Required | Values |
|---|---|---|---|
| patientId | id of patients | yes |  |
| purpose | string | yes | TREATMENT, APP_ACCESS, INSURANCE_SHARING, HEALTH_MESSAGES, RESEARCH |
| given | boolean | yes |  |
| noticeVersion | string | yes |  |
| method | string | yes | SIGNED_FORM, APP, VERBAL_WITNESSED, WHATSAPP |
| givenBy | string | yes |  |
| recordedBy | id of users |  |  |
| _id | id |  |  |

Indexes:

- `{"patientId":1,"purpose":1,"createdAt":-1}`

## data_breaches

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| noticedAt | date | yes |  |
| happened | string |  |  |
| what | string | yes |  |
| data | string | yes |  |
| people | number | yes |  |
| effects | string |  |  |
| measures | string |  |  |
| boardToldAt | date |  |  |
| reportSentAt | date |  |  |
| peopleToldAt | date |  |  |
| certToldAt | date |  |  |
| status | string | yes | OPEN, CLOSED |
| enteredBy | id of users | yes |  |
| closedBy | id of users |  |  |
| closedAt | date |  |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"status":1,"noticedAt":-1}`

## departments

| Field | Type | Required | Values |
|---|---|---|---|
| code | string | yes |  |
| name | string | yes |  |
| kind | string | yes | CLINICAL, DIAGNOSTIC, SUPPORT |
| description | string |  |  |
| floor | string |  |  |
| extension | string |  |  |
| phone | string |  |  |
| email | string |  |  |
| headId | id of users |  |  |
| rooms | list of string |  |  |
| hours | list of documentarrayelement |  |  |
| active | boolean |  |  |
| _id | id |  |  |

Indexes:

- `{"code":1}`, unique
- `{"active":1,"name":1}`

## doctors

| Field | Type | Required | Values |
|---|---|---|---|
| userId | id of users | yes |  |
| departmentId | id of departments | yes |  |
| registrationNumber | string | yes |  |
| council | string |  |  |
| qualifications | list of string |  |  |
| specialities | list of string |  |  |
| languages | list of string |  |  |
| experienceYears | number |  |  |
| about | string |  |  |
| photoDocumentId | id of documents |  |  |
| slug | string | yes |  |
| consultationFeePaise | number | yes |  |
| followUpFeePaise | number |  |  |
| followUpDays | number |  |  |
| slotMinutes | number |  |  |
| schedule | list of documentarrayelement |  |  |
| leaves | list of documentarrayelement |  |  |
| listed | boolean |  |  |
| active | boolean |  |  |
| _id | id |  |  |

Indexes:

- `{"userId":1}`, unique
- `{"registrationNumber":1}`, unique
- `{"slug":1}`, unique
- `{"departmentId":1,"active":1}`

## documents

| Field | Type | Required | Values |
|---|---|---|---|
| patientId | id of patients |  |  |
| kind | string | yes | LAB_REPORT, RADIOLOGY, PRESCRIPTION, DISCHARGE_SUMMARY, CONSENT, INSURANCE, INVOICE, PHOTO, WEBSITE, OTHER |
| name | string | yes |  |
| mime | string | yes |  |
| bytes | number | yes |  |
| sha256 | string | yes |  |
| storageKey | string | yes |  |
| uploadedBy | id of users | yes |  |
| deletedAt | date |  |  |
| _id | id |  |  |

Indexes:

- `{"patientId":1,"kind":1,"createdAt":-1}`
- `{"storageKey":1}`, unique

## duties

| Field | Type | Required | Values |
|---|---|---|---|
| employeeId | id of employees | yes |  |
| day | string | yes |  |
| shift | string | yes | MORNING, EVENING, NIGHT, GENERAL, OFF |
| plannedBy | id of users | yes |  |
| _id | id |  |  |

Indexes:

- `{"employeeId":1,"day":1}`, unique
- `{"day":1}`

## employees

| Field | Type | Required | Values |
|---|---|---|---|
| userId | id of users |  |  |
| employeeNumber | string | yes |  |
| name | string | yes |  |
| designation | string | yes |  |
| departmentId | id of departments |  |  |
| joinedOn | date | yes |  |
| leftOn | date |  |  |
| kind | string | yes | PERMANENT, CONTRACT, VISITING, TRAINEE |
| monthlySalaryPaise | number |  |  |
| mobile | string |  |  |
| emergencyContact | object |  |  |
| shift | string |  | MORNING, EVENING, NIGHT, GENERAL |
| punchedAt | date |  |  |
| pay | object |  |  |
| _id | id |  |  |

Indexes:

- `{"employeeNumber":1}`, unique
- `{"userId":1}`, unique, only where `{"userId":{"$type":"objectId"}}`
- `{"departmentId":1,"leftOn":1}`

## encounters

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| patientId | id of patients | yes |  |
| kind | string | yes | OPD, IPD, EMERGENCY |
| departmentId | id of departments | yes |  |
| doctorId | id of doctors |  |  |
| appointmentId | id of appointments |  |  |
| triage | string |  | RED, ORANGE, YELLOW, GREEN, BLUE |
| complaint | string |  |  |
| startedAt | date | yes |  |
| endedAt | date |  |  |
| status | string | yes | OPEN, CLOSED, CANCELLED |
| outcome | string |  | DISCHARGED, ADMITTED, REFERRED, LEFT, DECEASED |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"patientId":1,"startedAt":-1}`
- `{"kind":1,"status":1,"startedAt":-1}`
- `{"doctorId":1,"startedAt":-1}`
- `{"appointmentId":1}`, unique, only where `{"appointmentId":{"$type":"objectId"}}`

## equipment

| Field | Type | Required | Values |
|---|---|---|---|
| code | string | yes |  |
| name | string | yes |  |
| kind | string | yes | MEDICAL, LABORATORY, IMAGING, IT, FURNITURE, BUILDING, OTHER |
| departmentId | id of departments |  |  |
| place | string |  |  |
| maker | string |  |  |
| model | string |  |  |
| serial | string |  |  |
| vendorId | id of vendors |  |  |
| boughtOn | string |  |  |
| pricePaise | number |  |  |
| warrantyUntil | string |  |  |
| contractUntil | string |  |  |
| calibrationUntil | string |  |  |
| serviceEveryDays | number |  |  |
| servicedOn | string |  |  |
| status | string | yes | WORKING, IN_REPAIR, RETIRED |
| note | string |  |  |
| _id | id |  |  |

Indexes:

- `{"code":1}`, unique
- `{"status":1,"name":1}`

## equipment_jobs

| Field | Type | Required | Values |
|---|---|---|---|
| equipmentId | id of equipment | yes |  |
| kind | string | yes | FAULT, SERVICE, CALIBRATION |
| text | string | yes |  |
| stopped | boolean |  |  |
| reportedBy | id of users | yes |  |
| status | string | yes | OPEN, DONE |
| result | string |  |  |
| doneOn | string |  |  |
| doneBy | string |  |  |
| costPaise | number |  |  |
| closedBy | id of users |  |  |
| _id | id |  |  |

Indexes:

- `{"status":1,"createdAt":-1}`
- `{"equipmentId":1,"createdAt":-1}`

## expenses

| Field | Type | Required | Values |
|---|---|---|---|
| category | string | yes |  |
| description | string | yes |  |
| vendorId | id of vendors |  |  |
| amountPaise | number | yes |  |
| gstPaise | number |  |  |
| paidOn | date | yes |  |
| method | string | yes | CASH, BANK, CARD, UPI, CHEQUE |
| reference | string |  |  |
| documentId | id of documents |  |  |
| status | string | yes | PENDING, APPROVED, REJECTED |
| enteredBy | id of users | yes |  |
| approvedBy | id of users |  |  |
| _id | id |  |  |

Indexes:

- `{"paidOn":-1,"category":1}`
- `{"status":1,"paidOn":1}`

## feedback

| Field | Type | Required | Values |
|---|---|---|---|
| patientId | id of patients | yes |  |
| encounterId | id of encounters |  |  |
| doctorId | id of doctors |  |  |
| rating | number | yes |  |
| comment | string |  |  |
| status | string | yes | NEW, IN_REVIEW, CLOSED |
| reply | string |  |  |
| _id | id |  |  |

Indexes:

- `{"status":1,"createdAt":-1}`
- `{"encounterId":1,"patientId":1}`, unique, only where `{"encounterId":{"$type":"objectId"}}`

## handovers

| Field | Type | Required | Values |
|---|---|---|---|
| wardId | id of wards | yes |  |
| day | string | yes |  |
| shift | string | yes | MORNING, EVENING, NIGHT |
| general | string |  |  |
| patients | list of documentarrayelement |  |  |
| by | id of users | yes |  |
| takenBy | id of users |  |  |
| takenAt | date |  |  |
| _id | id |  |  |

Indexes:

- `{"wardId":1,"createdAt":-1}`

## holidays

| Field | Type | Required | Values |
|---|---|---|---|
| day | string | yes |  |
| name | string | yes |  |
| _id | id |  |  |

Indexes:

- `{"day":1}`, unique

## hospital_settings

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  | hospital |
| name | string | yes |  |
| legalName | string |  |  |
| address | string |  |  |
| phone | string |  |  |
| emergencyPhone | string |  |  |
| email | string |  |  |
| gstin | string |  |  |
| registrationNumber | string |  |  |
| uhidPrefix | string | yes |  |
| consentNoticeVersion | string | yes |  |
| brandColor | string |  |  |
| logoAt | date |  |  |
| website | string |  |  |
| about | string |  |  |
| facilities | list of string |  |  |
| hours | list of documentarrayelement |  |  |

## housekeeping_tasks

| Field | Type | Required | Values |
|---|---|---|---|
| kind | string | yes | CLEANING, SPILL, LAUNDRY, REPAIR, WASTE, OTHER |
| place | string | yes |  |
| text | string |  |  |
| urgent | boolean |  |  |
| askedBy | id of users | yes |  |
| status | string | yes | OPEN, IN_WORK, DONE, CANCELLED |
| worker | string |  |  |
| startedAt | date |  |  |
| doneAt | date |  |  |
| closedBy | id of users |  |  |
| _id | id |  |  |

Indexes:

- `{"status":1,"urgent":-1,"createdAt":1}`
- `{"createdAt":-1}`

## incidents

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| kind | string | yes | MEDICINE, FALL, PRESSURE_SORE, INFECTION, NEEDLE_STICK, WRONG_PATIENT, BLOOD, EQUIPMENT, VIOLENCE, OTHER |
| harm | string | yes | NEAR_MISS, NO_HARM, MINOR, SERIOUS, DEATH |
| happenedAt | date | yes |  |
| place | string | yes |  |
| patientId | id of patients |  |  |
| description | string | yes |  |
| done | string |  |  |
| reportedBy | id of users |  |  |
| anonymous | boolean |  |  |
| status | string | yes | NEW, IN_REVIEW, CLOSED |
| cause | string |  |  |
| lessons | string |  |  |
| actions | list of documentarrayelement |  |  |
| reviewedBy | id of users |  |  |
| closedAt | date |  |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"status":1,"createdAt":-1}`
- `{"reportedBy":1,"createdAt":-1}`

## insurance_claims

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| patientId | id of patients | yes |  |
| admissionId | id of admissions |  |  |
| invoiceId | id of invoices |  |  |
| insurer | string | yes |  |
| tpa | string |  |  |
| policyNumber | string | yes |  |
| kind | string | yes | CASHLESS, REIMBURSEMENT |
| preAuth | object |  |  |
| claimedPaise | number |  |  |
| approvedPaise | number |  |  |
| settledPaise | number |  |  |
| deductions | string |  |  |
| status | string | yes | DRAFT, PRE_AUTH_REQUESTED, PRE_AUTH_APPROVED, SUBMITTED, QUERY, APPROVED, REJECTED, SETTLED |
| history | list of documentarrayelement |  |  |
| documentIds | list of ids of documents |  |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"status":1,"updatedAt":1}`
- `{"patientId":1,"createdAt":-1}`

## invoice_items

| Field | Type | Required | Values |
|---|---|---|---|
| description | string | yes |  |
| kind | string | yes | CONSULTATION, BED, PROCEDURE, LAB, MEDICINE, PACKAGE, OTHER |
| hsnSac | string |  |  |
| quantity | number | yes |  |
| unitPaise | number | yes |  |
| discountPaise | number | yes |  |
| gstBps | number | yes |  |
| taxablePaise | number | yes |  |
| taxPaise | number | yes |  |
| totalPaise | number | yes |  |
| referenceId | id |  |  |
| patientId | id of patients | yes |  |
| encounterId | id of encounters |  |  |
| admissionId | id of admissions |  |  |
| invoiceId | id of invoices |  |  |
| addedBy | id of users | yes |  |
| serviceDay | string |  |  |
| cancelledAt | date |  |  |
| cancelReason | string |  |  |
| discountReason | string |  |  |
| _id | id |  |  |

Indexes:

- `{"patientId":1,"invoiceId":1,"createdAt":1}`
- `{"admissionId":1,"invoiceId":1}`
- `{"kind":1,"referenceId":1}`, unique, only where `{"referenceId":{"$type":"objectId"}}`

## invoices

| Field | Type | Required | Values |
|---|---|---|---|
| number | string |  |  |
| kind | string | yes | INVOICE, CREDIT_NOTE |
| originalInvoiceId | id of invoices |  |  |
| patientId | id of patients | yes |  |
| encounterId | id of encounters |  |  |
| admissionId | id of admissions |  |  |
| status | string | yes | DRAFT, ISSUED, PARTLY_PAID, PAID, CANCELLED |
| issuedAt | date |  |  |
| issuedBy | id of users |  |  |
| billedTo | object |  |  |
| lines | list of documentarrayelement |  |  |
| taxablePaise | number | yes |  |
| cgstPaise | number | yes |  |
| sgstPaise | number | yes |  |
| igstPaise | number | yes |  |
| roundOffPaise | number | yes |  |
| totalPaise | number | yes |  |
| paidPaise | number | yes |  |
| depositPaise | number | yes |  |
| refundedPaise | number | yes |  |
| reason | string |  |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique, only where `{"number":{"$type":"string"}}`
- `{"patientId":1,"issuedAt":-1}`
- `{"status":1,"issuedAt":-1}`
- `{"admissionId":1}`

## lab_orders

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| patientId | id of patients | yes |  |
| encounterId | id of encounters |  |  |
| orderedBy | id of users | yes |  |
| priority | string | yes | ROUTINE, URGENT, STAT |
| tests | list of documentarrayelement |  |  |
| sampleBarcode | string |  |  |
| collectedAt | date |  |  |
| collectedBy | id of users |  |  |
| status | string | yes | ORDERED, COLLECTED, IN_PROGRESS, PARTLY_RELEASED, RELEASED, CANCELLED |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"patientId":1,"createdAt":-1}`
- `{"status":1,"priority":1,"createdAt":1}`
- `{"sampleBarcode":1}`, unique, only where `{"sampleBarcode":{"$type":"string"}}`

## lab_results

| Field | Type | Required | Values |
|---|---|---|---|
| orderId | id of lab_orders | yes |  |
| testId | id of lab_tests | yes |  |
| patientId | id of patients | yes |  |
| version | number | yes |  |
| values | list of documentarrayelement |  |  |
| impression | string |  |  |
| documentId | id of documents |  |  |
| enteredBy | id of users | yes |  |
| releasedBy | id of users |  |  |
| releasedAt | date |  |  |
| critical | boolean |  |  |
| acknowledgedBy | id of users |  |  |
| acknowledgedAt | date |  |  |
| changeReason | string |  |  |
| _id | id |  |  |

Indexes:

- `{"orderId":1,"testId":1,"version":-1}`, unique
- `{"patientId":1,"releasedAt":-1}`
- `{"critical":1,"createdAt":-1}`, only where `{"critical":true}`

## lab_tests

| Field | Type | Required | Values |
|---|---|---|---|
| code | string | yes |  |
| name | string | yes |  |
| section | string | yes | PATHOLOGY, BIOCHEMISTRY, MICROBIOLOGY, HAEMATOLOGY, RADIOLOGY, CARDIOLOGY |
| sample | string |  |  |
| pricePaise | number | yes |  |
| hoursToReport | number |  |  |
| active | boolean |  |  |
| parameters | list of documentarrayelement |  |  |
| _id | id |  |  |

Indexes:

- `{"code":1}`, unique
- `{"section":1,"active":1,"name":1}`

## leave_adjustments

| Field | Type | Required | Values |
|---|---|---|---|
| employeeId | id of employees | yes |  |
| kind | string | yes | CASUAL, SICK, EARNED, MATERNITY |
| year | number | yes |  |
| days | number | yes |  |
| reason | string | yes |  |
| by | id of users | yes |  |
| _id | id |  |  |

Indexes:

- `{"employeeId":1,"year":1}`

## leave_rules

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  |  |
| startsIn | number |  | 1, 4 |
| since | number |  |  |
| countFreeDays | boolean |  |  |
| employment | list of string |  |  |
| CASUAL.days | number |  |  |
| CASUAL.carry | number |  |  |
| SICK.days | number |  |  |
| SICK.carry | number |  |  |
| EARNED.days | number |  |  |
| EARNED.carry | number |  |  |
| MATERNITY.days | number |  |  |
| MATERNITY.carry | number |  |  |

## leaves

| Field | Type | Required | Values |
|---|---|---|---|
| employeeId | id of employees | yes |  |
| kind | string | yes | CASUAL, SICK, EARNED, MATERNITY, UNPAID |
| from | date | yes |  |
| to | date | yes |  |
| reason | string |  |  |
| status | string | yes | REQUESTED, APPROVED, REJECTED, CANCELLED |
| decidedBy | id of users |  |  |
| decidedAt | date |  |  |
| _id | id |  |  |

Indexes:

- `{"employeeId":1,"from":-1}`
- `{"status":1,"from":1}`

## login_codes

| Field | Type | Required | Values |
|---|---|---|---|
| mobile | string | yes |  |
| codeHash | string | yes |  |
| attempts | number |  |  |
| usedAt | date |  |  |
| expiresAt | date | yes |  |
| _id | id |  |  |

Indexes:

- `{"mobile":1,"createdAt":-1}`
- `{"expiresAt":1}`, deletes expired entries

## medical_summaries

| Field | Type | Required | Values |
|---|---|---|---|
| patientId | id of patients | yes |  |
| version | number | yes |  |
| bloodGroup | string |  |  |
| allergies | list of documentarrayelement |  |  |
| conditions | list of documentarrayelement |  |  |
| currentMedicines | list of string |  |  |
| notes | string |  |  |
| authorId | id of users | yes |  |
| _id | id |  |  |

Indexes:

- `{"patientId":1,"version":-1}`, unique

## medicine_doses

| Field | Type | Required | Values |
|---|---|---|---|
| orderId | id of medicine_orders | yes |  |
| admissionId | id of admissions | yes |  |
| patientId | id of patients | yes |  |
| dueAt | date |  |  |
| status | string | yes | GIVEN, HELD, REFUSED, NOT_AVAILABLE |
| at | date | yes |  |
| by | id of users | yes |  |
| checkedBy | id of users |  |  |
| wristband | boolean |  |  |
| note | string |  |  |
| valid | boolean |  |  |
| wrongBy | id of users |  |  |
| wrongAt | date |  |  |
| wrongReason | string |  |  |
| _id | id |  |  |

Indexes:

- `{"orderId":1,"dueAt":1}`, unique, only where `{"valid":true,"dueAt":{"$type":"date"}}`
- `{"admissionId":1,"at":-1}`

## medicine_orders

| Field | Type | Required | Values |
|---|---|---|---|
| admissionId | id of admissions | yes |  |
| encounterId | id of encounters | yes |  |
| patientId | id of patients | yes |  |
| orderedBy | id of users | yes |  |
| name | string | yes |  |
| medicineId | id of medicines |  |  |
| dose | string | yes |  |
| route | string | yes | ORAL, IV, IM, SC, INHALED, SKIN, EYE_EAR_NOSE, RECTAL, OTHER |
| kind | string | yes | REGULAR, WHEN_NEEDED, ONCE |
| times | list of number |  |  |
| from | date | yes |  |
| until | date |  |  |
| reason | string |  |  |
| hoursBetween | number |  |  |
| mostPerDay | number |  |  |
| instructions | string |  |  |
| highRisk | boolean |  |  |
| allergyOverride | string |  |  |
| check | object |  |  |
| stoppedAt | date |  |  |
| stoppedBy | id of users |  |  |
| stopReason | string |  |  |
| _id | id |  |  |

Indexes:

- `{"encounterId":1,"from":1}`
- `{"admissionId":1,"stoppedAt":1}`

## medicines

| Field | Type | Required | Values |
|---|---|---|---|
| code | string | yes |  |
| name | string | yes |  |
| generic | string |  |  |
| form | string |  |  |
| strength | string |  |  |
| manufacturer | string |  |  |
| hsn | string |  |  |
| schedule | string |  | NONE, H, H1, X, NARCOTIC |
| gstBps | number | yes |  |
| unit | string |  |  |
| reorderLevel | number | yes |  |
| rack | string |  |  |
| active | boolean |  |  |
| _id | id |  |  |

Indexes:

- `{"code":1}`, unique
- `{"name":1}`
- `{"generic":1}`

## message_templates

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  |  |
| channels | list of string |  |  |
| title | string | yes |  |
| text | string | yes |  |
| smsTemplateId | string |  |  |
| whatsappTemplate | string |  |  |
| whatsappLanguage | string |  |  |

## notifications

| Field | Type | Required | Values |
|---|---|---|---|
| event | string | yes |  |
| channel | string | yes | IN_APP, EMAIL, SMS, WHATSAPP, PUSH |
| userId | id of users |  |  |
| patientId | id of patients |  |  |
| referenceId | id |  |  |
| to | string |  |  |
| title | string | yes |  |
| body | string | yes |  |
| vars | mixed |  |  |
| link | string |  |  |
| status | string | yes | QUEUED, SENDING, SENT, DELIVERED, READ, FAILED, SKIPPED |
| attempts | number |  |  |
| sendAfter | date |  |  |
| sentAt | date |  |  |
| readAt | date |  |  |
| error | string |  |  |
| providerId | string |  |  |
| dedupeKey | string |  |  |
| expiresAt | date | yes |  |
| _id | id |  |  |

Indexes:

- `{"userId":1,"channel":1,"createdAt":-1}`
- `{"status":1,"sendAfter":1}`
- `{"createdAt":-1}`
- `{"referenceId":1,"status":1}`, only where `{"referenceId":{"$type":"objectId"}}`
- `{"providerId":1}`, only where `{"providerId":{"$type":"string"}}`
- `{"expiresAt":1}`, deletes expired entries
- `{"dedupeKey":1}`, unique, only where `{"dedupeKey":{"$type":"string"}}`

## operations

| Field | Type | Required | Values |
|---|---|---|---|
| patientId | id of patients | yes |  |
| admissionId | id of admissions |  |  |
| theatre | string | yes |  |
| procedure | string | yes |  |
| surgeonId | id of doctors | yes |  |
| team | list of documentarrayelement |  |  |
| startsAt | date | yes |  |
| endsAt | date | yes |  |
| status | string | yes | PLANNED, IN_PROGRESS, COMPLETED, POSTPONED, CANCELLED |
| checklist | list of documentarrayelement |  |  |
| _id | id |  |  |

Indexes:

- `{"theatre":1,"startsAt":1}`
- `{"surgeonId":1,"startsAt":1}`
- `{"patientId":1,"startsAt":-1}`

## patients

| Field | Type | Required | Values |
|---|---|---|---|
| uhid | string | yes |  |
| name | string | yes |  |
| gender | string | yes | FEMALE, MALE, OTHER |
| dateOfBirth | date | yes |  |
| dobEstimated | boolean |  |  |
| mobile | string |  |  |
| email | string |  |  |
| address | object |  |  |
| emergencyContact | object |  |  |
| abha | object |  |  |
| accountId | id of users |  |  |
| relation | string |  |  |
| careTeam | list of ids of users |  |  |
| status | string | yes | ACTIVE, INACTIVE, DECEASED |
| statusReason | string |  |  |
| registeredBy | id of users |  |  |
| source | string | yes | FRONT_DESK, APP, EMERGENCY |
| search | list of string | yes |  |
| _id | id |  |  |

Indexes:

- `{"uhid":1}`, unique
- `{"abha.hash":1}`, unique, only where `{"abha.hash":{"$type":"string"}}`
- `{"search":1}`
- `{"mobile":1,"dateOfBirth":1}`
- `{"accountId":1}`
- `{"careTeam":1,"createdAt":-1}`
- `{"status":1,"createdAt":-1}`

## pay_rules

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  |  |
| parts | list of documentarrayelement |  |  |
| restName | string |  |  |
| payOpenDays | boolean |  |  |
| pf | object |  |  |
| esi | object |  |  |
| professionalTax | object |  |  |

## pay_runs

| Field | Type | Required | Values |
|---|---|---|---|
| month | string | yes |  |
| status | string | yes | DRAFT, APPROVED, PAID |
| workedOnBy | list of ids of users |  |  |
| preparedAt | date |  |  |
| approvedBy | id of users |  |  |
| approvedAt | date |  |  |
| paidOn | string |  |  |
| method | string |  | BANK, CASH, CHEQUE, UPI |
| expenseId | id of expenses |  |  |
| _id | id |  |  |

Indexes:

- `{"month":1}`, unique

## pay_slips

| Field | Type | Required | Values |
|---|---|---|---|
| runId | id of pay_runs | yes |  |
| month | string | yes |  |
| employeeId | id of employees | yes |  |
| number | string | yes |  |
| name | string | yes |  |
| designation | string |  |  |
| employeeNumber | string |  |  |
| monthDays | number |  |  |
| employedDays | number |  |  |
| openDays | number |  |  |
| attendanceDays | number |  |  |
| payDays | number | yes |  |
| daysByHand | number |  |  |
| note | string |  |  |
| monthlyPaise | number | yes |  |
| extras | list of documentarrayelement |  |  |
| earnings | list of documentarrayelement |  |  |
| deductions | list of documentarrayelement |  |  |
| employer | list of documentarrayelement |  |  |
| wagesPaise | number | yes |  |
| grossPaise | number | yes |  |
| netPaise | number | yes |  |
| uan | string |  |  |
| esiNumber | string |  |  |
| _id | id |  |  |

Indexes:

- `{"runId":1,"employeeId":1}`, unique
- `{"employeeId":1,"month":-1}`

## payment_gateways

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  | RAZORPAY, CASHFREE, MOCK |
| enabled | boolean | yes |  |
| name | string |  |  |
| order | number |  |  |
| account | object |  |  |
| former | list of documentarrayelement |  |  |
| checkedAt | date |  |  |
| checkError | string |  |  |

## payments

| Field | Type | Required | Values |
|---|---|---|---|
| receiptNumber | string |  |  |
| patientId | id of patients | yes |  |
| invoiceId | id of invoices |  |  |
| purpose | string | yes | INVOICE, DEPOSIT, APPOINTMENT |
| method | string | yes | CASH, CARD, UPI, NET_BANKING, CHEQUE, INSURANCE, GATEWAY |
| gateway | string |  | RAZORPAY, CASHFREE, MOCK |
| gatewayKey | string |  |  |
| gatewayOrderId | string |  |  |
| gatewayPaymentId | string |  |  |
| amountPaise | number | yes |  |
| status | string | yes | CREATED, PAID, FAILED |
| idempotencyKey | string | yes |  |
| reference | string |  |  |
| receivedBy | id of users |  |  |
| paidAt | date |  |  |
| failureReason | string |  |  |
| refundedPaise | number | yes |  |
| checkout | mixed |  |  |
| _id | id |  |  |

Indexes:

- `{"idempotencyKey":1}`, unique
- `{"gateway":1,"gatewayOrderId":1}`, unique, only where `{"gatewayOrderId":{"$type":"string"}}`
- `{"gateway":1,"gatewayPaymentId":1}`, unique, only where `{"gatewayPaymentId":{"$type":"string"}}`
- `{"receiptNumber":1}`, unique, only where `{"receiptNumber":{"$type":"string"}}`
- `{"patientId":1,"createdAt":-1}`
- `{"status":1,"paidAt":-1}`
- `{"invoiceId":1}`

## permissions

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  |  |
| module | string | yes |  |
| description | string | yes |  |

## places

| Field | Type | Required | Values |
|---|---|---|---|
| state | string | yes |  |
| city | string | yes |  |
| also | list of string |  |  |
| pincodes | list of documentarrayelement |  |  |
| source | string |  |  |
| _id | id |  |  |

Indexes:

- `{"state":1,"city":1}`, unique
- `{"pincodes.code":1}`
- `{"source":1}`

## prescriptions

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| patientId | id of patients | yes |  |
| encounterId | id of encounters | yes |  |
| doctorId | id of doctors | yes |  |
| signedAt | date | yes |  |
| status | string | yes | ACTIVE, PARTLY_DISPENSED, DISPENSED, CANCELLED |
| replacesId | id of prescriptions |  |  |
| advice | string |  |  |
| allergyOverride | string |  |  |
| items | list of documentarrayelement |  |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"patientId":1,"signedAt":-1}`
- `{"encounterId":1}`
- `{"status":1,"signedAt":1}`

## privacy_requests

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| kind | string | yes | ACCESS, CORRECTION, ERASURE, WITHDRAWAL, NOMINATION, GRIEVANCE |
| patientId | id of patients |  |  |
| name | string | yes |  |
| contact | string | yes |  |
| text | string | yes |  |
| receivedOn | string | yes |  |
| dueOn | string | yes |  |
| identityChecked | string |  |  |
| status | string | yes | NEW, IN_WORK, DONE, REFUSED |
| answer | string |  |  |
| answeredOn | string |  |  |
| enteredBy | id of users | yes |  |
| handledBy | id of users |  |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"status":1,"dueOn":1}`
- `{"createdAt":-1}`

## purchase_orders

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| vendorId | id of vendors | yes |  |
| items | list of documentarrayelement |  |  |
| status | string | yes | DRAFT, APPROVED, SENT, PARTLY_RECEIVED, RECEIVED, CANCELLED |
| expectedOn | date |  |  |
| createdBy | id of users | yes |  |
| approvedBy | id of users |  |  |
| totalPaise | number | yes |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"vendorId":1,"createdAt":-1}`
- `{"status":1,"expectedOn":1}`

## refunds

| Field | Type | Required | Values |
|---|---|---|---|
| number | string |  |  |
| paymentId | id of payments | yes |  |
| invoiceId | id of invoices |  |  |
| patientId | id of patients | yes |  |
| amountPaise | number | yes |  |
| reason | string | yes |  |
| status | string | yes | REQUESTED, APPROVED, REJECTED, PAID, FAILED |
| requestedBy | id of users | yes |  |
| decidedBy | id of users |  |  |
| decidedAt | date |  |  |
| gatewayRefundId | string |  |  |
| creditNoteId | id of invoices |  |  |
| _id | id |  |  |

Indexes:

- `{"status":1,"createdAt":1}`
- `{"paymentId":1}`
- `{"patientId":1,"createdAt":-1}`

## roles

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  |  |
| name | string | yes |  |
| description | string |  |  |
| worksAs | string | yes | DOCTOR, NURSE, OTHER |
| needsMfa | boolean |  |  |
| permissions | list of string of permissions |  |  |
| off | list of string |  |  |
| system | boolean |  |  |
| usedAt | date |  |  |

## services

| Field | Type | Required | Values |
|---|---|---|---|
| code | string | yes |  |
| name | string | yes |  |
| departmentId | id of departments |  |  |
| kind | string | yes | CONSULTATION, BED, PROCEDURE, LAB, MEDICINE, PACKAGE, OTHER |
| pricePaise | number | yes |  |
| gstBps | number | yes |  |
| note | string |  |  |
| active | boolean |  |  |
| _id | id |  |  |

Indexes:

- `{"code":1}`, unique
- `{"departmentId":1,"active":1,"name":1}`
- `{"active":1,"name":1}`

## sessions

| Field | Type | Required | Values |
|---|---|---|---|
| userId | id of users | yes |  |
| refreshHash | string | yes |  |
| previousHash | string |  |  |
| device | string |  |  |
| ip | string |  |  |
| lastUsedAt | date |  |  |
| expiresAt | date | yes |  |
| revokedAt | date |  |  |
| pushToken | string |  |  |
| _id | id |  |  |

Indexes:

- `{"userId":1,"revokedAt":1}`
- `{"pushToken":1}`
- `{"expiresAt":1}`, deletes expired entries

## staff_documents

| Field | Type | Required | Values |
|---|---|---|---|
| employeeId | id of employees | yes |  |
| kind | string | yes | REGISTRATION, QUALIFICATION, IDENTITY, CONTRACT, POLICE_CHECK, VACCINATION, TRAINING, PRIVILEGE, OTHER |
| title | string | yes |  |
| number | string |  |  |
| issuedBy | string |  |  |
| issuedOn | string |  |  |
| expiresOn | string |  |  |
| level | string |  | INDEPENDENT, SUPERVISED |
| note | string |  |  |
| file | object |  |  |
| checkedBy | id of users |  |  |
| checkedAt | date |  |  |
| _id | id |  |  |

Indexes:

- `{"employeeId":1,"kind":1}`
- `{"expiresOn":1}`

## staff_files

| Field | Type | Required | Values |
|---|---|---|---|
| _id | id |  |  |
| sealed | string | yes |  |

## stock_batches

| Field | Type | Required | Values |
|---|---|---|---|
| medicineId | id of medicines | yes |  |
| batch | string | yes |  |
| expiresOn | date | yes |  |
| quantity | number | yes |  |
| costPaise | number | yes |  |
| mrpPaise | number | yes |  |
| vendorId | id of vendors |  |  |
| purchaseOrderId | id of purchase_orders |  |  |
| _id | id |  |  |

Indexes:

- `{"medicineId":1,"batch":1}`, unique
- `{"medicineId":1,"expiresOn":1}`
- `{"expiresOn":1}`

## stock_movements

| Field | Type | Required | Values |
|---|---|---|---|
| medicineId | id of medicines | yes |  |
| batchId | id of stock_batches | yes |  |
| kind | string | yes | PURCHASE, SALE, SALE_RETURN, VENDOR_RETURN, WARD_ISSUE, EXPIRED, DAMAGED, CORRECTION |
| change | number | yes |  |
| balance | number | yes |  |
| referenceId | id |  |  |
| reason | string |  |  |
| userId | id of users | yes |  |
| _id | id |  |  |

Indexes:

- `{"batchId":1,"createdAt":-1}`
- `{"medicineId":1,"createdAt":-1}`
- `{"kind":1,"createdAt":-1}`

## store_items

| Field | Type | Required | Values |
|---|---|---|---|
| code | string | yes |  |
| name | string | yes |  |
| category | string |  |  |
| unit | string | yes |  |
| quantity | number | yes |  |
| reorderLevel | number | yes |  |
| costPaise | number | yes |  |
| rack | string |  |  |
| active | boolean |  |  |
| _id | id |  |  |

Indexes:

- `{"code":1}`, unique
- `{"active":1,"name":1}`

## store_movements

| Field | Type | Required | Values |
|---|---|---|---|
| itemId | id of store_items | yes |  |
| kind | string | yes | RECEIVED, ISSUED, RETURNED, DAMAGED, CORRECTION |
| change | number | yes |  |
| balance | number | yes |  |
| costPaise | number |  |  |
| departmentId | id of departments |  |  |
| requestId | id of store_requests |  |  |
| reason | string |  |  |
| by | id of users | yes |  |
| _id | id |  |  |

Indexes:

- `{"itemId":1,"createdAt":-1}`
- `{"createdAt":-1}`

## store_requests

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| departmentId | id of departments | yes |  |
| items | list of documentarrayelement |  |  |
| note | string |  |  |
| status | string | yes | NEW, ISSUED, REFUSED |
| askedBy | id of users | yes |  |
| closedBy | id of users |  |  |
| closedAt | date |  |  |
| answer | string |  |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"status":1,"createdAt":1}`
- `{"askedBy":1,"createdAt":-1}`

## users

| Field | Type | Required | Values |
|---|---|---|---|
| role | string | yes |  |
| status | string | yes | ACTIVE, SUSPENDED |
| name | string |  |  |
| email | string |  |  |
| mobile | string |  |  |
| departmentId | id of departments |  |  |
| passwordHash | string |  |  |
| failedLogins | number |  |  |
| lockedUntil | date |  |  |
| passwordChangedAt | date |  |  |
| mfa | object |  |  |
| _id | id |  |  |

Indexes:

- `{"email":1}`, unique, only where `{"email":{"$type":"string"}}`
- `{"mobile":1}`, unique, only where `{"role":"PATIENT"}`
- `{"role":1,"status":1,"name":1}`
- `{"departmentId":1,"status":1}`

## vendors

| Field | Type | Required | Values |
|---|---|---|---|
| name | string | yes |  |
| gstin | string |  |  |
| drugLicence | string |  |  |
| contact | string |  |  |
| mobile | string |  |  |
| email | string |  |  |
| address | string |  |  |
| paymentDays | number |  |  |
| active | boolean |  |  |
| _id | id |  |  |

Indexes:

- `{"name":1}`
- `{"gstin":1}`, unique, only where `{"gstin":{"$type":"string"}}`

## wards

| Field | Type | Required | Values |
|---|---|---|---|
| departmentId | id of departments |  |  |
| code | string | yes |  |
| name | string | yes |  |
| kind | string | yes | GENERAL, SEMI_PRIVATE, PRIVATE, ICU, NICU, EMERGENCY, DAY_CARE |
| floor | string |  |  |
| gender | string |  | ANY, FEMALE, MALE |
| dailyRatePaise | number | yes |  |
| active | boolean |  |  |
| _id | id |  |  |

Indexes:

- `{"code":1}`, unique

## waste_bags

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| day | string | yes |  |
| category | string | yes | YELLOW, RED, WHITE, BLUE |
| place | string | yes |  |
| grams | number | yes |  |
| barcode | string |  |  |
| by | id of users | yes |  |
| collectionId | id of waste_collections |  |  |
| wrongReason | string |  |  |
| wrongBy | id of users |  |  |
| valid | boolean |  |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"collectionId":1,"createdAt":1}`
- `{"day":-1,"category":1}`
- `{"barcode":1}`, unique, only where `{"valid":true,"barcode":{"$type":"string"}}`

## waste_collections

| Field | Type | Required | Values |
|---|---|---|---|
| number | string | yes |  |
| at | date | yes |  |
| facility | string | yes |  |
| vehicle | string | yes |  |
| person | string | yes |  |
| slip | string |  |  |
| bags | number | yes |  |
| grams | number | yes |  |
| by | id of users | yes |  |
| _id | id |  |  |

Indexes:

- `{"number":1}`, unique
- `{"at":-1}`

## webhook_events

| Field | Type | Required | Values |
|---|---|---|---|
| _id | string |  |  |
| gateway | string | yes |  |
| type | string |  |  |
| payload | mixed |  |  |
| processedAt | date |  |  |

Indexes:

- `{"gateway":1,"createdAt":-1}`

## website_pages

| Field | Type | Required | Values |
|---|---|---|---|
| kind | string | yes | PAGE, SERVICE, FACILITY, PACKAGE, CAREER, ANNOUNCEMENT, FAQ |
| slug | string | yes |  |
| title | string | yes |  |
| summary | string |  |  |
| body | string |  |  |
| pricePaise | number |  |  |
| seo | object |  |  |
| order | number |  |  |
| publishedAt | date |  |  |
| _id | id |  |  |

Indexes:

- `{"kind":1,"slug":1}`, unique
- `{"kind":1,"publishedAt":1,"order":1}`
