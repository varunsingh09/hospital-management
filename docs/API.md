# API reference

Base address: `http://localhost:4000/api/v1`. Change host and port to your server.

Try requests in the browser at http://localhost:4000/docs (address, login and on/off are [settings](INSTALL.md#swagger)), or import [openapi.json](openapi.json) into Postman. **Every request below was run against a test server and the answers are real ones**, shortened where marked. All people are invented.

## Contents

- [Start here](#start-here)
- [Rules for all requests](#rules-for-all-requests)
- [Errors](#errors)
- [Login](#login)
- [My login](#my-login)
- [Ambulance](#ambulance)
- [Attendance](#attendance)
- [Online payments](#online-payments)
- [Backup](#backup)
- [Places](#places)
- [Hospital](#hospital)
- [Departments and wards](#departments-and-wards)
- [Notifications](#notifications)
- [Messages](#messages)
- [Doctors](#doctors)
- [Appointments](#appointments)
- [Visits and records](#visits-and-records)
- [Admissions](#admissions)
- [Emergency](#emergency)
- [Laboratory](#laboratory)
- [Pharmacy](#pharmacy)
- [Billing](#billing)
- [Insurance](#insurance)
- [Operations](#operations)
- [Staff matters](#staff-matters)
- [Website](#website)
- [Accounts and reports](#accounts-and-reports)
- [Patients](#patients)
- [Patient app](#patient-app)
- [Staff and roles](#staff-and-roles)

## Start here

The examples use shell variables. Run this once on a [test installation](INSTALL.md), in Linux, macOS or WSL, with `curl` and `jq` installed:

```bash
API=http://localhost:4000/api/v1
login() { curl -s -X POST "$API/auth/staff/login" -H "Content-Type: application/json" \
  -d "{\"email\":\"$1\",\"password\":\"$2\"}" | jq -r .accessToken; }

ADMIN=$(login owner@test.local test-owner-password)
DOCTOR=$(login doctor@test.local test-staff-password)
DESK=$(login reception@test.local test-staff-password)

# A patient: any Indian mobile number, test code 123456
curl -s -X POST "$API/auth/patient/code" -H "Content-Type: application/json" -d '{"mobile":"+919812345678"}'
PATIENT_TOKEN=$(curl -s -X POST "$API/auth/patient/login" -H "Content-Type: application/json" \
  -d '{"mobile":"+919812345678","code":"123456"}' | jq -r .accessToken)

# Ids used below
DEPARTMENT=$(curl -s "$API/departments" | jq -r '.[0].id')
PATIENT=$(curl -s "$API/patients?q=asha" -H "Authorization: Bearer $DESK" | jq -r '.items[0].id')
DOCTOR_ID=$(curl -s "$API/staff/clinical" -H "Authorization: Bearer $DESK" | jq -r '.[0].id')
```

Other variables, such as `$STAFF` or `$NEW_DEPARTMENT`, are the `id` from the answer of the request that created them.

**From a new patient to the medical part:** [log in](#login), [register](#patients) (`POST /patients`), choose the care team (`PUT .../care-team`), then the doctor writes the summary (`PUT .../medical`).

## Rules for all requests

- **Login:** send `Authorization: Bearer <access token>`. It works for 15 minutes; then use `/auth/refresh`.
- **Format:** JSON. Unknown fields are refused.
- **Times** are ISO 8601. Answers are in UTC; send any time zone, such as `+05:30`. A date of birth is `YYYY-MM-DD`.
- **Mobile numbers** are written `+919812345678`.
- **Lists** take `limit` (up to 100) and `offset`, and answer `{ "items": [...], "total": 128 }`. `sort=name` sorts over all pages, `sort=-name` the other way round; a name that a list does not know is answered with the possible ones.
- **`version`:** a patient record and its medical summary carry one. Send the one you have seen when you change something, so that nobody overwrites the work of somebody else.
- **`X-Request-Id`:** every answer has one. Send your own (8 to 64 letters, digits, `-`, `_`) to follow a request through several systems.
- **Requests per minute:** 300 per login, and fewer for logging in. The limits are set in `.env`.

## Errors

Every error has the same form. `message` is a text, or a list of texts for wrong fields:

```json
{ "statusCode": 400, "message": ["mobile must match /^\\+91[6-9]\\d{9}$/ regular expression"] }
```

| Status | Meaning |
|---|---|
| 400 | A field is missing or wrong |
| 401 | Not logged in, or the token has expired |
| 403 | Your role does not allow this, or you are not in the care team |
| 404 | Does not exist, or does not belong to you |
| 409 | Already exists, or somebody else changed it first |
| 423 | Locked after too many wrong tries |
| 429 | Too many requests |
| 500 | Problem on the server. The answer has a `requestId`; with it the cause is found in the server log |

## Login

Staff log in with a password, patients with a code by SMS. Answers hold an access token for all other requests and a refresh token for new ones.

### POST /auth/staff/login

Staff login. Answers with tokens, or with mfa CODE or SETUP and an mfaToken. No login needed. If two-step login is on for this person, the answer is `{"mfa":"CODE","mfaToken":"..."}`; continue with the next request. `{"mfa":"SETUP", "secret", "uri", ...}` means it has to be set up first: show `uri` as a QR code. After five wrong passwords the login is locked for 15 minutes (`423`).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `email` | text | yes |  |
| `password` | text | yes |  |

```bash
curl -X POST "$API/auth/staff/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"owner@test.local","password":"test-owner-password"}'
```

Answer: `200`, shortened

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2ff86e7ed49a9fe373f514...",
  "expiresInSeconds": 900,
  "user": {
    "id": "6b2ff86c0dbdebe5e4d9a77e",
    "role": "SUPER_ADMIN",
    "name": "Hospital owner",
    "email": "owner@test.local",
    "mobile": null
  }
}
```

### POST /auth/staff/mfa

Second step. During SETUP it also turns two-step login on and returns recovery codes. No login needed. `code` is the one from the authenticator app, or a recovery code. Each works once. After a setup the answer also holds `recoveryCodes`.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `mfaToken` | text | yes |  |
| `code` | text | yes | From the authenticator app, or a recovery code |

```bash
curl -X POST "$API/auth/staff/mfa" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "mfaToken": "$MFA_TOKEN",
  "code": "$CODE"
}
EOF
```

Answer: `200`, shortened

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2ff86e7ed49a9fe373f51d...",
  "expiresInSeconds": 900,
  "user": {
    "id": "6b2ff86c0dbdebe5e4d9a77e",
    "role": "SUPER_ADMIN",
    "name": "Hospital owner",
    "email": "owner@test.local",
    "mobile": null
  }
}
```

### POST /auth/patient/code

Send a login code to a patient's mobile. No login needed. On a test server the code is `TEST_LOGIN_CODE` from `.env`.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `mobile` | text | yes |  |

```bash
curl -X POST "$API/auth/patient/code" \
  -H "Content-Type: application/json" \
  -d '{"mobile":"+919812345678"}'
```

Answer: `200`

```json
{
  "sent": true,
  "expiresInSeconds": 300
}
```

### POST /auth/patient/login

Patient login with the code. No login needed. The code works once, for five minutes and five tries.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `mobile` | text | yes |  |
| `code` | text | yes |  |

```bash
curl -X POST "$API/auth/patient/login" \
  -H "Content-Type: application/json" \
  -d '{"mobile":"+919812345678","code":"123456"}'
```

Answer: `200`, shortened

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2ff86e7ed49a9fe373f521...",
  "expiresInSeconds": 900,
  "user": {
    "id": "6b2ff86ed6ba98bb5dbc75e3",
    "role": "PATIENT",
    "name": null,
    "email": null,
    "mobile": "+919812345678"
  }
}
```

### POST /auth/refresh

New tokens for a refresh token. No login needed. Store the new refresh token each time. The old one works only until the new one is used, so a request whose answer was lost can be repeated. Using an older one ends the login, because it may have been copied.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `refreshToken` | text | yes |  |

```bash
curl -X POST "$API/auth/refresh" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "refreshToken": "$REFRESH"
}
EOF
```

Answer: `200`, shortened

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2ff86e7ed49a9fe373f518...",
  "expiresInSeconds": 900,
  "user": {
    "id": "6b2ff86c0dbdebe5e4d9a7ac",
    "role": "RECEPTIONIST",
    "name": "Pooja Nair",
    "email": "reception@test.local",
    "mobile": null
  }
}
```

### POST /auth/logout

End this login. For every login.

```bash
curl -X POST "$API/auth/logout" \
  -H "Authorization: Bearer $DESK"
```

Answer: `204`, no content.

## My login

For everybody who is logged in.

### GET /me

Who I am and what I may do. For every login. The apps use `permissions` to decide what to show. The server checks them again at every request.

```bash
curl "$API/me" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`, shortened

```json
{
  "id": "6b2ff86c0dbdebe5e4d9a7ac",
  "role": "RECEPTIONIST",
  "roleName": "Receptionist",
  "worksAs": "OTHER",
  "name": "Pooja Nair",
  "email": "reception@test.local",
  "mobile": null,
  "permissions": [
    "patients.read",
    "patients.write",
    "careteam.manage",
    "appointments.read"
  ],
  "off": [],
  "blocked": [],
  "mfa": false,
  "mfaRequired": false
}
```

### PUT /me/push

The app on this phone gives its Firebase token, to receive push messages until the login ends. For every login. Only for the apps. The token belongs to this login and ends with it.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `token` | text | yes | Empty: no more push messages |

```bash
curl -X PUT "$API/me/push" \
  -H "Authorization: Bearer $PATIENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"token":"token-from-firebase"}'
```

Answer: `204`, no content.

### GET /me/sessions

Where I am logged in. For every login.

```bash
curl "$API/me/sessions" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`

```json
[
  {
    "id": "6b2ff86e7ed49a9fe373f518",
    "device": "curl/8.5.0",
    "ip": "127.0.0.1",
    "lastUsedAt": "2026-12-26T17:25:02.551Z",
    "createdAt": "2026-12-26T17:25:02.363Z",
    "current": true
  }
]
```

### DELETE /me/sessions/{id}

End one of my logins. For every login.

```bash
curl -X DELETE "$API/me/sessions/$SESSION" \
  -H "Authorization: Bearer $DESK"
```

Answer: `204`, no content.

### POST /me/password

Change my password; my other logins end. For every login.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `current` | text | yes |  |
| `next` | text | yes | at least 12 characters |

```bash
curl -X POST "$API/me/password" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d '{"current":"test-staff-password","next":"my new long password"}'
```

Answer: `204`, no content.

### POST /me/mfa/start

Begin two-step login; works after mfa/confirm. For every login. Show `uri` as a QR code. Nothing changes until the next request.

```bash
curl -X POST "$API/me/mfa/start" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "secret": "H5RUR2BFSMANXFNOIF6RG5KWRSJCTB3F",
  "uri": "otpauth://totp/Hospital%..."
}
```

### POST /me/mfa/confirm

Turn two-step login on; returns recovery codes once. For every login. The six digits from the authenticator app. The recovery codes are shown only here.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `code` | text | yes |  |

```bash
curl -X POST "$API/me/mfa/confirm" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "code": "$CODE"
}
EOF
```

Answer: `200`, shortened

```json
{
  "recoveryCodes": [
    "cc9005d4f9",
    "dd4374226a",
    "69f4e1df6c",
    "c46b823570"
  ]
}
```

## Ambulance

Ambulances, calls, trips and what they cost.

### GET /ambulances

Ambulances, whether they are free, and papers that run out. Right: `ambulance.read` (see ambulances and trips). `state` is `FREE`, `ON_TRIP`, `OUT_OF_SERVICE` or `CLOSED`. `papers` lists what has run out or does so within 30 days.

```bash
curl "$API/ambulances" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a803",
    "plate": "KA01AA0001",
    "name": "Ambulance 1",
    "kind": "ADVANCED",
    "driver": "Suresh Example",
    "driverMobile": "+919800020001",
    "equipment": "Ventilator, defibrillator, oxygen",
    "baseFarePaise": 150000,
    "freeKm": 10,
    "perKmPaise": 4000,
    "insuranceUntil": "2027-07-14",
    "fitnessUntil": "2027-10-22",
    "pollutionUntil": "2027-01-15",
    "outOfService": false,
    "active": true,
    "createdAt": "2026-12-26T17:25:00.802Z",
    "updatedAt": "2026-12-26T17:25:00.802Z",
    "state": "FREE",
    "trip": null,
    "papers": [
      {
        "paper": "pollution",
        "until": "2027-01-15",
        "over": false
      }
    ]
  }
]
```

### POST /ambulances

Add an ambulance. Right: `ambulance.fleet` (add and change ambulances and their prices).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `driver` | text | no |  |
| `driverMobile` | text | no |  |
| `equipment` | text | no | What is on board |
| `note` | text | no |  |
| `baseFarePaise` | number | no | Price of a trip, in paise |
| `freeKm` | number | no | Kilometres that the price of a trip includes. 0 to 1000 |
| `perKmPaise` | number | no | Each further kilometre, in paise |
| `insuranceUntil` | text | no |  |
| `fitnessUntil` | text | no |  |
| `pollutionUntil` | text | no |  |
| `plate` | text | yes |  |
| `name` | text | yes |  |
| `kind` | text | yes | one of `BASIC`, `ADVANCED`, `TRANSPORT`, `NEONATAL` |

```bash
curl -X POST "$API/ambulances" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"plate":"KA05MH2020","name":"Ambulance 3","kind":"BASIC","driver":"Ganesh Rao","driverMobile":"+919812300011","baseFarePaise":90000,"freeKm":10,"perKmPaise":2500,"insuranceUntil":"2027-07-14"}'
```

Answer: `201`

```json
{
  "plate": "KA05MH2020",
  "name": "Ambulance 3",
  "kind": "BASIC",
  "driver": "Ganesh Rao",
  "driverMobile": "+919812300011",
  "baseFarePaise": 90000,
  "freeKm": 10,
  "perKmPaise": 2500,
  "insuranceUntil": "2027-07-14",
  "outOfService": false,
  "active": true,
  "id": "6b2ff8727ed49a9fe373f601",
  "createdAt": "2026-12-26T17:25:06.931Z",
  "updatedAt": "2026-12-26T17:25:06.931Z"
}
```

### PATCH /ambulances/{id}

Change an ambulance, send it to the workshop or take it out for good. Right: `ambulance.fleet` (add and change ambulances and their prices).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `driver` | text | no |  |
| `driverMobile` | text | no |  |
| `equipment` | text | no | What is on board |
| `note` | text | no |  |
| `baseFarePaise` | number | no | Price of a trip, in paise |
| `freeKm` | number | no | Kilometres that the price of a trip includes. 0 to 1000 |
| `perKmPaise` | number | no | Each further kilometre, in paise |
| `insuranceUntil` | text | no |  |
| `fitnessUntil` | text | no |  |
| `pollutionUntil` | text | no |  |
| `name` | text | no |  |
| `kind` | text | no | one of `BASIC`, `ADVANCED`, `TRANSPORT`, `NEONATAL` |
| `outOfService` | true or false | no | In the workshop |
| `active` | true or false | no | false: sold or no longer used |

```bash
curl -X PATCH "$API/ambulances/$AMBULANCE" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"equipment":"Oxygen, stretcher","fitnessUntil":"2027-03-26"}'
```

Answer: `204`, no content.

### GET /ambulance-trips

Calls and trips. Open ones: urgent first, then the oldest; otherwise the newest first. Right: `ambulance.read` (see ambulances and trips). `open=true` shows only calls and trips that are not finished.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `open` | text | no | one of `true`, `false` |
| `day` | text | no | Day of the call |
| `ambulanceId` | text | no |  |

```bash
curl "$API/ambulance-trips?day=2026-12-26" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff8727ed49a9fe373f604",
      "number": "AM26-000001",
      "kind": "PICKUP",
      "urgent": true,
      "callerName": "Ravi Rao",
      "callerMobile": "+919812300012",
      "patientName": "Father of the caller",
      "pickup": "12 Example Street, near the temple",
      "destination": "Emergency",
      "reason": "Chest pain",
      "status": "COMPLETED",
      "open": false,
      "busy": false,
      "takenBy": "6b2ff86c0dbdebe5e4d9a7ac",
      "createdAt": "2026-12-26T17:25:06.977Z",
      "updatedAt": "2026-12-26T17:25:07.113Z",
      "ambulanceId": "6b2ff8727ed49a9fe373f601",
      "assignedAt": "2026-12-26T17:25:07.000Z",
      "attendant": "Mary Thomas",
      "driver": "Ganesh Rao",
      "driverMobile": "+919812300011",
      "leftAt": "2026-12-26T17:25:07.046Z",
      "onBoardAt": "2026-12-26T17:25:07.066Z",
      "endedAt": "2026-12-26T17:25:07.089Z",
      "farePaise": 101250,
      "km": 14.5,
      "patientId": "6b2ff8707ed49a9fe373f56e",
      "ambulance": {
        "id": "6b2ff8727ed49a9fe373f601",
        "plate": "KA05MH2020",
        "name": "Ambulance 3"
      },
      "patient": {
        "id": "6b2ff8707ed49a9fe373f56e",
        "uhid": "SDH26-000015",
        "name": "Unknown person",
        "gender": "MALE",
        "dateOfBirth": "1991-01-01T00:00:00.000Z"
      },
      "next": []
    }
  ],
  "total": 1
}
```

### POST /ambulance-trips

Take a call; with `ambulanceId` that ambulance is sent at once. Right: `ambulance.manage` (take calls and send ambulances).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `driver` | text | no | Empty: the usual driver of the ambulance |
| `driverMobile` | text | no |  |
| `attendant` | text | no | Nurse or technician who goes along |
| `kind` | text | yes | To the hospital, home, or to another hospital. one of `PICKUP`, `DROP`, `TRANSFER` |
| `urgent` | true or false | no |  |
| `callerName` | text | yes |  |
| `callerMobile` | text | yes |  |
| `patientId` | text | no |  |
| `patientName` | text | no | If the patient is not registered yet |
| `pickup` | text | yes |  |
| `destination` | text | yes |  |
| `plannedAt` | time | no | Empty: now |
| `reason` | text | no |  |
| `ambulanceId` | text | no | Send this ambulance at once |

```bash
curl -X POST "$API/ambulance-trips" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d '{"kind":"PICKUP","urgent":true,"callerName":"Ravi Rao","callerMobile":"+919812300012","patientName":"Father of the caller","pickup":"12 Example Street, near the temple","destination":"Emergency","reason":"Chest pain"}'
```

Answer: `201`

```json
{
  "number": "AM26-000001",
  "kind": "PICKUP",
  "urgent": true,
  "callerName": "Ravi Rao",
  "callerMobile": "+919812300012",
  "patientName": "Father of the caller",
  "pickup": "12 Example Street, near the temple",
  "destination": "Emergency",
  "reason": "Chest pain",
  "status": "REQUESTED",
  "open": true,
  "busy": false,
  "takenBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "id": "6b2ff8727ed49a9fe373f604",
  "createdAt": "2026-12-26T17:25:06.977Z",
  "updatedAt": "2026-12-26T17:25:06.977Z"
}
```

### POST /ambulance-trips/{id}/assign

Send an ambulance, or another one if the first breaks down. Right: `ambulance.manage` (take calls and send ambulances).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `driver` | text | no | Empty: the usual driver of the ambulance |
| `driverMobile` | text | no |  |
| `attendant` | text | no | Nurse or technician who goes along |
| `ambulanceId` | text | yes |  |

```bash
curl -X POST "$API/ambulance-trips/$TRIP/assign" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "ambulanceId": "$AMBULANCE",
  "attendant": "Mary Thomas"
}
EOF
```

Answer: `204`, no content.

### POST /ambulance-trips/{id}/step

Next step. At the end the price is worked out and charged to the patient. Right: `ambulance.manage` (take calls and send ambulances). In this order: `ON_THE_WAY`, `PATIENT_ON_BOARD`, `COMPLETED`. `CANCELLED` with a `reason` is possible until the patient is on board. The server works out the price from the ambulance and the kilometres.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `status` | text | yes | one of `ON_THE_WAY`, `PATIENT_ON_BOARD`, `COMPLETED`, `CANCELLED` |
| `km` | number | no | Needed at the end. 0 to 3000 |
| `freeReason` | text | no | Why nothing is charged. at least 3 characters |
| `reason` | text | no | Needed to cancel. at least 3 characters |

```bash
curl -X POST "$API/ambulance-trips/$TRIP/step" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d '{"status":"COMPLETED","km":14.5}'
```

Answer: `201`

```json
{
  "farePaise": 101250,
  "charged": false
}
```

### POST /ambulance-trips/{id}/patient

Say who it was, once the patient is registered. A finished trip is then charged. Right: `ambulance.manage` (take calls and send ambulances).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |

```bash
curl -X POST "$API/ambulance-trips/$TRIP/patient" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$CASE_PATIENT"
}
EOF
```

Answer: `204`, no content.

## Attendance

Check in and out, board of the day, register of the month, corrections.

### GET /me/attendance

My attendance: whether I am checked in, and one month. For every login. `here` is false if check-in is allowed only in the network of the hospital and this is another one. Without an employee record the answer is `{"employee": false}`.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `day` | text | no |  |

```bash
curl "$API/me/attendance" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`

```json
{
  "employee": true,
  "selfService": true,
  "here": true,
  "checkedIn": false,
  "since": null,
  "shift": "GENERAL",
  "begins": "2026-12-26T03:30:00.000Z",
  "ends": "2026-12-26T12:30:00.000Z",
  "month": "2026-12",
  "days": {
    "2026-12-01": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-02": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-03": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-04": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-05": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-06": {
      "status": "WEEK_OFF",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-07": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-08": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-09": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-10": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-11": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-12": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-13": {
      "status": "WEEK_OFF",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-14": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-15": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-16": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-17": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-18": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-19": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-20": {
      "status": "WEEK_OFF",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-21": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-22": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-23": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-24": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-25": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-26": {
      "status": "OPEN",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    },
    "2026-12-27": {
      "status": "WEEK_OFF",
      "shift": null,
      "inAt": null,
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    }
  },
  "totals": {
    "present": 0,
    "halfDays": 0,
    "absent": 0,
    "leave": 0,
    "unpaidLeave": 0,
    "holidays": 0,
    "weekOff": 3,
    "open": 23,
    "late": 0,
    "lateMinutes": 0,
    "workedMinutes": 0,
    "payDays": 3
  },
  "requests": []
}
```

### POST /me/attendance/in

Check in. For every login. `409`: checked in already.

```bash
curl -X POST "$API/me/attendance/in" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`

```json
{
  "day": "2026-12-26",
  "shift": "GENERAL",
  "checkedIn": true,
  "at": "2026-12-26T17:25:09.046Z",
  "lateMinutes": 835,
  "workedMinutes": 0
}
```

### POST /me/attendance/out

Check out. For every login. `409`: not checked in, or checked in less than a minute ago.

```bash
curl -X POST "$API/me/attendance/out" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`

```json
{
  "day": "2026-12-26",
  "shift": "GENERAL",
  "checkedIn": false,
  "at": "2026-12-26T17:26:10.100Z",
  "lateMinutes": 835,
  "workedMinutes": 1
}
```

### POST /me/attendance/corrections

Ask for a correction, for example after a forgotten check-out. For every login.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `text` | object | no | `complaint`, `history`, `examination`, `advice`, `body` |
| `diagnoses` | list of objects | no | each with `name`, `code`, `certainty` |
| `followUpOn` | text | no |  |
| `version` | number | yes | The version you have seen |
| `changeReason` | text | yes | at least 3 characters |

```bash
curl -X POST "$API/me/attendance/corrections" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"day":"2026-12-25","in":"09:00","out":"18:00","reason":"Forgot to check in"}'
```

Answer: `201`

```json
{
  "employeeId": "6b2ff86c0dbdebe5e4d9a7ed",
  "day": "2026-12-25",
  "inAt": "2026-12-25T03:30:00.000Z",
  "outAt": "2026-12-25T12:30:00.000Z",
  "reason": "Forgot to check in",
  "status": "REQUESTED",
  "id": "6b2ff8757ed49a9fe373f648",
  "createdAt": "2026-12-26T17:25:09.076Z",
  "updatedAt": "2026-12-26T17:25:09.076Z"
}
```

### GET /attendance/day

Board of one day: who is here, late, on leave or missing. Right: `attendance.manage` (see and correct attendance, decide about corrections).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `day` | text | no |  |

```bash
curl "$API/attendance/day?day=2026-12-26" \
  -H "Authorization: Bearer $HR"
```

Answer: `200`, shortened

```json
{
  "day": "2026-12-26",
  "counts": {
    "all": 7,
    "hereNow": 2,
    "came": 2,
    "late": 2,
    "leave": 0,
    "missing": 5,
    "requests": 0
  },
  "items": [
    {
      "employeeId": "6b2ff86c0dbdebe5e4d9a7ed",
      "number": "EMP26-000001",
      "name": "Dr Arjun Iyer",
      "designation": "Consultant",
      "department": "Cardiology",
      "hereNow": true,
      "status": "PRESENT",
      "shift": "GENERAL",
      "inAt": "2026-12-26T17:25:09.046Z",
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 835,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": null,
      "holiday": null
    }
  ]
}
```

### GET /attendance/register

Register of a month: every day of every employee, with totals. Right: `attendance.manage` (see and correct attendance, decide about corrections). `payDays`: present, paid leave, holidays and days off; a half day counts half.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `month` | text | yes |  |

```bash
curl "$API/attendance/register?month=2026-12" \
  -H "Authorization: Bearer $HR"
```

Answer: `200`, shortened

```json
{
  "month": "2026-12",
  "items": [
    {
      "employeeId": "6b2ff86c0dbdebe5e4d9a7ed",
      "number": "EMP26-000001",
      "name": "Dr Arjun Iyer",
      "designation": "Consultant",
      "days": {
        "2026-12-01": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-02": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-03": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-04": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-05": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-06": {
          "status": "WEEK_OFF",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-07": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-08": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-09": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-10": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-11": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-12": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-13": {
          "status": "WEEK_OFF",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-14": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-15": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-16": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-17": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-18": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-19": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-20": {
          "status": "WEEK_OFF",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-21": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-22": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-23": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-24": {
          "status": "OPEN",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-25": {
          "status": "PRESENT",
          "shift": "GENERAL",
          "inAt": "2026-12-25T03:30:00.000Z",
          "outAt": "2026-12-25T12:30:00.000Z",
          "workedMinutes": 540,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": "Forgot to check in",
          "holiday": null
        },
        "2026-12-26": {
          "status": "PRESENT",
          "shift": "GENERAL",
          "inAt": "2026-12-26T17:25:09.046Z",
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 835,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        },
        "2026-12-27": {
          "status": "WEEK_OFF",
          "shift": null,
          "inAt": null,
          "outAt": null,
          "workedMinutes": 0,
          "lateMinutes": 0,
          "earlyMinutes": 0,
          "forgot": false,
          "byHand": false,
          "note": null,
          "holiday": null
        }
      },
      "totals": {
        "present": 2,
        "halfDays": 0,
        "absent": 0,
        "leave": 0,
        "unpaidLeave": 0,
        "holidays": 0,
        "weekOff": 3,
        "open": 21,
        "late": 1,
        "lateMinutes": 835,
        "workedMinutes": 540,
        "payDays": 5
      }
    }
  ]
}
```

### GET /attendance/csv

Register of a month for Excel. Right: `attendance.manage` (see and correct attendance, decide about corrections).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `month` | text | yes |  |

```bash
curl -o attendance.csv "$API/attendance/csv?month=2026-12" \
  -H "Authorization: Bearer $HR"
```

Answer: `200`, the file.

### POST /attendance/punch

Check somebody in or out, for people without a login. Right: `attendance.manage` (see and correct attendance, decide about corrections).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `employeeId` | text | yes |  |
| `direction` | text | yes | one of `IN`, `OUT` |

```bash
curl -X POST "$API/attendance/punch" \
  -H "Authorization: Bearer $HR" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "employeeId": "$EMPLOYEE",
  "direction": "IN"
}
EOF
```

Answer: `200`

```json
{
  "day": "2026-12-26",
  "shift": "GENERAL",
  "checkedIn": true,
  "at": "2026-12-26T17:25:09.199Z",
  "lateMinutes": 835,
  "workedMinutes": 0
}
```

### PUT /attendance/entry

Enter or correct one day of somebody else, with the reason. Right: `attendance.manage` (see and correct attendance, decide about corrections). An end before the beginning is on the next day. Send `status` to decide yourself what the day counts as.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `employeeId` | text | yes |  |
| `day` | text | yes |  |
| `status` | text | no | Empty: worked out from the times. one of `PRESENT`, `ABSENT`, `HALF_DAY`, `LEAVE`, `HOLIDAY` |
| `in` | text | no |  |
| `out` | text | no | Before the beginning: on the next day |
| `shift` | text | no | one of `MORNING`, `EVENING`, `NIGHT`, `GENERAL` |
| `note` | text | yes | Why it is entered by hand. at least 3 characters |

```bash
curl -X PUT "$API/attendance/entry" \
  -H "Authorization: Bearer $HR" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "employeeId": "$EMPLOYEE",
  "day": "2026-12-25",
  "shift": "NIGHT",
  "in": "21:00",
  "out": "07:00",
  "note": "From the paper list"
}
EOF
```

Answer: `204`, no content.

### GET /attendance/corrections

Requests for corrections, open ones first. Right: `attendance.manage` (see and correct attendance, decide about corrections).

```bash
curl "$API/attendance/corrections" \
  -H "Authorization: Bearer $HR"
```

Answer: `200`

```json
[
  {
    "id": "6b2ff8757ed49a9fe373f648",
    "employeeId": "6b2ff86c0dbdebe5e4d9a7ed",
    "day": "2026-12-25",
    "inAt": "2026-12-25T03:30:00.000Z",
    "outAt": "2026-12-25T12:30:00.000Z",
    "reason": "Forgot to check in",
    "status": "REQUESTED",
    "createdAt": "2026-12-26T17:25:09.076Z",
    "updatedAt": "2026-12-26T17:25:09.076Z",
    "employee": {
      "id": "6b2ff86c0dbdebe5e4d9a7ed",
      "userId": "6b2ff86c0dbdebe5e4d9a7aa",
      "employeeNumber": "EMP26-000001",
      "name": "Dr Arjun Iyer",
      "designation": "Consultant"
    },
    "now": null
  }
]
```

### POST /attendance/corrections/{id}/decide

Approve or reject a correction of somebody else. Right: `attendance.manage` (see and correct attendance, decide about corrections).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `decision` | text | yes | one of `APPROVE`, `REJECT` |

```bash
curl -X POST "$API/attendance/corrections/$FIX/decide" \
  -H "Authorization: Bearer $HR" \
  -H "Content-Type: application/json" \
  -d '{"status":"APPROVED"}'
```

Answer: `204`, no content.

### GET /attendance/settings

Shift times and rules. Right: `attendance.manage` (see and correct attendance, decide about corrections).

```bash
curl "$API/attendance/settings" \
  -H "Authorization: Bearer $HR"
```

Answer: `200`

```json
{
  "autoAbsent": false,
  "graceMinutes": 10,
  "halfDayMinutes": 240,
  "networks": [],
  "selfService": true,
  "shifts": {
    "MORNING": {
      "from": 420,
      "to": 840
    },
    "EVENING": {
      "from": 840,
      "to": 1260
    },
    "NIGHT": {
      "from": 1260,
      "to": 420
    },
    "GENERAL": {
      "from": 540,
      "to": 1080
    }
  },
  "weeklyOff": [
    0
  ],
  "yourAddress": "127.0.0.1"
}
```

### PUT /attendance/settings

Change shift times and rules. Days that are over keep what was worked out. Right: `attendance.manage` (see and correct attendance, decide about corrections). Times are minutes after midnight in India: 540 is 9:00.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `selfService` | true or false | yes | Staff check in and out themselves |
| `graceMinutes` | number | yes | Later than this counts as late. 0 to 180 |
| `halfDayMinutes` | number | yes | Less work than this is half a day. 0 to 720 |
| `autoAbsent` | true or false | yes | A past working day without any entry counts as absent |
| `weeklyOff` | list of texts | yes | Days without work: 0 Sunday to 6 Saturday |
| `networks` | list of texts | no | Check-in only from these networks, such as 203.0.113.7 or 192.168.1.0/24. Empty: from everywhere |
| `shifts` | object | no | `MORNING`, `EVENING`, `NIGHT`, `GENERAL` |

```bash
curl -X PUT "$API/attendance/settings" \
  -H "Authorization: Bearer $HR" \
  -H "Content-Type: application/json" \
  -d '{"selfService":true,"graceMinutes":10,"halfDayMinutes":240,"autoAbsent":false,"weeklyOff":["0"],"networks":[],"shifts":{"MORNING":{"from":420,"to":840},"EVENING":{"from":840,"to":1260},"NIGHT":{"from":1260,"to":420},"GENERAL":{"from":540,"to":1080}}}'
```

Answer: `204`, no content.

## Online payments

Payment gateways: keys, on and off, connection check. Only for the super admin.

### GET /payment-gateways

Gateways, whether they are on, and what came in during the last 30 days. Secrets are never shown. Right: `gateways.manage` (set up online payments: gateways and their keys). Secrets are never in an answer. `source`: entered in the `PANEL` or in `.env` (`ENV`).

```bash
curl "$API/payment-gateways" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
[
  {
    "code": "RAZORPAY",
    "enabled": false,
    "name": "UPI, card or net banking",
    "order": 0,
    "source": null,
    "keyId": null,
    "live": false,
    "hasWebhookSecret": false,
    "webhook": "http://localhost:4000/api/v1/webhooks/razorpay",
    "checkedAt": null,
    "checkError": null,
    "last30Days": {
      "paid": 0,
      "paidPaise": 0,
      "started": 0
    }
  }
]
```

### PUT /payment-gateways/{code}

Switch a gateway on or off, name it, or enter new keys. Works at once. Right: `gateways.manage` (set up online payments: gateways and their keys). To connect Razorpay or Cashfree send `keyId`, `keySecret` and your own `password` too; Razorpay also takes `webhookSecret`. The keys are tried at the gateway before they are saved: `400` if it refuses them, `502` if it cannot be reached.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `enabled` | true or false | yes | Offered to patients. The keys are tried first |
| `name` | text | no | What patients read on the button |
| `order` | number | no | The lowest comes first. 0 to 99 |
| `keyId` | text | no | New keys: key id of Razorpay or app id of Cashfree. They need `keySecret` and `password` |
| `keySecret` | text | no | at least 8 characters |
| `webhookSecret` | text | no | Razorpay only: the secret of the webhook. at least 8 characters |
| `live` | true or false | no | Cashfree only: real payments. Empty: found out by trying. With Razorpay the key id says it |
| `password` | text | no | Your own password; needed to change keys |

```bash
curl -X PUT "$API/payment-gateways/MOCK" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"name":"Test payment, no money"}'
```

Answer: `204`, no content.

### POST /payment-gateways/{code}/check

Try the saved keys now. Moves no money. Right: `gateways.manage` (set up online payments: gateways and their keys). Here no keys are entered yet. With keys the answer is `{"ok": true, "error": null}`.

```bash
curl -X POST "$API/payment-gateways/RAZORPAY/check" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`

```json
{
  "ok": false,
  "error": "No keys are entered yet"
}
```

## Backup

Backup and restore of all data, only for the super admin.

### GET /backups

Backups, what runs now, and the settings. Right: `backups.manage` (back up and restore all data).

```bash
curl "$API/backups" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "settings": {
    "catchUp": false,
    "enabled": true,
    "fromHour": 2,
    "keepDays": 14,
    "toHour": 4
  },
  "folder": "/home/claude/hms/.data/backups-docs",
  "copyFolder": null,
  "late": false,
  "running": null,
  "items": [
    {
      "name": "hms-20261226-225511-manual.hmsbackup",
      "bytes": 997365,
      "at": "2026-12-26T17:25:11.000Z",
      "kind": "MANUAL",
      "records": 15861,
      "by": "Hospital owner",
      "warning": null
    }
  ],
  "history": []
}
```

### POST /backups

Make a backup now. People can go on working. Right: `backups.manage` (back up and restore all data). Answers at once; `GET /backups` shows `running` until it is done.

```bash
curl -X POST "$API/backups" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `202`

```json
{
  "id": "6b2ff8757ed49a9fe373f650"
}
```

### PUT /backups/settings

When automatic backups run and how long they are kept. Right: `backups.manage` (back up and restore all data).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `enabled` | true or false | yes |  |
| `fromHour` | number | yes | First hour, Indian time. 0 to 23 |
| `toHour` | number | yes | The backup begins before this hour. 0 to 23 |
| `keepDays` | number | yes | Older automatic backups are deleted. 1 to 3650 |
| `catchUp` | true or false | yes | If the computer was off at night: after the next start |

```bash
curl -X PUT "$API/backups/settings" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"fromHour":2,"toHour":4,"keepDays":14,"catchUp":false}'
```

Answer: `204`, no content.

### GET /backups/{name}/file

Download a backup. It is encrypted and needs the DATA_KEY of this hospital. Right: `backups.manage` (back up and restore all data).

```bash
curl -o backup.hmsbackup "$API/backups/$BACKUP/file" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, the file.

### POST /backups/{name}/check

Read the whole file and say whether it can be restored. Changes nothing. Right: `backups.manage` (back up and restore all data).

```bash
curl -X POST "$API/backups/$BACKUP/check" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`

```json
{
  "at": "2026-12-26T17:25:11.969Z",
  "records": 15861,
  "patients": 16
}
```

### POST /backups/{name}/restore

Replace all data by this backup. The present data is saved first; all logins end. Right: `backups.manage` (back up and restore all data). Answers when the file is checked; the restore then runs, and every other request gets `503`. Ask `GET /health` until it answers again. All logins have ended then.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `password` | text | yes | Your own password |

```bash
curl -X POST "$API/backups/$BACKUP/restore" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"password":"test-owner-password"}'
```

Answer: `202`

```json
{
  "id": "6b2ff8b27ed49a9fe373f65b"
}
```

### DELETE /backups/{name}

Delete a backup. The newest one stays. Right: `backups.manage` (back up and restore all data).

```bash
curl -X DELETE "$API/backups/$OLD_BACKUP" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `204`, no content.

## Places

State, city and PIN code of India, for addresses.

### GET /places/states

States and union territories of India. No login needed.

```bash
curl "$API/places/states"
```

Answer: `200`, shortened

```json
[
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam"
]
```

### GET /places/cities

Cities and towns of a state. No login needed.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `state` | text | yes |  |

```bash
curl "$API/places/cities?state=Goa"
```

Answer: `200`, shortened

```json
[
  {
    "city": "Aldona",
    "also": []
  }
]
```

### GET /places/pincodes

PIN codes of a city, with the names of post offices. No login needed.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `state` | text | yes |  |
| `city` | text | yes |  |

```bash
curl "$API/places/pincodes?state=Karnataka&city=Hubballi"
```

Answer: `200`, shortened

```json
[
  {
    "code": "580020",
    "area": "Hubballi, Hubballi Sarafkatta, Hubballi Tabibland"
  }
]
```

## Hospital

Name, settings, key figures and the server log.

### GET /health

Up, with a working database. No login needed. For a load balancer or monitoring.

```bash
curl "$API/health"
```

Answer: `200`

```json
{
  "status": "ok"
}
```

### GET /hospital

Name, contact, opening hours, facilities and the next holidays, for website and apps. No login needed.

```bash
curl "$API/hospital"
```

Answer: `200`, shortened

```json
{
  "facilities": [
    "Emergency, day and night",
    "Ambulance",
    "Pharmacy",
    "Parking"
  ],
  "hours": [
    {
      "weekday": 1,
      "fromMinute": 540,
      "toMinute": 1200
    }
  ],
  "name": "Sanjeevani Demo Hospital",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000",
  "brandColor": "#0f6b66",
  "logo": null,
  "holidays": []
}
```

### PUT /settings/logo

Logo for panel, website, apps and printed papers. PNG or JPEG, at most 120 KB. Empty: no logo. Right: `settings.manage` (change hospital settings). An empty `image` removes it. The public address of the logo is in `GET /hospital`.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `image` | text | yes | data:image/png;base64,... |

```bash
curl -X PUT "$API/settings/logo" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"image":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="}'
```

Answer: `204`, no content.

### GET /settings

Hospital settings. Right: `settings.manage` (change hospital settings).

```bash
curl "$API/settings" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-26T17:25:00.097Z",
  "facilities": [
    "Emergency, day and night",
    "Ambulance",
    "Pharmacy",
    "Parking"
  ],
  "hours": [
    {
      "weekday": 1,
      "fromMinute": 540,
      "toMinute": 1200
    }
  ],
  "name": "Sanjeevani Demo Hospital",
  "uhidPrefix": "SDH",
  "updatedAt": "2026-12-26T17:25:01.864Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
}
```

### PUT /settings

Change hospital settings. Right: `settings.manage` (change hospital settings).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `brandColor` | text | no | Colour of the hospital. Empty: the original one |
| `name` | text | yes |  |
| `legalName` | text | no |  |
| `address` | text | no |  |
| `phone` | text | no |  |
| `emergencyPhone` | text | no |  |
| `email` | text | no |  |
| `gstin` | text | no |  |
| `registrationNumber` | text | no |  |
| `uhidPrefix` | text | yes | For new UHIDs; existing ones stay |
| `consentNoticeVersion` | text | yes | Change it whenever the text of the privacy notice changes |
| `website` | text | no |  |
| `about` | text | no |  |
| `facilities` | list of texts | no | Such as Ambulance, Parking, Blood bank |
| `hours` | list of objects | no | each with `weekday`, `fromMinute`, `toMinute` |

```bash
curl -X PUT "$API/settings" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Sanjeevani Demo Hospital","uhidPrefix":"SDH","consentNoticeVersion":"1","address":"Demo address, Bengaluru 560001","phone":"+91 80 0000 0000","emergencyPhone":"+91 80 0000 0001"}'
```

Answer: `200`, shortened

```json
{
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-26T17:25:00.097Z",
  "facilities": [
    "Emergency, day and night",
    "Ambulance",
    "Pharmacy",
    "Parking"
  ],
  "hours": [
    {
      "weekday": 1,
      "fromMinute": 540,
      "toMinute": 1200
    }
  ],
  "name": "Sanjeevani Demo Hospital",
  "uhidPrefix": "SDH",
  "updatedAt": "2026-12-26T17:25:03.059Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
}
```

### GET /server-logs

Log of this server, newest first. Right: `logs.read` (read the server log). Shows the files of the server that answers. Search for the number from `X-Request-Id` to follow one request. With `LOG_DIR` empty, `on` is `false`.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `day` | text | no | Indian date; default: the newest |
| `level` | text | no | This level and more serious ones. one of `debug`, `info`, `warn`, `error` |
| `q` | text | no | Any text, such as a request number |
| `area` | text | no | Part, such as Request or Database; -Database: all others |

```bash
curl "$API/server-logs?level=info&limit=20" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "on": true,
  "days": [
    "2026-12-26",
    "2026-12-25"
  ],
  "items": [
    {
      "id": "0",
      "time": "2026-12-26T17:25:08.518Z",
      "level": "info",
      "area": "Request",
      "message": "GET /api/v1/dashboard 200 48 ms",
      "requestId": "e5dbe35e-c175-41b0-859d-4a7372785061",
      "userId": "6b2ff86c0dbdebe5e4d9a77e",
      "role": "SUPER_ADMIN",
      "method": "GET",
      "path": "/api/v1/dashboard",
      "status": 200,
      "ms": 48,
      "ip": "127.0.0.1",
      "query": {
        "from": "2026-12-01T00:00:00+05:30"
      },
      "response": {
        "from": "2026-11-30T18:30:00.000Z",
        "to": "2026-12-26T17:25:08.475Z",
        "before": {
          "patients": "[number]",
          "opd": "[number]"
        },
        "hours": [
          {
            "hour": "[number]",
            "appointments": "[number]",
            "done": "[number]"
          }
        ],
        "wards": [
          {
            "name": "[text, 13]",
            "total": 2,
            "occupied": "[number]"
          }
        ],
        "patients": {
          "total": 16,
          "newToday": "[number]",
          "inPeriod": "[number]"
        },
        "days": [
          {
            "day": "2026-12-06",
            "patients": "[number]"
          }
        ],
        "genders": [
          {
            "gender": "[text, 6]",
            "patients": "[number]"
          }
        ],
        "sources": [
          {
            "source": "FRONT_DESK",
            "patients": "[number]"
          }
        ],
        "staff": "[number]",
        "departments": "[number]",
        "beds": {
          "total": 24,
          "available": "[number]",
          "occupied": "[number]",
          "cleaning": "[number]",
          "maintenance": "[number]"
        },
        "appointments": {
          "today": "[number]",
          "waiting": "[number]",
          "done": "[number]",
          "missed": "[number]",
          "cancelled": "[number]"
        },
        "opd": "[number]",
        "inpatients": "[number]",
        "emergency": "[number]",
        "doctors": {
          "total": 3,
          "today": "[number]"
        }
      }
    }
  ],
  "total": 19933
}
```

### GET /dashboard

Key figures of the modules that exist; default: last 30 days. Right: `reports.read` (see dashboard and patient reports). Days are counted in Indian time.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `from` | time | no |  |
| `to` | time | no |  |

```bash
curl "$API/dashboard?from=2026-12-01T00:00:00%2B05:30" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "from": "2026-11-30T18:30:00.000Z",
  "to": "2026-12-26T17:25:08.475Z",
  "before": {
    "patients": 0,
    "opd": 0
  },
  "hours": [
    {
      "hour": 22,
      "appointments": 3,
      "done": 1
    }
  ],
  "wards": [
    {
      "name": "Day care ward",
      "total": 2,
      "occupied": 0
    }
  ],
  "patients": {
    "total": 16,
    "newToday": 5,
    "inPeriod": 16
  },
  "days": [
    {
      "day": "2026-12-06",
      "patients": 1
    }
  ],
  "genders": [
    {
      "gender": "FEMALE",
      "patients": 9
    }
  ],
  "sources": [
    {
      "source": "FRONT_DESK",
      "patients": 12
    }
  ],
  "staff": 12,
  "departments": 10,
  "beds": {
    "total": 24,
    "available": 21,
    "occupied": 0,
    "cleaning": 3,
    "maintenance": 0
  },
  "appointments": {
    "today": 3,
    "waiting": 0,
    "done": 1,
    "missed": 0,
    "cancelled": 0
  },
  "opd": 3,
  "inpatients": 0,
  "emergency": 0,
  "doctors": {
    "total": 3,
    "today": 2
  }
}
```

## Departments and wards

Departments, wards, beds, services with prices, and holidays.

### GET /departments

Open departments. No login needed.

```bash
curl "$API/departments"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a780",
    "code": "CARD",
    "name": "Cardiology",
    "kind": "CLINICAL",
    "floor": "First floor",
    "hours": []
  }
]
```

### POST /departments

Add a department. Right: `departments.manage` (change departments).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `description` | text | no |  |
| `floor` | text | no |  |
| `extension` | text | no |  |
| `phone` | text | no |  |
| `email` | text | no |  |
| `headId` | text | no | Staff id of the head of department. Empty text: nobody |
| `rooms` | list of texts | no | Consulting or treatment rooms |
| `hours` | list of objects | no | each with `weekday`, `fromMinute`, `toMinute` |
| `code` | text | yes |  |
| `name` | text | yes |  |
| `kind` | text | yes | one of `CLINICAL`, `DIAGNOSTIC`, `SUPPORT` |

```bash
curl -X POST "$API/departments" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"code":"NEUR","name":"Neurology","kind":"CLINICAL","floor":"Second floor"}'
```

Answer: `201`

```json
{
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "id": "6b2ff86f7ed49a9fe373f53d",
  "createdAt": "2026-12-26T17:25:03.156Z",
  "updatedAt": "2026-12-26T17:25:03.156Z"
}
```

### GET /departments/all

All departments, closed ones too, with head and size of the team. Right: `departments.manage` (change departments).

```bash
curl "$API/departments/all" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a780",
    "code": "CARD",
    "name": "Cardiology",
    "kind": "CLINICAL",
    "floor": "First floor",
    "rooms": [],
    "active": true,
    "hours": [],
    "createdAt": "2026-12-26T17:25:00.157Z",
    "updatedAt": "2026-12-26T17:25:00.157Z",
    "head": null,
    "staff": 2
  }
]
```

### GET /departments/{id}

One department with its head, team, services and wards. Right: `departments.manage` (change departments).

```bash
curl "$API/departments/$NEW_DEPARTMENT" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`

```json
{
  "id": "6b2ff86f7ed49a9fe373f53d",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-26T17:25:03.156Z",
  "updatedAt": "2026-12-26T17:25:03.183Z",
  "extension": "204",
  "head": null,
  "staff": [],
  "services": [],
  "wards": []
}
```

### PATCH /departments/{id}

Change or close a department. Right: `departments.manage` (change departments). `active: false` closes a department. It is not deleted.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `description` | text | no |  |
| `floor` | text | no |  |
| `extension` | text | no |  |
| `phone` | text | no |  |
| `email` | text | no |  |
| `headId` | text | no | Staff id of the head of department. Empty text: nobody |
| `rooms` | list of texts | no | Consulting or treatment rooms |
| `hours` | list of objects | no | each with `weekday`, `fromMinute`, `toMinute` |
| `name` | text | no |  |
| `kind` | text | no | one of `CLINICAL`, `DIAGNOSTIC`, `SUPPORT` |
| `active` | true or false | no |  |

```bash
curl -X PATCH "$API/departments/$NEW_DEPARTMENT" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"extension":"204","active":true}'
```

Answer: `200`

```json
{
  "id": "6b2ff86f7ed49a9fe373f53d",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-26T17:25:03.156Z",
  "updatedAt": "2026-12-26T17:25:03.183Z",
  "extension": "204"
}
```

### POST /departments/{id}/staff

Put a staff member into this department; it leaves the earlier one. Right: `departments.manage` (change departments).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `userId` | text | yes |  |

```bash
curl -X POST "$API/departments/$NEW_DEPARTMENT/staff" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "userId": "$DOCTOR_ID"
}
EOF
```

Answer: `204`, no content.

### DELETE /departments/{id}/staff/{userId}

Take a staff member out of this department. The login stays. Right: `departments.manage` (change departments).

```bash
curl -X DELETE "$API/departments/$NEW_DEPARTMENT/staff/$DOCTOR_ID" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `204`, no content.

### GET /wards

Wards with their beds. Right: `admissions.read` (see admissions, wards and beds).

```bash
curl "$API/wards" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a798",
    "departmentId": "6b2ff86c0dbdebe5e4d9a784",
    "code": "ICU",
    "name": "Intensive care",
    "kind": "ICU",
    "floor": "First floor",
    "gender": "ANY",
    "dailyRatePaise": 900000,
    "active": true,
    "createdAt": "2026-12-26T17:25:00.173Z",
    "updatedAt": "2026-12-26T17:25:00.173Z",
    "beds": [
      {
        "id": "6b2ff86c0dbdebe5e4d9a799",
        "number": "ICU-1",
        "status": "CLEANING"
      }
    ]
  }
]
```

### POST /wards

Add a ward. Right: `beds.manage` (set up wards and beds).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `code` | text | yes |  |
| `name` | text | yes |  |
| `kind` | text | yes | one of `GENERAL`, `SEMI_PRIVATE`, `PRIVATE`, `ICU`, `NICU`, `EMERGENCY`, `DAY_CARE` |
| `dailyRatePaise` | number | yes | Price of a bed for one day, in paise |
| `departmentId` | text | no |  |
| `floor` | text | no |  |
| `gender` | text | no | one of `ANY`, `FEMALE`, `MALE` |

```bash
curl -X POST "$API/wards" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"code":"W9","name":"Day care ward","kind":"DAY_CARE","dailyRatePaise":150000,"floor":"Ground floor"}'
```

Answer: `201`

```json
{
  "code": "W9",
  "name": "Day care ward",
  "kind": "DAY_CARE",
  "floor": "Ground floor",
  "gender": "ANY",
  "dailyRatePaise": 150000,
  "active": true,
  "id": "6b2ff8747ed49a9fe373f622",
  "createdAt": "2026-12-26T17:25:08.000Z",
  "updatedAt": "2026-12-26T17:25:08.000Z",
  "beds": []
}
```

### PATCH /wards/{id}

Change or close a ward. A ward with patients cannot be closed. Right: `beds.manage` (set up wards and beds). Send only what changes. An empty text for `departmentId` takes the department away.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `name` | text | no |  |
| `kind` | text | no | one of `GENERAL`, `SEMI_PRIVATE`, `PRIVATE`, `ICU`, `NICU`, `EMERGENCY`, `DAY_CARE` |
| `dailyRatePaise` | number | no |  |
| `departmentId` | text | no |  |
| `floor` | text | no |  |
| `gender` | text | no | one of `ANY`, `FEMALE`, `MALE` |
| `active` | true or false | no |  |

```bash
curl -X PATCH "$API/wards/$WARD" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"dailyRatePaise":160000}'
```

Answer: `204`, no content.

### POST /wards/{id}/beds

Add beds with consecutive numbers. Right: `beds.manage` (set up wards and beds).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `from` | number | yes | First number. 1 to 9999 |
| `count` | number | yes | How many beds. 1 to 100 |
| `prefix` | text | no | Put before each number |

```bash
curl -X POST "$API/wards/$WARD/beds" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"from":901,"count":3}'
```

Answer: `201`, shortened

```json
[
  {
    "id": "6b2ff8747ed49a9fe373f624",
    "number": "901",
    "status": "AVAILABLE"
  }
]
```

### PATCH /beds/{id}

Free, being cleaned or out of use. Not for a bed with a patient. Right: `beds.manage` (set up wards and beds).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `status` | text | yes | one of `AVAILABLE`, `CLEANING`, `MAINTENANCE` |

```bash
curl -X PATCH "$API/beds/$BED" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"status":"CLEANING"}'
```

Answer: `204`, no content.

### DELETE /beds/{id}

Remove a bed that was entered by mistake. A bed that was ever used stays. Right: `beds.manage` (set up wards and beds).

```bash
curl -X DELETE "$API/beds/$BED_2" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `204`, no content.

### GET /services

Services with prices. Right: `services.manage` (change services and prices).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `q` | text | no | Part of the name, or start of the code |
| `departmentId` | text | no |  |
| `active` | text | no | one of `true`, `false` |

```bash
curl "$API/services?q=ecg" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "items": [
    {
      "id": "6b2ff86c0dbdebe5e4d9a7a5",
      "code": "ECG",
      "name": "ECG",
      "departmentId": "6b2ff86c0dbdebe5e4d9a780",
      "kind": "PROCEDURE",
      "pricePaise": 30000,
      "gstBps": 0,
      "note": "Example price",
      "active": true,
      "createdAt": "2026-12-26T17:25:00.181Z",
      "updatedAt": "2026-12-26T17:25:00.181Z"
    }
  ],
  "total": 2
}
```

### POST /services

Add a service. Right: `services.manage` (change services and prices).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `code` | text | yes |  |
| `name` | text | yes |  |
| `kind` | text | yes | one of `CONSULTATION`, `PROCEDURE`, `LAB`, `PACKAGE`, `OTHER` |
| `pricePaise` | number | yes | In paise: 80000 is ₹800 |
| `gstBps` | number | no | GST in basis points: 1800 is 18%. 0: exempt. 0 to 2800 |
| `departmentId` | text | no |  |
| `note` | text | no |  |

```bash
curl -X POST "$API/services" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"code":"ECG-1","name":"ECG","kind":"PROCEDURE","pricePaise":30000}'
```

Answer: `201`

```json
{
  "code": "ECG-1",
  "name": "ECG",
  "kind": "PROCEDURE",
  "pricePaise": 30000,
  "gstBps": 0,
  "active": true,
  "id": "6b2ff8747ed49a9fe373f62b",
  "createdAt": "2026-12-26T17:25:08.138Z",
  "updatedAt": "2026-12-26T17:25:08.138Z"
}
```

### PATCH /services/{id}

Change a service or its price. The audit log keeps the old price. Right: `services.manage` (change services and prices).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `name` | text | no |  |
| `kind` | text | no | one of `CONSULTATION`, `PROCEDURE`, `LAB`, `PACKAGE`, `OTHER` |
| `pricePaise` | number | no |  |
| `gstBps` | number | no | 0 to 2800 |
| `departmentId` | text | no |  |
| `note` | text | no |  |
| `active` | true or false | no |  |

```bash
curl -X PATCH "$API/services/$SERVICE" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"pricePaise":35000}'
```

Answer: `204`, no content.

### GET /holidays

Holidays from the beginning of this year. No login needed.

```bash
curl "$API/holidays"
```

Answer: `200`

```json
[
  {
    "id": "6b2ff8747ed49a9fe373f62e",
    "day": "2027-08-15",
    "name": "Independence Day",
    "createdAt": "2026-12-26T17:25:08.198Z",
    "updatedAt": "2026-12-26T17:25:08.198Z"
  }
]
```

### POST /holidays

Add a holiday. Right: `settings.manage` (change hospital settings).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `day` | text | yes |  |
| `name` | text | yes |  |

```bash
curl -X POST "$API/holidays" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"day":"2027-08-15","name":"Independence Day"}'
```

Answer: `201`

```json
{
  "day": "2027-08-15",
  "name": "Independence Day",
  "id": "6b2ff8747ed49a9fe373f62e",
  "createdAt": "2026-12-26T17:25:08.198Z",
  "updatedAt": "2026-12-26T17:25:08.198Z"
}
```

### DELETE /holidays/{id}

Remove a holiday. Right: `settings.manage` (change hospital settings).

```bash
curl -X DELETE "$API/holidays/$HOLIDAY" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `204`, no content.

## Notifications

What the bell shows, for staff and patients.

### GET /notifications

My notifications, newest first. For staff and patients. For every login.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `unread` | text | no | Only those not read yet. one of `true`, `false` |

```bash
curl "$API/notifications" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`, shortened

```json
{
  "items": [
    {
      "id": "6b2ff8747ed49a9fe373f633",
      "event": "ANNOUNCEMENT",
      "title": "Fire drill",
      "body": "Fire drill today at 4 pm.",
      "createdAt": "2026-12-26T17:25:08.411Z",
      "read": false
    }
  ],
  "total": 4,
  "unread": 4
}
```

### POST /notifications/read

Mark mine as read. For every login. Send `ids` to mark only some.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `ids` | list of texts | no | Empty: all |

```bash
curl -X POST "$API/notifications/read" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{}'
```

Answer: `204`, no content.

## Messages

Email, SMS and WhatsApp: automatic messages, announcements and what became of them.

### GET /messages

What was sent by email, SMS, WhatsApp and push. Right: `notifications.manage` (set up automatic messages and see what was sent). `SENT` means that the provider has accepted it. WhatsApp also reports `DELIVERED` and `READ`.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `channel` | text | no | one of `EMAIL`, `SMS`, `WHATSAPP`, `PUSH` |
| `status` | text | no | one of `QUEUED`, `SENDING`, `SENT`, `DELIVERED`, `READ`, `FAILED`, `SKIPPED` |
| `event` | text | no | one of `LOGIN_CODE`, `PATIENT_REGISTERED`, `PATIENT_CONTACT_CHANGED`, `PATIENT_APP_CONNECTED`, `APPOINTMENT_BOOKED`, `APPOINTMENT_REMINDER`, `APPOINTMENT_MOVED`, `APPOINTMENT_CANCELLED`, `FOLLOW_UP`, `ADMITTED`, `DISCHARGED`, `PAYMENT_RECEIVED`, `REFUND_DONE`, `LAB_REPORT_READY`, `CRITICAL_RESULT`, `STAFF_CREATED`, `STAFF_SECURITY`, `CARE_TEAM_ADDED`, `BACKUP_FAILED`, `EMERGENCY_ACCESS`, `ANNOUNCEMENT` |

```bash
curl "$API/messages?channel=SMS&limit=20" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "items": [
    {
      "id": "6b2ff8727ed49a9fe373f5f2",
      "event": "LAB_REPORT_READY",
      "channel": "SMS",
      "to": "+9198...5678",
      "title": "A report is ready",
      "body": "Dear Sunita Bose, a report from Sanjeevani Demo Hospital is ready. You can read it in the patient app or collect it from the laboratory.",
      "status": "SENT",
      "attempts": 1,
      "sendAfter": "2026-12-26T17:25:06.609Z",
      "createdAt": "2026-12-26T17:25:06.611Z",
      "sentAt": "2026-12-26T17:25:08.002Z"
    }
  ],
  "total": 15
}
```

### POST /messages/{id}/retry

Try a failed message again. Right: `notifications.manage` (set up automatic messages and see what was sent). Answers `204`; here there is no failed message with this id. After a failure the server tries again by itself after 1, 5, 30 and 120 minutes.

```bash
curl -X POST "$API/messages/$FAILED/retry" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `404`

```json
{
  "statusCode": 404,
  "message": "No failed message with this id"
}
```

### GET /messages/setup

Which providers are connected, and how the last 24 hours went. Keys are never shown. Right: `notifications.manage` (set up automatic messages and see what was sent).

```bash
curl "$API/messages/setup" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "testSystem": true,
  "onlyTo": 0,
  "quietHours": "21-9",
  "channels": [
    {
      "channel": "EMAIL",
      "provider": "console",
      "sent": 8,
      "waiting": 0,
      "failed": 0,
      "skipped": 3
    }
  ]
}
```

### POST /messages/test

Send a test message now. Right: `notifications.manage` (set up automatic messages and see what was sent). `502` with the answer of the provider if it was refused.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `channel` | text | yes | one of `EMAIL`, `SMS`, `WHATSAPP` |
| `to` | text | yes | Email address, or mobile as +919812345678 |

```bash
curl -X POST "$API/messages/test" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"channel":"EMAIL","to":"you@example.com"}'
```

Answer: `200`

```json
{
  "sent": true,
  "provider": "console",
  "providerId": null
}
```

### GET /messages/templates

The automatic messages with their texts and channels. Right: `notifications.manage` (set up automatic messages and see what was sent). `possible` are the channels that this message can use, `channels` those that are on. `vars` are the placeholders for the text.

```bash
curl "$API/messages/templates" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
[
  {
    "id": "LOGIN_CODE",
    "name": "Login code for the patient app",
    "audience": "Patient",
    "possible": [
      "SMS"
    ],
    "fixed": true,
    "vars": [
      "code",
      "hospital",
      "phone"
    ],
    "channels": [
      "SMS"
    ],
    "title": "Login code",
    "text": "{{code}} is your login code for {{hospital}}. It works for 5 minutes. Do not share it with anyone.",
    "original": {
      "title": "Login code",
      "text": "{{code}} is your login code for {{hospital}}. It works for 5 minutes. Do not share it with anyone.",
      "channels": [
        "SMS"
      ]
    }
  }
]
```

### PUT /messages/templates/{code}

Change text, channels and the approved templates of one message. Right: `notifications.manage` (set up automatic messages and see what was sent). For SMS and WhatsApp the text must be the one that was approved; enter the approved template beside it.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `channels` | list of texts | yes | IN_APP, EMAIL, SMS, WHATSAPP, PUSH. Empty: this message is off |
| `title` | text | yes |  |
| `text` | text | yes |  |
| `smsTemplateId` | text | no | Template id of MSG91, whose text is approved by DLT |
| `whatsappTemplate` | text | no | Name of the template approved by WhatsApp |
| `whatsappLanguage` | text | no |  |

```bash
curl -X PUT "$API/messages/templates/PATIENT_REGISTERED" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"channels":["SMS","EMAIL"],"title":"Your patient number","text":"Dear {{name}}, you are registered at {{hospital}}. Your patient number (UHID) is {{uhid}}.","smsTemplateId":"","whatsappTemplate":""}'
```

Answer: `204`, no content.

### POST /announcements/preview

How many people an announcement would reach. Sends nothing. Right: `notifications.send` (send announcements).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `audience` | text | yes | one of `STAFF`, `PATIENTS` |
| `roles` | list of texts | no | Only these staff roles. Empty: all |
| `channels` | list of texts | yes | For staff IN_APP, PUSH and EMAIL; for patients also SMS and WHATSAPP |

```bash
curl -X POST "$API/announcements/preview" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"audience":"STAFF","roles":["DOCTOR","NURSE"],"channels":["IN_APP","EMAIL"]}'
```

Answer: `200`, shortened

```json
{
  "people": 4,
  "channels": [
    {
      "channel": "IN_APP",
      "messages": 4
    }
  ],
  "waitsUntil": null
}
```

### POST /announcements

Send an announcement to staff, or to patients who agreed to health messages. Right: `notifications.send` (send announcements). Patients are reached only if they agreed to health messages, and not during the quiet hours. The same `key` never sends twice.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `audience` | text | yes | one of `STAFF`, `PATIENTS` |
| `roles` | list of texts | no | Only these staff roles. Empty: all |
| `channels` | list of texts | yes | For staff IN_APP, PUSH and EMAIL; for patients also SMS and WHATSAPP |
| `title` | text | yes | at least 3 characters |
| `message` | text | yes | at least 3 characters |
| `key` | text | yes | Any unique text. The same key never sends twice |
| `checked` | true or false | yes | I have checked that it holds nothing about a patient, an illness or a result |

```bash
curl -X POST "$API/announcements" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"audience":"STAFF","roles":["DOCTOR","NURSE"],"channels":["IN_APP"],"title":"Fire drill","message":"Fire drill today at 4 pm.","key":"fire-drill-2026-12","checked":true}'
```

Answer: `202`

```json
{
  "people": 4,
  "messages": 4,
  "waitsUntil": null
}
```

## Doctors

Profiles, fees, weekly times and leave.

### GET /doctors

Doctors for website and app. No login needed.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `departmentId` | text | no |  |
| `q` | text | no | Part of the name or a speciality |

```bash
curl "$API/doctors?q=heart"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a7cb",
    "departmentId": "6b2ff86c0dbdebe5e4d9a780",
    "qualifications": [
      "MBBS",
      "MD"
    ],
    "specialities": [
      "Heart diseases"
    ],
    "languages": [
      "English",
      "Hindi",
      "Kannada"
    ],
    "experienceYears": 12,
    "slug": "dr-arjun-iyer-a7aa",
    "consultationFeePaise": 80000,
    "followUpFeePaise": 40000,
    "followUpDays": 7,
    "slotMinutes": 20,
    "schedule": [
      {
        "weekday": 0,
        "fromMinute": 540,
        "toMinute": 780,
        "room": "104"
      }
    ],
    "name": "Dr Arjun Iyer",
    "department": "Cardiology",
    "registrationNumber": "DEMO-1001"
  }
]
```

### POST /doctors

Doctor profile for a staff login. Right: `doctors.manage` (change doctor profiles and schedules). `schedule`: weekday 0 is Sunday; 540 minutes since midnight is 9:00.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `council` | text | no |  |
| `qualifications` | list of texts | no | Such as MBBS, MD |
| `specialities` | list of texts | no |  |
| `languages` | list of texts | no |  |
| `experienceYears` | number | no | 0 to 70 |
| `about` | text | no |  |
| `followUpFeePaise` | number | no | In paise |
| `followUpDays` | number | no | Within so many days a visit counts as follow-up. 0 to 90 |
| `slotMinutes` | number | no | 5 to 120 |
| `schedule` | list of objects | no | each with `weekday`, `fromMinute`, `toMinute`, `room` |
| `listed` | true or false | no | Shown on the website and in the app |
| `userId` | text | yes | A staff login with the role doctor |
| `departmentId` | text | yes |  |
| `registrationNumber` | text | yes | Medical council registration |
| `consultationFeePaise` | number | yes | In paise |

```bash
curl -X POST "$API/doctors" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "userId": "$NEW_DOCTOR",
  "departmentId": "$DEPARTMENT",
  "registrationNumber": "KMC-12345",
  "consultationFeePaise": 60000,
  "slotMinutes": 15,
  "schedule": [
    {
      "weekday": 1,
      "fromMinute": 540,
      "toMinute": 720,
      "room": "105"
    }
  ]
}
EOF
```

Answer: `201`

```json
{
  "departmentId": "6b2ff86c0dbdebe5e4d9a780",
  "qualifications": [],
  "specialities": [],
  "languages": [],
  "slug": "dr-neha-sen-f540",
  "consultationFeePaise": 60000,
  "followUpDays": 7,
  "slotMinutes": 15,
  "schedule": [
    {
      "weekday": 1,
      "fromMinute": 540,
      "toMinute": 720,
      "room": "105"
    }
  ],
  "id": "6b2ff86f7ed49a9fe373f544",
  "name": "Dr Neha Sen",
  "department": "Cardiology",
  "registrationNumber": "KMC-12345",
  "userId": "6b2ff86f7ed49a9fe373f540",
  "active": true,
  "listed": true,
  "leaves": []
}
```

### GET /doctors/all

All doctors, also those who are not shown. Right: `doctors.manage` (change doctor profiles and schedules).

```bash
curl "$API/doctors/all" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a7cb",
    "departmentId": "6b2ff86c0dbdebe5e4d9a780",
    "qualifications": [
      "MBBS",
      "MD"
    ],
    "specialities": [
      "Heart diseases"
    ],
    "languages": [
      "English",
      "Hindi",
      "Kannada"
    ],
    "experienceYears": 12,
    "slug": "dr-arjun-iyer-a7aa",
    "consultationFeePaise": 80000,
    "followUpFeePaise": 40000,
    "followUpDays": 7,
    "slotMinutes": 20,
    "schedule": [
      {
        "weekday": 0,
        "fromMinute": 540,
        "toMinute": 780,
        "room": "104"
      }
    ],
    "name": "Dr Arjun Iyer",
    "department": "Cardiology",
    "registrationNumber": "DEMO-1001",
    "userId": "6b2ff86c0dbdebe5e4d9a7aa",
    "active": true,
    "listed": true,
    "leaves": []
  }
]
```

### GET /doctors/{id}/slots

Times of a doctor on one day, free and taken. No login needed. `free: false` means taken.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `day` | text | yes | Indian date |

```bash
curl "$API/doctors/$DOCTOR_PROFILE/slots?day=2026-12-29"
```

Answer: `200`, shortened

```json
[
  {
    "startsAt": "2026-12-29T03:30:00.000Z",
    "room": "104",
    "free": true
  }
]
```

### PATCH /doctors/{id}

Change profile, fees or weekly times. Booked appointments stay. Right: `doctors.manage` (change doctor profiles and schedules).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `council` | text | no |  |
| `qualifications` | list of texts | no | Such as MBBS, MD |
| `specialities` | list of texts | no |  |
| `languages` | list of texts | no |  |
| `experienceYears` | number | no | 0 to 70 |
| `about` | text | no |  |
| `followUpFeePaise` | number | no | In paise |
| `followUpDays` | number | no | Within so many days a visit counts as follow-up. 0 to 90 |
| `slotMinutes` | number | no | 5 to 120 |
| `schedule` | list of objects | no | each with `weekday`, `fromMinute`, `toMinute`, `room` |
| `listed` | true or false | no | Shown on the website and in the app |
| `departmentId` | text | no |  |
| `registrationNumber` | text | no |  |
| `consultationFeePaise` | number | no |  |
| `active` | true or false | no |  |

```bash
curl -X PATCH "$API/doctors/$PROFILE" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"consultationFeePaise":65000}'
```

Answer: `204`, no content.

### POST /doctors/{id}/leaves

Leave. Answers with the appointments that are booked in this time. Right: `doctors.manage` (change doctor profiles and schedules).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `from` | text | yes |  |
| `to` | text | yes |  |
| `reason` | text | no |  |

```bash
curl -X POST "$API/doctors/$PROFILE/leaves" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"from":"2027-01-05","to":"2027-01-07","reason":"Conference"}'
```

Answer: `201`

```json
{
  "appointments": []
}
```

### DELETE /doctors/{id}/leaves/{from}

Take a leave back; from is its first day. Right: `doctors.manage` (change doctor profiles and schedules).

```bash
curl -X DELETE "$API/doctors/$PROFILE/leaves/2027-01-05" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `204`, no content.

## Appointments

Booking, check-in and the queue.

### GET /appointments

Appointments, by time. Right: `appointments.read` (see appointments).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `day` | text | no |  |
| `doctorId` | text | no |  |
| `patientId` | text | no |  |
| `status` | text | no | one of `BOOKED`, `CHECKED_IN`, `IN_CONSULTATION`, `COMPLETED`, `CANCELLED`, `NO_SHOW` |
| `mine` | text | no | Only mine, for a doctor. one of `true` |

```bash
curl "$API/appointments?day=2026-12-29&doctorId=$DOCTOR_PROFILE" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff86f7ed49a9fe373f549",
      "patientId": "6b2ff86e7ed49a9fe373f523",
      "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
      "departmentId": "6b2ff86c0dbdebe5e4d9a780",
      "startsAt": "2026-12-29T04:10:00.000Z",
      "endsAt": "2026-12-29T04:30:00.000Z",
      "kind": "NEW",
      "source": "FRONT_DESK",
      "reason": "Short of breath on stairs",
      "status": "BOOKED",
      "open": true,
      "bookedBy": "6b2ff86c0dbdebe5e4d9a7ac",
      "createdAt": "2026-12-26T17:25:03.455Z",
      "updatedAt": "2026-12-26T17:25:03.514Z",
      "patient": {
        "id": "6b2ff86e7ed49a9fe373f523",
        "uhid": "SDH26-000013",
        "name": "Sunita Bose",
        "gender": "FEMALE",
        "dateOfBirth": "1988-04-12T00:00:00.000Z",
        "mobile": "+919812345678"
      },
      "doctor": "Dr Arjun Iyer"
    }
  ],
  "total": 1
}
```

### POST /appointments

Book a free time. Right: `appointments.write` (book, move and cancel appointments). `startsAt` is one of the free times. `409`: somebody else was faster.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |
| `doctorId` | text | yes |  |
| `startsAt` | text | yes | Beginning of a free slot |
| `kind` | text | no | one of `NEW`, `FOLLOW_UP` |
| `reason` | text | no |  |
| `source` | text | no | one of `FRONT_DESK`, `PHONE` |

```bash
curl -X POST "$API/appointments" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$PATIENT",
  "doctorId": "$DOCTOR_PROFILE",
  "startsAt": "$TIME",
  "kind": "NEW",
  "reason": "Short of breath on stairs"
}
EOF
```

Answer: `201`

```json
{
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
  "departmentId": "6b2ff86c0dbdebe5e4d9a780",
  "startsAt": "2026-12-29T03:30:00.000Z",
  "endsAt": "2026-12-29T03:50:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "id": "6b2ff86f7ed49a9fe373f549",
  "createdAt": "2026-12-26T17:25:03.455Z",
  "updatedAt": "2026-12-26T17:25:03.455Z",
  "patient": {
    "id": "6b2ff86e7ed49a9fe373f523",
    "uhid": "SDH26-000013",
    "name": "Sunita Bose",
    "gender": "FEMALE",
    "dateOfBirth": "1988-04-12T00:00:00.000Z",
    "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
}
```

### POST /appointments/walk-in

Patient without appointment: straight into the queue. Right: `appointments.write` (book, move and cancel appointments).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |
| `doctorId` | text | yes |  |
| `kind` | text | no | one of `NEW`, `FOLLOW_UP` |
| `reason` | text | no |  |

```bash
curl -X POST "$API/appointments/walk-in" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$PATIENT",
  "doctorId": "$DOCTOR_PROFILE",
  "reason": "Cough"
}
EOF
```

Answer: `201`

```json
{
  "id": "6b2ff86f7ed49a9fe373f55a",
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
  "departmentId": "6b2ff86c0dbdebe5e4d9a780",
  "startsAt": "2026-12-26T17:25:03.617Z",
  "endsAt": "2026-12-26T17:45:03.617Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "createdAt": "2026-12-26T17:25:03.619Z",
  "updatedAt": "2026-12-26T17:25:03.625Z",
  "checkedInAt": "2026-12-26T17:25:03.625Z",
  "encounterId": "6b2ff86f7ed49a9fe373f55b",
  "token": 1,
  "patient": {
    "id": "6b2ff86e7ed49a9fe373f523",
    "uhid": "SDH26-000013",
    "name": "Sunita Bose",
    "gender": "FEMALE",
    "dateOfBirth": "1988-04-12T00:00:00.000Z",
    "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
}
```

### POST /appointments/{id}/check-in

The patient has arrived: gets a token. Right: `appointments.write` (book, move and cancel appointments). Gives the token. Possible only on the day of the appointment. The answer has the same form as for a walk-in, which is shown here.

```bash
curl -X POST "$API/appointments/$APPOINTMENT/check-in" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`

```json
{
  "id": "6b2ff86f7ed49a9fe373f55a",
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
  "departmentId": "6b2ff86c0dbdebe5e4d9a780",
  "startsAt": "2026-12-26T17:25:03.617Z",
  "endsAt": "2026-12-26T17:45:03.617Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "createdAt": "2026-12-26T17:25:03.619Z",
  "updatedAt": "2026-12-26T17:25:03.625Z",
  "checkedInAt": "2026-12-26T17:25:03.625Z",
  "encounterId": "6b2ff86f7ed49a9fe373f55b",
  "token": 1,
  "patient": {
    "id": "6b2ff86e7ed49a9fe373f523",
    "uhid": "SDH26-000013",
    "name": "Sunita Bose",
    "gender": "FEMALE",
    "dateOfBirth": "1988-04-12T00:00:00.000Z",
    "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
}
```

### POST /appointments/{id}/move

Another time with the same doctor. Right: `appointments.write` (book, move and cancel appointments).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `startsAt` | text | yes | Beginning of a free slot |

```bash
curl -X POST "$API/appointments/$APPOINTMENT/move" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "startsAt": "$TIME_2"
}
EOF
```

Answer: `200`

```json
{
  "id": "6b2ff86f7ed49a9fe373f549",
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
  "departmentId": "6b2ff86c0dbdebe5e4d9a780",
  "startsAt": "2026-12-29T04:10:00.000Z",
  "endsAt": "2026-12-29T04:30:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "createdAt": "2026-12-26T17:25:03.455Z",
  "updatedAt": "2026-12-26T17:25:03.514Z",
  "patient": {
    "id": "6b2ff86e7ed49a9fe373f523",
    "uhid": "SDH26-000013",
    "name": "Sunita Bose",
    "gender": "FEMALE",
    "dateOfBirth": "1988-04-12T00:00:00.000Z",
    "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
}
```

### POST /appointments/{id}/cancel

Cancel; the patient is told. Right: `appointments.write` (book, move and cancel appointments).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `reason` | text | yes | at least 3 characters |

```bash
curl -X POST "$API/appointments/$APPOINTMENT/cancel" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d '{"reason":"The patient is travelling"}'
```

Answer: `204`, no content.

### POST /appointments/{id}/no-show

The patient did not come. Right: `appointments.write` (book, move and cancel appointments). Answers `204`.

```bash
curl -X POST "$API/appointments/$NONE/no-show" \
  -H "Authorization: Bearer $DESK"
```

Answer: `404`

```json
{
  "statusCode": 404,
  "message": "Appointment not found"
}
```

### POST /appointments/{id}/start

Call the patient in. Only the doctor of this appointment. Right: `clinical.write` (write medical notes, allergies and conditions).

```bash
curl -X POST "$API/appointments/$VISIT_TODAY/start" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`

```json
{
  "encounterId": "6b2ff86f7ed49a9fe373f55b"
}
```

### GET /queue/display

Token of each doctor today, for the screen in the waiting room. No login needed.

```bash
curl "$API/queue/display"
```

Answer: `200`

```json
[
  {
    "doctor": "Dr Arjun Iyer",
    "department": "Cardiology",
    "room": "104",
    "now": null,
    "next": [
      1
    ]
  }
]
```

## Visits and records

Notes, vitals and prescriptions of every visit. Only for the care team.

### GET /patients/{id}/encounters

All visits of a patient with notes and prescriptions, newest first. Right: `clinical.read` (open the medical part of a patient record).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `reason` | text | no | Only in an emergency, when you are not in the care team. at least 5 characters |

```bash
curl "$API/patients/$PATIENT/encounters" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86f7ed49a9fe373f55b",
    "number": "OP26-000001",
    "patientId": "6b2ff86e7ed49a9fe373f523",
    "kind": "OPD",
    "departmentId": "6b2ff86c0dbdebe5e4d9a780",
    "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
    "appointmentId": "6b2ff86f7ed49a9fe373f55a",
    "complaint": "Cough",
    "startedAt": "2026-12-26T17:25:03.623Z",
    "status": "OPEN",
    "createdAt": "2026-12-26T17:25:03.624Z",
    "updatedAt": "2026-12-26T17:25:03.624Z",
    "doctor": "Dr Arjun Iyer",
    "notes": [
      {
        "id": "6b2ff86f7ed49a9fe373f563",
        "recordId": "2c3dc682-99d0-493f-b6b7-5118660eab18",
        "version": 2,
        "patientId": "6b2ff86e7ed49a9fe373f523",
        "encounterId": "6b2ff86f7ed49a9fe373f55b",
        "kind": "CONSULTATION",
        "text": {
          "complaint": "Dry cough for three days",
          "examination": "Chest clear",
          "advice": "Drink enough, rest"
        },
        "diagnoses": [
          {
            "code": "J00",
            "name": "Common cold",
            "certainty": "CONFIRMED"
          }
        ],
        "authorId": "6b2ff86c0dbdebe5e4d9a7aa",
        "signedAt": "2026-12-26T17:25:03.822Z",
        "changeReason": "Typing mistake",
        "createdAt": "2026-12-26T17:25:03.822Z",
        "author": "Dr Arjun Iyer",
        "firstWrittenAt": "2026-12-26T17:25:03.799Z"
      }
    ],
    "prescriptions": [
      {
        "id": "6b2ff86f7ed49a9fe373f566",
        "number": "RX26-000001",
        "patientId": "6b2ff86e7ed49a9fe373f523",
        "encounterId": "6b2ff86f7ed49a9fe373f55b",
        "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
        "signedAt": "2026-12-26T17:25:03.873Z",
        "status": "CANCELLED",
        "items": [
          {
            "name": "Paracetamol 500 mg",
            "dose": "1 tablet",
            "frequency": "When needed",
            "days": 3,
            "dispensed": 0,
            "instructions": "At most 3 a day"
          }
        ],
        "createdAt": "2026-12-26T17:25:03.874Z",
        "updatedAt": "2026-12-26T17:25:03.898Z"
      }
    ]
  }
]
```

### GET /encounters/{id}

One visit: patient, allergies, notes, vitals, prescriptions. Right: `clinical.read` (open the medical part of a patient record).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `reason` | text | no | Only in an emergency, when you are not in the care team. at least 5 characters |

```bash
curl "$API/encounters/$VISIT" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`, shortened

```json
{
  "id": "6b2ff86f7ed49a9fe373f55b",
  "number": "OP26-000001",
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "kind": "OPD",
  "departmentId": "6b2ff86c0dbdebe5e4d9a780",
  "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
  "appointmentId": "6b2ff86f7ed49a9fe373f55a",
  "complaint": "Cough",
  "startedAt": "2026-12-26T17:25:03.623Z",
  "status": "OPEN",
  "createdAt": "2026-12-26T17:25:03.624Z",
  "updatedAt": "2026-12-26T17:25:03.624Z",
  "doctor": "Dr Arjun Iyer",
  "department": "Cardiology",
  "patient": {
    "id": "6b2ff86e7ed49a9fe373f523",
    "uhid": "SDH26-000013",
    "name": "Sunita Bose",
    "gender": "FEMALE",
    "dateOfBirth": "1988-04-12T00:00:00.000Z",
    "mobile": "+919812345678",
    "status": "ACTIVE"
  },
  "summary": {
    "id": "6b2ff86e7ed49a9fe373f52f",
    "patientId": "6b2ff86e7ed49a9fe373f523",
    "version": 1,
    "bloodGroup": "O+",
    "allergies": [
      {
        "substance": "Penicillin",
        "reaction": "Rash",
        "severity": "SEVERE"
      }
    ],
    "conditions": [
      {
        "name": "Asthma",
        "since": "2015"
      }
    ],
    "currentMedicines": [
      "Example inhaler, when needed"
    ],
    "notes": "",
    "authorId": "6b2ff86c0dbdebe5e4d9a7aa",
    "createdAt": "2026-12-26T17:25:02.853Z"
  },
  "notes": [
    {
      "id": "6b2ff86f7ed49a9fe373f563",
      "recordId": "2c3dc682-99d0-493f-b6b7-5118660eab18",
      "version": 2,
      "patientId": "6b2ff86e7ed49a9fe373f523",
      "encounterId": "6b2ff86f7ed49a9fe373f55b",
      "kind": "CONSULTATION",
      "text": {
        "complaint": "Dry cough for three days",
        "examination": "Chest clear",
        "advice": "Drink enough, rest"
      },
      "diagnoses": [
        {
          "code": "J00",
          "name": "Common cold",
          "certainty": "CONFIRMED"
        }
      ],
      "authorId": "6b2ff86c0dbdebe5e4d9a7aa",
      "signedAt": "2026-12-26T17:25:03.822Z",
      "changeReason": "Typing mistake",
      "createdAt": "2026-12-26T17:25:03.822Z",
      "author": "Dr Arjun Iyer",
      "firstWrittenAt": "2026-12-26T17:25:03.799Z"
    }
  ],
  "prescriptions": [
    {
      "id": "6b2ff86f7ed49a9fe373f566",
      "number": "RX26-000001",
      "patientId": "6b2ff86e7ed49a9fe373f523",
      "encounterId": "6b2ff86f7ed49a9fe373f55b",
      "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
      "signedAt": "2026-12-26T17:25:03.873Z",
      "status": "CANCELLED",
      "items": [
        {
          "name": "Paracetamol 500 mg",
          "dose": "1 tablet",
          "frequency": "When needed",
          "days": 3,
          "dispensed": 0,
          "instructions": "At most 3 a day"
        }
      ],
      "createdAt": "2026-12-26T17:25:03.874Z",
      "updatedAt": "2026-12-26T17:25:03.898Z"
    }
  ],
  "admissionId": null
}
```

### POST /encounters/{id}/notes

Signed note, diagnosis or discharge summary. Right: `clinical.write` (write medical notes, allergies and conditions).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `text` | object | no | `complaint`, `history`, `examination`, `advice`, `body` |
| `diagnoses` | list of objects | no | each with `name`, `code`, `certainty` |
| `followUpOn` | text | no |  |
| `kind` | text | yes | one of `CONSULTATION`, `PROGRESS_NOTE`, `OPERATION_NOTE`, `DISCHARGE_SUMMARY` |

```bash
curl -X POST "$API/encounters/$VISIT/notes" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"kind":"CONSULTATION","text":{"complaint":"Cough for three days","examination":"Chest clear","advice":"Drink enough, rest"},"diagnoses":[{"name":"Common cold","code":"J00","certainty":"CONFIRMED"}]}'
```

Answer: `201`

```json
{
  "recordId": "2c3dc682-99d0-493f-b6b7-5118660eab18",
  "version": 1,
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "encounterId": "6b2ff86f7ed49a9fe373f55b",
  "kind": "CONSULTATION",
  "text": {
    "complaint": "Cough for three days",
    "examination": "Chest clear",
    "advice": "Drink enough, rest"
  },
  "diagnoses": [
    {
      "code": "J00",
      "name": "Common cold",
      "certainty": "CONFIRMED"
    }
  ],
  "authorId": "6b2ff86c0dbdebe5e4d9a7aa",
  "signedAt": "2026-12-26T17:25:03.798Z",
  "id": "6b2ff86f7ed49a9fe373f561",
  "createdAt": "2026-12-26T17:25:03.799Z",
  "author": "Dr Arjun Iyer"
}
```

### PUT /records/{recordId}

Correct my own note. The earlier version stays readable. Right: `clinical.write` (write medical notes, allergies and conditions).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `text` | object | no | `complaint`, `history`, `examination`, `advice`, `body` |
| `diagnoses` | list of objects | no | each with `name`, `code`, `certainty` |
| `followUpOn` | text | no |  |
| `version` | number | yes | The version you have seen |
| `changeReason` | text | yes | at least 3 characters |

```bash
curl -X PUT "$API/records/$NOTE" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"version":1,"changeReason":"Typing mistake","text":{"complaint":"Dry cough for three days","examination":"Chest clear","advice":"Drink enough, rest"}}'
```

Answer: `200`

```json
{
  "recordId": "2c3dc682-99d0-493f-b6b7-5118660eab18",
  "version": 2,
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "encounterId": "6b2ff86f7ed49a9fe373f55b",
  "kind": "CONSULTATION",
  "text": {
    "complaint": "Dry cough for three days",
    "examination": "Chest clear",
    "advice": "Drink enough, rest"
  },
  "diagnoses": [
    {
      "code": "J00",
      "name": "Common cold",
      "certainty": "CONFIRMED"
    }
  ],
  "authorId": "6b2ff86c0dbdebe5e4d9a7aa",
  "signedAt": "2026-12-26T17:25:03.822Z",
  "changeReason": "Typing mistake",
  "id": "6b2ff86f7ed49a9fe373f563",
  "createdAt": "2026-12-26T17:25:03.822Z",
  "author": "Dr Arjun Iyer"
}
```

### GET /records/{recordId}

All versions of a note. Right: `clinical.read` (open the medical part of a patient record).

```bash
curl "$API/records/$NOTE" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86f7ed49a9fe373f563",
    "recordId": "2c3dc682-99d0-493f-b6b7-5118660eab18",
    "version": 2,
    "patientId": "6b2ff86e7ed49a9fe373f523",
    "encounterId": "6b2ff86f7ed49a9fe373f55b",
    "kind": "CONSULTATION",
    "text": {
      "complaint": "Dry cough for three days",
      "examination": "Chest clear",
      "advice": "Drink enough, rest"
    },
    "diagnoses": [
      {
        "code": "J00",
        "name": "Common cold",
        "certainty": "CONFIRMED"
      }
    ],
    "authorId": "6b2ff86c0dbdebe5e4d9a7aa",
    "signedAt": "2026-12-26T17:25:03.822Z",
    "changeReason": "Typing mistake",
    "createdAt": "2026-12-26T17:25:03.822Z",
    "author": "Dr Arjun Iyer"
  }
]
```

### POST /encounters/{id}/vitals

Vitals of an open visit. Right: `nursing.write` (record vitals and nursing notes).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `systolic` | number | no | 30 to 300 |
| `diastolic` | number | no | 10 to 200 |
| `pulse` | number | no | 10 to 300 |
| `temperatureC` | number | no | 25 to 45 |
| `spo2` | number | no | 0 to 100 |
| `respiration` | number | no | 2 to 90 |
| `weightKg` | number | no | 0.3 to 400 |
| `heightCm` | number | no | 20 to 250 |
| `glucoseMgDl` | number | no | 10 to 1500 |
| `painScore` | number | no | 0 to 10 |

```bash
curl -X POST "$API/encounters/$VISIT/vitals" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"systolic":150,"diastolic":95,"pulse":88,"temperatureC":37.1,"spo2":97}'
```

Answer: `201`

```json
{
  "recordId": "07c26c78-e750-41a5-bbfc-ee13058f678e",
  "version": 1,
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "encounterId": "6b2ff86f7ed49a9fe373f55b",
  "kind": "VITALS",
  "vitals": {
    "takenAt": "2026-12-26T17:25:03.773Z",
    "takenBy": "6b2ff86c0dbdebe5e4d9a7aa",
    "systolic": 150,
    "diastolic": 95,
    "pulse": 88,
    "temperatureC": 37.1,
    "spo2": 97
  },
  "authorId": "6b2ff86c0dbdebe5e4d9a7aa",
  "signedAt": "2026-12-26T17:25:03.773Z",
  "id": "6b2ff86f7ed49a9fe373f55f",
  "diagnoses": [],
  "createdAt": "2026-12-26T17:25:03.774Z",
  "author": "Dr Arjun Iyer"
}
```

### POST /encounters/{id}/nursing

Nursing note, medicine given, intake and output. Right: `nursing.write` (record vitals and nursing notes).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `kind` | text | yes | one of `NURSING_NOTE`, `MEDICINE_GIVEN`, `INTAKE_OUTPUT` |
| `body` | text | yes | at least 2 characters |

```bash
curl -X POST "$API/encounters/$STAY/nursing" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"kind":"NURSING_NOTE","body":"Slept well"}'
```

Answer: `201`

```json
{
  "recordId": "b8c29289-255f-4ce5-b121-42c573e694fb",
  "version": 1,
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "encounterId": "6b2ff8707ed49a9fe373f573",
  "kind": "NURSING_NOTE",
  "text": {
    "body": "Slept well"
  },
  "authorId": "6b2ff86c0dbdebe5e4d9a7aa",
  "signedAt": "2026-12-26T17:25:04.270Z",
  "id": "6b2ff8707ed49a9fe373f579",
  "diagnoses": [],
  "createdAt": "2026-12-26T17:25:04.271Z",
  "author": "Dr Arjun Iyer"
}
```

### POST /encounters/{id}/prescriptions

Prescribe. 409 with the allergies if one fits, unless allergyOverride says why. Right: `prescriptions.write` (prescribe medicines). `409` with `allergies` if a recorded allergy fits. The check compares names and some well-known groups; it is not complete.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `items` | list of objects | no | each with `name`, `medicineId`, `strength`, `form`, `dose`, `frequency`, `days`, `quantity`, `instructions` |
| `advice` | text | no |  |
| `allergyOverride` | text | no | Why it is given although an allergy is recorded. at least 10 characters |

```bash
curl -X POST "$API/encounters/$VISIT/prescriptions" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"name":"Paracetamol 500 mg","dose":"1 tablet","frequency":"When needed","days":3,"instructions":"At most 3 a day"}]}'
```

Answer: `201`

```json
{
  "number": "RX26-000001",
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "encounterId": "6b2ff86f7ed49a9fe373f55b",
  "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
  "signedAt": "2026-12-26T17:25:03.873Z",
  "status": "ACTIVE",
  "items": [
    {
      "name": "Paracetamol 500 mg",
      "dose": "1 tablet",
      "frequency": "When needed",
      "days": 3,
      "dispensed": 0,
      "instructions": "At most 3 a day"
    }
  ],
  "id": "6b2ff86f7ed49a9fe373f566",
  "createdAt": "2026-12-26T17:25:03.874Z",
  "updatedAt": "2026-12-26T17:25:03.874Z"
}
```

### POST /prescriptions/{id}/cancel

Cancel my prescription, as long as nothing was dispensed. Right: `prescriptions.write` (prescribe medicines).

```bash
curl -X POST "$API/prescriptions/$PRESCRIPTION/cancel" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `204`, no content.

### POST /encounters/{id}/finish

End an outpatient visit. Right: `clinical.write` (write medical notes, allergies and conditions).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `followUpOn` | text | no |  |

```bash
curl -X POST "$API/encounters/$VISIT/finish" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"followUpOn":"2027-01-09"}'
```

Answer: `204`, no content.

## Admissions

Inpatients: admission, bed changes, discharge.

### GET /admissions

Inpatients. Right: `admissions.read` (see admissions, wards and beds).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `open` | text | no | Only those who are in the hospital now. one of `true` |
| `status` | text | no | one of `ADMITTED`, `DISCHARGE_PLANNED`, `DISCHARGED` |
| `wardId` | text | no |  |
| `patientId` | text | no |  |

```bash
curl "$API/admissions?open=true" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff8707ed49a9fe373f574",
      "number": "IP26-000001",
      "patientId": "6b2ff8707ed49a9fe373f56e",
      "encounterId": "6b2ff8707ed49a9fe373f573",
      "departmentId": "6b2ff86c0dbdebe5e4d9a780",
      "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
      "admittedAt": "2026-12-26T17:25:04.142Z",
      "reason": "Observation after an accident",
      "payer": "SELF",
      "status": "ADMITTED",
      "open": true,
      "createdAt": "2026-12-26T17:25:04.147Z",
      "updatedAt": "2026-12-26T17:25:04.147Z",
      "patient": {
        "id": "6b2ff8707ed49a9fe373f56e",
        "uhid": "SDH26-000015",
        "name": "Unknown person",
        "gender": "MALE",
        "dateOfBirth": "1991-01-01T00:00:00.000Z"
      },
      "doctor": "Dr Arjun Iyer",
      "stays": [
        {
          "bed": "ICU-1",
          "ward": "Intensive care",
          "from": "2026-12-26T17:25:04.142Z",
          "to": null
        }
      ],
      "bed": {
        "bed": "ICU-1",
        "ward": "Intensive care",
        "from": "2026-12-26T17:25:04.142Z",
        "to": null
      }
    }
  ],
  "total": 1
}
```

### POST /admissions

Admit into a free bed. Right: `admissions.write` (admit, move and discharge patients).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |
| `doctorId` | text | yes |  |
| `bedId` | text | yes |  |
| `reason` | text | yes | at least 3 characters |
| `expectedDischargeOn` | text | no |  |
| `attendant` | object | no | `name`, `relation`, `mobile` |
| `payer` | text | no | one of `SELF`, `INSURANCE`, `GOVERNMENT_SCHEME`, `CORPORATE` |
| `emergencyId` | text | no | The emergency visit that led to it |

```bash
curl -X POST "$API/admissions" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$CASE_PATIENT",
  "doctorId": "$DOCTOR_PROFILE",
  "bedId": "$BED_A",
  "reason": "Observation after an accident",
  "emergencyId": "$CASE"
}
EOF
```

Answer: `201`

```json
{
  "number": "IP26-000001",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "encounterId": "6b2ff8707ed49a9fe373f573",
  "departmentId": "6b2ff86c0dbdebe5e4d9a780",
  "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
  "admittedAt": "2026-12-26T17:25:04.142Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "id": "6b2ff8707ed49a9fe373f574",
  "createdAt": "2026-12-26T17:25:04.147Z",
  "updatedAt": "2026-12-26T17:25:04.147Z",
  "patient": {
    "id": "6b2ff8707ed49a9fe373f56e",
    "uhid": "SDH26-000015",
    "name": "Unknown person",
    "gender": "MALE",
    "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "doctor": "Dr Arjun Iyer",
  "stays": [
    {
      "bed": "ICU-1",
      "ward": "Intensive care",
      "from": "2026-12-26T17:25:04.142Z",
      "to": null
    }
  ],
  "bed": {
    "bed": "ICU-1",
    "ward": "Intensive care",
    "from": "2026-12-26T17:25:04.142Z",
    "to": null
  }
}
```

### GET /admissions/{id}

One admission with all beds. Right: `admissions.read` (see admissions, wards and beds).

```bash
curl "$API/admissions/$ADMISSION" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`

```json
{
  "id": "6b2ff8707ed49a9fe373f574",
  "number": "IP26-000001",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "encounterId": "6b2ff8707ed49a9fe373f573",
  "departmentId": "6b2ff86c0dbdebe5e4d9a780",
  "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
  "admittedAt": "2026-12-26T17:25:04.142Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-26T17:25:04.147Z",
  "updatedAt": "2026-12-26T17:25:04.147Z",
  "patient": {
    "id": "6b2ff8707ed49a9fe373f56e",
    "uhid": "SDH26-000015",
    "name": "Unknown person",
    "gender": "MALE",
    "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "doctor": "Dr Arjun Iyer",
  "stays": [
    {
      "bed": "ICU-1",
      "ward": "Intensive care",
      "from": "2026-12-26T17:25:04.142Z",
      "to": null
    }
  ],
  "bed": {
    "bed": "ICU-1",
    "ward": "Intensive care",
    "from": "2026-12-26T17:25:04.142Z",
    "to": null
  }
}
```

### POST /admissions/{id}/move

Move to another free bed; the old one is marked for cleaning. Right: `admissions.write` (admit, move and discharge patients).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `bedId` | text | yes |  |
| `reason` | text | yes | at least 3 characters |

```bash
curl -X POST "$API/admissions/$ADMISSION/move" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "bedId": "$BED_B",
  "reason": "Quieter room"
}
EOF
```

Answer: `200`, shortened

```json
{
  "id": "6b2ff8707ed49a9fe373f574",
  "number": "IP26-000001",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "encounterId": "6b2ff8707ed49a9fe373f573",
  "departmentId": "6b2ff86c0dbdebe5e4d9a780",
  "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
  "admittedAt": "2026-12-26T17:25:04.142Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-26T17:25:04.147Z",
  "updatedAt": "2026-12-26T17:25:04.147Z",
  "patient": {
    "id": "6b2ff8707ed49a9fe373f56e",
    "uhid": "SDH26-000015",
    "name": "Unknown person",
    "gender": "MALE",
    "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "doctor": "Dr Arjun Iyer",
  "stays": [
    {
      "bed": "ICU-1",
      "ward": "Intensive care",
      "from": "2026-12-26T17:25:04.142Z",
      "to": "2026-12-26T17:25:04.237Z"
    }
  ],
  "bed": {
    "bed": "ICU-2",
    "ward": "Intensive care",
    "from": "2026-12-26T17:25:04.237Z",
    "to": null
  }
}
```

### POST /admissions/{id}/plan-discharge

Tell everybody that the discharge is being prepared. Right: `admissions.write` (admit, move and discharge patients).

```bash
curl -X POST "$API/admissions/$ADMISSION/plan-discharge" \
  -H "Authorization: Bearer $DESK"
```

Answer: `204`, no content.

### POST /admissions/{id}/discharge

Discharge. Needs a signed discharge summary. Answers with what is still to be paid; an open bill does not stop it. Right: `admissions.write` (admit, move and discharge patients).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `kind` | text | yes | one of `RECOVERED`, `REFERRED`, `AGAINST_ADVICE`, `DECEASED` |

```bash
curl -X POST "$API/admissions/$ADMISSION/discharge" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d '{"kind":"RECOVERED"}'
```

Answer: `200`

```json
{
  "balancePaise": 900000
}
```

## Emergency

Reception and urgency in the emergency department.

### GET /emergency

Everybody in the emergency department, most urgent first. Right: `emergency.manage` (receive and sort emergency patients).

```bash
curl "$API/emergency" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`

```json
[
  {
    "id": "6b2ff8707ed49a9fe373f570",
    "number": "EM26-000001",
    "patientId": "6b2ff8707ed49a9fe373f56e",
    "kind": "EMERGENCY",
    "departmentId": "6b2ff86c0dbdebe5e4d9a784",
    "triage": "RED",
    "complaint": "Road accident",
    "startedAt": "2026-12-26T17:25:04.047Z",
    "status": "OPEN",
    "createdAt": "2026-12-26T17:25:04.048Z",
    "updatedAt": "2026-12-26T17:25:04.048Z",
    "patient": {
      "id": "6b2ff8707ed49a9fe373f56e",
      "uhid": "SDH26-000015",
      "name": "Unknown person",
      "gender": "MALE",
      "dateOfBirth": "1991-01-01T00:00:00.000Z",
      "dobEstimated": true
    },
    "doctor": null
  }
]
```

### POST /emergency

Receive a patient, known or unknown. Treatment never waits for papers. Right: `emergency.manage` (receive and sort emergency patients). For a known patient send `patientId` instead of name, gender and age.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `triage` | text | yes | RED first: life in danger. one of `RED`, `ORANGE`, `YELLOW`, `GREEN`, `BLUE` |
| `complaint` | text | yes | at least 2 characters |
| `patientId` | text | no | If the patient is known |
| `name` | text | no | Empty: unknown person. at least 2 characters |
| `gender` | text | no | one of `FEMALE`, `MALE`, `OTHER` |
| `ageYears` | number | no | 0 to 130 |
| `mobile` | text | no |  |

```bash
curl -X POST "$API/emergency" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d '{"triage":"RED","complaint":"Road accident","gender":"MALE","ageYears":35}'
```

Answer: `201`

```json
{
  "number": "EM26-000001",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "kind": "EMERGENCY",
  "departmentId": "6b2ff86c0dbdebe5e4d9a784",
  "triage": "RED",
  "complaint": "Road accident",
  "startedAt": "2026-12-26T17:25:04.047Z",
  "status": "OPEN",
  "id": "6b2ff8707ed49a9fe373f570",
  "createdAt": "2026-12-26T17:25:04.048Z",
  "updatedAt": "2026-12-26T17:25:04.048Z"
}
```

### PATCH /emergency/{id}

New urgency, or the doctor who takes over. Right: `emergency.manage` (receive and sort emergency patients).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `triage` | text | no | one of `RED`, `ORANGE`, `YELLOW`, `GREEN`, `BLUE` |
| `doctorId` | text | no |  |

```bash
curl -X PATCH "$API/emergency/$CASE" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "triage": "ORANGE",
  "doctorId": "$DOCTOR_PROFILE"
}
EOF
```

Answer: `204`, no content.

### POST /emergency/{id}/finish

End the visit. To admit the patient, use /admissions with emergencyId. Right: `emergency.manage` (receive and sort emergency patients).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `outcome` | text | yes | one of `DISCHARGED`, `REFERRED`, `LEFT`, `DECEASED` |

```bash
curl -X POST "$API/emergency/$CASE/finish" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d '{"outcome":"LEFT"}'
```

Answer: `204`, no content.

## Laboratory

Tests, orders, samples, results and release. Radiology works the same way, without a sample.

### GET /lab/tests

Tests of laboratory and radiology. Right: `lab.read` (see test orders and results). A test without `sample` belongs to radiology: a report can be written at once.

```bash
curl "$API/lab/tests" \
  -H "Authorization: Bearer $LAB"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a7d0",
    "code": "FBS",
    "name": "Fasting blood sugar",
    "section": "BIOCHEMISTRY",
    "sample": "Blood, grey tube",
    "pricePaise": 12000,
    "hoursToReport": 4,
    "active": true,
    "parameters": [
      {
        "code": "GLU",
        "name": "Glucose, fasting",
        "unit": "mg/dL",
        "ranges": [
          {
            "low": 70,
            "high": 99,
            "criticalLow": 45,
            "criticalHigh": 450
          }
        ]
      }
    ],
    "createdAt": "2026-12-26T17:25:00.732Z",
    "updatedAt": "2026-12-26T17:25:00.732Z"
  }
]
```

### POST /lab/tests

Add a test with its parameters and limits. Right: `services.manage` (change services and prices). The first range that fits gender and age is used. Values at or beyond `criticalLow` and `criticalHigh` are reported to the doctor at once.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `sample` | text | no | Such as "Blood, lavender tube". Empty for radiology |
| `hoursToReport` | number | no | 0 to 2000 |
| `parameters` | list of objects | no | each with `code`, `name`, `unit`, `ranges` |
| `code` | text | yes |  |
| `name` | text | yes |  |
| `section` | text | yes | one of `PATHOLOGY`, `BIOCHEMISTRY`, `MICROBIOLOGY`, `HAEMATOLOGY`, `RADIOLOGY`, `CARDIOLOGY` |
| `pricePaise` | number | yes |  |

```bash
curl -X POST "$API/lab/tests" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"code":"TSH","name":"Thyroid, TSH","section":"BIOCHEMISTRY","sample":"Blood, red tube","pricePaise":40000,"hoursToReport":24,"parameters":[{"code":"TSH","name":"TSH","unit":"mIU/L","ranges":[{"low":0.4,"high":4.5}]}]}'
```

Answer: `201`

```json
{
  "code": "TSH",
  "name": "Thyroid, TSH",
  "section": "BIOCHEMISTRY",
  "sample": "Blood, red tube",
  "pricePaise": 40000,
  "hoursToReport": 24,
  "active": true,
  "parameters": [
    {
      "code": "TSH",
      "name": "TSH",
      "unit": "mIU/L",
      "ranges": [
        {
          "low": 0.4,
          "high": 4.5
        }
      ]
    }
  ],
  "id": "6b2ff8717ed49a9fe373f5a0",
  "createdAt": "2026-12-26T17:25:05.016Z",
  "updatedAt": "2026-12-26T17:25:05.016Z"
}
```

### PATCH /lab/tests/{id}

Change a test. Results that exist keep their limits. Right: `services.manage` (change services and prices).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `sample` | text | no | Such as "Blood, lavender tube". Empty for radiology |
| `hoursToReport` | number | no | 0 to 2000 |
| `parameters` | list of objects | no | each with `code`, `name`, `unit`, `ranges` |
| `name` | text | no |  |
| `section` | text | no | one of `PATHOLOGY`, `BIOCHEMISTRY`, `MICROBIOLOGY`, `HAEMATOLOGY`, `RADIOLOGY`, `CARDIOLOGY` |
| `pricePaise` | number | no |  |
| `active` | true or false | no |  |

```bash
curl -X PATCH "$API/lab/tests/$NEW_TEST" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"pricePaise":42000}'
```

Answer: `204`, no content.

### POST /lab/orders

Order tests for an open visit. The charges are added to the account. Right: `lab.order` (order tests).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `encounterId` | text | yes |  |
| `testIds` | list of texts | yes |  |
| `priority` | text | no | one of `ROUTINE`, `URGENT`, `STAT` |

```bash
curl -X POST "$API/lab/orders" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "encounterId": "$OPEN_VISIT",
  "testIds": [
    "$TEST",
    "$XRAY"
  ],
  "priority": "URGENT"
}
EOF
```

Answer: `201`, shortened

```json
{
  "number": "LB26-000001",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "encounterId": "6b2ff8707ed49a9fe373f59c",
  "orderedBy": "6b2ff86c0dbdebe5e4d9a7aa",
  "priority": "URGENT",
  "tests": [
    {
      "testId": "6b2ff86c0dbdebe5e4d9a7cf",
      "code": "CBC",
      "name": "Complete blood count",
      "pricePaise": 35000,
      "status": "ORDERED"
    }
  ],
  "status": "ORDERED",
  "id": "6b2ff8717ed49a9fe373f5a3",
  "createdAt": "2026-12-26T17:25:05.068Z",
  "updatedAt": "2026-12-26T17:25:05.068Z"
}
```

### GET /lab/orders

Orders, most urgent first. Right: `lab.read` (see test orders and results).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `status` | text | no | OPEN: everything that is not finished. one of `OPEN`, `ORDERED`, `COLLECTED`, `IN_PROGRESS`, `PARTLY_RELEASED`, `RELEASED`, `CANCELLED` |
| `patientId` | text | no |  |
| `q` | text | no | Order number |

```bash
curl "$API/lab/orders?status=OPEN" \
  -H "Authorization: Bearer $LAB"
```

Answer: `200`, shortened

```json
{
  "items": [
    {
      "id": "6b2ff8717ed49a9fe373f5a3",
      "number": "LB26-000001",
      "patientId": "6b2ff8707ed49a9fe373f56e",
      "encounterId": "6b2ff8707ed49a9fe373f59c",
      "orderedBy": "6b2ff86c0dbdebe5e4d9a7aa",
      "priority": "URGENT",
      "tests": [
        {
          "testId": "6b2ff86c0dbdebe5e4d9a7cf",
          "code": "CBC",
          "name": "Complete blood count",
          "pricePaise": 35000,
          "status": "ORDERED",
          "sample": "Blood, lavender tube"
        }
      ],
      "status": "ORDERED",
      "createdAt": "2026-12-26T17:25:05.068Z",
      "updatedAt": "2026-12-26T17:25:05.068Z",
      "patient": {
        "id": "6b2ff8707ed49a9fe373f56e",
        "uhid": "SDH26-000015",
        "name": "Unknown person",
        "gender": "MALE",
        "dateOfBirth": "1991-01-01T00:00:00.000Z"
      },
      "orderedByName": "Dr Arjun Iyer"
    }
  ],
  "total": 1
}
```

### GET /lab/orders/{id}

One order with results. Values are shown to the laboratory and to the care team. Right: `lab.read` (see test orders and results).

```bash
curl "$API/lab/orders/$ORDER" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`, shortened

```json
{
  "id": "6b2ff8717ed49a9fe373f5a3",
  "number": "LB26-000001",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "encounterId": "6b2ff8707ed49a9fe373f59c",
  "orderedBy": "6b2ff86c0dbdebe5e4d9a7aa",
  "priority": "URGENT",
  "tests": [
    {
      "testId": "6b2ff86c0dbdebe5e4d9a7cf",
      "code": "CBC",
      "name": "Complete blood count",
      "pricePaise": 35000,
      "status": "RELEASED"
    }
  ],
  "status": "PARTLY_RELEASED",
  "createdAt": "2026-12-26T17:25:05.068Z",
  "updatedAt": "2026-12-26T17:25:05.284Z",
  "collectedAt": "2026-12-26T17:25:05.176Z",
  "collectedBy": "6b2ff86c0dbdebe5e4d9a7af",
  "sampleBarcode": "LB26-000001",
  "patient": {
    "id": "6b2ff8707ed49a9fe373f56e",
    "name": "Unknown person",
    "uhid": "SDH26-000015",
    "gender": "MALE",
    "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "definitions": [
    {
      "id": "6b2ff86c0dbdebe5e4d9a7cf",
      "code": "CBC",
      "name": "Complete blood count",
      "section": "HAEMATOLOGY",
      "sample": "Blood, lavender tube",
      "pricePaise": 35000,
      "hoursToReport": 4,
      "active": true,
      "parameters": [
        {
          "code": "HB",
          "name": "Haemoglobin",
          "unit": "g/dL",
          "ranges": [
            {
              "gender": "FEMALE",
              "fromAgeDays": 6570,
              "low": 12,
              "high": 15,
              "criticalLow": 7
            }
          ]
        }
      ],
      "createdAt": "2026-12-26T17:25:00.731Z",
      "updatedAt": "2026-12-26T17:25:00.731Z"
    }
  ],
  "results": [
    {
      "id": "6b2ff8717ed49a9fe373f5ab",
      "orderId": "6b2ff8717ed49a9fe373f5a3",
      "testId": "6b2ff86c0dbdebe5e4d9a7cf",
      "patientId": "6b2ff8707ed49a9fe373f56e",
      "version": 1,
      "values": [
        {
          "code": "HB",
          "name": "Haemoglobin",
          "value": "6.4",
          "unit": "g/dL",
          "range": "13 to 17",
          "flag": "CRITICAL"
        }
      ],
      "enteredBy": "6b2ff86c0dbdebe5e4d9a7af",
      "critical": true,
      "createdAt": "2026-12-26T17:25:05.207Z",
      "updatedAt": "2026-12-26T17:25:05.288Z",
      "acknowledgedAt": "2026-12-26T17:25:05.261Z",
      "acknowledgedBy": "6b2ff86c0dbdebe5e4d9a7aa",
      "releasedAt": "2026-12-26T17:25:05.288Z",
      "releasedBy": "6b2ff86c0dbdebe5e4d9a7aa"
    }
  ]
}
```

### GET /lab/orders/{id}/pdf

Released results as PDF, for the laboratory and the care team. Right: `lab.read` (see test orders and results).

```bash
curl -o report.pdf "$API/lab/orders/$ORDER/pdf" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`, the file.

### POST /lab/orders/{id}/collect

Sample taken. The order number is the barcode on the tube. Right: `lab.write` (collect samples and enter results).

```bash
curl -X POST "$API/lab/orders/$ORDER/collect" \
  -H "Authorization: Bearer $LAB"
```

Answer: `204`, no content.

### POST /lab/orders/{id}/reject

Sample not usable: it has to be taken again. Right: `lab.write` (collect samples and enter results).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `reason` | text | yes | at least 3 characters |

```bash
curl -X POST "$API/lab/orders/$ORDER/reject" \
  -H "Authorization: Bearer $LAB" \
  -H "Content-Type: application/json" \
  -d '{"reason":"Clotted"}'
```

Answer: `204`, no content.

### POST /lab/orders/{id}/cancel

Cancel an order before the sample is taken. Right: `lab.order` (order tests).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `reason` | text | yes | at least 3 characters |

```bash
curl -X POST "$API/lab/orders/$ORDER_2/cancel" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"reason":"Not needed any more"}'
```

Answer: `204`, no content.

### PUT /lab/orders/{id}/results/{testId}

Enter a result. Limits and flags are worked out here; critical values are reported to the doctor at once. Right: `lab.write` (collect samples and enter results). Entering again makes a new version. After the release a correction needs `changeReason`, and has to be released again.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `values` | list of objects | no | each with `code`, `value` |
| `impression` | text | no | Report text, for radiology |
| `changeReason` | text | no | Needed to correct a released result. at least 3 characters |

```bash
curl -X PUT "$API/lab/orders/$ORDER/results/$TEST" \
  -H "Authorization: Bearer $LAB" \
  -H "Content-Type: application/json" \
  -d '{"values":[{"code":"HB","value":"6.4"},{"code":"WBC","value":"8.2"},{"code":"PLT","value":"240"}]}'
```

Answer: `200`, shortened

```json
{
  "orderId": "6b2ff8717ed49a9fe373f5a3",
  "testId": "6b2ff86c0dbdebe5e4d9a7cf",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "version": 1,
  "values": [
    {
      "code": "HB",
      "name": "Haemoglobin",
      "value": "6.4",
      "unit": "g/dL",
      "range": "13 to 17",
      "flag": "CRITICAL"
    }
  ],
  "enteredBy": "6b2ff86c0dbdebe5e4d9a7af",
  "critical": true,
  "id": "6b2ff8717ed49a9fe373f5ab",
  "createdAt": "2026-12-26T17:25:05.207Z",
  "updatedAt": "2026-12-26T17:25:05.207Z"
}
```

### POST /lab/orders/{id}/results/{testId}/release

Checked by a doctor: from now on the patient can read it. Right: `lab.release` (release results to the patient).

```bash
curl -X POST "$API/lab/orders/$ORDER/results/$TEST/release" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `204`, no content.

### GET /lab/critical

Critical results of my patients that nobody has confirmed yet. Right: `lab.release` (release results to the patient).

```bash
curl "$API/lab/critical" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`

```json
[
  {
    "id": "6b2ff8717ed49a9fe373f5ab",
    "orderId": "6b2ff8717ed49a9fe373f5a3",
    "patient": {
      "id": "6b2ff8707ed49a9fe373f56e",
      "uhid": "SDH26-000015",
      "name": "Unknown person"
    },
    "values": [
      {
        "code": "HB",
        "name": "Haemoglobin",
        "value": "6.4",
        "unit": "g/dL",
        "range": "13 to 17",
        "flag": "CRITICAL"
      }
    ],
    "at": "2026-12-26T17:25:05.207Z"
  }
]
```

### POST /lab/results/{id}/acknowledge

I have read this critical result. Right: `lab.release` (release results to the patient).

```bash
curl -X POST "$API/lab/results/$RESULT/acknowledge" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `204`, no content.

### GET /lab/patients/{id}/results

All results of a patient, newest first. Right: `clinical.read` (open the medical part of a patient record).

```bash
curl "$API/lab/patients/$CASE_PATIENT/results" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff8717ed49a9fe373f5ab",
    "orderId": "6b2ff8717ed49a9fe373f5a3",
    "testId": "6b2ff86c0dbdebe5e4d9a7cf",
    "patientId": "6b2ff8707ed49a9fe373f56e",
    "version": 1,
    "values": [
      {
        "code": "HB",
        "name": "Haemoglobin",
        "value": "6.4",
        "unit": "g/dL",
        "range": "13 to 17",
        "flag": "CRITICAL"
      }
    ],
    "enteredBy": "6b2ff86c0dbdebe5e4d9a7af",
    "critical": true,
    "createdAt": "2026-12-26T17:25:05.207Z",
    "updatedAt": "2026-12-26T17:25:05.288Z",
    "acknowledgedAt": "2026-12-26T17:25:05.261Z",
    "acknowledgedBy": "6b2ff86c0dbdebe5e4d9a7aa",
    "releasedAt": "2026-12-26T17:25:05.288Z",
    "releasedBy": "6b2ff86c0dbdebe5e4d9a7aa",
    "order": "LB26-000001",
    "test": "Complete blood count",
    "section": "HAEMATOLOGY"
  }
]
```

## Pharmacy

Medicines, stock by batch, vendors, purchases, dispensing.

### GET /medicines/names

For choosing while prescribing. Right: `pharmacy.read` (see medicines and stock).

```bash
curl "$API/medicines/names" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a7e1",
    "name": "Amlodipine",
    "form": "tablet",
    "strength": "5 mg",
    "label": "Amlodipine 5 mg tablet"
  }
]
```

### GET /medicines

Medicines with what is in stock. Right: `pharmacy.read` (see medicines and stock). `stock` counts only what has not expired.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `q` | text | no |  |
| `alert` | text | no | one of `LOW`, `EXPIRING` |

```bash
curl "$API/medicines?q=para&limit=20" \
  -H "Authorization: Bearer $CHEMIST"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff86c0dbdebe5e4d9a7d6",
      "code": "PARA500",
      "name": "Paracetamol",
      "generic": "Paracetamol",
      "form": "tablet",
      "strength": "500 mg",
      "schedule": "NONE",
      "gstBps": 500,
      "unit": "tablet",
      "reorderLevel": 200,
      "active": true,
      "createdAt": "2026-12-26T17:25:00.737Z",
      "updatedAt": "2026-12-26T17:25:00.737Z",
      "stock": 890,
      "nextExpiry": "2027-02-23T18:30:00.000Z",
      "mrpPaise": 210,
      "low": false,
      "expiring": true
    }
  ],
  "total": 1
}
```

### POST /medicines

Add a medicine. Right: `inventory.manage` (change stock, purchases and vendors).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `generic` | text | no | Active substance |
| `form` | text | no |  |
| `strength` | text | no |  |
| `manufacturer` | text | no |  |
| `hsn` | text | no |  |
| `schedule` | text | no | Drug schedule. Anything but NONE needs a prescription. one of `NONE`, `H`, `H1`, `X`, `NARCOTIC` |
| `gstBps` | number | no | 0 to 2800 |
| `reorderLevel` | number | no | Warn when less is left |
| `rack` | text | no |  |
| `code` | text | yes |  |
| `name` | text | yes |  |

```bash
curl -X POST "$API/medicines" \
  -H "Authorization: Bearer $CHEMIST" \
  -H "Content-Type: application/json" \
  -d '{"code":"CETI10","name":"Cetirizine","generic":"Cetirizine","form":"tablet","strength":"10 mg","schedule":"NONE","gstBps":500,"reorderLevel":50}'
```

Answer: `201`

```json
{
  "code": "CETI10",
  "name": "Cetirizine",
  "generic": "Cetirizine",
  "form": "tablet",
  "strength": "10 mg",
  "schedule": "NONE",
  "gstBps": 500,
  "unit": "tablet",
  "reorderLevel": 50,
  "active": true,
  "id": "6b2ff8717ed49a9fe373f5b8",
  "createdAt": "2026-12-26T17:25:05.506Z",
  "updatedAt": "2026-12-26T17:25:05.506Z"
}
```

### PATCH /medicines/{id}

Change a medicine. Right: `inventory.manage` (change stock, purchases and vendors).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `generic` | text | no | Active substance |
| `form` | text | no |  |
| `strength` | text | no |  |
| `manufacturer` | text | no |  |
| `hsn` | text | no |  |
| `schedule` | text | no | Drug schedule. Anything but NONE needs a prescription. one of `NONE`, `H`, `H1`, `X`, `NARCOTIC` |
| `gstBps` | number | no | 0 to 2800 |
| `reorderLevel` | number | no | Warn when less is left |
| `rack` | text | no |  |
| `name` | text | no |  |
| `active` | true or false | no |  |

```bash
curl -X PATCH "$API/medicines/$NEW_MEDICINE" \
  -H "Authorization: Bearer $CHEMIST" \
  -H "Content-Type: application/json" \
  -d '{"rack":"B4"}'
```

Answer: `204`, no content.

### GET /medicines/{id}

One medicine with batches and the last movements. Right: `pharmacy.read` (see medicines and stock).

```bash
curl "$API/medicines/$NEW_MEDICINE" \
  -H "Authorization: Bearer $CHEMIST"
```

Answer: `200`

```json
{
  "id": "6b2ff8717ed49a9fe373f5b8",
  "code": "CETI10",
  "name": "Cetirizine",
  "generic": "Cetirizine",
  "form": "tablet",
  "strength": "10 mg",
  "schedule": "NONE",
  "gstBps": 500,
  "unit": "tablet",
  "reorderLevel": 50,
  "active": true,
  "createdAt": "2026-12-26T17:25:05.506Z",
  "updatedAt": "2026-12-26T17:25:05.526Z",
  "rack": "B4",
  "batches": [
    {
      "id": "6b2ff8717ed49a9fe373f5c1",
      "medicineId": "6b2ff8717ed49a9fe373f5b8",
      "batch": "CT-55",
      "expiresOn": "2028-05-08T18:30:00.000Z",
      "quantity": 200,
      "costPaise": 90,
      "mrpPaise": 180,
      "vendorId": "6b2ff8717ed49a9fe373f5bb",
      "purchaseOrderId": "6b2ff8717ed49a9fe373f5be",
      "createdAt": "2026-12-26T17:25:05.666Z",
      "updatedAt": "2026-12-26T17:25:05.668Z"
    }
  ],
  "movements": [
    {
      "id": "6b2ff8717ed49a9fe373f5c2",
      "medicineId": "6b2ff8717ed49a9fe373f5b8",
      "batchId": "6b2ff8717ed49a9fe373f5c1",
      "kind": "PURCHASE",
      "change": 200,
      "balance": 200,
      "referenceId": "6b2ff8717ed49a9fe373f5be",
      "userId": "6b2ff86c0dbdebe5e4d9a7ae",
      "createdAt": "2026-12-26T17:25:05.669Z",
      "batch": "CT-55",
      "user": "Rahul Shetty"
    }
  ]
}
```

### POST /stock/adjust

Expired, damaged, returned, given to a ward, or counted again. Right: `inventory.manage` (change stock, purchases and vendors).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `batchId` | text | yes |  |
| `change` | number | yes |  |
| `kind` | text | yes | one of `EXPIRED`, `DAMAGED`, `VENDOR_RETURN`, `WARD_ISSUE`, `CORRECTION` |
| `reason` | text | yes | at least 3 characters |

```bash
curl -X POST "$API/stock/adjust" \
  -H "Authorization: Bearer $CHEMIST" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "batchId": "$BATCH",
  "change": -10,
  "kind": "DAMAGED",
  "reason": "Box fell into water"
}
EOF
```

Answer: `204`, no content.

### GET /vendors

Vendors. Right: `inventory.manage` (change stock, purchases and vendors).

```bash
curl "$API/vendors" \
  -H "Authorization: Bearer $CHEMIST"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff8717ed49a9fe373f5bb",
    "name": "City Pharma Distributors",
    "contact": "Mr Example",
    "mobile": "+918000000098",
    "paymentDays": 30,
    "active": true,
    "createdAt": "2026-12-26T17:25:05.551Z",
    "updatedAt": "2026-12-26T17:25:05.551Z"
  }
]
```

### POST /vendors

Add a vendor. Right: `inventory.manage` (change stock, purchases and vendors).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `name` | text | yes |  |
| `gstin` | text | no |  |
| `drugLicence` | text | no |  |
| `contact` | text | no |  |
| `mobile` | text | no |  |
| `email` | text | no |  |
| `address` | text | no |  |
| `active` | true or false | no |  |

```bash
curl -X POST "$API/vendors" \
  -H "Authorization: Bearer $CHEMIST" \
  -H "Content-Type: application/json" \
  -d '{"name":"City Pharma Distributors","contact":"Mr Example","mobile":"+918000000098"}'
```

Answer: `201`

```json
{
  "name": "City Pharma Distributors",
  "contact": "Mr Example",
  "mobile": "+918000000098",
  "paymentDays": 30,
  "active": true,
  "id": "6b2ff8717ed49a9fe373f5bb",
  "createdAt": "2026-12-26T17:25:05.551Z",
  "updatedAt": "2026-12-26T17:25:05.551Z"
}
```

### PATCH /vendors/{id}

Change a vendor. Right: `inventory.manage` (change stock, purchases and vendors).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `name` | text | yes |  |
| `gstin` | text | no |  |
| `drugLicence` | text | no |  |
| `contact` | text | no |  |
| `mobile` | text | no |  |
| `email` | text | no |  |
| `address` | text | no |  |
| `active` | true or false | no |  |

```bash
curl -X PATCH "$API/vendors/$VENDOR" \
  -H "Authorization: Bearer $CHEMIST" \
  -H "Content-Type: application/json" \
  -d '{"name":"City Pharma Distributors","contact":"Order desk"}'
```

Answer: `204`, no content.

### GET /purchase-orders

Purchase orders, newest first. Right: `inventory.manage` (change stock, purchases and vendors).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |

```bash
curl "$API/purchase-orders" \
  -H "Authorization: Bearer $CHEMIST"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff8717ed49a9fe373f5be",
      "number": "PO26-000001",
      "vendorId": "6b2ff8717ed49a9fe373f5bb",
      "items": [
        {
          "medicineId": "6b2ff8717ed49a9fe373f5b8",
          "quantity": 500,
          "received": 200,
          "costPaise": 90,
          "gstBps": 0,
          "name": "Cetirizine 10 mg tablet"
        }
      ],
      "status": "PARTLY_RECEIVED",
      "expectedOn": "2026-12-30T18:30:00.000Z",
      "createdBy": "6b2ff86c0dbdebe5e4d9a7ae",
      "totalPaise": 45000,
      "createdAt": "2026-12-26T17:25:05.618Z",
      "updatedAt": "2026-12-26T17:25:05.670Z",
      "approvedBy": "6b2ff86c0dbdebe5e4d9a7b1",
      "vendor": "City Pharma Distributors"
    }
  ],
  "total": 1
}
```

### POST /purchase-orders

Order from a vendor. Somebody with the right to approve money confirms it. Right: `inventory.manage` (change stock, purchases and vendors).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `vendorId` | text | yes |  |
| `items` | list of objects | no | each with `medicineId`, `quantity`, `costPaise` |
| `expectedOn` | text | no |  |

```bash
curl -X POST "$API/purchase-orders" \
  -H "Authorization: Bearer $CHEMIST" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "vendorId": "$VENDOR",
  "items": [
    {
      "medicineId": "$NEW_MEDICINE",
      "quantity": 500,
      "costPaise": 90
    }
  ],
  "expectedOn": "2026-12-31"
}
EOF
```

Answer: `201`

```json
{
  "number": "PO26-000001",
  "vendorId": "6b2ff8717ed49a9fe373f5bb",
  "items": [
    {
      "medicineId": "6b2ff8717ed49a9fe373f5b8",
      "quantity": 500,
      "received": 0,
      "costPaise": 90,
      "gstBps": 0
    }
  ],
  "status": "DRAFT",
  "expectedOn": "2026-12-30T18:30:00.000Z",
  "createdBy": "6b2ff86c0dbdebe5e4d9a7ae",
  "totalPaise": 45000,
  "id": "6b2ff8717ed49a9fe373f5be",
  "createdAt": "2026-12-26T17:25:05.618Z",
  "updatedAt": "2026-12-26T17:25:05.618Z"
}
```

### POST /purchase-orders/{id}/approve

Approve a purchase order of somebody else. Right: `refunds.approve` (approve refunds and discounts). Not possible for the person who made the order.

```bash
curl -X POST "$API/purchase-orders/$PURCHASE/approve" \
  -H "Authorization: Bearer $ACCOUNTS"
```

Answer: `204`, no content.

### POST /purchase-orders/{id}/cancel

Cancel an order of which nothing has arrived. Right: `inventory.manage` (change stock, purchases and vendors).

```bash
curl -X POST "$API/purchase-orders/$PURCHASE_2/cancel" \
  -H "Authorization: Bearer $CHEMIST"
```

Answer: `204`, no content.

### POST /purchase-orders/{id}/receive

Goods have arrived: they go into the stock with batch and expiry date. Right: `inventory.manage` (change stock, purchases and vendors). Can be repeated until everything has arrived.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `items` | list of objects | no | each with `medicineId`, `batch`, `expiresOn`, `quantity`, `costPaise`, `mrpPaise` |

```bash
curl -X POST "$API/purchase-orders/$PURCHASE/receive" \
  -H "Authorization: Bearer $CHEMIST" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "items": [
    {
      "medicineId": "$NEW_MEDICINE",
      "batch": "CT-55",
      "expiresOn": "2028-05-09",
      "quantity": 200,
      "costPaise": 90,
      "mrpPaise": 180
    }
  ]
}
EOF
```

Answer: `204`, no content.

### GET /pharmacy/queue

Prescriptions waiting for the pharmacy. Right: `pharmacy.dispense` (dispense medicines).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |

```bash
curl "$API/pharmacy/queue" \
  -H "Authorization: Bearer $CHEMIST"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff8717ed49a9fe373f5c9",
      "number": "RX26-000002",
      "patientId": "6b2ff8707ed49a9fe373f56e",
      "encounterId": "6b2ff8707ed49a9fe373f59c",
      "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
      "signedAt": "2026-12-26T17:25:05.816Z",
      "status": "ACTIVE",
      "items": [
        {
          "name": "Paracetamol 500 mg",
          "dose": "1 tablet",
          "frequency": "1-0-1",
          "days": 3,
          "quantity": 6,
          "dispensed": 0
        }
      ],
      "createdAt": "2026-12-26T17:25:05.817Z",
      "updatedAt": "2026-12-26T17:25:05.817Z",
      "patient": {
        "id": "6b2ff8707ed49a9fe373f56e",
        "uhid": "SDH26-000015",
        "name": "Unknown person",
        "gender": "MALE",
        "dateOfBirth": "1991-01-01T00:00:00.000Z"
      }
    }
  ],
  "total": 1
}
```

### POST /pharmacy/sales

Give medicines. The batch that expires first is taken; stock, movement and charge change together. Right: `pharmacy.dispense` (dispense medicines). Without a prescription send `patientId`; this works only for medicines with the schedule `NONE`. `409`: not enough in stock, or a recorded allergy fits.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `prescriptionId` | text | no |  |
| `patientId` | text | no | For a sale without prescription |
| `items` | list of objects | no | each with `medicineId`, `quantity`, `line` |

```bash
curl -X POST "$API/pharmacy/sales" \
  -H "Authorization: Bearer $CHEMIST" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "prescriptionId": "$RX",
  "items": [
    {
      "medicineId": "$MEDICINE",
      "line": 0,
      "quantity": 6
    }
  ]
}
EOF
```

Answer: `201`

```json
{
  "lines": [
    {
      "medicine": "Paracetamol 500 mg tablet",
      "batch": "PT-088",
      "expiresOn": "2027-02-23T18:30:00.000Z",
      "quantity": 6,
      "totalPaise": 1260
    }
  ],
  "totalPaise": 1260
}
```

## Billing

Charges, invoices, payments, advances, refunds.

### GET /billing/patients/{id}

Account of a patient: open charges, invoices, payments, advance. Right: `billing.read` (see bills and payments). `balancePaise` = open charges + unpaid invoices - advance. Less than zero: the hospital owes money.

```bash
curl "$API/billing/patients/$CASE_PATIENT" \
  -H "Authorization: Bearer $CASHIER"
```

Answer: `200`, shortened

```json
{
  "patient": {
    "id": "6b2ff8707ed49a9fe373f56e",
    "uhid": "SDH26-000015",
    "name": "Unknown person"
  },
  "openPaise": 1156260,
  "duePaise": 0,
  "advancePaise": 0,
  "balancePaise": 1156260,
  "items": [
    {
      "id": "6b2ff8707ed49a9fe373f57f",
      "description": "Intensive care, bed ICU-2, 26 Dec 2026",
      "kind": "BED",
      "quantity": 1,
      "unitPaise": 900000,
      "discountPaise": 0,
      "gstBps": 0,
      "taxablePaise": 900000,
      "taxPaise": 0,
      "totalPaise": 900000,
      "referenceId": "a9ecf65f14fbf55557baae69",
      "patientId": "6b2ff8707ed49a9fe373f56e",
      "encounterId": "6b2ff8707ed49a9fe373f573",
      "admissionId": "6b2ff8707ed49a9fe373f574",
      "addedBy": "6b2ff86c0dbdebe5e4d9a7ac",
      "serviceDay": "2026-12-26",
      "createdAt": "2026-12-26T17:25:04.354Z",
      "updatedAt": "2026-12-26T17:25:04.354Z"
    }
  ],
  "invoices": [],
  "payments": [],
  "refunds": []
}
```

### GET /billing/services

Price list, for choosing a charge. Right: `billing.write` (create bills and take payments).

```bash
curl "$API/billing/services" \
  -H "Authorization: Bearer $CASHIER"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a7a3",
    "code": "CONS-CARD",
    "name": "Consultation, cardiology",
    "kind": "CONSULTATION",
    "pricePaise": 80000,
    "gstBps": 0
  }
]
```

### POST /billing/items

Charge a service from the price list. Right: `billing.write` (create bills and take payments). Consultations, beds, tests and medicines are charged by themselves. Prices come from the price list, never from the request.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |
| `serviceId` | text | yes |  |
| `quantity` | number | no | 1 to 1000 |

```bash
curl -X POST "$API/billing/items" \
  -H "Authorization: Bearer $CASHIER" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$CASE_PATIENT",
  "serviceId": "$SERVICE_ANY",
  "quantity": 1
}
EOF
```

Answer: `201`

```json
{
  "added": true
}
```

### POST /billing/items/{id}/cancel

Take back a charge that is not on an invoice yet. Right: `billing.write` (create bills and take payments).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `reason` | text | yes | at least 3 characters |

```bash
curl -X POST "$API/billing/items/$ITEM_2/cancel" \
  -H "Authorization: Bearer $CASHIER" \
  -H "Content-Type: application/json" \
  -d '{"reason":"Entered twice"}'
```

Answer: `204`, no content.

### POST /billing/items/{id}/discount

Discount on an open charge. Right: `refunds.approve` (approve refunds and discounts).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `reason` | text | yes | at least 3 characters |
| `discountPaise` | number | yes |  |

```bash
curl -X POST "$API/billing/items/$ITEM/discount" \
  -H "Authorization: Bearer $ACCOUNTS" \
  -H "Content-Type: application/json" \
  -d '{"discountPaise":5000,"reason":"Senior citizen"}'
```

Answer: `204`, no content.

### GET /invoices

Invoices, newest first. Right: `billing.read` (see bills and payments). `due=true` shows only those with something to pay.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `status` | text | no | one of `ISSUED`, `PARTLY_PAID`, `PAID`, `CANCELLED` |
| `q` | text | no | Invoice number |
| `due` | text | no | Only those with something to pay. one of `true` |

```bash
curl "$API/invoices?limit=20" \
  -H "Authorization: Bearer $CASHIER"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff8727ed49a9fe373f5d4",
      "number": "INV26-000001",
      "kind": "INVOICE",
      "patientId": "6b2ff8707ed49a9fe373f56e",
      "admissionId": "6b2ff8707ed49a9fe373f574",
      "status": "PAID",
      "issuedAt": "2026-12-26T17:25:06.057Z",
      "issuedBy": "6b2ff86c0dbdebe5e4d9a7b0",
      "billedTo": {
        "name": "Unknown person",
        "uhid": "SDH26-000015",
        "address": ""
      },
      "taxablePaise": 1071200,
      "cgstPaise": 30,
      "sgstPaise": 30,
      "igstPaise": 0,
      "roundOffPaise": 40,
      "totalPaise": 1071300,
      "paidPaise": 1021300,
      "depositPaise": 50000,
      "refundedPaise": 0,
      "createdAt": "2026-12-26T17:25:06.059Z",
      "updatedAt": "2026-12-26T17:25:06.105Z",
      "duePaise": 0
    }
  ],
  "total": 1
}
```

### POST /invoices

Issue an invoice for open charges. It gets the next number and never changes afterwards. Right: `billing.write` (create bills and take payments).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |
| `itemIds` | list of texts | no | Ids of charges. Empty: all open ones |
| `gstin` | text | no | GSTIN of the payer, if a company pays |

```bash
curl -X POST "$API/invoices" \
  -H "Authorization: Bearer $CASHIER" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$CASE_PATIENT"
}
EOF
```

Answer: `201`, shortened

```json
{
  "id": "6b2ff8727ed49a9fe373f5d4",
  "number": "INV26-000001",
  "kind": "INVOICE",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "admissionId": "6b2ff8707ed49a9fe373f574",
  "status": "PARTLY_PAID",
  "issuedAt": "2026-12-26T17:25:06.057Z",
  "issuedBy": "6b2ff86c0dbdebe5e4d9a7b0",
  "billedTo": {
    "name": "Unknown person",
    "uhid": "SDH26-000015",
    "address": ""
  },
  "lines": [
    {
      "description": "Intensive care, bed ICU-2, 26 Dec 2026",
      "kind": "BED",
      "quantity": 1,
      "unitPaise": 900000,
      "discountPaise": 5000,
      "gstBps": 0,
      "taxablePaise": 895000,
      "taxPaise": 0,
      "totalPaise": 895000,
      "referenceId": "a9ecf65f14fbf55557baae69"
    }
  ],
  "taxablePaise": 1071200,
  "cgstPaise": 30,
  "sgstPaise": 30,
  "igstPaise": 0,
  "roundOffPaise": 40,
  "totalPaise": 1071300,
  "paidPaise": 0,
  "depositPaise": 50000,
  "refundedPaise": 0,
  "createdAt": "2026-12-26T17:25:06.059Z",
  "updatedAt": "2026-12-26T17:25:06.070Z",
  "duePaise": 1021300
}
```

### GET /invoices/{id}

One invoice. Right: `billing.read` (see bills and payments).

```bash
curl "$API/invoices/$INVOICE" \
  -H "Authorization: Bearer $CASHIER"
```

Answer: `200`, shortened

```json
{
  "id": "6b2ff8727ed49a9fe373f5d4",
  "number": "INV26-000001",
  "kind": "INVOICE",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "admissionId": "6b2ff8707ed49a9fe373f574",
  "status": "PAID",
  "issuedAt": "2026-12-26T17:25:06.057Z",
  "issuedBy": "6b2ff86c0dbdebe5e4d9a7b0",
  "billedTo": {
    "name": "Unknown person",
    "uhid": "SDH26-000015",
    "address": ""
  },
  "lines": [
    {
      "description": "Intensive care, bed ICU-2, 26 Dec 2026",
      "kind": "BED",
      "quantity": 1,
      "unitPaise": 900000,
      "discountPaise": 5000,
      "gstBps": 0,
      "taxablePaise": 895000,
      "taxPaise": 0,
      "totalPaise": 895000,
      "referenceId": "a9ecf65f14fbf55557baae69"
    }
  ],
  "taxablePaise": 1071200,
  "cgstPaise": 30,
  "sgstPaise": 30,
  "igstPaise": 0,
  "roundOffPaise": 40,
  "totalPaise": 1071300,
  "paidPaise": 1021300,
  "depositPaise": 50000,
  "refundedPaise": 0,
  "createdAt": "2026-12-26T17:25:06.059Z",
  "updatedAt": "2026-12-26T17:25:06.105Z",
  "duePaise": 0
}
```

### GET /invoices/{id}/pdf

Invoice as PDF. Right: `billing.read` (see bills and payments).

```bash
curl -o invoice.pdf "$API/invoices/$INVOICE/pdf" \
  -H "Authorization: Bearer $CASHIER"
```

Answer: `200`, the file.

### POST /invoices/{id}/cancel

Cancel an invoice on which nothing was paid. Its number stays, its charges are open again. Right: `refunds.approve` (approve refunds and discounts).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `reason` | text | yes | at least 3 characters |

```bash
curl -X POST "$API/invoices/$I3/cancel" \
  -H "Authorization: Bearer $ACCOUNTS" \
  -H "Content-Type: application/json" \
  -d '{"reason":"Wrong service"}'
```

Answer: `204`, no content.

### POST /payments

Payment at the desk, for an invoice or as an advance. Right: `billing.write` (create bills and take payments). Without `invoiceId` it is an advance, which the next invoice uses by itself. Repeating a request with the same `key` never takes the money twice.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |
| `invoiceId` | text | no | Empty: advance payment |
| `method` | text | yes | one of `CASH`, `CARD`, `UPI`, `NET_BANKING`, `CHEQUE` |
| `amountPaise` | number | yes |  |
| `reference` | text | no | Number on the slip of the card machine, UPI reference. Never a card number |
| `key` | text | yes | Any unique text. Repeating the request with the same key never takes the money twice |

```bash
curl -X POST "$API/payments" \
  -H "Authorization: Bearer $CASHIER" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$CASE_PATIENT",
  "method": "UPI",
  "amountPaise": 50000,
  "reference": "UPI 4401",
  "key": "desk-1-000001"
}
EOF
```

Answer: `201`

```json
{
  "receiptNumber": "RC26-000001",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "purpose": "DEPOSIT",
  "method": "UPI",
  "amountPaise": 50000,
  "status": "PAID",
  "idempotencyKey": "desk-1-000001",
  "reference": "UPI 4401",
  "receivedBy": "6b2ff86c0dbdebe5e4d9a7b0",
  "paidAt": "2026-12-26T17:25:06.016Z",
  "refundedPaise": 0,
  "id": "6b2ff8727ed49a9fe373f5d2",
  "createdAt": "2026-12-26T17:25:06.017Z",
  "updatedAt": "2026-12-26T17:25:06.017Z"
}
```

### POST /payments/reconcile

Compare open online payments with Razorpay and Cashfree now. It also happens every hour. Right: `refunds.approve` (approve refunds and discounts).

```bash
curl -X POST "$API/payments/reconcile" \
  -H "Authorization: Bearer $ACCOUNTS"
```

Answer: `200`

```json
{
  "checked": 0,
  "found": 0,
  "failed": 0
}
```

### POST /refunds

Ask for a refund. Somebody else has to approve it. Right: `billing.write` (create bills and take payments).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `reason` | text | yes | at least 3 characters |
| `paymentId` | text | yes |  |
| `amountPaise` | number | yes |  |

```bash
curl -X POST "$API/refunds" \
  -H "Authorization: Bearer $CASHIER" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "paymentId": "$PAYMENT",
  "amountPaise": 1000,
  "reason": "Charged too much"
}
EOF
```

Answer: `201`

```json
{
  "paymentId": "6b2ff8727ed49a9fe373f5d6",
  "invoiceId": "6b2ff8727ed49a9fe373f5d4",
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "amountPaise": 1000,
  "reason": "Charged too much",
  "status": "REQUESTED",
  "requestedBy": "6b2ff86c0dbdebe5e4d9a7b0",
  "id": "6b2ff8727ed49a9fe373f5d8",
  "createdAt": "2026-12-26T17:25:06.223Z",
  "updatedAt": "2026-12-26T17:25:06.223Z"
}
```

### GET /refunds

Refunds, those waiting for a decision first. Right: `billing.read` (see bills and payments).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |

```bash
curl "$API/refunds" \
  -H "Authorization: Bearer $ACCOUNTS"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff8727ed49a9fe373f5d8",
      "paymentId": "6b2ff8727ed49a9fe373f5d6",
      "invoiceId": "6b2ff8727ed49a9fe373f5d4",
      "patientId": "6b2ff8707ed49a9fe373f56e",
      "amountPaise": 1000,
      "reason": "Charged too much",
      "status": "REQUESTED",
      "requestedBy": "6b2ff86c0dbdebe5e4d9a7b0",
      "createdAt": "2026-12-26T17:25:06.223Z",
      "updatedAt": "2026-12-26T17:25:06.223Z",
      "patient": {
        "id": "6b2ff8707ed49a9fe373f56e",
        "uhid": "SDH26-000015",
        "name": "Unknown person"
      },
      "requestedByName": "Amit Joshi"
    }
  ],
  "total": 1
}
```

### POST /refunds/{id}/decide

Approve or reject. Not the person who asked. Online payments go back by the gateway. Right: `refunds.approve` (approve refunds and discounts). `403` for the person who asked. A refund for an invoice makes a credit note.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `decision` | text | yes | one of `APPROVE`, `REJECT` |

```bash
curl -X POST "$API/refunds/$REFUND/decide" \
  -H "Authorization: Bearer $ACCOUNTS" \
  -H "Content-Type: application/json" \
  -d '{"decision":"APPROVE"}'
```

Answer: `200`

```json
{
  "status": "PAID"
}
```

## Insurance

Claims, from the pre-authorisation to the settlement.

### GET /claims

Claims, last changed first. Right: `insurance.manage` (work on insurance claims).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `status` | text | no | one of `DRAFT`, `PRE_AUTH_REQUESTED`, `PRE_AUTH_APPROVED`, `SUBMITTED`, `QUERY`, `APPROVED`, `REJECTED`, `SETTLED` |

```bash
curl "$API/claims" \
  -H "Authorization: Bearer $CASHIER"
```

Answer: `200`, shortened

```json
{
  "items": [
    {
      "id": "6b2ff8727ed49a9fe373f5f9",
      "number": "CL26-000001",
      "patientId": "6b2ff86e7ed49a9fe373f523",
      "insurer": "Example Insurance",
      "policyNumber": "POL-778",
      "kind": "CASHLESS",
      "status": "SUBMITTED",
      "history": [
        {
          "status": "DRAFT",
          "userId": "6b2ff86c0dbdebe5e4d9a7b0",
          "at": "2026-12-26T17:25:06.744Z"
        }
      ],
      "documentIds": [],
      "createdAt": "2026-12-26T17:25:06.745Z",
      "updatedAt": "2026-12-26T17:25:06.769Z",
      "claimedPaise": 30000,
      "invoiceId": "6b2ff8727ed49a9fe373f5f7",
      "patient": {
        "id": "6b2ff86e7ed49a9fe373f523",
        "uhid": "SDH26-000013",
        "name": "Sunita Bose"
      },
      "next": [
        "QUERY",
        "APPROVED",
        "REJECTED"
      ]
    }
  ],
  "total": 1
}
```

### POST /claims

New claim. Right: `insurance.manage` (work on insurance claims).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |
| `admissionId` | text | no |  |
| `insurer` | text | yes |  |
| `tpa` | text | no |  |
| `policyNumber` | text | yes |  |
| `kind` | text | yes | one of `CASHLESS`, `REIMBURSEMENT` |

```bash
curl -X POST "$API/claims" \
  -H "Authorization: Bearer $CASHIER" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$MY",
  "insurer": "Example Insurance",
  "policyNumber": "POL-778",
  "kind": "CASHLESS"
}
EOF
```

Answer: `201`

```json
{
  "number": "CL26-000001",
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "insurer": "Example Insurance",
  "policyNumber": "POL-778",
  "kind": "CASHLESS",
  "status": "DRAFT",
  "history": [
    {
      "status": "DRAFT",
      "userId": "6b2ff86c0dbdebe5e4d9a7b0",
      "at": "2026-12-26T17:25:06.744Z"
    }
  ],
  "documentIds": [],
  "id": "6b2ff8727ed49a9fe373f5f9",
  "createdAt": "2026-12-26T17:25:06.745Z",
  "updatedAt": "2026-12-26T17:25:06.745Z"
}
```

### POST /claims/{id}/step

Next step of a claim. SETTLED books the money of the insurer on the invoice. Right: `insurance.manage` (work on insurance claims). The list of claims shows in `next` which steps are possible.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `status` | text | yes | one of `DRAFT`, `PRE_AUTH_REQUESTED`, `PRE_AUTH_APPROVED`, `SUBMITTED`, `QUERY`, `APPROVED`, `REJECTED`, `SETTLED` |
| `amountPaise` | number | no | The amount of this step, in paise: requested, approved, claimed or settled |
| `invoiceId` | text | no | The invoice, when the claim is submitted |
| `note` | text | no |  |

```bash
curl -X POST "$API/claims/$CLAIM/step" \
  -H "Authorization: Bearer $CASHIER" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "status": "SUBMITTED",
  "amountPaise": 30000,
  "invoiceId": "$I3"
}
EOF
```

Answer: `204`, no content.

## Operations

Plan of the theatres with the safety checklist.

### GET /operations

Operations of one day. Right: `admissions.read` (see admissions, wards and beds).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `day` | text | no |  |

```bash
curl "$API/operations?day=2026-12-26" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`, shortened

```json
{
  "checklist": [
    "Identity, procedure and site confirmed with the patient",
    "Consent signed",
    "Allergies checked",
    "Site marked"
  ],
  "items": [
    {
      "id": "6b2ff8727ed49a9fe373f5fd",
      "patientId": "6b2ff8707ed49a9fe373f56e",
      "theatre": "OT 1",
      "procedure": "Repair of a small wound",
      "surgeonId": "6b2ff86c0dbdebe5e4d9a7cb",
      "startsAt": "2026-12-26T18:00:00.000Z",
      "endsAt": "2026-12-26T19:00:00.000Z",
      "status": "PLANNED",
      "team": [],
      "checklist": [],
      "createdAt": "2026-12-26T17:25:06.839Z",
      "updatedAt": "2026-12-26T17:25:06.839Z",
      "patient": {
        "id": "6b2ff8707ed49a9fe373f56e",
        "uhid": "SDH26-000015",
        "name": "Unknown person",
        "gender": "MALE",
        "dateOfBirth": "1991-01-01T00:00:00.000Z"
      },
      "surgeon": "Dr Arjun Iyer"
    }
  ]
}
```

### POST /operations

Plan an operation. A theatre and a surgeon can have one at a time. Right: `ot.manage` (plan operations).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |
| `theatre` | text | yes |  |
| `procedure` | text | yes |  |
| `surgeonId` | text | yes |  |
| `startsAt` | time | yes |  |
| `minutes` | number | yes | Planned length. 10 to 1440 |

```bash
curl -X POST "$API/operations" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$CASE_PATIENT",
  "theatre": "OT 1",
  "procedure": "Repair of a small wound",
  "surgeonId": "$DOCTOR_PROFILE",
  "startsAt": "2026-12-26T18:00:00.000Z",
  "minutes": 60
}
EOF
```

Answer: `201`

```json
{
  "patientId": "6b2ff8707ed49a9fe373f56e",
  "theatre": "OT 1",
  "procedure": "Repair of a small wound",
  "surgeonId": "6b2ff86c0dbdebe5e4d9a7cb",
  "startsAt": "2026-12-26T18:00:00.000Z",
  "endsAt": "2026-12-26T19:00:00.000Z",
  "status": "PLANNED",
  "id": "6b2ff8727ed49a9fe373f5fd",
  "team": [],
  "checklist": [],
  "createdAt": "2026-12-26T17:25:06.839Z",
  "updatedAt": "2026-12-26T17:25:06.839Z"
}
```

### POST /operations/{id}/check

Tick one point of the safety checklist. Right: `nursing.write` (record vitals and nursing notes).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `step` | text | yes |  |

```bash
curl -X POST "$API/operations/$OPERATION/check" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"step":"Consent signed"}'
```

Answer: `204`, no content.

### POST /operations/{id}/step

Begin, end, postpone or cancel. It can only begin when the first six points of the checklist are done. Right: `ot.manage` (plan operations).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `status` | text | yes | one of `IN_PROGRESS`, `COMPLETED`, `POSTPONED`, `CANCELLED` |

```bash
curl -X POST "$API/operations/$OPERATION/step" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"status":"POSTPONED"}'
```

Answer: `204`, no content.

## Staff matters

Employees, attendance, leave.

### GET /employees

Employees. Right: `hr.manage` (attendance, leave and salaries).

```bash
curl "$API/employees" \
  -H "Authorization: Bearer $HR"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a7ed",
    "userId": "6b2ff86c0dbdebe5e4d9a7aa",
    "employeeNumber": "EMP26-000001",
    "name": "Dr Arjun Iyer",
    "designation": "Consultant",
    "departmentId": "6b2ff86c0dbdebe5e4d9a780",
    "joinedOn": "2024-03-31T18:30:00.000Z",
    "kind": "PERMANENT",
    "createdAt": "2026-12-26T17:25:00.774Z",
    "updatedAt": "2026-12-26T17:25:00.774Z"
  }
]
```

### POST /employees

Add an employee. Right: `hr.manage` (attendance, leave and salaries).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `name` | text | yes |  |
| `designation` | text | yes |  |
| `departmentId` | text | no |  |
| `kind` | text | yes | one of `PERMANENT`, `CONTRACT`, `VISITING`, `TRAINEE` |
| `monthlySalaryPaise` | number | no | In paise |
| `mobile` | text | no |  |
| `userId` | text | no | The login of this person, if there is one |
| `shift` | text | no | Usual shift, for days without a duty plan. one of `MORNING`, `EVENING`, `NIGHT`, `GENERAL` |
| `joinedOn` | text | yes |  |

```bash
curl -X POST "$API/employees" \
  -H "Authorization: Bearer $HR" \
  -H "Content-Type: application/json" \
  -d '{"name":"Ravi Kumar","designation":"Electrician","kind":"CONTRACT","joinedOn":"2026-04-01"}'
```

Answer: `201`

```json
{
  "employeeNumber": "EMP26-000007",
  "name": "Ravi Kumar",
  "designation": "Electrician",
  "joinedOn": "2026-03-31T18:30:00.000Z",
  "kind": "CONTRACT",
  "id": "6b2ff8737ed49a9fe373f60c",
  "createdAt": "2026-12-26T17:25:07.177Z",
  "updatedAt": "2026-12-26T17:25:07.177Z"
}
```

### PATCH /employees/{id}

Change an employee, or enter the last day. Right: `hr.manage` (attendance, leave and salaries). `leftOn` enters the last day.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `name` | text | yes |  |
| `designation` | text | yes |  |
| `departmentId` | text | no |  |
| `kind` | text | yes | one of `PERMANENT`, `CONTRACT`, `VISITING`, `TRAINEE` |
| `monthlySalaryPaise` | number | no | In paise |
| `mobile` | text | no |  |
| `userId` | text | no | The login of this person, if there is one |
| `shift` | text | no | Usual shift, for days without a duty plan. one of `MORNING`, `EVENING`, `NIGHT`, `GENERAL` |
| `leftOn` | text | no |  |

```bash
curl -X PATCH "$API/employees/$EMPLOYEE" \
  -H "Authorization: Bearer $HR" \
  -H "Content-Type: application/json" \
  -d '{"name":"Ravi Kumar","designation":"Senior electrician","kind":"CONTRACT"}'
```

Answer: `204`, no content.

### GET /attendance

Attendance of one month, with totals. Right: `hr.manage` (attendance, leave and salaries).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `month` | text | yes |  |

```bash
curl "$API/attendance?month=2026-12" \
  -H "Authorization: Bearer $HR"
```

Answer: `200`

```json
[
  {
    "employeeId": "6b2ff8737ed49a9fe373f60c",
    "days": {
      "2026-12-26": "PRESENT"
    },
    "totals": {
      "PRESENT": 1
    }
  }
]
```

### PUT /attendance

Mark attendance of a day. Marking again corrects it. Right: `hr.manage` (attendance, leave and salaries).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `day` | text | yes |  |
| `marks` | list of objects | no | each with `employeeId`, `status`, `shift` |

```bash
curl -X PUT "$API/attendance" \
  -H "Authorization: Bearer $HR" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "day": "2026-12-26",
  "marks": [
    {
      "employeeId": "$EMPLOYEE",
      "status": "PRESENT",
      "shift": "MORNING"
    }
  ]
}
EOF
```

Answer: `204`, no content.

### GET /leaves

Leave requests, open ones first. Right: `hr.manage` (attendance, leave and salaries).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |

```bash
curl "$API/leaves" \
  -H "Authorization: Bearer $HR"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff8737ed49a9fe373f610",
      "employeeId": "6b2ff86c0dbdebe5e4d9a7ed",
      "kind": "CASUAL",
      "from": "2027-01-14T18:30:00.000Z",
      "to": "2027-01-15T18:30:00.000Z",
      "reason": "Family",
      "status": "REQUESTED",
      "createdAt": "2026-12-26T17:25:07.268Z",
      "updatedAt": "2026-12-26T17:25:07.268Z",
      "employee": {
        "id": "6b2ff86c0dbdebe5e4d9a7ed",
        "employeeNumber": "EMP26-000001",
        "name": "Dr Arjun Iyer",
        "designation": "Consultant"
      }
    }
  ],
  "total": 1
}
```

### POST /leaves/{id}/decide

Approve or reject leave of somebody else. Right: `hr.manage` (attendance, leave and salaries). For a doctor, also enter the days in the doctor profile: this closes the appointment times.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `status` | text | yes | one of `APPROVED`, `REJECTED` |

```bash
curl -X POST "$API/leaves/$LEAVE/decide" \
  -H "Authorization: Bearer $HR" \
  -H "Content-Type: application/json" \
  -d '{"status":"APPROVED"}'
```

Answer: `204`, no content.

### GET /duties

Duty plan of one week. Right: `hr.manage` (attendance, leave and salaries).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `from` | text | yes |  |

```bash
curl "$API/duties?from=2026-12-26" \
  -H "Authorization: Bearer $HR"
```

Answer: `200`

```json
[
  {
    "id": "6b2ff873d6ba98bb5dbc75e5",
    "employeeId": "6b2ff8737ed49a9fe373f60c",
    "day": "2026-12-27",
    "shift": "NIGHT"
  }
]
```

### PUT /duties

Plan duties. Planning a day again replaces it. Right: `hr.manage` (attendance, leave and salaries).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `duties` | list of objects | no | each with `employeeId`, `day`, `shift` |

```bash
curl -X PUT "$API/duties" \
  -H "Authorization: Bearer $HR" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "duties": [
    {
      "employeeId": "$EMPLOYEE",
      "day": "2026-12-27",
      "shift": "NIGHT"
    }
  ]
}
EOF
```

Answer: `204`, no content.

### GET /me/duty

My next 14 days: duties, consulting hours, leave and holidays. For every login.

```bash
curl "$API/me/duty" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`, shortened

```json
[
  {
    "day": "2026-12-26",
    "shift": null,
    "leave": false,
    "holiday": null,
    "hours": [
      {
        "fromMinute": 540,
        "toMinute": 780,
        "room": "104"
      }
    ]
  }
]
```

### GET /me/leaves

My leave requests. For every login.

```bash
curl "$API/me/leaves" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`

```json
[
  {
    "id": "6b2ff8737ed49a9fe373f610",
    "employeeId": "6b2ff86c0dbdebe5e4d9a7ed",
    "kind": "CASUAL",
    "from": "2027-01-14T18:30:00.000Z",
    "to": "2027-01-15T18:30:00.000Z",
    "reason": "Family",
    "status": "REQUESTED",
    "createdAt": "2026-12-26T17:25:07.268Z",
    "updatedAt": "2026-12-26T17:25:07.268Z"
  }
]
```

### POST /me/leaves

Ask for leave. For every login.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `kind` | text | yes | one of `CASUAL`, `SICK`, `EARNED`, `MATERNITY`, `UNPAID` |
| `from` | text | yes |  |
| `to` | text | yes |  |
| `reason` | text | no |  |

```bash
curl -X POST "$API/me/leaves" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"kind":"CASUAL","from":"2027-01-15","to":"2027-01-16","reason":"Family"}'
```

Answer: `201`

```json
{
  "employeeId": "6b2ff86c0dbdebe5e4d9a7ed",
  "kind": "CASUAL",
  "from": "2027-01-14T18:30:00.000Z",
  "to": "2027-01-15T18:30:00.000Z",
  "reason": "Family",
  "status": "REQUESTED",
  "id": "6b2ff8737ed49a9fe373f610",
  "createdAt": "2026-12-26T17:25:07.268Z",
  "updatedAt": "2026-12-26T17:25:07.268Z"
}
```

## Website

Texts of the public website, written in the panel.

### GET /website

Everything that is published. No login needed.

```bash
curl "$API/website"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a802",
    "kind": "CAREER",
    "slug": "staff-nurse-intensive-care",
    "title": "Staff nurse, intensive care",
    "summary": "Full time, in shifts.",
    "body": "You have a degree in nursing and two years of experience.\n\nWrite to us with your CV. This is an example.",
    "publishedAt": "2026-12-26T17:25:00.793Z",
    "updatedAt": "2026-12-26T17:25:00.795Z"
  }
]
```

### GET /website/pages

All texts, drafts too. Right: `website.manage` (change the public website).

```bash
curl "$API/website/pages" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a802",
    "kind": "CAREER",
    "slug": "staff-nurse-intensive-care",
    "title": "Staff nurse, intensive care",
    "summary": "Full time, in shifts.",
    "body": "You have a degree in nursing and two years of experience.\n\nWrite to us with your CV. This is an example.",
    "order": 15,
    "publishedAt": "2026-12-26T17:25:00.793Z",
    "createdAt": "2026-12-26T17:25:00.795Z",
    "updatedAt": "2026-12-26T17:25:00.795Z"
  }
]
```

### POST /website/pages

New text. Right: `website.manage` (change the public website).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `summary` | text | no | One or two sentences for lists and search engines |
| `body` | text | no | Plain text. An empty line begins a paragraph, "## " a heading, "- " a list |
| `pricePaise` | number | no | For packages. FAQ: the title is the question, the body the answer |
| `seoTitle` | text | no | Title for search engines. Empty: the title |
| `order` | number | no | Small numbers come first. 0 to 1000 |
| `published` | true or false | no | Visible on the website |
| `kind` | text | yes | one of `PAGE`, `SERVICE`, `FACILITY`, `PACKAGE`, `CAREER`, `ANNOUNCEMENT`, `FAQ` |
| `title` | text | yes |  |
| `slug` | text | no | Last part of the address. Empty: made from the title |

```bash
curl -X POST "$API/website/pages" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"kind":"PACKAGE","title":"Kidney check","summary":"Kidney function, urine test and a talk with a doctor.","body":"Please come without breakfast.\n\n- Blood sugar\n- Kidney function","pricePaise":120000,"published":true}'
```

Answer: `201`

```json
{
  "kind": "PACKAGE",
  "slug": "kidney-check",
  "title": "Kidney check",
  "summary": "Kidney function, urine test and a talk with a doctor.",
  "body": "Please come without breakfast.\n\n- Blood sugar\n- Kidney function",
  "pricePaise": 120000,
  "order": 0,
  "publishedAt": "2026-12-26T17:25:07.661Z",
  "id": "6b2ff8737ed49a9fe373f618",
  "createdAt": "2026-12-26T17:25:07.661Z",
  "updatedAt": "2026-12-26T17:25:07.661Z"
}
```

### PATCH /website/pages/{id}

Change, publish or hide a text. Right: `website.manage` (change the public website). `published: false` hides it.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `summary` | text | no | One or two sentences for lists and search engines |
| `body` | text | no | Plain text. An empty line begins a paragraph, "## " a heading, "- " a list |
| `pricePaise` | number | no | For packages. FAQ: the title is the question, the body the answer |
| `seoTitle` | text | no | Title for search engines. Empty: the title |
| `order` | number | no | Small numbers come first. 0 to 1000 |
| `published` | true or false | no | Visible on the website |
| `title` | text | no |  |

```bash
curl -X PATCH "$API/website/pages/$WEB" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"pricePaise":110000}'
```

Answer: `204`, no content.

### DELETE /website/pages/{id}

Delete a text. Right: `website.manage` (change the public website).

```bash
curl -X DELETE "$API/website/pages/$WEB" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `204`, no content.

## Accounts and reports

Expenses, income, reports for a spreadsheet, feedback.

### GET /expenses

Expenses, newest first. Right: `accounts.read` (see revenue, expenses and financial reports).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `status` | text | no | one of `PENDING`, `APPROVED`, `REJECTED` |

```bash
curl "$API/expenses?status=PENDING" \
  -H "Authorization: Bearer $ACCOUNTS"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff8737ed49a9fe373f612",
      "category": "Electricity",
      "description": "Bill of the last month",
      "amountPaise": 8450000,
      "paidOn": "2026-12-25T18:30:00.000Z",
      "method": "BANK",
      "status": "PENDING",
      "enteredBy": "6b2ff86c0dbdebe5e4d9a7b1",
      "createdAt": "2026-12-26T17:25:07.347Z",
      "updatedAt": "2026-12-26T17:25:07.347Z"
    }
  ],
  "total": 1
}
```

### POST /expenses

Enter an expense. Right: `expenses.write` (enter expenses).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `category` | text | yes |  |
| `description` | text | yes |  |
| `amountPaise` | number | yes |  |
| `paidOn` | text | yes |  |
| `method` | text | yes | one of `CASH`, `BANK`, `CARD`, `UPI`, `CHEQUE` |
| `reference` | text | no |  |

```bash
curl -X POST "$API/expenses" \
  -H "Authorization: Bearer $ACCOUNTS" \
  -H "Content-Type: application/json" \
  -d '{"category":"Electricity","description":"Bill of the last month","amountPaise":8450000,"paidOn":"2026-12-26","method":"BANK"}'
```

Answer: `201`

```json
{
  "category": "Electricity",
  "description": "Bill of the last month",
  "amountPaise": 8450000,
  "paidOn": "2026-12-25T18:30:00.000Z",
  "method": "BANK",
  "status": "PENDING",
  "enteredBy": "6b2ff86c0dbdebe5e4d9a7b1",
  "id": "6b2ff8737ed49a9fe373f612",
  "createdAt": "2026-12-26T17:25:07.347Z",
  "updatedAt": "2026-12-26T17:25:07.347Z"
}
```

### POST /expenses/{id}/decide

Approve or reject an expense of somebody else. Right: `expenses.approve` (approve expenses).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `status` | text | yes | one of `APPROVED`, `REJECTED` |

```bash
curl -X POST "$API/expenses/$EXPENSE/decide" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"status":"APPROVED"}'
```

Answer: `204`, no content.

### GET /finance

Income, refunds, expenses and dues of a period. Right: `accounts.read` (see revenue, expenses and financial reports).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `from` | text | no |  |
| `to` | text | no |  |

```bash
curl "$API/finance?from=2026-11-27&to=2026-12-26" \
  -H "Authorization: Bearer $ACCOUNTS"
```

Answer: `200`, shortened

```json
{
  "from": "2026-11-27",
  "to": "2026-12-26",
  "beforePaise": 0,
  "incomePaise": 1231300,
  "refundPaise": 1000,
  "expensePaise": 8450000,
  "resultPaise": -7219700,
  "duePaise": 0,
  "dueInvoices": 0,
  "refundsToDecide": 0,
  "days": [
    {
      "name": "2026-12-26",
      "paise": 1231300,
      "count": 3
    }
  ],
  "methods": [
    {
      "name": "CASH",
      "paise": 1021300,
      "count": 1
    }
  ],
  "expenses": [
    {
      "name": "Electricity",
      "paise": 8450000,
      "count": 1
    }
  ],
  "charges": [
    {
      "name": "BED",
      "paise": 895000,
      "count": 1
    }
  ],
  "months": [
    {
      "name": "2026-12",
      "paise": 1231300,
      "count": 3
    }
  ]
}
```

### GET /reports/csv

Report for a spreadsheet. Right: `accounts.read` (see revenue, expenses and financial reports).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `from` | text | no |  |
| `to` | text | no |  |
| `kind` | text | yes | one of `REVENUE`, `PAYMENTS`, `DUES`, `DEPARTMENTS`, `DOCTORS`, `EXPENSES`, `STOCK` |

```bash
curl -o payments.csv "$API/reports/csv?kind=PAYMENTS&from=2026-11-27&to=2026-12-26" \
  -H "Authorization: Bearer $ACCOUNTS"
```

Answer: `200`, the file.

### GET /performance

Visits, admissions and charges by department and doctor. Right: `accounts.read` (see revenue, expenses and financial reports).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `from` | text | no |  |
| `to` | text | no |  |

```bash
curl "$API/performance" \
  -H "Authorization: Bearer $ACCOUNTS"
```

Answer: `200`, shortened

```json
{
  "departments": [
    {
      "name": "Cardiology",
      "opd": 3,
      "ipd": 1,
      "paise": 1211260
    }
  ],
  "doctors": [
    {
      "name": "Dr Arjun Iyer",
      "opd": 4,
      "ipd": 1,
      "paise": 1211260
    }
  ]
}
```

### GET /alerts

What needs attention: stock, laboratory, refunds, ambulances. Right: `reports.read` (see dashboard and patient reports).

```bash
curl "$API/alerts" \
  -H "Authorization: Bearer $ACCOUNTS"
```

Answer: `200`

```json
{
  "lowStock": 1,
  "expiring": 1,
  "labOpen": 1,
  "refundsToDecide": 0,
  "newFeedback": 0,
  "ambulancePapers": 1,
  "ambulanceWaiting": 0,
  "backupLate": 0,
  "appointmentsToday": 3
}
```

### GET /feedback

Feedback of patients. Right: `feedback.read` (read patient feedback).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |

```bash
curl "$API/feedback" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff8737ed49a9fe373f616",
      "patientId": "6b2ff86e7ed49a9fe373f523",
      "rating": 5,
      "comment": "Very kind staff",
      "status": "NEW",
      "createdAt": "2026-12-26T17:25:07.581Z",
      "updatedAt": "2026-12-26T17:25:07.581Z",
      "patient": {
        "id": "6b2ff86e7ed49a9fe373f523",
        "uhid": "SDH26-000013",
        "name": "Sunita Bose",
        "mobile": "+919812345678"
      }
    }
  ],
  "total": 1,
  "average": 5
}
```

### POST /feedback/{id}

Work on feedback, with an answer for the patient. Right: `feedback.read` (read patient feedback).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `status` | text | yes | one of `IN_REVIEW`, `CLOSED` |
| `reply` | text | no |  |

```bash
curl -X POST "$API/feedback/$FEEDBACK" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"status":"CLOSED","reply":"Thank you very much"}'
```

Answer: `204`, no content.

## Patients

For staff. Opening a record is recorded.

### GET /patients

Find patients. Right: `patients.read` (find patients and see their personal details). `q` finds the start of any part of the name, the UHID or the mobile number.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `q` | text | no | Start of UHID, mobile number or any part of the name |
| `gender` | text | no | one of `FEMALE`, `MALE`, `OTHER` |
| `status` | text | no | one of `ACTIVE`, `INACTIVE`, `DECEASED` |
| `from` | time | no | Registered from |
| `to` | time | no |  |

```bash
curl "$API/patients?q=sunita&status=ACTIVE&limit=20&offset=0" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2ff86e7ed49a9fe373f523",
      "uhid": "SDH26-000013",
      "name": "Sunita Bose",
      "gender": "FEMALE",
      "dateOfBirth": "1988-04-12T00:00:00.000Z",
      "dobEstimated": false,
      "mobile": "+919812345678",
      "address": {
        "city": "Bengaluru"
      },
      "status": "ACTIVE",
      "createdAt": "2026-12-26T17:25:02.643Z"
    }
  ],
  "total": 1
}
```

### POST /patients

Register a patient and assign the UHID. 409 with similar patients unless confirmNew is set. Right: `patients.write` (register patients and change personal details). If the date of birth is not known, send `ageYears` instead. `409` with a list `similar` means that this person may exist already: show the list, and send `confirmNew: true` only if it really is somebody new. With `source: "EMERGENCY"` the consent can follow later.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `name` | text | yes | at least 2 characters |
| `gender` | text | yes | one of `FEMALE`, `MALE`, `OTHER` |
| `dateOfBirth` | text | no | Date of birth, or send ageYears |
| `ageYears` | number | no | If the date of birth is not known. 0 to 130 |
| `email` | text | no |  |
| `address` | object | no | `line`, `city`, `state`, `pincode` |
| `emergencyContact` | object | no | `name`, `relation`, `mobile` |
| `mobile` | text | yes |  |
| `abhaNumber` | text | no | ABHA number, only if the patient wants to give it. Stored encrypted |
| `consent` | true or false | yes | The patient agreed to the privacy notice for treatment |
| `consentMethod` | text | no | one of `SIGNED_FORM`, `VERBAL_WITNESSED` |
| `source` | text | no | EMERGENCY: consent can follow later. one of `FRONT_DESK`, `EMERGENCY` |
| `confirmNew` | true or false | no | Register although a similar patient exists |

```bash
curl -X POST "$API/patients" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d '{"name":"Sunita Bose","gender":"FEMALE","dateOfBirth":"1988-04-12","mobile":"+919812345678","email":"sunita@example.com","address":{"line":"12 Example Street","city":"Bengaluru","state":"Karnataka","pincode":"560001"},"emergencyContact":{"name":"Anil Bose","relation":"Husband","mobile":"+919812345679"},"consent":true,"consentMethod":"SIGNED_FORM"}'
```

Answer: `201`

```json
{
  "uhid": "SDH26-000013",
  "name": "Sunita Bose",
  "gender": "FEMALE",
  "dateOfBirth": "1988-04-12T00:00:00.000Z",
  "dobEstimated": false,
  "mobile": "+919812345678",
  "email": "sunita@example.com",
  "address": {
    "line": "12 Example Street",
    "city": "Bengaluru",
    "state": "Karnataka",
    "pincode": "560001"
  },
  "emergencyContact": {
    "name": "Anil Bose",
    "relation": "Husband",
    "mobile": "+919812345679"
  },
  "careTeam": [],
  "status": "ACTIVE",
  "registeredBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "source": "FRONT_DESK",
  "id": "6b2ff86e7ed49a9fe373f523",
  "createdAt": "2026-12-26T17:25:02.643Z",
  "updatedAt": "2026-12-26T17:25:02.643Z",
  "version": 0,
  "abhaLast4": null
}
```

### GET /patients/{id}

Personal details, consent and care team. Opening is recorded. Right: `patients.read` (find patients and see their personal details).

```bash
curl "$API/patients/$PATIENT" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`

```json
{
  "id": "6b2ff86e7ed49a9fe373f523",
  "uhid": "SDH26-000013",
  "name": "Sunita Bose",
  "gender": "FEMALE",
  "dateOfBirth": "1988-04-12T00:00:00.000Z",
  "dobEstimated": false,
  "mobile": "+919812345678",
  "email": "sunita@example.com",
  "address": {
    "line": "12 Example Street",
    "city": "Bengaluru",
    "state": "Karnataka",
    "pincode": "560001"
  },
  "emergencyContact": {
    "name": "Anil Bose",
    "relation": "Husband",
    "mobile": "+919812345679"
  },
  "careTeam": [],
  "status": "ACTIVE",
  "registeredBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-26T17:25:02.643Z",
  "updatedAt": "2026-12-26T17:25:02.643Z",
  "version": 0,
  "abhaLast4": null,
  "consents": [
    {
      "id": "6b2ff86e7ed49a9fe373f524",
      "patientId": "6b2ff86e7ed49a9fe373f523",
      "purpose": "TREATMENT",
      "given": true,
      "noticeVersion": "1",
      "method": "SIGNED_FORM",
      "givenBy": "Sunita Bose",
      "recordedBy": "6b2ff86c0dbdebe5e4d9a7ac",
      "createdAt": "2026-12-26T17:25:02.645Z"
    }
  ],
  "mayOpenMedical": false
}
```

### PATCH /patients/{id}

Change personal details; every change is kept in the audit log. Right: `patients.write` (register patients and change personal details). Send only what changes, and the `version` you have seen. `409` means that somebody else was faster: read the record again.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `version` | number | yes | The version you have seen; 409 if somebody changed the record since |
| `name` | text | no | at least 2 characters |
| `gender` | text | no | one of `FEMALE`, `MALE`, `OTHER` |
| `dateOfBirth` | text | no |  |
| `mobile` | text | no |  |
| `email` | text | no |  |
| `address` | object | no | `line`, `city`, `state`, `pincode` |
| `emergencyContact` | object | no | `name`, `relation`, `mobile` |

```bash
curl -X PATCH "$API/patients/$PATIENT" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d '{"version":0,"mobile":"+919812345678","email":"sunita.bose@example.com"}'
```

Answer: `200`

```json
{
  "id": "6b2ff86e7ed49a9fe373f523",
  "uhid": "SDH26-000013",
  "name": "Sunita Bose",
  "gender": "FEMALE",
  "dateOfBirth": "1988-04-12T00:00:00.000Z",
  "dobEstimated": false,
  "mobile": "+919812345678",
  "email": "sunita.bose@example.com",
  "address": {
    "line": "12 Example Street",
    "city": "Bengaluru",
    "state": "Karnataka",
    "pincode": "560001"
  },
  "emergencyContact": {
    "name": "Anil Bose",
    "relation": "Husband",
    "mobile": "+919812345679"
  },
  "careTeam": [],
  "status": "ACTIVE",
  "registeredBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-26T17:25:02.643Z",
  "updatedAt": "2026-12-26T17:25:02.723Z",
  "version": 1,
  "abhaLast4": null
}
```

### POST /patients/{id}/status

Deactivate or restore. Patient records are never deleted here: the law asks to keep them. Right: `patients.status` (deactivate or restore a patient record).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `status` | text | yes | one of `ACTIVE`, `INACTIVE`, `DECEASED` |
| `reason` | text | yes |  |

```bash
curl -X POST "$API/patients/$PATIENT/status" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"status":"ACTIVE","reason":"Checked at the front desk"}'
```

Answer: `204`, no content.

### PUT /patients/{id}/care-team

Doctors and nurses who may open the medical part. Right: `careteam.manage` (choose the care team of a patient). Replaces the whole list.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `userIds` | list of texts | yes | Ids of doctors and nurses |

```bash
curl -X PUT "$API/patients/$PATIENT/care-team" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "userIds": [
    "$DOCTOR_ID"
  ]
}
EOF
```

Answer: `204`, no content.

### POST /patients/{id}/consents

Record that consent was given or withdrawn. Right: `patients.write` (register patients and change personal details). To withdraw, send the same with `given: false`. Earlier decisions stay.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `purpose` | text | yes | one of `TREATMENT`, `APP_ACCESS`, `INSURANCE_SHARING`, `HEALTH_MESSAGES`, `RESEARCH` |
| `given` | true or false | yes |  |
| `method` | text | yes | one of `SIGNED_FORM`, `VERBAL_WITNESSED` |
| `givenBy` | text | yes | Patient or guardian |

```bash
curl -X POST "$API/patients/$PATIENT/consents" \
  -H "Authorization: Bearer $DESK" \
  -H "Content-Type: application/json" \
  -d '{"purpose":"HEALTH_MESSAGES","given":true,"method":"SIGNED_FORM","givenBy":"Sunita Bose"}'
```

Answer: `201`

```json
{
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "purpose": "HEALTH_MESSAGES",
  "given": true,
  "noticeVersion": "1",
  "method": "SIGNED_FORM",
  "givenBy": "Sunita Bose",
  "recordedBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "id": "6b2ff86e7ed49a9fe373f52d",
  "createdAt": "2026-12-26T17:25:02.826Z"
}
```

### GET /patients/{id}/medical

Blood group, allergies, conditions. Care team, or an emergency with a reason. Right: `clinical.read` (open the medical part of a patient record). Only for the care team. In an emergency others add `?reason=Unconscious%20in%20casualty`; the reason is recorded.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `reason` | text | no | Only for an emergency, if you are not in the care team. It is recorded. at least 5 characters |

```bash
curl "$API/patients/$PATIENT/medical" \
  -H "Authorization: Bearer $DOCTOR"
```

Answer: `200`

```json
{
  "current": {
    "id": "6b2ff86e7ed49a9fe373f52f",
    "patientId": "6b2ff86e7ed49a9fe373f523",
    "version": 1,
    "bloodGroup": "O+",
    "allergies": [
      {
        "substance": "Penicillin",
        "reaction": "Rash",
        "severity": "SEVERE"
      }
    ],
    "conditions": [
      {
        "name": "Asthma",
        "since": "2015"
      }
    ],
    "currentMedicines": [
      "Example inhaler, when needed"
    ],
    "notes": "",
    "authorId": "6b2ff86c0dbdebe5e4d9a7aa",
    "createdAt": "2026-12-26T17:25:02.853Z",
    "author": "Dr Arjun Iyer"
  },
  "earlier": []
}
```

### PUT /patients/{id}/medical

Save a new version; earlier ones stay readable. Right: `clinical.write` (write medical notes, allergies and conditions). `version` is the one you have seen, `0` for the first. Send the complete summary; it is saved as a new version.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `version` | number | yes | The version you have seen; 0 for the first |
| `bloodGroup` | text | no | one of `A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-` |
| `allergies` | list of objects | no | each with `substance`, `reaction`, `severity` |
| `conditions` | list of objects | no | each with `name`, `since` |
| `currentMedicines` | list of texts | no |  |
| `notes` | text | no |  |

```bash
curl -X PUT "$API/patients/$PATIENT/medical" \
  -H "Authorization: Bearer $DOCTOR" \
  -H "Content-Type: application/json" \
  -d '{"version":0,"bloodGroup":"O+","allergies":[{"substance":"Penicillin","reaction":"Rash","severity":"SEVERE"}],"conditions":[{"name":"Asthma","since":"2015"}],"currentMedicines":["Example inhaler, when needed"],"notes":""}'
```

Answer: `200`

```json
{
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "version": 1,
  "bloodGroup": "O+",
  "allergies": [
    {
      "substance": "Penicillin",
      "reaction": "Rash",
      "severity": "SEVERE"
    }
  ],
  "conditions": [
    {
      "name": "Asthma",
      "since": "2015"
    }
  ],
  "currentMedicines": [
    "Example inhaler, when needed"
  ],
  "notes": "",
  "authorId": "6b2ff86c0dbdebe5e4d9a7aa",
  "id": "6b2ff86e7ed49a9fe373f52f",
  "createdAt": "2026-12-26T17:25:02.853Z",
  "author": "Dr Arjun Iyer"
}
```

### GET /patients/{id}/access-log

Who opened or changed this record. Right: `audit.read` (read the audit log).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |

```bash
curl "$API/patients/$PATIENT/access-log?limit=20" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "items": [
    {
      "id": "6b2ff86e7ed49a9fe373f532",
      "actorId": "6b2ff86c0dbdebe5e4d9a77e",
      "actorRole": "SUPER_ADMIN",
      "action": "patient.status",
      "patientId": "6b2ff86e7ed49a9fe373f523",
      "data": {
        "status": "ACTIVE",
        "reason": "Checked at the front desk"
      },
      "ip": "127.0.0.1",
      "createdAt": "2026-12-26T17:25:02.911Z",
      "actor": "Hospital owner"
    }
  ],
  "total": 8
}
```

## Patient app

For patients: only their own profiles.

### GET /my/patients/{id}/consents

What I agreed to: the newest decision for each purpose. Only for patients.

```bash
curl "$API/my/patients/$MY/consents" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `200`, shortened

```json
[
  {
    "purpose": "HEALTH_MESSAGES",
    "given": true,
    "at": "2026-12-26T17:25:02.826Z",
    "noticeVersion": "1"
  }
]
```

### POST /my/patients/{id}/consents

Agree, or take it back. Consent to treatment is changed at the hospital. Only for patients.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `purpose` | text | yes | one of `INSURANCE_SHARING`, `HEALTH_MESSAGES`, `RESEARCH` |
| `given` | true or false | yes |  |

```bash
curl -X POST "$API/my/patients/$MY/consents" \
  -H "Authorization: Bearer $PATIENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"purpose":"HEALTH_MESSAGES","given":true}'
```

Answer: `201`, shortened

```json
[
  {
    "purpose": "HEALTH_MESSAGES",
    "given": true,
    "at": "2026-12-26T17:25:07.885Z",
    "noticeVersion": "1"
  }
]
```

### GET /my/patients/{id}/access

Who opened the medical part of this record in the last year. Only for patients.

```bash
curl "$API/my/patients/$MY/access" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `200`, shortened

```json
[
  {
    "name": "Dr Arjun Iyer",
    "role": "DOCTOR",
    "roleName": "Doctor",
    "emergency": false,
    "at": "2026-12-26T17:25:03.991Z"
  }
]
```

### GET /my/patients

My profile and those of my family. Only for patients.

```bash
curl "$API/my/patients" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86e7ed49a9fe373f523",
    "uhid": "SDH26-000013",
    "name": "Sunita Bose",
    "gender": "FEMALE",
    "dateOfBirth": "1988-04-12T00:00:00.000Z",
    "dobEstimated": false,
    "mobile": "+919812345678",
    "email": "sunita.bose@example.com",
    "address": {
      "line": "12 Example Street",
      "city": "Bengaluru",
      "state": "Karnataka",
      "pincode": "560001"
    },
    "emergencyContact": {
      "name": "Anil Bose",
      "relation": "Husband",
      "mobile": "+919812345679"
    },
    "status": "ACTIVE",
    "createdAt": "2026-12-26T17:25:02.643Z",
    "updatedAt": "2026-12-26T17:25:02.955Z",
    "accountId": "6b2ff86ed6ba98bb5dbc75e3",
    "relation": "Self",
    "version": 2,
    "abhaLast4": null
  }
]
```

### POST /my/patients

Register myself or a family member. Only for patients.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `name` | text | yes | at least 2 characters |
| `gender` | text | yes | one of `FEMALE`, `MALE`, `OTHER` |
| `dateOfBirth` | text | no | Date of birth, or send ageYears |
| `ageYears` | number | no | If the date of birth is not known. 0 to 130 |
| `email` | text | no |  |
| `address` | object | no | `line`, `city`, `state`, `pincode` |
| `emergencyContact` | object | no | `name`, `relation`, `mobile` |
| `relation` | text | yes |  |
| `consent` | true or false | yes |  |

```bash
curl -X POST "$API/my/patients" \
  -H "Authorization: Bearer $PATIENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Anu Bose","gender":"FEMALE","dateOfBirth":"2018-06-01","relation":"Daughter","consent":true}'
```

Answer: `201`

```json
{
  "uhid": "SDH26-000014",
  "name": "Anu Bose",
  "gender": "FEMALE",
  "dateOfBirth": "2018-06-01T00:00:00.000Z",
  "dobEstimated": false,
  "mobile": "+919812345678",
  "accountId": "6b2ff86ed6ba98bb5dbc75e3",
  "relation": "Daughter",
  "careTeam": [],
  "status": "ACTIVE",
  "registeredBy": "6b2ff86ed6ba98bb5dbc75e3",
  "source": "APP",
  "id": "6b2ff86e7ed49a9fe373f536",
  "createdAt": "2026-12-26T17:25:02.991Z",
  "updatedAt": "2026-12-26T17:25:02.991Z",
  "version": 0,
  "abhaLast4": null
}
```

### POST /my/patients/claim

Connect a record made at the front desk: UHID, date of birth and the same mobile number must match. Only for patients. UHID, date of birth and the mobile number of this login must all match. After five wrong tries the answer is `403`.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `uhid` | text | yes |  |
| `dateOfBirth` | text | yes |  |
| `relation` | text | yes |  |

```bash
curl -X POST "$API/my/patients/claim" \
  -H "Authorization: Bearer $PATIENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "uhid": "$UHID",
  "dateOfBirth": "1988-04-12",
  "relation": "Self"
}
EOF
```

Answer: `200`

```json
{
  "id": "6b2ff86e7ed49a9fe373f523",
  "uhid": "SDH26-000013",
  "name": "Sunita Bose",
  "gender": "FEMALE",
  "dateOfBirth": "1988-04-12T00:00:00.000Z",
  "dobEstimated": false,
  "mobile": "+919812345678",
  "email": "sunita.bose@example.com",
  "address": {
    "line": "12 Example Street",
    "city": "Bengaluru",
    "state": "Karnataka",
    "pincode": "560001"
  },
  "emergencyContact": {
    "name": "Anil Bose",
    "relation": "Husband",
    "mobile": "+919812345679"
  },
  "careTeam": [
    "6b2ff86c0dbdebe5e4d9a7aa"
  ],
  "status": "ACTIVE",
  "registeredBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-26T17:25:02.643Z",
  "updatedAt": "2026-12-26T17:25:02.955Z",
  "statusReason": "Checked at the front desk",
  "accountId": "6b2ff86ed6ba98bb5dbc75e3",
  "relation": "Self",
  "version": 2,
  "abhaLast4": null
}
```

### GET /my/appointments

Appointments of my family, newest first. Only for patients.

```bash
curl "$API/my/appointments" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff8707ed49a9fe373f585",
    "patientId": "6b2ff86e7ed49a9fe373f523",
    "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
    "departmentId": "6b2ff86c0dbdebe5e4d9a780",
    "startsAt": "2026-12-29T04:50:00.000Z",
    "endsAt": "2026-12-29T05:10:00.000Z",
    "kind": "NEW",
    "source": "APP",
    "reason": "Follow-up",
    "status": "BOOKED",
    "open": true,
    "createdAt": "2026-12-26T17:25:04.457Z",
    "updatedAt": "2026-12-26T17:25:04.457Z",
    "patient": {
      "id": "6b2ff86e7ed49a9fe373f523",
      "uhid": "SDH26-000013",
      "name": "Sunita Bose",
      "gender": "FEMALE",
      "dateOfBirth": "1988-04-12T00:00:00.000Z",
      "mobile": "+919812345678"
    },
    "doctor": "Dr Arjun Iyer"
  }
]
```

### POST /my/appointments

Book for me or a family member. Only for patients.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |
| `doctorId` | text | yes |  |
| `startsAt` | text | yes |  |
| `reason` | text | no |  |

```bash
curl -X POST "$API/my/appointments" \
  -H "Authorization: Bearer $PATIENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$MY",
  "doctorId": "$DOCTOR_PROFILE",
  "startsAt": "$TIME_3",
  "reason": "Follow-up"
}
EOF
```

Answer: `201`

```json
{
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
  "departmentId": "6b2ff86c0dbdebe5e4d9a780",
  "startsAt": "2026-12-29T04:50:00.000Z",
  "endsAt": "2026-12-29T05:10:00.000Z",
  "kind": "NEW",
  "source": "APP",
  "reason": "Follow-up",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2ff86ed6ba98bb5dbc75e3",
  "id": "6b2ff8707ed49a9fe373f585",
  "createdAt": "2026-12-26T17:25:04.457Z",
  "updatedAt": "2026-12-26T17:25:04.457Z",
  "patient": {
    "id": "6b2ff86e7ed49a9fe373f523",
    "uhid": "SDH26-000013",
    "name": "Sunita Bose",
    "gender": "FEMALE",
    "dateOfBirth": "1988-04-12T00:00:00.000Z",
    "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
}
```

### POST /my/appointments/{id}/cancel

Cancel, up to 2 hours before. Only for patients.

```bash
curl -X POST "$API/my/appointments/$MY_APPOINTMENT/cancel" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `204`, no content.

### GET /my/records/{patientId}

Medical summary, visits, prescriptions and discharge summaries of one family member. Only for patients.

```bash
curl "$API/my/records/$MY" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `200`

```json
{
  "summary": {
    "bloodGroup": "O+",
    "allergies": [
      {
        "substance": "Penicillin",
        "reaction": "Rash",
        "severity": "SEVERE"
      }
    ],
    "conditions": [
      {
        "name": "Asthma",
        "since": "2015"
      }
    ],
    "currentMedicines": [
      "Example inhaler, when needed"
    ],
    "updatedAt": "2026-12-26T17:25:02.853Z"
  },
  "visits": [
    {
      "id": "6b2ff86f7ed49a9fe373f55b",
      "number": "OP26-000001",
      "kind": "OPD",
      "doctorId": "6b2ff86c0dbdebe5e4d9a7cb",
      "startedAt": "2026-12-26T17:25:03.623Z",
      "status": "CLOSED",
      "endedAt": "2026-12-26T17:25:03.982Z",
      "doctor": "Dr Arjun Iyer",
      "advice": "Drink enough, rest",
      "followUpOn": null
    }
  ],
  "prescriptions": [],
  "dischargeSummaries": []
}
```

### GET /my/results/orders/{id}/pdf

Released results of an order as PDF. Only for patients.

```bash
curl -o report.pdf "$API/my/results/orders/$MY_ORDER/pdf" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `200`, the file.

### GET /my/results/{patientId}

Released reports of one family member. Only for patients.

```bash
curl "$API/my/results/$MY" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `200`

```json
[
  {
    "id": "6b2ff8727ed49a9fe373f5ee",
    "orderId": "6b2ff8727ed49a9fe373f5eb",
    "testId": "6b2ff86c0dbdebe5e4d9a7d3",
    "patientId": "6b2ff86e7ed49a9fe373f523",
    "version": 1,
    "values": [],
    "impression": "Heart and lungs normal",
    "createdAt": "2026-12-26T17:25:06.572Z",
    "updatedAt": "2026-12-26T17:25:06.604Z",
    "releasedAt": "2026-12-26T17:25:06.604Z",
    "order": "LB26-000003",
    "test": "X-ray, chest",
    "section": "RADIOLOGY"
  }
]
```

### GET /my/billing

Bills and receipts of my family, and the ways to pay. Only for patients. `ways` are the ways to pay online that are switched on, in this order, with the text for the button. `MOCK` is the test one. `gateways` has only their codes, for older apps.

```bash
curl "$API/my/billing" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `200`, shortened

```json
{
  "gateways": [
    "MOCK"
  ],
  "ways": [
    {
      "code": "MOCK",
      "name": "Test payment, no money",
      "test": true
    }
  ],
  "invoices": [
    {
      "id": "6b2ff8727ed49a9fe373f5de",
      "number": "INV26-000002",
      "kind": "INVOICE",
      "patientId": "6b2ff86e7ed49a9fe373f523",
      "status": "ISSUED",
      "issuedAt": "2026-12-26T17:25:06.331Z",
      "billedTo": {
        "name": "Sunita Bose",
        "uhid": "SDH26-000013",
        "address": "12 Example Street, Bengaluru, Karnataka, 560001"
      },
      "lines": [
        {
          "description": "Consultation, Dr Arjun Iyer",
          "kind": "CONSULTATION",
          "quantity": 1,
          "unitPaise": 80000,
          "discountPaise": 0,
          "gstBps": 0,
          "taxablePaise": 80000,
          "taxPaise": 0,
          "totalPaise": 80000,
          "referenceId": "6b2ff86f7ed49a9fe373f55a"
        }
      ],
      "taxablePaise": 160000,
      "cgstPaise": 0,
      "sgstPaise": 0,
      "igstPaise": 0,
      "roundOffPaise": 0,
      "totalPaise": 160000,
      "paidPaise": 0,
      "depositPaise": 0,
      "refundedPaise": 0,
      "createdAt": "2026-12-26T17:25:06.332Z",
      "updatedAt": "2026-12-26T17:25:06.332Z",
      "duePaise": 160000
    }
  ],
  "payments": []
}
```

### GET /my/billing/invoices/{id}/pdf

My invoice as PDF. Only for patients.

```bash
curl -o invoice.pdf "$API/my/billing/invoices/$MY_INVOICE/pdf" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `200`, the file.

### POST /my/billing/payments

Start an online payment of what is due on an invoice. Only for patients. The amount is what is due, never what the app says. `checkout` is what the payment page of Razorpay or Cashfree needs.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `invoiceId` | text | yes |  |
| `gateway` | text | yes | one of `RAZORPAY`, `CASHFREE`, `MOCK` |

```bash
curl -X POST "$API/my/billing/payments" \
  -H "Authorization: Bearer $PATIENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "invoiceId": "$MY_INVOICE",
  "gateway": "MOCK"
}
EOF
```

Answer: `201`

```json
{
  "id": "6b2ff8727ed49a9fe373f5e0",
  "gateway": "MOCK",
  "amountPaise": 160000,
  "checkout": {
    "test": true
  }
}
```

### POST /my/billing/payments/{id}/verify

After the payment: send what the gateway gave. The server checks it. Only for patients. Razorpay: send `paymentId` and `signature`. Cashfree: an empty body, the server asks Cashfree. The gateway also reports by webhook, so a payment counts even if the app was closed.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `paymentId` | text | no |  |
| `signature` | text | no |  |

```bash
curl -X POST "$API/my/billing/payments/$MY_PAYMENT/verify" \
  -H "Authorization: Bearer $PATIENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"signature":"mock"}'
```

Answer: `200`

```json
{
  "status": "PAID",
  "receiptNumber": "RC26-000003"
}
```

### GET /my/feedback

My feedback with answers. Only for patients.

```bash
curl "$API/my/feedback" \
  -H "Authorization: Bearer $PATIENT_TOKEN"
```

Answer: `200`

```json
[
  {
    "id": "6b2ff8737ed49a9fe373f616",
    "patientId": "6b2ff86e7ed49a9fe373f523",
    "rating": 5,
    "comment": "Very kind staff",
    "status": "CLOSED",
    "createdAt": "2026-12-26T17:25:07.581Z",
    "updatedAt": "2026-12-26T17:25:07.620Z",
    "reply": "Thank you very much"
  }
]
```

### POST /my/feedback

Give feedback, once for each visit. Only for patients.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `patientId` | text | yes |  |
| `encounterId` | text | no |  |
| `rating` | number | yes | 1 to 5 |
| `comment` | text | no |  |

```bash
curl -X POST "$API/my/feedback" \
  -H "Authorization: Bearer $PATIENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "patientId": "$MY",
  "rating": 5,
  "comment": "Very kind staff"
}
EOF
```

Answer: `201`

```json
{
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "rating": 5,
  "comment": "Very kind staff",
  "status": "NEW",
  "id": "6b2ff8737ed49a9fe373f616",
  "createdAt": "2026-12-26T17:25:07.581Z",
  "updatedAt": "2026-12-26T17:25:07.581Z"
}
```

## Staff and roles

Logins, rights and the audit log.

### GET /staff

Staff logins. Right: `staff.read` (see staff).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `q` | text | no |  |
| `role` | text | no |  |
| `worksAs` | text | no | All roles that work as doctor or nurse. one of `DOCTOR`, `NURSE`, `OTHER` |
| `status` | text | no | one of `ACTIVE`, `SUSPENDED` |

```bash
curl "$API/staff?role=NURSE&status=ACTIVE&limit=20" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "items": [
    {
      "id": "6b2ff86c0dbdebe5e4d9a7ad",
      "role": "NURSE",
      "status": "ACTIVE",
      "name": "Mary Thomas",
      "email": "nurse@test.local",
      "departmentId": "6b2ff86c0dbdebe5e4d9a780",
      "createdAt": "2026-12-26T17:25:00.403Z",
      "mfaOn": false
    }
  ],
  "total": 2
}
```

### POST /staff

Create a staff login. Right: `staff.manage` (create and change staff logins). Nobody can give a role with more rights than their own.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `name` | text | yes | at least 2 characters |
| `email` | text | yes |  |
| `role` | text | yes | Code of a role, see /me/roles |
| `password` | text | yes | First password; ask the person to change it. at least 12 characters |
| `mobile` | text | no |  |
| `departmentId` | text | no |  |

```bash
curl -X POST "$API/staff" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d @- <<EOF
{
  "name": "Ritu Das",
  "email": "ritu@example.com",
  "role": "NURSE",
  "password": "a first long password",
  "departmentId": "$DEPARTMENT",
  "mobile": "+919812345670"
}
EOF
```

Answer: `201`

```json
{
  "id": "6b2ff8747ed49a9fe373f638",
  "name": "Ritu Das",
  "email": "ritu@example.com",
  "role": "NURSE",
  "status": "ACTIVE"
}
```

### GET /staff/clinical

Active doctors and nurses, names only. Right: `careteam.manage` (choose the care team of a patient).

```bash
curl "$API/staff/clinical" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`, shortened

```json
[
  {
    "id": "6b2ff86c0dbdebe5e4d9a7aa",
    "role": "DOCTOR",
    "name": "Dr Arjun Iyer"
  }
]
```

### PATCH /staff/{id}

Change role, department or status. Suspending ends all logins at once. Right: `staff.manage` (create and change staff logins). `status: "SUSPENDED"` ends all logins of this person at once.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `name` | text | no | at least 2 characters |
| `role` | text | no |  |
| `status` | text | no | one of `ACTIVE`, `SUSPENDED` |
| `mobile` | text | no |  |
| `departmentId` | text | no |  |

```bash
curl -X PATCH "$API/staff/$STAFF" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"status":"ACTIVE","name":"Ritu Das"}'
```

Answer: `204`, no content.

### POST /staff/{id}/password

New password after a lost one; ends all logins. Two-step login stays on. Right: `staff.manage` (create and change staff logins).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `password` | text | yes | at least 12 characters |

```bash
curl -X POST "$API/staff/$STAFF/password" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"password":"another long password"}'
```

Answer: `204`, no content.

### POST /staff/{id}/mfa-reset

Turn two-step login off after a lost phone; ends all logins. Right: `staff.manage` (create and change staff logins).

```bash
curl -X POST "$API/staff/$STAFF/mfa-reset" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `204`, no content.

### GET /me/roles

Names of the staff roles, for lists and forms. For every login.

```bash
curl "$API/me/roles" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`, shortened

```json
[
  {
    "id": "SUPER_ADMIN",
    "name": "Super admin",
    "worksAs": "OTHER"
  }
]
```

### GET /roles

Roles with the number of people who have them, and all rights with their operations. Right: `roles.manage` (change what each role may do).

```bash
curl "$API/roles" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "roles": [
    {
      "id": "SUPER_ADMIN",
      "createdAt": "2026-12-26T17:25:00.077Z",
      "name": "Super admin",
      "needsMfa": false,
      "off": [],
      "permissions": [
        "patients.read",
        "patients.write",
        "patients.status",
        "clinical.read"
      ],
      "system": true,
      "updatedAt": "2026-12-26T17:25:01.842Z",
      "worksAs": "OTHER",
      "people": 1
    }
  ],
  "permissions": [
    {
      "id": "patients.read",
      "createdAt": "2026-12-26T17:24:59.989Z",
      "description": "Find patients and see their personal details",
      "module": "Patients",
      "updatedAt": "2026-12-26T17:25:01.742Z",
      "operations": [
        "view"
      ],
      "onlySuperAdmin": false
    }
  ]
}
```

### POST /roles

Add a role, empty or with the rights of another one. Right: `roles.manage` (change what each role may do). `id` is the code of the role. It never changes, also when the role gets another name.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `description` | text | no |  |
| `worksAs` | text | no | DOCTOR: own queue and doctor profile. NURSE: may open the records of patients in the own ward. one of `DOCTOR`, `NURSE`, `OTHER` |
| `needsMfa` | true or false | no | Two-step login is needed |
| `name` | text | yes | at least 2 characters |
| `copyFrom` | text | no | Begin with the rights of this role |

```bash
curl -X POST "$API/roles" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Head nurse","description":"Leads a ward","copyFrom":"NURSE"}'
```

Answer: `201`, shortened

```json
{
  "id": "HEAD_NURSE",
  "name": "Head nurse",
  "description": "Leads a ward",
  "worksAs": "NURSE",
  "needsMfa": false,
  "permissions": [
    "patients.read",
    "clinical.read",
    "appointments.read",
    "admissions.read"
  ],
  "off": [],
  "system": false,
  "createdAt": "2026-12-26T17:25:08.898Z",
  "updatedAt": "2026-12-26T17:25:08.898Z"
}
```

### PATCH /roles/{code}

Change name, description, kind of work or two-step login of a role. Right: `roles.manage` (change what each role may do).

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `description` | text | no |  |
| `worksAs` | text | no | DOCTOR: own queue and doctor profile. NURSE: may open the records of patients in the own ward. one of `DOCTOR`, `NURSE`, `OTHER` |
| `needsMfa` | true or false | no | Two-step login is needed |
| `name` | text | no | at least 2 characters |

```bash
curl -X PATCH "$API/roles/$ROLE" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Ward sister","needsMfa":false}'
```

Answer: `204`, no content.

### PUT /roles/{code}

Choose what a role may do: rights, and what is taken out of them. Works at once. Right: `roles.manage` (change what each role may do). Send the complete lists. `off` takes an operation out of a right: `appointments.write:delete` means that the role may book and move, but not cancel. The super admin role cannot be changed.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `permissions` | list of texts | yes |  |
| `off` | list of texts | no | Operations taken out of a right: right:create, right:update or right:delete |

```bash
curl -X PUT "$API/roles/LAB_TECHNICIAN" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"permissions":["patients.read","lab.read","lab.write"],"off":[]}'
```

Answer: `204`, no content.

### DELETE /roles/{code}

Delete a role of your own. If people have it, say which role they get instead. Right: `roles.manage` (change what each role may do). `moveTo` is only needed if people have the role; without it the answer is then `409`. Roles that came with the program cannot be deleted.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `moveTo` | text | no | The new role of the people who have this one |

```bash
curl -X DELETE "$API/roles/$ROLE?moveTo=NURSE" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `204`, no content.

### GET /audit-logs

Who did what. Right: `audit.read` (read the audit log).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `sort` | text | no | Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones |
| `action` | text | no | Start of the action, such as patient. |
| `from` | time | no |  |
| `to` | time | no |  |

```bash
curl "$API/audit-logs?action=patient.&limit=20" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "items": [
    {
      "id": "6b2ff8737ed49a9fe373f61f",
      "actorId": "6b2ff86ed6ba98bb5dbc75e3",
      "actorRole": "PATIENT",
      "action": "patient.consent",
      "patientId": "6b2ff86e7ed49a9fe373f523",
      "data": {
        "purpose": "HEALTH_MESSAGES",
        "given": true
      },
      "ip": "127.0.0.1",
      "createdAt": "2026-12-26T17:25:07.887Z",
      "actor": "+919812345678",
      "uhid": "SDH26-000013"
    }
  ],
  "total": 11
}
```
