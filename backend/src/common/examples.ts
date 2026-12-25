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
   "id": "6b2e59f6fecf5f2d0ce444b2",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "hours": []
  }
 ],
 "POST /auth/staff/login": {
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
 },
 "GET /me": {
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
 },
 "POST /me/mfa/start": {
  "secret": "TUZAHBG634UQFBG36WGOQFCTYAKUNLXB",
  "uri": "otpauth://totp/Hospital%..."
 },
 "POST /me/mfa/confirm": {
  "recoveryCodes": [
   "0dc9d5514f",
   "0ccf0b03b0",
   "b879c3b353",
   "862267e434"
  ]
 },
 "POST /auth/staff/mfa": {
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
 },
 "POST /auth/refresh": {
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
 },
 "POST /auth/patient/code": {
  "sent": true,
  "expiresInSeconds": 300
 },
 "POST /auth/patient/login": {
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
  "registeredBy": "6b2e59f6fecf5f2d0ce444de",
  "source": "FRONT_DESK",
  "id": "6b2e59f8e82ac2aace469e38",
  "createdAt": "2026-12-25T11:56:40.248Z",
  "updatedAt": "2026-12-25T11:56:40.248Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /patients": {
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
 },
 "GET /patients/{id}": {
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
 },
 "PATCH /patients/{id}": {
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
 },
 "GET /staff/clinical": [
  {
   "id": "6b2e59f6fecf5f2d0ce444dc",
   "role": "DOCTOR",
   "name": "Dr Arjun Iyer"
  }
 ],
 "POST /patients/{id}/consents": {
  "patientId": "6b2e59f8e82ac2aace469e38",
  "purpose": "HEALTH_MESSAGES",
  "given": true,
  "noticeVersion": "1",
  "method": "SIGNED_FORM",
  "givenBy": "Sunita Bose",
  "recordedBy": "6b2e59f6fecf5f2d0ce444de",
  "id": "6b2e59f8e82ac2aace469e42",
  "createdAt": "2026-12-25T11:56:40.404Z"
 },
 "PUT /patients/{id}/medical": {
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
 },
 "GET /patients/{id}/medical": {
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
 },
 "GET /patients/{id}/access-log": {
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
 },
 "POST /my/patients/claim": {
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
 },
 "POST /my/patients": {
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
 },
 "GET /my/patients": [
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
 ],
 "GET /settings": {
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
 },
 "PUT /settings": {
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
 },
 "GET /departments/all": [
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
 ],
 "POST /departments": {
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
 },
 "PATCH /departments/{id}": {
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
 },
 "GET /doctors": [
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
 ],
 "GET /doctors/all": [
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
 ],
 "GET /doctors/{id}/slots": [
  {
   "startsAt": "2026-12-28T03:30:00.000Z",
   "room": "104",
   "free": true
  }
 ],
 "POST /doctors": {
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
 },
 "POST /doctors/{id}/leaves": {
  "appointments": []
 },
 "POST /appointments": {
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
 },
 "POST /appointments/{id}/move": {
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
 },
 "GET /appointments": {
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
 },
 "POST /appointments/walk-in": {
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
  "encounterId": "6b2e59f9e82ac2aace469e6e"
 },
 "POST /appointments/{id}/check-in": {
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
 },
 "POST /encounters/{id}/vitals": {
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
 },
 "POST /encounters/{id}/notes": {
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
 },
 "PUT /records/{recordId}": {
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
 },
 "GET /records/{recordId}": [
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
 ],
 "POST /encounters/{id}/prescriptions": {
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
 },
 "GET /encounters/{id}": {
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
 },
 "GET /patients/{id}/encounters": [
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
 ],
 "POST /emergency": {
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
 },
 "GET /emergency": [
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
 ],
 "POST /admissions": {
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
 },
 "GET /admissions": {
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
 },
 "GET /admissions/{id}": {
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
 },
 "POST /admissions/{id}/move": {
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
 },
 "POST /encounters/{id}/nursing": {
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
 },
 "POST /my/appointments": {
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
 },
 "GET /my/appointments": [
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
 },
 "GET /departments/{id}": {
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
 },
 "POST /wards": {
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
 },
 "POST /wards/{id}/beds": [
  {
   "id": "6b2e59f9e82ac2aace469ea6",
   "number": "901",
   "status": "AVAILABLE"
  }
 ],
 "GET /wards": [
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
 ],
 "POST /services": {
  "code": "ECG-1",
  "name": "ECG",
  "kind": "PROCEDURE",
  "pricePaise": 30000,
  "gstBps": 0,
  "active": true,
  "id": "6b2e59fae82ac2aace469ead",
  "createdAt": "2026-12-25T11:56:42.004Z",
  "updatedAt": "2026-12-25T11:56:42.004Z"
 },
 "GET /services": {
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
 },
 "POST /holidays": {
  "day": "2027-08-15",
  "name": "Independence Day",
  "id": "6b2e59fae82ac2aace469eb0",
  "createdAt": "2026-12-25T11:56:42.064Z",
  "updatedAt": "2026-12-25T11:56:42.064Z"
 },
 "GET /holidays": [
  {
   "id": "6b2e59fae82ac2aace469eb0",
   "day": "2027-08-15",
   "name": "Independence Day",
   "createdAt": "2026-12-25T11:56:42.064Z",
   "updatedAt": "2026-12-25T11:56:42.064Z"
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
    "sent": 5,
    "waiting": 1,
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
 },
 "GET /dashboard": {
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
 },
 "GET /server-logs": {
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
 },
 "POST /staff": {
  "id": "6b2e59fae82ac2aace469eba",
  "name": "Ritu Das",
  "email": "ritu@example.com",
  "role": "NURSE",
  "status": "ACTIVE"
 },
 "GET /staff": {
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
 },
 "GET /roles": {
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
 },
 "GET /audit-logs": {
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
 },
 "GET /me/sessions": [
  {
   "id": "6b2e59f8e82ac2aace469e2d",
   "device": "curl/8.5.0",
   "ip": "127.0.0.1",
   "lastUsedAt": "2026-12-25T11:56:40.171Z",
   "createdAt": "2026-12-25T11:56:40.005Z",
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
  "from": "2027-01-04",
  "to": "2027-01-06",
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
  "followUpOn": "2027-01-08"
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
