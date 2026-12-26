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
  "brandColor": "#0f6b66",
  "logo": null,
  "holidays": []
 },
 "GET /departments": [
  {
   "id": "6b2ff86c0dbdebe5e4d9a780",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "hours": []
  }
 ],
 "POST /auth/staff/login": {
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
 },
 "GET /me": {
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
 },
 "POST /me/mfa/start": {
  "secret": "H5RUR2BFSMANXFNOIF6RG5KWRSJCTB3F",
  "uri": "otpauth://totp/Hospital%..."
 },
 "POST /me/mfa/confirm": {
  "recoveryCodes": [
   "cc9005d4f9",
   "dd4374226a",
   "69f4e1df6c",
   "c46b823570"
  ]
 },
 "POST /auth/staff/mfa": {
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
 },
 "POST /auth/refresh": {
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
 },
 "POST /auth/patient/code": {
  "sent": true,
  "expiresInSeconds": 300
 },
 "POST /auth/patient/login": {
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
  "registeredBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "source": "FRONT_DESK",
  "id": "6b2ff86e7ed49a9fe373f523",
  "createdAt": "2026-12-26T17:25:02.643Z",
  "updatedAt": "2026-12-26T17:25:02.643Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /patients": {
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
 },
 "GET /patients/{id}": {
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
 },
 "PATCH /patients/{id}": {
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
 },
 "GET /staff/clinical": [
  {
   "id": "6b2ff86c0dbdebe5e4d9a7aa",
   "role": "DOCTOR",
   "name": "Dr Arjun Iyer"
  }
 ],
 "POST /patients/{id}/consents": {
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "purpose": "HEALTH_MESSAGES",
  "given": true,
  "noticeVersion": "1",
  "method": "SIGNED_FORM",
  "givenBy": "Sunita Bose",
  "recordedBy": "6b2ff86c0dbdebe5e4d9a7ac",
  "id": "6b2ff86e7ed49a9fe373f52d",
  "createdAt": "2026-12-26T17:25:02.826Z"
 },
 "PUT /patients/{id}/medical": {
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
 },
 "GET /patients/{id}/medical": {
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
 },
 "GET /patients/{id}/access-log": {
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
 },
 "POST /my/patients/claim": {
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
 },
 "POST /my/patients": {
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
 },
 "GET /my/patients": [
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
 ],
 "GET /settings": {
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
 },
 "PUT /settings": {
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
 },
 "GET /departments/all": [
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
 ],
 "POST /departments": {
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
 },
 "PATCH /departments/{id}": {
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
 },
 "GET /doctors": [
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
 ],
 "GET /doctors/all": [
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
 ],
 "GET /doctors/{id}/slots": [
  {
   "startsAt": "2026-12-29T03:30:00.000Z",
   "room": "104",
   "free": true
  }
 ],
 "POST /doctors": {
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
 },
 "POST /doctors/{id}/leaves": {
  "appointments": []
 },
 "POST /appointments": {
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
 },
 "POST /appointments/{id}/move": {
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
 },
 "GET /appointments": {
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
 },
 "POST /appointments/walk-in": {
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
 },
 "GET /queue/display": [
  {
   "doctor": "Dr Arjun Iyer",
   "department": "Cardiology",
   "room": "104",
   "now": null,
   "next": [
    1
   ]
  }
 ],
 "POST /appointments/{id}/start": {
  "encounterId": "6b2ff86f7ed49a9fe373f55b"
 },
 "POST /appointments/{id}/check-in": {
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
 },
 "POST /encounters/{id}/vitals": {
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
 },
 "POST /encounters/{id}/notes": {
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
 },
 "PUT /records/{recordId}": {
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
 },
 "GET /records/{recordId}": [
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
 ],
 "POST /encounters/{id}/prescriptions": {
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
 },
 "GET /encounters/{id}": {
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
 },
 "GET /patients/{id}/encounters": [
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
 ],
 "POST /emergency": {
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
 },
 "GET /emergency": [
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
 ],
 "POST /admissions": {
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
 },
 "GET /admissions": {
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
 },
 "GET /admissions/{id}": {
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
 },
 "POST /admissions/{id}/move": {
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
 },
 "POST /encounters/{id}/nursing": {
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
 },
 "POST /admissions/{id}/discharge": {
  "balancePaise": 900000
 },
 "POST /my/appointments": {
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
 },
 "GET /my/appointments": [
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
 ],
 "GET /my/records/{patientId}": {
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
 },
 "GET /lab/tests": [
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
 ],
 "POST /lab/tests": {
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
 },
 "POST /lab/orders": {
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
 },
 "GET /lab/orders": {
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
 },
 "PUT /lab/orders/{id}/results/{testId}": {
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
 },
 "GET /lab/critical": [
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
 ],
 "GET /lab/orders/{id}": {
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
 },
 "GET /lab/orders/{id}/pdf": {
  "file": "report.pdf"
 },
 "GET /lab/patients/{id}/results": [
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
 ],
 "GET /medicines/names": [
  {
   "id": "6b2ff86c0dbdebe5e4d9a7e1",
   "name": "Amlodipine",
   "form": "tablet",
   "strength": "5 mg",
   "label": "Amlodipine 5 mg tablet"
  }
 ],
 "GET /medicines": {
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
 },
 "POST /medicines": {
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
 },
 "POST /vendors": {
  "name": "City Pharma Distributors",
  "contact": "Mr Example",
  "mobile": "+918000000098",
  "paymentDays": 30,
  "active": true,
  "id": "6b2ff8717ed49a9fe373f5bb",
  "createdAt": "2026-12-26T17:25:05.551Z",
  "updatedAt": "2026-12-26T17:25:05.551Z"
 },
 "GET /vendors": [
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
 ],
 "POST /purchase-orders": {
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
 },
 "GET /purchase-orders": {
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
 },
 "GET /medicines/{id}": {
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
 },
 "GET /pharmacy/queue": {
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
 },
 "POST /pharmacy/sales": {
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
 },
 "GET /billing/services": [
  {
   "id": "6b2ff86c0dbdebe5e4d9a7a3",
   "code": "CONS-CARD",
   "name": "Consultation, cardiology",
   "kind": "CONSULTATION",
   "pricePaise": 80000,
   "gstBps": 0
  }
 ],
 "POST /billing/items": {
  "added": true
 },
 "GET /billing/patients/{id}": {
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
 },
 "POST /payments": {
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
 },
 "POST /invoices": {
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
 },
 "GET /invoices": {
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
 },
 "GET /invoices/{id}": {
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
 },
 "GET /invoices/{id}/pdf": {
  "file": "invoice.pdf"
 },
 "POST /refunds": {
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
 },
 "GET /refunds": {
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
 },
 "POST /refunds/{id}/decide": {
  "status": "PAID"
 },
 "GET /my/billing": {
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
 },
 "GET /my/billing/invoices/{id}/pdf": {
  "file": "invoice.pdf"
 },
 "POST /my/billing/payments": {
  "id": "6b2ff8727ed49a9fe373f5e0",
  "gateway": "MOCK",
  "amountPaise": 160000,
  "checkout": {
   "test": true
  }
 },
 "POST /my/billing/payments/{id}/verify": {
  "status": "PAID",
  "receiptNumber": "RC26-000003"
 },
 "GET /my/results/{patientId}": [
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
 ],
 "GET /my/results/orders/{id}/pdf": {
  "file": "report.pdf"
 },
 "POST /claims": {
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
 },
 "GET /claims": {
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
 },
 "POST /operations": {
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
 },
 "GET /operations": {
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
 },
 "POST /ambulances": {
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
 },
 "POST /ambulance-trips": {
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
 },
 "GET /ambulances": [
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
 ],
 "POST /ambulance-trips/{id}/step": {
  "farePaise": 101250,
  "charged": false
 },
 "GET /ambulance-trips": {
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
 },
 "GET /employees": [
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
 ],
 "POST /employees": {
  "employeeNumber": "EMP26-000007",
  "name": "Ravi Kumar",
  "designation": "Electrician",
  "joinedOn": "2026-03-31T18:30:00.000Z",
  "kind": "CONTRACT",
  "id": "6b2ff8737ed49a9fe373f60c",
  "createdAt": "2026-12-26T17:25:07.177Z",
  "updatedAt": "2026-12-26T17:25:07.177Z"
 },
 "GET /attendance": [
  {
   "employeeId": "6b2ff8737ed49a9fe373f60c",
   "days": {
    "2026-12-26": "PRESENT"
   },
   "totals": {
    "PRESENT": 1
   }
  }
 ],
 "POST /me/leaves": {
  "employeeId": "6b2ff86c0dbdebe5e4d9a7ed",
  "kind": "CASUAL",
  "from": "2027-01-14T18:30:00.000Z",
  "to": "2027-01-15T18:30:00.000Z",
  "reason": "Family",
  "status": "REQUESTED",
  "id": "6b2ff8737ed49a9fe373f610",
  "createdAt": "2026-12-26T17:25:07.268Z",
  "updatedAt": "2026-12-26T17:25:07.268Z"
 },
 "GET /me/leaves": [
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
 ],
 "GET /leaves": {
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
 },
 "POST /expenses": {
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
 },
 "GET /places/states": [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam"
 ],
 "GET /places/cities": [
  {
   "city": "Aldona",
   "also": []
  }
 ],
 "GET /places/pincodes": [
  {
   "code": "580020",
   "area": "Hubballi, Hubballi Sarafkatta, Hubballi Tabibland"
  }
 ],
 "GET /expenses": {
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
 },
 "GET /finance": {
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
 },
 "GET /performance": {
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
 },
 "GET /alerts": {
  "lowStock": 1,
  "expiring": 1,
  "labOpen": 1,
  "refundsToDecide": 0,
  "newFeedback": 0,
  "ambulancePapers": 1,
  "ambulanceWaiting": 0,
  "backupLate": 0,
  "appointmentsToday": 3
 },
 "GET /reports/csv": {
  "file": "payments.csv"
 },
 "POST /my/feedback": {
  "patientId": "6b2ff86e7ed49a9fe373f523",
  "rating": 5,
  "comment": "Very kind staff",
  "status": "NEW",
  "id": "6b2ff8737ed49a9fe373f616",
  "createdAt": "2026-12-26T17:25:07.581Z",
  "updatedAt": "2026-12-26T17:25:07.581Z"
 },
 "GET /feedback": {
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
 },
 "GET /my/feedback": [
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
 ],
 "POST /website/pages": {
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
 },
 "GET /website/pages": [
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
 ],
 "GET /website": [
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
 ],
 "GET /duties": [
  {
   "id": "6b2ff873d6ba98bb5dbc75e5",
   "employeeId": "6b2ff8737ed49a9fe373f60c",
   "day": "2026-12-27",
   "shift": "NIGHT"
  }
 ],
 "GET /me/duty": [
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
 ],
 "POST /payments/reconcile": {
  "checked": 0,
  "found": 0,
  "failed": 0
 },
 "GET /my/patients/{id}/consents": [
  {
   "purpose": "HEALTH_MESSAGES",
   "given": true,
   "at": "2026-12-26T17:25:02.826Z",
   "noticeVersion": "1"
  }
 ],
 "POST /my/patients/{id}/consents": [
  {
   "purpose": "HEALTH_MESSAGES",
   "given": true,
   "at": "2026-12-26T17:25:07.885Z",
   "noticeVersion": "1"
  }
 ],
 "GET /my/patients/{id}/access": [
  {
   "name": "Dr Arjun Iyer",
   "role": "DOCTOR",
   "roleName": "Doctor",
   "emergency": false,
   "at": "2026-12-26T17:25:03.991Z"
  }
 ],
 "GET /departments/{id}": {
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
 },
 "POST /wards": {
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
 },
 "POST /wards/{id}/beds": [
  {
   "id": "6b2ff8747ed49a9fe373f624",
   "number": "901",
   "status": "AVAILABLE"
  }
 ],
 "GET /wards": [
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
 ],
 "POST /services": {
  "code": "ECG-1",
  "name": "ECG",
  "kind": "PROCEDURE",
  "pricePaise": 30000,
  "gstBps": 0,
  "active": true,
  "id": "6b2ff8747ed49a9fe373f62b",
  "createdAt": "2026-12-26T17:25:08.138Z",
  "updatedAt": "2026-12-26T17:25:08.138Z"
 },
 "GET /services": {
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
 },
 "POST /holidays": {
  "day": "2027-08-15",
  "name": "Independence Day",
  "id": "6b2ff8747ed49a9fe373f62e",
  "createdAt": "2026-12-26T17:25:08.198Z",
  "updatedAt": "2026-12-26T17:25:08.198Z"
 },
 "GET /holidays": [
  {
   "id": "6b2ff8747ed49a9fe373f62e",
   "day": "2027-08-15",
   "name": "Independence Day",
   "createdAt": "2026-12-26T17:25:08.198Z",
   "updatedAt": "2026-12-26T17:25:08.198Z"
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
    "sent": 8,
    "waiting": 0,
    "failed": 0,
    "skipped": 3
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
 },
 "POST /announcements/preview": {
  "people": 4,
  "channels": [
   {
    "channel": "IN_APP",
    "messages": 4
   }
  ],
  "waitsUntil": null
 },
 "POST /announcements": {
  "people": 4,
  "messages": 4,
  "waitsUntil": null
 },
 "GET /notifications": {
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
 },
 "GET /dashboard": {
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
 },
 "GET /server-logs": {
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
 },
 "POST /staff": {
  "id": "6b2ff8747ed49a9fe373f638",
  "name": "Ritu Das",
  "email": "ritu@example.com",
  "role": "NURSE",
  "status": "ACTIVE"
 },
 "GET /staff": {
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
 },
 "GET /roles": {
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
 },
 "POST /roles": {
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
 },
 "GET /me/roles": [
  {
   "id": "SUPER_ADMIN",
   "name": "Super admin",
   "worksAs": "OTHER"
  }
 ],
 "GET /me/attendance": {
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
 },
 "POST /me/attendance/in": {
  "day": "2026-12-26",
  "shift": "GENERAL",
  "checkedIn": true,
  "at": "2026-12-26T17:25:09.046Z",
  "lateMinutes": 835,
  "workedMinutes": 0
 },
 "POST /me/attendance/corrections": {
  "employeeId": "6b2ff86c0dbdebe5e4d9a7ed",
  "day": "2026-12-25",
  "inAt": "2026-12-25T03:30:00.000Z",
  "outAt": "2026-12-25T12:30:00.000Z",
  "reason": "Forgot to check in",
  "status": "REQUESTED",
  "id": "6b2ff8757ed49a9fe373f648",
  "createdAt": "2026-12-26T17:25:09.076Z",
  "updatedAt": "2026-12-26T17:25:09.076Z"
 },
 "GET /attendance/corrections": [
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
 ],
 "POST /attendance/punch": {
  "day": "2026-12-26",
  "shift": "GENERAL",
  "checkedIn": true,
  "at": "2026-12-26T17:25:09.199Z",
  "lateMinutes": 835,
  "workedMinutes": 0
 },
 "GET /attendance/day": {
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
 },
 "GET /attendance/register": {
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
 },
 "GET /attendance/csv": {
  "file": "attendance.csv"
 },
 "GET /attendance/settings": {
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
 },
 "GET /payment-gateways": [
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
 ],
 "POST /payment-gateways/{code}/check": {
  "ok": false,
  "error": "No keys are entered yet"
 },
 "POST /backups": {
  "id": "6b2ff8757ed49a9fe373f650"
 },
 "GET /backups": {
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
 },
 "POST /backups/{name}/check": {
  "at": "2026-12-26T17:25:11.969Z",
  "records": 15861,
  "patients": 16
 },
 "GET /backups/{name}/file": {
  "file": "backup.hmsbackup"
 },
 "GET /audit-logs": {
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
 },
 "GET /me/sessions": [
  {
   "id": "6b2ff86e7ed49a9fe373f518",
   "device": "curl/8.5.0",
   "ip": "127.0.0.1",
   "lastUsedAt": "2026-12-26T17:25:02.551Z",
   "createdAt": "2026-12-26T17:25:02.363Z",
   "current": true
  }
 ],
 "POST /me/attendance/out": {
  "day": "2026-12-26",
  "shift": "GENERAL",
  "checkedIn": false,
  "at": "2026-12-26T17:26:10.100Z",
  "lateMinutes": 835,
  "workedMinutes": 1
 },
 "POST /backups/{name}/restore": {
  "id": "6b2ff8b27ed49a9fe373f65b"
 }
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
 "PUT /settings/logo": {
  "image": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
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
 "POST /doctors": {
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
 },
 "PATCH /doctors/{id}": {
  "consultationFeePaise": 65000
 },
 "POST /doctors/{id}/leaves": {
  "from": "2027-01-05",
  "to": "2027-01-07",
  "reason": "Conference"
 },
 "POST /appointments": {
  "patientId": "$PATIENT",
  "doctorId": "$DOCTOR_PROFILE",
  "startsAt": "$TIME",
  "kind": "NEW",
  "reason": "Short of breath on stairs"
 },
 "POST /appointments/{id}/move": {
  "startsAt": "$TIME_2"
 },
 "POST /appointments/{id}/cancel": {
  "reason": "The patient is travelling"
 },
 "POST /appointments/walk-in": {
  "patientId": "$PATIENT",
  "doctorId": "$DOCTOR_PROFILE",
  "reason": "Cough"
 },
 "POST /encounters/{id}/vitals": {
  "systolic": 150,
  "diastolic": 95,
  "pulse": 88,
  "temperatureC": 37.1,
  "spo2": 97
 },
 "POST /encounters/{id}/notes": {
  "kind": "CONSULTATION",
  "text": {
   "complaint": "Cough for three days",
   "examination": "Chest clear",
   "advice": "Drink enough, rest"
  },
  "diagnoses": [
   {
    "name": "Common cold",
    "code": "J00",
    "certainty": "CONFIRMED"
   }
  ]
 },
 "PUT /records/{recordId}": {
  "version": 1,
  "changeReason": "Typing mistake",
  "text": {
   "complaint": "Dry cough for three days",
   "examination": "Chest clear",
   "advice": "Drink enough, rest"
  }
 },
 "POST /encounters/{id}/prescriptions": {
  "items": [
   {
    "name": "Paracetamol 500 mg",
    "dose": "1 tablet",
    "frequency": "When needed",
    "days": 3,
    "instructions": "At most 3 a day"
   }
  ]
 },
 "POST /encounters/{id}/finish": {
  "followUpOn": "2027-01-09"
 },
 "POST /emergency": {
  "triage": "RED",
  "complaint": "Road accident",
  "gender": "MALE",
  "ageYears": 35
 },
 "PATCH /emergency/{id}": {
  "triage": "ORANGE",
  "doctorId": "$DOCTOR_PROFILE"
 },
 "POST /admissions": {
  "patientId": "$CASE_PATIENT",
  "doctorId": "$DOCTOR_PROFILE",
  "bedId": "$BED_A",
  "reason": "Observation after an accident",
  "emergencyId": "$CASE"
 },
 "POST /admissions/{id}/move": {
  "bedId": "$BED_B",
  "reason": "Quieter room"
 },
 "POST /encounters/{id}/nursing": {
  "kind": "NURSING_NOTE",
  "body": "Slept well"
 },
 "POST /admissions/{id}/discharge": {
  "kind": "RECOVERED"
 },
 "POST /emergency/{id}/finish": {
  "outcome": "LEFT"
 },
 "POST /my/appointments": {
  "patientId": "$MY",
  "doctorId": "$DOCTOR_PROFILE",
  "startsAt": "$TIME_3",
  "reason": "Follow-up"
 },
 "POST /lab/tests": {
  "code": "TSH",
  "name": "Thyroid, TSH",
  "section": "BIOCHEMISTRY",
  "sample": "Blood, red tube",
  "pricePaise": 40000,
  "hoursToReport": 24,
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
  ]
 },
 "PATCH /lab/tests/{id}": {
  "pricePaise": 42000
 },
 "POST /lab/orders": {
  "encounterId": "$OPEN_VISIT",
  "testIds": [
   "$TEST",
   "$XRAY"
  ],
  "priority": "URGENT"
 },
 "POST /lab/orders/{id}/reject": {
  "reason": "Clotted"
 },
 "PUT /lab/orders/{id}/results/{testId}": {
  "values": [
   {
    "code": "HB",
    "value": "6.4"
   },
   {
    "code": "WBC",
    "value": "8.2"
   },
   {
    "code": "PLT",
    "value": "240"
   }
  ]
 },
 "POST /lab/orders/{id}/cancel": {
  "reason": "Not needed any more"
 },
 "POST /medicines": {
  "code": "CETI10",
  "name": "Cetirizine",
  "generic": "Cetirizine",
  "form": "tablet",
  "strength": "10 mg",
  "schedule": "NONE",
  "gstBps": 500,
  "reorderLevel": 50
 },
 "PATCH /medicines/{id}": {
  "rack": "B4"
 },
 "POST /vendors": {
  "name": "City Pharma Distributors",
  "contact": "Mr Example",
  "mobile": "+918000000098"
 },
 "PATCH /vendors/{id}": {
  "name": "City Pharma Distributors",
  "contact": "Order desk"
 },
 "POST /purchase-orders": {
  "vendorId": "$VENDOR",
  "items": [
   {
    "medicineId": "$NEW_MEDICINE",
    "quantity": 500,
    "costPaise": 90
   }
  ],
  "expectedOn": "2026-12-31"
 },
 "POST /purchase-orders/{id}/receive": {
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
 },
 "POST /stock/adjust": {
  "batchId": "$BATCH",
  "change": -10,
  "kind": "DAMAGED",
  "reason": "Box fell into water"
 },
 "POST /pharmacy/sales": {
  "prescriptionId": "$RX",
  "items": [
   {
    "medicineId": "$MEDICINE",
    "line": 0,
    "quantity": 6
   }
  ]
 },
 "POST /billing/items": {
  "patientId": "$CASE_PATIENT",
  "serviceId": "$SERVICE_ANY",
  "quantity": 1
 },
 "POST /billing/items/{id}/discount": {
  "discountPaise": 5000,
  "reason": "Senior citizen"
 },
 "POST /billing/items/{id}/cancel": {
  "reason": "Entered twice"
 },
 "POST /payments": {
  "patientId": "$CASE_PATIENT",
  "method": "UPI",
  "amountPaise": 50000,
  "reference": "UPI 4401",
  "key": "desk-1-000001"
 },
 "POST /invoices": {
  "patientId": "$CASE_PATIENT"
 },
 "POST /refunds": {
  "paymentId": "$PAYMENT",
  "amountPaise": 1000,
  "reason": "Charged too much"
 },
 "POST /refunds/{id}/decide": {
  "decision": "APPROVE"
 },
 "POST /my/billing/payments": {
  "invoiceId": "$MY_INVOICE",
  "gateway": "MOCK"
 },
 "POST /my/billing/payments/{id}/verify": {
  "signature": "mock"
 },
 "POST /claims": {
  "patientId": "$MY",
  "insurer": "Example Insurance",
  "policyNumber": "POL-778",
  "kind": "CASHLESS"
 },
 "POST /claims/{id}/step": {
  "status": "SUBMITTED",
  "amountPaise": 30000,
  "invoiceId": "$I3"
 },
 "POST /invoices/{id}/cancel": {
  "reason": "Wrong service"
 },
 "POST /operations": {
  "patientId": "$CASE_PATIENT",
  "theatre": "OT 1",
  "procedure": "Repair of a small wound",
  "surgeonId": "$DOCTOR_PROFILE",
  "startsAt": "2026-12-26T18:00:00.000Z",
  "minutes": 60
 },
 "POST /operations/{id}/check": {
  "step": "Consent signed"
 },
 "POST /operations/{id}/step": {
  "status": "POSTPONED"
 },
 "POST /ambulances": {
  "plate": "KA05MH2020",
  "name": "Ambulance 3",
  "kind": "BASIC",
  "driver": "Ganesh Rao",
  "driverMobile": "+919812300011",
  "baseFarePaise": 90000,
  "freeKm": 10,
  "perKmPaise": 2500,
  "insuranceUntil": "2027-07-14"
 },
 "PATCH /ambulances/{id}": {
  "equipment": "Oxygen, stretcher",
  "fitnessUntil": "2027-03-26"
 },
 "POST /ambulance-trips": {
  "kind": "PICKUP",
  "urgent": true,
  "callerName": "Ravi Rao",
  "callerMobile": "+919812300012",
  "patientName": "Father of the caller",
  "pickup": "12 Example Street, near the temple",
  "destination": "Emergency",
  "reason": "Chest pain"
 },
 "POST /ambulance-trips/{id}/assign": {
  "ambulanceId": "$AMBULANCE",
  "attendant": "Mary Thomas"
 },
 "POST /ambulance-trips/{id}/step": {
  "status": "COMPLETED",
  "km": 14.5
 },
 "POST /ambulance-trips/{id}/patient": {
  "patientId": "$CASE_PATIENT"
 },
 "POST /employees": {
  "name": "Ravi Kumar",
  "designation": "Electrician",
  "kind": "CONTRACT",
  "joinedOn": "2026-04-01"
 },
 "PATCH /employees/{id}": {
  "name": "Ravi Kumar",
  "designation": "Senior electrician",
  "kind": "CONTRACT"
 },
 "PUT /attendance": {
  "day": "2026-12-26",
  "marks": [
   {
    "employeeId": "$EMPLOYEE",
    "status": "PRESENT",
    "shift": "MORNING"
   }
  ]
 },
 "POST /me/leaves": {
  "kind": "CASUAL",
  "from": "2027-01-15",
  "to": "2027-01-16",
  "reason": "Family"
 },
 "POST /leaves/{id}/decide": {
  "status": "APPROVED"
 },
 "POST /expenses": {
  "category": "Electricity",
  "description": "Bill of the last month",
  "amountPaise": 8450000,
  "paidOn": "2026-12-26",
  "method": "BANK"
 },
 "POST /expenses/{id}/decide": {
  "status": "APPROVED"
 },
 "POST /my/feedback": {
  "patientId": "$MY",
  "rating": 5,
  "comment": "Very kind staff"
 },
 "POST /feedback/{id}": {
  "status": "CLOSED",
  "reply": "Thank you very much"
 },
 "POST /website/pages": {
  "kind": "PACKAGE",
  "title": "Kidney check",
  "summary": "Kidney function, urine test and a talk with a doctor.",
  "body": "Please come without breakfast.\n\n- Blood sugar\n- Kidney function",
  "pricePaise": 120000,
  "published": true
 },
 "PATCH /website/pages/{id}": {
  "pricePaise": 110000
 },
 "PUT /duties": {
  "duties": [
   {
    "employeeId": "$EMPLOYEE",
    "day": "2026-12-27",
    "shift": "NIGHT"
   }
  ]
 },
 "PUT /me/push": {
  "token": "token-from-firebase"
 },
 "POST /my/patients/{id}/consents": {
  "purpose": "HEALTH_MESSAGES",
  "given": true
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
  ],
  "off": []
 },
 "POST /roles": {
  "name": "Head nurse",
  "description": "Leads a ward",
  "copyFrom": "NURSE"
 },
 "PATCH /roles/{code}": {
  "name": "Ward sister",
  "needsMfa": false
 },
 "POST /me/attendance/corrections": {
  "day": "2026-12-25",
  "in": "09:00",
  "out": "18:00",
  "reason": "Forgot to check in"
 },
 "POST /attendance/corrections/{id}/decide": {
  "status": "APPROVED"
 },
 "PUT /attendance/entry": {
  "employeeId": "$EMPLOYEE",
  "day": "2026-12-25",
  "shift": "NIGHT",
  "in": "21:00",
  "out": "07:00",
  "note": "From the paper list"
 },
 "POST /attendance/punch": {
  "employeeId": "$EMPLOYEE",
  "direction": "IN"
 },
 "PUT /attendance/settings": {
  "selfService": true,
  "graceMinutes": 10,
  "halfDayMinutes": 240,
  "autoAbsent": false,
  "weeklyOff": [
   "0"
  ],
  "networks": [],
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
  }
 },
 "PUT /payment-gateways/{code}": {
  "enabled": true,
  "name": "Test payment, no money"
 },
 "PUT /backups/settings": {
  "enabled": true,
  "fromHour": 2,
  "toHour": 4,
  "keepDays": 14,
  "catchUp": false
 },
 "POST /me/password": {
  "current": "test-staff-password",
  "next": "my new long password"
 },
 "POST /backups/{name}/restore": {
  "password": "test-owner-password"
 }
};
