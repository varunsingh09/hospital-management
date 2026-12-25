# Installation guide

## Contents

- [What you need](#what-you-need)
- [Install in one step](#install-in-one-step)
- [First login](#first-login)
- [Start and stop](#start-and-stop)
- [Settings](#settings)
- [Database](#database)
- [Email, SMS and WhatsApp](#email-sms-and-whatsapp)
- [Swagger](#swagger)
- [Server log](#server-log)
- [Tests](#tests)
- [Problems](#problems)
- [Before production](#before-production)

## What you need

| | |
|---|---|
| Node.js | 22.9 or newer, with npm. Check with `node -v` |
| Internet | For the first installation |
| Free ports | 4000 (backend), 5180 (panel), 27027 (MongoDB) |

If Node.js is missing or older: download it from https://nodejs.org, or with nvm run `nvm install 22`.

You do **not** need to install MongoDB or Redis.

## Install in one step

In the project folder:

```
npm run quickstart
```

This does the following, and is safe to repeat:

1. Checks the version of Node.js.
2. Creates `.env` from `.env.example`. If `.env` exists, only missing settings are added.
3. Installs the packages of backend and panel.
4. Downloads MongoDB once (about 100 MB, into `.data`) and starts it.
5. Creates the collections, the owner login, one test login for each role, departments and 12 invented patients.
6. Starts everything.

It is ready when the addresses appear:

```
  Admin panel  http://localhost:5180
  API docs     http://localhost:4000/docs
  Log files    .data/logs
```

To check the backend: `curl http://localhost:4000/api/v1/health` answers `{"status":"ok"}`.

## First login

Open http://localhost:5180.

| Login | Password |
|---|---|
| `owner@test.local` (super admin) | `ADMIN_PASSWORD` in `.env` |
| `admin@`, `doctor@`, `doctor2@`, `reception@`, `nurse@`, `pharmacy@`, `lab@`, `billing@`, `accounts@`, `hr@`, each followed by `test.local` | `TEST_STAFF_PASSWORD` in `.env` |

The [user guide](USER_GUIDE.md) explains the panel.

## Start and stop

| | |
|---|---|
| Start | `npm start` |
| Stop | Ctrl+C. The data stays |
| After an update of the code | `npm run setup`, then `npm start` |
| Fresh example data | Stop, delete the folder `.data/mongodb`, `npm run setup` |

## Settings

All settings are in `.env` and explained there line by line. After a change, stop and start again. Never commit `.env`.

| Group | Settings |
|---|---|
| Addresses | `PORT`, `ADMIN_PORT`, `CORS_ORIGINS`, `TRUST_PROXY_HOPS` |
| Database | `MONGODB_URL`, `MONGODB_LOCAL_PORT`, `REDIS_URL` |
| Test logins | `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `TEST_STAFF_PASSWORD`, `TEST_LOGIN_CODE` |
| Login | `JWT_SECRET`, `DATA_KEY`, `MFA_ROLES`, how long logins last, when they are locked |
| Limits | `RATE_PER_LOGIN`, `RATE_PER_ADDRESS` |
| [Messages](#email-sms-and-whatsapp) | `EMAIL_PROVIDER`, `SMS_PROVIDER`, `WHATSAPP_PROVIDER`, `MESSAGES_...`, `PANEL_URL` |
| [Swagger](#swagger) | `SWAGGER_...` |
| [Server log](#server-log) | `LOG_...` |

**Two-step login** is off in the test settings. `MFA_ROLES=SUPER_ADMIN,HOSPITAL_ADMIN` turns it on for these roles.

**`DATA_KEY`** encrypts ABHA numbers and two-step secrets. Keep a copy in a safe place: without it they cannot be read again.

## Database

With `MONGODB_URL=local` a MongoDB runs for this project only, on port 27027, with its data in `.data/mongodb`.

For Atlas or your own MongoDB, put the address into `MONGODB_URL` and run `npm run setup`:

```
MONGODB_URL=mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/hms
```

It must be a replica set, because registration uses transactions. Atlas always is one.

## Email, SMS and WhatsApp

After installation all three are on `console`: messages appear on the screen where the server runs, and nobody receives anything. To send real ones, enter a provider in `.env` and start again.

| Channel | Setting | What you need |
|---|---|---|
| Email | `EMAIL_PROVIDER=smtp`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM` | Any mail server: Gmail (with an app password), Zoho, Amazon SES |
| SMS | `SMS_PROVIDER=msg91`, `MSG91_AUTH_KEY` | MSG91 account; in India also DLT registration and an approved template for each text |
| SMS | `SMS_PROVIDER=twilio`, `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM` | Twilio account |
| WhatsApp | `WHATSAPP_PROVIDER=meta`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN` | WhatsApp Business account of Meta, and an approved template for each text |

1. **Enter your own addresses in `MESSAGES_ONLY_TO`.** On a test system real messages go only to these; all others are marked "Not sent, test system". So the invented patients, whose numbers may belong to real people, never get anything.
2. In the panel, open Messages, "Automatic messages", and enter the approved template beside each text.
3. Under "Connection", select "Send test".

**Delivery reports and STOP replies of WhatsApp:** enter `https://<your server>/api/v1/webhooks/whatsapp` at Meta, and the same values there and in `WHATSAPP_APP_SECRET` and `WHATSAPP_VERIFY_TOKEN`. Meta can only reach a server on the internet with https.

A message that a provider cannot take is tried again after 1, 5, 30 and 120 minutes. If the server stops in the middle of sending, a message can arrive twice; it does not get lost. Login codes are sent at once and never stored.

**Never put real keys into `.env.example` or into git.**

## Swagger

![Swagger](images/swagger.png)

Open http://localhost:4000/docs. To try requests:

1. Open "Staff login", select "Try it out", then "Execute".
2. Copy the `accessToken` from the answer.
3. Select "Authorize" at the top, paste it and confirm.
4. Now every other request works, each with an example filled in. They change your test data.

| Setting | Meaning |
|---|---|
| `SWAGGER_ENABLED` | `true` or `false`. Empty: on in development, off in production |
| `SWAGGER_PATH` | Address, normally `docs` |
| `SWAGGER_TITLE` | Heading. Empty: the product name |
| `SWAGGER_USER`, `SWAGGER_PASSWORD` | Login for the page. Production needs both, the password with at least 12 characters |
| `SWAGGER_TRY_IT_OUT` | `false`: read only |

The definition for Postman is at `/docs/openapi.json` and in [openapi.json](openapi.json). The [API reference](API.md) has every request as curl.

## Server log

The backend writes one line for every request, and one for every problem, to the console and to `.data/logs/server-<day>.log`. The super admin can read it in the panel under "Server log".

```
16:31:14.632 info  Request  GET /api/v1/patients 200 14 ms SUPER_ADMIN [817b795b]
```

Time, level, part, request, status, duration, role, and the start of the request number. The same number is in the answer as `X-Request-Id`, so an error can be followed:

```
grep 817b795b .data/logs/*.log
```

| Setting | Meaning |
|---|---|
| `LOG_LEVEL` | `debug`, `info`, `warn`, `error` or `off` |
| `LOG_FORMAT` | `text` or `json` for the console. The file is always JSON |
| `LOG_DIR` | Folder. Empty: console only |
| `LOG_KEEP_DAYS` | Older files are deleted, normally after 14 days |
| `LOG_SLOW_MS` | Slower requests become warnings |

The log never holds request bodies, search texts, passwords or tokens. Mobile numbers, emails and long numbers in error texts are masked. In development, test login codes appear on the console, but not in the file. Who opened which patient record is in the audit log, not here.

## Tests

```
npm test
```

runs the backend tests on their own throw-away database; your data is not touched. The panel is tested in a browser:

```
cd e2e && npm install && npx playwright install chromium && npm test
```

After a change to the API, `npm --prefix backend run document-api` runs every request again and rewrites the API reference and the Swagger examples.

## Problems

| What you see | What to do |
|---|---|
| Node.js 22.9 or newer is needed | Install it, see [What you need](#what-you-need) |
| MongoDB cannot be downloaded | Use Atlas, see [Database](#database), then `npm run setup` |
| No MongoDB for your system | `MONGOMS_VERSION=7.0.24 npm run quickstart`, or Atlas |
| MongoDB must run as a replica set | Use `MONGODB_URL=local` or Atlas |
| Port is in use already | Change `PORT` or `ADMIN_PORT` in `.env`; `CORS_ORIGINS` must name the port of the panel |
| A setting is missing or not valid | The message names it; compare with `.env.example`, or run `npm run setup` |
| Something went wrong on our side | Search for the request number in the [server log](#server-log) |

## Before production

This version is for testing. With `NODE_ENV=production` the server refuses to start with a test value, without Redis, without two-step login for both administrator roles, or with an open Swagger page. An SMS provider, Docker, AWS and backups follow in step 6 of the [plan](PLAN.md). A legal, security and medical review is needed before use with real patients.
