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
   "id": "6b2eb16ac7bd657cc2002871",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "hours": []
  }
 ],
 "POST /auth/staff/login": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2eb16d3128b61aa7929d7b...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2eb16ac7bd657cc200286f",
   "role": "SUPER_ADMIN",
   "name": "Hospital owner",
   "email": "owner@test.local",
   "mobile": null
  }
 },
 "GET /me": {
  "id": "6b2eb16bc7bd657cc200289d",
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
  "secret": "RVNNNQTWG5EU6ZGG5RJM66XRFNPNRXYP",
  "uri": "otpauth://totp/Hospital%..."
 },
 "POST /me/mfa/confirm": {
  "recoveryCodes": [
   "f78fadb340",
   "684bd612be",
   "c109ff6dd0",
   "1780cff5a5"
  ]
 },
 "POST /auth/staff/mfa": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2eb16d3128b61aa7929d84...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2eb16ac7bd657cc200286f",
   "role": "SUPER_ADMIN",
   "name": "Hospital owner",
   "email": "owner@test.local",
   "mobile": null
  }
 },
 "POST /auth/refresh": {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5...",
  "refreshToken": "6b2eb16d3128b61aa7929d7f...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2eb16bc7bd657cc200289d",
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
  "refreshToken": "6b2eb16d3128b61aa7929d88...",
  "expiresInSeconds": 900,
  "user": {
   "id": "6b2eb16d98d156de58965edb",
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
  "registeredBy": "6b2eb16bc7bd657cc200289d",
  "source": "FRONT_DESK",
  "id": "6b2eb16d3128b61aa7929d8a",
  "createdAt": "2026-12-25T18:09:49.615Z",
  "updatedAt": "2026-12-25T18:09:49.615Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /patients": {
  "items": [
   {
    "id": "6b2eb16d3128b61aa7929d8a",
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
    "createdAt": "2026-12-25T18:09:49.615Z"
   }
  ],
  "total": 1
 },
 "GET /patients/{id}": {
  "id": "6b2eb16d3128b61aa7929d8a",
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
  "registeredBy": "6b2eb16bc7bd657cc200289d",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T18:09:49.615Z",
  "updatedAt": "2026-12-25T18:09:49.615Z",
  "version": 0,
  "abhaLast4": null,
  "consents": [
   {
    "id": "6b2eb16d3128b61aa7929d8b",
    "patientId": "6b2eb16d3128b61aa7929d8a",
    "purpose": "TREATMENT",
    "given": true,
    "noticeVersion": "1",
    "method": "SIGNED_FORM",
    "givenBy": "Sunita Bose",
    "recordedBy": "6b2eb16bc7bd657cc200289d",
    "createdAt": "2026-12-25T18:09:49.617Z"
   }
  ],
  "mayOpenMedical": false
 },
 "PATCH /patients/{id}": {
  "id": "6b2eb16d3128b61aa7929d8a",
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
  "registeredBy": "6b2eb16bc7bd657cc200289d",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T18:09:49.615Z",
  "updatedAt": "2026-12-25T18:09:49.715Z",
  "version": 1,
  "abhaLast4": null
 },
 "GET /staff/clinical": [
  {
   "id": "6b2eb16ac7bd657cc200289b",
   "role": "DOCTOR",
   "name": "Dr Arjun Iyer"
  }
 ],
 "POST /patients/{id}/consents": {
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "purpose": "HEALTH_MESSAGES",
  "given": true,
  "noticeVersion": "1",
  "method": "SIGNED_FORM",
  "givenBy": "Sunita Bose",
  "recordedBy": "6b2eb16bc7bd657cc200289d",
  "id": "6b2eb16d3128b61aa7929d94",
  "createdAt": "2026-12-25T18:09:49.863Z"
 },
 "PUT /patients/{id}/medical": {
  "patientId": "6b2eb16d3128b61aa7929d8a",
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
  "authorId": "6b2eb16ac7bd657cc200289b",
  "id": "6b2eb16d3128b61aa7929d96",
  "createdAt": "2026-12-25T18:09:49.895Z",
  "author": "Dr Arjun Iyer"
 },
 "GET /patients/{id}/medical": {
  "current": {
   "id": "6b2eb16d3128b61aa7929d96",
   "patientId": "6b2eb16d3128b61aa7929d8a",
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
   "authorId": "6b2eb16ac7bd657cc200289b",
   "createdAt": "2026-12-25T18:09:49.895Z",
   "author": "Dr Arjun Iyer"
  },
  "earlier": []
 },
 "GET /patients/{id}/access-log": {
  "items": [
   {
    "id": "6b2eb16d3128b61aa7929d99",
    "actorId": "6b2eb16ac7bd657cc200286f",
    "actorRole": "SUPER_ADMIN",
    "action": "patient.status",
    "patientId": "6b2eb16d3128b61aa7929d8a",
    "data": {
     "status": "ACTIVE",
     "reason": "Checked at the front desk"
    },
    "ip": "127.0.0.1",
    "createdAt": "2026-12-25T18:09:49.958Z",
    "actor": "Hospital owner"
   }
  ],
  "total": 8
 },
 "POST /my/patients/claim": {
  "id": "6b2eb16d3128b61aa7929d8a",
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
   "6b2eb16ac7bd657cc200289b"
  ],
  "status": "ACTIVE",
  "registeredBy": "6b2eb16bc7bd657cc200289d",
  "source": "FRONT_DESK",
  "createdAt": "2026-12-25T18:09:49.615Z",
  "updatedAt": "2026-12-25T18:09:50.011Z",
  "statusReason": "Checked at the front desk",
  "accountId": "6b2eb16d98d156de58965edb",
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
  "accountId": "6b2eb16d98d156de58965edb",
  "relation": "Daughter",
  "careTeam": [],
  "status": "ACTIVE",
  "registeredBy": "6b2eb16d98d156de58965edb",
  "source": "APP",
  "id": "6b2eb16e3128b61aa7929d9d",
  "createdAt": "2026-12-25T18:09:50.059Z",
  "updatedAt": "2026-12-25T18:09:50.059Z",
  "version": 0,
  "abhaLast4": null
 },
 "GET /my/patients": [
  {
   "id": "6b2eb16d3128b61aa7929d8a",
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
   "createdAt": "2026-12-25T18:09:49.615Z",
   "updatedAt": "2026-12-25T18:09:50.011Z",
   "accountId": "6b2eb16d98d156de58965edb",
   "relation": "Self",
   "version": 2,
   "abhaLast4": null
  }
 ],
 "GET /settings": {
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-25T18:09:46.753Z",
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
  "updatedAt": "2026-12-25T18:09:48.652Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
 },
 "PUT /settings": {
  "id": "hospital",
  "consentNoticeVersion": "1",
  "createdAt": "2026-12-25T18:09:46.753Z",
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
  "updatedAt": "2026-12-25T18:09:50.137Z",
  "address": "Demo address, Bengaluru 560001",
  "emergencyPhone": "+91 80 0000 0001",
  "phone": "+91 80 0000 0000"
 },
 "GET /departments/all": [
  {
   "id": "6b2eb16ac7bd657cc2002871",
   "code": "CARD",
   "name": "Cardiology",
   "kind": "CLINICAL",
   "floor": "First floor",
   "rooms": [],
   "active": true,
   "hours": [],
   "createdAt": "2026-12-25T18:09:46.817Z",
   "updatedAt": "2026-12-25T18:09:46.817Z",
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
  "id": "6b2eb16e3128b61aa7929da4",
  "createdAt": "2026-12-25T18:09:50.254Z",
  "updatedAt": "2026-12-25T18:09:50.254Z"
 },
 "PATCH /departments/{id}": {
  "id": "6b2eb16e3128b61aa7929da4",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-25T18:09:50.254Z",
  "updatedAt": "2026-12-25T18:09:50.292Z",
  "extension": "204"
 },
 "GET /doctors": [
  {
   "id": "6b2eb16bc7bd657cc20028bc",
   "departmentId": "6b2eb16ac7bd657cc2002871",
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
   "slug": "dr-arjun-iyer-289b",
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
   "id": "6b2eb16bc7bd657cc20028bc",
   "departmentId": "6b2eb16ac7bd657cc2002871",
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
   "slug": "dr-arjun-iyer-289b",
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
   "userId": "6b2eb16ac7bd657cc200289b",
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
  "departmentId": "6b2eb16ac7bd657cc2002871",
  "qualifications": [],
  "specialities": [],
  "languages": [],
  "slug": "dr-neha-sen-9da7",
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
  "id": "6b2eb16e3128b61aa7929dab",
  "name": "Dr Neha Sen",
  "department": "Cardiology",
  "registrationNumber": "KMC-12345",
  "userId": "6b2eb16e3128b61aa7929da7",
  "active": true,
  "listed": true,
  "leaves": []
 },
 "POST /doctors/{id}/leaves": {
  "appointments": []
 },
 "POST /appointments": {
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "doctorId": "6b2eb16bc7bd657cc20028bc",
  "departmentId": "6b2eb16ac7bd657cc2002871",
  "startsAt": "2026-12-28T03:30:00.000Z",
  "endsAt": "2026-12-28T03:50:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2eb16bc7bd657cc200289d",
  "id": "6b2eb16e3128b61aa7929db0",
  "createdAt": "2026-12-25T18:09:50.635Z",
  "updatedAt": "2026-12-25T18:09:50.635Z",
  "patient": {
   "id": "6b2eb16d3128b61aa7929d8a",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
 },
 "POST /appointments/{id}/move": {
  "id": "6b2eb16e3128b61aa7929db0",
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "doctorId": "6b2eb16bc7bd657cc20028bc",
  "departmentId": "6b2eb16ac7bd657cc2002871",
  "startsAt": "2026-12-28T04:10:00.000Z",
  "endsAt": "2026-12-28T04:30:00.000Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Short of breath on stairs",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2eb16bc7bd657cc200289d",
  "createdAt": "2026-12-25T18:09:50.635Z",
  "updatedAt": "2026-12-25T18:09:50.697Z",
  "patient": {
   "id": "6b2eb16d3128b61aa7929d8a",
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
    "id": "6b2eb16e3128b61aa7929db0",
    "patientId": "6b2eb16d3128b61aa7929d8a",
    "doctorId": "6b2eb16bc7bd657cc20028bc",
    "departmentId": "6b2eb16ac7bd657cc2002871",
    "startsAt": "2026-12-28T04:10:00.000Z",
    "endsAt": "2026-12-28T04:30:00.000Z",
    "kind": "NEW",
    "source": "FRONT_DESK",
    "reason": "Short of breath on stairs",
    "status": "BOOKED",
    "open": true,
    "bookedBy": "6b2eb16bc7bd657cc200289d",
    "createdAt": "2026-12-25T18:09:50.635Z",
    "updatedAt": "2026-12-25T18:09:50.697Z",
    "patient": {
     "id": "6b2eb16d3128b61aa7929d8a",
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
  "id": "6b2eb16e3128b61aa7929dc1",
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "doctorId": "6b2eb16bc7bd657cc20028bc",
  "departmentId": "6b2eb16ac7bd657cc2002871",
  "startsAt": "2026-12-25T18:09:50.821Z",
  "endsAt": "2026-12-25T18:29:50.821Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b2eb16bc7bd657cc200289d",
  "createdAt": "2026-12-25T18:09:50.823Z",
  "updatedAt": "2026-12-25T18:09:50.845Z",
  "checkedInAt": "2026-12-25T18:09:50.845Z",
  "encounterId": "6b2eb16e3128b61aa7929dc2",
  "token": 1,
  "patient": {
   "id": "6b2eb16d3128b61aa7929d8a",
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
  "encounterId": "6b2eb16e3128b61aa7929dc2"
 },
 "POST /appointments/{id}/check-in": {
  "id": "6b2eb16e3128b61aa7929dc1",
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "doctorId": "6b2eb16bc7bd657cc20028bc",
  "departmentId": "6b2eb16ac7bd657cc2002871",
  "startsAt": "2026-12-25T18:09:50.821Z",
  "endsAt": "2026-12-25T18:29:50.821Z",
  "kind": "NEW",
  "source": "FRONT_DESK",
  "reason": "Cough",
  "status": "CHECKED_IN",
  "open": true,
  "bookedBy": "6b2eb16bc7bd657cc200289d",
  "createdAt": "2026-12-25T18:09:50.823Z",
  "updatedAt": "2026-12-25T18:09:50.845Z",
  "checkedInAt": "2026-12-25T18:09:50.845Z",
  "encounterId": "6b2eb16e3128b61aa7929dc2",
  "token": 1,
  "patient": {
   "id": "6b2eb16d3128b61aa7929d8a",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678"
  },
  "doctor": "Dr Arjun Iyer"
 },
 "POST /encounters/{id}/vitals": {
  "recordId": "22984769-9cc0-4ce3-b1d8-2c41485f785d",
  "version": 1,
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "encounterId": "6b2eb16e3128b61aa7929dc2",
  "kind": "VITALS",
  "vitals": {
   "takenAt": "2026-12-25T18:09:51.043Z",
   "takenBy": "6b2eb16ac7bd657cc200289b",
   "systolic": 150,
   "diastolic": 95,
   "pulse": 88,
   "temperatureC": 37.1,
   "spo2": 97
  },
  "authorId": "6b2eb16ac7bd657cc200289b",
  "signedAt": "2026-12-25T18:09:51.043Z",
  "id": "6b2eb16f3128b61aa7929dc6",
  "diagnoses": [],
  "createdAt": "2026-12-25T18:09:51.045Z",
  "author": "Dr Arjun Iyer"
 },
 "POST /encounters/{id}/notes": {
  "recordId": "a376166e-0a4a-4c87-b554-3cd6740eea3d",
  "version": 1,
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "encounterId": "6b2eb16e3128b61aa7929dc2",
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
  "authorId": "6b2eb16ac7bd657cc200289b",
  "signedAt": "2026-12-25T18:09:51.078Z",
  "id": "6b2eb16f3128b61aa7929dc8",
  "createdAt": "2026-12-25T18:09:51.080Z",
  "author": "Dr Arjun Iyer"
 },
 "PUT /records/{recordId}": {
  "recordId": "a376166e-0a4a-4c87-b554-3cd6740eea3d",
  "version": 2,
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "encounterId": "6b2eb16e3128b61aa7929dc2",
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
  "authorId": "6b2eb16ac7bd657cc200289b",
  "signedAt": "2026-12-25T18:09:51.110Z",
  "changeReason": "Typing mistake",
  "id": "6b2eb16f3128b61aa7929dca",
  "createdAt": "2026-12-25T18:09:51.111Z",
  "author": "Dr Arjun Iyer"
 },
 "GET /records/{recordId}": [
  {
   "id": "6b2eb16f3128b61aa7929dca",
   "recordId": "a376166e-0a4a-4c87-b554-3cd6740eea3d",
   "version": 2,
   "patientId": "6b2eb16d3128b61aa7929d8a",
   "encounterId": "6b2eb16e3128b61aa7929dc2",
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
   "authorId": "6b2eb16ac7bd657cc200289b",
   "signedAt": "2026-12-25T18:09:51.110Z",
   "changeReason": "Typing mistake",
   "createdAt": "2026-12-25T18:09:51.111Z",
   "author": "Dr Arjun Iyer"
  }
 ],
 "POST /encounters/{id}/prescriptions": {
  "number": "RX26-000001",
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "encounterId": "6b2eb16e3128b61aa7929dc2",
  "doctorId": "6b2eb16bc7bd657cc20028bc",
  "signedAt": "2026-12-25T18:09:51.178Z",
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
  "id": "6b2eb16f3128b61aa7929dcd",
  "createdAt": "2026-12-25T18:09:51.179Z",
  "updatedAt": "2026-12-25T18:09:51.179Z"
 },
 "GET /encounters/{id}": {
  "id": "6b2eb16e3128b61aa7929dc2",
  "number": "OP26-000001",
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "kind": "OPD",
  "departmentId": "6b2eb16ac7bd657cc2002871",
  "doctorId": "6b2eb16bc7bd657cc20028bc",
  "appointmentId": "6b2eb16e3128b61aa7929dc1",
  "complaint": "Cough",
  "startedAt": "2026-12-25T18:09:50.838Z",
  "status": "OPEN",
  "createdAt": "2026-12-25T18:09:50.838Z",
  "updatedAt": "2026-12-25T18:09:50.838Z",
  "doctor": "Dr Arjun Iyer",
  "department": "Cardiology",
  "patient": {
   "id": "6b2eb16d3128b61aa7929d8a",
   "uhid": "SDH26-000013",
   "name": "Sunita Bose",
   "gender": "FEMALE",
   "dateOfBirth": "1988-04-12T00:00:00.000Z",
   "mobile": "+919812345678",
   "status": "ACTIVE"
  },
  "summary": {
   "id": "6b2eb16d3128b61aa7929d96",
   "patientId": "6b2eb16d3128b61aa7929d8a",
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
   "authorId": "6b2eb16ac7bd657cc200289b",
   "createdAt": "2026-12-25T18:09:49.895Z"
  },
  "notes": [
   {
    "id": "6b2eb16f3128b61aa7929dca",
    "recordId": "a376166e-0a4a-4c87-b554-3cd6740eea3d",
    "version": 2,
    "patientId": "6b2eb16d3128b61aa7929d8a",
    "encounterId": "6b2eb16e3128b61aa7929dc2",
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
    "authorId": "6b2eb16ac7bd657cc200289b",
    "signedAt": "2026-12-25T18:09:51.110Z",
    "changeReason": "Typing mistake",
    "createdAt": "2026-12-25T18:09:51.111Z",
    "author": "Dr Arjun Iyer",
    "firstWrittenAt": "2026-12-25T18:09:51.080Z"
   }
  ],
  "prescriptions": [
   {
    "id": "6b2eb16f3128b61aa7929dcd",
    "number": "RX26-000001",
    "patientId": "6b2eb16d3128b61aa7929d8a",
    "encounterId": "6b2eb16e3128b61aa7929dc2",
    "doctorId": "6b2eb16bc7bd657cc20028bc",
    "signedAt": "2026-12-25T18:09:51.178Z",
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
    "createdAt": "2026-12-25T18:09:51.179Z",
    "updatedAt": "2026-12-25T18:09:51.205Z"
   }
  ],
  "admissionId": null
 },
 "GET /patients/{id}/encounters": [
  {
   "id": "6b2eb16e3128b61aa7929dc2",
   "number": "OP26-000001",
   "patientId": "6b2eb16d3128b61aa7929d8a",
   "kind": "OPD",
   "departmentId": "6b2eb16ac7bd657cc2002871",
   "doctorId": "6b2eb16bc7bd657cc20028bc",
   "appointmentId": "6b2eb16e3128b61aa7929dc1",
   "complaint": "Cough",
   "startedAt": "2026-12-25T18:09:50.838Z",
   "status": "OPEN",
   "createdAt": "2026-12-25T18:09:50.838Z",
   "updatedAt": "2026-12-25T18:09:50.838Z",
   "doctor": "Dr Arjun Iyer",
   "notes": [
    {
     "id": "6b2eb16f3128b61aa7929dca",
     "recordId": "a376166e-0a4a-4c87-b554-3cd6740eea3d",
     "version": 2,
     "patientId": "6b2eb16d3128b61aa7929d8a",
     "encounterId": "6b2eb16e3128b61aa7929dc2",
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
     "authorId": "6b2eb16ac7bd657cc200289b",
     "signedAt": "2026-12-25T18:09:51.110Z",
     "changeReason": "Typing mistake",
     "createdAt": "2026-12-25T18:09:51.111Z",
     "author": "Dr Arjun Iyer",
     "firstWrittenAt": "2026-12-25T18:09:51.080Z"
    }
   ],
   "prescriptions": [
    {
     "id": "6b2eb16f3128b61aa7929dcd",
     "number": "RX26-000001",
     "patientId": "6b2eb16d3128b61aa7929d8a",
     "encounterId": "6b2eb16e3128b61aa7929dc2",
     "doctorId": "6b2eb16bc7bd657cc20028bc",
     "signedAt": "2026-12-25T18:09:51.178Z",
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
     "createdAt": "2026-12-25T18:09:51.179Z",
     "updatedAt": "2026-12-25T18:09:51.205Z"
    }
   ]
  }
 ],
 "POST /emergency": {
  "number": "EM26-000001",
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "kind": "EMERGENCY",
  "departmentId": "6b2eb16ac7bd657cc2002875",
  "triage": "RED",
  "complaint": "Road accident",
  "startedAt": "2026-12-25T18:09:51.344Z",
  "status": "OPEN",
  "id": "6b2eb16f3128b61aa7929dd7",
  "createdAt": "2026-12-25T18:09:51.344Z",
  "updatedAt": "2026-12-25T18:09:51.344Z"
 },
 "GET /emergency": [
  {
   "id": "6b2eb16f3128b61aa7929dd7",
   "number": "EM26-000001",
   "patientId": "6b2eb16f3128b61aa7929dd5",
   "kind": "EMERGENCY",
   "departmentId": "6b2eb16ac7bd657cc2002875",
   "triage": "RED",
   "complaint": "Road accident",
   "startedAt": "2026-12-25T18:09:51.344Z",
   "status": "OPEN",
   "createdAt": "2026-12-25T18:09:51.344Z",
   "updatedAt": "2026-12-25T18:09:51.344Z",
   "patient": {
    "id": "6b2eb16f3128b61aa7929dd5",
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
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "encounterId": "6b2eb16f3128b61aa7929dda",
  "departmentId": "6b2eb16ac7bd657cc2002871",
  "doctorId": "6b2eb16bc7bd657cc20028bc",
  "admittedAt": "2026-12-25T18:09:51.461Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "id": "6b2eb16f3128b61aa7929ddb",
  "createdAt": "2026-12-25T18:09:51.466Z",
  "updatedAt": "2026-12-25T18:09:51.466Z",
  "patient": {
   "id": "6b2eb16f3128b61aa7929dd5",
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
    "from": "2026-12-25T18:09:51.461Z",
    "to": null
   }
  ],
  "bed": {
   "bed": "ICU-1",
   "ward": "Intensive care",
   "from": "2026-12-25T18:09:51.461Z",
   "to": null
  }
 },
 "GET /admissions": {
  "items": [
   {
    "id": "6b2eb16f3128b61aa7929ddb",
    "number": "IP26-000001",
    "patientId": "6b2eb16f3128b61aa7929dd5",
    "encounterId": "6b2eb16f3128b61aa7929dda",
    "departmentId": "6b2eb16ac7bd657cc2002871",
    "doctorId": "6b2eb16bc7bd657cc20028bc",
    "admittedAt": "2026-12-25T18:09:51.461Z",
    "reason": "Observation after an accident",
    "payer": "SELF",
    "status": "ADMITTED",
    "open": true,
    "createdAt": "2026-12-25T18:09:51.466Z",
    "updatedAt": "2026-12-25T18:09:51.466Z",
    "patient": {
     "id": "6b2eb16f3128b61aa7929dd5",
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
      "from": "2026-12-25T18:09:51.461Z",
      "to": null
     }
    ],
    "bed": {
     "bed": "ICU-1",
     "ward": "Intensive care",
     "from": "2026-12-25T18:09:51.461Z",
     "to": null
    }
   }
  ],
  "total": 1
 },
 "GET /admissions/{id}": {
  "id": "6b2eb16f3128b61aa7929ddb",
  "number": "IP26-000001",
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "encounterId": "6b2eb16f3128b61aa7929dda",
  "departmentId": "6b2eb16ac7bd657cc2002871",
  "doctorId": "6b2eb16bc7bd657cc20028bc",
  "admittedAt": "2026-12-25T18:09:51.461Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-25T18:09:51.466Z",
  "updatedAt": "2026-12-25T18:09:51.466Z",
  "patient": {
   "id": "6b2eb16f3128b61aa7929dd5",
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
    "from": "2026-12-25T18:09:51.461Z",
    "to": null
   }
  ],
  "bed": {
   "bed": "ICU-1",
   "ward": "Intensive care",
   "from": "2026-12-25T18:09:51.461Z",
   "to": null
  }
 },
 "POST /admissions/{id}/move": {
  "id": "6b2eb16f3128b61aa7929ddb",
  "number": "IP26-000001",
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "encounterId": "6b2eb16f3128b61aa7929dda",
  "departmentId": "6b2eb16ac7bd657cc2002871",
  "doctorId": "6b2eb16bc7bd657cc20028bc",
  "admittedAt": "2026-12-25T18:09:51.461Z",
  "reason": "Observation after an accident",
  "payer": "SELF",
  "status": "ADMITTED",
  "open": true,
  "createdAt": "2026-12-25T18:09:51.466Z",
  "updatedAt": "2026-12-25T18:09:51.466Z",
  "patient": {
   "id": "6b2eb16f3128b61aa7929dd5",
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
    "from": "2026-12-25T18:09:51.461Z",
    "to": "2026-12-25T18:09:51.581Z"
   }
  ],
  "bed": {
   "bed": "ICU-2",
   "ward": "Intensive care",
   "from": "2026-12-25T18:09:51.581Z",
   "to": null
  }
 },
 "POST /encounters/{id}/nursing": {
  "recordId": "5dbb6748-84ab-4ac1-8ee9-bf3ee4e47a7c",
  "version": 1,
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "encounterId": "6b2eb16f3128b61aa7929dda",
  "kind": "NURSING_NOTE",
  "text": {
   "body": "Slept well"
  },
  "authorId": "6b2eb16ac7bd657cc200289b",
  "signedAt": "2026-12-25T18:09:51.633Z",
  "id": "6b2eb16f3128b61aa7929de0",
  "diagnoses": [],
  "createdAt": "2026-12-25T18:09:51.633Z",
  "author": "Dr Arjun Iyer"
 },
 "POST /admissions/{id}/discharge": {
  "balancePaise": 900000
 },
 "POST /my/appointments": {
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "doctorId": "6b2eb16bc7bd657cc20028bc",
  "departmentId": "6b2eb16ac7bd657cc2002871",
  "startsAt": "2026-12-28T04:50:00.000Z",
  "endsAt": "2026-12-28T05:10:00.000Z",
  "kind": "NEW",
  "source": "APP",
  "reason": "Follow-up",
  "status": "BOOKED",
  "open": true,
  "bookedBy": "6b2eb16d98d156de58965edb",
  "id": "6b2eb16f3128b61aa7929dec",
  "createdAt": "2026-12-25T18:09:51.883Z",
  "updatedAt": "2026-12-25T18:09:51.883Z",
  "patient": {
   "id": "6b2eb16d3128b61aa7929d8a",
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
   "id": "6b2eb16f3128b61aa7929dec",
   "patientId": "6b2eb16d3128b61aa7929d8a",
   "doctorId": "6b2eb16bc7bd657cc20028bc",
   "departmentId": "6b2eb16ac7bd657cc2002871",
   "startsAt": "2026-12-28T04:50:00.000Z",
   "endsAt": "2026-12-28T05:10:00.000Z",
   "kind": "NEW",
   "source": "APP",
   "reason": "Follow-up",
   "status": "BOOKED",
   "open": true,
   "createdAt": "2026-12-25T18:09:51.883Z",
   "updatedAt": "2026-12-25T18:09:51.883Z",
   "patient": {
    "id": "6b2eb16d3128b61aa7929d8a",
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
   "updatedAt": "2026-12-25T18:09:49.895Z"
  },
  "visits": [
   {
    "id": "6b2eb16e3128b61aa7929dc2",
    "number": "OP26-000001",
    "kind": "OPD",
    "doctorId": "6b2eb16bc7bd657cc20028bc",
    "startedAt": "2026-12-25T18:09:50.838Z",
    "status": "CLOSED",
    "endedAt": "2026-12-25T18:09:51.297Z",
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
   "id": "6b2eb16bc7bd657cc20028c1",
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
   "createdAt": "2026-12-25T18:09:47.396Z",
   "updatedAt": "2026-12-25T18:09:47.396Z"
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
  "id": "6b2eb1703128b61aa7929e07",
  "createdAt": "2026-12-25T18:09:52.459Z",
  "updatedAt": "2026-12-25T18:09:52.459Z"
 },
 "POST /lab/orders": {
  "number": "LB26-000001",
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "encounterId": "6b2eb1703128b61aa7929e03",
  "orderedBy": "6b2eb16ac7bd657cc200289b",
  "priority": "URGENT",
  "tests": [
   {
    "testId": "6b2eb16bc7bd657cc20028c0",
    "code": "CBC",
    "name": "Complete blood count",
    "pricePaise": 35000,
    "status": "ORDERED"
   }
  ],
  "status": "ORDERED",
  "id": "6b2eb1703128b61aa7929e0a",
  "createdAt": "2026-12-25T18:09:52.516Z",
  "updatedAt": "2026-12-25T18:09:52.516Z"
 },
 "GET /lab/orders": {
  "items": [
   {
    "id": "6b2eb1703128b61aa7929e0a",
    "number": "LB26-000001",
    "patientId": "6b2eb16f3128b61aa7929dd5",
    "encounterId": "6b2eb1703128b61aa7929e03",
    "orderedBy": "6b2eb16ac7bd657cc200289b",
    "priority": "URGENT",
    "tests": [
     {
      "testId": "6b2eb16bc7bd657cc20028c0",
      "code": "CBC",
      "name": "Complete blood count",
      "pricePaise": 35000,
      "status": "ORDERED",
      "sample": "Blood, lavender tube"
     }
    ],
    "status": "ORDERED",
    "createdAt": "2026-12-25T18:09:52.516Z",
    "updatedAt": "2026-12-25T18:09:52.516Z",
    "patient": {
     "id": "6b2eb16f3128b61aa7929dd5",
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
  "orderId": "6b2eb1703128b61aa7929e0a",
  "testId": "6b2eb16bc7bd657cc20028c0",
  "patientId": "6b2eb16f3128b61aa7929dd5",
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
  "enteredBy": "6b2eb16bc7bd657cc20028a0",
  "critical": true,
  "id": "6b2eb1703128b61aa7929e12",
  "createdAt": "2026-12-25T18:09:52.667Z",
  "updatedAt": "2026-12-25T18:09:52.667Z"
 },
 "GET /lab/critical": [
  {
   "id": "6b2eb1703128b61aa7929e12",
   "orderId": "6b2eb1703128b61aa7929e0a",
   "patient": {
    "id": "6b2eb16f3128b61aa7929dd5",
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
   "at": "2026-12-25T18:09:52.667Z"
  }
 ],
 "GET /lab/orders/{id}": {
  "id": "6b2eb1703128b61aa7929e0a",
  "number": "LB26-000001",
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "encounterId": "6b2eb1703128b61aa7929e03",
  "orderedBy": "6b2eb16ac7bd657cc200289b",
  "priority": "URGENT",
  "tests": [
   {
    "testId": "6b2eb16bc7bd657cc20028c0",
    "code": "CBC",
    "name": "Complete blood count",
    "pricePaise": 35000,
    "status": "RELEASED"
   }
  ],
  "status": "PARTLY_RELEASED",
  "createdAt": "2026-12-25T18:09:52.516Z",
  "updatedAt": "2026-12-25T18:09:52.767Z",
  "collectedAt": "2026-12-25T18:09:52.634Z",
  "collectedBy": "6b2eb16bc7bd657cc20028a0",
  "sampleBarcode": "LB26-000001",
  "patient": {
   "id": "6b2eb16f3128b61aa7929dd5",
   "name": "Unknown person",
   "uhid": "SDH26-000015",
   "gender": "MALE",
   "dateOfBirth": "1991-01-01T00:00:00.000Z"
  },
  "definitions": [
   {
    "id": "6b2eb16bc7bd657cc20028c0",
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
    "createdAt": "2026-12-25T18:09:47.396Z",
    "updatedAt": "2026-12-25T18:09:47.396Z"
   }
  ],
  "results": [
   {
    "id": "6b2eb1703128b61aa7929e12",
    "orderId": "6b2eb1703128b61aa7929e0a",
    "testId": "6b2eb16bc7bd657cc20028c0",
    "patientId": "6b2eb16f3128b61aa7929dd5",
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
    "enteredBy": "6b2eb16bc7bd657cc20028a0",
    "critical": true,
    "createdAt": "2026-12-25T18:09:52.667Z",
    "updatedAt": "2026-12-25T18:09:52.770Z",
    "acknowledgedAt": "2026-12-25T18:09:52.734Z",
    "acknowledgedBy": "6b2eb16ac7bd657cc200289b",
    "releasedAt": "2026-12-25T18:09:52.770Z",
    "releasedBy": "6b2eb16ac7bd657cc200289b"
   }
  ]
 },
 "GET /lab/orders/{id}/pdf": {
  "file": "report.pdf"
 },
 "GET /lab/patients/{id}/results": [
  {
   "id": "6b2eb1703128b61aa7929e12",
   "orderId": "6b2eb1703128b61aa7929e0a",
   "testId": "6b2eb16bc7bd657cc20028c0",
   "patientId": "6b2eb16f3128b61aa7929dd5",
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
   "enteredBy": "6b2eb16bc7bd657cc20028a0",
   "critical": true,
   "createdAt": "2026-12-25T18:09:52.667Z",
   "updatedAt": "2026-12-25T18:09:52.770Z",
   "acknowledgedAt": "2026-12-25T18:09:52.734Z",
   "acknowledgedBy": "6b2eb16ac7bd657cc200289b",
   "releasedAt": "2026-12-25T18:09:52.770Z",
   "releasedBy": "6b2eb16ac7bd657cc200289b",
   "order": "LB26-000001",
   "test": "Complete blood count",
   "section": "HAEMATOLOGY"
  }
 ],
 "GET /medicines/names": [
  {
   "id": "6b2eb16bc7bd657cc20028d2",
   "name": "Amlodipine",
   "form": "tablet",
   "strength": "5 mg",
   "label": "Amlodipine 5 mg tablet"
  }
 ],
 "GET /medicines": {
  "items": [
   {
    "id": "6b2eb16bc7bd657cc20028c7",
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
    "createdAt": "2026-12-25T18:09:47.404Z",
    "updatedAt": "2026-12-25T18:09:47.404Z",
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
  "id": "6b2eb1713128b61aa7929e1f",
  "createdAt": "2026-12-25T18:09:53.030Z",
  "updatedAt": "2026-12-25T18:09:53.030Z"
 },
 "POST /vendors": {
  "name": "City Pharma Distributors",
  "contact": "Mr Example",
  "mobile": "+918000000098",
  "paymentDays": 30,
  "active": true,
  "id": "6b2eb1713128b61aa7929e22",
  "createdAt": "2026-12-25T18:09:53.086Z",
  "updatedAt": "2026-12-25T18:09:53.086Z"
 },
 "GET /vendors": [
  {
   "id": "6b2eb1713128b61aa7929e22",
   "name": "City Pharma Distributors",
   "contact": "Mr Example",
   "mobile": "+918000000098",
   "paymentDays": 30,
   "active": true,
   "createdAt": "2026-12-25T18:09:53.086Z",
   "updatedAt": "2026-12-25T18:09:53.086Z"
  }
 ],
 "POST /purchase-orders": {
  "number": "PO26-000001",
  "vendorId": "6b2eb1713128b61aa7929e22",
  "items": [
   {
    "medicineId": "6b2eb1713128b61aa7929e1f",
    "quantity": 500,
    "received": 0,
    "costPaise": 90,
    "gstBps": 0
   }
  ],
  "status": "DRAFT",
  "expectedOn": "2026-12-29T18:30:00.000Z",
  "createdBy": "6b2eb16bc7bd657cc200289f",
  "totalPaise": 45000,
  "id": "6b2eb1713128b61aa7929e25",
  "createdAt": "2026-12-25T18:09:53.164Z",
  "updatedAt": "2026-12-25T18:09:53.164Z"
 },
 "GET /purchase-orders": {
  "items": [
   {
    "id": "6b2eb1713128b61aa7929e25",
    "number": "PO26-000001",
    "vendorId": "6b2eb1713128b61aa7929e22",
    "items": [
     {
      "medicineId": "6b2eb1713128b61aa7929e1f",
      "quantity": 500,
      "received": 200,
      "costPaise": 90,
      "gstBps": 0,
      "name": "Cetirizine 10 mg tablet"
     }
    ],
    "status": "PARTLY_RECEIVED",
    "expectedOn": "2026-12-29T18:30:00.000Z",
    "createdBy": "6b2eb16bc7bd657cc200289f",
    "totalPaise": 45000,
    "createdAt": "2026-12-25T18:09:53.164Z",
    "updatedAt": "2026-12-25T18:09:53.227Z",
    "approvedBy": "6b2eb16bc7bd657cc20028a2",
    "vendor": "City Pharma Distributors"
   }
  ],
  "total": 1
 },
 "GET /medicines/{id}": {
  "id": "6b2eb1713128b61aa7929e1f",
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
  "createdAt": "2026-12-25T18:09:53.030Z",
  "updatedAt": "2026-12-25T18:09:53.058Z",
  "rack": "B4",
  "batches": [
   {
    "id": "6b2eb1713128b61aa7929e28",
    "medicineId": "6b2eb1713128b61aa7929e1f",
    "batch": "CT-55",
    "expiresOn": "2028-05-07T18:30:00.000Z",
    "quantity": 200,
    "costPaise": 90,
    "mrpPaise": 180,
    "vendorId": "6b2eb1713128b61aa7929e22",
    "purchaseOrderId": "6b2eb1713128b61aa7929e25",
    "createdAt": "2026-12-25T18:09:53.222Z",
    "updatedAt": "2026-12-25T18:09:53.224Z"
   }
  ],
  "movements": [
   {
    "id": "6b2eb1713128b61aa7929e29",
    "medicineId": "6b2eb1713128b61aa7929e1f",
    "batchId": "6b2eb1713128b61aa7929e28",
    "kind": "PURCHASE",
    "change": 200,
    "balance": 200,
    "referenceId": "6b2eb1713128b61aa7929e25",
    "userId": "6b2eb16bc7bd657cc200289f",
    "createdAt": "2026-12-25T18:09:53.226Z",
    "batch": "CT-55",
    "user": "Rahul Shetty"
   }
  ]
 },
 "GET /pharmacy/queue": {
  "items": [
   {
    "id": "6b2eb1713128b61aa7929e30",
    "number": "RX26-000002",
    "patientId": "6b2eb16f3128b61aa7929dd5",
    "encounterId": "6b2eb1703128b61aa7929e03",
    "doctorId": "6b2eb16bc7bd657cc20028bc",
    "signedAt": "2026-12-25T18:09:53.402Z",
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
    "createdAt": "2026-12-25T18:09:53.403Z",
    "updatedAt": "2026-12-25T18:09:53.403Z",
    "patient": {
     "id": "6b2eb16f3128b61aa7929dd5",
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
   "id": "6b2eb16ac7bd657cc2002894",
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
   "id": "6b2eb16f3128b61aa7929dd5",
   "uhid": "SDH26-000015",
   "name": "Unknown person"
  },
  "openPaise": 1156260,
  "duePaise": 0,
  "advancePaise": 0,
  "balancePaise": 1156260,
  "items": [
   {
    "id": "6b2eb16f3128b61aa7929de6",
    "description": "Intensive care, bed ICU-2, 25 Dec 2026",
    "kind": "BED",
    "quantity": 1,
    "unitPaise": 900000,
    "discountPaise": 0,
    "gstBps": 0,
    "taxablePaise": 900000,
    "taxPaise": 0,
    "totalPaise": 900000,
    "referenceId": "f1c1c99d3db4307635780106",
    "patientId": "6b2eb16f3128b61aa7929dd5",
    "encounterId": "6b2eb16f3128b61aa7929dda",
    "admissionId": "6b2eb16f3128b61aa7929ddb",
    "addedBy": "6b2eb16bc7bd657cc200289d",
    "serviceDay": "2026-12-25",
    "createdAt": "2026-12-25T18:09:51.754Z",
    "updatedAt": "2026-12-25T18:09:51.754Z"
   }
  ],
  "invoices": [],
  "payments": [],
  "refunds": []
 },
 "POST /payments": {
  "receiptNumber": "RC26-000001",
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "purpose": "DEPOSIT",
  "method": "UPI",
  "amountPaise": 50000,
  "status": "PAID",
  "idempotencyKey": "desk-1-000001",
  "reference": "UPI 4401",
  "receivedBy": "6b2eb16bc7bd657cc20028a1",
  "paidAt": "2026-12-25T18:09:53.623Z",
  "refundedPaise": 0,
  "id": "6b2eb1713128b61aa7929e39",
  "createdAt": "2026-12-25T18:09:53.623Z",
  "updatedAt": "2026-12-25T18:09:53.623Z"
 },
 "POST /invoices": {
  "id": "6b2eb1713128b61aa7929e3b",
  "number": "INV26-000001",
  "kind": "INVOICE",
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "admissionId": "6b2eb16f3128b61aa7929ddb",
  "status": "PARTLY_PAID",
  "issuedAt": "2026-12-25T18:09:53.674Z",
  "issuedBy": "6b2eb16bc7bd657cc20028a1",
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
    "referenceId": "f1c1c99d3db4307635780106"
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
  "createdAt": "2026-12-25T18:09:53.676Z",
  "updatedAt": "2026-12-25T18:09:53.689Z",
  "duePaise": 1021300
 },
 "GET /invoices": {
  "items": [
   {
    "id": "6b2eb1713128b61aa7929e3b",
    "number": "INV26-000001",
    "kind": "INVOICE",
    "patientId": "6b2eb16f3128b61aa7929dd5",
    "admissionId": "6b2eb16f3128b61aa7929ddb",
    "status": "PAID",
    "issuedAt": "2026-12-25T18:09:53.674Z",
    "issuedBy": "6b2eb16bc7bd657cc20028a1",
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
    "createdAt": "2026-12-25T18:09:53.676Z",
    "updatedAt": "2026-12-25T18:09:53.724Z",
    "duePaise": 0
   }
  ],
  "total": 1
 },
 "GET /invoices/{id}": {
  "id": "6b2eb1713128b61aa7929e3b",
  "number": "INV26-000001",
  "kind": "INVOICE",
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "admissionId": "6b2eb16f3128b61aa7929ddb",
  "status": "PAID",
  "issuedAt": "2026-12-25T18:09:53.674Z",
  "issuedBy": "6b2eb16bc7bd657cc20028a1",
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
    "referenceId": "f1c1c99d3db4307635780106"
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
  "createdAt": "2026-12-25T18:09:53.676Z",
  "updatedAt": "2026-12-25T18:09:53.724Z",
  "duePaise": 0
 },
 "GET /invoices/{id}/pdf": {
  "file": "invoice.pdf"
 },
 "POST /refunds": {
  "paymentId": "6b2eb1713128b61aa7929e3d",
  "invoiceId": "6b2eb1713128b61aa7929e3b",
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "amountPaise": 1000,
  "reason": "Charged too much",
  "status": "REQUESTED",
  "requestedBy": "6b2eb16bc7bd657cc20028a1",
  "id": "6b2eb1713128b61aa7929e3f",
  "createdAt": "2026-12-25T18:09:53.872Z",
  "updatedAt": "2026-12-25T18:09:53.872Z"
 },
 "GET /refunds": {
  "items": [
   {
    "id": "6b2eb1713128b61aa7929e3f",
    "paymentId": "6b2eb1713128b61aa7929e3d",
    "invoiceId": "6b2eb1713128b61aa7929e3b",
    "patientId": "6b2eb16f3128b61aa7929dd5",
    "amountPaise": 1000,
    "reason": "Charged too much",
    "status": "REQUESTED",
    "requestedBy": "6b2eb16bc7bd657cc20028a1",
    "createdAt": "2026-12-25T18:09:53.872Z",
    "updatedAt": "2026-12-25T18:09:53.872Z",
    "patient": {
     "id": "6b2eb16f3128b61aa7929dd5",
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
    "id": "6b2eb1723128b61aa7929e45",
    "number": "INV26-000002",
    "kind": "INVOICE",
    "patientId": "6b2eb16d3128b61aa7929d8a",
    "status": "ISSUED",
    "issuedAt": "2026-12-25T18:09:54.007Z",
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
      "referenceId": "6b2eb16e3128b61aa7929dc1"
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
    "createdAt": "2026-12-25T18:09:54.009Z",
    "updatedAt": "2026-12-25T18:09:54.009Z",
    "duePaise": 160000
   }
  ],
  "payments": []
 },
 "GET /my/billing/invoices/{id}/pdf": {
  "file": "invoice.pdf"
 },
 "POST /my/billing/payments": {
  "id": "6b2eb1723128b61aa7929e47",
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
   "id": "6b2eb1723128b61aa7929e55",
   "orderId": "6b2eb1723128b61aa7929e52",
   "testId": "6b2eb16bc7bd657cc20028c4",
   "patientId": "6b2eb16d3128b61aa7929d8a",
   "version": 1,
   "values": [],
   "impression": "Heart and lungs normal",
   "createdAt": "2026-12-25T18:09:54.292Z",
   "updatedAt": "2026-12-25T18:09:54.332Z",
   "releasedAt": "2026-12-25T18:09:54.332Z",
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
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "insurer": "Example Insurance",
  "policyNumber": "POL-778",
  "kind": "CASHLESS",
  "status": "DRAFT",
  "history": [
   {
    "status": "DRAFT",
    "userId": "6b2eb16bc7bd657cc20028a1",
    "at": "2026-12-25T18:09:54.497Z"
   }
  ],
  "documentIds": [],
  "id": "6b2eb1723128b61aa7929e60",
  "createdAt": "2026-12-25T18:09:54.498Z",
  "updatedAt": "2026-12-25T18:09:54.498Z"
 },
 "GET /claims": {
  "items": [
   {
    "id": "6b2eb1723128b61aa7929e60",
    "number": "CL26-000001",
    "patientId": "6b2eb16d3128b61aa7929d8a",
    "insurer": "Example Insurance",
    "policyNumber": "POL-778",
    "kind": "CASHLESS",
    "status": "SUBMITTED",
    "history": [
     {
      "status": "DRAFT",
      "userId": "6b2eb16bc7bd657cc20028a1",
      "at": "2026-12-25T18:09:54.497Z"
     }
    ],
    "documentIds": [],
    "createdAt": "2026-12-25T18:09:54.498Z",
    "updatedAt": "2026-12-25T18:09:54.528Z",
    "claimedPaise": 30000,
    "invoiceId": "6b2eb1723128b61aa7929e5e",
    "patient": {
     "id": "6b2eb16d3128b61aa7929d8a",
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
  "patientId": "6b2eb16f3128b61aa7929dd5",
  "theatre": "OT 1",
  "procedure": "Repair of a small wound",
  "surgeonId": "6b2eb16bc7bd657cc20028bc",
  "startsAt": "2026-12-25T19:00:00.000Z",
  "endsAt": "2026-12-25T20:00:00.000Z",
  "status": "PLANNED",
  "id": "6b2eb1723128b61aa7929e64",
  "team": [],
  "checklist": [],
  "createdAt": "2026-12-25T18:09:54.620Z",
  "updatedAt": "2026-12-25T18:09:54.620Z"
 },
 "GET /operations": {
  "checklist": [
   "Identity, procedure and site confirmed with the patient",
   "Consent signed",
   "Allergies checked",
   "Site marked"
  ],
  "items": []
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
  "insuranceUntil": "2027-07-13",
  "outOfService": false,
  "active": true,
  "id": "6b2eb1723128b61aa7929e68",
  "createdAt": "2026-12-25T18:09:54.741Z",
  "updatedAt": "2026-12-25T18:09:54.741Z"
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
  "takenBy": "6b2eb16bc7bd657cc200289d",
  "id": "6b2eb1723128b61aa7929e6b",
  "createdAt": "2026-12-25T18:09:54.796Z",
  "updatedAt": "2026-12-25T18:09:54.796Z"
 },
 "GET /ambulances": [
  {
   "id": "6b2eb16bc7bd657cc20028f4",
   "plate": "KA01AA0001",
   "name": "Ambulance 1",
   "kind": "ADVANCED",
   "driver": "Suresh Example",
   "driverMobile": "+919800020001",
   "equipment": "Ventilator, defibrillator, oxygen",
   "baseFarePaise": 150000,
   "freeKm": 10,
   "perKmPaise": 4000,
   "insuranceUntil": "2027-07-13",
   "fitnessUntil": "2027-10-21",
   "pollutionUntil": "2027-01-14",
   "outOfService": false,
   "active": true,
   "createdAt": "2026-12-25T18:09:47.488Z",
   "updatedAt": "2026-12-25T18:09:47.488Z",
   "state": "FREE",
   "trip": null,
   "papers": [
    {
     "paper": "pollution",
     "until": "2027-01-14",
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
    "id": "6b2eb1723128b61aa7929e6b",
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
    "takenBy": "6b2eb16bc7bd657cc200289d",
    "createdAt": "2026-12-25T18:09:54.796Z",
    "updatedAt": "2026-12-25T18:09:54.978Z",
    "ambulanceId": "6b2eb1723128b61aa7929e68",
    "assignedAt": "2026-12-25T18:09:54.825Z",
    "attendant": "Mary Thomas",
    "driver": "Ganesh Rao",
    "driverMobile": "+919812300011",
    "leftAt": "2026-12-25T18:09:54.879Z",
    "onBoardAt": "2026-12-25T18:09:54.909Z",
    "endedAt": "2026-12-25T18:09:54.942Z",
    "farePaise": 101250,
    "km": 14.5,
    "patientId": "6b2eb16f3128b61aa7929dd5",
    "ambulance": {
     "id": "6b2eb1723128b61aa7929e68",
     "plate": "KA05MH2020",
     "name": "Ambulance 3"
    },
    "patient": {
     "id": "6b2eb16f3128b61aa7929dd5",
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
   "id": "6b2eb16bc7bd657cc20028de",
   "userId": "6b2eb16ac7bd657cc200289b",
   "employeeNumber": "EMP26-000001",
   "name": "Dr Arjun Iyer",
   "designation": "Consultant",
   "departmentId": "6b2eb16ac7bd657cc2002871",
   "joinedOn": "2024-03-31T18:30:00.000Z",
   "kind": "PERMANENT",
   "createdAt": "2026-12-25T18:09:47.449Z",
   "updatedAt": "2026-12-25T18:09:47.449Z"
  }
 ],
 "POST /employees": {
  "employeeNumber": "EMP26-000007",
  "name": "Ravi Kumar",
  "designation": "Electrician",
  "joinedOn": "2026-03-31T18:30:00.000Z",
  "kind": "CONTRACT",
  "id": "6b2eb1733128b61aa7929e73",
  "createdAt": "2026-12-25T18:09:55.066Z",
  "updatedAt": "2026-12-25T18:09:55.066Z"
 },
 "GET /attendance": [
  {
   "employeeId": "6b2eb1733128b61aa7929e73",
   "days": {
    "2026-12-25": "PRESENT"
   },
   "totals": {
    "PRESENT": 1
   }
  }
 ],
 "POST /me/leaves": {
  "employeeId": "6b2eb16bc7bd657cc20028de",
  "kind": "CASUAL",
  "from": "2027-01-13T18:30:00.000Z",
  "to": "2027-01-14T18:30:00.000Z",
  "reason": "Family",
  "status": "REQUESTED",
  "id": "6b2eb1733128b61aa7929e77",
  "createdAt": "2026-12-25T18:09:55.189Z",
  "updatedAt": "2026-12-25T18:09:55.189Z"
 },
 "GET /me/leaves": [
  {
   "id": "6b2eb1733128b61aa7929e77",
   "employeeId": "6b2eb16bc7bd657cc20028de",
   "kind": "CASUAL",
   "from": "2027-01-13T18:30:00.000Z",
   "to": "2027-01-14T18:30:00.000Z",
   "reason": "Family",
   "status": "REQUESTED",
   "createdAt": "2026-12-25T18:09:55.189Z",
   "updatedAt": "2026-12-25T18:09:55.189Z"
  }
 ],
 "GET /leaves": {
  "items": [
   {
    "id": "6b2eb1733128b61aa7929e77",
    "employeeId": "6b2eb16bc7bd657cc20028de",
    "kind": "CASUAL",
    "from": "2027-01-13T18:30:00.000Z",
    "to": "2027-01-14T18:30:00.000Z",
    "reason": "Family",
    "status": "REQUESTED",
    "createdAt": "2026-12-25T18:09:55.189Z",
    "updatedAt": "2026-12-25T18:09:55.189Z",
    "employee": {
     "id": "6b2eb16bc7bd657cc20028de",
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
  "enteredBy": "6b2eb16bc7bd657cc20028a2",
  "id": "6b2eb1733128b61aa7929e79",
  "createdAt": "2026-12-25T18:09:55.295Z",
  "updatedAt": "2026-12-25T18:09:55.295Z"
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
    "id": "6b2eb1733128b61aa7929e79",
    "category": "Electricity",
    "description": "Bill of the last month",
    "amountPaise": 8450000,
    "paidOn": "2026-12-24T18:30:00.000Z",
    "method": "BANK",
    "status": "PENDING",
    "enteredBy": "6b2eb16bc7bd657cc20028a2",
    "createdAt": "2026-12-25T18:09:55.295Z",
    "updatedAt": "2026-12-25T18:09:55.295Z"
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
  "ambulancePapers": 1,
  "ambulanceWaiting": 0,
  "appointmentsToday": 3
 },
 "GET /reports/csv": {
  "file": "payments.csv"
 },
 "POST /my/feedback": {
  "patientId": "6b2eb16d3128b61aa7929d8a",
  "rating": 5,
  "comment": "Very kind staff",
  "status": "NEW",
  "id": "6b2eb1733128b61aa7929e7d",
  "createdAt": "2026-12-25T18:09:55.591Z",
  "updatedAt": "2026-12-25T18:09:55.591Z"
 },
 "GET /feedback": {
  "items": [
   {
    "id": "6b2eb1733128b61aa7929e7d",
    "patientId": "6b2eb16d3128b61aa7929d8a",
    "rating": 5,
    "comment": "Very kind staff",
    "status": "NEW",
    "createdAt": "2026-12-25T18:09:55.591Z",
    "updatedAt": "2026-12-25T18:09:55.591Z",
    "patient": {
     "id": "6b2eb16d3128b61aa7929d8a",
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
   "id": "6b2eb1733128b61aa7929e7d",
   "patientId": "6b2eb16d3128b61aa7929d8a",
   "rating": 5,
   "comment": "Very kind staff",
   "status": "CLOSED",
   "createdAt": "2026-12-25T18:09:55.591Z",
   "updatedAt": "2026-12-25T18:09:55.632Z",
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
  "publishedAt": "2026-12-25T18:09:55.691Z",
  "id": "6b2eb1733128b61aa7929e7f",
  "createdAt": "2026-12-25T18:09:55.692Z",
  "updatedAt": "2026-12-25T18:09:55.692Z"
 },
 "GET /website/pages": [
  {
   "id": "6b2eb16bc7bd657cc20028f3",
   "kind": "CAREER",
   "slug": "staff-nurse-intensive-care",
   "title": "Staff nurse, intensive care",
   "summary": "Full time, in shifts.",
   "body": "You have a degree in nursing and two years of experience.\n\nWrite to us with your CV. This is an example.",
   "order": 15,
   "publishedAt": "2026-12-25T18:09:47.476Z",
   "createdAt": "2026-12-25T18:09:47.478Z",
   "updatedAt": "2026-12-25T18:09:47.478Z"
  }
 ],
 "GET /website": [
  {
   "id": "6b2eb16bc7bd657cc20028f3",
   "kind": "CAREER",
   "slug": "staff-nurse-intensive-care",
   "title": "Staff nurse, intensive care",
   "summary": "Full time, in shifts.",
   "body": "You have a degree in nursing and two years of experience.\n\nWrite to us with your CV. This is an example.",
   "publishedAt": "2026-12-25T18:09:47.476Z",
   "updatedAt": "2026-12-25T18:09:47.478Z"
  }
 ],
 "GET /duties": [
  {
   "id": "6b2eb17398d156de58965edd",
   "day": "2026-12-26",
   "employeeId": "6b2eb1733128b61aa7929e73",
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
   "at": "2026-12-25T18:09:49.863Z",
   "noticeVersion": "1"
  }
 ],
 "POST /my/patients/{id}/consents": [
  {
   "purpose": "HEALTH_MESSAGES",
   "given": true,
   "at": "2026-12-25T18:09:55.958Z",
   "noticeVersion": "1"
  }
 ],
 "GET /my/patients/{id}/access": [
  {
   "name": "Dr Arjun Iyer",
   "role": "DOCTOR",
   "emergency": false,
   "at": "2026-12-25T18:09:51.301Z"
  }
 ],
 "GET /departments/{id}": {
  "id": "6b2eb16e3128b61aa7929da4",
  "code": "NEUR",
  "name": "Neurology",
  "kind": "CLINICAL",
  "floor": "Second floor",
  "rooms": [],
  "hours": [],
  "active": true,
  "createdAt": "2026-12-25T18:09:50.254Z",
  "updatedAt": "2026-12-25T18:09:50.292Z",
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
  "id": "6b2eb1743128b61aa7929e89",
  "createdAt": "2026-12-25T18:09:56.095Z",
  "updatedAt": "2026-12-25T18:09:56.095Z",
  "beds": []
 },
 "POST /wards/{id}/beds": [
  {
   "id": "6b2eb1743128b61aa7929e8b",
   "number": "901",
   "status": "AVAILABLE"
  }
 ],
 "GET /wards": [
  {
   "id": "6b2eb16ac7bd657cc2002889",
   "departmentId": "6b2eb16ac7bd657cc2002875",
   "code": "ICU",
   "name": "Intensive care",
   "kind": "ICU",
   "floor": "First floor",
   "gender": "ANY",
   "dailyRatePaise": 900000,
   "active": true,
   "createdAt": "2026-12-25T18:09:46.837Z",
   "updatedAt": "2026-12-25T18:09:46.837Z",
   "beds": [
    {
     "id": "6b2eb16ac7bd657cc200288a",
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
  "id": "6b2eb1743128b61aa7929e92",
  "createdAt": "2026-12-25T18:09:56.249Z",
  "updatedAt": "2026-12-25T18:09:56.249Z"
 },
 "GET /services": {
  "items": [
   {
    "id": "6b2eb16ac7bd657cc2002896",
    "code": "ECG",
    "name": "ECG",
    "departmentId": "6b2eb16ac7bd657cc2002871",
    "kind": "PROCEDURE",
    "pricePaise": 30000,
    "gstBps": 0,
    "note": "Example price",
    "active": true,
    "createdAt": "2026-12-25T18:09:46.845Z",
    "updatedAt": "2026-12-25T18:09:46.845Z"
   }
  ],
  "total": 2
 },
 "POST /holidays": {
  "day": "2027-08-15",
  "name": "Independence Day",
  "id": "6b2eb1743128b61aa7929e95",
  "createdAt": "2026-12-25T18:09:56.320Z",
  "updatedAt": "2026-12-25T18:09:56.320Z"
 },
 "GET /holidays": [
  {
   "id": "6b2eb1743128b61aa7929e95",
   "day": "2027-08-15",
   "name": "Independence Day",
   "createdAt": "2026-12-25T18:09:56.320Z",
   "updatedAt": "2026-12-25T18:09:56.320Z"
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
    "id": "6b2eb1723128b61aa7929e59",
    "event": "LAB_REPORT_READY",
    "channel": "SMS",
    "to": "+9198...5678",
    "title": "A report is ready",
    "body": "Dear Sunita Bose, a report from Sanjeevani Demo Hospital is ready. You can read it in the patient app or collect it from the laboratory.",
    "status": "SENT",
    "attempts": 1,
    "sendAfter": "2026-12-25T18:09:54.340Z",
    "createdAt": "2026-12-25T18:09:54.342Z",
    "sentAt": "2026-12-25T18:09:54.843Z"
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
    "id": "6b2eb1743128b61aa7929e9a",
    "event": "ANNOUNCEMENT",
    "title": "Fire drill",
    "body": "Fire drill today at 4 pm.",
    "createdAt": "2026-12-25T18:09:56.575Z",
    "read": false
   }
  ],
  "total": 4,
  "unread": 4
 },
 "GET /dashboard": {
  "from": "2026-11-30T18:30:00.000Z",
  "to": "2026-12-25T18:09:56.652Z",
  "before": {
   "patients": 0,
   "opd": 0
  },
  "hours": [
   {
    "hour": 23,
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
    "time": "2026-12-25T18:09:56.705Z",
    "level": "info",
    "area": "Request",
    "message": "GET /api/v1/dashboard 200 59 ms",
    "requestId": "6a191b29-90d3-4007-bb15-c4460aae371f",
    "userId": "6b2eb16ac7bd657cc200286f",
    "role": "SUPER_ADMIN",
    "method": "GET",
    "path": "/api/v1/dashboard",
    "status": 200,
    "ms": 59,
    "ip": "127.0.0.1",
    "query": {
     "from": "2026-12-01T00:00:00+05:30"
    },
    "response": {
     "from": "2026-11-30T18:30:00.000Z",
     "to": "2026-12-25T18:09:56.652Z",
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
  "total": 8978
 },
 "POST /staff": {
  "id": "6b2eb1743128b61aa7929e9f",
  "name": "Ritu Das",
  "email": "ritu@example.com",
  "role": "NURSE",
  "status": "ACTIVE"
 },
 "GET /staff": {
  "items": [
   {
    "id": "6b2eb16bc7bd657cc200289e",
    "role": "NURSE",
    "status": "ACTIVE",
    "name": "Mary Thomas",
    "email": "nurse@test.local",
    "departmentId": "6b2eb16ac7bd657cc2002871",
    "createdAt": "2026-12-25T18:09:47.042Z",
    "mfaOn": false
   }
  ],
  "total": 2
 },
 "GET /roles": {
  "roles": [
   {
    "id": "SUPER_ADMIN",
    "createdAt": "2026-12-25T18:09:46.727Z",
    "name": "Super admin",
    "permissions": [
     "patients.read",
     "patients.write",
     "patients.status",
     "clinical.read"
    ],
    "system": true,
    "updatedAt": "2026-12-25T18:09:48.631Z"
   }
  ],
  "permissions": [
   {
    "id": "patients.read",
    "createdAt": "2026-12-25T18:09:46.648Z",
    "description": "Find patients and see their personal details",
    "module": "Patients",
    "updatedAt": "2026-12-25T18:09:48.519Z"
   }
  ]
 },
 "GET /audit-logs": {
  "items": [
   {
    "id": "6b2eb1733128b61aa7929e86",
    "actorId": "6b2eb16d98d156de58965edb",
    "actorRole": "PATIENT",
    "action": "patient.consent",
    "patientId": "6b2eb16d3128b61aa7929d8a",
    "data": {
     "purpose": "HEALTH_MESSAGES",
     "given": true
    },
    "ip": "127.0.0.1",
    "createdAt": "2026-12-25T18:09:55.961Z",
    "actor": "+919812345678",
    "uhid": "SDH26-000013"
   }
  ],
  "total": 11
 },
 "GET /me/sessions": [
  {
   "id": "6b2eb16d3128b61aa7929d7f",
   "device": "curl/8.5.0",
   "ip": "127.0.0.1",
   "lastUsedAt": "2026-12-25T18:09:49.495Z",
   "createdAt": "2026-12-25T18:09:49.269Z",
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
  "startsAt": "2026-12-25T19:00:00.000Z",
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
  "insuranceUntil": "2027-07-13"
 },
 "PATCH /ambulances/{id}": {
  "equipment": "Oxygen, stretcher",
  "fitnessUntil": "2027-03-25"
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
