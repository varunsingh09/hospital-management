# Installation guide

## Contents

- [What you need](#what-you-need)
- [Install in one step](#install-in-one-step)
- [First login](#first-login)
- [Start and stop](#start-and-stop)
- [Settings](#settings)
- [Database](#database)
- [Email, SMS and WhatsApp](#email-sms-and-whatsapp)
- [Online payments](#online-payments)
- [Swagger](#swagger)
- [Backup and restore](#backup-and-restore)
- [Server log](#server-log)
- [Tests](#tests)
- [Problems](#problems)
- [Before production](#before-production)

## What you need

| | |
|---|---|
| Node.js | 22.9 or newer, with npm. Check with `node -v` |
| Internet | For the first installation |
| Free ports | 4000 (backend), 5180 (panel), 5190 (website), 27027 (MongoDB of the project) |
| Free space | About 2 GB with all packages |

If Node.js is missing or older: download it from https://nodejs.org, or with nvm run `nvm install 22`.

You do **not** need to install MongoDB or Redis: a MongoDB for this project is downloaded. If you prefer an installed one, see [Database](#database).

## Install in one step

In the project folder:

```
npm run quickstart
```

This does the following, and is safe to repeat:

1. Checks the version of Node.js.
2. Creates `.env` from `.env.example`. If `.env` exists, only missing settings are added.
3. Installs the packages of backend, panel and website.
4. Downloads MongoDB once (about 100 MB, into `.data`) and starts it.
5. Creates the collections, the owner login, one test login for each role, departments, 12 invented patients, and example tests, medicines, employees and texts for the website. At the first start the backend also loads all states, cities and PIN codes of India.
6. Starts everything.

It is ready when the addresses appear:

```
  Admin panel  http://localhost:5180
  Website      http://localhost:5190
  API docs     http://localhost:4000/docs
  Log files    .data/logs, kept for 3 days, requests and answers: full
```

To check the backend: `curl http://localhost:4000/api/v1/health` answers `{"status":"ok"}`.

## First login

Open http://localhost:5180.

| Login | Password |
|---|---|
| `owner@test.local` (super admin) | `ADMIN_PASSWORD` in `.env` |
| `admin@`, `doctor@`, `doctor2@`, `reception@`, `nurse@`, `pharmacy@`, `lab@`, `billing@`, `accounts@`, `hr@`, each followed by `test.local` | `TEST_STAFF_PASSWORD` in `.env` |

Patients log in on the website under "Patient login" with any mobile number and the code `TEST_LOGIN_CODE`.

The [user guide](USER_GUIDE.md) explains the panel. The phone apps are explained in [Website and apps](APPS.md).

## Start and stop

| | |
|---|---|
| Start | `npm start` |
| Stop | Ctrl+C. The data stays |
| After an update of the code | `npm run setup`, then `npm start` |
| Look into the database | `npm run db`, see [Look at the records](#look-at-the-records) |
| Fresh example data | With `MONGODB_URL=local`: stop, delete the folder `.data/mongodb`, `npm run setup`. **This deletes all data** |

## Settings

All settings are in `.env` and explained there line by line. After a change, stop and start again. Never commit `.env`.

| Group | Settings |
|---|---|
| Names | `PUBLIC_PRODUCT_NAME`, used until a name is entered in the panel |
| Addresses | `PORT`, `ADMIN_PORT`, `CORS_ORIGINS`, `TRUST_PROXY_HOPS` |
| Database | `MONGODB_URL`, `MONGODB_LOCAL_PORT`, `REDIS_URL` |
| Test logins | `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `TEST_STAFF_PASSWORD`, `TEST_LOGIN_CODE` |
| Login | `JWT_SECRET`, `DATA_KEY`, `MFA_ROLES` |
| How long logins last | `ACCESS_TOKEN_MINUTES`, `STAFF_SESSION_HOURS`, `PATIENT_SESSION_DAYS` |
| Lock after wrong tries | `MAX_FAILED_LOGINS`, `LOCK_MINUTES` |
| Limits | `RATE_PER_LOGIN`, `RATE_PER_ADDRESS` |
| [Messages](#email-sms-and-whatsapp) | `EMAIL_PROVIDER`, `SMS_PROVIDER`, `WHATSAPP_PROVIDER`, `MESSAGES_...`, `PANEL_URL` |
| [Website and apps](APPS.md) | `WEBSITE_...`, `PUBLIC_API_URL`, `APP_ID`, `APP_VERSION` |
| [Online payments](#online-payments) | `TEST_PAYMENTS`, `RAZORPAY_...`, `CASHFREE_...` |
| [Swagger](#swagger) | `SWAGGER_...` |
| [Backup](#backup-and-restore) | `BACKUP_DIR`, `BACKUP_COPY_DIR` |
| [Server log](#server-log) | `LOG_...` |

**Two-step login** is off in the test settings. `MFA_ROLES=SUPER_ADMIN,HOSPITAL_ADMIN` turns it on for these roles.

**`DATA_KEY`** encrypts ABHA numbers and two-step secrets. Keep a copy in a safe place: without it neither they nor the backups can be read again.

## Database

There are three ways. `MONGODB_URL` in `.env` decides.

| `MONGODB_URL` | Where the data is |
|---|---|
| `local` | A MongoDB that runs only together with this project, on port 27027. Data in `.data/mongodb`. This is the state after installation |
| `mongodb://127.0.0.1:27017/hms?replicaSet=hms` | A MongoDB installed on this computer. `npm run mongodb` enters this for you |
| `mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/hms` | MongoDB Atlas |

MongoDB must run as a replica set, because registration, bills and stock use transactions. The first way and Atlas always do; `npm run mongodb` sets it up.

### MongoDB on Ubuntu 24.04

**1. Install it.** The first line removes older MongoDB sources; one for another Ubuntu leads to "unmet dependencies".

```
sudo rm -f /etc/apt/sources.list.d/mongodb*
sudo apt-get install -y curl gnupg
curl -fsSL https://pgp.mongodb.com/server-8.0.asc | sudo gpg --yes --dearmor -o /usr/share/keyrings/mongodb-server-8.0.gpg
echo "deb [ arch=amd64 signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu noble/mongodb-org/8.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-8.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
mongod --version
```

On Ubuntu 22.04 write `jammy` instead of `noble`. Copy the commands from the file `docs/INSTALL.md`, not from the PDF: the PDF breaks long lines.

**2. Move the data.** Stop the program with Ctrl+C, then:

```
npm run mongodb
```

It asks before it changes the settings of MongoDB; type `yes`. Then it starts MongoDB, copies everything, compares every record, and changes `MONGODB_URL` in `.env` only if all are the same. Wait for "Done: ... records are in the installed MongoDB", then `npm start`.

If MongoDB is not installed yet, `npm run mongodb` tries to install it as well (Ubuntu, Linux Mint, Debian 12).

- **Backup:** the old data stays in `.data/mongodb`, the old settings in `.data/env-before-mongodb`. `MONGODB_URL=local` leads back.
- **Nothing is overwritten:** an empty database `hms` is used; if it already holds records, the command stops and names them.
- **Access:** the service listens only on this computer and has no password. Set one before other computers may reach it.

| | |
|---|---|
| Is it running? | `systemctl status mongod` |
| Start it | `sudo systemctl start mongod` |
| Its own log | `sudo journalctl -u mongod -n 50` |

### Atlas

Put the address into `MONGODB_URL` and run `npm run setup`. This creates the collections and logins there; it does not move existing data.

### Look at the records

This works with all three ways and only reads. With `MONGODB_URL=local`, the program must be running in another window.

```
npm run db                      all collections and how many records they have
npm run db patients             the newest 10
npm run db patients asha        search
npm run db places Mysuru        a city with its PIN codes
```

With an installed MongoDB also `mongosh "mongodb://127.0.0.1:27017/hms"`:

```
show collections
db.patients.countDocuments()
db.patients.find().sort({ createdAt: -1 }).limit(5)
db.patients.findOne({ uhid: "SDH26-000001" })
```

MongoDB Compass shows the same in a window: connect to `mongodb://127.0.0.1:27017/?directConnection=true`. Change records only in the panel, because it checks the rules and writes the audit log.

### States, cities and PIN codes

The collection `places` holds 36 states and union territories, 15,331 cities and towns and 19,586 PIN codes. It is filled at the start from `backend/data/india-places.json.gz`, which comes from a public copy of the directory of India Post. The list of cities was worked out from post offices and districts, so a small town can be missing.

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

**More settings:** `MSG91_SENDER` (your registered sender), `WHATSAPP_API_VERSION`, `MESSAGES_QUIET_HOURS` (announcements to patients wait during these hours, normally `21-9`) and `MESSAGES_KEEP_DAYS` (how long the list of sent messages is kept, normally 180 days).

A message that a provider cannot take is tried again after 1, 5, 30 and 120 minutes. If the server stops in the middle of sending, a message can arrive twice; it does not get lost. Login codes are sent at once and never stored.

**Never put real keys into `.env.example` or into git.**

## Online payments

**The easy way is the panel:** log in as super admin, open Money, **Online payments**, select "Connect" at Razorpay or Cashfree and paste the two keys. They are tried at once, and patients can pay without a restart. The keys are stored encrypted with `DATA_KEY` and are never shown again. Keys from the panel come before those in `.env`.

After installation `TEST_PAYMENTS=true` offers a test payment that moves no money; it can be switched off in the panel. Payments at the desk need no settings.

The same settings in `.env`, for example for an automatic installation:

| Gateway | Setting | Where to find it |
|---|---|---|
| Razorpay | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | Razorpay Dashboard. Begin with the test keys (`rzp_test_...`) |
| Cashfree | `CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY`, `CASHFREE_LIVE` | Cashfree Dashboard. `CASHFREE_LIVE=false` uses the test system |

1. Enter the keys in the panel, or in `.env` and start again. Both gateways can be on at the same time.
2. Enter the address of the webhook at the gateway (the panel shows it, from `PUBLIC_API_URL`): `https://<your server>/api/v1/webhooks/razorpay` for the event `payment.captured`, or `.../webhooks/cashfree` for successful payments. The gateway can only reach a server on the internet with https.
3. Pay a small amount with a test card and check the invoice in the panel.

Card numbers never reach this server: the payment page of the gateway takes them. Production refuses test payments and Razorpay test keys.

If a report of the gateway gets lost, the server asks the gateway itself once an hour. "Check online payments" under Refunds in the panel does it at once.

The connection was tested with a simulated gateway, not with a real account. Do step 3 before the first real payment.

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

## Backup and restore

The program backs up all data every night between 2 and 4 in Indian time. It has to be running then. Times, days and a backup by hand: panel, **Backup and restore**, only for the super admin.

| Setting | Meaning |
|---|---|
| `BACKUP_DIR` | Folder for the backups, normally `.data/backups` in the project folder |
| `BACKUP_COPY_DIR` | A second folder for a copy of each backup, such as `/media/om/usb/hms`. Use another disk |

- **What is in it:** all collections of the database, also logo and settings. Not in it: `.env`, the log files and the logins of this moment.
- **`DATA_KEY`:** the files are encrypted with it. Keep a copy of `.env` in a safe place, not beside the backups. With another `DATA_KEY` a backup cannot be opened.
- **On a new computer:** install the program, put the old `DATA_KEY` into `.env`, start it once, copy the file into `BACKUP_DIR`, and restore it in the panel.
- **Bill and patient numbers** go on after the highest number ever used, so after a restore there can be a gap, but never two papers with the same number. The audit log is only added to.
- **Several servers:** stop all but one before you restore.
- **Try it:** restore a backup on another computer every three months. In production also use the backup of your MongoDB provider.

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
| `LOG_KEEP_DAYS` | Older files are deleted by themselves, checked every hour. Normally 3: today and the two days before |
| `LOG_BODIES` | What each request brought and got back. `safe`: structure, ids, states and counts; names, texts and medical values appear only as `[text, 12]`. `full`: all values, for a test system with invented people. `off`: nothing |
| `LOG_BODY_MAX` | Longer requests and answers are cut, normally after 4000 characters |
| `LOG_HIDE` | More fields to hide, by name, such as `abhaNumber,mobile` |
| `LOG_SLOW_MS` | Slower requests become warnings |
| `LOG_QUERIES` | Queries to MongoDB. `all`: every query of a request. `slow`: only slow and failed ones. `off`: none |
| `LOG_QUERY_MS` | Slower queries become warnings, normally from 100 ms |

Request and response are in the file and in the panel, not on the console. They look like this (shortened):

```json
{"message":"POST /api/v1/auth/staff/login 200 61 ms","request":{"email":"doctor@test.local","password":"[hidden]"},"response":{"accessToken":"[hidden]","refreshToken":"[hidden]"}}
```

A query to MongoDB is a line of the part "Database", with the number of the request it belongs to:

```json
{"area":"Database","message":"patients.find 3 ms, 1 record","requestId":"817b795b-...","mongo":{"filter":{"status":"ACTIVE"},"sort":{"createdAt":-1},"limit":20}}
```

In the panel choose "Database queries" in the Server log. Its values follow `LOG_BODIES`. The work in the background, such as looking for messages to send, is written only if it is slow or fails.

Passwords, tokens, login codes, keys and signatures are hidden with every setting. Of lists, the first five entries are kept. The test settings use `LOG_BODIES=full`; **before real patients are entered, set `safe` or `off`**. Production refuses `full`. Mobile numbers, emails and long numbers in error texts are masked. After a change in `.env`, start the server again. The audit log is separate and is not deleted. In development, test login codes appear on the console, but not in the file. Who opened which patient record is in the audit log, not here.

## Tests

```
npm test
```

runs the tests of backend and website on their own throw-away database; your data is not touched. The panel is tested in a browser:

```
cd e2e && npm install && npx playwright install chromium && npm test
```

After a change to the API, `npm --prefix backend run document-api` runs every request again and rewrites the API reference and the Swagger examples.

## Problems

| What you see | What to do |
|---|---|
| Node.js 22.9 or newer is needed | Install it, see [What you need](#what-you-need) |
| MongoDB cannot be downloaded | Use an installed one or Atlas, see [Database](#database) |
| mongosh: command not found | MongoDB is not installed on this computer. `npm run db` works without it |
| Unable to locate package mongodb-org | The MongoDB source is missing, see [MongoDB on Ubuntu](#mongodb-on-ubuntu-2404), step 1 |
| mongodb-org ... unmet dependencies, libc6 | The source belongs to another Ubuntu. The same step 1 removes it |
| MongoDB cannot be reached at 127.0.0.1:27017 | `sudo systemctl start mongod` |
| No MongoDB for your system | `MONGOMS_VERSION=7.0.24 npm run quickstart`, or Atlas |
| MongoDB must run as a replica set | `npm run mongodb` sets it up; or use `MONGODB_URL=local` or Atlas |
| Port is in use already | Change `PORT` or `ADMIN_PORT` in `.env`; `CORS_ORIGINS` must name the port of the panel |
| A setting is missing or not valid | The message names it; compare with `.env.example`, or run `npm run setup` |
| Something went wrong on our side | Search for the request number in the [server log](#server-log) |

## Before production

- The website passes the address of each visitor on. Count it in `TRUST_PROXY_HOPS`: 1 for the website, one more for each proxy before it. Otherwise all visitors share one limit.

This version is for testing. With `NODE_ENV=production` the server refuses to start with a test value, without Redis, without two-step login for both administrator roles, or with an open Swagger page. It also refuses `MONGODB_URL=local` and `LOG_BODIES=full`. Docker, AWS and backups follow in step 6 of the [plan](PLAN.md). A legal, security and medical review is needed before use with real patients.
