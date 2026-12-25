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
   "id": "6b2ea62e17dba9900c84e297",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "hours": []
  }
 ],
 "POST /auth/staff/login": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2ea630c1d5c1fe3d0eaaeb...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2ea62e17dba9900c84e295",
   "role": "SUPER_ADMIN",
   "name": "Hospital owner",
   "email": "owner@test.local",
   "mobile": null
  }
 },
 "GET /me": {
  "id": "6b2ea62e17dba9900c84e2c3",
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
  "secret": "QHSRGPH3PHGILMH2OM2LMZ5MNFDSJEF3",
  "uri": "otpauth://totp/Hospital%..."
 },
 "POST /me/mfa/confirm": {
  "recoveryCodes": [
   "062d739e91",
   "97bb6778aa",
   "1531c5dd1c",
   "aefa26f4f3"
  ]
 },
 "POST /auth/staff/mfa": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2ea630c1d5c1fe3d0eaaf4...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2ea62e17dba9900c84e295",
   "role": "SUPER_ADMIN",
   "name": "Hospital owner",
   "email": "owner@test.local",
   "mobile": null
  }
 },
 "POST /auth/refresh": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2ea630c1d5c1fe3d0eaaef...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2ea62e17dba9900c84e2c3",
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
  "refreshToken": "6b2ea630c1d5c1fe3d0eaaf8...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2ea630d2ba7245f7772359",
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
  "registeredBy": "6b2ea62e17dba9900c84e2c3",
  "source": "FRONT_DESK",
  "id": "6b2ea631c1d5c1fe3d0eaafa",
  "createdAt": "2026-12-25T17:21:53.044Z",
  "updatedAt": "2026-12-25T17:21:53.044Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /patients": {
  "items": [
   {
    "id": "6b2ea631c1d5c1fe3d0eaafa",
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
    "createdAt": "2026-12-25T17:21:53.044Z"
   }
  ],
  "total": 1
 },
 "GET /patients/{id}": {
  "id": "6b2ea631c1d5c1fe3d0eaafa",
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
  "registeredBy": "6b2ea62e17dba9900c84e2c3",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T17:21:53.044Z",
  "updatedAt": "2026-12-25T17:21:53.044Z",
  "version": 0,
  "abhaLast4": null,
  "consents": [
   {
    "id": "6b2ea631c1d5c1fe3d0eaafb",
    "patientId": "6b2ea631c1d5c1fe3d0eaafa",
    "purpose": "TREATMENT",
    "given": true,
    "noticeVersion": "1",
    "method": "SIGNED_FORM",
    "givenBy": "Sunita Bose",
    "recordedBy": "6b2ea62e17dba9900c84e2c3",
    "createdAt": "2026-12-25T17:21:53.046Z"
   }
  ],
  "mayOpenMedical": false
 },
 "PATCH /patients/{id}": {
  "id": "6b2ea631c1d5c1fe3d0eaafa",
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
  "registeredBy": "6b2ea62e17dba9900c84e2c3",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T17:21:53.044Z",
  "updatedAt": "2026-12-25T17:21:53.133Z",
  "version": 1,
  "abhaLast4": null
 },
 "GET /staff/clinical": [
  {
   "id": "6b2ea62e17dba9900c84e2c1",
   "role": "DOCTOR",
   "name": "Dr Arjun Iyer"
  }
 ],
 "POST /patients/{id}/consents": {
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "purpose": "HEALTH_MESSAGES",
  "given": true,
  "noticeVersion": "1",
  "method": "SIGNED_FORM",
  "givenBy": "Sunita Bose",
  "recordedBy": "6b2ea62e17dba9900c84e2c3",
  "id": "6b2ea631c1d5c1fe3d0eab04",
  "createdAt": "2026-12-25T17:21:53.245Z"
 },
 "PUT /patients/{id}/medical": {
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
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
  "authorId": "6b2ea62e17dba9900c84e2c1",
  "id": "6b2ea631c1d5c1fe3d0eab06",
  "createdAt": "2026-12-25T17:21:53.278Z",
  "author": "Dr Arjun Iyer"
 },
 "GET /patients/{id}/medical": {
  "current": {
   "id": "6b2ea631c1d5c1fe3d0eab06",
   "patientId": "6b2ea631c1d5c1fe3d0eaafa",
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
   "authorId": "6b2ea62e17dba9900c84e2c1",
   "createdAt": "2026-12-25T17:21:53.278Z",
   "author": "Dr Arjun Iyer"
  },
  "earlier": []
 },
 "GET /patients/{id}/access-log": {
  "items": [
   {
    "id": "6b2ea631c1d5c1fe3d0eab09",
    "actorId": "6b2ea62e17dba9900c84e295",
    "actorRole": "SUPER_ADMIN",
    "action": "patient.status",
    "patientId": "6b2ea631c1d5c1fe3d0eaafa",
    "data": {
     "status": "ACTIVE",
     "reason": "Checked at the front desk"
    },
    "ip": "127.0.0.1",
    "createdAt": "2026-12-25T17:21:53.335Z",
    "actor": "Hospital owner"
   }
  ],
  "total": 8
 },
 "POST /my/patients/claim": {
  "id": "6b2ea631c1d5c1fe3d0eaafa",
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
   "6b2ea62e17dba9900c84e2c1"
  ],
  "status": "ACTIVE",
  "registeredBy": "6b2ea62e17dba9900c84e2c3",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T17:21:53.044Z",
  "updatedAt": "2026-12-25T17:21:53.382Z",
  "statusReason": "Checked at the front desk",
  "accountId": "6b2ea630d2ba7245f7772359",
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
  "accountId": "6b2ea630d2ba7245f7772359",
  "relation": "Daughter",
  "careTeam": [],
  "status": "ACTIVE",
  "registeredBy": "6b2ea630d2ba7245f7772359",
  "source": "APP",
  "id": "6b2ea631c1d5c1fe3d0eab0d",
  "createdAt": "2026-12-25T17:21:53.421Z",
  "updatedAt": "2026-12-25T17:21:53.421Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /my/patients": [
  {
   "id": "6b2ea631c1d5c1fe3d0eaafa",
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
   "createdAt": "2026-12-25T17:21:53.044Z",
   "updatedAt": "2026-12-25T17:21:53.382Z",
   "accountId": "6b2ea630d2ba7245f7772359",
   "relation": "Self",
   "version": 2,
   "abhaLast4": null
  }
 ],
 "GET /settings": {
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-25T17:21:50.436Z",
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
  "updatedAt": "2026-12-25T17:21:52.311Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
 },
 "PUT /settings": {
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-25T17:21:50.436Z",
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
  "updatedAt": "2026-12-25T17:21:53.496Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
 },
 "GET /departments/all": [
  {
   "id": "6b2ea62e17dba9900c84e297",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "rooms": [],
   "active": true,
   "hours": [],
   "createdAt": "2026-12-25T17:21:50.504Z",
   "updatedAt": "2026-12-25T17:21:50.504Z",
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
  "id": "6b2ea631c1d5c1fe3d0eab14",
  "createdAt": "2026-12-25T17:21:53.605Z",
  "updatedAt": "2026-12-25T17:21:53.605Z"
 },
 "PATCH /departments/{id}": {
  "id": "6b2ea631c1d5c1fe3d0eab14",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-25T17:21:53.605Z",
  "updatedAt": "2026-12-25T17:21:53.641Z",
  "extension": "204"
 },
 "GET /doctors": [
  {
   "id": "6b2ea62f17dba9900c84e2e2",
   "departmentId": "6b2ea62e17dba9900c84e297",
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
   "slug": "dr-arjun-iyer-e2c1",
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
   "id": "6b2ea62f17dba9900c84e2e2",
   "departmentId": "6b2ea62e17dba9900c84e297",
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
   "slug": "dr-arjun-iyer-e2c1",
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
   "userId": "6b2ea62e17dba9900c84e2c1",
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
  "departmentId": "6b2ea62e17dba9900c84e297",
  "qualifications": [],
  "specialities": [],
  "languages": [],
  "slug": "dr-neha-sen-ab17",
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
  "id": "6b2ea631c1d5c1fe3d0eab1b",
  "name": "Dr Neha Sen",
  "department": "Cardiology",
  "registrationNumber": "KMC-12345",
  "userId": "6b2ea631c1d5c1fe3d0eab17",
  "active": true,
  "listed": true,
  "leaves": []
 },
 "POST /doctors/{id}/leaves": {
  "appointments": []
 },
 "POST /appointments": {
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "doctorId": "6b2ea62f17dba9900c84e2e2",
  "departmentId": "6b2ea62e17dba9900c84e297",
  "startsAt": "2026-12-28T03:30:00.000Z",
  "endsAt": "2026-12-28T03:50:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2ea62e17dba9900c84e2c3",
  "id": "6b2ea631c1d5c1fe3d0eab20",
  "createdAt": "2026-12-25T17:21:53.935Z",
  "updatedAt": "2026-12-25T17:21:53.935Z",
  "patient": {
   "id": "6b2ea631c1d5c1fe3d0eaafa",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
 },
 "POST /appointments/{id}/move": {
  "id": "6b2ea631c1d5c1fe3d0eab20",
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "doctorId": "6b2ea62f17dba9900c84e2e2",
  "departmentId": "6b2ea62e17dba9900c84e297",
  "startsAt": "2026-12-28T04:10:00.000Z",
  "endsAt": "2026-12-28T04:30:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2ea62e17dba9900c84e2c3",
  "createdAt": "2026-12-25T17:21:53.935Z",
  "updatedAt": "2026-12-25T17:21:53.985Z",
  "patient": {
   "id": "6b2ea631c1d5c1fe3d0eaafa",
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
    "id": "6b2ea631c1d5c1fe3d0eab20",
    "patientId": "6b2ea631c1d5c1fe3d0eaafa",
    "doctorId": "6b2ea62f17dba9900c84e2e2",
    "departmentId": "6b2ea62e17dba9900c84e297",
    "startsAt": "2026-12-28T04:10:00.000Z",
    "endsAt": "2026-12-28T04:30:00.000Z",
    "kind": "NEW",
    "source": "FRONT_DESK",
    "reason": "Short of breath on stairs",
    "status": "BOOKED",
    "open": true,
    "bookedBy": "6b2ea62e17dba9900c84e2c3",
    "createdAt": "2026-12-25T17:21:53.935Z",
    "updatedAt": "2026-12-25T17:21:53.985Z",
    "patient": {
     "id": "6b2ea631c1d5c1fe3d0eaafa",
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
  "id": "6b2ea632c1d5c1fe3d0eab31",
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "doctorId": "6b2ea62f17dba9900c84e2e2",
  "departmentId": "6b2ea62e17dba9900c84e297",
  "startsAt": "2026-12-25T17:21:54.101Z",
  "endsAt": "2026-12-25T17:41:54.101Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b2ea62e17dba9900c84e2c3",
  "createdAt": "2026-12-25T17:21:54.104Z",
  "updatedAt": "2026-12-25T17:21:54.112Z",
  "checkedInAt": "2026-12-25T17:21:54.112Z",
  "encounterId": "6b2ea632c1d5c1fe3d0eab32",
  "token": 1,
  "patient": {
   "id": "6b2ea631c1d5c1fe3d0eaafa",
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
  "encounterId": "6b2ea632c1d5c1fe3d0eab32"
 },
 "POST /appointments/{id}/check-in": {
  "id": "6b2ea632c1d5c1fe3d0eab31",
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "doctorId": "6b2ea62f17dba9900c84e2e2",
  "departmentId": "6b2ea62e17dba9900c84e297",
  "startsAt": "2026-12-25T17:21:54.101Z",
  "endsAt": "2026-12-25T17:41:54.101Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b2ea62e17dba9900c84e2c3",
  "createdAt": "2026-12-25T17:21:54.104Z",
  "updatedAt": "2026-12-25T17:21:54.112Z",
  "checkedInAt": "2026-12-25T17:21:54.112Z",
  "encounterId": "6b2ea632c1d5c1fe3d0eab32",
  "token": 1,
  "patient": {
   "id": "6b2ea631c1d5c1fe3d0eaafa",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
 },
 "POST /encounters/{id}/vitals": {
  "recordId": "f1582864-ba65-486b-b769-974bf99af1e5",
  "version": 1,
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "encounterId": "6b2ea632c1d5c1fe3d0eab32",
  "kind": "VITALS",
  "vitals": {
   "takenAt": "2026-12-25T17:21:54.267Z",
   "takenBy": "6b2ea62e17dba9900c84e2c1",
   "systolic": 150,
   "diastolic": 95,
   "pulse": 88,
   "temperatureC": 37.1,
   "spo2": 97
  },
  "authorId": "6b2ea62e17dba9900c84e2c1",
  "signedAt": "2026-12-25T17:21:54.267Z",
  "id": "6b2ea632c1d5c1fe3d0eab36",
  "diagnoses": [],
  "createdAt": "2026-12-25T17:21:54.268Z",
  "author": "Dr Arjun Iyer"
 },
 "POST /encounters/{id}/notes": {
  "recordId": "e2d518c5-d7d2-4a0d-84d0-233cbdfbe186",
  "version": 1,
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "encounterId": "6b2ea632c1d5c1fe3d0eab32",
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
  "authorId": "6b2ea62e17dba9900c84e2c1",
  "signedAt": "2026-12-25T17:21:54.298Z",
  "id": "6b2ea632c1d5c1fe3d0eab38",
  "createdAt": "2026-12-25T17:21:54.299Z",
  "author": "Dr Arjun Iyer"
 },
 "PUT /records/{recordId}": {
  "recordId": "e2d518c5-d7d2-4a0d-84d0-233cbdfbe186",
  "version": 2,
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "encounterId": "6b2ea632c1d5c1fe3d0eab32",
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
  "authorId": "6b2ea62e17dba9900c84e2c1",
  "signedAt": "2026-12-25T17:21:54.319Z",
  "changeReason": "Typing mistake",
  "id": "6b2ea632c1d5c1fe3d0eab3a",
  "createdAt": "2026-12-25T17:21:54.320Z",
  "author": "Dr Arjun Iyer"
 },
 "GET /records/{recordId}": [
  {
   "id": "6b2ea632c1d5c1fe3d0eab3a",
   "recordId": "e2d518c5-d7d2-4a0d-84d0-233cbdfbe186",
   "version": 2,
   "patientId": "6b2ea631c1d5c1fe3d0eaafa",
   "encounterId": "6b2ea632c1d5c1fe3d0eab32",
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
   "authorId": "6b2ea62e17dba9900c84e2c1",
   "signedAt": "2026-12-25T17:21:54.319Z",
   "changeReason": "Typing mistake",
   "createdAt": "2026-12-25T17:21:54.320Z",
   "author": "Dr Arjun Iyer"
  }
 ],
 "POST /encounters/{id}/prescriptions": {
  "number": "RX26-000001",
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "encounterId": "6b2ea632c1d5c1fe3d0eab32",
  "doctorId": "6b2ea62f17dba9900c84e2e2",
  "signedAt": "2026-12-25T17:21:54.372Z",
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
  "id": "6b2ea632c1d5c1fe3d0eab3d",
  "createdAt": "2026-12-25T17:21:54.373Z",
  "updatedAt": "2026-12-25T17:21:54.373Z"
 },
 "GET /encounters/{id}": {
  "id": "6b2ea632c1d5c1fe3d0eab32",
  "number": "OP26-000001",
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "kind": "OPD",
  "departmentId": "6b2ea62e17dba9900c84e297",
  "doctorId": "6b2ea62f17dba9900c84e2e2",
  "appointmentId": "6b2ea632c1d5c1fe3d0eab31",
  "complaint": "Cough",
  "startedAt": "2026-12-25T17:21:54.109Z",
  "status": "OPEN",
  "createdAt": "2026-12-25T17:21:54.110Z",
  "updatedAt": "2026-12-25T17:21:54.110Z",
  "doctor": "Dr Arjun Iyer",
  "department": "Cardiology",
  "patient": {
   "id": "6b2ea631c1d5c1fe3d0eaafa",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678",
   "status": "ACTIVE"
  },
  "summary": {
   "id": "6b2ea631c1d5c1fe3d0eab06",
   "patientId": "6b2ea631c1d5c1fe3d0eaafa",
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
   "authorId": "6b2ea62e17dba9900c84e2c1",
   "createdAt": "2026-12-25T17:21:53.278Z"
  },
  "notes": [
   {
    "id": "6b2ea632c1d5c1fe3d0eab3a",
    "recordId": "e2d518c5-d7d2-4a0d-84d0-233cbdfbe186",
    "version": 2,
    "patientId": "6b2ea631c1d5c1fe3d0eaafa",
    "encounterId": "6b2ea632c1d5c1fe3d0eab32",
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
    "authorId": "6b2ea62e17dba9900c84e2c1",
    "signedAt": "2026-12-25T17:21:54.319Z",
    "changeReason": "Typing mistake",
    "createdAt": "2026-12-25T17:21:54.320Z",
    "author": "Dr Arjun Iyer",
    "firstWrittenAt": "2026-12-25T17:21:54.299Z"
   }
  ],
  "prescriptions": [
   {
    "id": "6b2ea632c1d5c1fe3d0eab3d",
    "number": "RX26-000001",
    "patientId": "6b2ea631c1d5c1fe3d0eaafa",
    "encounterId": "6b2ea632c1d5c1fe3d0eab32",
    "doctorId": "6b2ea62f17dba9900c84e2e2",
    "signedAt": "2026-12-25T17:21:54.372Z",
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
    "createdAt": "2026-12-25T17:21:54.373Z",
    "updatedAt": "2026-12-25T17:21:54.403Z"
   }
  ],
  "admissionId": null
 },
 "GET /patients/{id}/encounters": [
  {
   "id": "6b2ea632c1d5c1fe3d0eab32",
   "number": "OP26-000001",
   "patientId": "6b2ea631c1d5c1fe3d0eaafa",
   "kind": "OPD",
   "departmentId": "6b2ea62e17dba9900c84e297",
   "doctorId": "6b2ea62f17dba9900c84e2e2",
   "appointmentId": "6b2ea632c1d5c1fe3d0eab31",
   "complaint": "Cough",
   "startedAt": "2026-12-25T17:21:54.109Z",
   "status": "OPEN",
   "createdAt": "2026-12-25T17:21:54.110Z",
   "updatedAt": "2026-12-25T17:21:54.110Z",
   "doctor": "Dr Arjun Iyer",
   "notes": [
    {
     "id": "6b2ea632c1d5c1fe3d0eab3a",
     "recordId": "e2d518c5-d7d2-4a0d-84d0-233cbdfbe186",
     "version": 2,
     "patientId": "6b2ea631c1d5c1fe3d0eaafa",
     "encounterId": "6b2ea632c1d5c1fe3d0eab32",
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
     "authorId": "6b2ea62e17dba9900c84e2c1",
     "signedAt": "2026-12-25T17:21:54.319Z",
     "changeReason": "Typing mistake",
     "createdAt": "2026-12-25T17:21:54.320Z",
     "author": "Dr Arjun Iyer",
     "firstWrittenAt": "2026-12-25T17:21:54.299Z"
    }
   ],
   "prescriptions": [
    {
     "id": "6b2ea632c1d5c1fe3d0eab3d",
     "number": "RX26-000001",
     "patientId": "6b2ea631c1d5c1fe3d0eaafa",
     "encounterId": "6b2ea632c1d5c1fe3d0eab32",
     "doctorId": "6b2ea62f17dba9900c84e2e2",
     "signedAt": "2026-12-25T17:21:54.372Z",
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
     "createdAt": "2026-12-25T17:21:54.373Z",
     "updatedAt": "2026-12-25T17:21:54.403Z"
    }
   ]
  }
 ],
 "POST /emergency": {
  "number": "EM26-000001",
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "kind": "EMERGENCY",
  "departmentId": "6b2ea62e17dba9900c84e29b",
  "triage": "RED",
  "complaint": "Road accident",
  "startedAt": "2026-12-25T17:21:54.576Z",
  "status": "OPEN",
  "id": "6b2ea632c1d5c1fe3d0eab47",
  "createdAt": "2026-12-25T17:21:54.576Z",
  "updatedAt": "2026-12-25T17:21:54.576Z"
 },
 "GET /emergency": [
  {
   "id": "6b2ea632c1d5c1fe3d0eab47",
   "number": "EM26-000001",
   "patientId": "6b2ea632c1d5c1fe3d0eab45",
   "kind": "EMERGENCY",
   "departmentId": "6b2ea62e17dba9900c84e29b",
   "triage": "RED",
   "complaint": "Road accident",
   "startedAt": "2026-12-25T17:21:54.576Z",
   "status": "OPEN",
   "createdAt": "2026-12-25T17:21:54.576Z",
   "updatedAt": "2026-12-25T17:21:54.576Z",
   "patient": {
    "id": "6b2ea632c1d5c1fe3d0eab45",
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
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "encounterId": "6b2ea632c1d5c1fe3d0eab4a",
  "departmentId": "6b2ea62e17dba9900c84e297",
  "doctorId": "6b2ea62f17dba9900c84e2e2",
  "admittedAt": "2026-12-25T17:21:54.696Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "id": "6b2ea632c1d5c1fe3d0eab4b",
  "createdAt": "2026-12-25T17:21:54.701Z",
  "updatedAt": "2026-12-25T17:21:54.701Z",
  "patient": {
   "id": "6b2ea632c1d5c1fe3d0eab45",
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
    "from": "2026-12-25T17:21:54.696Z",
    "to": null
   }
  ],
  "bed": {
   "bed": "ICU-1",
   "ward": "Intensive care",
   "from": "2026-12-25T17:21:54.696Z",
   "to": null
  }
 },
 "GET /admissions": {
  "items": [
   {
    "id": "6b2ea632c1d5c1fe3d0eab4b",
    "number": "IP26-000001",
    "patientId": "6b2ea632c1d5c1fe3d0eab45",
    "encounterId": "6b2ea632c1d5c1fe3d0eab4a",
    "departmentId": "6b2ea62e17dba9900c84e297",
    "doctorId": "6b2ea62f17dba9900c84e2e2",
    "admittedAt": "2026-12-25T17:21:54.696Z",
    "reason": "Observation after an accident",
    "payer": "SELF",
    "status": "ADMITTED",
    "open": true,
    "createdAt": "2026-12-25T17:21:54.701Z",
    "updatedAt": "2026-12-25T17:21:54.701Z",
    "patient": {
     "id": "6b2ea632c1d5c1fe3d0eab45",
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
      "from": "2026-12-25T17:21:54.696Z",
      "to": null
     }
    ],
    "bed": {
     "bed": "ICU-1",
     "ward": "Intensive care",
     "from": "2026-12-25T17:21:54.696Z",
     "to": null
    }
   }
  ],
  "total": 1
 },
 "GET /admissions/{id}": {
  "id": "6b2ea632c1d5c1fe3d0eab4b",
  "number": "IP26-000001",
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "encounterId": "6b2ea632c1d5c1fe3d0eab4a",
  "departmentId": "6b2ea62e17dba9900c84e297",
  "doctorId": "6b2ea62f17dba9900c84e2e2",
  "admittedAt": "2026-12-25T17:21:54.696Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-25T17:21:54.701Z",
  "updatedAt": "2026-12-25T17:21:54.701Z",
  "patient": {
   "id": "6b2ea632c1d5c1fe3d0eab45",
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
    "from": "2026-12-25T17:21:54.696Z",
    "to": null
   }
  ],
  "bed": {
   "bed": "ICU-1",
   "ward": "Intensive care",
   "from": "2026-12-25T17:21:54.696Z",
   "to": null
  }
 },
 "POST /admissions/{id}/move": {
  "id": "6b2ea632c1d5c1fe3d0eab4b",
  "number": "IP26-000001",
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "encounterId": "6b2ea632c1d5c1fe3d0eab4a",
  "departmentId": "6b2ea62e17dba9900c84e297",
  "doctorId": "6b2ea62f17dba9900c84e2e2",
  "admittedAt": "2026-12-25T17:21:54.696Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-25T17:21:54.701Z",
  "updatedAt": "2026-12-25T17:21:54.701Z",
  "patient": {
   "id": "6b2ea632c1d5c1fe3d0eab45",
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
    "from": "2026-12-25T17:21:54.696Z",
    "to": "2026-12-25T17:21:54.808Z"
   }
  ],
  "bed": {
   "bed": "ICU-2",
   "ward": "Intensive care",
   "from": "2026-12-25T17:21:54.808Z",
   "to": null
  }
 },
 "POST /encounters/{id}/nursing": {
  "recordId": "7130ab43-67d2-48cf-8d63-0f6c11fd460d",
  "version": 1,
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "encounterId": "6b2ea632c1d5c1fe3d0eab4a",
  "kind": "NURSING_NOTE",
  "text": {
   "body": "Slept well"
  },
  "authorId": "6b2ea62e17dba9900c84e2c1",
  "signedAt": "2026-12-25T17:21:54.849Z",
  "id": "6b2ea632c1d5c1fe3d0eab50",
  "diagnoses": [],
  "createdAt": "2026-12-25T17:21:54.850Z",
  "author": "Dr Arjun Iyer"
 },
 "POST /admissions/{id}/discharge": {
  "balancePaise": 900000
 },
 "POST /my/appointments": {
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "doctorId": "6b2ea62f17dba9900c84e2e2",
  "departmentId": "6b2ea62e17dba9900c84e297",
  "startsAt": "2026-12-28T04:50:00.000Z",
  "endsAt": "2026-12-28T05:10:00.000Z",
  "kind": "NEW",
  "source": "APP",
  "reason": "Follow-up",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2ea630d2ba7245f7772359",
  "id": "6b2ea633c1d5c1fe3d0eab5c",
  "createdAt": "2026-12-25T17:21:55.061Z",
  "updatedAt": "2026-12-25T17:21:55.061Z",
  "patient": {
   "id": "6b2ea631c1d5c1fe3d0eaafa",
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
   "id": "6b2ea633c1d5c1fe3d0eab5c",
   "patientId": "6b2ea631c1d5c1fe3d0eaafa",
   "doctorId": "6b2ea62f17dba9900c84e2e2",
   "departmentId": "6b2ea62e17dba9900c84e297",
   "startsAt": "2026-12-28T04:50:00.000Z",
   "endsAt": "2026-12-28T05:10:00.000Z",
   "kind": "NEW",
   "source": "APP",
   "reason": "Follow-up",
   "status": "BOOKED",
   "open": true,
   "createdAt": "2026-12-25T17:21:55.061Z",
   "updatedAt": "2026-12-25T17:21:55.061Z",
   "patient": {
    "id": "6b2ea631c1d5c1fe3d0eaafa",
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
   "updatedAt": "2026-12-25T17:21:53.278Z"
  },
  "visits": [
   {
    "id": "6b2ea632c1d5c1fe3d0eab32",
    "number": "OP26-000001",
    "kind": "OPD",
    "doctorId": "6b2ea62f17dba9900c84e2e2",
    "startedAt": "2026-12-25T17:21:54.109Z",
    "status": "CLOSED",
    "endedAt": "2026-12-25T17:21:54.524Z",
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
   "id": "6b2ea62f17dba9900c84e2e7",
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
   "createdAt": "2026-12-25T17:21:51.143Z",
   "updatedAt": "2026-12-25T17:21:51.143Z"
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
  "id": "6b2ea633c1d5c1fe3d0eab77",
  "createdAt": "2026-12-25T17:21:55.613Z",
  "updatedAt": "2026-12-25T17:21:55.613Z"
 },
 "POST /lab/orders": {
  "number": "LB26-000001",
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "encounterId": "6b2ea633c1d5c1fe3d0eab73",
  "orderedBy": "6b2ea62e17dba9900c84e2c1",
  "priority": "URGENT",
  "tests": [
   {
    "testId": "6b2ea62f17dba9900c84e2e6",
    "code": "CBC",
    "name": "Complete blood count",
    "pricePaise": 35000,
    "status": "ORDERED"
   }
  ],
  "status": "ORDERED",
  "id": "6b2ea633c1d5c1fe3d0eab7a",
  "createdAt": "2026-12-25T17:21:55.662Z",
  "updatedAt": "2026-12-25T17:21:55.662Z"
 },
 "GET /lab/orders": {
  "items": [
   {
    "id": "6b2ea633c1d5c1fe3d0eab7a",
    "number": "LB26-000001",
    "patientId": "6b2ea632c1d5c1fe3d0eab45",
    "encounterId": "6b2ea633c1d5c1fe3d0eab73",
    "orderedBy": "6b2ea62e17dba9900c84e2c1",
    "priority": "URGENT",
    "tests": [
     {
      "testId": "6b2ea62f17dba9900c84e2e6",
      "code": "CBC",
      "name": "Complete blood count",
      "pricePaise": 35000,
      "status": "ORDERED",
      "sample": "Blood, lavender tube"
     }
    ],
    "status": "ORDERED",
    "createdAt": "2026-12-25T17:21:55.662Z",
    "updatedAt": "2026-12-25T17:21:55.662Z",
    "patient": {
     "id": "6b2ea632c1d5c1fe3d0eab45",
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
  "orderId": "6b2ea633c1d5c1fe3d0eab7a",
  "testId": "6b2ea62f17dba9900c84e2e6",
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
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
  "enteredBy": "6b2ea62e17dba9900c84e2c6",
  "critical": true,
  "id": "6b2ea633c1d5c1fe3d0eab82",
  "createdAt": "2026-12-25T17:21:55.827Z",
  "updatedAt": "2026-12-25T17:21:55.827Z"
 },
 "GET /lab/critical": [
  {
   "id": "6b2ea633c1d5c1fe3d0eab82",
   "orderId": "6b2ea633c1d5c1fe3d0eab7a",
   "patient": {
    "id": "6b2ea632c1d5c1fe3d0eab45",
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
   "at": "2026-12-25T17:21:55.827Z"
  }
 ],
 "GET /lab/orders/{id}": {
  "id": "6b2ea633c1d5c1fe3d0eab7a",
  "number": "LB26-000001",
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "encounterId": "6b2ea633c1d5c1fe3d0eab73",
  "orderedBy": "6b2ea62e17dba9900c84e2c1",
  "priority": "URGENT",
  "tests": [
   {
    "testId": "6b2ea62f17dba9900c84e2e6",
    "code": "CBC",
    "name": "Complete blood count",
    "pricePaise": 35000,
    "status": "RELEASED"
   }
  ],
  "status": "PARTLY_RELEASED",
  "createdAt": "2026-12-25T17:21:55.662Z",
  "updatedAt": "2026-12-25T17:21:55.907Z",
  "collectedAt": "2026-12-25T17:21:55.792Z",
  "collectedBy": "6b2ea62e17dba9900c84e2c6",
  "sampleBarcode": "LB26-000001",
  "patient": {
   "id": "6b2ea632c1d5c1fe3d0eab45",
   "name": "Unknown person",
   "uhid": "SDH26-000015",
   "gender": "MALE",
   "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "definitions": [
   {
    "id": "6b2ea62f17dba9900c84e2e6",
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
    "createdAt": "2026-12-25T17:21:51.142Z",
    "updatedAt": "2026-12-25T17:21:51.142Z"
   }
  ],
  "results": [
   {
    "id": "6b2ea633c1d5c1fe3d0eab82",
    "orderId": "6b2ea633c1d5c1fe3d0eab7a",
    "testId": "6b2ea62f17dba9900c84e2e6",
    "patientId": "6b2ea632c1d5c1fe3d0eab45",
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
    "enteredBy": "6b2ea62e17dba9900c84e2c6",
    "critical": true,
    "createdAt": "2026-12-25T17:21:55.827Z",
    "updatedAt": "2026-12-25T17:21:55.911Z",
    "acknowledgedAt": "2026-12-25T17:21:55.883Z",
    "acknowledgedBy": "6b2ea62e17dba9900c84e2c1",
    "releasedAt": "2026-12-25T17:21:55.911Z",
    "releasedBy": "6b2ea62e17dba9900c84e2c1"
   }
  ]
 },
 "GET /lab/orders/{id}/pdf": {
  "file": "report.pdf"
 },
 "GET /lab/patients/{id}/results": [
  {
   "id": "6b2ea633c1d5c1fe3d0eab82",
   "orderId": "6b2ea633c1d5c1fe3d0eab7a",
   "testId": "6b2ea62f17dba9900c84e2e6",
   "patientId": "6b2ea632c1d5c1fe3d0eab45",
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
   "enteredBy": "6b2ea62e17dba9900c84e2c6",
   "critical": true,
   "createdAt": "2026-12-25T17:21:55.827Z",
   "updatedAt": "2026-12-25T17:21:55.911Z",
   "acknowledgedAt": "2026-12-25T17:21:55.883Z",
   "acknowledgedBy": "6b2ea62e17dba9900c84e2c1",
   "releasedAt": "2026-12-25T17:21:55.911Z",
   "releasedBy": "6b2ea62e17dba9900c84e2c1",
   "order": "LB26-000001",
   "test": "Complete blood count",
   "section": "HAEMATOLOGY"
  }
 ],
 "GET /medicines/names": [
  {
   "id": "6b2ea62f17dba9900c84e2f8",
   "name": "Amlodipine",
   "form": "tablet",
   "strength": "5 mg",
   "label": "Amlodipine 5 mg tablet"
  }
 ],
 "GET /medicines": {
  "items": [
   {
    "id": "6b2ea62f17dba9900c84e2ed",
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
    "createdAt": "2026-12-25T17:21:51.148Z",
    "updatedAt": "2026-12-25T17:21:51.148Z",
    "stock": 890,
    "nextExpiry": "2027-02-22T18:30:00.000Z",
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
  "id": "6b2ea634c1d5c1fe3d0eab8f",
  "createdAt": "2026-12-25T17:21:56.158Z",
  "updatedAt": "2026-12-25T17:21:56.158Z"
 },
 "POST /vendors": {
  "name": "City Pharma Distributors",
  "contact": "Mr Example",
  "mobile": "+918000000098",
  "paymentDays": 30,
  "active": true,
  "id": "6b2ea634c1d5c1fe3d0eab92",
  "createdAt": "2026-12-25T17:21:56.211Z",
  "updatedAt": "2026-12-25T17:21:56.211Z"
 },
 "GET /vendors": [
  {
   "id": "6b2ea634c1d5c1fe3d0eab92",
   "name": "City Pharma Distributors",
   "contact": "Mr Example",
   "mobile": "+918000000098",
   "paymentDays": 30,
   "active": true,
   "createdAt": "2026-12-25T17:21:56.211Z",
   "updatedAt": "2026-12-25T17:21:56.211Z"
  }
 ],
 "POST /purchase-orders": {
  "number": "PO26-000001",
  "vendorId": "6b2ea634c1d5c1fe3d0eab92",
  "items": [
   {
    "medicineId": "6b2ea634c1d5c1fe3d0eab8f",
    "quantity": 500,
    "received": 0,
    "costPaise": 90,
    "gstBps": 0
   }
  ],
  "status": "DRAFT",
  "expectedOn": "2026-12-29T18:30:00.000Z",
  "createdBy": "6b2ea62e17dba9900c84e2c5",
  "totalPaise": 45000,
  "id": "6b2ea634c1d5c1fe3d0eab95",
  "createdAt": "2026-12-25T17:21:56.279Z",
  "updatedAt": "2026-12-25T17:21:56.279Z"
 },
 "GET /purchase-orders": {
  "items": [
   {
    "id": "6b2ea634c1d5c1fe3d0eab95",
    "number": "PO26-000001",
    "vendorId": "6b2ea634c1d5c1fe3d0eab92",
    "items": [
     {
      "medicineId": "6b2ea634c1d5c1fe3d0eab8f",
      "quantity": 500,
      "received": 200,
      "costPaise": 90,
      "gstBps": 0,
      "name": "Cetirizine 10 mg tablet"
     }
    ],
    "status": "PARTLY_RECEIVED",
    "expectedOn": "2026-12-29T18:30:00.000Z",
    "createdBy": "6b2ea62e17dba9900c84e2c5",
    "totalPaise": 45000,
    "createdAt": "2026-12-25T17:21:56.279Z",
    "updatedAt": "2026-12-25T17:21:56.342Z",
    "approvedBy": "6b2ea62e17dba9900c84e2c8",
    "vendor": "City Pharma Distributors"
   }
  ],
  "total": 1
 },
 "GET /medicines/{id}": {
  "id": "6b2ea634c1d5c1fe3d0eab8f",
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
  "createdAt": "2026-12-25T17:21:56.158Z",
  "updatedAt": "2026-12-25T17:21:56.186Z",
  "rack": "B4",
  "batches": [
   {
    "id": "6b2ea634c1d5c1fe3d0eab98",
    "medicineId": "6b2ea634c1d5c1fe3d0eab8f",
    "batch": "CT-55",
    "expiresOn": "2028-05-07T18:30:00.000Z",
    "quantity": 200,
    "costPaise": 90,
    "mrpPaise": 180,
    "vendorId": "6b2ea634c1d5c1fe3d0eab92",
    "purchaseOrderId": "6b2ea634c1d5c1fe3d0eab95",
    "createdAt": "2026-12-25T17:21:56.338Z",
    "updatedAt": "2026-12-25T17:21:56.340Z"
   }
  ],
  "movements": [
   {
    "id": "6b2ea634c1d5c1fe3d0eab99",
    "medicineId": "6b2ea634c1d5c1fe3d0eab8f",
    "batchId": "6b2ea634c1d5c1fe3d0eab98",
    "kind": "PURCHASE",
    "change": 200,
    "balance": 200,
    "referenceId": "6b2ea634c1d5c1fe3d0eab95",
    "userId": "6b2ea62e17dba9900c84e2c5",
    "createdAt": "2026-12-25T17:21:56.341Z",
    "batch": "CT-55",
    "user": "Rahul Shetty"
   }
  ]
 },
 "GET /pharmacy/queue": {
  "items": [
   {
    "id": "6b2ea634c1d5c1fe3d0eaba0",
    "number": "RX26-000002",
    "patientId": "6b2ea632c1d5c1fe3d0eab45",
    "encounterId": "6b2ea633c1d5c1fe3d0eab73",
    "doctorId": "6b2ea62f17dba9900c84e2e2",
    "signedAt": "2026-12-25T17:21:56.491Z",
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
    "createdAt": "2026-12-25T17:21:56.492Z",
    "updatedAt": "2026-12-25T17:21:56.492Z",
    "patient": {
     "id": "6b2ea632c1d5c1fe3d0eab45",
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
    "expiresOn": "2027-02-22T18:30:00.000Z",
    "quantity": 6,
    "totalPaise": 1260
   }
  ],
  "totalPaise": 1260
 },
 "GET /billing/services": [
  {
   "id": "6b2ea62e17dba9900c84e2ba",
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
   "id": "6b2ea632c1d5c1fe3d0eab45",
   "uhid": "SDH26-000015",
   "name": "Unknown person"
  },
  "openPaise": 1156260,
  "duePaise": 0,
  "advancePaise": 0,
  "balancePaise": 1156260,
  "items": [
   {
    "id": "6b2ea632c1d5c1fe3d0eab56",
    "description": "Intensive care, bed ICU-2, 25 Dec 2026",
    "kind": "BED",
    "quantity": 1,
    "unitPaise": 900000,
    "discountPaise": 0,
    "gstBps": 0,
    "taxablePaise": 900000,
    "taxPaise": 0,
    "totalPaise": 900000,
    "referenceId": "4a72bb2ed3bcbd60f39b656f",
    "patientId": "6b2ea632c1d5c1fe3d0eab45",
    "encounterId": "6b2ea632c1d5c1fe3d0eab4a",
    "admissionId": "6b2ea632c1d5c1fe3d0eab4b",
    "addedBy": "6b2ea62e17dba9900c84e2c3",
    "serviceDay": "2026-12-25",
    "createdAt": "2026-12-25T17:21:54.947Z",
    "updatedAt": "2026-12-25T17:21:54.947Z"
   }
  ],
  "invoices": [],
  "payments": [],
  "refunds": []
 },
 "POST /payments": {
  "receiptNumber": "RC26-000001",
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "purpose": "DEPOSIT",
  "method": "UPI",
  "amountPaise": 50000,
  "status": "PAID",
  "idempotencyKey": "desk-1-000001",
  "reference": "UPI 4401",
  "receivedBy": "6b2ea62e17dba9900c84e2c7",
  "paidAt": "2026-12-25T17:21:56.697Z",
  "refundedPaise": 0,
  "id": "6b2ea634c1d5c1fe3d0eaba9",
  "createdAt": "2026-12-25T17:21:56.697Z",
  "updatedAt": "2026-12-25T17:21:56.697Z"
 },
 "POST /invoices": {
  "id": "6b2ea634c1d5c1fe3d0eabab",
  "number": "INV26-000001",
  "kind": "INVOICE",
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "admissionId": "6b2ea632c1d5c1fe3d0eab4b",
  "status": "PARTLY_PAID",
  "issuedAt": "2026-12-25T17:21:56.742Z",
  "issuedBy": "6b2ea62e17dba9900c84e2c7",
  "billedTo": {
   "name": "Unknown person",
   "uhid": "SDH26-000015",
   "address": ""
  },
  "lines": [
   {
    "description": "Intensive care, bed ICU-2, 25 Dec 2026",
    "kind": "BED",
    "quantity": 1,
    "unitPaise": 900000,
    "discountPaise": 5000,
    "gstBps": 0,
    "taxablePaise": 895000,
    "taxPaise": 0,
    "totalPaise": 895000,
    "referenceId": "4a72bb2ed3bcbd60f39b656f"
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
  "createdAt": "2026-12-25T17:21:56.744Z",
  "updatedAt": "2026-12-25T17:21:56.756Z",
  "duePaise": 1021300
 },
 "GET /invoices": {
  "items": [
   {
    "id": "6b2ea634c1d5c1fe3d0eabab",
    "number": "INV26-000001",
    "kind": "INVOICE",
    "patientId": "6b2ea632c1d5c1fe3d0eab45",
    "admissionId": "6b2ea632c1d5c1fe3d0eab4b",
    "status": "PAID",
    "issuedAt": "2026-12-25T17:21:56.742Z",
    "issuedBy": "6b2ea62e17dba9900c84e2c7",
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
    "createdAt": "2026-12-25T17:21:56.744Z",
    "updatedAt": "2026-12-25T17:21:56.791Z",
    "duePaise": 0
   }
  ],
  "total": 1
 },
 "GET /invoices/{id}": {
  "id": "6b2ea634c1d5c1fe3d0eabab",
  "number": "INV26-000001",
  "kind": "INVOICE",
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "admissionId": "6b2ea632c1d5c1fe3d0eab4b",
  "status": "PAID",
  "issuedAt": "2026-12-25T17:21:56.742Z",
  "issuedBy": "6b2ea62e17dba9900c84e2c7",
  "billedTo": {
   "name": "Unknown person",
   "uhid": "SDH26-000015",
   "address": ""
  },
  "lines": [
   {
    "description": "Intensive care, bed ICU-2, 25 Dec 2026",
    "kind": "BED",
    "quantity": 1,
    "unitPaise": 900000,
    "discountPaise": 5000,
    "gstBps": 0,
    "taxablePaise": 895000,
    "taxPaise": 0,
    "totalPaise": 895000,
    "referenceId": "4a72bb2ed3bcbd60f39b656f"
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
  "createdAt": "2026-12-25T17:21:56.744Z",
  "updatedAt": "2026-12-25T17:21:56.791Z",
  "duePaise": 0
 },
 "GET /invoices/{id}/pdf": {
  "file": "invoice.pdf"
 },
 "POST /refunds": {
  "paymentId": "6b2ea634c1d5c1fe3d0eabad",
  "invoiceId": "6b2ea634c1d5c1fe3d0eabab",
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "amountPaise": 1000,
  "reason": "Charged too much",
  "status": "REQUESTED",
  "requestedBy": "6b2ea62e17dba9900c84e2c7",
  "id": "6b2ea634c1d5c1fe3d0eabaf",
  "createdAt": "2026-12-25T17:21:56.936Z",
  "updatedAt": "2026-12-25T17:21:56.936Z"
 },
 "GET /refunds": {
  "items": [
   {
    "id": "6b2ea634c1d5c1fe3d0eabaf",
    "paymentId": "6b2ea634c1d5c1fe3d0eabad",
    "invoiceId": "6b2ea634c1d5c1fe3d0eabab",
    "patientId": "6b2ea632c1d5c1fe3d0eab45",
    "amountPaise": 1000,
    "reason": "Charged too much",
    "status": "REQUESTED",
    "requestedBy": "6b2ea62e17dba9900c84e2c7",
    "createdAt": "2026-12-25T17:21:56.936Z",
    "updatedAt": "2026-12-25T17:21:56.936Z",
    "patient": {
     "id": "6b2ea632c1d5c1fe3d0eab45",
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
  "invoices": [
   {
    "id": "6b2ea635c1d5c1fe3d0eabb5",
    "number": "INV26-000002",
    "kind": "INVOICE",
    "patientId": "6b2ea631c1d5c1fe3d0eaafa",
    "status": "ISSUED",
    "issuedAt": "2026-12-25T17:21:57.081Z",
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
      "referenceId": "6b2ea632c1d5c1fe3d0eab31"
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
    "createdAt": "2026-12-25T17:21:57.082Z",
    "updatedAt": "2026-12-25T17:21:57.082Z",
    "duePaise": 160000
   }
  ],
  "payments": []
 },
 "GET /my/billing/invoices/{id}/pdf": {
  "file": "invoice.pdf"
 },
 "POST /my/billing/payments": {
  "id": "6b2ea635c1d5c1fe3d0eabb7",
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
   "id": "6b2ea635c1d5c1fe3d0eabc5",
   "orderId": "6b2ea635c1d5c1fe3d0eabc2",
   "testId": "6b2ea62f17dba9900c84e2ea",
   "patientId": "6b2ea631c1d5c1fe3d0eaafa",
   "version": 1,
   "values": [],
   "impression": "Heart and lungs normal",
   "createdAt": "2026-12-25T17:21:57.386Z",
   "updatedAt": "2026-12-25T17:21:57.427Z",
   "releasedAt": "2026-12-25T17:21:57.427Z",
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
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "insurer": "Example Insurance",
  "policyNumber": "POL-778",
  "kind": "CASHLESS",
  "status": "DRAFT",
  "history": [
   {
    "status": "DRAFT",
    "userId": "6b2ea62e17dba9900c84e2c7",
    "at": "2026-12-25T17:21:57.603Z"
   }
  ],
  "documentIds": [],
  "id": "6b2ea635c1d5c1fe3d0eabd0",
  "createdAt": "2026-12-25T17:21:57.604Z",
  "updatedAt": "2026-12-25T17:21:57.604Z"
 },
 "GET /claims": {
  "items": [
   {
    "id": "6b2ea635c1d5c1fe3d0eabd0",
    "number": "CL26-000001",
    "patientId": "6b2ea631c1d5c1fe3d0eaafa",
    "insurer": "Example Insurance",
    "policyNumber": "POL-778",
    "kind": "CASHLESS",
    "status": "SUBMITTED",
    "history": [
     {
      "status": "DRAFT",
      "userId": "6b2ea62e17dba9900c84e2c7",
      "at": "2026-12-25T17:21:57.603Z"
     }
    ],
    "documentIds": [],
    "createdAt": "2026-12-25T17:21:57.604Z",
    "updatedAt": "2026-12-25T17:21:57.633Z",
    "claimedPaise": 30000,
    "invoiceId": "6b2ea635c1d5c1fe3d0eabce",
    "patient": {
     "id": "6b2ea631c1d5c1fe3d0eaafa",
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
  "patientId": "6b2ea632c1d5c1fe3d0eab45",
  "theatre": "OT 1",
  "procedure": "Repair of a small wound",
  "surgeonId": "6b2ea62f17dba9900c84e2e2",
  "startsAt": "2026-12-25T18:00:00.000Z",
  "endsAt": "2026-12-25T19:00:00.000Z",
  "status": "PLANNED",
  "id": "6b2ea635c1d5c1fe3d0eabd4",
  "team": [],
  "checklist": [],
  "createdAt": "2026-12-25T17:21:57.720Z",
  "updatedAt": "2026-12-25T17:21:57.720Z"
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
    "id": "6b2ea635c1d5c1fe3d0eabd4",
    "patientId": "6b2ea632c1d5c1fe3d0eab45",
    "theatre": "OT 1",
    "procedure": "Repair of a small wound",
    "surgeonId": "6b2ea62f17dba9900c84e2e2",
    "startsAt": "2026-12-25T18:00:00.000Z",
    "endsAt": "2026-12-25T19:00:00.000Z",
    "status": "PLANNED",
    "team": [],
    "checklist": [],
    "createdAt": "2026-12-25T17:21:57.720Z",
    "updatedAt": "2026-12-25T17:21:57.720Z",
    "patient": {
     "id": "6b2ea632c1d5c1fe3d0eab45",
     "uhid": "SDH26-000015",
     "name": "Unknown person",
     "gender": "MALE",
     "dateOfBirth": "1991-01-01T00:00:00.000Z"
    },
    "surgeon": "Dr Arjun Iyer"
   }
  ]
 },
 "GET /employees": [
  {
   "id": "6b2ea62f17dba9900c84e304",
   "userId": "6b2ea62e17dba9900c84e2c1",
   "employeeNumber": "EMP26-000001",
   "name": "Dr Arjun Iyer",
   "designation": "Consultant",
   "departmentId": "6b2ea62e17dba9900c84e297",
   "joinedOn": "2024-03-31T18:30:00.000Z",
   "kind": "PERMANENT",
   "createdAt": "2026-12-25T17:21:51.193Z",
   "updatedAt": "2026-12-25T17:21:51.193Z"
  }
 ],
 "POST /employees": {
  "employeeNumber": "EMP26-000007",
  "name": "Ravi Kumar",
  "designation": "Electrician",
  "joinedOn": "2026-03-31T18:30:00.000Z",
  "kind": "CONTRACT",
  "id": "6b2ea635c1d5c1fe3d0eabd8",
  "createdAt": "2026-12-25T17:21:57.867Z",
  "updatedAt": "2026-12-25T17:21:57.867Z"
 },
 "GET /attendance": [
  {
   "employeeId": "6b2ea635c1d5c1fe3d0eabd8",
   "days": {
    "2026-12-25": "PRESENT"
   },
   "totals": {
    "PRESENT": 1
   }
  }
 ],
 "POST /me/leaves": {
  "employeeId": "6b2ea62f17dba9900c84e304",
  "kind": "CASUAL",
  "from": "2027-01-13T18:30:00.000Z",
  "to": "2027-01-14T18:30:00.000Z",
  "reason": "Family",
  "status": "REQUESTED",
  "id": "6b2ea635c1d5c1fe3d0eabdc",
  "createdAt": "2026-12-25T17:21:57.970Z",
  "updatedAt": "2026-12-25T17:21:57.970Z"
 },
 "GET /me/leaves": [
  {
   "id": "6b2ea635c1d5c1fe3d0eabdc",
   "employeeId": "6b2ea62f17dba9900c84e304",
   "kind": "CASUAL",
   "from": "2027-01-13T18:30:00.000Z",
   "to": "2027-01-14T18:30:00.000Z",
   "reason": "Family",
   "status": "REQUESTED",
   "createdAt": "2026-12-25T17:21:57.970Z",
   "updatedAt": "2026-12-25T17:21:57.970Z"
  }
 ],
 "GET /leaves": {
  "items": [
   {
    "id": "6b2ea635c1d5c1fe3d0eabdc",
    "employeeId": "6b2ea62f17dba9900c84e304",
    "kind": "CASUAL",
    "from": "2027-01-13T18:30:00.000Z",
    "to": "2027-01-14T18:30:00.000Z",
    "reason": "Family",
    "status": "REQUESTED",
    "createdAt": "2026-12-25T17:21:57.970Z",
    "updatedAt": "2026-12-25T17:21:57.970Z",
    "employee": {
     "id": "6b2ea62f17dba9900c84e304",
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
  "paidOn": "2026-12-24T18:30:00.000Z",
  "method": "BANK",
  "status": "PENDING",
  "enteredBy": "6b2ea62e17dba9900c84e2c8",
  "id": "6b2ea636c1d5c1fe3d0eabde",
  "createdAt": "2026-12-25T17:21:58.060Z",
  "updatedAt": "2026-12-25T17:21:58.060Z"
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
    "id": "6b2ea636c1d5c1fe3d0eabde",
    "category": "Electricity",
    "description": "Bill of the last month",
    "amountPaise": 8450000,
    "paidOn": "2026-12-24T18:30:00.000Z",
    "method": "BANK",
    "status": "PENDING",
    "enteredBy": "6b2ea62e17dba9900c84e2c8",
    "createdAt": "2026-12-25T17:21:58.060Z",
    "updatedAt": "2026-12-25T17:21:58.060Z"
   }
  ],
  "total": 1
 },
 "GET /finance": {
  "from": "2026-11-26",
  "to": "2026-12-25",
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
    "name": "2026-12-25",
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
  "appointmentsToday": 3
 },
 "GET /reports/csv": {
  "file": "payments.csv"
 },
 "POST /my/feedback": {
  "patientId": "6b2ea631c1d5c1fe3d0eaafa",
  "rating": 5,
  "comment": "Very kind staff",
  "status": "NEW",
  "id": "6b2ea636c1d5c1fe3d0eabe2",
  "createdAt": "2026-12-25T17:21:58.338Z",
  "updatedAt": "2026-12-25T17:21:58.338Z"
 },
 "GET /feedback": {
  "items": [
   {
    "id": "6b2ea636c1d5c1fe3d0eabe2",
    "patientId": "6b2ea631c1d5c1fe3d0eaafa",
    "rating": 5,
    "comment": "Very kind staff",
    "status": "NEW",
    "createdAt": "2026-12-25T17:21:58.338Z",
    "updatedAt": "2026-12-25T17:21:58.338Z",
    "patient": {
     "id": "6b2ea631c1d5c1fe3d0eaafa",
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
   "id": "6b2ea636c1d5c1fe3d0eabe2",
   "patientId": "6b2ea631c1d5c1fe3d0eaafa",
   "rating": 5,
   "comment": "Very kind staff",
   "status": "CLOSED",
   "createdAt": "2026-12-25T17:21:58.338Z",
   "updatedAt": "2026-12-25T17:21:58.395Z",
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
  "publishedAt": "2026-12-25T17:21:58.448Z",
  "id": "6b2ea636c1d5c1fe3d0eabe4",
  "createdAt": "2026-12-25T17:21:58.449Z",
  "updatedAt": "2026-12-25T17:21:58.449Z"
 },
 "GET /website/pages": [
  {
   "id": "6b2ea62f17dba9900c84e319",
   "kind": "CAREER",
   "slug": "staff-nurse-intensive-care",
   "title": "Staff nurse, intensive care",
   "summary": "Full time, in shifts.",
   "body": "You have a degree in nursing and two years of experience.\n\nWrite to us with your CV. This is an example.",
   "order": 15,
   "publishedAt": "2026-12-25T17:21:51.216Z",
   "createdAt": "2026-12-25T17:21:51.217Z",
   "updatedAt": "2026-12-25T17:21:51.217Z"
  }
 ],
 "GET /website": [
  {
   "id": "6b2ea62f17dba9900c84e319",
   "kind": "CAREER",
   "slug": "staff-nurse-intensive-care",
   "title": "Staff nurse, intensive care",
   "summary": "Full time, in shifts.",
   "body": "You have a degree in nursing and two years of experience.\n\nWrite to us with your CV. This is an example.",
   "publishedAt": "2026-12-25T17:21:51.216Z",
   "updatedAt": "2026-12-25T17:21:51.217Z"
  }
 ],
 "GET /duties": [
  {
   "id": "6b2ea636d2ba7245f777235b",
   "day": "2026-12-26",
   "employeeId": "6b2ea635c1d5c1fe3d0eabd8",
   "shift": "NIGHT"
  }
 ],
 "GET /me/duty": [
  {
   "day": "2026-12-25",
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
   "at": "2026-12-25T17:21:53.245Z",
   "noticeVersion": "1"
  }
 ],
 "POST /my/patients/{id}/consents": [
  {
   "purpose": "HEALTH_MESSAGES",
   "given": true,
   "at": "2026-12-25T17:21:58.749Z",
   "noticeVersion": "1"
  }
 ],
 "GET /my/patients/{id}/access": [
  {
   "name": "Dr Arjun Iyer",
   "role": "DOCTOR",
   "emergency": false,
   "at": "2026-12-25T17:21:54.527Z"
  }
 ],
 "GET /departments/{id}": {
  "id": "6b2ea631c1d5c1fe3d0eab14",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-25T17:21:53.605Z",
  "updatedAt": "2026-12-25T17:21:53.641Z",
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
  "id": "6b2ea636c1d5c1fe3d0eabee",
  "createdAt": "2026-12-25T17:21:58.879Z",
  "updatedAt": "2026-12-25T17:21:58.879Z",
  "beds": []
 },
 "POST /wards/{id}/beds": [
  {
   "id": "6b2ea636c1d5c1fe3d0eabf0",
   "number": "901",
   "status": "AVAILABLE"
  }
 ],
 "GET /wards": [
  {
   "id": "6b2ea62e17dba9900c84e2af",
   "departmentId": "6b2ea62e17dba9900c84e29b",
   "code": "ICU",
   "name": "Intensive care",
   "kind": "ICU",
   "floor": "First floor",
   "gender": "ANY",
   "dailyRatePaise": 900000,
   "active": true,
   "createdAt": "2026-12-25T17:21:50.526Z",
   "updatedAt": "2026-12-25T17:21:50.526Z",
   "beds": [
    {
     "id": "6b2ea62e17dba9900c84e2b0",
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
  "id": "6b2ea637c1d5c1fe3d0eabf7",
  "createdAt": "2026-12-25T17:21:59.020Z",
  "updatedAt": "2026-12-25T17:21:59.020Z"
 },
 "GET /services": {
  "items": [
   {
    "id": "6b2ea62e17dba9900c84e2bc",
    "code": "ECG",
    "name": "ECG",
    "departmentId": "6b2ea62e17dba9900c84e297",
    "kind": "PROCEDURE",
    "pricePaise": 30000,
    "gstBps": 0,
    "note": "Example price",
    "active": true,
    "createdAt": "2026-12-25T17:21:50.534Z",
    "updatedAt": "2026-12-25T17:21:50.534Z"
   }
  ],
  "total": 2
 },
 "POST /holidays": {
  "day": "2027-08-15",
  "name": "Independence Day",
  "id": "6b2ea637c1d5c1fe3d0eabfa",
  "createdAt": "2026-12-25T17:21:59.092Z",
  "updatedAt": "2026-12-25T17:21:59.092Z"
 },
 "GET /holidays": [
  {
   "id": "6b2ea637c1d5c1fe3d0eabfa",
   "day": "2027-08-15",
   "name": "Independence Day",
   "createdAt": "2026-12-25T17:21:59.092Z",
   "updatedAt": "2026-12-25T17:21:59.092Z"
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
    "id": "6b2ea635c1d5c1fe3d0eabc9",
    "event": "LAB_REPORT_READY",
    "channel": "SMS",
    "to": "+9198...5678",
    "title": "A report is ready",
    "body": "Dear Sunita Bose, a report from Sanjeevani Demo Hospital is ready. You can read it in the patient app or collect it from the laboratory.",
    "status": "SENT",
    "attempts": 1,
    "sendAfter": "2026-12-25T17:21:57.436Z",
    "createdAt": "2026-12-25T17:21:57.439Z",
    "sentAt": "2026-12-25T17:21:58.450Z"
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
    "id": "6b2ea637c1d5c1fe3d0eabff",
    "event": "ANNOUNCEMENT",
    "title": "Fire drill",
    "body": "Fire drill today at 4 pm.",
    "createdAt": "2026-12-25T17:21:59.328Z",
    "read": false
   }
  ],
  "total": 4,
  "unread": 4
 },
 "GET /dashboard": {
  "from": "2026-11-30T18:30:00.000Z",
  "to": "2026-12-25T17:21:59.390Z",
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
   "2026-12-25"
  ],
  "items": [
   {
    "id": "0",
    "time": "2026-12-25T17:21:59.431Z",
    "level": "info",
    "area": "Request",
    "message": "GET /api/v1/dashboard 200 46 ms",
    "requestId": "67794525-af6a-4b56-b95b-d4508bc05556",
    "userId": "6b2ea62e17dba9900c84e295",
    "role": "SUPER_ADMIN",
    "method": "GET",
    "path": "/api/v1/dashboard",
    "status": 200,
    "ms": 46,
    "ip": "127.0.0.1",
    "query": {
     "from": "2026-12-01T00:00:00+05:30"
    },
    "response": {
     "from": "2026-11-30T18:30:00.000Z",
     "to": "2026-12-25T17:21:59.390Z",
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
  "total": 6805
 },
 "POST /staff": {
  "id": "6b2ea637c1d5c1fe3d0eac04",
  "name": "Ritu Das",
  "email": "ritu@example.com",
  "role": "NURSE",
  "status": "ACTIVE"
 },
 "GET /staff": {
  "items": [
   {
    "id": "6b2ea62e17dba9900c84e2c4",
    "role": "NURSE",
    "status": "ACTIVE",
    "name": "Mary Thomas",
    "email": "nurse@test.local",
    "departmentId": "6b2ea62e17dba9900c84e297",
    "createdAt": "2026-12-25T17:21:50.775Z",
    "mfaOn": false
   }
  ],
  "total": 2
 },
 "GET /roles": {
  "roles": [
   {
    "id": "SUPER_ADMIN",
    "createdAt": "2026-12-25T17:21:50.415Z",
    "name": "Super admin",
    "permissions": [
     "patients.read",
     "patients.write",
     "patients.status",
     "clinical.read"
    ],
    "system": true,
    "updatedAt": "2026-12-25T17:21:52.263Z"
   }
  ],
  "permissions": [
   {
    "id": "patients.read",
    "createdAt": "2026-12-25T17:21:50.327Z",
    "description": "Find patients and see their personal details",
    "module": "Patients",
    "updatedAt": "2026-12-25T17:21:52.148Z"
   }
  ]
 },
 "GET /audit-logs": {
  "items": [
   {
    "id": "6b2ea636c1d5c1fe3d0eabeb",
    "actorId": "6b2ea630d2ba7245f7772359",
    "actorRole": "PATIENT",
    "action": "patient.consent",
    "patientId": "6b2ea631c1d5c1fe3d0eaafa",
    "data": {
     "purpose": "HEALTH_MESSAGES",
     "given": true
    },
    "ip": "127.0.0.1",
    "createdAt": "2026-12-25T17:21:58.751Z",
    "actor": "+919812345678",
    "uhid": "SDH26-000013"
   }
  ],
  "total": 11
 },
 "GET /me/sessions": [
  {
   "id": "6b2ea630c1d5c1fe3d0eaaef",
   "device": "curl/8.5.0",
   "ip": "127.0.0.1",
   "lastUsedAt": "2026-12-25T17:21:52.941Z",
   "createdAt": "2026-12-25T17:21:52.746Z",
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
  "expectedOn": "2026-12-30"
 },
 "POST /purchase-orders/{id}/receive": {
  "items": [
   {
    "medicineId": "$NEW_MEDICINE",
    "batch": "CT-55",
    "expiresOn": "2028-05-08",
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
  "startsAt": "2026-12-25T18:00:00.000Z",
  "minutes": 60
 },
 "POST /operations/{id}/check": {
  "step": "Consent signed"
 },
 "POST /operations/{id}/step": {
  "status": "POSTPONED"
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
  "day": "2026-12-25",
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
  "from": "2027-01-14",
  "to": "2027-01-15",
  "reason": "Family"
 },
 "POST /leaves/{id}/decide": {
  "status": "APPROVED"
 },
 "POST /expenses": {
  "category": "Electricity",
  "description": "Bill of the last month",
  "amountPaise": 8450000,
  "paidOn": "2026-12-25",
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
    "day": "2026-12-26",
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
  ]
 },
 "POST /me/password": {
  "current": "test-staff-password",
  "next": "my new long password"
 }
};
