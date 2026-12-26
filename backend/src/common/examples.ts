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
   "id": "6b2fe5bec7d01a28fba2ce7d",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "hours": []
  }
 ],
 "POST /auth/staff/login": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2fe5c17b18a255bca38490...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2fe5bec7d01a28fba2ce7b",
   "role": "SUPER_ADMIN",
   "name": "Hospital owner",
   "email": "owner@test.local",
   "mobile": null
  }
 },
 "GET /me": {
  "id": "6b2fe5bfc7d01a28fba2cea9",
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
  "secret": "S57EOV5MWLDSMQ7SZPWYDAKR7CPIFLZQ",
  "uri": "otpauth://totp/Hospital%..."
 },
 "POST /me/mfa/confirm": {
  "recoveryCodes": [
   "b3e41ad6ff",
   "6640839405",
   "9fddc01b8d",
   "88239b05b8"
  ]
 },
 "POST /auth/staff/mfa": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2fe5c17b18a255bca38499...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2fe5bec7d01a28fba2ce7b",
   "role": "SUPER_ADMIN",
   "name": "Hospital owner",
   "email": "owner@test.local",
   "mobile": null
  }
 },
 "POST /auth/refresh": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2fe5c17b18a255bca38494...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2fe5bfc7d01a28fba2cea9",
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
  "refreshToken": "6b2fe5c17b18a255bca3849d...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2fe5c135383522353d6b8c",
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
  "registeredBy": "6b2fe5bfc7d01a28fba2cea9",
  "source": "FRONT_DESK",
  "id": "6b2fe5c17b18a255bca3849f",
  "createdAt": "2026-12-26T16:05:21.588Z",
  "updatedAt": "2026-12-26T16:05:21.588Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /patients": {
  "items": [
   {
    "id": "6b2fe5c17b18a255bca3849f",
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
    "createdAt": "2026-12-26T16:05:21.588Z"
   }
  ],
  "total": 1
 },
 "GET /patients/{id}": {
  "id": "6b2fe5c17b18a255bca3849f",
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
  "registeredBy": "6b2fe5bfc7d01a28fba2cea9",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-26T16:05:21.588Z",
  "updatedAt": "2026-12-26T16:05:21.588Z",
  "version": 0,
  "abhaLast4": null,
  "consents": [
   {
    "id": "6b2fe5c17b18a255bca384a0",
    "patientId": "6b2fe5c17b18a255bca3849f",
    "purpose": "TREATMENT",
    "given": true,
    "noticeVersion": "1",
    "method": "SIGNED_FORM",
    "givenBy": "Sunita Bose",
    "recordedBy": "6b2fe5bfc7d01a28fba2cea9",
    "createdAt": "2026-12-26T16:05:21.590Z"
   }
  ],
  "mayOpenMedical": false
 },
 "PATCH /patients/{id}": {
  "id": "6b2fe5c17b18a255bca3849f",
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
  "registeredBy": "6b2fe5bfc7d01a28fba2cea9",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-26T16:05:21.588Z",
  "updatedAt": "2026-12-26T16:05:21.672Z",
  "version": 1,
  "abhaLast4": null
 },
 "GET /staff/clinical": [
  {
   "id": "6b2fe5bec7d01a28fba2cea7",
   "role": "DOCTOR",
   "name": "Dr Arjun Iyer"
  }
 ],
 "POST /patients/{id}/consents": {
  "patientId": "6b2fe5c17b18a255bca3849f",
  "purpose": "HEALTH_MESSAGES",
  "given": true,
  "noticeVersion": "1",
  "method": "SIGNED_FORM",
  "givenBy": "Sunita Bose",
  "recordedBy": "6b2fe5bfc7d01a28fba2cea9",
  "id": "6b2fe5c17b18a255bca384a9",
  "createdAt": "2026-12-26T16:05:21.778Z"
 },
 "PUT /patients/{id}/medical": {
  "patientId": "6b2fe5c17b18a255bca3849f",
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
  "authorId": "6b2fe5bec7d01a28fba2cea7",
  "id": "6b2fe5c17b18a255bca384ab",
  "createdAt": "2026-12-26T16:05:21.804Z",
  "author": "Dr Arjun Iyer"
 },
 "GET /patients/{id}/medical": {
  "current": {
   "id": "6b2fe5c17b18a255bca384ab",
   "patientId": "6b2fe5c17b18a255bca3849f",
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
   "authorId": "6b2fe5bec7d01a28fba2cea7",
   "createdAt": "2026-12-26T16:05:21.804Z",
   "author": "Dr Arjun Iyer"
  },
  "earlier": []
 },
 "GET /patients/{id}/access-log": {
  "items": [
   {
    "id": "6b2fe5c17b18a255bca384ae",
    "actorId": "6b2fe5bec7d01a28fba2ce7b",
    "actorRole": "SUPER_ADMIN",
    "action": "patient.status",
    "patientId": "6b2fe5c17b18a255bca3849f",
    "data": {
     "status": "ACTIVE",
     "reason": "Checked at the front desk"
    },
    "ip": "127.0.0.1",
    "createdAt": "2026-12-26T16:05:21.853Z",
    "actor": "Hospital owner"
   }
  ],
  "total": 8
 },
 "POST /my/patients/claim": {
  "id": "6b2fe5c17b18a255bca3849f",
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
   "6b2fe5bec7d01a28fba2cea7"
  ],
  "status": "ACTIVE",
  "registeredBy": "6b2fe5bfc7d01a28fba2cea9",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-26T16:05:21.588Z",
  "updatedAt": "2026-12-26T16:05:21.913Z",
  "statusReason": "Checked at the front desk",
  "accountId": "6b2fe5c135383522353d6b8c",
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
  "accountId": "6b2fe5c135383522353d6b8c",
  "relation": "Daughter",
  "careTeam": [],
  "status": "ACTIVE",
  "registeredBy": "6b2fe5c135383522353d6b8c",
  "source": "APP",
  "id": "6b2fe5c17b18a255bca384b2",
  "createdAt": "2026-12-26T16:05:21.952Z",
  "updatedAt": "2026-12-26T16:05:21.952Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /my/patients": [
  {
   "id": "6b2fe5c17b18a255bca3849f",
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
   "createdAt": "2026-12-26T16:05:21.588Z",
   "updatedAt": "2026-12-26T16:05:21.913Z",
   "accountId": "6b2fe5c135383522353d6b8c",
   "relation": "Self",
   "version": 2,
   "abhaLast4": null
  }
 ],
 "GET /settings": {
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-26T16:05:18.791Z",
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
  "updatedAt": "2026-12-26T16:05:20.667Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
 },
 "PUT /settings": {
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-26T16:05:18.791Z",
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
  "updatedAt": "2026-12-26T16:05:22.021Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
 },
 "GET /departments/all": [
  {
   "id": "6b2fe5bec7d01a28fba2ce7d",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "rooms": [],
   "active": true,
   "hours": [],
   "createdAt": "2026-12-26T16:05:18.850Z",
   "updatedAt": "2026-12-26T16:05:18.850Z",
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
  "id": "6b2fe5c27b18a255bca384b9",
  "createdAt": "2026-12-26T16:05:22.126Z",
  "updatedAt": "2026-12-26T16:05:22.126Z"
 },
 "PATCH /departments/{id}": {
  "id": "6b2fe5c27b18a255bca384b9",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-26T16:05:22.126Z",
  "updatedAt": "2026-12-26T16:05:22.157Z",
  "extension": "204"
 },
 "GET /doctors": [
  {
   "id": "6b2fe5bfc7d01a28fba2cec8",
   "departmentId": "6b2fe5bec7d01a28fba2ce7d",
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
   "slug": "dr-arjun-iyer-cea7",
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
   "id": "6b2fe5bfc7d01a28fba2cec8",
   "departmentId": "6b2fe5bec7d01a28fba2ce7d",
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
   "slug": "dr-arjun-iyer-cea7",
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
   "userId": "6b2fe5bec7d01a28fba2cea7",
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
  "departmentId": "6b2fe5bec7d01a28fba2ce7d",
  "qualifications": [],
  "specialities": [],
  "languages": [],
  "slug": "dr-neha-sen-84bc",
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
  "id": "6b2fe5c27b18a255bca384c0",
  "name": "Dr Neha Sen",
  "department": "Cardiology",
  "registrationNumber": "KMC-12345",
  "userId": "6b2fe5c27b18a255bca384bc",
  "active": true,
  "listed": true,
  "leaves": []
 },
 "POST /doctors/{id}/leaves": {
  "appointments": []
 },
 "POST /appointments": {
  "patientId": "6b2fe5c17b18a255bca3849f",
  "doctorId": "6b2fe5bfc7d01a28fba2cec8",
  "departmentId": "6b2fe5bec7d01a28fba2ce7d",
  "startsAt": "2026-12-29T03:30:00.000Z",
  "endsAt": "2026-12-29T03:50:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2fe5bfc7d01a28fba2cea9",
  "id": "6b2fe5c27b18a255bca384c5",
  "createdAt": "2026-12-26T16:05:22.444Z",
  "updatedAt": "2026-12-26T16:05:22.444Z",
  "patient": {
   "id": "6b2fe5c17b18a255bca3849f",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
 },
 "POST /appointments/{id}/move": {
  "id": "6b2fe5c27b18a255bca384c5",
  "patientId": "6b2fe5c17b18a255bca3849f",
  "doctorId": "6b2fe5bfc7d01a28fba2cec8",
  "departmentId": "6b2fe5bec7d01a28fba2ce7d",
  "startsAt": "2026-12-29T04:10:00.000Z",
  "endsAt": "2026-12-29T04:30:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2fe5bfc7d01a28fba2cea9",
  "createdAt": "2026-12-26T16:05:22.444Z",
  "updatedAt": "2026-12-26T16:05:22.493Z",
  "patient": {
   "id": "6b2fe5c17b18a255bca3849f",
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
    "id": "6b2fe5c27b18a255bca384c5",
    "patientId": "6b2fe5c17b18a255bca3849f",
    "doctorId": "6b2fe5bfc7d01a28fba2cec8",
    "departmentId": "6b2fe5bec7d01a28fba2ce7d",
    "startsAt": "2026-12-29T04:10:00.000Z",
    "endsAt": "2026-12-29T04:30:00.000Z",
    "kind": "NEW",
    "source": "FRONT_DESK",
    "reason": "Short of breath on stairs",
    "status": "BOOKED",
    "open": true,
    "bookedBy": "6b2fe5bfc7d01a28fba2cea9",
    "createdAt": "2026-12-26T16:05:22.444Z",
    "updatedAt": "2026-12-26T16:05:22.493Z",
    "patient": {
     "id": "6b2fe5c17b18a255bca3849f",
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
  "id": "6b2fe5c27b18a255bca384d6",
  "patientId": "6b2fe5c17b18a255bca3849f",
  "doctorId": "6b2fe5bfc7d01a28fba2cec8",
  "departmentId": "6b2fe5bec7d01a28fba2ce7d",
  "startsAt": "2026-12-26T16:05:22.596Z",
  "endsAt": "2026-12-26T16:25:22.596Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b2fe5bfc7d01a28fba2cea9",
  "createdAt": "2026-12-26T16:05:22.598Z",
  "updatedAt": "2026-12-26T16:05:22.604Z",
  "checkedInAt": "2026-12-26T16:05:22.604Z",
  "encounterId": "6b2fe5c27b18a255bca384d7",
  "token": 1,
  "patient": {
   "id": "6b2fe5c17b18a255bca3849f",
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
  "encounterId": "6b2fe5c27b18a255bca384d7"
 },
 "POST /appointments/{id}/check-in": {
  "id": "6b2fe5c27b18a255bca384d6",
  "patientId": "6b2fe5c17b18a255bca3849f",
  "doctorId": "6b2fe5bfc7d01a28fba2cec8",
  "departmentId": "6b2fe5bec7d01a28fba2ce7d",
  "startsAt": "2026-12-26T16:05:22.596Z",
  "endsAt": "2026-12-26T16:25:22.596Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b2fe5bfc7d01a28fba2cea9",
  "createdAt": "2026-12-26T16:05:22.598Z",
  "updatedAt": "2026-12-26T16:05:22.604Z",
  "checkedInAt": "2026-12-26T16:05:22.604Z",
  "encounterId": "6b2fe5c27b18a255bca384d7",
  "token": 1,
  "patient": {
   "id": "6b2fe5c17b18a255bca3849f",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
 },
 "POST /encounters/{id}/vitals": {
  "recordId": "075a71e2-5c47-4e9a-9cac-187c7213f4a2",
  "version": 1,
  "patientId": "6b2fe5c17b18a255bca3849f",
  "encounterId": "6b2fe5c27b18a255bca384d7",
  "kind": "VITALS",
  "vitals": {
   "takenAt": "2026-12-26T16:05:22.750Z",
   "takenBy": "6b2fe5bec7d01a28fba2cea7",
   "systolic": 150,
   "diastolic": 95,
   "pulse": 88,
   "temperatureC": 37.1,
   "spo2": 97
  },
  "authorId": "6b2fe5bec7d01a28fba2cea7",
  "signedAt": "2026-12-26T16:05:22.750Z",
  "id": "6b2fe5c27b18a255bca384db",
  "diagnoses": [],
  "createdAt": "2026-12-26T16:05:22.751Z",
  "author": "Dr Arjun Iyer"
 },
 "POST /encounters/{id}/notes": {
  "recordId": "17464cf0-e24a-4e25-aa6c-1ba638a7fbbb",
  "version": 1,
  "patientId": "6b2fe5c17b18a255bca3849f",
  "encounterId": "6b2fe5c27b18a255bca384d7",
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
  "authorId": "6b2fe5bec7d01a28fba2cea7",
  "signedAt": "2026-12-26T16:05:22.774Z",
  "id": "6b2fe5c27b18a255bca384dd",
  "createdAt": "2026-12-26T16:05:22.775Z",
  "author": "Dr Arjun Iyer"
 },
 "PUT /records/{recordId}": {
  "recordId": "17464cf0-e24a-4e25-aa6c-1ba638a7fbbb",
  "version": 2,
  "patientId": "6b2fe5c17b18a255bca3849f",
  "encounterId": "6b2fe5c27b18a255bca384d7",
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
  "authorId": "6b2fe5bec7d01a28fba2cea7",
  "signedAt": "2026-12-26T16:05:22.809Z",
  "changeReason": "Typing mistake",
  "id": "6b2fe5c27b18a255bca384df",
  "createdAt": "2026-12-26T16:05:22.810Z",
  "author": "Dr Arjun Iyer"
 },
 "GET /records/{recordId}": [
  {
   "id": "6b2fe5c27b18a255bca384df",
   "recordId": "17464cf0-e24a-4e25-aa6c-1ba638a7fbbb",
   "version": 2,
   "patientId": "6b2fe5c17b18a255bca3849f",
   "encounterId": "6b2fe5c27b18a255bca384d7",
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
   "authorId": "6b2fe5bec7d01a28fba2cea7",
   "signedAt": "2026-12-26T16:05:22.809Z",
   "changeReason": "Typing mistake",
   "createdAt": "2026-12-26T16:05:22.810Z",
   "author": "Dr Arjun Iyer"
  }
 ],
 "POST /encounters/{id}/prescriptions": {
  "number": "RX26-000001",
  "patientId": "6b2fe5c17b18a255bca3849f",
  "encounterId": "6b2fe5c27b18a255bca384d7",
  "doctorId": "6b2fe5bfc7d01a28fba2cec8",
  "signedAt": "2026-12-26T16:05:22.879Z",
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
  "id": "6b2fe5c27b18a255bca384e2",
  "createdAt": "2026-12-26T16:05:22.880Z",
  "updatedAt": "2026-12-26T16:05:22.880Z"
 },
 "GET /encounters/{id}": {
  "id": "6b2fe5c27b18a255bca384d7",
  "number": "OP26-000001",
  "patientId": "6b2fe5c17b18a255bca3849f",
  "kind": "OPD",
  "departmentId": "6b2fe5bec7d01a28fba2ce7d",
  "doctorId": "6b2fe5bfc7d01a28fba2cec8",
  "appointmentId": "6b2fe5c27b18a255bca384d6",
  "complaint": "Cough",
  "startedAt": "2026-12-26T16:05:22.602Z",
  "status": "OPEN",
  "createdAt": "2026-12-26T16:05:22.603Z",
  "updatedAt": "2026-12-26T16:05:22.603Z",
  "doctor": "Dr Arjun Iyer",
  "department": "Cardiology",
  "patient": {
   "id": "6b2fe5c17b18a255bca3849f",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678",
   "status": "ACTIVE"
  },
  "summary": {
   "id": "6b2fe5c17b18a255bca384ab",
   "patientId": "6b2fe5c17b18a255bca3849f",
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
   "authorId": "6b2fe5bec7d01a28fba2cea7",
   "createdAt": "2026-12-26T16:05:21.804Z"
  },
  "notes": [
   {
    "id": "6b2fe5c27b18a255bca384df",
    "recordId": "17464cf0-e24a-4e25-aa6c-1ba638a7fbbb",
    "version": 2,
    "patientId": "6b2fe5c17b18a255bca3849f",
    "encounterId": "6b2fe5c27b18a255bca384d7",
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
    "authorId": "6b2fe5bec7d01a28fba2cea7",
    "signedAt": "2026-12-26T16:05:22.809Z",
    "changeReason": "Typing mistake",
    "createdAt": "2026-12-26T16:05:22.810Z",
    "author": "Dr Arjun Iyer",
    "firstWrittenAt": "2026-12-26T16:05:22.775Z"
   }
  ],
  "prescriptions": [
   {
    "id": "6b2fe5c27b18a255bca384e2",
    "number": "RX26-000001",
    "patientId": "6b2fe5c17b18a255bca3849f",
    "encounterId": "6b2fe5c27b18a255bca384d7",
    "doctorId": "6b2fe5bfc7d01a28fba2cec8",
    "signedAt": "2026-12-26T16:05:22.879Z",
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
    "createdAt": "2026-12-26T16:05:22.880Z",
    "updatedAt": "2026-12-26T16:05:22.904Z"
   }
  ],
  "admissionId": null
 },
 "GET /patients/{id}/encounters": [
  {
   "id": "6b2fe5c27b18a255bca384d7",
   "number": "OP26-000001",
   "patientId": "6b2fe5c17b18a255bca3849f",
   "kind": "OPD",
   "departmentId": "6b2fe5bec7d01a28fba2ce7d",
   "doctorId": "6b2fe5bfc7d01a28fba2cec8",
   "appointmentId": "6b2fe5c27b18a255bca384d6",
   "complaint": "Cough",
   "startedAt": "2026-12-26T16:05:22.602Z",
   "status": "OPEN",
   "createdAt": "2026-12-26T16:05:22.603Z",
   "updatedAt": "2026-12-26T16:05:22.603Z",
   "doctor": "Dr Arjun Iyer",
   "notes": [
    {
     "id": "6b2fe5c27b18a255bca384df",
     "recordId": "17464cf0-e24a-4e25-aa6c-1ba638a7fbbb",
     "version": 2,
     "patientId": "6b2fe5c17b18a255bca3849f",
     "encounterId": "6b2fe5c27b18a255bca384d7",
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
     "authorId": "6b2fe5bec7d01a28fba2cea7",
     "signedAt": "2026-12-26T16:05:22.809Z",
     "changeReason": "Typing mistake",
     "createdAt": "2026-12-26T16:05:22.810Z",
     "author": "Dr Arjun Iyer",
     "firstWrittenAt": "2026-12-26T16:05:22.775Z"
    }
   ],
   "prescriptions": [
    {
     "id": "6b2fe5c27b18a255bca384e2",
     "number": "RX26-000001",
     "patientId": "6b2fe5c17b18a255bca3849f",
     "encounterId": "6b2fe5c27b18a255bca384d7",
     "doctorId": "6b2fe5bfc7d01a28fba2cec8",
     "signedAt": "2026-12-26T16:05:22.879Z",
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
     "createdAt": "2026-12-26T16:05:22.880Z",
     "updatedAt": "2026-12-26T16:05:22.904Z"
    }
   ]
  }
 ],
 "POST /emergency": {
  "number": "EM26-000001",
  "patientId": "6b2fe5c37b18a255bca384ea",
  "kind": "EMERGENCY",
  "departmentId": "6b2fe5bec7d01a28fba2ce81",
  "triage": "RED",
  "complaint": "Road accident",
  "startedAt": "2026-12-26T16:05:23.023Z",
  "status": "OPEN",
  "id": "6b2fe5c37b18a255bca384ec",
  "createdAt": "2026-12-26T16:05:23.024Z",
  "updatedAt": "2026-12-26T16:05:23.024Z"
 },
 "GET /emergency": [
  {
   "id": "6b2fe5c37b18a255bca384ec",
   "number": "EM26-000001",
   "patientId": "6b2fe5c37b18a255bca384ea",
   "kind": "EMERGENCY",
   "departmentId": "6b2fe5bec7d01a28fba2ce81",
   "triage": "RED",
   "complaint": "Road accident",
   "startedAt": "2026-12-26T16:05:23.023Z",
   "status": "OPEN",
   "createdAt": "2026-12-26T16:05:23.024Z",
   "updatedAt": "2026-12-26T16:05:23.024Z",
   "patient": {
    "id": "6b2fe5c37b18a255bca384ea",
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
  "patientId": "6b2fe5c37b18a255bca384ea",
  "encounterId": "6b2fe5c37b18a255bca384ef",
  "departmentId": "6b2fe5bec7d01a28fba2ce7d",
  "doctorId": "6b2fe5bfc7d01a28fba2cec8",
  "admittedAt": "2026-12-26T16:05:23.119Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "id": "6b2fe5c37b18a255bca384f0",
  "createdAt": "2026-12-26T16:05:23.124Z",
  "updatedAt": "2026-12-26T16:05:23.124Z",
  "patient": {
   "id": "6b2fe5c37b18a255bca384ea",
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
    "from": "2026-12-26T16:05:23.119Z",
    "to": null
   }
  ],
  "bed": {
   "bed": "ICU-1",
   "ward": "Intensive care",
   "from": "2026-12-26T16:05:23.119Z",
   "to": null
  }
 },
 "GET /admissions": {
  "items": [
   {
    "id": "6b2fe5c37b18a255bca384f0",
    "number": "IP26-000001",
    "patientId": "6b2fe5c37b18a255bca384ea",
    "encounterId": "6b2fe5c37b18a255bca384ef",
    "departmentId": "6b2fe5bec7d01a28fba2ce7d",
    "doctorId": "6b2fe5bfc7d01a28fba2cec8",
    "admittedAt": "2026-12-26T16:05:23.119Z",
    "reason": "Observation after an accident",
    "payer": "SELF",
    "status": "ADMITTED",
    "open": true,
    "createdAt": "2026-12-26T16:05:23.124Z",
    "updatedAt": "2026-12-26T16:05:23.124Z",
    "patient": {
     "id": "6b2fe5c37b18a255bca384ea",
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
      "from": "2026-12-26T16:05:23.119Z",
      "to": null
     }
    ],
    "bed": {
     "bed": "ICU-1",
     "ward": "Intensive care",
     "from": "2026-12-26T16:05:23.119Z",
     "to": null
    }
   }
  ],
  "total": 1
 },
 "GET /admissions/{id}": {
  "id": "6b2fe5c37b18a255bca384f0",
  "number": "IP26-000001",
  "patientId": "6b2fe5c37b18a255bca384ea",
  "encounterId": "6b2fe5c37b18a255bca384ef",
  "departmentId": "6b2fe5bec7d01a28fba2ce7d",
  "doctorId": "6b2fe5bfc7d01a28fba2cec8",
  "admittedAt": "2026-12-26T16:05:23.119Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-26T16:05:23.124Z",
  "updatedAt": "2026-12-26T16:05:23.124Z",
  "patient": {
   "id": "6b2fe5c37b18a255bca384ea",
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
    "from": "2026-12-26T16:05:23.119Z",
    "to": null
   }
  ],
  "bed": {
   "bed": "ICU-1",
   "ward": "Intensive care",
   "from": "2026-12-26T16:05:23.119Z",
   "to": null
  }
 },
 "POST /admissions/{id}/move": {
  "id": "6b2fe5c37b18a255bca384f0",
  "number": "IP26-000001",
  "patientId": "6b2fe5c37b18a255bca384ea",
  "encounterId": "6b2fe5c37b18a255bca384ef",
  "departmentId": "6b2fe5bec7d01a28fba2ce7d",
  "doctorId": "6b2fe5bfc7d01a28fba2cec8",
  "admittedAt": "2026-12-26T16:05:23.119Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-26T16:05:23.124Z",
  "updatedAt": "2026-12-26T16:05:23.124Z",
  "patient": {
   "id": "6b2fe5c37b18a255bca384ea",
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
    "from": "2026-12-26T16:05:23.119Z",
    "to": "2026-12-26T16:05:23.221Z"
   }
  ],
  "bed": {
   "bed": "ICU-2",
   "ward": "Intensive care",
   "from": "2026-12-26T16:05:23.221Z",
   "to": null
  }
 },
 "POST /encounters/{id}/nursing": {
  "recordId": "399946fe-314b-4d7d-8a38-948b58f0e05e",
  "version": 1,
  "patientId": "6b2fe5c37b18a255bca384ea",
  "encounterId": "6b2fe5c37b18a255bca384ef",
  "kind": "NURSING_NOTE",
  "text": {
   "body": "Slept well"
  },
  "authorId": "6b2fe5bec7d01a28fba2cea7",
  "signedAt": "2026-12-26T16:05:23.255Z",
  "id": "6b2fe5c37b18a255bca384f5",
  "diagnoses": [],
  "createdAt": "2026-12-26T16:05:23.256Z",
  "author": "Dr Arjun Iyer"
 },
 "POST /admissions/{id}/discharge": {
  "balancePaise": 900000
 },
 "POST /my/appointments": {
  "patientId": "6b2fe5c17b18a255bca3849f",
  "doctorId": "6b2fe5bfc7d01a28fba2cec8",
  "departmentId": "6b2fe5bec7d01a28fba2ce7d",
  "startsAt": "2026-12-29T04:50:00.000Z",
  "endsAt": "2026-12-29T05:10:00.000Z",
  "kind": "NEW",
  "source": "APP",
  "reason": "Follow-up",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2fe5c135383522353d6b8c",
  "id": "6b2fe5c37b18a255bca38501",
  "createdAt": "2026-12-26T16:05:23.448Z",
  "updatedAt": "2026-12-26T16:05:23.448Z",
  "patient": {
   "id": "6b2fe5c17b18a255bca3849f",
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
   "id": "6b2fe5c37b18a255bca38501",
   "patientId": "6b2fe5c17b18a255bca3849f",
   "doctorId": "6b2fe5bfc7d01a28fba2cec8",
   "departmentId": "6b2fe5bec7d01a28fba2ce7d",
   "startsAt": "2026-12-29T04:50:00.000Z",
   "endsAt": "2026-12-29T05:10:00.000Z",
   "kind": "NEW",
   "source": "APP",
   "reason": "Follow-up",
   "status": "BOOKED",
   "open": true,
   "createdAt": "2026-12-26T16:05:23.448Z",
   "updatedAt": "2026-12-26T16:05:23.448Z",
   "patient": {
    "id": "6b2fe5c17b18a255bca3849f",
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
   "updatedAt": "2026-12-26T16:05:21.804Z"
  },
  "visits": [
   {
    "id": "6b2fe5c27b18a255bca384d7",
    "number": "OP26-000001",
    "kind": "OPD",
    "doctorId": "6b2fe5bfc7d01a28fba2cec8",
    "startedAt": "2026-12-26T16:05:22.602Z",
    "status": "CLOSED",
    "endedAt": "2026-12-26T16:05:22.983Z",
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
   "id": "6b2fe5bfc7d01a28fba2cecd",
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
   "createdAt": "2026-12-26T16:05:19.445Z",
   "updatedAt": "2026-12-26T16:05:19.445Z"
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
  "id": "6b2fe5c47b18a255bca3851c",
  "createdAt": "2026-12-26T16:05:24.007Z",
  "updatedAt": "2026-12-26T16:05:24.007Z"
 },
 "POST /lab/orders": {
  "number": "LB26-000001",
  "patientId": "6b2fe5c37b18a255bca384ea",
  "encounterId": "6b2fe5c37b18a255bca38518",
  "orderedBy": "6b2fe5bec7d01a28fba2cea7",
  "priority": "URGENT",
  "tests": [
   {
    "testId": "6b2fe5bfc7d01a28fba2cecc",
    "code": "CBC",
    "name": "Complete blood count",
    "pricePaise": 35000,
    "status": "ORDERED"
   }
  ],
  "status": "ORDERED",
  "id": "6b2fe5c47b18a255bca3851f",
  "createdAt": "2026-12-26T16:05:24.060Z",
  "updatedAt": "2026-12-26T16:05:24.060Z"
 },
 "GET /lab/orders": {
  "items": [
   {
    "id": "6b2fe5c47b18a255bca3851f",
    "number": "LB26-000001",
    "patientId": "6b2fe5c37b18a255bca384ea",
    "encounterId": "6b2fe5c37b18a255bca38518",
    "orderedBy": "6b2fe5bec7d01a28fba2cea7",
    "priority": "URGENT",
    "tests": [
     {
      "testId": "6b2fe5bfc7d01a28fba2cecc",
      "code": "CBC",
      "name": "Complete blood count",
      "pricePaise": 35000,
      "status": "ORDERED",
      "sample": "Blood, lavender tube"
     }
    ],
    "status": "ORDERED",
    "createdAt": "2026-12-26T16:05:24.060Z",
    "updatedAt": "2026-12-26T16:05:24.060Z",
    "patient": {
     "id": "6b2fe5c37b18a255bca384ea",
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
  "orderId": "6b2fe5c47b18a255bca3851f",
  "testId": "6b2fe5bfc7d01a28fba2cecc",
  "patientId": "6b2fe5c37b18a255bca384ea",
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
  "enteredBy": "6b2fe5bfc7d01a28fba2ceac",
  "critical": true,
  "id": "6b2fe5c47b18a255bca38527",
  "createdAt": "2026-12-26T16:05:24.197Z",
  "updatedAt": "2026-12-26T16:05:24.197Z"
 },
 "GET /lab/critical": [
  {
   "id": "6b2fe5c47b18a255bca38527",
   "orderId": "6b2fe5c47b18a255bca3851f",
   "patient": {
    "id": "6b2fe5c37b18a255bca384ea",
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
   "at": "2026-12-26T16:05:24.197Z"
  }
 ],
 "GET /lab/orders/{id}": {
  "id": "6b2fe5c47b18a255bca3851f",
  "number": "LB26-000001",
  "patientId": "6b2fe5c37b18a255bca384ea",
  "encounterId": "6b2fe5c37b18a255bca38518",
  "orderedBy": "6b2fe5bec7d01a28fba2cea7",
  "priority": "URGENT",
  "tests": [
   {
    "testId": "6b2fe5bfc7d01a28fba2cecc",
    "code": "CBC",
    "name": "Complete blood count",
    "pricePaise": 35000,
    "status": "RELEASED"
   }
  ],
  "status": "PARTLY_RELEASED",
  "createdAt": "2026-12-26T16:05:24.060Z",
  "updatedAt": "2026-12-26T16:05:24.274Z",
  "collectedAt": "2026-12-26T16:05:24.166Z",
  "collectedBy": "6b2fe5bfc7d01a28fba2ceac",
  "sampleBarcode": "LB26-000001",
  "patient": {
   "id": "6b2fe5c37b18a255bca384ea",
   "name": "Unknown person",
   "uhid": "SDH26-000015",
   "gender": "MALE",
   "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "definitions": [
   {
    "id": "6b2fe5bfc7d01a28fba2cecc",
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
    "createdAt": "2026-12-26T16:05:19.445Z",
    "updatedAt": "2026-12-26T16:05:19.445Z"
   }
  ],
  "results": [
   {
    "id": "6b2fe5c47b18a255bca38527",
    "orderId": "6b2fe5c47b18a255bca3851f",
    "testId": "6b2fe5bfc7d01a28fba2cecc",
    "patientId": "6b2fe5c37b18a255bca384ea",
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
    "enteredBy": "6b2fe5bfc7d01a28fba2ceac",
    "critical": true,
    "createdAt": "2026-12-26T16:05:24.197Z",
    "updatedAt": "2026-12-26T16:05:24.278Z",
    "acknowledgedAt": "2026-12-26T16:05:24.251Z",
    "acknowledgedBy": "6b2fe5bec7d01a28fba2cea7",
    "releasedAt": "2026-12-26T16:05:24.278Z",
    "releasedBy": "6b2fe5bec7d01a28fba2cea7"
   }
  ]
 },
 "GET /lab/orders/{id}/pdf": {
  "file": "report.pdf"
 },
 "GET /lab/patients/{id}/results": [
  {
   "id": "6b2fe5c47b18a255bca38527",
   "orderId": "6b2fe5c47b18a255bca3851f",
   "testId": "6b2fe5bfc7d01a28fba2cecc",
   "patientId": "6b2fe5c37b18a255bca384ea",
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
   "enteredBy": "6b2fe5bfc7d01a28fba2ceac",
   "critical": true,
   "createdAt": "2026-12-26T16:05:24.197Z",
   "updatedAt": "2026-12-26T16:05:24.278Z",
   "acknowledgedAt": "2026-12-26T16:05:24.251Z",
   "acknowledgedBy": "6b2fe5bec7d01a28fba2cea7",
   "releasedAt": "2026-12-26T16:05:24.278Z",
   "releasedBy": "6b2fe5bec7d01a28fba2cea7",
   "order": "LB26-000001",
   "test": "Complete blood count",
   "section": "HAEMATOLOGY"
  }
 ],
 "GET /medicines/names": [
  {
   "id": "6b2fe5bfc7d01a28fba2cede",
   "name": "Amlodipine",
   "form": "tablet",
   "strength": "5 mg",
   "label": "Amlodipine 5 mg tablet"
  }
 ],
 "GET /medicines": {
  "items": [
   {
    "id": "6b2fe5bfc7d01a28fba2ced3",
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
    "createdAt": "2026-12-26T16:05:19.452Z",
    "updatedAt": "2026-12-26T16:05:19.452Z",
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
  "id": "6b2fe5c47b18a255bca38534",
  "createdAt": "2026-12-26T16:05:24.515Z",
  "updatedAt": "2026-12-26T16:05:24.515Z"
 },
 "POST /vendors": {
  "name": "City Pharma Distributors",
  "contact": "Mr Example",
  "mobile": "+918000000098",
  "paymentDays": 30,
  "active": true,
  "id": "6b2fe5c47b18a255bca38537",
  "createdAt": "2026-12-26T16:05:24.561Z",
  "updatedAt": "2026-12-26T16:05:24.561Z"
 },
 "GET /vendors": [
  {
   "id": "6b2fe5c47b18a255bca38537",
   "name": "City Pharma Distributors",
   "contact": "Mr Example",
   "mobile": "+918000000098",
   "paymentDays": 30,
   "active": true,
   "createdAt": "2026-12-26T16:05:24.561Z",
   "updatedAt": "2026-12-26T16:05:24.561Z"
  }
 ],
 "POST /purchase-orders": {
  "number": "PO26-000001",
  "vendorId": "6b2fe5c47b18a255bca38537",
  "items": [
   {
    "medicineId": "6b2fe5c47b18a255bca38534",
    "quantity": 500,
    "received": 0,
    "costPaise": 90,
    "gstBps": 0
   }
  ],
  "status": "DRAFT",
  "expectedOn": "2026-12-30T18:30:00.000Z",
  "createdBy": "6b2fe5bfc7d01a28fba2ceab",
  "totalPaise": 45000,
  "id": "6b2fe5c47b18a255bca3853a",
  "createdAt": "2026-12-26T16:05:24.631Z",
  "updatedAt": "2026-12-26T16:05:24.631Z"
 },
 "GET /purchase-orders": {
  "items": [
   {
    "id": "6b2fe5c47b18a255bca3853a",
    "number": "PO26-000001",
    "vendorId": "6b2fe5c47b18a255bca38537",
    "items": [
     {
      "medicineId": "6b2fe5c47b18a255bca38534",
      "quantity": 500,
      "received": 200,
      "costPaise": 90,
      "gstBps": 0,
      "name": "Cetirizine 10 mg tablet"
     }
    ],
    "status": "PARTLY_RECEIVED",
    "expectedOn": "2026-12-30T18:30:00.000Z",
    "createdBy": "6b2fe5bfc7d01a28fba2ceab",
    "totalPaise": 45000,
    "createdAt": "2026-12-26T16:05:24.631Z",
    "updatedAt": "2026-12-26T16:05:24.686Z",
    "approvedBy": "6b2fe5bfc7d01a28fba2ceae",
    "vendor": "City Pharma Distributors"
   }
  ],
  "total": 1
 },
 "GET /medicines/{id}": {
  "id": "6b2fe5c47b18a255bca38534",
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
  "createdAt": "2026-12-26T16:05:24.515Z",
  "updatedAt": "2026-12-26T16:05:24.538Z",
  "rack": "B4",
  "batches": [
   {
    "id": "6b2fe5c47b18a255bca3853d",
    "medicineId": "6b2fe5c47b18a255bca38534",
    "batch": "CT-55",
    "expiresOn": "2028-05-08T18:30:00.000Z",
    "quantity": 200,
    "costPaise": 90,
    "mrpPaise": 180,
    "vendorId": "6b2fe5c47b18a255bca38537",
    "purchaseOrderId": "6b2fe5c47b18a255bca3853a",
    "createdAt": "2026-12-26T16:05:24.680Z",
    "updatedAt": "2026-12-26T16:05:24.684Z"
   }
  ],
  "movements": [
   {
    "id": "6b2fe5c47b18a255bca3853e",
    "medicineId": "6b2fe5c47b18a255bca38534",
    "batchId": "6b2fe5c47b18a255bca3853d",
    "kind": "PURCHASE",
    "change": 200,
    "balance": 200,
    "referenceId": "6b2fe5c47b18a255bca3853a",
    "userId": "6b2fe5bfc7d01a28fba2ceab",
    "createdAt": "2026-12-26T16:05:24.685Z",
    "batch": "CT-55",
    "user": "Rahul Shetty"
   }
  ]
 },
 "GET /pharmacy/queue": {
  "items": [
   {
    "id": "6b2fe5c47b18a255bca38545",
    "number": "RX26-000002",
    "patientId": "6b2fe5c37b18a255bca384ea",
    "encounterId": "6b2fe5c37b18a255bca38518",
    "doctorId": "6b2fe5bfc7d01a28fba2cec8",
    "signedAt": "2026-12-26T16:05:24.847Z",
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
    "createdAt": "2026-12-26T16:05:24.848Z",
    "updatedAt": "2026-12-26T16:05:24.848Z",
    "patient": {
     "id": "6b2fe5c37b18a255bca384ea",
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
   "id": "6b2fe5bec7d01a28fba2cea0",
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
   "id": "6b2fe5c37b18a255bca384ea",
   "uhid": "SDH26-000015",
   "name": "Unknown person"
  },
  "openPaise": 1156260,
  "duePaise": 0,
  "advancePaise": 0,
  "balancePaise": 1156260,
  "items": [
   {
    "id": "6b2fe5c37b18a255bca384fb",
    "description": "Intensive care, bed ICU-2, 26 Dec 2026",
    "kind": "BED",
    "quantity": 1,
    "unitPaise": 900000,
    "discountPaise": 0,
    "gstBps": 0,
    "taxablePaise": 900000,
    "taxPaise": 0,
    "totalPaise": 900000,
    "referenceId": "e76a5ee327e884d6803618e4",
    "patientId": "6b2fe5c37b18a255bca384ea",
    "encounterId": "6b2fe5c37b18a255bca384ef",
    "admissionId": "6b2fe5c37b18a255bca384f0",
    "addedBy": "6b2fe5bfc7d01a28fba2cea9",
    "serviceDay": "2026-12-26",
    "createdAt": "2026-12-26T16:05:23.341Z",
    "updatedAt": "2026-12-26T16:05:23.341Z"
   }
  ],
  "invoices": [],
  "payments": [],
  "refunds": []
 },
 "POST /payments": {
  "receiptNumber": "RC26-000001",
  "patientId": "6b2fe5c37b18a255bca384ea",
  "purpose": "DEPOSIT",
  "method": "UPI",
  "amountPaise": 50000,
  "status": "PAID",
  "idempotencyKey": "desk-1-000001",
  "reference": "UPI 4401",
  "receivedBy": "6b2fe5bfc7d01a28fba2cead",
  "paidAt": "2026-12-26T16:05:25.055Z",
  "refundedPaise": 0,
  "id": "6b2fe5c57b18a255bca3854e",
  "createdAt": "2026-12-26T16:05:25.056Z",
  "updatedAt": "2026-12-26T16:05:25.056Z"
 },
 "POST /invoices": {
  "id": "6b2fe5c57b18a255bca38550",
  "number": "INV26-000001",
  "kind": "INVOICE",
  "patientId": "6b2fe5c37b18a255bca384ea",
  "admissionId": "6b2fe5c37b18a255bca384f0",
  "status": "PARTLY_PAID",
  "issuedAt": "2026-12-26T16:05:25.102Z",
  "issuedBy": "6b2fe5bfc7d01a28fba2cead",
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
    "referenceId": "e76a5ee327e884d6803618e4"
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
  "createdAt": "2026-12-26T16:05:25.105Z",
  "updatedAt": "2026-12-26T16:05:25.118Z",
  "duePaise": 1021300
 },
 "GET /invoices": {
  "items": [
   {
    "id": "6b2fe5c57b18a255bca38550",
    "number": "INV26-000001",
    "kind": "INVOICE",
    "patientId": "6b2fe5c37b18a255bca384ea",
    "admissionId": "6b2fe5c37b18a255bca384f0",
    "status": "PAID",
    "issuedAt": "2026-12-26T16:05:25.102Z",
    "issuedBy": "6b2fe5bfc7d01a28fba2cead",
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
    "createdAt": "2026-12-26T16:05:25.105Z",
    "updatedAt": "2026-12-26T16:05:25.153Z",
    "duePaise": 0
   }
  ],
  "total": 1
 },
 "GET /invoices/{id}": {
  "id": "6b2fe5c57b18a255bca38550",
  "number": "INV26-000001",
  "kind": "INVOICE",
  "patientId": "6b2fe5c37b18a255bca384ea",
  "admissionId": "6b2fe5c37b18a255bca384f0",
  "status": "PAID",
  "issuedAt": "2026-12-26T16:05:25.102Z",
  "issuedBy": "6b2fe5bfc7d01a28fba2cead",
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
    "referenceId": "e76a5ee327e884d6803618e4"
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
  "createdAt": "2026-12-26T16:05:25.105Z",
  "updatedAt": "2026-12-26T16:05:25.153Z",
  "duePaise": 0
 },
 "GET /invoices/{id}/pdf": {
  "file": "invoice.pdf"
 },
 "POST /refunds": {
  "paymentId": "6b2fe5c57b18a255bca38552",
  "invoiceId": "6b2fe5c57b18a255bca38550",
  "patientId": "6b2fe5c37b18a255bca384ea",
  "amountPaise": 1000,
  "reason": "Charged too much",
  "status": "REQUESTED",
  "requestedBy": "6b2fe5bfc7d01a28fba2cead",
  "id": "6b2fe5c57b18a255bca38554",
  "createdAt": "2026-12-26T16:05:25.290Z",
  "updatedAt": "2026-12-26T16:05:25.290Z"
 },
 "GET /refunds": {
  "items": [
   {
    "id": "6b2fe5c57b18a255bca38554",
    "paymentId": "6b2fe5c57b18a255bca38552",
    "invoiceId": "6b2fe5c57b18a255bca38550",
    "patientId": "6b2fe5c37b18a255bca384ea",
    "amountPaise": 1000,
    "reason": "Charged too much",
    "status": "REQUESTED",
    "requestedBy": "6b2fe5bfc7d01a28fba2cead",
    "createdAt": "2026-12-26T16:05:25.290Z",
    "updatedAt": "2026-12-26T16:05:25.290Z",
    "patient": {
     "id": "6b2fe5c37b18a255bca384ea",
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
    "id": "6b2fe5c57b18a255bca3855a",
    "number": "INV26-000002",
    "kind": "INVOICE",
    "patientId": "6b2fe5c17b18a255bca3849f",
    "status": "ISSUED",
    "issuedAt": "2026-12-26T16:05:25.419Z",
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
      "referenceId": "6b2fe5c27b18a255bca384d6"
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
    "createdAt": "2026-12-26T16:05:25.421Z",
    "updatedAt": "2026-12-26T16:05:25.421Z",
    "duePaise": 160000
   }
  ],
  "payments": []
 },
 "GET /my/billing/invoices/{id}/pdf": {
  "file": "invoice.pdf"
 },
 "POST /my/billing/payments": {
  "id": "6b2fe5c57b18a255bca3855c",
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
   "id": "6b2fe5c57b18a255bca3856a",
   "orderId": "6b2fe5c57b18a255bca38567",
   "testId": "6b2fe5bfc7d01a28fba2ced0",
   "patientId": "6b2fe5c17b18a255bca3849f",
   "version": 1,
   "values": [],
   "impression": "Heart and lungs normal",
   "createdAt": "2026-12-26T16:05:25.691Z",
   "updatedAt": "2026-12-26T16:05:25.721Z",
   "releasedAt": "2026-12-26T16:05:25.721Z",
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
  "patientId": "6b2fe5c17b18a255bca3849f",
  "insurer": "Example Insurance",
  "policyNumber": "POL-778",
  "kind": "CASHLESS",
  "status": "DRAFT",
  "history": [
   {
    "status": "DRAFT",
    "userId": "6b2fe5bfc7d01a28fba2cead",
    "at": "2026-12-26T16:05:25.876Z"
   }
  ],
  "documentIds": [],
  "id": "6b2fe5c57b18a255bca38575",
  "createdAt": "2026-12-26T16:05:25.877Z",
  "updatedAt": "2026-12-26T16:05:25.877Z"
 },
 "GET /claims": {
  "items": [
   {
    "id": "6b2fe5c57b18a255bca38575",
    "number": "CL26-000001",
    "patientId": "6b2fe5c17b18a255bca3849f",
    "insurer": "Example Insurance",
    "policyNumber": "POL-778",
    "kind": "CASHLESS",
    "status": "SUBMITTED",
    "history": [
     {
      "status": "DRAFT",
      "userId": "6b2fe5bfc7d01a28fba2cead",
      "at": "2026-12-26T16:05:25.876Z"
     }
    ],
    "documentIds": [],
    "createdAt": "2026-12-26T16:05:25.877Z",
    "updatedAt": "2026-12-26T16:05:25.904Z",
    "claimedPaise": 30000,
    "invoiceId": "6b2fe5c57b18a255bca38573",
    "patient": {
     "id": "6b2fe5c17b18a255bca3849f",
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
  "patientId": "6b2fe5c37b18a255bca384ea",
  "theatre": "OT 1",
  "procedure": "Repair of a small wound",
  "surgeonId": "6b2fe5bfc7d01a28fba2cec8",
  "startsAt": "2026-12-26T17:00:00.000Z",
  "endsAt": "2026-12-26T18:00:00.000Z",
  "status": "PLANNED",
  "id": "6b2fe5c57b18a255bca38579",
  "team": [],
  "checklist": [],
  "createdAt": "2026-12-26T16:05:25.982Z",
  "updatedAt": "2026-12-26T16:05:25.982Z"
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
    "id": "6b2fe5c57b18a255bca38579",
    "patientId": "6b2fe5c37b18a255bca384ea",
    "theatre": "OT 1",
    "procedure": "Repair of a small wound",
    "surgeonId": "6b2fe5bfc7d01a28fba2cec8",
    "startsAt": "2026-12-26T17:00:00.000Z",
    "endsAt": "2026-12-26T18:00:00.000Z",
    "status": "PLANNED",
    "team": [],
    "checklist": [],
    "createdAt": "2026-12-26T16:05:25.982Z",
    "updatedAt": "2026-12-26T16:05:25.982Z",
    "patient": {
     "id": "6b2fe5c37b18a255bca384ea",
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
  "id": "6b2fe5c67b18a255bca3857d",
  "createdAt": "2026-12-26T16:05:26.083Z",
  "updatedAt": "2026-12-26T16:05:26.083Z"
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
  "takenBy": "6b2fe5bfc7d01a28fba2cea9",
  "id": "6b2fe5c67b18a255bca38580",
  "createdAt": "2026-12-26T16:05:26.130Z",
  "updatedAt": "2026-12-26T16:05:26.130Z"
 },
 "GET /ambulances": [
  {
   "id": "6b2fe5bfc7d01a28fba2cf00",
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
   "createdAt": "2026-12-26T16:05:19.524Z",
   "updatedAt": "2026-12-26T16:05:19.524Z",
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
    "id": "6b2fe5c67b18a255bca38580",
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
    "takenBy": "6b2fe5bfc7d01a28fba2cea9",
    "createdAt": "2026-12-26T16:05:26.130Z",
    "updatedAt": "2026-12-26T16:05:26.264Z",
    "ambulanceId": "6b2fe5c67b18a255bca3857d",
    "assignedAt": "2026-12-26T16:05:26.151Z",
    "attendant": "Mary Thomas",
    "driver": "Ganesh Rao",
    "driverMobile": "+919812300011",
    "leftAt": "2026-12-26T16:05:26.194Z",
    "onBoardAt": "2026-12-26T16:05:26.216Z",
    "endedAt": "2026-12-26T16:05:26.239Z",
    "farePaise": 101250,
    "km": 14.5,
    "patientId": "6b2fe5c37b18a255bca384ea",
    "ambulance": {
     "id": "6b2fe5c67b18a255bca3857d",
     "plate": "KA05MH2020",
     "name": "Ambulance 3"
    },
    "patient": {
     "id": "6b2fe5c37b18a255bca384ea",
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
   "id": "6b2fe5bfc7d01a28fba2ceea",
   "userId": "6b2fe5bec7d01a28fba2cea7",
   "employeeNumber": "EMP26-000001",
   "name": "Dr Arjun Iyer",
   "designation": "Consultant",
   "departmentId": "6b2fe5bec7d01a28fba2ce7d",
   "joinedOn": "2024-03-31T18:30:00.000Z",
   "kind": "PERMANENT",
   "createdAt": "2026-12-26T16:05:19.491Z",
   "updatedAt": "2026-12-26T16:05:19.491Z"
  }
 ],
 "POST /employees": {
  "employeeNumber": "EMP26-000007",
  "name": "Ravi Kumar",
  "designation": "Electrician",
  "joinedOn": "2026-03-31T18:30:00.000Z",
  "kind": "CONTRACT",
  "id": "6b2fe5c67b18a255bca38588",
  "createdAt": "2026-12-26T16:05:26.334Z",
  "updatedAt": "2026-12-26T16:05:26.334Z"
 },
 "GET /attendance": [
  {
   "employeeId": "6b2fe5c67b18a255bca38588",
   "days": {
    "2026-12-26": "PRESENT"
   },
   "totals": {
    "PRESENT": 1
   }
  }
 ],
 "POST /me/leaves": {
  "employeeId": "6b2fe5bfc7d01a28fba2ceea",
  "kind": "CASUAL",
  "from": "2027-01-14T18:30:00.000Z",
  "to": "2027-01-15T18:30:00.000Z",
  "reason": "Family",
  "status": "REQUESTED",
  "id": "6b2fe5c67b18a255bca3858c",
  "createdAt": "2026-12-26T16:05:26.442Z",
  "updatedAt": "2026-12-26T16:05:26.442Z"
 },
 "GET /me/leaves": [
  {
   "id": "6b2fe5c67b18a255bca3858c",
   "employeeId": "6b2fe5bfc7d01a28fba2ceea",
   "kind": "CASUAL",
   "from": "2027-01-14T18:30:00.000Z",
   "to": "2027-01-15T18:30:00.000Z",
   "reason": "Family",
   "status": "REQUESTED",
   "createdAt": "2026-12-26T16:05:26.442Z",
   "updatedAt": "2026-12-26T16:05:26.442Z"
  }
 ],
 "GET /leaves": {
  "items": [
   {
    "id": "6b2fe5c67b18a255bca3858c",
    "employeeId": "6b2fe5bfc7d01a28fba2ceea",
    "kind": "CASUAL",
    "from": "2027-01-14T18:30:00.000Z",
    "to": "2027-01-15T18:30:00.000Z",
    "reason": "Family",
    "status": "REQUESTED",
    "createdAt": "2026-12-26T16:05:26.442Z",
    "updatedAt": "2026-12-26T16:05:26.442Z",
    "employee": {
     "id": "6b2fe5bfc7d01a28fba2ceea",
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
  "enteredBy": "6b2fe5bfc7d01a28fba2ceae",
  "id": "6b2fe5c67b18a255bca3858e",
  "createdAt": "2026-12-26T16:05:26.533Z",
  "updatedAt": "2026-12-26T16:05:26.533Z"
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
    "id": "6b2fe5c67b18a255bca3858e",
    "category": "Electricity",
    "description": "Bill of the last month",
    "amountPaise": 8450000,
    "paidOn": "2026-12-25T18:30:00.000Z",
    "method": "BANK",
    "status": "PENDING",
    "enteredBy": "6b2fe5bfc7d01a28fba2ceae",
    "createdAt": "2026-12-26T16:05:26.533Z",
    "updatedAt": "2026-12-26T16:05:26.533Z"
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
  "patientId": "6b2fe5c17b18a255bca3849f",
  "rating": 5,
  "comment": "Very kind staff",
  "status": "NEW",
  "id": "6b2fe5c67b18a255bca38592",
  "createdAt": "2026-12-26T16:05:26.802Z",
  "updatedAt": "2026-12-26T16:05:26.802Z"
 },
 "GET /feedback": {
  "items": [
   {
    "id": "6b2fe5c67b18a255bca38592",
    "patientId": "6b2fe5c17b18a255bca3849f",
    "rating": 5,
    "comment": "Very kind staff",
    "status": "NEW",
    "createdAt": "2026-12-26T16:05:26.802Z",
    "updatedAt": "2026-12-26T16:05:26.802Z",
    "patient": {
     "id": "6b2fe5c17b18a255bca3849f",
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
   "id": "6b2fe5c67b18a255bca38592",
   "patientId": "6b2fe5c17b18a255bca3849f",
   "rating": 5,
   "comment": "Very kind staff",
   "status": "CLOSED",
   "createdAt": "2026-12-26T16:05:26.802Z",
   "updatedAt": "2026-12-26T16:05:26.852Z",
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
  "publishedAt": "2026-12-26T16:05:26.928Z",
  "id": "6b2fe5c67b18a255bca38594",
  "createdAt": "2026-12-26T16:05:26.928Z",
  "updatedAt": "2026-12-26T16:05:26.928Z"
 },
 "GET /website/pages": [
  {
   "id": "6b2fe5bfc7d01a28fba2ceff",
   "kind": "CAREER",
   "slug": "staff-nurse-intensive-care",
   "title": "Staff nurse, intensive care",
   "summary": "Full time, in shifts.",
   "body": "You have a degree in nursing and two years of experience.\n\nWrite to us with your CV. This is an example.",
   "order": 15,
   "publishedAt": "2026-12-26T16:05:19.514Z",
   "createdAt": "2026-12-26T16:05:19.515Z",
   "updatedAt": "2026-12-26T16:05:19.515Z"
  }
 ],
 "GET /website": [
  {
   "id": "6b2fe5bfc7d01a28fba2ceff",
   "kind": "CAREER",
   "slug": "staff-nurse-intensive-care",
   "title": "Staff nurse, intensive care",
   "summary": "Full time, in shifts.",
   "body": "You have a degree in nursing and two years of experience.\n\nWrite to us with your CV. This is an example.",
   "publishedAt": "2026-12-26T16:05:19.514Z",
   "updatedAt": "2026-12-26T16:05:19.515Z"
  }
 ],
 "GET /duties": [
  {
   "id": "6b2fe5c735383522353d6b8e",
   "day": "2026-12-27",
   "employeeId": "6b2fe5c67b18a255bca38588",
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
   "at": "2026-12-26T16:05:21.778Z",
   "noticeVersion": "1"
  }
 ],
 "POST /my/patients/{id}/consents": [
  {
   "purpose": "HEALTH_MESSAGES",
   "given": true,
   "at": "2026-12-26T16:05:27.163Z",
   "noticeVersion": "1"
  }
 ],
 "GET /my/patients/{id}/access": [
  {
   "name": "Dr Arjun Iyer",
   "role": "DOCTOR",
   "roleName": "Doctor",
   "emergency": false,
   "at": "2026-12-26T16:05:22.986Z"
  }
 ],
 "GET /departments/{id}": {
  "id": "6b2fe5c27b18a255bca384b9",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-26T16:05:22.126Z",
  "updatedAt": "2026-12-26T16:05:22.157Z",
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
  "id": "6b2fe5c77b18a255bca3859e",
  "createdAt": "2026-12-26T16:05:27.281Z",
  "updatedAt": "2026-12-26T16:05:27.281Z",
  "beds": []
 },
 "POST /wards/{id}/beds": [
  {
   "id": "6b2fe5c77b18a255bca385a0",
   "number": "901",
   "status": "AVAILABLE"
  }
 ],
 "GET /wards": [
  {
   "id": "6b2fe5bec7d01a28fba2ce95",
   "departmentId": "6b2fe5bec7d01a28fba2ce81",
   "code": "ICU",
   "name": "Intensive care",
   "kind": "ICU",
   "floor": "First floor",
   "gender": "ANY",
   "dailyRatePaise": 900000,
   "active": true,
   "createdAt": "2026-12-26T16:05:18.868Z",
   "updatedAt": "2026-12-26T16:05:18.868Z",
   "beds": [
    {
     "id": "6b2fe5bec7d01a28fba2ce96",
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
  "id": "6b2fe5c77b18a255bca385a7",
  "createdAt": "2026-12-26T16:05:27.421Z",
  "updatedAt": "2026-12-26T16:05:27.421Z"
 },
 "GET /services": {
  "items": [
   {
    "id": "6b2fe5bec7d01a28fba2cea2",
    "code": "ECG",
    "name": "ECG",
    "departmentId": "6b2fe5bec7d01a28fba2ce7d",
    "kind": "PROCEDURE",
    "pricePaise": 30000,
    "gstBps": 0,
    "note": "Example price",
    "active": true,
    "createdAt": "2026-12-26T16:05:18.878Z",
    "updatedAt": "2026-12-26T16:05:18.878Z"
   }
  ],
  "total": 2
 },
 "POST /holidays": {
  "day": "2027-08-15",
  "name": "Independence Day",
  "id": "6b2fe5c77b18a255bca385aa",
  "createdAt": "2026-12-26T16:05:27.489Z",
  "updatedAt": "2026-12-26T16:05:27.489Z"
 },
 "GET /holidays": [
  {
   "id": "6b2fe5c77b18a255bca385aa",
   "day": "2027-08-15",
   "name": "Independence Day",
   "createdAt": "2026-12-26T16:05:27.489Z",
   "updatedAt": "2026-12-26T16:05:27.489Z"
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
    "id": "6b2fe5c57b18a255bca3856e",
    "event": "LAB_REPORT_READY",
    "channel": "SMS",
    "to": "+9198...5678",
    "title": "A report is ready",
    "body": "Dear Sunita Bose, a report from Sanjeevani Demo Hospital is ready. You can read it in the patient app or collect it from the laboratory.",
    "status": "SENT",
    "attempts": 1,
    "sendAfter": "2026-12-26T16:05:25.728Z",
    "createdAt": "2026-12-26T16:05:25.730Z",
    "sentAt": "2026-12-26T16:05:26.823Z"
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
    "id": "6b2fe5c77b18a255bca385af",
    "event": "ANNOUNCEMENT",
    "title": "Fire drill",
    "body": "Fire drill today at 4 pm.",
    "createdAt": "2026-12-26T16:05:27.739Z",
    "read": false
   }
  ],
  "total": 4,
  "unread": 4
 },
 "GET /dashboard": {
  "from": "2026-11-30T18:30:00.000Z",
  "to": "2026-12-26T16:05:27.808Z",
  "before": {
   "patients": 0,
   "opd": 0
  },
  "hours": [
   {
    "hour": 21,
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
    "day": "2026-12-05",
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
    "time": "2026-12-26T16:05:27.868Z",
    "level": "info",
    "area": "Request",
    "message": "GET /api/v1/dashboard 200 65 ms",
    "requestId": "9250f773-cc57-4e7f-8634-94acf5e3a021",
    "userId": "6b2fe5bec7d01a28fba2ce7b",
    "role": "SUPER_ADMIN",
    "method": "GET",
    "path": "/api/v1/dashboard",
    "status": 200,
    "ms": 65,
    "ip": "127.0.0.1",
    "query": {
     "from": "2026-12-01T00:00:00+05:30"
    },
    "response": {
     "from": "2026-11-30T18:30:00.000Z",
     "to": "2026-12-26T16:05:27.808Z",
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
       "day": "2026-12-05",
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
  "total": 17163
 },
 "POST /staff": {
  "id": "6b2fe5c87b18a255bca385b4",
  "name": "Ritu Das",
  "email": "ritu@example.com",
  "role": "NURSE",
  "status": "ACTIVE"
 },
 "GET /staff": {
  "items": [
   {
    "id": "6b2fe5bfc7d01a28fba2ceaa",
    "role": "NURSE",
    "status": "ACTIVE",
    "name": "Mary Thomas",
    "email": "nurse@test.local",
    "departmentId": "6b2fe5bec7d01a28fba2ce7d",
    "createdAt": "2026-12-26T16:05:19.100Z",
    "mfaOn": false
   }
  ],
  "total": 2
 },
 "GET /roles": {
  "roles": [
   {
    "id": "SUPER_ADMIN",
    "createdAt": "2026-12-26T16:05:18.763Z",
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
    "updatedAt": "2026-12-26T16:05:20.637Z",
    "worksAs": "OTHER",
    "people": 1
   }
  ],
  "permissions": [
   {
    "id": "patients.read",
    "createdAt": "2026-12-26T16:05:18.684Z",
    "description": "Find patients and see their personal details",
    "module": "Patients",
    "updatedAt": "2026-12-26T16:05:20.500Z",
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
  "createdAt": "2026-12-26T16:05:28.268Z",
  "updatedAt": "2026-12-26T16:05:28.268Z"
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
  "at": "2026-12-26T16:05:28.428Z",
  "lateMinutes": 755,
  "workedMinutes": 0
 },
 "POST /me/attendance/corrections": {
  "employeeId": "6b2fe5bfc7d01a28fba2ceea",
  "day": "2026-12-25",
  "inAt": "2026-12-25T03:30:00.000Z",
  "outAt": "2026-12-25T12:30:00.000Z",
  "reason": "Forgot to check in",
  "status": "REQUESTED",
  "id": "6b2fe5c87b18a255bca385c4",
  "createdAt": "2026-12-26T16:05:28.458Z",
  "updatedAt": "2026-12-26T16:05:28.458Z"
 },
 "GET /attendance/corrections": [
  {
   "id": "6b2fe5c87b18a255bca385c4",
   "employeeId": "6b2fe5bfc7d01a28fba2ceea",
   "day": "2026-12-25",
   "inAt": "2026-12-25T03:30:00.000Z",
   "outAt": "2026-12-25T12:30:00.000Z",
   "reason": "Forgot to check in",
   "status": "REQUESTED",
   "createdAt": "2026-12-26T16:05:28.458Z",
   "updatedAt": "2026-12-26T16:05:28.458Z",
   "employee": {
    "id": "6b2fe5bfc7d01a28fba2ceea",
    "userId": "6b2fe5bec7d01a28fba2cea7",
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
  "at": "2026-12-26T16:05:28.579Z",
  "lateMinutes": 755,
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
    "employeeId": "6b2fe5bfc7d01a28fba2ceea",
    "number": "EMP26-000001",
    "name": "Dr Arjun Iyer",
    "designation": "Consultant",
    "department": "Cardiology",
    "hereNow": true,
    "status": "PRESENT",
    "shift": "GENERAL",
    "inAt": "2026-12-26T16:05:28.428Z",
    "outAt": null,
    "workedMinutes": 0,
    "lateMinutes": 755,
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
    "employeeId": "6b2fe5bfc7d01a28fba2ceea",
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
      "inAt": "2026-12-26T16:05:28.428Z",
      "outAt": null,
      "workedMinutes": 0,
      "lateMinutes": 755,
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
     "lateMinutes": 755,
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
  "id": "6b2fe5c87b18a255bca385cc"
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
    "name": "hms-20261226-213531-manual.hmsbackup",
    "bytes": 993888,
    "at": "2026-12-26T16:05:31.000Z",
    "kind": "MANUAL",
    "records": 15861,
    "by": "Hospital owner",
    "warning": null
   }
  ],
  "history": []
 },
 "POST /backups/{name}/check": {
  "at": "2026-12-26T16:05:31.353Z",
  "records": 15861,
  "patients": 16
 },
 "GET /backups/{name}/file": {
  "file": "backup.hmsbackup"
 },
 "GET /audit-logs": {
  "items": [
   {
    "id": "6b2fe5c77b18a255bca3859b",
    "actorId": "6b2fe5c135383522353d6b8c",
    "actorRole": "PATIENT",
    "action": "patient.consent",
    "patientId": "6b2fe5c17b18a255bca3849f",
    "data": {
     "purpose": "HEALTH_MESSAGES",
     "given": true
    },
    "ip": "127.0.0.1",
    "createdAt": "2026-12-26T16:05:27.164Z",
    "actor": "+919812345678",
    "uhid": "SDH26-000013"
   }
  ],
  "total": 11
 },
 "GET /me/sessions": [
  {
   "id": "6b2fe5c17b18a255bca38494",
   "device": "curl/8.5.0",
   "ip": "127.0.0.1",
   "lastUsedAt": "2026-12-26T16:05:21.498Z",
   "createdAt": "2026-12-26T16:05:21.292Z",
   "current": true
  }
 ],
 "POST /me/attendance/out": {
  "day": "2026-12-26",
  "shift": "GENERAL",
  "checkedIn": false,
  "at": "2026-12-26T16:06:29.480Z",
  "lateMinutes": 755,
  "workedMinutes": 1
 },
 "POST /backups/{name}/restore": {
  "id": "6b2fe6057b18a255bca385d7"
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
  "startsAt": "2026-12-26T17:00:00.000Z",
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
