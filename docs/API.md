# API reference

Base address: `http://localhost:4000/api/v1`. Change host and port to your server.

Try requests in the browser at http://localhost:4000/docs (address, login and on/off are [settings](INSTALL.md#swagger)), or import [openapi.json](openapi.json) into Postman. **Every request below was run against a test server and the answers are real ones**, shortened where marked. All people are invented.

## Contents

- [Start here](#start-here)
- [Rules for all requests](#rules-for-all-requests)
- [Errors](#errors)
- [Login](#login)
- [My login](#my-login)
- [Hospital](#hospital)
- [Departments and wards](#departments-and-wards)
- [Notifications](#notifications)
- [Messages](#messages)
- [Doctors](#doctors)
- [Appointments](#appointments)
- [Visits and records](#visits-and-records)
- [Admissions](#admissions)
- [Emergency](#emergency)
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
- **Lists** take `limit` (up to 100) and `offset`, and answer `{ "items": [...], "total": 128 }`.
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
  "refreshToken": "6b2e59f7e82ac2aace469e29...",
  "expiresInSeconds": 900,
  "user": {
    "id": "6b2e59f6fecf5f2d0ce444b0",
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
  "refreshToken": "6b2e59f8e82ac2aace469e32...",
  "expiresInSeconds": 900,
  "user": {
    "id": "6b2e59f6fecf5f2d0ce444b0",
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
  "refreshToken": "6b2e59f8e82ac2aace469e36...",
  "expiresInSeconds": 900,
  "user": {
    "id": "6b2e59f8ded8dad4a6e01d0e",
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
  "refreshToken": "6b2e59f8e82ac2aace469e2d...",
  "expiresInSeconds": 900,
  "user": {
    "id": "6b2e59f6fecf5f2d0ce444de",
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
  "id": "6b2e59f6fecf5f2d0ce444de",
  "role": "RECEPTIONIST",
  "name": "Pooja Nair",
  "email": "reception@test.local",
  "mobile": null,
  "permissions": [
    "patients.read",
    "patients.write",
    "careteam.manage",
    "appointments.read"
  ],
  "mfa": false,
  "mfaRequired": false
}
```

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
    "id": "6b2e59f8e82ac2aace469e2d",
    "device": "curl/8.5.0",
    "ip": "127.0.0.1",
    "lastUsedAt": "2026-12-25T11:56:40.171Z",
    "createdAt": "2026-12-25T11:56:40.005Z",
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
  "secret": "TUZAHBG634UQFBG36WGOQFCTYAKUNLXB",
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
    "0dc9d5514f",
    "0ccf0b03b0",
    "b879c3b353",
    "862267e434"
  ]
}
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
  "holidays": []
}
```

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
  "createdAt": "2026-12-25T11:56:38.124Z",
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
  "updatedAt": "2026-12-25T11:56:39.528Z",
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
  "createdAt": "2026-12-25T11:56:38.124Z",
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
  "updatedAt": "2026-12-25T11:56:40.593Z",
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
| `day` | text | no | Indian date; default: the newest |
| `level` | text | no | This level and more serious ones. one of `debug`, `info`, `warn`, `error` |
| `q` | text | no | Any text, such as a request number |

```bash
curl "$API/server-logs?level=info&limit=20" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "on": true,
  "days": [
    "2026-12-25"
  ],
  "items": [
    {
      "id": "0",
      "time": "2026-12-25T11:56:42.334Z",
      "level": "info",
      "area": "Request",
      "message": "GET /api/v1/dashboard 200 36 ms",
      "requestId": "512302ee-db5f-469d-aa2a-2b7d6a236810",
      "userId": "6b2e59f6fecf5f2d0ce444b0",
      "role": "SUPER_ADMIN",
      "method": "GET",
      "path": "/api/v1/dashboard",
      "status": 200,
      "ms": 36,
      "ip": "127.0.0.1"
    }
  ],
  "total": 110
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
  "to": "2026-12-25T11:56:42.304Z",
  "patients": {
    "total": 16,
    "newToday": 5,
    "inPeriod": 16
  },
  "days": [
    {
      "day": "2026-12-04",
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
    "today": 6,
    "waiting": 0,
    "done": 1,
    "missed": 0,
    "cancelled": 0
  },
  "opd": 1,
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
    "id": "6b2e59f6fecf5f2d0ce444b2",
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
  "id": "6b2e59f8e82ac2aace469e50",
  "createdAt": "2026-12-25T11:56:40.636Z",
  "updatedAt": "2026-12-25T11:56:40.636Z"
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
    "id": "6b2e59f6fecf5f2d0ce444b2",
    "code": "CARD",
    "name": "Cardiology",
    "kind": "CLINICAL",
    "floor": "First floor",
    "rooms": [],
    "active": true,
    "hours": [],
    "createdAt": "2026-12-25T11:56:38.182Z",
    "updatedAt": "2026-12-25T11:56:38.182Z",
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
  "id": "6b2e59f8e82ac2aace469e50",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-25T11:56:40.636Z",
  "updatedAt": "2026-12-25T11:56:40.655Z",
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
  "id": "6b2e59f8e82ac2aace469e50",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-25T11:56:40.636Z",
  "updatedAt": "2026-12-25T11:56:40.655Z",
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
    "id": "6b2e59f6fecf5f2d0ce444ca",
    "departmentId": "6b2e59f6fecf5f2d0ce444b6",
    "code": "ICU",
    "name": "Intensive care",
    "kind": "ICU",
    "floor": "First floor",
    "gender": "ANY",
    "dailyRatePaise": 900000,
    "active": true,
    "createdAt": "2026-12-25T11:56:38.198Z",
    "updatedAt": "2026-12-25T11:56:38.198Z",
    "beds": [
      {
        "id": "6b2e59f6fecf5f2d0ce444cb",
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
  "id": "6b2e59f9e82ac2aace469ea4",
  "createdAt": "2026-12-25T11:56:41.892Z",
  "updatedAt": "2026-12-25T11:56:41.892Z",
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
    "id": "6b2e59f9e82ac2aace469ea6",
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
      "id": "6b2e59f6fecf5f2d0ce444d7",
      "code": "ECG",
      "name": "ECG",
      "departmentId": "6b2e59f6fecf5f2d0ce444b2",
      "kind": "PROCEDURE",
      "pricePaise": 30000,
      "gstBps": 0,
      "note": "Example price",
      "active": true,
      "createdAt": "2026-12-25T11:56:38.206Z",
      "updatedAt": "2026-12-25T11:56:38.206Z"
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
  "id": "6b2e59fae82ac2aace469ead",
  "createdAt": "2026-12-25T11:56:42.004Z",
  "updatedAt": "2026-12-25T11:56:42.004Z"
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
    "id": "6b2e59fae82ac2aace469eb0",
    "day": "2027-08-15",
    "name": "Independence Day",
    "createdAt": "2026-12-25T11:56:42.064Z",
    "updatedAt": "2026-12-25T11:56:42.064Z"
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
  "id": "6b2e59fae82ac2aace469eb0",
  "createdAt": "2026-12-25T11:56:42.064Z",
  "updatedAt": "2026-12-25T11:56:42.064Z"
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
      "id": "6b2e59fae82ac2aace469eb5",
      "event": "ANNOUNCEMENT",
      "title": "Fire drill",
      "body": "Fire drill today at 4 pm.",
      "createdAt": "2026-12-25T11:56:42.248Z",
      "read": false
    }
  ],
  "total": 2,
  "unread": 2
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

What was sent by email, SMS and WhatsApp. Right: `notifications.manage` (set up automatic messages and see what was sent). `SENT` means that the provider has accepted it. WhatsApp also reports `DELIVERED` and `READ`.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
| `channel` | text | no | one of `EMAIL`, `SMS`, `WHATSAPP` |
| `status` | text | no | one of `QUEUED`, `SENDING`, `SENT`, `DELIVERED`, `READ`, `FAILED`, `SKIPPED` |
| `event` | text | no | one of `LOGIN_CODE`, `PATIENT_REGISTERED`, `PATIENT_CONTACT_CHANGED`, `PATIENT_APP_CONNECTED`, `APPOINTMENT_BOOKED`, `APPOINTMENT_REMINDER`, `APPOINTMENT_MOVED`, `APPOINTMENT_CANCELLED`, `FOLLOW_UP`, `ADMITTED`, `DISCHARGED`, `STAFF_CREATED`, `STAFF_SECURITY`, `CARE_TEAM_ADDED`, `EMERGENCY_ACCESS`, `ANNOUNCEMENT` |

```bash
curl "$API/messages?channel=SMS&limit=20" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "items": [
    {
      "id": "6b2e59f9e82ac2aace469e9f",
      "event": "APPOINTMENT_CANCELLED",
      "channel": "SMS",
      "to": "+9198...5678",
      "title": "Appointment cancelled",
      "body": "Dear Sunita Bose, your appointment at Sanjeevani Demo Hospital on 28 Dec 2026 at 10:20 am is cancelled. For a new one, please call +91 80 0000 0000.",
      "status": "QUEUED",
      "attempts": 0,
      "sendAfter": "2026-12-25T11:56:41.791Z",
      "createdAt": "2026-12-25T11:56:41.792Z"
    }
  ],
  "total": 13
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
      "sent": 5,
      "waiting": 1,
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
| `channels` | list of texts | yes | IN_APP, EMAIL, SMS, WHATSAPP. Empty: this message is off |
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
| `channels` | list of texts | yes | For staff IN_APP and EMAIL; for patients also SMS and WHATSAPP |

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
| `channels` | list of texts | yes | For staff IN_APP and EMAIL; for patients also SMS and WHATSAPP |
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
    "id": "6b2e59f6fecf5f2d0ce444fd",
    "departmentId": "6b2e59f6fecf5f2d0ce444b2",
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
    "slug": "dr-arjun-iyer-44dc",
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
  "departmentId": "6b2e59f6fecf5f2d0ce444b2",
  "qualifications": [],
  "specialities": [],
  "languages": [],
  "slug": "dr-neha-sen-9e53",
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
  "id": "6b2e59f8e82ac2aace469e57",
  "name": "Dr Neha Sen",
  "department": "Cardiology",
  "registrationNumber": "KMC-12345",
  "userId": "6b2e59f8e82ac2aace469e53",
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
    "id": "6b2e59f6fecf5f2d0ce444fd",
    "departmentId": "6b2e59f6fecf5f2d0ce444b2",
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
    "slug": "dr-arjun-iyer-44dc",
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
    "userId": "6b2e59f6fecf5f2d0ce444dc",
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
curl "$API/doctors/$DOCTOR_PROFILE/slots?day=2026-12-28"
```

Answer: `200`, shortened

```json
[
  {
    "startsAt": "2026-12-28T03:30:00.000Z",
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
  -d '{"from":"2027-01-04","to":"2027-01-06","reason":"Conference"}'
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
curl -X DELETE "$API/doctors/$PROFILE/leaves/2027-01-04" \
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
| `day` | text | no |  |
| `doctorId` | text | no |  |
| `patientId` | text | no |  |
| `status` | text | no | one of `BOOKED`, `CHECKED_IN`, `IN_CONSULTATION`, `COMPLETED`, `CANCELLED`, `NO_SHOW` |
| `mine` | text | no | Only mine, for a doctor. one of `true` |

```bash
curl "$API/appointments?day=2026-12-28&doctorId=$DOCTOR_PROFILE" \
  -H "Authorization: Bearer $DESK"
```

Answer: `200`

```json
{
  "items": [
    {
      "id": "6b2e59f8e82ac2aace469e5c",
      "patientId": "6b2e59f8e82ac2aace469e38",
      "doctorId": "6b2e59f6fecf5f2d0ce444fd",
      "departmentId": "6b2e59f6fecf5f2d0ce444b2",
      "startsAt": "2026-12-28T04:10:00.000Z",
      "endsAt": "2026-12-28T04:30:00.000Z",
      "kind": "NEW",
      "source": "FRONT_DESK",
      "reason": "Short of breath on stairs",
      "status": "BOOKED",
      "open": true,
      "bookedBy": "6b2e59f6fecf5f2d0ce444de",
      "createdAt": "2026-12-25T11:56:40.890Z",
      "updatedAt": "2026-12-25T11:56:40.929Z",
      "patient": {
        "id": "6b2e59f8e82ac2aace469e38",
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
  "patientId": "6b2e59f8e82ac2aace469e38",
  "doctorId": "6b2e59f6fecf5f2d0ce444fd",
  "departmentId": "6b2e59f6fecf5f2d0ce444b2",
  "startsAt": "2026-12-28T03:30:00.000Z",
  "endsAt": "2026-12-28T03:50:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2e59f6fecf5f2d0ce444de",
  "id": "6b2e59f8e82ac2aace469e5c",
  "createdAt": "2026-12-25T11:56:40.890Z",
  "updatedAt": "2026-12-25T11:56:40.890Z",
  "patient": {
    "id": "6b2e59f8e82ac2aace469e38",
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
  "id": "6b2e59f9e82ac2aace469e6d",
  "patientId": "6b2e59f8e82ac2aace469e38",
  "doctorId": "6b2e59f6fecf5f2d0ce444fd",
  "departmentId": "6b2e59f6fecf5f2d0ce444b2",
  "startsAt": "2026-12-25T11:56:41.035Z",
  "endsAt": "2026-12-25T12:16:41.035Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b2e59f6fecf5f2d0ce444de",
  "createdAt": "2026-12-25T11:56:41.037Z",
  "updatedAt": "2026-12-25T11:56:41.042Z",
  "checkedInAt": "2026-12-25T11:56:41.042Z",
  "encounterId": "6b2e59f9e82ac2aace469e6e",
  "token": 1,
  "patient": {
    "id": "6b2e59f8e82ac2aace469e38",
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
  "id": "6b2e59f9e82ac2aace469e6d",
  "patientId": "6b2e59f8e82ac2aace469e38",
  "doctorId": "6b2e59f6fecf5f2d0ce444fd",
  "departmentId": "6b2e59f6fecf5f2d0ce444b2",
  "startsAt": "2026-12-25T11:56:41.035Z",
  "endsAt": "2026-12-25T12:16:41.035Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b2e59f6fecf5f2d0ce444de",
  "createdAt": "2026-12-25T11:56:41.037Z",
  "updatedAt": "2026-12-25T11:56:41.042Z",
  "checkedInAt": "2026-12-25T11:56:41.042Z",
  "encounterId": "6b2e59f9e82ac2aace469e6e",
  "token": 1,
  "patient": {
    "id": "6b2e59f8e82ac2aace469e38",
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
  "id": "6b2e59f8e82ac2aace469e5c",
  "patientId": "6b2e59f8e82ac2aace469e38",
  "doctorId": "6b2e59f6fecf5f2d0ce444fd",
  "departmentId": "6b2e59f6fecf5f2d0ce444b2",
  "startsAt": "2026-12-28T04:10:00.000Z",
  "endsAt": "2026-12-28T04:30:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2e59f6fecf5f2d0ce444de",
  "createdAt": "2026-12-25T11:56:40.890Z",
  "updatedAt": "2026-12-25T11:56:40.929Z",
  "patient": {
    "id": "6b2e59f8e82ac2aace469e38",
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
  "encounterId": "6b2e59f9e82ac2aace469e6e"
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
    "id": "6b2e59f9e82ac2aace469e6e",
    "number": "OP26-000001",
    "patientId": "6b2e59f8e82ac2aace469e38",
    "kind": "OPD",
    "departmentId": "6b2e59f6fecf5f2d0ce444b2",
    "doctorId": "6b2e59f6fecf5f2d0ce444fd",
    "appointmentId": "6b2e59f9e82ac2aace469e6d",
    "complaint": "Cough",
    "startedAt": "2026-12-25T11:56:41.040Z",
    "status": "OPEN",
    "createdAt": "2026-12-25T11:56:41.040Z",
    "updatedAt": "2026-12-25T11:56:41.040Z",
    "doctor": "Dr Arjun Iyer",
    "notes": [
      {
        "id": "6b2e59f9e82ac2aace469e75",
        "recordId": "1f3fd27a-9ba5-4349-ac07-45e4d91c82f4",
        "version": 2,
        "patientId": "6b2e59f8e82ac2aace469e38",
        "encounterId": "6b2e59f9e82ac2aace469e6e",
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
        "authorId": "6b2e59f6fecf5f2d0ce444dc",
        "signedAt": "2026-12-25T11:56:41.201Z",
        "changeReason": "Typing mistake",
        "createdAt": "2026-12-25T11:56:41.202Z",
        "author": "Dr Arjun Iyer",
        "firstWrittenAt": "2026-12-25T11:56:41.181Z"
      }
    ],
    "prescriptions": [
      {
        "id": "6b2e59f9e82ac2aace469e78",
        "number": "RX26-000001",
        "patientId": "6b2e59f8e82ac2aace469e38",
        "encounterId": "6b2e59f9e82ac2aace469e6e",
        "doctorId": "6b2e59f6fecf5f2d0ce444fd",
        "signedAt": "2026-12-25T11:56:41.245Z",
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
        "createdAt": "2026-12-25T11:56:41.246Z",
        "updatedAt": "2026-12-25T11:56:41.264Z"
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
  "id": "6b2e59f9e82ac2aace469e6e",
  "number": "OP26-000001",
  "patientId": "6b2e59f8e82ac2aace469e38",
  "kind": "OPD",
  "departmentId": "6b2e59f6fecf5f2d0ce444b2",
  "doctorId": "6b2e59f6fecf5f2d0ce444fd",
  "appointmentId": "6b2e59f9e82ac2aace469e6d",
  "complaint": "Cough",
  "startedAt": "2026-12-25T11:56:41.040Z",
  "status": "OPEN",
  "createdAt": "2026-12-25T11:56:41.040Z",
  "updatedAt": "2026-12-25T11:56:41.040Z",
  "doctor": "Dr Arjun Iyer",
  "department": "Cardiology",
  "patient": {
    "id": "6b2e59f8e82ac2aace469e38",
    "uhid": "SDH26-000013",
    "name": "Sunita Bose",
    "gender": "FEMALE",
    "dateOfBirth": "1988-04-12T00:00:00.000Z",
    "mobile": "+919812345678",
    "status": "ACTIVE"
  },
  "summary": {
    "id": "6b2e59f8e82ac2aace469e44",
    "patientId": "6b2e59f8e82ac2aace469e38",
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
    "authorId": "6b2e59f6fecf5f2d0ce444dc",
    "createdAt": "2026-12-25T11:56:40.426Z"
  },
  "notes": [
    {
      "id": "6b2e59f9e82ac2aace469e75",
      "recordId": "1f3fd27a-9ba5-4349-ac07-45e4d91c82f4",
      "version": 2,
      "patientId": "6b2e59f8e82ac2aace469e38",
      "encounterId": "6b2e59f9e82ac2aace469e6e",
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
      "authorId": "6b2e59f6fecf5f2d0ce444dc",
      "signedAt": "2026-12-25T11:56:41.201Z",
      "changeReason": "Typing mistake",
      "createdAt": "2026-12-25T11:56:41.202Z",
      "author": "Dr Arjun Iyer",
      "firstWrittenAt": "2026-12-25T11:56:41.181Z"
    }
  ],
  "prescriptions": [
    {
      "id": "6b2e59f9e82ac2aace469e78",
      "number": "RX26-000001",
      "patientId": "6b2e59f8e82ac2aace469e38",
      "encounterId": "6b2e59f9e82ac2aace469e6e",
      "doctorId": "6b2e59f6fecf5f2d0ce444fd",
      "signedAt": "2026-12-25T11:56:41.245Z",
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
      "createdAt": "2026-12-25T11:56:41.246Z",
      "updatedAt": "2026-12-25T11:56:41.264Z"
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
  "recordId": "1f3fd27a-9ba5-4349-ac07-45e4d91c82f4",
  "version": 1,
  "patientId": "6b2e59f8e82ac2aace469e38",
  "encounterId": "6b2e59f9e82ac2aace469e6e",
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
  "authorId": "6b2e59f6fecf5f2d0ce444dc",
  "signedAt": "2026-12-25T11:56:41.180Z",
  "id": "6b2e59f9e82ac2aace469e73",
  "createdAt": "2026-12-25T11:56:41.181Z",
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
  "recordId": "1f3fd27a-9ba5-4349-ac07-45e4d91c82f4",
  "version": 2,
  "patientId": "6b2e59f8e82ac2aace469e38",
  "encounterId": "6b2e59f9e82ac2aace469e6e",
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
  "authorId": "6b2e59f6fecf5f2d0ce444dc",
  "signedAt": "2026-12-25T11:56:41.201Z",
  "changeReason": "Typing mistake",
  "id": "6b2e59f9e82ac2aace469e75",
  "createdAt": "2026-12-25T11:56:41.202Z",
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
    "id": "6b2e59f9e82ac2aace469e75",
    "recordId": "1f3fd27a-9ba5-4349-ac07-45e4d91c82f4",
    "version": 2,
    "patientId": "6b2e59f8e82ac2aace469e38",
    "encounterId": "6b2e59f9e82ac2aace469e6e",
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
    "authorId": "6b2e59f6fecf5f2d0ce444dc",
    "signedAt": "2026-12-25T11:56:41.201Z",
    "changeReason": "Typing mistake",
    "createdAt": "2026-12-25T11:56:41.202Z",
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
  "recordId": "b6832352-51e8-4153-a61d-88309d5ff10e",
  "version": 1,
  "patientId": "6b2e59f8e82ac2aace469e38",
  "encounterId": "6b2e59f9e82ac2aace469e6e",
  "kind": "VITALS",
  "vitals": {
    "takenAt": "2026-12-25T11:56:41.156Z",
    "takenBy": "6b2e59f6fecf5f2d0ce444dc",
    "systolic": 150,
    "diastolic": 95,
    "pulse": 88,
    "temperatureC": 37.1,
    "spo2": 97
  },
  "authorId": "6b2e59f6fecf5f2d0ce444dc",
  "signedAt": "2026-12-25T11:56:41.156Z",
  "id": "6b2e59f9e82ac2aace469e71",
  "diagnoses": [],
  "createdAt": "2026-12-25T11:56:41.157Z",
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
  "recordId": "eb360b5e-caaa-4518-b8c8-84d61717d602",
  "version": 1,
  "patientId": "6b2e59f9e82ac2aace469e80",
  "encounterId": "6b2e59f9e82ac2aace469e85",
  "kind": "NURSING_NOTE",
  "text": {
    "body": "Slept well"
  },
  "authorId": "6b2e59f6fecf5f2d0ce444dc",
  "signedAt": "2026-12-25T11:56:41.555Z",
  "id": "6b2e59f9e82ac2aace469e8b",
  "diagnoses": [],
  "createdAt": "2026-12-25T11:56:41.556Z",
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
  "patientId": "6b2e59f8e82ac2aace469e38",
  "encounterId": "6b2e59f9e82ac2aace469e6e",
  "doctorId": "6b2e59f6fecf5f2d0ce444fd",
  "signedAt": "2026-12-25T11:56:41.245Z",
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
  "id": "6b2e59f9e82ac2aace469e78",
  "createdAt": "2026-12-25T11:56:41.246Z",
  "updatedAt": "2026-12-25T11:56:41.246Z"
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
  -d '{"followUpOn":"2027-01-08"}'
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
      "id": "6b2e59f9e82ac2aace469e86",
      "number": "IP26-000001",
      "patientId": "6b2e59f9e82ac2aace469e80",
      "encounterId": "6b2e59f9e82ac2aace469e85",
      "departmentId": "6b2e59f6fecf5f2d0ce444b2",
      "doctorId": "6b2e59f6fecf5f2d0ce444fd",
      "admittedAt": "2026-12-25T11:56:41.455Z",
      "reason": "Observation after an accident",
      "payer": "SELF",
      "status": "ADMITTED",
      "open": true,
      "createdAt": "2026-12-25T11:56:41.459Z",
      "updatedAt": "2026-12-25T11:56:41.459Z",
      "patient": {
        "id": "6b2e59f9e82ac2aace469e80",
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
          "from": "2026-12-25T11:56:41.455Z",
          "to": null
        }
      ],
      "bed": {
        "bed": "ICU-1",
        "ward": "Intensive care",
        "from": "2026-12-25T11:56:41.455Z",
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
  "patientId": "6b2e59f9e82ac2aace469e80",
  "encounterId": "6b2e59f9e82ac2aace469e85",
  "departmentId": "6b2e59f6fecf5f2d0ce444b2",
  "doctorId": "6b2e59f6fecf5f2d0ce444fd",
  "admittedAt": "2026-12-25T11:56:41.455Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "id": "6b2e59f9e82ac2aace469e86",
  "createdAt": "2026-12-25T11:56:41.459Z",
  "updatedAt": "2026-12-25T11:56:41.459Z",
  "patient": {
    "id": "6b2e59f9e82ac2aace469e80",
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
      "from": "2026-12-25T11:56:41.455Z",
      "to": null
    }
  ],
  "bed": {
    "bed": "ICU-1",
    "ward": "Intensive care",
    "from": "2026-12-25T11:56:41.455Z",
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
  "id": "6b2e59f9e82ac2aace469e86",
  "number": "IP26-000001",
  "patientId": "6b2e59f9e82ac2aace469e80",
  "encounterId": "6b2e59f9e82ac2aace469e85",
  "departmentId": "6b2e59f6fecf5f2d0ce444b2",
  "doctorId": "6b2e59f6fecf5f2d0ce444fd",
  "admittedAt": "2026-12-25T11:56:41.455Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-25T11:56:41.459Z",
  "updatedAt": "2026-12-25T11:56:41.459Z",
  "patient": {
    "id": "6b2e59f9e82ac2aace469e80",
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
      "from": "2026-12-25T11:56:41.455Z",
      "to": null
    }
  ],
  "bed": {
    "bed": "ICU-1",
    "ward": "Intensive care",
    "from": "2026-12-25T11:56:41.455Z",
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
  "id": "6b2e59f9e82ac2aace469e86",
  "number": "IP26-000001",
  "patientId": "6b2e59f9e82ac2aace469e80",
  "encounterId": "6b2e59f9e82ac2aace469e85",
  "departmentId": "6b2e59f6fecf5f2d0ce444b2",
  "doctorId": "6b2e59f6fecf5f2d0ce444fd",
  "admittedAt": "2026-12-25T11:56:41.455Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-25T11:56:41.459Z",
  "updatedAt": "2026-12-25T11:56:41.459Z",
  "patient": {
    "id": "6b2e59f9e82ac2aace469e80",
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
      "from": "2026-12-25T11:56:41.455Z",
      "to": "2026-12-25T11:56:41.526Z"
    }
  ],
  "bed": {
    "bed": "ICU-2",
    "ward": "Intensive care",
    "from": "2026-12-25T11:56:41.526Z",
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

Discharge. Needs a signed discharge summary and a settled bill. Right: `admissions.write` (admit, move and discharge patients).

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

Answer: `204`, no content.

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
    "id": "6b2e59f9e82ac2aace469e82",
    "number": "EM26-000001",
    "patientId": "6b2e59f9e82ac2aace469e80",
    "kind": "EMERGENCY",
    "departmentId": "6b2e59f6fecf5f2d0ce444b6",
    "triage": "RED",
    "complaint": "Road accident",
    "startedAt": "2026-12-25T11:56:41.373Z",
    "status": "OPEN",
    "createdAt": "2026-12-25T11:56:41.373Z",
    "updatedAt": "2026-12-25T11:56:41.373Z",
    "patient": {
      "id": "6b2e59f9e82ac2aace469e80",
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
  "patientId": "6b2e59f9e82ac2aace469e80",
  "kind": "EMERGENCY",
  "departmentId": "6b2e59f6fecf5f2d0ce444b6",
  "triage": "RED",
  "complaint": "Road accident",
  "startedAt": "2026-12-25T11:56:41.373Z",
  "status": "OPEN",
  "id": "6b2e59f9e82ac2aace469e82",
  "createdAt": "2026-12-25T11:56:41.373Z",
  "updatedAt": "2026-12-25T11:56:41.373Z"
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

## Patients

For staff. Opening a record is recorded.

### GET /patients

Find patients. Right: `patients.read` (find patients and see their personal details). `q` finds the start of any part of the name, the UHID or the mobile number.

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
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
      "id": "6b2e59f8e82ac2aace469e38",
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
      "createdAt": "2026-12-25T11:56:40.248Z"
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
  "registeredBy": "6b2e59f6fecf5f2d0ce444de",
  "source": "FRONT_DESK",
  "id": "6b2e59f8e82ac2aace469e38",
  "createdAt": "2026-12-25T11:56:40.248Z",
  "updatedAt": "2026-12-25T11:56:40.248Z",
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
  "id": "6b2e59f8e82ac2aace469e38",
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
  "registeredBy": "6b2e59f6fecf5f2d0ce444de",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T11:56:40.248Z",
  "updatedAt": "2026-12-25T11:56:40.248Z",
  "version": 0,
  "abhaLast4": null,
  "consents": [
    {
      "id": "6b2e59f8e82ac2aace469e39",
      "patientId": "6b2e59f8e82ac2aace469e38",
      "purpose": "TREATMENT",
      "given": true,
      "noticeVersion": "1",
      "method": "SIGNED_FORM",
      "givenBy": "Sunita Bose",
      "recordedBy": "6b2e59f6fecf5f2d0ce444de",
      "createdAt": "2026-12-25T11:56:40.249Z"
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
  "id": "6b2e59f8e82ac2aace469e38",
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
  "registeredBy": "6b2e59f6fecf5f2d0ce444de",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T11:56:40.248Z",
  "updatedAt": "2026-12-25T11:56:40.317Z",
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
  "patientId": "6b2e59f8e82ac2aace469e38",
  "purpose": "HEALTH_MESSAGES",
  "given": true,
  "noticeVersion": "1",
  "method": "SIGNED_FORM",
  "givenBy": "Sunita Bose",
  "recordedBy": "6b2e59f6fecf5f2d0ce444de",
  "id": "6b2e59f8e82ac2aace469e42",
  "createdAt": "2026-12-25T11:56:40.404Z"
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
    "id": "6b2e59f8e82ac2aace469e44",
    "patientId": "6b2e59f8e82ac2aace469e38",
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
    "authorId": "6b2e59f6fecf5f2d0ce444dc",
    "createdAt": "2026-12-25T11:56:40.426Z",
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
  "patientId": "6b2e59f8e82ac2aace469e38",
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
  "authorId": "6b2e59f6fecf5f2d0ce444dc",
  "id": "6b2e59f8e82ac2aace469e44",
  "createdAt": "2026-12-25T11:56:40.426Z",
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

```bash
curl "$API/patients/$PATIENT/access-log?limit=20" \
  -H "Authorization: Bearer $ADMIN"
```

Answer: `200`, shortened

```json
{
  "items": [
    {
      "id": "6b2e59f8e82ac2aace469e47",
      "actorId": "6b2e59f6fecf5f2d0ce444b0",
      "actorRole": "SUPER_ADMIN",
      "action": "patient.status",
      "patientId": "6b2e59f8e82ac2aace469e38",
      "data": {
        "status": "ACTIVE",
        "reason": "Checked at the front desk"
      },
      "ip": "127.0.0.1",
      "createdAt": "2026-12-25T11:56:40.466Z",
      "actor": "Hospital owner"
    }
  ],
  "total": 8
}
```

## Patient app

For patients: only their own profiles.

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
    "id": "6b2e59f8e82ac2aace469e38",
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
    "createdAt": "2026-12-25T11:56:40.248Z",
    "updatedAt": "2026-12-25T11:56:40.501Z",
    "accountId": "6b2e59f8ded8dad4a6e01d0e",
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
  "accountId": "6b2e59f8ded8dad4a6e01d0e",
  "relation": "Daughter",
  "careTeam": [],
  "status": "ACTIVE",
  "registeredBy": "6b2e59f8ded8dad4a6e01d0e",
  "source": "APP",
  "id": "6b2e59f8e82ac2aace469e4b",
  "createdAt": "2026-12-25T11:56:40.534Z",
  "updatedAt": "2026-12-25T11:56:40.534Z",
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
  "id": "6b2e59f8e82ac2aace469e38",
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
    "6b2e59f6fecf5f2d0ce444dc"
  ],
  "status": "ACTIVE",
  "registeredBy": "6b2e59f6fecf5f2d0ce444de",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T11:56:40.248Z",
  "updatedAt": "2026-12-25T11:56:40.501Z",
  "statusReason": "Checked at the front desk",
  "accountId": "6b2e59f8ded8dad4a6e01d0e",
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
    "id": "6b2e59f9e82ac2aace469e96",
    "patientId": "6b2e59f8e82ac2aace469e38",
    "doctorId": "6b2e59f6fecf5f2d0ce444fd",
    "departmentId": "6b2e59f6fecf5f2d0ce444b2",
    "startsAt": "2026-12-28T04:50:00.000Z",
    "endsAt": "2026-12-28T05:10:00.000Z",
    "kind": "NEW",
    "source": "APP",
    "reason": "Follow-up",
    "status": "BOOKED",
    "open": true,
    "createdAt": "2026-12-25T11:56:41.727Z",
    "updatedAt": "2026-12-25T11:56:41.727Z",
    "patient": {
      "id": "6b2e59f8e82ac2aace469e38",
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
  "patientId": "6b2e59f8e82ac2aace469e38",
  "doctorId": "6b2e59f6fecf5f2d0ce444fd",
  "departmentId": "6b2e59f6fecf5f2d0ce444b2",
  "startsAt": "2026-12-28T04:50:00.000Z",
  "endsAt": "2026-12-28T05:10:00.000Z",
  "kind": "NEW",
  "source": "APP",
  "reason": "Follow-up",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2e59f8ded8dad4a6e01d0e",
  "id": "6b2e59f9e82ac2aace469e96",
  "createdAt": "2026-12-25T11:56:41.727Z",
  "updatedAt": "2026-12-25T11:56:41.727Z",
  "patient": {
    "id": "6b2e59f8e82ac2aace469e38",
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
    "updatedAt": "2026-12-25T11:56:40.426Z"
  },
  "visits": [
    {
      "id": "6b2e59f9e82ac2aace469e6e",
      "number": "OP26-000001",
      "kind": "OPD",
      "doctorId": "6b2e59f6fecf5f2d0ce444fd",
      "startedAt": "2026-12-25T11:56:41.040Z",
      "status": "CLOSED",
      "endedAt": "2026-12-25T11:56:41.339Z",
      "doctor": "Dr Arjun Iyer",
      "advice": "Drink enough, rest",
      "followUpOn": null
    }
  ],
  "prescriptions": [],
  "dischargeSummaries": []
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
| `q` | text | no |  |
| `role` | text | no | one of `SUPER_ADMIN`, `HOSPITAL_ADMIN`, `DOCTOR`, `RECEPTIONIST`, `NURSE`, `PHARMACIST`, `LAB_TECHNICIAN`, `BILLING_EXECUTIVE`, `ACCOUNTANT`, `HR_MANAGER` |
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
      "id": "6b2e59f6fecf5f2d0ce444df",
      "role": "NURSE",
      "status": "ACTIVE",
      "name": "Mary Thomas",
      "email": "nurse@test.local",
      "departmentId": "6b2e59f6fecf5f2d0ce444b2",
      "createdAt": "2026-12-25T11:56:38.393Z",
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
| `role` | text | yes | one of `SUPER_ADMIN`, `HOSPITAL_ADMIN`, `DOCTOR`, `RECEPTIONIST`, `NURSE`, `PHARMACIST`, `LAB_TECHNICIAN`, `BILLING_EXECUTIVE`, `ACCOUNTANT`, `HR_MANAGER` |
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
  "id": "6b2e59fae82ac2aace469eba",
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
    "id": "6b2e59f6fecf5f2d0ce444dc",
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
| `role` | text | no | one of `SUPER_ADMIN`, `HOSPITAL_ADMIN`, `DOCTOR`, `RECEPTIONIST`, `NURSE`, `PHARMACIST`, `LAB_TECHNICIAN`, `BILLING_EXECUTIVE`, `ACCOUNTANT`, `HR_MANAGER` |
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

### GET /roles

Roles and all permissions. Right: `roles.manage` (change what each role may do).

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
      "createdAt": "2026-12-25T11:56:38.103Z",
      "name": "Super admin",
      "permissions": [
        "patients.read",
        "patients.write",
        "patients.status",
        "clinical.read"
      ],
      "system": true,
      "updatedAt": "2026-12-25T11:56:39.507Z"
    }
  ],
  "permissions": [
    {
      "id": "patients.read",
      "createdAt": "2026-12-25T11:56:37.968Z",
      "description": "Find patients and see their personal details",
      "module": "Patients",
      "updatedAt": "2026-12-25T11:56:39.404Z"
    }
  ]
}
```

### PUT /roles/{code}

Choose what a role may do; works at once. Right: `roles.manage` (change what each role may do). Send the complete list. The super admin role cannot be changed.

Body:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `permissions` | list of texts | yes |  |

```bash
curl -X PUT "$API/roles/LAB_TECHNICIAN" \
  -H "Authorization: Bearer $ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"permissions":["patients.read","lab.read","lab.write"]}'
```

Answer: `204`, no content.

### GET /audit-logs

Who did what. Right: `audit.read` (read the audit log).

Query:

| Name | Type | Needed | Notes |
|---|---|---|---|
| `limit` | number | no | How many; default 20. 1 to 100 |
| `offset` | number | no | How many to leave out from the start; default 0. 0 to 100000 |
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
      "id": "6b2e59f9e82ac2aace469e92",
      "actorId": "6b2e59f6fecf5f2d0ce444de",
      "actorRole": "RECEPTIONIST",
      "action": "patient.register",
      "patientId": "6b2e59f9e82ac2aace469e91",
      "data": {
        "uhid": "SDH26-000016",
        "source": "EMERGENCY"
      },
      "ip": "127.0.0.1",
      "createdAt": "2026-12-25T11:56:41.640Z",
      "actor": "Pooja Nair",
      "uhid": "SDH26-000016"
    }
  ],
  "total": 10
}
```
