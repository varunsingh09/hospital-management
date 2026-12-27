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
   "id": "6b30ca56ace94785cfe77f2d",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "hours": []
  }
 ],
 "POST /auth/staff/login": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b30ca5ae09f6d516f51b1e1...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b30ca56ace94785cfe77f2b",
   "role": "SUPER_ADMIN",
   "name": "Hospital owner",
   "email": "owner@test.local",
   "mobile": null
  }
 },
 "GET /me": {
  "id": "6b30ca56ace94785cfe77f59",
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
  "secret": "3TRI52UVA4HCWNVB6GB53YX6URHUBTWY",
  "uri": "otpauth://totp/Hospital%..."
 },
 "POST /me/mfa/confirm": {
  "recoveryCodes": [
   "009bb91b94",
   "45e574c6e6",
   "65a911c619",
   "bedbbbcd82"
  ]
 },
 "POST /auth/staff/mfa": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b30ca5be09f6d516f51b1ea...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b30ca56ace94785cfe77f2b",
   "role": "SUPER_ADMIN",
   "name": "Hospital owner",
   "email": "owner@test.local",
   "mobile": null
  }
 },
 "POST /auth/refresh": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b30ca5ae09f6d516f51b1e5...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b30ca56ace94785cfe77f59",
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
  "refreshToken": "6b30ca5be09f6d516f51b1ee...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b30ca5b4411f3dbe8378b06",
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
  "registeredBy": "6b30ca56ace94785cfe77f59",
  "source": "FRONT_DESK",
  "id": "6b30ca5be09f6d516f51b1f0",
  "createdAt": "2026-12-27T08:20:43.235Z",
  "updatedAt": "2026-12-27T08:20:43.235Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /patients": {
  "items": [
   {
    "id": "6b30ca5be09f6d516f51b1f0",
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
    "createdAt": "2026-12-27T08:20:43.235Z"
   }
  ],
  "total": 1
 },
 "GET /patients/{id}": {
  "id": "6b30ca5be09f6d516f51b1f0",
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
  "registeredBy": "6b30ca56ace94785cfe77f59",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-27T08:20:43.235Z",
  "updatedAt": "2026-12-27T08:20:43.235Z",
  "version": 0,
  "abhaLast4": null,
  "consents": [
   {
    "id": "6b30ca5be09f6d516f51b1f1",
    "patientId": "6b30ca5be09f6d516f51b1f0",
    "purpose": "TREATMENT",
    "given": true,
    "noticeVersion": "1",
    "method": "SIGNED_FORM",
    "givenBy": "Sunita Bose",
    "recordedBy": "6b30ca56ace94785cfe77f59",
    "createdAt": "2026-12-27T08:20:43.239Z"
   }
  ],
  "mayOpenMedical": false
 },
 "PATCH /patients/{id}": {
  "id": "6b30ca5be09f6d516f51b1f0",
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
  "registeredBy": "6b30ca56ace94785cfe77f59",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-27T08:20:43.235Z",
  "updatedAt": "2026-12-27T08:20:43.389Z",
  "version": 1,
  "abhaLast4": null
 },
 "GET /staff/clinical": [
  {
   "id": "6b30ca56ace94785cfe77f57",
   "role": "DOCTOR",
   "name": "Dr Arjun Iyer"
  }
 ],
 "POST /patients/{id}/consents": {
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "purpose": "HEALTH_MESSAGES",
  "given": true,
  "noticeVersion": "1",
  "method": "SIGNED_FORM",
  "givenBy": "Sunita Bose",
  "recordedBy": "6b30ca56ace94785cfe77f59",
  "id": "6b30ca5be09f6d516f51b1fa",
  "createdAt": "2026-12-27T08:20:43.620Z"
 },
 "PUT /patients/{id}/medical": {
  "patientId": "6b30ca5be09f6d516f51b1f0",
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
  "authorId": "6b30ca56ace94785cfe77f57",
  "id": "6b30ca5be09f6d516f51b1fc",
  "createdAt": "2026-12-27T08:20:43.671Z",
  "author": "Dr Arjun Iyer"
 },
 "GET /patients/{id}/medical": {
  "current": {
   "id": "6b30ca5be09f6d516f51b1fc",
   "patientId": "6b30ca5be09f6d516f51b1f0",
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
   "authorId": "6b30ca56ace94785cfe77f57",
   "createdAt": "2026-12-27T08:20:43.671Z",
   "author": "Dr Arjun Iyer"
  },
  "earlier": []
 },
 "GET /patients/{id}/access-log": {
  "items": [
   {
    "id": "6b30ca5be09f6d516f51b1ff",
    "actorId": "6b30ca56ace94785cfe77f2b",
    "actorRole": "SUPER_ADMIN",
    "action": "patient.status",
    "patientId": "6b30ca5be09f6d516f51b1f0",
    "data": {
     "status": "ACTIVE",
     "reason": "Checked at the front desk"
    },
    "ip": "127.0.0.1",
    "createdAt": "2026-12-27T08:20:43.746Z",
    "actor": "Hospital owner"
   }
  ],
  "total": 8
 },
 "POST /my/patients/claim": {
  "id": "6b30ca5be09f6d516f51b1f0",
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
   "6b30ca56ace94785cfe77f57"
  ],
  "status": "ACTIVE",
  "registeredBy": "6b30ca56ace94785cfe77f59",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-27T08:20:43.235Z",
  "updatedAt": "2026-12-27T08:20:43.825Z",
  "statusReason": "Checked at the front desk",
  "accountId": "6b30ca5b4411f3dbe8378b06",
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
  "accountId": "6b30ca5b4411f3dbe8378b06",
  "relation": "Daughter",
  "careTeam": [],
  "status": "ACTIVE",
  "registeredBy": "6b30ca5b4411f3dbe8378b06",
  "source": "APP",
  "id": "6b30ca5be09f6d516f51b203",
  "createdAt": "2026-12-27T08:20:43.903Z",
  "updatedAt": "2026-12-27T08:20:43.903Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /my/patients": [
  {
   "id": "6b30ca5be09f6d516f51b1f0",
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
   "createdAt": "2026-12-27T08:20:43.235Z",
   "updatedAt": "2026-12-27T08:20:43.825Z",
   "accountId": "6b30ca5b4411f3dbe8378b06",
   "relation": "Self",
   "version": 2,
   "abhaLast4": null
  }
 ],
 "GET /settings": {
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-27T08:20:38.564Z",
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
  "updatedAt": "2026-12-27T08:20:41.626Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
 },
 "PUT /settings": {
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-27T08:20:38.564Z",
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
  "updatedAt": "2026-12-27T08:20:44.059Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
 },
 "GET /departments/all": [
  {
   "id": "6b30ca56ace94785cfe77f2d",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "rooms": [],
   "active": true,
   "hours": [],
   "createdAt": "2026-12-27T08:20:38.646Z",
   "updatedAt": "2026-12-27T08:20:38.646Z",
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
  "id": "6b30ca5ce09f6d516f51b20a",
  "createdAt": "2026-12-27T08:20:44.234Z",
  "updatedAt": "2026-12-27T08:20:44.234Z"
 },
 "PATCH /departments/{id}": {
  "id": "6b30ca5ce09f6d516f51b20a",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-27T08:20:44.234Z",
  "updatedAt": "2026-12-27T08:20:44.281Z",
  "extension": "204"
 },
 "GET /doctors": [
  {
   "id": "6b30ca57ace94785cfe77f78",
   "departmentId": "6b30ca56ace94785cfe77f2d",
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
   "slug": "dr-arjun-iyer-7f57",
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
   "id": "6b30ca57ace94785cfe77f78",
   "departmentId": "6b30ca56ace94785cfe77f2d",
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
   "slug": "dr-arjun-iyer-7f57",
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
   "userId": "6b30ca56ace94785cfe77f57",
   "active": true,
   "listed": true,
   "leaves": []
  }
 ],
 "GET /doctors/{id}/slots": [
  {
   "startsAt": "2026-12-30T03:30:00.000Z",
   "room": "104",
   "free": true
  }
 ],
 "POST /doctors": {
  "departmentId": "6b30ca56ace94785cfe77f2d",
  "qualifications": [],
  "specialities": [],
  "languages": [],
  "slug": "dr-neha-sen-b20d",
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
  "id": "6b30ca5ce09f6d516f51b211",
  "name": "Dr Neha Sen",
  "department": "Cardiology",
  "registrationNumber": "KMC-12345",
  "userId": "6b30ca5ce09f6d516f51b20d",
  "active": true,
  "listed": true,
  "leaves": []
 },
 "POST /doctors/{id}/leaves": {
  "appointments": []
 },
 "POST /appointments": {
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "doctorId": "6b30ca57ace94785cfe77f78",
  "departmentId": "6b30ca56ace94785cfe77f2d",
  "startsAt": "2026-12-30T03:30:00.000Z",
  "endsAt": "2026-12-30T03:50:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b30ca56ace94785cfe77f59",
  "id": "6b30ca5ce09f6d516f51b216",
  "createdAt": "2026-12-27T08:20:44.754Z",
  "updatedAt": "2026-12-27T08:20:44.754Z",
  "patient": {
   "id": "6b30ca5be09f6d516f51b1f0",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
 },
 "POST /appointments/{id}/move": {
  "id": "6b30ca5ce09f6d516f51b216",
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "doctorId": "6b30ca57ace94785cfe77f78",
  "departmentId": "6b30ca56ace94785cfe77f2d",
  "startsAt": "2026-12-30T04:10:00.000Z",
  "endsAt": "2026-12-30T04:30:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b30ca56ace94785cfe77f59",
  "createdAt": "2026-12-27T08:20:44.754Z",
  "updatedAt": "2026-12-27T08:20:44.873Z",
  "patient": {
   "id": "6b30ca5be09f6d516f51b1f0",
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
    "id": "6b30ca5ce09f6d516f51b216",
    "patientId": "6b30ca5be09f6d516f51b1f0",
    "doctorId": "6b30ca57ace94785cfe77f78",
    "departmentId": "6b30ca56ace94785cfe77f2d",
    "startsAt": "2026-12-30T04:10:00.000Z",
    "endsAt": "2026-12-30T04:30:00.000Z",
    "kind": "NEW",
    "source": "FRONT_DESK",
    "reason": "Short of breath on stairs",
    "status": "BOOKED",
    "open": true,
    "bookedBy": "6b30ca56ace94785cfe77f59",
    "createdAt": "2026-12-27T08:20:44.754Z",
    "updatedAt": "2026-12-27T08:20:44.873Z",
    "patient": {
     "id": "6b30ca5be09f6d516f51b1f0",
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
  "id": "6b30ca5de09f6d516f51b227",
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "doctorId": "6b30ca57ace94785cfe77f78",
  "departmentId": "6b30ca56ace94785cfe77f2d",
  "startsAt": "2026-12-27T08:20:45.089Z",
  "endsAt": "2026-12-27T08:40:45.089Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b30ca56ace94785cfe77f59",
  "createdAt": "2026-12-27T08:20:45.095Z",
  "updatedAt": "2026-12-27T08:20:45.107Z",
  "checkedInAt": "2026-12-27T08:20:45.107Z",
  "encounterId": "6b30ca5de09f6d516f51b228",
  "token": 1,
  "patient": {
   "id": "6b30ca5be09f6d516f51b1f0",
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
  "encounterId": "6b30ca5de09f6d516f51b228"
 },
 "POST /appointments/{id}/check-in": {
  "id": "6b30ca5de09f6d516f51b227",
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "doctorId": "6b30ca57ace94785cfe77f78",
  "departmentId": "6b30ca56ace94785cfe77f2d",
  "startsAt": "2026-12-27T08:20:45.089Z",
  "endsAt": "2026-12-27T08:40:45.089Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b30ca56ace94785cfe77f59",
  "createdAt": "2026-12-27T08:20:45.095Z",
  "updatedAt": "2026-12-27T08:20:45.107Z",
  "checkedInAt": "2026-12-27T08:20:45.107Z",
  "encounterId": "6b30ca5de09f6d516f51b228",
  "token": 1,
  "patient": {
   "id": "6b30ca5be09f6d516f51b1f0",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
 },
 "POST /encounters/{id}/vitals": {
  "recordId": "23cb6710-1730-4140-89fc-873e3eed4bc6",
  "version": 1,
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "encounterId": "6b30ca5de09f6d516f51b228",
  "kind": "VITALS",
  "vitals": {
   "takenAt": "2026-12-27T08:20:45.339Z",
   "takenBy": "6b30ca56ace94785cfe77f57",
   "systolic": 150,
   "diastolic": 95,
   "pulse": 88,
   "temperatureC": 37.1,
   "spo2": 97
  },
  "authorId": "6b30ca56ace94785cfe77f57",
  "signedAt": "2026-12-27T08:20:45.339Z",
  "id": "6b30ca5de09f6d516f51b22c",
  "diagnoses": [],
  "createdAt": "2026-12-27T08:20:45.341Z",
  "author": "Dr Arjun Iyer"
 },
 "POST /encounters/{id}/notes": {
  "recordId": "d42c8493-7f42-4e8e-9888-4cb22b8cf594",
  "version": 1,
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "encounterId": "6b30ca5de09f6d516f51b228",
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
  "authorId": "6b30ca56ace94785cfe77f57",
  "signedAt": "2026-12-27T08:20:45.383Z",
  "id": "6b30ca5de09f6d516f51b22e",
  "createdAt": "2026-12-27T08:20:45.384Z",
  "author": "Dr Arjun Iyer"
 },
 "PUT /records/{recordId}": {
  "recordId": "d42c8493-7f42-4e8e-9888-4cb22b8cf594",
  "version": 2,
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "encounterId": "6b30ca5de09f6d516f51b228",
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
  "authorId": "6b30ca56ace94785cfe77f57",
  "signedAt": "2026-12-27T08:20:45.439Z",
  "changeReason": "Typing mistake",
  "id": "6b30ca5de09f6d516f51b230",
  "createdAt": "2026-12-27T08:20:45.440Z",
  "author": "Dr Arjun Iyer"
 },
 "GET /records/{recordId}": [
  {
   "id": "6b30ca5de09f6d516f51b230",
   "recordId": "d42c8493-7f42-4e8e-9888-4cb22b8cf594",
   "version": 2,
   "patientId": "6b30ca5be09f6d516f51b1f0",
   "encounterId": "6b30ca5de09f6d516f51b228",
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
   "authorId": "6b30ca56ace94785cfe77f57",
   "signedAt": "2026-12-27T08:20:45.439Z",
   "changeReason": "Typing mistake",
   "createdAt": "2026-12-27T08:20:45.440Z",
   "author": "Dr Arjun Iyer"
  }
 ],
 "POST /encounters/{id}/prescriptions": {
  "number": "RX26-000001",
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "encounterId": "6b30ca5de09f6d516f51b228",
  "doctorId": "6b30ca57ace94785cfe77f78",
  "signedAt": "2026-12-27T08:20:45.528Z",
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
  "id": "6b30ca5de09f6d516f51b233",
  "createdAt": "2026-12-27T08:20:45.530Z",
  "updatedAt": "2026-12-27T08:20:45.530Z"
 },
 "GET /encounters/{id}": {
  "id": "6b30ca5de09f6d516f51b228",
  "number": "OP26-000001",
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "kind": "OPD",
  "departmentId": "6b30ca56ace94785cfe77f2d",
  "doctorId": "6b30ca57ace94785cfe77f78",
  "appointmentId": "6b30ca5de09f6d516f51b227",
  "complaint": "Cough",
  "startedAt": "2026-12-27T08:20:45.104Z",
  "status": "OPEN",
  "createdAt": "2026-12-27T08:20:45.104Z",
  "updatedAt": "2026-12-27T08:20:45.104Z",
  "doctor": "Dr Arjun Iyer",
  "department": "Cardiology",
  "patient": {
   "id": "6b30ca5be09f6d516f51b1f0",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678",
   "status": "ACTIVE"
  },
  "summary": {
   "id": "6b30ca5be09f6d516f51b1fc",
   "patientId": "6b30ca5be09f6d516f51b1f0",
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
   "authorId": "6b30ca56ace94785cfe77f57",
   "createdAt": "2026-12-27T08:20:43.671Z"
  },
  "notes": [
   {
    "id": "6b30ca5de09f6d516f51b230",
    "recordId": "d42c8493-7f42-4e8e-9888-4cb22b8cf594",
    "version": 2,
    "patientId": "6b30ca5be09f6d516f51b1f0",
    "encounterId": "6b30ca5de09f6d516f51b228",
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
    "authorId": "6b30ca56ace94785cfe77f57",
    "signedAt": "2026-12-27T08:20:45.439Z",
    "changeReason": "Typing mistake",
    "createdAt": "2026-12-27T08:20:45.440Z",
    "author": "Dr Arjun Iyer",
    "firstWrittenAt": "2026-12-27T08:20:45.384Z"
   }
  ],
  "prescriptions": [
   {
    "id": "6b30ca5de09f6d516f51b233",
    "number": "RX26-000001",
    "patientId": "6b30ca5be09f6d516f51b1f0",
    "encounterId": "6b30ca5de09f6d516f51b228",
    "doctorId": "6b30ca57ace94785cfe77f78",
    "signedAt": "2026-12-27T08:20:45.528Z",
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
    "createdAt": "2026-12-27T08:20:45.530Z",
    "updatedAt": "2026-12-27T08:20:45.566Z"
   }
  ],
  "admissionId": null
 },
 "GET /patients/{id}/encounters": [
  {
   "id": "6b30ca5de09f6d516f51b228",
   "number": "OP26-000001",
   "patientId": "6b30ca5be09f6d516f51b1f0",
   "kind": "OPD",
   "departmentId": "6b30ca56ace94785cfe77f2d",
   "doctorId": "6b30ca57ace94785cfe77f78",
   "appointmentId": "6b30ca5de09f6d516f51b227",
   "complaint": "Cough",
   "startedAt": "2026-12-27T08:20:45.104Z",
   "status": "OPEN",
   "createdAt": "2026-12-27T08:20:45.104Z",
   "updatedAt": "2026-12-27T08:20:45.104Z",
   "doctor": "Dr Arjun Iyer",
   "notes": [
    {
     "id": "6b30ca5de09f6d516f51b230",
     "recordId": "d42c8493-7f42-4e8e-9888-4cb22b8cf594",
     "version": 2,
     "patientId": "6b30ca5be09f6d516f51b1f0",
     "encounterId": "6b30ca5de09f6d516f51b228",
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
     "authorId": "6b30ca56ace94785cfe77f57",
     "signedAt": "2026-12-27T08:20:45.439Z",
     "changeReason": "Typing mistake",
     "createdAt": "2026-12-27T08:20:45.440Z",
     "author": "Dr Arjun Iyer",
     "firstWrittenAt": "2026-12-27T08:20:45.384Z"
    }
   ],
   "prescriptions": [
    {
     "id": "6b30ca5de09f6d516f51b233",
     "number": "RX26-000001",
     "patientId": "6b30ca5be09f6d516f51b1f0",
     "encounterId": "6b30ca5de09f6d516f51b228",
     "doctorId": "6b30ca57ace94785cfe77f78",
     "signedAt": "2026-12-27T08:20:45.528Z",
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
     "createdAt": "2026-12-27T08:20:45.530Z",
     "updatedAt": "2026-12-27T08:20:45.566Z"
    }
   ]
  }
 ],
 "POST /emergency": {
  "number": "EM26-000001",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "kind": "EMERGENCY",
  "departmentId": "6b30ca56ace94785cfe77f31",
  "triage": "RED",
  "complaint": "Road accident",
  "startedAt": "2026-12-27T08:20:45.782Z",
  "status": "OPEN",
  "id": "6b30ca5de09f6d516f51b23d",
  "createdAt": "2026-12-27T08:20:45.783Z",
  "updatedAt": "2026-12-27T08:20:45.783Z"
 },
 "GET /emergency": [
  {
   "id": "6b30ca5de09f6d516f51b23d",
   "number": "EM26-000001",
   "patientId": "6b30ca5de09f6d516f51b23b",
   "kind": "EMERGENCY",
   "departmentId": "6b30ca56ace94785cfe77f31",
   "triage": "RED",
   "complaint": "Road accident",
   "startedAt": "2026-12-27T08:20:45.782Z",
   "status": "OPEN",
   "createdAt": "2026-12-27T08:20:45.783Z",
   "updatedAt": "2026-12-27T08:20:45.783Z",
   "patient": {
    "id": "6b30ca5de09f6d516f51b23b",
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
  "patientId": "6b30ca5de09f6d516f51b23b",
  "encounterId": "6b30ca5de09f6d516f51b240",
  "departmentId": "6b30ca56ace94785cfe77f2d",
  "doctorId": "6b30ca57ace94785cfe77f78",
  "admittedAt": "2026-12-27T08:20:45.958Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "id": "6b30ca5de09f6d516f51b241",
  "createdAt": "2026-12-27T08:20:45.969Z",
  "updatedAt": "2026-12-27T08:20:45.969Z",
  "patient": {
   "id": "6b30ca5de09f6d516f51b23b",
   "uhid": "SDH26-000015",
   "name": "Unknown person",
   "gender": "MALE",
   "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "doctor": "Dr Arjun Iyer",
  "stays": [
   {
    "bed": "201",
    "ward": "Heart ward",
    "from": "2026-12-27T08:20:45.958Z",
    "to": null
   }
  ],
  "bed": {
   "bed": "201",
   "ward": "Heart ward",
   "from": "2026-12-27T08:20:45.958Z",
   "to": null
  }
 },
 "GET /admissions": {
  "items": [
   {
    "id": "6b30ca5de09f6d516f51b241",
    "number": "IP26-000001",
    "patientId": "6b30ca5de09f6d516f51b23b",
    "encounterId": "6b30ca5de09f6d516f51b240",
    "departmentId": "6b30ca56ace94785cfe77f2d",
    "doctorId": "6b30ca57ace94785cfe77f78",
    "admittedAt": "2026-12-27T08:20:45.958Z",
    "reason": "Observation after an accident",
    "payer": "SELF",
    "status": "ADMITTED",
    "open": true,
    "createdAt": "2026-12-27T08:20:45.969Z",
    "updatedAt": "2026-12-27T08:20:45.969Z",
    "patient": {
     "id": "6b30ca5de09f6d516f51b23b",
     "uhid": "SDH26-000015",
     "name": "Unknown person",
     "gender": "MALE",
     "dateOfBirth": "1991-01-01T00:00:00.000Z"
    },
    "doctor": "Dr Arjun Iyer",
    "stays": [
     {
      "bed": "201",
      "ward": "Heart ward",
      "from": "2026-12-27T08:20:45.958Z",
      "to": null
     }
    ],
    "bed": {
     "bed": "201",
     "ward": "Heart ward",
     "from": "2026-12-27T08:20:45.958Z",
     "to": null
    }
   }
  ],
  "total": 1
 },
 "GET /admissions/{id}": {
  "id": "6b30ca5de09f6d516f51b241",
  "number": "IP26-000001",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "encounterId": "6b30ca5de09f6d516f51b240",
  "departmentId": "6b30ca56ace94785cfe77f2d",
  "doctorId": "6b30ca57ace94785cfe77f78",
  "admittedAt": "2026-12-27T08:20:45.958Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-27T08:20:45.969Z",
  "updatedAt": "2026-12-27T08:20:45.969Z",
  "patient": {
   "id": "6b30ca5de09f6d516f51b23b",
   "uhid": "SDH26-000015",
   "name": "Unknown person",
   "gender": "MALE",
   "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "doctor": "Dr Arjun Iyer",
  "stays": [
   {
    "bed": "201",
    "ward": "Heart ward",
    "from": "2026-12-27T08:20:45.958Z",
    "to": null
   }
  ],
  "bed": {
   "bed": "201",
   "ward": "Heart ward",
   "from": "2026-12-27T08:20:45.958Z",
   "to": null
  }
 },
 "POST /admissions/{id}/move": {
  "id": "6b30ca5de09f6d516f51b241",
  "number": "IP26-000001",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "encounterId": "6b30ca5de09f6d516f51b240",
  "departmentId": "6b30ca56ace94785cfe77f2d",
  "doctorId": "6b30ca57ace94785cfe77f78",
  "admittedAt": "2026-12-27T08:20:45.958Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-27T08:20:45.969Z",
  "updatedAt": "2026-12-27T08:20:45.969Z",
  "patient": {
   "id": "6b30ca5de09f6d516f51b23b",
   "uhid": "SDH26-000015",
   "name": "Unknown person",
   "gender": "MALE",
   "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "doctor": "Dr Arjun Iyer",
  "stays": [
   {
    "bed": "201",
    "ward": "Heart ward",
    "from": "2026-12-27T08:20:45.958Z",
    "to": "2026-12-27T08:20:46.134Z"
   }
  ],
  "bed": {
   "bed": "204",
   "ward": "Heart ward",
   "from": "2026-12-27T08:20:46.134Z",
   "to": null
  }
 },
 "POST /encounters/{id}/medicine-orders": {
  "admissionId": "6b30ca5de09f6d516f51b241",
  "encounterId": "6b30ca5de09f6d516f51b240",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "orderedBy": "6b30ca56ace94785cfe77f57",
  "name": "Paracetamol 500 mg",
  "dose": "1 tablet",
  "route": "ORAL",
  "kind": "REGULAR",
  "times": [
   480,
   840,
   1200
  ],
  "from": "2026-12-27T08:20:46.202Z",
  "until": "2026-12-29T18:29:59.999Z",
  "highRisk": false,
  "id": "6b30ca5ee09f6d516f51b246",
  "createdAt": "2026-12-27T08:20:46.209Z",
  "updatedAt": "2026-12-27T08:20:46.209Z"
 },
 "GET /medicine-round": {
  "wards": [
   {
    "id": "6b30ca56ace94785cfe77f3e",
    "name": "Heart ward"
   }
  ],
  "patients": [
   {
    "admissionId": "6b30ca5de09f6d516f51b241",
    "encounterId": "6b30ca5de09f6d516f51b240",
    "ward": "Heart ward",
    "bed": "204",
    "patient": {
     "id": "6b30ca5de09f6d516f51b23b",
     "uhid": "SDH26-000015",
     "name": "Unknown person",
     "gender": "MALE",
     "dateOfBirth": "1991-01-01T00:00:00.000Z"
    },
    "allergies": [],
    "due": [
     {
      "id": "6b30ca5ee09f6d516f51b248",
      "name": "Insulin, regular",
      "dose": "6 units",
      "route": "SC",
      "kind": "ONCE",
      "instructions": null,
      "highRisk": true,
      "reason": null,
      "check": null,
      "dueAt": "2026-12-27T08:20:46.245Z",
      "state": "DUE",
      "allergy": false
     }
    ],
    "whenNeeded": []
   }
  ]
 },
 "GET /encounters/{id}/medicines": {
  "day": "2026-12-27",
  "open": true,
  "admissionId": "6b30ca5de09f6d516f51b241",
  "orders": [
   {
    "id": "6b30ca5ee09f6d516f51b246",
    "admissionId": "6b30ca5de09f6d516f51b241",
    "encounterId": "6b30ca5de09f6d516f51b240",
    "patientId": "6b30ca5de09f6d516f51b23b",
    "orderedBy": "Dr Arjun Iyer",
    "name": "Paracetamol 500 mg",
    "dose": "1 tablet",
    "route": "ORAL",
    "kind": "REGULAR",
    "times": [
     480,
     840,
     1200
    ],
    "from": "2026-12-27T08:20:46.202Z",
    "until": "2026-12-29T18:29:59.999Z",
    "highRisk": false,
    "createdAt": "2026-12-27T08:20:46.209Z",
    "updatedAt": "2026-12-27T08:20:46.209Z",
    "stoppedBy": null,
    "check": null,
    "allergy": [],
    "doses": [],
    "open": [
     {
      "dueAt": "2026-12-27T08:30:00.000Z",
      "state": "DUE",
      "closed": false
     }
    ]
   }
  ]
 },
 "POST /medicine-orders/{id}/doses": {
  "orderId": "6b30ca5ee09f6d516f51b248",
  "admissionId": "6b30ca5de09f6d516f51b241",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "dueAt": "2026-12-27T08:20:46.245Z",
  "status": "GIVEN",
  "at": "2026-12-27T08:20:46.532Z",
  "by": "6b30ca56ace94785cfe77f57",
  "checkedBy": "6b30ca57ace94785cfe77f5a",
  "wristband": false,
  "valid": true,
  "id": "6b30ca5ee09f6d516f51b24e",
  "createdAt": "2026-12-27T08:20:46.544Z",
  "updatedAt": "2026-12-27T08:20:46.544Z"
 },
 "GET /handovers/wards": [
  {
   "id": "6b30ca56ace94785cfe77f3e",
   "name": "Heart ward"
  }
 ],
 "GET /handovers/sheet": [
  {
   "admissionId": "6b30ca5de09f6d516f51b241",
   "encounterId": "6b30ca5de09f6d516f51b240",
   "bed": "204",
   "patient": {
    "id": "6b30ca5de09f6d516f51b23b",
    "uhid": "SDH26-000015",
    "name": "Unknown person",
    "gender": "MALE",
    "dateOfBirth": "1991-01-01T00:00:00.000Z"
   },
   "reason": "Observation after an accident",
   "since": "2026-12-27T08:20:45.958Z",
   "dischargePlanned": false,
   "allergies": [],
   "vitals": null,
   "lateMedicines": 0,
   "openTests": 0,
   "before": null
  }
 ],
 "POST /handovers": {
  "wardId": "6b30ca56ace94785cfe77f3e",
  "day": "2026-12-27",
  "shift": "MORNING",
  "general": "Quiet morning",
  "patients": [],
  "by": "Mary Thomas",
  "id": "6b30ca5ee09f6d516f51b253",
  "createdAt": "2026-12-27T08:20:46.754Z",
  "updatedAt": "2026-12-27T08:20:46.754Z",
  "byId": "6b30ca57ace94785cfe77f5a",
  "takenBy": null
 },
 "GET /handovers": {
  "items": [
   {
    "id": "6b30ca5ee09f6d516f51b253",
    "wardId": "6b30ca56ace94785cfe77f3e",
    "day": "2026-12-27",
    "shift": "MORNING",
    "general": "Quiet morning",
    "patients": [],
    "by": "Mary Thomas",
    "createdAt": "2026-12-27T08:20:46.754Z",
    "updatedAt": "2026-12-27T08:20:46.754Z",
    "byId": "6b30ca57ace94785cfe77f5a",
    "takenBy": null
   }
  ],
  "total": 1
 },
 "POST /me/incidents": {
  "number": "INC26-000001"
 },
 "GET /me/incidents": [
  {
   "id": "6b30ca5ee09f6d516f51b257",
   "number": "INC26-000001",
   "kind": "FALL",
   "harm": "NO_HARM",
   "happenedAt": "2026-12-27T07:20:46.851Z",
   "status": "NEW",
   "lessons": null
  }
 ],
 "GET /incidents": {
  "items": [
   {
    "id": "6b30ca5ee09f6d516f51b257",
    "number": "INC26-000001",
    "kind": "FALL",
    "harm": "NO_HARM",
    "happenedAt": "2026-12-27T07:20:46.851Z",
    "place": "General ward",
    "description": "Slipped on the wet floor near the bed",
    "done": "Floor dried, patient examined",
    "reportedBy": "Mary Thomas",
    "anonymous": false,
    "status": "NEW",
    "actions": [],
    "createdAt": "2026-12-27T08:20:46.879Z",
    "updatedAt": "2026-12-27T08:20:46.879Z",
    "reviewedBy": null,
    "patient": null
   }
  ],
  "total": 1,
  "kinds": [
   {
    "name": "FALL",
    "count": 1
   }
  ],
  "harms": [
   {
    "name": "NO_HARM",
    "count": 1
   }
  ]
 },
 "POST /encounters/{id}/nursing": {
  "recordId": "e75018c3-a2ad-4948-bee3-5a67b3993c64",
  "version": 1,
  "patientId": "6b30ca5de09f6d516f51b23b",
  "encounterId": "6b30ca5de09f6d516f51b240",
  "kind": "NURSING_NOTE",
  "text": {
   "body": "Slept well"
  },
  "authorId": "6b30ca56ace94785cfe77f57",
  "signedAt": "2026-12-27T08:20:47.069Z",
  "id": "6b30ca5fe09f6d516f51b25e",
  "diagnoses": [],
  "createdAt": "2026-12-27T08:20:47.070Z",
  "author": "Dr Arjun Iyer"
 },
 "POST /admissions/{id}/discharge": {
  "balancePaise": 280000
 },
 "POST /my/appointments": {
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "doctorId": "6b30ca57ace94785cfe77f78",
  "departmentId": "6b30ca56ace94785cfe77f2d",
  "startsAt": "2026-12-30T04:50:00.000Z",
  "endsAt": "2026-12-30T05:10:00.000Z",
  "kind": "NEW",
  "source": "APP",
  "reason": "Follow-up",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b30ca5b4411f3dbe8378b06",
  "id": "6b30ca5fe09f6d516f51b26a",
  "createdAt": "2026-12-27T08:20:47.420Z",
  "updatedAt": "2026-12-27T08:20:47.420Z",
  "patient": {
   "id": "6b30ca5be09f6d516f51b1f0",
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
   "id": "6b30ca5fe09f6d516f51b26a",
   "patientId": "6b30ca5be09f6d516f51b1f0",
   "doctorId": "6b30ca57ace94785cfe77f78",
   "departmentId": "6b30ca56ace94785cfe77f2d",
   "startsAt": "2026-12-30T04:50:00.000Z",
   "endsAt": "2026-12-30T05:10:00.000Z",
   "kind": "NEW",
   "source": "APP",
   "reason": "Follow-up",
   "status": "BOOKED",
   "open": true,
   "createdAt": "2026-12-27T08:20:47.420Z",
   "updatedAt": "2026-12-27T08:20:47.420Z",
   "patient": {
    "id": "6b30ca5be09f6d516f51b1f0",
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
   "updatedAt": "2026-12-27T08:20:43.671Z"
  },
  "visits": [
   {
    "id": "6b30ca5de09f6d516f51b228",
    "number": "OP26-000001",
    "kind": "OPD",
    "doctorId": "6b30ca57ace94785cfe77f78",
    "startedAt": "2026-12-27T08:20:45.104Z",
    "status": "CLOSED",
    "endedAt": "2026-12-27T08:20:45.706Z",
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
   "id": "6b30ca57ace94785cfe77f7d",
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
   "createdAt": "2026-12-27T08:20:39.475Z",
   "updatedAt": "2026-12-27T08:20:39.475Z"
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
  "id": "6b30ca60e09f6d516f51b285",
  "createdAt": "2026-12-27T08:20:48.334Z",
  "updatedAt": "2026-12-27T08:20:48.334Z"
 },
 "POST /lab/orders": {
  "number": "LB26-000001",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "encounterId": "6b30ca60e09f6d516f51b281",
  "orderedBy": "6b30ca56ace94785cfe77f57",
  "priority": "URGENT",
  "tests": [
   {
    "testId": "6b30ca57ace94785cfe77f7c",
    "code": "CBC",
    "name": "Complete blood count",
    "pricePaise": 35000,
    "status": "ORDERED"
   }
  ],
  "status": "ORDERED",
  "id": "6b30ca60e09f6d516f51b288",
  "createdAt": "2026-12-27T08:20:48.419Z",
  "updatedAt": "2026-12-27T08:20:48.419Z"
 },
 "GET /lab/orders": {
  "items": [
   {
    "id": "6b30ca60e09f6d516f51b288",
    "number": "LB26-000001",
    "patientId": "6b30ca5de09f6d516f51b23b",
    "encounterId": "6b30ca60e09f6d516f51b281",
    "orderedBy": "6b30ca56ace94785cfe77f57",
    "priority": "URGENT",
    "tests": [
     {
      "testId": "6b30ca57ace94785cfe77f7c",
      "code": "CBC",
      "name": "Complete blood count",
      "pricePaise": 35000,
      "status": "ORDERED",
      "sample": "Blood, lavender tube"
     }
    ],
    "status": "ORDERED",
    "createdAt": "2026-12-27T08:20:48.419Z",
    "updatedAt": "2026-12-27T08:20:48.419Z",
    "patient": {
     "id": "6b30ca5de09f6d516f51b23b",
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
  "orderId": "6b30ca60e09f6d516f51b288",
  "testId": "6b30ca57ace94785cfe77f7c",
  "patientId": "6b30ca5de09f6d516f51b23b",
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
  "enteredBy": "6b30ca57ace94785cfe77f5c",
  "critical": true,
  "id": "6b30ca60e09f6d516f51b290",
  "createdAt": "2026-12-27T08:20:48.645Z",
  "updatedAt": "2026-12-27T08:20:48.645Z"
 },
 "GET /lab/critical": [
  {
   "id": "6b30ca60e09f6d516f51b290",
   "orderId": "6b30ca60e09f6d516f51b288",
   "patient": {
    "id": "6b30ca5de09f6d516f51b23b",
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
   "at": "2026-12-27T08:20:48.645Z"
  }
 ],
 "GET /lab/orders/{id}": {
  "id": "6b30ca60e09f6d516f51b288",
  "number": "LB26-000001",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "encounterId": "6b30ca60e09f6d516f51b281",
  "orderedBy": "6b30ca56ace94785cfe77f57",
  "priority": "URGENT",
  "tests": [
   {
    "testId": "6b30ca57ace94785cfe77f7c",
    "code": "CBC",
    "name": "Complete blood count",
    "pricePaise": 35000,
    "status": "RELEASED"
   }
  ],
  "status": "PARTLY_RELEASED",
  "createdAt": "2026-12-27T08:20:48.419Z",
  "updatedAt": "2026-12-27T08:20:48.785Z",
  "collectedAt": "2026-12-27T08:20:48.584Z",
  "collectedBy": "6b30ca57ace94785cfe77f5c",
  "sampleBarcode": "LB26-000001",
  "patient": {
   "id": "6b30ca5de09f6d516f51b23b",
   "name": "Unknown person",
   "uhid": "SDH26-000015",
   "gender": "MALE",
   "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "definitions": [
   {
    "id": "6b30ca57ace94785cfe77f7c",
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
    "createdAt": "2026-12-27T08:20:39.475Z",
    "updatedAt": "2026-12-27T08:20:39.475Z"
   }
  ],
  "results": [
   {
    "id": "6b30ca60e09f6d516f51b290",
    "orderId": "6b30ca60e09f6d516f51b288",
    "testId": "6b30ca57ace94785cfe77f7c",
    "patientId": "6b30ca5de09f6d516f51b23b",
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
    "enteredBy": "6b30ca57ace94785cfe77f5c",
    "critical": true,
    "createdAt": "2026-12-27T08:20:48.645Z",
    "updatedAt": "2026-12-27T08:20:48.790Z",
    "acknowledgedAt": "2026-12-27T08:20:48.735Z",
    "acknowledgedBy": "6b30ca56ace94785cfe77f57",
    "releasedAt": "2026-12-27T08:20:48.790Z",
    "releasedBy": "6b30ca56ace94785cfe77f57"
   }
  ]
 },
 "GET /lab/orders/{id}/pdf": {
  "file": "report.pdf"
 },
 "GET /lab/patients/{id}/results": [
  {
   "id": "6b30ca60e09f6d516f51b290",
   "orderId": "6b30ca60e09f6d516f51b288",
   "testId": "6b30ca57ace94785cfe77f7c",
   "patientId": "6b30ca5de09f6d516f51b23b",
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
   "enteredBy": "6b30ca57ace94785cfe77f5c",
   "critical": true,
   "createdAt": "2026-12-27T08:20:48.645Z",
   "updatedAt": "2026-12-27T08:20:48.790Z",
   "acknowledgedAt": "2026-12-27T08:20:48.735Z",
   "acknowledgedBy": "6b30ca56ace94785cfe77f57",
   "releasedAt": "2026-12-27T08:20:48.790Z",
   "releasedBy": "6b30ca56ace94785cfe77f57",
   "order": "LB26-000001",
   "test": "Complete blood count",
   "section": "HAEMATOLOGY"
  }
 ],
 "GET /medicines/names": [
  {
   "id": "6b30ca57ace94785cfe77f8e",
   "name": "Amlodipine",
   "form": "tablet",
   "strength": "5 mg",
   "label": "Amlodipine 5 mg tablet"
  }
 ],
 "GET /medicines": {
  "items": [
   {
    "id": "6b30ca57ace94785cfe77f83",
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
    "createdAt": "2026-12-27T08:20:39.488Z",
    "updatedAt": "2026-12-27T08:20:39.488Z",
    "stock": 890,
    "nextExpiry": "2027-02-24T18:30:00.000Z",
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
  "id": "6b30ca61e09f6d516f51b29d",
  "createdAt": "2026-12-27T08:20:49.149Z",
  "updatedAt": "2026-12-27T08:20:49.149Z"
 },
 "POST /vendors": {
  "name": "City Pharma Distributors",
  "contact": "Mr Example",
  "mobile": "+918000000098",
  "paymentDays": 30,
  "active": true,
  "id": "6b30ca61e09f6d516f51b2a0",
  "createdAt": "2026-12-27T08:20:49.211Z",
  "updatedAt": "2026-12-27T08:20:49.211Z"
 },
 "GET /vendors": [
  {
   "id": "6b30ca61e09f6d516f51b2a0",
   "name": "City Pharma Distributors",
   "contact": "Mr Example",
   "mobile": "+918000000098",
   "paymentDays": 30,
   "active": true,
   "createdAt": "2026-12-27T08:20:49.211Z",
   "updatedAt": "2026-12-27T08:20:49.211Z"
  }
 ],
 "POST /purchase-orders": {
  "number": "PO26-000001",
  "vendorId": "6b30ca61e09f6d516f51b2a0",
  "items": [
   {
    "medicineId": "6b30ca61e09f6d516f51b29d",
    "quantity": 500,
    "received": 0,
    "costPaise": 90,
    "gstBps": 0
   }
  ],
  "status": "DRAFT",
  "expectedOn": "2026-12-31T18:30:00.000Z",
  "createdBy": "6b30ca57ace94785cfe77f5b",
  "totalPaise": 45000,
  "id": "6b30ca61e09f6d516f51b2a3",
  "createdAt": "2026-12-27T08:20:49.310Z",
  "updatedAt": "2026-12-27T08:20:49.310Z"
 },
 "GET /purchase-orders": {
  "items": [
   {
    "id": "6b30ca61e09f6d516f51b2a3",
    "number": "PO26-000001",
    "vendorId": "6b30ca61e09f6d516f51b2a0",
    "items": [
     {
      "medicineId": "6b30ca61e09f6d516f51b29d",
      "quantity": 500,
      "received": 200,
      "costPaise": 90,
      "gstBps": 0,
      "name": "Cetirizine 10 mg tablet"
     }
    ],
    "status": "PARTLY_RECEIVED",
    "expectedOn": "2026-12-31T18:30:00.000Z",
    "createdBy": "6b30ca57ace94785cfe77f5b",
    "totalPaise": 45000,
    "createdAt": "2026-12-27T08:20:49.310Z",
    "updatedAt": "2026-12-27T08:20:49.392Z",
    "approvedBy": "6b30ca57ace94785cfe77f5e",
    "vendor": "City Pharma Distributors"
   }
  ],
  "total": 1
 },
 "GET /medicines/{id}": {
  "id": "6b30ca61e09f6d516f51b29d",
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
  "createdAt": "2026-12-27T08:20:49.149Z",
  "updatedAt": "2026-12-27T08:20:49.178Z",
  "rack": "B4",
  "batches": [
   {
    "id": "6b30ca61e09f6d516f51b2a6",
    "medicineId": "6b30ca61e09f6d516f51b29d",
    "batch": "CT-55",
    "expiresOn": "2028-05-09T18:30:00.000Z",
    "quantity": 200,
    "costPaise": 90,
    "mrpPaise": 180,
    "vendorId": "6b30ca61e09f6d516f51b2a0",
    "purchaseOrderId": "6b30ca61e09f6d516f51b2a3",
    "createdAt": "2026-12-27T08:20:49.386Z",
    "updatedAt": "2026-12-27T08:20:49.388Z"
   }
  ],
  "movements": [
   {
    "id": "6b30ca61e09f6d516f51b2a7",
    "medicineId": "6b30ca61e09f6d516f51b29d",
    "batchId": "6b30ca61e09f6d516f51b2a6",
    "kind": "PURCHASE",
    "change": 200,
    "balance": 200,
    "referenceId": "6b30ca61e09f6d516f51b2a3",
    "userId": "6b30ca57ace94785cfe77f5b",
    "createdAt": "2026-12-27T08:20:49.390Z",
    "batch": "CT-55",
    "user": "Rahul Shetty"
   }
  ]
 },
 "GET /pharmacy/queue": {
  "items": [
   {
    "id": "6b30ca61e09f6d516f51b2ae",
    "number": "RX26-000002",
    "patientId": "6b30ca5de09f6d516f51b23b",
    "encounterId": "6b30ca60e09f6d516f51b281",
    "doctorId": "6b30ca57ace94785cfe77f78",
    "signedAt": "2026-12-27T08:20:49.632Z",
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
    "createdAt": "2026-12-27T08:20:49.633Z",
    "updatedAt": "2026-12-27T08:20:49.633Z",
    "patient": {
     "id": "6b30ca5de09f6d516f51b23b",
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
    "expiresOn": "2027-02-24T18:30:00.000Z",
    "quantity": 6,
    "totalPaise": 1260
   }
  ],
  "totalPaise": 1260
 },
 "GET /billing/services": [
  {
   "id": "6b30ca56ace94785cfe77f50",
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
   "id": "6b30ca5de09f6d516f51b23b",
   "uhid": "SDH26-000015",
   "name": "Unknown person"
  },
  "openPaise": 536260,
  "duePaise": 0,
  "advancePaise": 0,
  "balancePaise": 536260,
  "items": [
   {
    "id": "6b30ca5fe09f6d516f51b264",
    "description": "Heart ward, bed 204, 27 Dec 2026",
    "kind": "BED",
    "quantity": 1,
    "unitPaise": 280000,
    "discountPaise": 0,
    "gstBps": 0,
    "taxablePaise": 280000,
    "taxPaise": 0,
    "totalPaise": 280000,
    "referenceId": "c74be418312c8bf3d6fdcf85",
    "patientId": "6b30ca5de09f6d516f51b23b",
    "encounterId": "6b30ca5de09f6d516f51b240",
    "admissionId": "6b30ca5de09f6d516f51b241",
    "addedBy": "6b30ca56ace94785cfe77f59",
    "serviceDay": "2026-12-27",
    "createdAt": "2026-12-27T08:20:47.224Z",
    "updatedAt": "2026-12-27T08:20:47.224Z"
   }
  ],
  "invoices": [],
  "payments": [],
  "refunds": []
 },
 "POST /payments": {
  "receiptNumber": "RC26-000001",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "purpose": "DEPOSIT",
  "method": "UPI",
  "amountPaise": 50000,
  "status": "PAID",
  "idempotencyKey": "desk-1-000001",
  "reference": "UPI 4401",
  "receivedBy": "6b30ca57ace94785cfe77f5d",
  "paidAt": "2026-12-27T08:20:49.945Z",
  "refundedPaise": 0,
  "id": "6b30ca61e09f6d516f51b2b7",
  "createdAt": "2026-12-27T08:20:49.946Z",
  "updatedAt": "2026-12-27T08:20:49.946Z"
 },
 "POST /invoices": {
  "id": "6b30ca62e09f6d516f51b2b9",
  "number": "INV26-000001",
  "kind": "INVOICE",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "admissionId": "6b30ca5de09f6d516f51b241",
  "status": "PARTLY_PAID",
  "issuedAt": "2026-12-27T08:20:50.028Z",
  "issuedBy": "6b30ca57ace94785cfe77f5d",
  "billedTo": {
   "name": "Unknown person",
   "uhid": "SDH26-000015",
   "address": ""
  },
  "lines": [
   {
    "description": "Heart ward, bed 204, 27 Dec 2026",
    "kind": "BED",
    "quantity": 1,
    "unitPaise": 280000,
    "discountPaise": 5000,
    "gstBps": 0,
    "taxablePaise": 275000,
    "taxPaise": 0,
    "totalPaise": 275000,
    "referenceId": "c74be418312c8bf3d6fdcf85"
   }
  ],
  "taxablePaise": 451200,
  "cgstPaise": 30,
  "sgstPaise": 30,
  "igstPaise": 0,
  "roundOffPaise": 40,
  "totalPaise": 451300,
  "paidPaise": 0,
  "depositPaise": 50000,
  "refundedPaise": 0,
  "createdAt": "2026-12-27T08:20:50.032Z",
  "updatedAt": "2026-12-27T08:20:50.053Z",
  "duePaise": 401300
 },
 "GET /invoices": {
  "items": [
   {
    "id": "6b30ca62e09f6d516f51b2b9",
    "number": "INV26-000001",
    "kind": "INVOICE",
    "patientId": "6b30ca5de09f6d516f51b23b",
    "admissionId": "6b30ca5de09f6d516f51b241",
    "status": "PAID",
    "issuedAt": "2026-12-27T08:20:50.028Z",
    "issuedBy": "6b30ca57ace94785cfe77f5d",
    "billedTo": {
     "name": "Unknown person",
     "uhid": "SDH26-000015",
     "address": ""
    },
    "taxablePaise": 451200,
    "cgstPaise": 30,
    "sgstPaise": 30,
    "igstPaise": 0,
    "roundOffPaise": 40,
    "totalPaise": 451300,
    "paidPaise": 401300,
    "depositPaise": 50000,
    "refundedPaise": 0,
    "createdAt": "2026-12-27T08:20:50.032Z",
    "updatedAt": "2026-12-27T08:20:50.109Z",
    "duePaise": 0
   }
  ],
  "total": 1
 },
 "GET /invoices/{id}": {
  "id": "6b30ca62e09f6d516f51b2b9",
  "number": "INV26-000001",
  "kind": "INVOICE",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "admissionId": "6b30ca5de09f6d516f51b241",
  "status": "PAID",
  "issuedAt": "2026-12-27T08:20:50.028Z",
  "issuedBy": "6b30ca57ace94785cfe77f5d",
  "billedTo": {
   "name": "Unknown person",
   "uhid": "SDH26-000015",
   "address": ""
  },
  "lines": [
   {
    "description": "Heart ward, bed 204, 27 Dec 2026",
    "kind": "BED",
    "quantity": 1,
    "unitPaise": 280000,
    "discountPaise": 5000,
    "gstBps": 0,
    "taxablePaise": 275000,
    "taxPaise": 0,
    "totalPaise": 275000,
    "referenceId": "c74be418312c8bf3d6fdcf85"
   }
  ],
  "taxablePaise": 451200,
  "cgstPaise": 30,
  "sgstPaise": 30,
  "igstPaise": 0,
  "roundOffPaise": 40,
  "totalPaise": 451300,
  "paidPaise": 401300,
  "depositPaise": 50000,
  "refundedPaise": 0,
  "createdAt": "2026-12-27T08:20:50.032Z",
  "updatedAt": "2026-12-27T08:20:50.109Z",
  "duePaise": 0
 },
 "GET /invoices/{id}/pdf": {
  "file": "invoice.pdf"
 },
 "POST /refunds": {
  "paymentId": "6b30ca62e09f6d516f51b2bb",
  "invoiceId": "6b30ca62e09f6d516f51b2b9",
  "patientId": "6b30ca5de09f6d516f51b23b",
  "amountPaise": 1000,
  "reason": "Charged too much",
  "status": "REQUESTED",
  "requestedBy": "6b30ca57ace94785cfe77f5d",
  "id": "6b30ca62e09f6d516f51b2bd",
  "createdAt": "2026-12-27T08:20:50.293Z",
  "updatedAt": "2026-12-27T08:20:50.293Z"
 },
 "GET /refunds": {
  "items": [
   {
    "id": "6b30ca62e09f6d516f51b2bd",
    "paymentId": "6b30ca62e09f6d516f51b2bb",
    "invoiceId": "6b30ca62e09f6d516f51b2b9",
    "patientId": "6b30ca5de09f6d516f51b23b",
    "amountPaise": 1000,
    "reason": "Charged too much",
    "status": "REQUESTED",
    "requestedBy": "6b30ca57ace94785cfe77f5d",
    "createdAt": "2026-12-27T08:20:50.293Z",
    "updatedAt": "2026-12-27T08:20:50.293Z",
    "patient": {
     "id": "6b30ca5de09f6d516f51b23b",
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
    "id": "6b30ca62e09f6d516f51b2c3",
    "number": "INV26-000002",
    "kind": "INVOICE",
    "patientId": "6b30ca5be09f6d516f51b1f0",
    "status": "ISSUED",
    "issuedAt": "2026-12-27T08:20:50.481Z",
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
      "referenceId": "6b30ca5de09f6d516f51b227"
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
    "createdAt": "2026-12-27T08:20:50.482Z",
    "updatedAt": "2026-12-27T08:20:50.482Z",
    "duePaise": 160000
   }
  ],
  "payments": []
 },
 "GET /my/billing/invoices/{id}/pdf": {
  "file": "invoice.pdf"
 },
 "POST /my/billing/payments": {
  "id": "6b30ca62e09f6d516f51b2c5",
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
   "id": "6b30ca62e09f6d516f51b2d3",
   "orderId": "6b30ca62e09f6d516f51b2d0",
   "testId": "6b30ca57ace94785cfe77f80",
   "patientId": "6b30ca5be09f6d516f51b1f0",
   "version": 1,
   "values": [],
   "impression": "Heart and lungs normal",
   "createdAt": "2026-12-27T08:20:50.916Z",
   "updatedAt": "2026-12-27T08:20:50.961Z",
   "releasedAt": "2026-12-27T08:20:50.961Z",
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
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "insurer": "Example Insurance",
  "policyNumber": "POL-778",
  "kind": "CASHLESS",
  "status": "DRAFT",
  "history": [
   {
    "status": "DRAFT",
    "userId": "6b30ca57ace94785cfe77f5d",
    "at": "2026-12-27T08:20:51.209Z"
   }
  ],
  "documentIds": [],
  "id": "6b30ca63e09f6d516f51b2de",
  "createdAt": "2026-12-27T08:20:51.211Z",
  "updatedAt": "2026-12-27T08:20:51.211Z"
 },
 "GET /claims": {
  "items": [
   {
    "id": "6b30ca63e09f6d516f51b2de",
    "number": "CL26-000001",
    "patientId": "6b30ca5be09f6d516f51b1f0",
    "insurer": "Example Insurance",
    "policyNumber": "POL-778",
    "kind": "CASHLESS",
    "status": "SUBMITTED",
    "history": [
     {
      "status": "DRAFT",
      "userId": "6b30ca57ace94785cfe77f5d",
      "at": "2026-12-27T08:20:51.209Z"
     }
    ],
    "documentIds": [],
    "createdAt": "2026-12-27T08:20:51.211Z",
    "updatedAt": "2026-12-27T08:20:51.252Z",
    "claimedPaise": 30000,
    "invoiceId": "6b30ca63e09f6d516f51b2dc",
    "patient": {
     "id": "6b30ca5be09f6d516f51b1f0",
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
  "patientId": "6b30ca5de09f6d516f51b23b",
  "theatre": "OT 1",
  "procedure": "Repair of a small wound",
  "surgeonId": "6b30ca57ace94785cfe77f78",
  "startsAt": "2026-12-27T09:00:00.000Z",
  "endsAt": "2026-12-27T10:00:00.000Z",
  "status": "PLANNED",
  "id": "6b30ca63e09f6d516f51b2e2",
  "team": [],
  "checklist": [],
  "createdAt": "2026-12-27T08:20:51.381Z",
  "updatedAt": "2026-12-27T08:20:51.381Z"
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
    "id": "6b30ca63e09f6d516f51b2e2",
    "patientId": "6b30ca5de09f6d516f51b23b",
    "theatre": "OT 1",
    "procedure": "Repair of a small wound",
    "surgeonId": "6b30ca57ace94785cfe77f78",
    "startsAt": "2026-12-27T09:00:00.000Z",
    "endsAt": "2026-12-27T10:00:00.000Z",
    "status": "PLANNED",
    "team": [],
    "checklist": [],
    "createdAt": "2026-12-27T08:20:51.381Z",
    "updatedAt": "2026-12-27T08:20:51.381Z",
    "patient": {
     "id": "6b30ca5de09f6d516f51b23b",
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
  "insuranceUntil": "2027-07-15",
  "outOfService": false,
  "active": true,
  "id": "6b30ca63e09f6d516f51b2e6",
  "createdAt": "2026-12-27T08:20:51.548Z",
  "updatedAt": "2026-12-27T08:20:51.548Z"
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
  "takenBy": "6b30ca56ace94785cfe77f59",
  "id": "6b30ca63e09f6d516f51b2e9",
  "createdAt": "2026-12-27T08:20:51.637Z",
  "updatedAt": "2026-12-27T08:20:51.637Z"
 },
 "GET /ambulances": [
  {
   "id": "6b30ca57ace94785cfe77fb0",
   "plate": "KA01AA0001",
   "name": "Ambulance 1",
   "kind": "ADVANCED",
   "driver": "Suresh Example",
   "driverMobile": "+919800020001",
   "equipment": "Ventilator, defibrillator, oxygen",
   "baseFarePaise": 150000,
   "freeKm": 10,
   "perKmPaise": 4000,
   "insuranceUntil": "2027-07-15",
   "fitnessUntil": "2027-10-23",
   "pollutionUntil": "2027-01-16",
   "outOfService": false,
   "active": true,
   "createdAt": "2026-12-27T08:20:39.643Z",
   "updatedAt": "2026-12-27T08:20:39.643Z",
   "state": "FREE",
   "trip": null,
   "papers": [
    {
     "paper": "pollution",
     "until": "2027-01-16",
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
    "id": "6b30ca63e09f6d516f51b2e9",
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
    "takenBy": "6b30ca56ace94785cfe77f59",
    "createdAt": "2026-12-27T08:20:51.637Z",
    "updatedAt": "2026-12-27T08:20:51.876Z",
    "ambulanceId": "6b30ca63e09f6d516f51b2e6",
    "assignedAt": "2026-12-27T08:20:51.674Z",
    "attendant": "Mary Thomas",
    "driver": "Ganesh Rao",
    "driverMobile": "+919812300011",
    "leftAt": "2026-12-27T08:20:51.746Z",
    "onBoardAt": "2026-12-27T08:20:51.783Z",
    "endedAt": "2026-12-27T08:20:51.823Z",
    "farePaise": 101250,
    "km": 14.5,
    "patientId": "6b30ca5de09f6d516f51b23b",
    "ambulance": {
     "id": "6b30ca63e09f6d516f51b2e6",
     "plate": "KA05MH2020",
     "name": "Ambulance 3"
    },
    "patient": {
     "id": "6b30ca5de09f6d516f51b23b",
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
   "id": "6b30ca57ace94785cfe77f9a",
   "userId": "6b30ca56ace94785cfe77f57",
   "employeeNumber": "EMP26-000001",
   "name": "Dr Arjun Iyer",
   "designation": "Consultant",
   "departmentId": "6b30ca56ace94785cfe77f2d",
   "joinedOn": "2024-03-31T18:30:00.000Z",
   "kind": "PERMANENT",
   "createdAt": "2026-12-27T08:20:39.580Z",
   "updatedAt": "2026-12-27T08:20:39.580Z"
  }
 ],
 "POST /employees": {
  "employeeNumber": "EMP26-000007",
  "name": "Ravi Kumar",
  "designation": "Electrician",
  "joinedOn": "2026-03-31T18:30:00.000Z",
  "kind": "CONTRACT",
  "id": "6b30ca64e09f6d516f51b2f1",
  "createdAt": "2026-12-27T08:20:52.034Z",
  "updatedAt": "2026-12-27T08:20:52.034Z"
 },
 "GET /attendance": [
  {
   "employeeId": "6b30ca64e09f6d516f51b2f1",
   "days": {
    "2026-12-27": "PRESENT"
   },
   "totals": {
    "PRESENT": 1
   }
  }
 ],
 "POST /me/leaves": {
  "employeeId": "6b30ca57ace94785cfe77f9a",
  "kind": "CASUAL",
  "from": "2027-01-15T18:30:00.000Z",
  "to": "2027-01-16T18:30:00.000Z",
  "reason": "Family",
  "status": "REQUESTED",
  "id": "6b30ca64e09f6d516f51b2f5",
  "createdAt": "2026-12-27T08:20:52.219Z",
  "updatedAt": "2026-12-27T08:20:52.219Z"
 },
 "GET /me/leaves": [
  {
   "id": "6b30ca64e09f6d516f51b2f5",
   "employeeId": "6b30ca57ace94785cfe77f9a",
   "kind": "CASUAL",
   "from": "2027-01-15T18:30:00.000Z",
   "to": "2027-01-16T18:30:00.000Z",
   "reason": "Family",
   "status": "REQUESTED",
   "createdAt": "2026-12-27T08:20:52.219Z",
   "updatedAt": "2026-12-27T08:20:52.219Z"
  }
 ],
 "GET /leaves": {
  "items": [
   {
    "id": "6b30ca64e09f6d516f51b2f5",
    "employeeId": "6b30ca57ace94785cfe77f9a",
    "kind": "CASUAL",
    "from": "2027-01-15T18:30:00.000Z",
    "to": "2027-01-16T18:30:00.000Z",
    "reason": "Family",
    "status": "REQUESTED",
    "createdAt": "2026-12-27T08:20:52.219Z",
    "updatedAt": "2026-12-27T08:20:52.219Z",
    "employee": {
     "id": "6b30ca57ace94785cfe77f9a",
     "employeeNumber": "EMP26-000001",
     "name": "Dr Arjun Iyer",
     "designation": "Consultant"
    }
   }
  ],
  "total": 1
 },
 "GET /pay-rules": {
  "parts": [
   {
    "name": "Basic",
    "percent": 50,
    "wages": true
   }
  ],
  "restName": "Allowances",
  "payOpenDays": true,
  "pf": {
   "on": true,
   "employee": 12,
   "employer": 12,
   "ceilingPaise": 2500000
  },
  "esi": {
   "on": true,
   "employee": 0.75,
   "employer": 3.25,
   "limitPaise": 2100000
  },
  "professionalTax": {
   "on": true,
   "steps": [
    {
     "fromPaise": 0,
     "amountPaise": 0
    }
   ]
  }
 },
 "GET /pay-people": [
  {
   "id": "6b30ca57ace94785cfe77f9a",
   "name": "Dr Arjun Iyer",
   "number": "EMP26-000001",
   "designation": "Consultant",
   "monthlySalaryPaise": 9000000,
   "pf": true,
   "esi": "AUTO",
   "taxPaise": 450000,
   "uan": "100200300400",
   "esiNumber": null
  }
 ],
 "POST /pay-runs": {
  "id": "6b30ca644411f3dbe8378b08",
  "month": "2026-11",
  "status": "DRAFT",
  "workedOnBy": [
   {
    "id": "6b30ca57ace94785cfe77f5f",
    "name": "Sanjay Gupta"
   }
  ],
  "approvedBy": null,
  "paidOn": null,
  "method": null,
  "totals": {
   "people": 1,
   "grossPaise": 9000000,
   "netPaise": 8230000,
   "deductions": [
    {
     "name": "Provident fund",
     "paise": 300000
    }
   ],
   "employer": [
    {
     "name": "Provident fund",
     "paise": 300000
    }
   ]
  },
  "withoutSalary": [
   "Dr Fatima Khan",
   "Mary Thomas",
   "Pooja Nair",
   "Rahul Shetty"
  ],
  "items": [
   {
    "id": "6b30ca64e09f6d516f51b2fa",
    "month": "2026-11",
    "employeeId": "6b30ca57ace94785cfe77f9a",
    "number": "EMP26-000001-2026-11",
    "name": "Dr Arjun Iyer",
    "designation": "Consultant",
    "employeeNumber": "EMP26-000001",
    "monthDays": 30,
    "employedDays": 30,
    "openDays": 25,
    "attendanceDays": 30,
    "payDays": 30,
    "monthlyPaise": 9000000,
    "extras": [],
    "earnings": [
     {
      "name": "Basic",
      "paise": 4500000
     }
    ],
    "deductions": [
     {
      "name": "Provident fund",
      "paise": 300000
     }
    ],
    "employer": [
     {
      "name": "Provident fund",
      "paise": 300000
     }
    ],
    "wagesPaise": 4500000,
    "grossPaise": 9000000,
    "netPaise": 8230000,
    "createdAt": "2026-12-27T08:20:52.684Z",
    "updatedAt": "2026-12-27T08:20:52.684Z"
   }
  ]
 },
 "GET /pay-runs": [
  {
   "id": "6b30ca644411f3dbe8378b08",
   "month": "2026-11",
   "status": "DRAFT",
   "paidOn": null,
   "people": 1,
   "netPaise": 8430000
  }
 ],
 "GET /pay-runs/{id}": {
  "id": "6b30ca644411f3dbe8378b08",
  "month": "2026-11",
  "status": "DRAFT",
  "workedOnBy": [
   {
    "id": "6b30ca57ace94785cfe77f5f",
    "name": "Sanjay Gupta"
   }
  ],
  "approvedBy": null,
  "paidOn": null,
  "method": null,
  "totals": {
   "people": 1,
   "grossPaise": 9200000,
   "netPaise": 8430000,
   "deductions": [
    {
     "name": "Provident fund",
     "paise": 300000
    }
   ],
   "employer": [
    {
     "name": "Provident fund",
     "paise": 300000
    }
   ]
  },
  "withoutSalary": [
   "Dr Fatima Khan",
   "Mary Thomas",
   "Pooja Nair",
   "Rahul Shetty"
  ],
  "items": [
   {
    "id": "6b30ca64e09f6d516f51b2fa",
    "month": "2026-11",
    "employeeId": "6b30ca57ace94785cfe77f9a",
    "number": "EMP26-000001-2026-11",
    "name": "Dr Arjun Iyer",
    "designation": "Consultant",
    "employeeNumber": "EMP26-000001",
    "monthDays": 30,
    "employedDays": 30,
    "openDays": 25,
    "attendanceDays": 30,
    "payDays": 30,
    "monthlyPaise": 9000000,
    "extras": [
     {
      "kind": "EARNING",
      "name": "Night duty",
      "paise": 200000
     }
    ],
    "earnings": [
     {
      "name": "Basic",
      "paise": 4500000
     }
    ],
    "deductions": [
     {
      "name": "Provident fund",
      "paise": 300000
     }
    ],
    "employer": [
     {
      "name": "Provident fund",
      "paise": 300000
     }
    ],
    "wagesPaise": 4600000,
    "grossPaise": 9200000,
    "netPaise": 8430000,
    "createdAt": "2026-12-27T08:20:52.684Z",
    "updatedAt": "2026-12-27T08:20:52.768Z",
    "note": "Two nights"
   }
  ]
 },
 "GET /pay-runs/{id}/csv": {
  "file": "salaries.csv"
 },
 "GET /pay-slips/{id}/pdf": {
  "file": "payslip.pdf"
 },
 "GET /me/payslips": [
  {
   "id": "6b30ca64e09f6d516f51b2fa",
   "month": "2026-11",
   "payDays": 30,
   "grossPaise": 9200000,
   "netPaise": 8430000,
   "paidOn": null
  }
 ],
 "GET /me/payslips/{id}/pdf": {
  "file": "payslip.pdf"
 },
 "GET /leave-rules": {
  "CASUAL": {
   "days": 12,
   "carry": 0
  },
  "EARNED": {
   "days": 15,
   "carry": 30
  },
  "MATERNITY": {
   "days": null,
   "carry": 0
  },
  "SICK": {
   "days": 12,
   "carry": 6
  },
  "countFreeDays": false,
  "employment": [
   "PERMANENT",
   "CONTRACT",
   "VISITING",
   "TRAINEE"
  ],
  "since": 2026,
  "startsIn": 1,
  "year": 2026
 },
 "GET /me/leave-balance": {
  "year": 2026,
  "startsIn": 1,
  "items": [
   {
    "kind": "CASUAL",
    "entitled": 12,
    "carried": 0,
    "corrected": 0,
    "taken": 0,
    "waiting": 0,
    "left": 12
   }
  ]
 },
 "GET /leave-balances": {
  "year": 2026,
  "startsIn": 1,
  "since": 2026,
  "kinds": [
   "CASUAL",
   "SICK",
   "EARNED"
  ],
  "items": [
   {
    "id": "6b30ca57ace94785cfe77f9a",
    "name": "Dr Arjun Iyer",
    "designation": "Consultant",
    "number": "EMP26-000001",
    "balance": {
     "CASUAL": {
      "entitled": 12,
      "carried": 0,
      "corrected": 0,
      "taken": 0,
      "waiting": 0,
      "left": 12
     },
     "SICK": {
      "entitled": 12,
      "carried": 0,
      "corrected": 0,
      "taken": 0,
      "waiting": 0,
      "left": 12
     },
     "EARNED": {
      "entitled": 15,
      "carried": 0,
      "corrected": 7.5,
      "taken": 0,
      "waiting": 0,
      "left": 22.5
     }
    }
   }
  ]
 },
 "POST /staff-documents": {
  "employeeId": "6b30ca57ace94785cfe77f9a",
  "kind": "REGISTRATION",
  "title": "State medical council",
  "issuedBy": "State medical council",
  "issuedOn": "2024-02-01",
  "expiresOn": "2027-01-26",
  "id": "6b30ca65e09f6d516f51b308",
  "createdAt": "2026-12-27T08:20:53.587Z",
  "updatedAt": "2026-12-27T08:20:53.587Z",
  "number": "MC-20431",
  "state": "SOON",
  "file": null,
  "checkedBy": null
 },
 "GET /staff-documents/{id}/file": {
  "file": "registration.pdf"
 },
 "GET /staff-documents": [
  {
   "id": "6b30ca65e09f6d516f51b308",
   "employeeId": "6b30ca57ace94785cfe77f9a",
   "kind": "REGISTRATION",
   "title": "State medical council",
   "expiresOn": "2027-01-26",
   "createdAt": "2026-12-27T08:20:53.587Z",
   "updatedAt": "2026-12-27T08:20:53.761Z",
   "file": {
    "name": "registration.pdf",
    "bytes": 16
   },
   "checkedAt": "2026-12-27T08:20:53.761Z",
   "number": "MC-20431",
   "state": "SOON",
   "checkedBy": "Sanjay Gupta",
   "employee": {
    "id": "6b30ca57ace94785cfe77f9a",
    "name": "Dr Arjun Iyer",
    "designation": "Consultant"
   }
  }
 ],
 "GET /me/documents": [
  {
   "id": "6b30ca65e09f6d516f51b308",
   "employeeId": "6b30ca57ace94785cfe77f9a",
   "kind": "REGISTRATION",
   "title": "State medical council",
   "expiresOn": "2027-01-26",
   "createdAt": "2026-12-27T08:20:53.587Z",
   "updatedAt": "2026-12-27T08:20:53.761Z",
   "file": {
    "name": "registration.pdf",
    "bytes": 16
   },
   "checkedAt": "2026-12-27T08:20:53.761Z",
   "number": "MC-20431",
   "state": "SOON",
   "checkedBy": "HR"
  }
 ],
 "GET /me/documents/{id}/file": {
  "file": "registration.pdf"
 },
 "GET /doctors/{id}/privileges": [],
 "POST /expenses": {
  "category": "Electricity",
  "description": "Bill of the last month",
  "amountPaise": 8450000,
  "paidOn": "2026-12-26T18:30:00.000Z",
  "method": "BANK",
  "status": "PENDING",
  "enteredBy": "6b30ca57ace94785cfe77f5e",
  "id": "6b30ca66e09f6d516f51b312",
  "createdAt": "2026-12-27T08:20:54.019Z",
  "updatedAt": "2026-12-27T08:20:54.019Z"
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
    "id": "6b30ca66e09f6d516f51b312",
    "category": "Electricity",
    "description": "Bill of the last month",
    "amountPaise": 8450000,
    "paidOn": "2026-12-26T18:30:00.000Z",
    "method": "BANK",
    "status": "PENDING",
    "enteredBy": "6b30ca57ace94785cfe77f5e",
    "createdAt": "2026-12-27T08:20:54.019Z",
    "updatedAt": "2026-12-27T08:20:54.019Z"
   }
  ],
  "total": 1
 },
 "GET /finance": {
  "from": "2026-11-28",
  "to": "2026-12-27",
  "beforePaise": 0,
  "incomePaise": 611300,
  "refundPaise": 1000,
  "expensePaise": 16880000,
  "resultPaise": -16269700,
  "duePaise": 0,
  "dueInvoices": 0,
  "refundsToDecide": 0,
  "days": [
   {
    "name": "2026-12-27",
    "paise": 611300,
    "count": 3
   }
  ],
  "methods": [
   {
    "name": "CASH",
    "paise": 401300,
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
    "name": "CONSULTATION",
    "paise": 400000,
    "count": 5
   }
  ],
  "months": [
   {
    "name": "2026-12",
    "paise": 611300,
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
    "paise": 591260
   }
  ],
  "doctors": [
   {
    "name": "Dr Arjun Iyer",
    "opd": 4,
    "ipd": 1,
    "paise": 591260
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
  "equipmentDue": 0,
  "equipmentFaults": 0,
  "storeLow": 0,
  "storeRequests": 0,
  "wasteLate": 0,
  "breaches": 0,
  "privacyDue": 0,
  "incidents": 0,
  "staffPapers": 0,
  "backupLate": 0,
  "appointmentsToday": 3
 },
 "GET /reports/csv": {
  "file": "payments.csv"
 },
 "POST /my/feedback": {
  "patientId": "6b30ca5be09f6d516f51b1f0",
  "rating": 5,
  "comment": "Very kind staff",
  "status": "NEW",
  "id": "6b30ca66e09f6d516f51b316",
  "createdAt": "2026-12-27T08:20:54.408Z",
  "updatedAt": "2026-12-27T08:20:54.408Z"
 },
 "GET /feedback": {
  "items": [
   {
    "id": "6b30ca66e09f6d516f51b316",
    "patientId": "6b30ca5be09f6d516f51b1f0",
    "rating": 5,
    "comment": "Very kind staff",
    "status": "NEW",
    "createdAt": "2026-12-27T08:20:54.408Z",
    "updatedAt": "2026-12-27T08:20:54.408Z",
    "patient": {
     "id": "6b30ca5be09f6d516f51b1f0",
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
   "id": "6b30ca66e09f6d516f51b316",
   "patientId": "6b30ca5be09f6d516f51b1f0",
   "rating": 5,
   "comment": "Very kind staff",
   "status": "CLOSED",
   "createdAt": "2026-12-27T08:20:54.408Z",
   "updatedAt": "2026-12-27T08:20:54.474Z",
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
  "publishedAt": "2026-12-27T08:20:54.540Z",
  "id": "6b30ca66e09f6d516f51b318",
  "createdAt": "2026-12-27T08:20:54.541Z",
  "updatedAt": "2026-12-27T08:20:54.541Z"
 },
 "GET /website/pages": [
  {
   "id": "6b30ca57ace94785cfe77faf",
   "kind": "CAREER",
   "slug": "staff-nurse-intensive-care",
   "title": "Staff nurse, intensive care",
   "summary": "Full time, in shifts.",
   "body": "You have a degree in nursing and two years of experience.\n\nWrite to us with your CV. This is an example.",
   "order": 15,
   "publishedAt": "2026-12-27T08:20:39.625Z",
   "createdAt": "2026-12-27T08:20:39.627Z",
   "updatedAt": "2026-12-27T08:20:39.627Z"
  }
 ],
 "GET /website": [
  {
   "id": "6b30ca57ace94785cfe77faf",
   "kind": "CAREER",
   "slug": "staff-nurse-intensive-care",
   "title": "Staff nurse, intensive care",
   "summary": "Full time, in shifts.",
   "body": "You have a degree in nursing and two years of experience.\n\nWrite to us with your CV. This is an example.",
   "publishedAt": "2026-12-27T08:20:39.625Z",
   "updatedAt": "2026-12-27T08:20:39.627Z"
  }
 ],
 "GET /duties": [
  {
   "id": "6b30ca664411f3dbe8378b09",
   "day": "2026-12-28",
   "employeeId": "6b30ca64e09f6d516f51b2f1",
   "shift": "NIGHT"
  }
 ],
 "GET /me/duty": [
  {
   "day": "2026-12-27",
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
   "at": "2026-12-27T08:20:43.620Z",
   "noticeVersion": "1"
  }
 ],
 "POST /my/patients/{id}/consents": [
  {
   "purpose": "HEALTH_MESSAGES",
   "given": true,
   "at": "2026-12-27T08:20:54.902Z",
   "noticeVersion": "1"
  }
 ],
 "GET /my/patients/{id}/access": [
  {
   "name": "Dr Arjun Iyer",
   "role": "DOCTOR",
   "roleName": "Doctor",
   "emergency": false,
   "at": "2026-12-27T08:20:45.712Z"
  }
 ],
 "GET /departments/{id}": {
  "id": "6b30ca5ce09f6d516f51b20a",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-27T08:20:44.234Z",
  "updatedAt": "2026-12-27T08:20:44.281Z",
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
  "id": "6b30ca67e09f6d516f51b322",
  "createdAt": "2026-12-27T08:20:55.090Z",
  "updatedAt": "2026-12-27T08:20:55.090Z",
  "beds": []
 },
 "POST /wards/{id}/beds": [
  {
   "id": "6b30ca67e09f6d516f51b324",
   "number": "901",
   "status": "AVAILABLE"
  }
 ],
 "GET /wards": [
  {
   "id": "6b30ca56ace94785cfe77f45",
   "departmentId": "6b30ca56ace94785cfe77f31",
   "code": "ICU",
   "name": "Intensive care",
   "kind": "ICU",
   "floor": "First floor",
   "gender": "ANY",
   "dailyRatePaise": 900000,
   "active": true,
   "createdAt": "2026-12-27T08:20:38.685Z",
   "updatedAt": "2026-12-27T08:20:38.685Z",
   "beds": [
    {
     "id": "6b30ca56ace94785cfe77f46",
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
  "id": "6b30ca67e09f6d516f51b32b",
  "createdAt": "2026-12-27T08:20:55.356Z",
  "updatedAt": "2026-12-27T08:20:55.356Z"
 },
 "GET /services": {
  "items": [
   {
    "id": "6b30ca56ace94785cfe77f52",
    "code": "ECG",
    "name": "ECG",
    "departmentId": "6b30ca56ace94785cfe77f2d",
    "kind": "PROCEDURE",
    "pricePaise": 30000,
    "gstBps": 0,
    "note": "Example price",
    "active": true,
    "createdAt": "2026-12-27T08:20:38.700Z",
    "updatedAt": "2026-12-27T08:20:38.700Z"
   }
  ],
  "total": 2
 },
 "POST /holidays": {
  "day": "2027-08-15",
  "name": "Independence Day",
  "id": "6b30ca67e09f6d516f51b32e",
  "createdAt": "2026-12-27T08:20:55.459Z",
  "updatedAt": "2026-12-27T08:20:55.459Z"
 },
 "GET /holidays": [
  {
   "id": "6b30ca67e09f6d516f51b32e",
   "day": "2027-08-15",
   "name": "Independence Day",
   "createdAt": "2026-12-27T08:20:55.459Z",
   "updatedAt": "2026-12-27T08:20:55.459Z"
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
    "sent": 10,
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
    "id": "6b30ca62e09f6d516f51b2d7",
    "event": "LAB_REPORT_READY",
    "channel": "SMS",
    "to": "+9198...5678",
    "title": "A report is ready",
    "body": "Dear Sunita Bose, a report from Sanjeevani Demo Hospital is ready. You can read it in the patient app or collect it from the laboratory.",
    "status": "SENT",
    "attempts": 1,
    "sendAfter": "2026-12-27T08:20:50.971Z",
    "createdAt": "2026-12-27T08:20:50.976Z",
    "sentAt": "2026-12-27T08:20:52.010Z"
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
    "id": "6b30ca67e09f6d516f51b333",
    "event": "ANNOUNCEMENT",
    "title": "Fire drill",
    "body": "Fire drill today at 4 pm.",
    "createdAt": "2026-12-27T08:20:55.809Z",
    "read": false
   }
  ],
  "total": 5,
  "unread": 5
 },
 "GET /dashboard": {
  "from": "2026-11-30T18:30:00.000Z",
  "to": "2026-12-27T08:20:55.931Z",
  "before": {
   "patients": 0,
   "opd": 0
  },
  "hours": [
   {
    "hour": 13,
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
   "2026-12-27",
   "2026-12-26",
   "2026-12-25"
  ],
  "items": [
   {
    "id": "0",
    "time": "2026-12-27T08:20:56.042Z",
    "level": "info",
    "area": "Request",
    "message": "GET /api/v1/dashboard 200 120 ms",
    "requestId": "fb9d3814-887d-4e7a-8c46-d8db6258a174",
    "userId": "6b30ca56ace94785cfe77f2b",
    "role": "SUPER_ADMIN",
    "method": "GET",
    "path": "/api/v1/dashboard",
    "status": 200,
    "ms": 120,
    "ip": "127.0.0.1",
    "query": {
     "from": "2026-12-01T00:00:00+05:30"
    },
    "response": {
     "from": "2026-11-30T18:30:00.000Z",
     "to": "2026-12-27T08:20:55.931Z",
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
  "total": 28970
 },
 "POST /staff": {
  "id": "6b30ca68e09f6d516f51b338",
  "name": "Ritu Das",
  "email": "ritu@example.com",
  "role": "NURSE",
  "status": "ACTIVE"
 },
 "GET /staff": {
  "items": [
   {
    "id": "6b30ca57ace94785cfe77f5a",
    "role": "NURSE",
    "status": "ACTIVE",
    "name": "Mary Thomas",
    "email": "nurse@test.local",
    "departmentId": "6b30ca56ace94785cfe77f2d",
    "createdAt": "2026-12-27T08:20:39.007Z",
    "mfaOn": false
   }
  ],
  "total": 2
 },
 "POST /equipment": {
  "code": "VENT-01",
  "name": "Ventilator",
  "kind": "MEDICAL",
  "place": "ICU",
  "serviceEveryDays": 180,
  "servicedOn": "2026-07-10",
  "status": "WORKING",
  "id": "6b30ca68e09f6d516f51b343",
  "createdAt": "2026-12-27T08:20:56.726Z",
  "updatedAt": "2026-12-27T08:20:56.726Z"
 },
 "GET /equipment": {
  "items": [
   {
    "id": "6b30ca68e09f6d516f51b343",
    "code": "VENT-01",
    "name": "Ventilator",
    "kind": "MEDICAL",
    "place": "ICU",
    "serviceEveryDays": 180,
    "servicedOn": "2026-07-10",
    "status": "WORKING",
    "createdAt": "2026-12-27T08:20:56.726Z",
    "updatedAt": "2026-12-27T08:20:56.726Z",
    "department": null,
    "next": {
     "what": "SERVICE",
     "on": "2027-01-06",
     "state": "SOON"
    }
   }
  ],
  "total": 1
 },
 "GET /me/equipment": [
  {
   "id": "6b30ca68e09f6d516f51b343",
   "code": "VENT-01",
   "name": "Ventilator",
   "place": "ICU"
  }
 ],
 "POST /me/equipment-faults": {
  "id": "6b30ca68e09f6d516f51b346"
 },
 "POST /equipment/{id}/jobs": {
  "equipmentId": "6b30ca68e09f6d516f51b343",
  "kind": "SERVICE",
  "text": "Half-yearly service",
  "stopped": false,
  "reportedBy": "6b30ca56ace94785cfe77f2b",
  "status": "OPEN",
  "id": "6b30ca68e09f6d516f51b348",
  "createdAt": "2026-12-27T08:20:56.929Z",
  "updatedAt": "2026-12-27T08:20:56.929Z"
 },
 "GET /equipment-jobs": {
  "items": [
   {
    "id": "6b30ca68e09f6d516f51b348",
    "equipmentId": "6b30ca68e09f6d516f51b343",
    "kind": "SERVICE",
    "text": "Half-yearly service",
    "stopped": false,
    "reportedBy": "Hospital owner",
    "status": "OPEN",
    "createdAt": "2026-12-27T08:20:56.929Z",
    "updatedAt": "2026-12-27T08:20:56.929Z",
    "equipment": {
     "id": "6b30ca68e09f6d516f51b343",
     "code": "VENT-01",
     "name": "Ventilator",
     "place": "ICU"
    }
   }
  ],
  "total": 2
 },
 "POST /me/housekeeping": {
  "id": "6b30ca69e09f6d516f51b34b"
 },
 "GET /me/housekeeping": [
  {
   "id": "6b30ca69e09f6d516f51b34b",
   "kind": "SPILL",
   "place": "Corridor, second floor",
   "text": null,
   "urgent": true,
   "status": "OPEN",
   "createdAt": "2026-12-27T08:20:57.065Z",
   "doneAt": null
  }
 ],
 "GET /housekeeping": {
  "beds": [
   {
    "id": "6b30ca56ace94785cfe77f3f",
    "ward": "Heart ward",
    "bed": "201",
    "since": "2026-12-27T08:20:46.142Z"
   }
  ],
  "tasks": [
   {
    "id": "6b30ca69e09f6d516f51b34b",
    "kind": "SPILL",
    "place": "Corridor, second floor",
    "urgent": true,
    "askedBy": "Mary Thomas",
    "status": "OPEN",
    "createdAt": "2026-12-27T08:20:57.065Z",
    "updatedAt": "2026-12-27T08:20:57.065Z"
   }
  ]
 },
 "POST /store-items": {
  "code": "GLOVE-M",
  "name": "Gloves, medium",
  "category": "Protection",
  "unit": "box",
  "quantity": 0,
  "reorderLevel": 10,
  "costPaise": 32000,
  "active": true,
  "id": "6b30ca69e09f6d516f51b34f",
  "createdAt": "2026-12-27T08:20:57.256Z",
  "updatedAt": "2026-12-27T08:20:57.256Z"
 },
 "POST /store-items/{id}/move": {
  "quantity": 40
 },
 "GET /store-items": {
  "items": [
   {
    "id": "6b30ca69e09f6d516f51b34f",
    "code": "GLOVE-M",
    "name": "Gloves, medium",
    "category": "Protection",
    "unit": "box",
    "quantity": 40,
    "reorderLevel": 10,
    "costPaise": 32000,
    "active": true,
    "createdAt": "2026-12-27T08:20:57.256Z",
    "updatedAt": "2026-12-27T08:20:57.334Z",
    "rack": "S2"
   }
  ],
  "total": 1
 },
 "GET /me/store-items": {
  "items": [
   {
    "id": "6b30ca69e09f6d516f51b34f",
    "name": "Gloves, medium",
    "unit": "box"
   }
  ],
  "departments": [
   {
    "id": "6b30ca56ace94785cfe77f2d",
    "name": "Cardiology"
   }
  ],
  "mine": "6b30ca56ace94785cfe77f2d"
 },
 "POST /me/store-requests": {
  "id": "6b30ca69e09f6d516f51b354",
  "number": "SR26-000001"
 },
 "GET /me/store-requests": [
  {
   "id": "6b30ca69e09f6d516f51b354",
   "number": "SR26-000001",
   "departmentId": "6b30ca56ace94785cfe77f2d",
   "status": "NEW",
   "askedBy": "Mary Thomas",
   "createdAt": "2026-12-27T08:20:57.455Z",
   "updatedAt": "2026-12-27T08:20:57.455Z",
   "department": "Cardiology",
   "closedBy": null,
   "items": [
    {
     "itemId": "6b30ca69e09f6d516f51b34f",
     "quantity": 4,
     "issued": 0,
     "name": "Gloves, medium",
     "unit": "box"
    }
   ]
  }
 ],
 "GET /store-requests": {
  "items": [
   {
    "id": "6b30ca69e09f6d516f51b354",
    "number": "SR26-000001",
    "departmentId": "6b30ca56ace94785cfe77f2d",
    "items": [
     {
      "itemId": "6b30ca69e09f6d516f51b34f",
      "quantity": 4,
      "issued": 0,
      "name": "Gloves, medium",
      "unit": "box",
      "left": 40
     }
    ],
    "status": "NEW",
    "askedBy": "Mary Thomas",
    "createdAt": "2026-12-27T08:20:57.455Z",
    "updatedAt": "2026-12-27T08:20:57.455Z",
    "department": "Cardiology",
    "closedBy": null
   }
  ],
  "total": 1
 },
 "GET /store-items/{id}/movements": [
  {
   "id": "6b30ca69e09f6d516f51b356",
   "itemId": "6b30ca69e09f6d516f51b34f",
   "kind": "ISSUED",
   "change": -3,
   "balance": 37,
   "departmentId": "6b30ca56ace94785cfe77f2d",
   "requestId": "6b30ca69e09f6d516f51b354",
   "by": "Hospital owner",
   "createdAt": "2026-12-27T08:20:57.571Z",
   "department": "Cardiology"
  }
 ],
 "POST /waste/bags": {
  "number": "BMW26-000001",
  "day": "2026-12-27",
  "category": "YELLOW",
  "place": "ICU",
  "grams": 2400,
  "barcode": "KA-000123",
  "by": "6b30ca57ace94785cfe77f5a",
  "valid": true,
  "id": "6b30ca69e09f6d516f51b358",
  "createdAt": "2026-12-27T08:20:57.644Z",
  "updatedAt": "2026-12-27T08:20:57.644Z"
 },
 "GET /waste/bags": {
  "items": [
   {
    "id": "6b30ca69e09f6d516f51b358",
    "number": "BMW26-000001",
    "day": "2026-12-27",
    "category": "YELLOW",
    "place": "ICU",
    "grams": 2400,
    "barcode": "KA-000123",
    "by": "Mary Thomas",
    "valid": true,
    "createdAt": "2026-12-27T08:20:57.644Z",
    "updatedAt": "2026-12-27T08:20:57.644Z",
    "late": false
   }
  ],
  "total": 1
 },
 "POST /waste/collections": {
  "number": "BMC26-000001",
  "at": "2026-12-27T08:20:57.767Z",
  "facility": "City Treatment Facility",
  "vehicle": "KA01AB1234",
  "person": "Mr Example",
  "slip": "4471",
  "bags": 1,
  "grams": 2400,
  "by": "6b30ca56ace94785cfe77f2b",
  "id": "6b30ca69e09f6d516f51b35d",
  "createdAt": "2026-12-27T08:20:57.797Z",
  "updatedAt": "2026-12-27T08:20:57.797Z"
 },
 "GET /waste/collections": {
  "items": [
   {
    "id": "6b30ca69e09f6d516f51b35d",
    "number": "BMC26-000001",
    "at": "2026-12-27T08:20:57.767Z",
    "facility": "City Treatment Facility",
    "vehicle": "KA01AB1234",
    "person": "Mr Example",
    "slip": "4471",
    "bags": 1,
    "grams": 2400,
    "by": "6b30ca56ace94785cfe77f2b",
    "createdAt": "2026-12-27T08:20:57.797Z",
    "updatedAt": "2026-12-27T08:20:57.797Z"
   }
  ],
  "total": 1
 },
 "GET /waste/year": {
  "year": 2026,
  "months": [
   {
    "month": "2026-01",
    "YELLOW": 0,
    "RED": 0,
    "WHITE": 0,
    "BLUE": 0,
    "bags": 0
   }
  ]
 },
 "POST /privacy-requests": {
  "number": "DPR26-000001",
  "kind": "ACCESS",
  "patientId": "6b30ca57ace94785cfe77f60",
  "name": "Asha Rao",
  "contact": "asha@example.com",
  "text": "Please send me a copy of my data",
  "receivedOn": "2026-12-27",
  "dueOn": "2027-03-27",
  "status": "NEW",
  "enteredBy": "6b30ca56ace94785cfe77f2b",
  "id": "6b30ca69e09f6d516f51b35f",
  "createdAt": "2026-12-27T08:20:57.896Z",
  "updatedAt": "2026-12-27T08:20:57.896Z"
 },
 "GET /privacy-requests": {
  "items": [
   {
    "id": "6b30ca69e09f6d516f51b35f",
    "number": "DPR26-000001",
    "kind": "ACCESS",
    "patientId": "6b30ca57ace94785cfe77f60",
    "name": "Asha Rao",
    "contact": "asha@example.com",
    "text": "Please send me a copy of my data",
    "receivedOn": "2026-12-27",
    "dueOn": "2027-03-27",
    "status": "IN_WORK",
    "enteredBy": "6b30ca56ace94785cfe77f2b",
    "createdAt": "2026-12-27T08:20:57.896Z",
    "updatedAt": "2026-12-27T08:20:57.930Z",
    "handledBy": "Hospital owner",
    "identityChecked": "Called the number in the record",
    "uhid": "SDH26-000001",
    "late": false
   }
  ],
  "total": 1
 },
 "GET /privacy-requests/{id}/copy": {
  "file": "personal-data.pdf"
 },
 "POST /data-breaches": {
  "number": "DB26-000001",
  "noticedAt": "2026-12-27T06:20:58.087Z",
  "what": "A laptop with a list of patients was stolen",
  "data": "Names and mobile numbers",
  "people": 120,
  "status": "OPEN",
  "enteredBy": "6b30ca56ace94785cfe77f2b",
  "id": "6b30ca6ae09f6d516f51b363",
  "createdAt": "2026-12-27T08:20:58.124Z",
  "updatedAt": "2026-12-27T08:20:58.124Z"
 },
 "GET /data-breaches": {
  "items": [
   {
    "id": "6b30ca6ae09f6d516f51b363",
    "number": "DB26-000001",
    "noticedAt": "2026-12-27T06:20:58.087Z",
    "what": "A laptop with a list of patients was stolen",
    "data": "Names and mobile numbers",
    "people": 120,
    "status": "OPEN",
    "enteredBy": "Hospital owner",
    "createdAt": "2026-12-27T08:20:58.124Z",
    "updatedAt": "2026-12-27T08:20:58.124Z",
    "reportDue": "2026-12-30T06:20:58.087Z"
   }
  ],
  "total": 1
 },
 "GET /data/exports": [
  {
   "id": "patients",
   "group": "Patients and care",
   "title": "Patients",
   "date": "Registered",
   "needsDates": false,
   "text": true,
   "columns": [
    {
     "key": "uhid",
     "label": "UHID",
     "usual": true
    }
   ],
   "choices": [
    {
     "key": "gender",
     "label": "Gender",
     "values": [
      {
       "value": "FEMALE",
       "label": null
      }
     ]
    }
   ]
  }
 ],
 "POST /data/exports/{id}/preview": {
  "total": 9,
  "columns": [
   "UHID",
   "Name",
   "City"
  ],
  "rows": [
   [
    "SDH26-000016",
    "Unknown person",
    null
   ]
  ]
 },
 "POST /data/exports/{id}/file": {
  "file": "payments.xlsx"
 },
 "GET /data/imports": [
  {
   "id": "patients",
   "group": "Patients and care",
   "title": "Patients",
   "update": true,
   "fields": [
    {
     "key": "uhid",
     "label": "UHID",
     "kind": "text",
     "required": false,
     "choices": null,
     "about": "Leave empty for new patients: they get a new number. Fill it in to change a patient"
    }
   ]
  }
 ],
 "GET /data/imports/{id}/template": {
  "file": "services-template.xlsx"
 },
 "POST /data/imports/{id}/check": {
  "rows": 2,
  "columns": [
   "Code",
   "Name",
   "Kind",
   "Price"
  ],
  "mapping": {
   "code": 0,
   "name": 1,
   "kind": 2,
   "pricePaise": 3
  },
  "missing": [],
  "added": 1,
  "changed": 1,
  "same": 0,
  "skipped": [],
  "errorRows": 0,
  "errors": [],
  "sample": [
   [
    "ECG",
    "ECG",
    "Procedure",
    "350"
   ]
  ]
 },
 "POST /data/imports/{id}/run": {
  "added": 1,
  "changed": 1,
  "same": 0,
  "leftOut": 0,
  "failed": []
 },
 "GET /data/history": [
  {
   "id": "6b30ca6ae09f6d516f51b36c",
   "at": "2026-12-27T08:20:58.497Z",
   "who": "Hospital owner",
   "kind": "IMPORT",
   "title": "Services and prices",
   "rows": 2,
   "format": null,
   "added": 1,
   "changed": 1,
   "wrong": 0
  }
 ],
 "GET /roles": {
  "roles": [
   {
    "id": "SUPER_ADMIN",
    "createdAt": "2026-12-27T08:20:38.527Z",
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
    "updatedAt": "2026-12-27T08:20:41.583Z",
    "worksAs": "OTHER",
    "people": 1
   }
  ],
  "permissions": [
   {
    "id": "patients.read",
    "createdAt": "2026-12-27T08:20:38.339Z",
    "description": "Find patients and see their personal details",
    "module": "Patients",
    "updatedAt": "2026-12-27T08:20:41.338Z",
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
  "createdAt": "2026-12-27T08:20:58.669Z",
  "updatedAt": "2026-12-27T08:20:58.669Z"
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
  "shift": "OFF",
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
   "weekOff": 4,
   "open": 23,
   "late": 0,
   "lateMinutes": 0,
   "workedMinutes": 0,
   "payDays": 4
  },
  "requests": []
 },
 "POST /me/attendance/in": {
  "day": "2026-12-27",
  "shift": "GENERAL",
  "checkedIn": true,
  "at": "2026-12-27T08:20:58.940Z",
  "lateMinutes": 0,
  "workedMinutes": 0
 },
 "POST /me/attendance/corrections": {
  "employeeId": "6b30ca57ace94785cfe77f9a",
  "day": "2026-12-26",
  "inAt": "2026-12-26T03:30:00.000Z",
  "outAt": "2026-12-26T12:30:00.000Z",
  "reason": "Forgot to check in",
  "status": "REQUESTED",
  "id": "6b30ca6be09f6d516f51b372",
  "createdAt": "2026-12-27T08:20:59.007Z",
  "updatedAt": "2026-12-27T08:20:59.007Z"
 },
 "GET /attendance/corrections": [
  {
   "id": "6b30ca6be09f6d516f51b372",
   "employeeId": "6b30ca57ace94785cfe77f9a",
   "day": "2026-12-26",
   "inAt": "2026-12-26T03:30:00.000Z",
   "outAt": "2026-12-26T12:30:00.000Z",
   "reason": "Forgot to check in",
   "status": "REQUESTED",
   "createdAt": "2026-12-27T08:20:59.007Z",
   "updatedAt": "2026-12-27T08:20:59.007Z",
   "employee": {
    "id": "6b30ca57ace94785cfe77f9a",
    "userId": "6b30ca56ace94785cfe77f57",
    "employeeNumber": "EMP26-000001",
    "name": "Dr Arjun Iyer",
    "designation": "Consultant"
   },
   "now": null
  }
 ],
 "POST /attendance/punch": {
  "day": "2026-12-27",
  "shift": "GENERAL",
  "checkedIn": true,
  "at": "2026-12-27T08:20:59.234Z",
  "lateMinutes": 0,
  "workedMinutes": 0
 },
 "GET /attendance/day": {
  "day": "2026-12-27",
  "counts": {
   "all": 7,
   "hereNow": 2,
   "came": 2,
   "late": 0,
   "leave": 0,
   "missing": 0,
   "requests": 0
  },
  "items": [
   {
    "employeeId": "6b30ca57ace94785cfe77f9a",
    "number": "EMP26-000001",
    "name": "Dr Arjun Iyer",
    "designation": "Consultant",
    "department": "Cardiology",
    "hereNow": true,
    "status": "PRESENT",
    "shift": "GENERAL",
    "inAt": "2026-12-27T08:20:58.940Z",
    "outAt": null,
    "workedMinutes": 0,
    "lateMinutes": 0,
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
    "employeeId": "6b30ca57ace94785cfe77f9a",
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
      "status": "PRESENT",
      "shift": "GENERAL",
      "inAt": "2026-12-26T03:30:00.000Z",
      "outAt": "2026-12-26T12:30:00.000Z",
      "workedMinutes": 540,
      "lateMinutes": 0,
      "earlyMinutes": 0,
      "forgot": false,
      "byHand": false,
      "note": "Forgot to check in",
      "holiday": null
     },
     "2026-12-27": {
      "status": "PRESENT",
      "shift": "GENERAL",
      "inAt": "2026-12-27T08:20:58.940Z",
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
     "open": 22,
     "late": 0,
     "lateMinutes": 0,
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
  "id": "6b30ca6be09f6d516f51b37a"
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
    "name": "hms-20261227-135102-manual.hmsbackup",
    "bytes": 1004413,
    "at": "2026-12-27T08:21:02.000Z",
    "kind": "MANUAL",
    "records": 15966,
    "by": "Hospital owner",
    "warning": null
   }
  ],
  "history": []
 },
 "POST /backups/{name}/check": {
  "at": "2026-12-27T08:21:02.195Z",
  "records": 15966,
  "patients": 16
 },
 "GET /backups/{name}/file": {
  "file": "backup.hmsbackup"
 },
 "GET /audit-logs": {
  "items": [
   {
    "id": "6b30ca66e09f6d516f51b31f",
    "actorId": "6b30ca5b4411f3dbe8378b06",
    "actorRole": "PATIENT",
    "action": "patient.consent",
    "patientId": "6b30ca5be09f6d516f51b1f0",
    "data": {
     "purpose": "HEALTH_MESSAGES",
     "given": true
    },
    "ip": "127.0.0.1",
    "createdAt": "2026-12-27T08:20:54.906Z",
    "actor": "+919812345678",
    "uhid": "SDH26-000013"
   }
  ],
  "total": 11
 },
 "GET /me/sessions": [
  {
   "id": "6b30ca5ae09f6d516f51b1e5",
   "device": "curl/8.5.0",
   "ip": "127.0.0.1",
   "lastUsedAt": "2026-12-27T08:20:43.057Z",
   "createdAt": "2026-12-27T08:20:42.730Z",
   "current": true
  }
 ],
 "POST /me/attendance/out": {
  "day": "2026-12-27",
  "shift": "GENERAL",
  "checkedIn": false,
  "at": "2026-12-27T08:22:00.028Z",
  "lateMinutes": 0,
  "workedMinutes": 1
 },
 "POST /backups/{name}/restore": {
  "id": "6b30caa8e09f6d516f51b385"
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
  "from": "2027-01-06",
  "to": "2027-01-08",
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
  "followUpOn": "2027-01-10"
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
 "POST /encounters/{id}/medicine-orders": {
  "name": "Paracetamol 500 mg",
  "dose": "1 tablet",
  "route": "ORAL",
  "kind": "REGULAR",
  "times": [
   "08:00",
   "14:00",
   "20:00"
  ],
  "days": 3,
  "highRisk": false
 },
 "POST /medicine-orders/{id}/check": {
  "dueAt": "2026-12-27T08:20:46.245Z"
 },
 "POST /medicine-orders/{id}/doses": {
  "status": "GIVEN",
  "dueAt": "2026-12-27T08:20:46.245Z"
 },
 "POST /medicine-doses/{id}/wrong": {
  "reason": "Typed for the wrong patient"
 },
 "POST /medicine-orders/{id}/stop": {
  "reason": "Sugar is normal"
 },
 "POST /handovers": {
  "wardId": "$MY_WARD",
  "shift": "MORNING",
  "general": "Quiet morning",
  "patients": []
 },
 "POST /me/incidents": {
  "kind": "FALL",
  "harm": "NO_HARM",
  "happenedAt": "2026-12-27T07:20:46.851Z",
  "place": "General ward",
  "description": "Slipped on the wet floor near the bed",
  "done": "Floor dried, patient examined",
  "anonymous": false
 },
 "PATCH /incidents/{id}": {
  "status": "IN_REVIEW",
  "harm": "NO_HARM",
  "cause": "No sign was put up",
  "actions": [
   {
    "text": "Buy two signs",
    "who": "Housekeeping",
    "done": false
   }
  ]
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
  "expectedOn": "2027-01-01"
 },
 "POST /purchase-orders/{id}/receive": {
  "items": [
   {
    "medicineId": "$NEW_MEDICINE",
    "batch": "CT-55",
    "expiresOn": "2028-05-10",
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
  "startsAt": "2026-12-27T09:00:00.000Z",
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
  "insuranceUntil": "2027-07-15"
 },
 "PATCH /ambulances/{id}": {
  "equipment": "Oxygen, stretcher",
  "fitnessUntil": "2027-03-27"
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
  "day": "2026-12-27",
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
  "from": "2027-01-16",
  "to": "2027-01-17",
  "reason": "Family"
 },
 "POST /leaves/{id}/decide": {
  "status": "APPROVED"
 },
 "PUT /pay-rules": {
  "parts": [
   {
    "name": "Basic",
    "percent": 50,
    "wages": true
   },
   {
    "name": "House rent",
    "percent": 20,
    "wages": false
   }
  ],
  "restName": "Allowances",
  "payOpenDays": true,
  "pf": {
   "on": true,
   "employee": 12,
   "employer": 12,
   "ceilingPaise": 2500000
  },
  "esi": {
   "on": true,
   "employee": 0.75,
   "employer": 3.25,
   "limitPaise": 2100000
  },
  "professionalTax": {
   "on": true,
   "steps": [
    {
     "fromPaise": 0,
     "amountPaise": 0
    },
    {
     "fromPaise": 2500000,
     "amountPaise": 20000
    }
   ]
  }
 },
 "PUT /pay-people/{id}": {
  "pf": true,
  "esi": "AUTO",
  "taxPaise": 450000,
  "uan": "100200300400"
 },
 "POST /pay-runs": {
  "month": "2026-11"
 },
 "PATCH /pay-slips/{id}": {
  "extras": [
   {
    "kind": "EARNING",
    "name": "Night duty",
    "paise": 200000
   }
  ],
  "note": "Two nights"
 },
 "POST /pay-runs/{id}/step": {
  "step": "APPROVE"
 },
 "POST /pay-runs/{id}/pay": {
  "paidOn": "2026-12-27",
  "method": "BANK"
 },
 "PUT /leave-rules": {
  "startsIn": 1,
  "countFreeDays": false,
  "employment": [
   "PERMANENT",
   "CONTRACT",
   "VISITING",
   "TRAINEE"
  ],
  "CASUAL": {
   "days": 12
  },
  "SICK": {
   "days": 12,
   "carry": 6
  },
  "EARNED": {
   "days": 15,
   "carry": 30
  }
 },
 "POST /leave-corrections": {
  "employeeId": "$PERSON",
  "kind": "EARNED",
  "year": 2026,
  "days": 7.5,
  "reason": "Left from the old list"
 },
 "POST /staff-documents": {
  "employeeId": "$PERSON",
  "kind": "REGISTRATION",
  "title": "State medical council",
  "number": "MC-20431",
  "issuedBy": "State medical council",
  "issuedOn": "2024-02-01",
  "expiresOn": "2027-01-26"
 },
 "PATCH /staff-documents/{id}": {
  "kind": "REGISTRATION",
  "title": "State medical council",
  "number": "MC-20431",
  "expiresOn": "2027-01-26"
 },
 "POST /expenses": {
  "category": "Electricity",
  "description": "Bill of the last month",
  "amountPaise": 8450000,
  "paidOn": "2026-12-27",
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
    "day": "2026-12-28",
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
 "POST /equipment": {
  "code": "VENT-01",
  "name": "Ventilator",
  "kind": "MEDICAL",
  "place": "ICU",
  "serviceEveryDays": 180,
  "servicedOn": "2026-07-10"
 },
 "PATCH /equipment/{id}": {
  "code": "VENT-01",
  "name": "Ventilator",
  "kind": "MEDICAL",
  "place": "ICU",
  "serviceEveryDays": 180,
  "servicedOn": "2026-07-10",
  "contractUntil": "2027-10-23"
 },
 "POST /me/equipment-faults": {
  "equipmentId": "$EQUIPMENT",
  "text": "Alarm does not stop",
  "stopped": true
 },
 "POST /equipment/{id}/jobs": {
  "kind": "SERVICE",
  "text": "Half-yearly service"
 },
 "POST /equipment-jobs/{id}/done": {
  "result": "Filter changed, tested",
  "doneOn": "2026-12-27",
  "doneBy": "Service company",
  "costPaise": 450000,
  "works": true
 },
 "POST /me/housekeeping": {
  "kind": "SPILL",
  "place": "Corridor, second floor",
  "urgent": true
 },
 "POST /housekeeping/{id}/step": {
  "status": "IN_WORK",
  "worker": "Sunita"
 },
 "POST /store-items": {
  "code": "GLOVE-M",
  "name": "Gloves, medium",
  "category": "Protection",
  "unit": "box",
  "reorderLevel": 10,
  "costPaise": 32000
 },
 "PATCH /store-items/{id}": {
  "code": "GLOVE-M",
  "name": "Gloves, medium",
  "category": "Protection",
  "unit": "box",
  "reorderLevel": 10,
  "costPaise": 32000,
  "rack": "S2"
 },
 "POST /store-items/{id}/move": {
  "kind": "RECEIVED",
  "quantity": 40,
  "costPaise": 32000
 },
 "POST /me/store-requests": {
  "departmentId": "$DEPARTMENT",
  "items": [
   {
    "itemId": "$STORE_ITEM",
    "quantity": 4
   }
  ]
 },
 "POST /store-requests/{id}/close": {
  "status": "ISSUED",
  "items": [
   {
    "itemId": "$STORE_ITEM",
    "quantity": 3
   }
  ]
 },
 "POST /waste/bags": {
  "category": "YELLOW",
  "place": "ICU",
  "grams": 2400,
  "barcode": "KA-000123"
 },
 "POST /waste/bags/{id}/wrong": {
  "reason": "Weighed twice"
 },
 "POST /waste/collections": {
  "bagIds": [
   "$BAG"
  ],
  "at": "2026-12-27T08:20:57.767Z",
  "facility": "City Treatment Facility",
  "vehicle": "KA01AB1234",
  "person": "Mr Example",
  "slip": "4471"
 },
 "POST /privacy-requests": {
  "kind": "ACCESS",
  "uhid": "$DP_UHID",
  "name": "Asha Rao",
  "contact": "asha@example.com",
  "text": "Please send me a copy of my data",
  "receivedOn": "2026-12-27"
 },
 "PATCH /privacy-requests/{id}": {
  "status": "IN_WORK",
  "identityChecked": "Called the number in the record"
 },
 "POST /data-breaches": {
  "noticedAt": "2026-12-27T06:20:58.087Z",
  "what": "A laptop with a list of patients was stolen",
  "data": "Names and mobile numbers",
  "people": 120
 },
 "PATCH /data-breaches/{id}": {
  "noticedAt": "2026-12-27T06:20:58.087Z",
  "what": "A laptop with a list of patients was stolen",
  "data": "Names and mobile numbers",
  "people": 120,
  "boardToldAt": "2026-12-27T07:20:58.224Z",
  "measures": "Passwords changed, police informed",
  "status": "OPEN"
 },
 "POST /data/exports/{id}/preview": {
  "columns": [
   "uhid",
   "name",
   "city"
  ],
  "choices": [
   {
    "key": "gender",
    "values": [
     "FEMALE"
    ]
   }
  ]
 },
 "POST /data/exports/{id}/file": {
  "format": "xlsx",
  "from": "2026-11-27",
  "to": "2026-12-27",
  "columns": [
   "receiptNumber",
   "paidAt",
   "uhid",
   "method",
   "amountPaise"
  ]
 },
 "PUT /roles/{code}": {
  "permissions": [
   "patients.read",
   "lab.read",
   "lab.write",
   "waste.write"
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
  "day": "2026-12-26",
  "in": "09:00",
  "out": "18:00",
  "reason": "Forgot to check in"
 },
 "POST /attendance/corrections/{id}/decide": {
  "status": "APPROVED"
 },
 "PUT /attendance/entry": {
  "employeeId": "$EMPLOYEE",
  "day": "2026-12-26",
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
