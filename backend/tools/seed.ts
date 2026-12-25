/** Owner login, and for development one test login per role, departments and example patients. Safe to repeat: nothing that exists is changed. */
import mongoose from 'mongoose';
import { connect } from '../src/app.js';
import { hashPassword } from '../src/common/crypto.js';
import { Appointments, Beds, Consents, Departments, Doctors, HospitalSettings, MedicalSummaries, nextNumber, Patients, Services, tx, Users, Wards } from '../src/models/index.js';

const env = process.env; const production = env.NODE_ENV === 'production';
if (!env.ADMIN_EMAIL || (env.ADMIN_PASSWORD ?? '').length < 12) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters)');
if (production && env.ADMIN_PASSWORD!.startsWith('test-')) throw new Error('ADMIN_PASSWORD is still the test value');
await connect();
const add = async (email: string, password: string, x: object) => { if (!(await Users.exists({ email }))) { await Users.create({ email, passwordHash: await hashPassword(password), ...x }); console.log('created', email); } };
await add(env.ADMIN_EMAIL.toLowerCase(), env.ADMIN_PASSWORD!, { role: 'SUPER_ADMIN', name: 'Hospital owner' });
if (!production && !(await Departments.exists({}))) {
  await HospitalSettings.updateOne({ _id: 'hospital' }, { name: 'Sanjeevani Demo Hospital', address: 'Demo address, Bengaluru 560001', phone: '+91 80 0000 0000', emergencyPhone: '+91 80 0000 0001', uhidPrefix: 'SDH' });
  await Departments.insertMany([['GMED', 'General medicine', 'CLINICAL', 'Ground floor'], ['CARD', 'Cardiology', 'CLINICAL', 'First floor'], ['ORTH', 'Orthopaedics', 'CLINICAL', 'First floor'], ['PAED', 'Paediatrics', 'CLINICAL', 'Second floor'], ['GYNO', 'Obstetrics and gynaecology', 'CLINICAL', 'Second floor'], ['EMER', 'Emergency', 'CLINICAL', 'Ground floor'], ['LAB', 'Laboratory', 'DIAGNOSTIC', 'Basement'], ['RADI', 'Radiology', 'DIAGNOSTIC', 'Basement'], ['PHAR', 'Pharmacy', 'SUPPORT', 'Ground floor']].map(([code, name, kind, floor]) => ({ code, name, kind, floor })));
}
if (!production && !(await Wards.exists({})) && !(await Services.exists({}))) {
  const dept = Object.fromEntries((await Departments.find().lean()).map((d: any) => [d.code, d._id]));
  for (const [code, name, kind, rate, from, count, d, floor] of [['W1', 'General ward', 'GENERAL', 1500, 101, 8, 'GMED', 'Second floor'], ['W2', 'Heart ward', 'SEMI_PRIVATE', 2800, 201, 6, 'CARD', 'Second floor'], ['ICU', 'Intensive care', 'ICU', 9000, 1, 4, 'EMER', 'First floor'], ['PVT', 'Private rooms', 'PRIVATE', 4500, 301, 4, undefined, 'Third floor']] as [string, string, string, number, number, number, string | undefined, string][]) {
    const w: any = await Wards.create({ code, name, kind, dailyRatePaise: rate * 100, floor, departmentId: d && dept[d] }); await Beds.insertMany(Array.from({ length: count }, (_, i) => ({ wardId: w._id, number: `${code === 'ICU' ? 'ICU-' : ''}${from + i}` })));
  }
  await Services.insertMany(([['CONS-GEN', 'Consultation, general medicine', 'CONSULTATION', 500, 'GMED'], ['CONS-CARD', 'Consultation, cardiology', 'CONSULTATION', 800, 'CARD'], ['CONS-PAED', 'Consultation, paediatrics', 'CONSULTATION', 700, 'PAED'], ['ECG', 'ECG', 'PROCEDURE', 300, 'CARD'], ['ECHO', 'Echocardiography', 'PROCEDURE', 2200, 'CARD'], ['DRESS', 'Dressing, small', 'PROCEDURE', 250, undefined], ['REG', 'Registration', 'OTHER', 100, undefined]] as [string, string, string, number, string | undefined][]).map(([code, name, kind, rupees, d]) => ({ code, name, kind, pricePaise: rupees * 100, departmentId: d && dept[d], note: 'Example price' })));
  await HospitalSettings.updateOne({ _id: 'hospital', 'hours.0': { $exists: false } }, { hours: [1, 2, 3, 4, 5, 6].map((weekday) => ({ weekday, fromMinute: 540, toMinute: weekday === 6 ? 840 : 1200 })), facilities: ['Emergency, day and night', 'Ambulance', 'Pharmacy', 'Parking'] });
  console.log('example wards, beds and services');
}
if (!production && (env.TEST_STAFF_PASSWORD ?? '').length >= 12) {
  const dept = Object.fromEntries((await Departments.find().lean()).map((d: any) => [d.code, d._id]));
  const staff: [string, string, string, string?][] = [['admin', 'Kavita Menon', 'HOSPITAL_ADMIN'], ['doctor', 'Dr Arjun Iyer', 'DOCTOR', 'CARD'], ['doctor2', 'Dr Fatima Khan', 'DOCTOR', 'PAED'], ['reception', 'Pooja Nair', 'RECEPTIONIST'], ['nurse', 'Mary Thomas', 'NURSE', 'CARD'], ['pharmacy', 'Rahul Shetty', 'PHARMACIST', 'PHAR'], ['lab', 'Sneha Patil', 'LAB_TECHNICIAN', 'LAB'], ['billing', 'Amit Joshi', 'BILLING_EXECUTIVE'], ['accounts', 'Deepa Rao', 'ACCOUNTANT'], ['hr', 'Sanjay Gupta', 'HR_MANAGER']];
  for (const [login, name, role, d] of staff) await add(`${login}@test.local`, env.TEST_STAFF_PASSWORD!, { name, role, departmentId: d && dept[d] });
  if (!(await Patients.exists({}))) {
    const [doctor, nurse, doctor2, reception]: any[] = await Promise.all(['doctor', 'nurse', 'doctor2', 'reception'].map((l) => Users.findOne({ email: `${l}@test.local` })));
    const people = [['Asha Rao', 'FEMALE', '1958-04-12'], ['Vikram Singh', 'MALE', '1979-11-03'], ['Meera Pillai', 'FEMALE', '1991-07-21'], ['Imran Sheikh', 'MALE', '1966-01-30'], ['Lakshmi Reddy', 'FEMALE', '2019-09-14'], ['Joseph Dsouza', 'MALE', '1948-02-08'], ['Nisha Agarwal', 'FEMALE', '1985-12-25'], ['Rohan Kulkarni', 'MALE', '2001-05-17'], ['Farida Begum', 'FEMALE', '1972-08-09'], ['Karthik Subramanian', 'MALE', '1995-03-28'], ['Anjali Verma', 'FEMALE', '2015-06-02'], ['Harish Patel', 'MALE', '1953-10-19']];
    const year = new Date().getFullYear() % 100;
    for (const [i, [name, gender, dob]] of people.entries()) await tx(async (s) => {
      const uhid = `SDH${year}-${String(await nextNumber(`uhid-${year}`, s)).padStart(6, '0')}`; const mobile = `+9198000${String(10_001 + i)}`; const child = Number(dob.slice(0, 4)) > 2010;
      const [p] = await Patients.create([{ uhid, name, gender, dateOfBirth: new Date(`${dob}T00:00:00Z`), mobile, address: { line: `${i + 1} Example Street`, city: ['Bengaluru', 'Mysuru', 'Hubballi'][i % 3], state: 'Karnataka', pincode: '560001' }, careTeam: child ? [doctor2._id] : i % 3 === 0 ? [doctor._id, nurse._id] : [], registeredBy: reception._id, source: i === 7 ? 'EMERGENCY' : 'FRONT_DESK', search: [...name.toLowerCase().split(' '), uhid.toLowerCase(), String(i + 1), mobile.slice(3)], createdAt: new Date(Date.now() - ((people.length - 1 - i) * 1.9 + 0.01) * 86_400_000) }], { session: s });
      if (i !== 7) await Consents.create([{ patientId: p._id, purpose: 'TREATMENT', given: true, noticeVersion: '1', method: 'SIGNED_FORM', givenBy: child ? 'Parent' : name, recordedBy: reception._id }], { session: s });
      if (i === 0) await MedicalSummaries.create([{ patientId: p._id, version: 1, bloodGroup: 'B+', allergies: [{ substance: 'Penicillin', reaction: 'Swelling and rash', severity: 'SEVERE' }], conditions: [{ name: 'High blood pressure', since: '2012' }], currentMedicines: ['Example medicine, once a day'], notes: 'Example data, not a real person.', authorId: doctor._id }], { session: s });
    });
    console.log(`${people.length} example patients (invented people)`);
  }
}
if (!production && !(await Doctors.exists({}))) {
  const dept = Object.fromEntries((await Departments.find().lean()).map((d: any) => [d.code, d._id])); const list: any[] = [];
  for (const [login, code, reg, fee, spec, room] of [['doctor', 'CARD', 'DEMO-1001', 800, 'Heart diseases', '104'], ['doctor2', 'PAED', 'DEMO-1002', 700, 'Children', '201']] as [string, string, string, number, string, string][]) {
    const u: any = await Users.findOne({ email: `${login}@test.local` }).lean(); if (!u || !dept[code]) continue;
    list.push(await Doctors.create({ userId: u._id, departmentId: dept[code], registrationNumber: reg, consultationFeePaise: fee * 100, followUpFeePaise: fee * 50, slug: `${u.name.toLowerCase().replace(/[^a-z]+/g, '-')}-${String(u._id).slice(-4)}`, qualifications: ['MBBS', 'MD'], specialities: [spec], languages: ['English', 'Hindi', 'Kannada'], experienceYears: 12, slotMinutes: 20, schedule: [0, 1, 2, 3, 4, 5, 6].flatMap((weekday) => [{ weekday, fromMinute: 540, toMinute: 780, room }, ...(weekday % 6 ? [{ weekday, fromMinute: 960, toMinute: 1140, room }] : [])]) }));
  }
  const patients: any[] = await Patients.find({ status: 'ACTIVE' }).sort({ createdAt: 1 }).skip(1).limit(7).lean(); const desk: any = await Users.findOne({ email: 'reception@test.local' }).lean(); const { freeSlots } = await import('../src/modules/appointments.js'); const { plusDays, today } = await import('../src/common/time.js');
  if (desk && list.length) for (const [i, p] of patients.entries()) { const d = list[i % list.length]; const slots = await freeSlots(d.toObject(), plusDays(today(), i < 5 ? 0 : 1)); const s = slots.filter((x) => x.free)[0]; if (s) await Appointments.create({ patientId: p._id, doctorId: d._id, departmentId: d.departmentId, startsAt: s.startsAt, endsAt: new Date(s.startsAt.getTime() + 1_200_000), source: 'PHONE', reason: i % 2 ? 'Follow-up' : 'Check-up', kind: i % 2 ? 'FOLLOW_UP' : 'NEW', bookedBy: desk._id }); }
  console.log('example doctors and appointments');
}
await mongoose.disconnect();
console.log('Database is ready');
