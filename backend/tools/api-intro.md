# API reference

Base address: `http://localhost:4000/api/v1`. Change host and port to your server.

Try requests in the browser at http://localhost:4000/docs (address, login and on/off are [settings](INSTALL.md#swagger)), or import [openapi.json](openapi.json) into Postman. **Every request below was run against a test server and the answers are real ones**, shortened where marked. All people are invented.

## Contents

<!-- contents -->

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
