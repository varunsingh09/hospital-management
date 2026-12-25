# Hospital management system

Steps 1 and 2 of the plan are built: the design of the whole system, and a working base with login, roles and patients.

```
npm run quickstart
```

You need only Node.js 22.9 or newer and an internet connection. Then open http://localhost:5180.

| Login | Password |
|---|---|
| owner@test.local (super admin) | `ADMIN_PASSWORD` in `.env` |
| admin, doctor, doctor2, reception, nurse, pharmacy, lab, billing, accounts, hr, each `@test.local` | `TEST_STAFF_PASSWORD` in `.env` |

| | |
|---|---|
| [Installation guide](docs/INSTALL.md) ([PDF](docs/pdf/Installation.pdf)) | Installation, settings, Swagger, server log, problems |
| [User and navigation guide](docs/USER_GUIDE.md) ([PDF](docs/pdf/User-Guide.pdf)) | The panel, screen by screen |
| [API reference](docs/API.md) ([PDF](docs/pdf/API-Reference.pdf)) | Every request with curl and a real answer |
| [SRS](docs/SRS.md) | Requirements for the whole system |
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Parts, flows, security, tests |
| [DATABASE](docs/DATABASE.md) | Collections, relations, indexes |
| [ROLES](docs/ROLES.md) | Who may do what |
| [PLAN](docs/PLAN.md) | Checklist: done and still to do |
| [Screen designs](docs/design/screens.html) | Website, both apps and coming modules (drawings) |
| [openapi.json](docs/openapi.json) | API for Postman; live at http://localhost:4000/docs |

**Not ready for real patients.** Most modules are still to be built, and a legal, security and medical review is needed first.
# hospital-management
