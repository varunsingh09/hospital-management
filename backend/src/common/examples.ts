/** Written by `npm run document-api`: real answers of a test server. */
export const EXAMPLES: Record<string, unknown> = {
 "GET /health": {
  "status": "ok"
 },
 "GET /hospital": {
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
 },
 "GET /departments": [
  {
   "id": "6b2e52624edd106af3e744d2",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "hours": []
  }
 ],
 "POST /auth/staff/login": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2e52642fb226d026fa3855...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2e52624edd106af3e744d0",
   "role": "SUPER_ADMIN",
   "name": "Hospital owner",
   "email": "owner@test.local",
   "mobile": null
  }
 },
 "GET /me": {
  "id": "6b2e52624edd106af3e744fe",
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
 },
 "POST /me/mfa/start": {
  "secret": "KOR5RFNOVVZZU4RL37TYJHPBFX4USWJL",
  "uri": "otpauth://totp/Hospital%..."
 },
 "POST /me/mfa/confirm": {
  "recoveryCodes": [
   "1aaf5fda4e",
   "1257ac3566",
   "a8e0c37371",
   "9826ef6e5c"
  ]
 },
 "POST /auth/staff/mfa": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2e52642fb226d026fa385e...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2e52624edd106af3e744d0",
   "role": "SUPER_ADMIN",
   "name": "Hospital owner",
   "email": "owner@test.local",
   "mobile": null
  }
 },
 "POST /auth/refresh": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2e52642fb226d026fa3859...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2e52624edd106af3e744fe",
   "role": "RECEPTIONIST",
   "name": "Pooja Nair",
   "email": "reception@test.local",
   "mobile": null
  }
 },
 "POST /auth/patient/code": {
  "sent": true,
  "expiresInSeconds": 300
 },
 "POST /auth/patient/login": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2e52642fb226d026fa3862...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2e526470ae944ae25562a8",
   "role": "PATIENT",
   "name": null,
   "email": null,
   "mobile": "+919812345678"
  }
 },
 "POST /patients": {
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
  "registeredBy": "6b2e52624edd106af3e744fe",
  "source": "FRONT_DESK",
  "id": "6b2e52642fb226d026fa3864",
  "createdAt": "2026-12-25T11:24:20.389Z",
  "updatedAt": "2026-12-25T11:24:20.389Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /patients": {
  "items": [
   {
    "id": "6b2e52642fb226d026fa3864",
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
    "createdAt": "2026-12-25T11:24:20.389Z"
   }
  ],
  "total": 1
 },
 "GET /patients/{id}": {
  "id": "6b2e52642fb226d026fa3864",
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
  "registeredBy": "6b2e52624edd106af3e744fe",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T11:24:20.389Z",
  "updatedAt": "2026-12-25T11:24:20.389Z",
  "version": 0,
  "abhaLast4": null,
  "consents": [
   {
    "id": "6b2e52642fb226d026fa3865",
    "patientId": "6b2e52642fb226d026fa3864",
    "purpose": "TREATMENT",
    "given": true,
    "noticeVersion": "1",
    "method": "SIGNED_FORM",
    "givenBy": "Sunita Bose",
    "recordedBy": "6b2e52624edd106af3e744fe",
    "createdAt": "2026-12-25T11:24:20.391Z"
   }
  ],
  "mayOpenMedical": false
 },
 "PATCH /patients/{id}": {
  "id": "6b2e52642fb226d026fa3864",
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
  "registeredBy": "6b2e52624edd106af3e744fe",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T11:24:20.389Z",
  "updatedAt": "2026-12-25T11:24:20.467Z",
  "version": 1,
  "abhaLast4": null
 },
 "GET /staff/clinical": [
  {
   "id": "6b2e52624edd106af3e744fc",
   "role": "DOCTOR",
   "name": "Dr Arjun Iyer"
  }
 ],
 "POST /patients/{id}/consents": {
  "patientId": "6b2e52642fb226d026fa3864",
  "purpose": "HEALTH_MESSAGES",
  "given": true,
  "noticeVersion": "1",
  "method": "SIGNED_FORM",
  "givenBy": "Sunita Bose",
  "recordedBy": "6b2e52624edd106af3e744fe",
  "id": "6b2e52642fb226d026fa386e",
  "createdAt": "2026-12-25T11:24:20.573Z"
 },
 "PUT /patients/{id}/medical": {
  "patientId": "6b2e52642fb226d026fa3864",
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
  "authorId": "6b2e52624edd106af3e744fc",
  "id": "6b2e52642fb226d026fa3870",
  "createdAt": "2026-12-25T11:24:20.596Z",
  "author": "Dr Arjun Iyer"
 },
 "GET /patients/{id}/medical": {
  "current": {
   "id": "6b2e52642fb226d026fa3870",
   "patientId": "6b2e52642fb226d026fa3864",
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
   "authorId": "6b2e52624edd106af3e744fc",
   "createdAt": "2026-12-25T11:24:20.596Z",
   "author": "Dr Arjun Iyer"
  },
  "earlier": []
 },
 "GET /patients/{id}/access-log": {
  "items": [
   {
    "id": "6b2e52642fb226d026fa3873",
    "actorId": "6b2e52624edd106af3e744d0",
    "actorRole": "SUPER_ADMIN",
    "action": "patient.status",
    "patientId": "6b2e52642fb226d026fa3864",
    "data": {
     "status": "ACTIVE",
     "reason": "Checked at the front desk"
    },
    "ip": "127.0.0.1",
    "createdAt": "2026-12-25T11:24:20.647Z",
    "actor": "Hospital owner"
   }
  ],
  "total": 8
 },
 "POST /my/patients/claim": {
  "id": "6b2e52642fb226d026fa3864",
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
   "6b2e52624edd106af3e744fc"
  ],
  "status": "ACTIVE",
  "registeredBy": "6b2e52624edd106af3e744fe",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T11:24:20.389Z",
  "updatedAt": "2026-12-25T11:24:20.694Z",
  "statusReason": "Checked at the front desk",
  "accountId": "6b2e526470ae944ae25562a8",
  "relation": "Self",
  "version": 2,
  "abhaLast4": null
 },
 "POST /my/patients": {
  "uhid": "SDH26-000014",
  "name": "Anu Bose",
  "gender": "FEMALE",
  "dateOfBirth": "2018-06-01T00:00:00.000Z",
  "dobEstimated": false,
  "mobile": "+919812345678",
  "accountId": "6b2e526470ae944ae25562a8",
  "relation": "Daughter",
  "careTeam": [],
  "status": "ACTIVE",
  "registeredBy": "6b2e526470ae944ae25562a8",
  "source": "APP",
  "id": "6b2e52642fb226d026fa3877",
  "createdAt": "2026-12-25T11:24:20.729Z",
  "updatedAt": "2026-12-25T11:24:20.729Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /my/patients": [
  {
   "id": "6b2e52642fb226d026fa3864",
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
   "createdAt": "2026-12-25T11:24:20.389Z",
   "updatedAt": "2026-12-25T11:24:20.694Z",
   "accountId": "6b2e526470ae944ae25562a8",
   "relation": "Self",
   "version": 2,
   "abhaLast4": null
  }
 ],
 "GET /settings": {
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-25T11:24:18.216Z",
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
  "updatedAt": "2026-12-25T11:24:19.609Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
 },
 "PUT /settings": {
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-25T11:24:18.216Z",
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
  "updatedAt": "2026-12-25T11:24:20.789Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
 },
 "GET /departments/all": [
  {
   "id": "6b2e52624edd106af3e744d2",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "rooms": [],
   "active": true,
   "hours": [],
   "createdAt": "2026-12-25T11:24:18.286Z",
   "updatedAt": "2026-12-25T11:24:18.286Z",
   "head": null,
   "staff": 2
  }
 ],
 "POST /departments": {
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "id": "6b2e52642fb226d026fa387c",
  "createdAt": "2026-12-25T11:24:20.836Z",
  "updatedAt": "2026-12-25T11:24:20.836Z"
 },
 "PATCH /departments/{id}": {
  "id": "6b2e52642fb226d026fa387c",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-25T11:24:20.836Z",
  "updatedAt": "2026-12-25T11:24:20.853Z",
  "extension": "204"
 },
 "GET /departments/{id}": {
  "id": "6b2e52642fb226d026fa387c",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-25T11:24:20.836Z",
  "updatedAt": "2026-12-25T11:24:20.853Z",
  "extension": "204",
  "head": null,
  "staff": [],
  "services": [],
  "wards": []
 },
 "POST /wards": {
  "code": "W9",
  "name": "Day care ward",
  "kind": "DAY_CARE",
  "floor": "Ground floor",
  "gender": "ANY",
  "dailyRatePaise": 150000,
  "active": true,
  "id": "6b2e52642fb226d026fa3881",
  "createdAt": "2026-12-25T11:24:20.951Z",
  "updatedAt": "2026-12-25T11:24:20.951Z",
  "beds": []
 },
 "POST /wards/{id}/beds": [
  {
   "id": "6b2e52642fb226d026fa3883",
   "number": "901",
   "status": "AVAILABLE"
  }
 ],
 "GET /wards": [
  {
   "id": "6b2e52624edd106af3e744ea",
   "departmentId": "6b2e52624edd106af3e744d6",
   "code": "ICU",
   "name": "Intensive care",
   "kind": "ICU",
   "floor": "First floor",
   "gender": "ANY",
   "dailyRatePaise": 900000,
   "active": true,
   "createdAt": "2026-12-25T11:24:18.303Z",
   "updatedAt": "2026-12-25T11:24:18.303Z",
   "beds": [
    {
     "id": "6b2e52624edd106af3e744eb",
     "number": "ICU-1",
     "status": "AVAILABLE"
    }
   ]
  }
 ],
 "POST /services": {
  "code": "ECG-1",
  "name": "ECG",
  "kind": "PROCEDURE",
  "pricePaise": 30000,
  "gstBps": 0,
  "active": true,
  "id": "6b2e52652fb226d026fa388a",
  "createdAt": "2026-12-25T11:24:21.078Z",
  "updatedAt": "2026-12-25T11:24:21.078Z"
 },
 "GET /services": {
  "items": [
   {
    "id": "6b2e52624edd106af3e744f7",
    "code": "ECG",
    "name": "ECG",
    "departmentId": "6b2e52624edd106af3e744d2",
    "kind": "PROCEDURE",
    "pricePaise": 30000,
    "gstBps": 0,
    "note": "Example price",
    "active": true,
    "createdAt": "2026-12-25T11:24:18.312Z",
    "updatedAt": "2026-12-25T11:24:18.312Z"
   }
  ],
  "total": 2
 },
 "POST /holidays": {
  "day": "2027-08-15",
  "name": "Independence Day",
  "id": "6b2e52652fb226d026fa388d",
  "createdAt": "2026-12-25T11:24:21.135Z",
  "updatedAt": "2026-12-25T11:24:21.135Z"
 },
 "GET /holidays": [
  {
   "id": "6b2e52652fb226d026fa388d",
   "day": "2027-08-15",
   "name": "Independence Day",
   "createdAt": "2026-12-25T11:24:21.135Z",
   "updatedAt": "2026-12-25T11:24:21.135Z"
  }
 ],
 "GET /messages/templates": [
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
 ],
 "GET /messages/setup": {
  "testSystem": true,
  "onlyTo": 0,
  "quietHours": "21-9",
  "channels": [
   {
    "channel": "EMAIL",
    "provider": "console",
    "sent": 0,
    "waiting": 3,
    "failed": 0,
    "skipped": 0
   }
  ]
 },
 "POST /messages/test": {
  "sent": true,
  "provider": "console",
  "providerId": null
 },
 "GET /messages": {
  "items": [
   {
    "id": "6b2e52642fb226d026fa387a",
    "event": "PATIENT_REGISTERED",
    "channel": "SMS",
    "to": "+9198...5678",
    "title": "Your patient number",
    "body": "Dear Anu Bose, you are registered at Sanjeevani Demo Hospital. Your patient number (UHID) is SDH26-000014. Please have it ready at every visit.",
    "status": "QUEUED",
    "attempts": 0,
    "sendAfter": "2026-12-25T11:24:20.735Z",
    "createdAt": "2026-12-25T11:24:20.735Z"
   }
  ],
  "total": 4
 },
 "POST /announcements/preview": {
  "people": 3,
  "channels": [
   {
    "channel": "IN_APP",
    "messages": 3
   }
  ],
  "waitsUntil": null
 },
 "POST /announcements": {
  "people": 3,
  "messages": 3,
  "waitsUntil": null
 },
 "GET /notifications": {
  "items": [
   {
    "id": "6b2e52652fb226d026fa3892",
    "event": "ANNOUNCEMENT",
    "title": "Fire drill",
    "body": "Fire drill today at 4 pm.",
    "createdAt": "2026-12-25T11:24:21.340Z",
    "read": false
   }
  ],
  "total": 2,
  "unread": 2
 },
 "GET /dashboard": {
  "from": "2026-11-30T18:30:00.000Z",
  "to": "2026-12-25T11:24:21.400Z",
  "patients": {
   "total": 14,
   "newToday": 3,
   "inPeriod": 14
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
    "patients": 8
   }
  ],
  "sources": [
   {
    "source": "FRONT_DESK",
    "patients": 12
   }
  ],
  "staff": 11,
  "departments": 10,
  "beds": {
   "total": 24,
   "available": 23,
   "occupied": 0,
   "cleaning": 1,
   "maintenance": 0
  }
 },
 "GET /server-logs": {
  "on": true,
  "days": [
   "2026-12-25"
  ],
  "items": [
   {
    "id": "0",
    "time": "2026-12-25T11:24:21.422Z",
    "level": "info",
    "area": "Request",
    "message": "GET /api/v1/dashboard 200 26 ms",
    "requestId": "8877ee52-1595-4ebb-b9b8-a394167e06d9",
    "userId": "6b2e52624edd106af3e744d0",
    "role": "SUPER_ADMIN",
    "method": "GET",
    "path": "/api/v1/dashboard",
    "status": 200,
    "ms": 26,
    "ip": "127.0.0.1"
   }
  ],
  "total": 64
 },
 "POST /staff": {
  "id": "6b2e52652fb226d026fa3896",
  "name": "Ritu Das",
  "email": "ritu@example.com",
  "role": "NURSE",
  "status": "ACTIVE"
 },
 "GET /staff": {
  "items": [
   {
    "id": "6b2e52624edd106af3e744ff",
    "role": "NURSE",
    "status": "ACTIVE",
    "name": "Mary Thomas",
    "email": "nurse@test.local",
    "departmentId": "6b2e52624edd106af3e744d2",
    "createdAt": "2026-12-25T11:24:18.513Z",
    "mfaOn": false
   }
  ],
  "total": 2
 },
 "GET /roles": {
  "roles": [
   {
    "id": "SUPER_ADMIN",
    "createdAt": "2026-12-25T11:24:18.194Z",
    "name": "Super admin",
    "permissions": [
     "patients.read",
     "patients.write",
     "patients.status",
     "clinical.read"
    ],
    "system": true,
    "updatedAt": "2026-12-25T11:24:19.588Z"
   }
  ],
  "permissions": [
   {
    "id": "patients.read",
    "createdAt": "2026-12-25T11:24:18.119Z",
    "description": "Find patients and see their personal details",
    "module": "Patients",
    "updatedAt": "2026-12-25T11:24:19.494Z"
   }
  ]
 },
 "GET /audit-logs": {
  "items": [
   {
    "id": "6b2e52642fb226d026fa3879",
    "actorId": "6b2e526470ae944ae25562a8",
    "actorRole": "PATIENT",
    "action": "patient.register",
    "patientId": "6b2e52642fb226d026fa3877",
    "data": {
     "uhid": "SDH26-000014",
     "source": "APP"
    },
    "ip": "127.0.0.1",
    "createdAt": "2026-12-25T11:24:20.732Z",
    "actor": "+919812345678",
    "uhid": "SDH26-000014"
   }
  ],
  "total": 8
 },
 "GET /me/sessions": [
  {
   "id": "6b2e52642fb226d026fa3859",
   "device": "curl/8.5.0",
   "ip": "127.0.0.1",
   "lastUsedAt": "2026-12-25T11:24:20.310Z",
   "createdAt": "2026-12-25T11:24:20.136Z",
   "current": true
  }
 ]
};
/** Bodies that work, for "Try it out". */
export const BODIES: Record<string, unknown> = {
 "POST /auth/staff/login": {
  "email": "owner@test.local",
  "password": "test-owner-password"
 },
 "POST /me/mfa/confirm": {
  "code": "$CODE"
 },
 "POST /auth/staff/mfa": {
  "mfaToken": "$MFA_TOKEN",
  "code": "$CODE"
 },
 "POST /auth/refresh": {
  "refreshToken": "$REFRESH"
 },
 "POST /auth/patient/code": {
  "mobile": "+919812345678"
 },
 "POST /auth/patient/login": {
  "mobile": "+919812345678",
  "code": "123456"
 },
 "POST /patients": {
  "name": "Sunita Bose",
  "gender": "FEMALE",
  "dateOfBirth": "1988-04-12",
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
  "consent": true,
  "consentMethod": "SIGNED_FORM"
 },
 "PATCH /patients/{id}": {
  "version": 0,
  "mobile": "+919812345678",
  "email": "sunita.bose@example.com"
 },
 "PUT /patients/{id}/care-team": {
  "userIds": [
   "$DOCTOR_ID"
  ]
 },
 "POST /patients/{id}/consents": {
  "purpose": "HEALTH_MESSAGES",
  "given": true,
  "method": "SIGNED_FORM",
  "givenBy": "Sunita Bose"
 },
 "PUT /patients/{id}/medical": {
  "version": 0,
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
  "notes": ""
 },
 "POST /patients/{id}/status": {
  "status": "ACTIVE",
  "reason": "Checked at the front desk"
 },
 "POST /my/patients/claim": {
  "uhid": "$UHID",
  "dateOfBirth": "1988-04-12",
  "relation": "Self"
 },
 "POST /my/patients": {
  "name": "Anu Bose",
  "gender": "FEMALE",
  "dateOfBirth": "2018-06-01",
  "relation": "Daughter",
  "consent": true
 },
 "PUT /settings": {
  "name": "Sanjeevani Demo Hospital",
  "uhidPrefix": "SDH",
  "consentNoticeVersion": "1",
  "address": "Demo address, Bengaluru 560001",
  "phone": "+91 80 0000 0000",
  "emergencyPhone": "+91 80 0000 0001"
 },
 "POST /departments": {
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor"
 },
 "PATCH /departments/{id}": {
  "extension": "204",
  "active": true
 },
 "POST /departments/{id}/staff": {
  "userId": "$DOCTOR_ID"
 },
 "POST /wards": {
  "code": "W9",
  "name": "Day care ward",
  "kind": "DAY_CARE",
  "dailyRatePaise": 150000,
  "floor": "Ground floor"
 },
 "POST /wards/{id}/beds": {
  "from": 901,
  "count": 3
 },
 "PATCH /beds/{id}": {
  "status": "CLEANING"
 },
 "PATCH /wards/{id}": {
  "dailyRatePaise": 160000
 },
 "POST /services": {
  "code": "ECG-1",
  "name": "ECG",
  "kind": "PROCEDURE",
  "pricePaise": 30000
 },
 "PATCH /services/{id}": {
  "pricePaise": 35000
 },
 "POST /holidays": {
  "day": "2027-08-15",
  "name": "Independence Day"
 },
 "PUT /messages/templates/{code}": {
  "channels": [
   "SMS",
   "EMAIL"
  ],
  "title": "Your patient number",
  "text": "Dear {{name}}, you are registered at {{hospital}}. Your patient number (UHID) is {{uhid}}.",
  "smsTemplateId": "",
  "whatsappTemplate": ""
 },
 "POST /messages/test": {
  "channel": "EMAIL",
  "to": "you@example.com"
 },
 "POST /announcements/preview": {
  "audience": "STAFF",
  "roles": [
   "DOCTOR",
   "NURSE"
  ],
  "channels": [
   "IN_APP",
   "EMAIL"
  ]
 },
 "POST /announcements": {
  "audience": "STAFF",
  "roles": [
   "DOCTOR",
   "NURSE"
  ],
  "channels": [
   "IN_APP"
  ],
  "title": "Fire drill",
  "message": "Fire drill today at 4 pm.",
  "key": "fire-drill-2026-12",
  "checked": true
 },
 "POST /notifications/read": {},
 "POST /staff": {
  "name": "Ritu Das",
  "email": "ritu@example.com",
  "role": "NURSE",
  "password": "a first long password",
  "departmentId": "$DEPARTMENT",
  "mobile": "+919812345670"
 },
 "PATCH /staff/{id}": {
  "status": "ACTIVE",
  "name": "Ritu Das"
 },
 "POST /staff/{id}/password": {
  "password": "another long password"
 },
 "PUT /roles/{code}": {
  "permissions": [
   "patients.read",
   "lab.read",
   "lab.write"
  ]
 },
 "POST /me/password": {
  "current": "test-staff-password",
  "next": "my new long password"
 }
};
