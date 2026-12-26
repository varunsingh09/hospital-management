# Hospital management system

Steps 1 to 5 of the plan are built: login and roles, patients, appointments, visits, inpatients, emergency, laboratory, pharmacy, ambulance, operations, bills and payments, online payments, insurance, staff attendance and duty plan, accounts, messages, own roles, backup and restore, the public website, the patient app and the staff app.

```
npm run quickstart
```

You need only Node.js 22.9 or newer and an internet connection ([all prerequisites](docs/INSTALL.md#part-1-prerequisites)). Then open http://localhost:5180 (panel) or http://localhost:5190 (website).

| Command | What it does |
|---|---|
| `npm run quickstart` | First installation, then start |
| `npm start` | Start everything. Ctrl+C stops it |
| `npm run setup` | After an update of the code. Your data and settings stay |
| `npm run db` | Look into the database; `npm run db patients asha` searches |
| `npm run mongodb` | Move the data into a MongoDB that is installed on this computer |
| `npm test` | Tests of backend and website |

| Login | Password |
|---|---|
| owner@test.local (super admin) | `ADMIN_PASSWORD` in `.env` |
| admin, doctor, doctor2, reception, nurse, pharmacy, lab, billing, accounts, hr, each `@test.local` | `TEST_STAFF_PASSWORD` in `.env` |

| | |
|---|---|
| [Prerequisites and installation](docs/INSTALL.md) ([PDF](docs/pdf/Installation.pdf)) | Part 1: what must be there before. Part 2: install, first steps, update. Part 3: settings. Part 4: help |
| [User and navigation guide](docs/USER_GUIDE.md) ([PDF](docs/pdf/User-Guide.pdf)) | The panel, screen by screen |
| [Super admin guide](docs/SUPER_ADMIN.md) ([PDF](docs/pdf/Super-Admin-Guide.pdf)) | Control and navigation for the super admin: roles, logins, backup, logs |
| [Website and apps](docs/APPS.md) ([PDF](docs/pdf/Website-and-Apps.pdf)) | Website, try the apps, build them for phones, push messages |
| [API reference](docs/API.md) ([PDF](docs/pdf/API-Reference.pdf)) | Every request with curl and a real answer |
| [SRS](docs/SRS.md) | Requirements for the whole system |
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Parts, flows, security, tests |
| [DATABASE](docs/DATABASE.md) | Collections, relations, indexes |
| [ROLES](docs/ROLES.md) | Who may do what after the installation |
| [PLAN](docs/PLAN.md) | Checklist: done and still to do |
| [Screen designs](docs/design/screens.html) | Early drawings of the website and both apps; the real screens look different now |
| [openapi.json](docs/openapi.json) | API for Postman; live at http://localhost:4000/docs |

**Not ready for real patients.** The apps have not run on real phones yet, the production setup (step 6) is still to be built, and a legal, security and medical review is needed first.
# hospital-management
