/** The Swagger page, with openapi.json and openapi.yaml below the same address, so one login covers all three. */
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
import type { NextFunction, Request, Response } from 'express';
import { createHash, timingSafeEqual } from 'node:crypto';
import { config } from '../config.js';
import { BODIES, EXAMPLES } from './examples.js';
import { DEFAULT_ROLES, PERMISSIONS } from './permissions.js';

const TAGS: Record<string, string> = {
  Login: 'Staff log in with a password, patients with a code by SMS. Answers hold an access token for all other requests and a refresh token for new ones.', 'My login': 'For everybody who is logged in.',
  Ambulance: 'Ambulances, calls, trips and what they cost.', Attendance: 'Check in and out, board of the day, register of the month, corrections.', 'Online payments': 'Payment gateways: keys, on and off, connection check. Only for the super admin.', Backup: 'Backup and restore of all data, only for the super admin.', Places: 'State, city and PIN code of India, for addresses.', Hospital: 'Name, settings, key figures and the server log.', 'Departments and wards': 'Departments, wards, beds, services with prices, and holidays.', Notifications: 'What the bell shows, for staff and patients.', Messages: 'Email, SMS and WhatsApp: automatic messages, announcements and what became of them.', Doctors: 'Profiles, fees, weekly times and leave.', Appointments: 'Booking, check-in and the queue.', 'Visits and records': 'Notes, vitals and prescriptions of every visit. Only for the care team.', Admissions: 'Inpatients: admission, bed changes, discharge.', Emergency: 'Reception and urgency in the emergency department.', Laboratory: 'Tests, orders, samples, results and release. Radiology works the same way, without a sample.', Pharmacy: 'Medicines, stock by batch, vendors, purchases, dispensing.', Billing: 'Charges, invoices, payments, advances, refunds.', Insurance: 'Claims, from the pre-authorisation to the settlement.', Operations: 'Plan of the theatres with the safety checklist.', 'Medicine schedule': 'Medicines of inpatients: orders of doctors, doses given by nurses, the round of a ward.', Handover: 'From one shift of nurses to the next.', Incidents: 'Reports of mistakes and near misses, and what was learned.', Equipment: 'Machines, faults, services, calibration.', Housekeeping: 'Tasks, and beds that wait for cleaning.', 'General store': 'Everything that is not a medicine: stock, requests of the departments.', 'Biomedical waste': 'Bags by colour, handing over, the numbers for the yearly report.', 'Data protection': 'Requests of people about their data, and data breaches with their deadlines.', 'Import and export': 'Files with chosen columns and filters, and lists from a file after a check.', Payroll: 'Salaries of a month from the attendance, deductions, approval, payslips.', 'Staff matters': 'Employees, leave with its balance, papers of employees and what each may do.', Website: 'Texts of the public website, written in the panel.', 'Accounts and reports': 'Expenses, income, reports for a spreadsheet, feedback.', Patients: 'For staff. Opening a record is recorded.', 'Patient app': 'For patients: only their own profiles.', 'Staff and roles': 'Logins, rights and the audit log.',
};
const ABOUT = `**How to try a request:** open "Staff login", press "Try it out", enter email and password and execute. Copy the \`accessToken\` from the answer, press "Authorize" above and paste it.

Money is in paise (₹1 = 100). Times are ISO 8601 in UTC. Every answer has an \`X-Request-Id\`; with it, the server log shows what happened.`;
const ERRORS: Record<number, string> = { 400: 'A field is missing or wrong', 401: 'Not logged in, or the token has expired', 403: 'Your role does not allow this', 404: 'Does not exist', 409: 'Already exists, or somebody else changed it first', 423: 'Locked after too many wrong tries', 429: 'Too many requests' };

/** Adds what can be derived: rights, possible errors and a real answer as an example. */
function complete(doc: OpenAPIObject): OpenAPIObject {
  doc.components!.schemas!.Error = { type: 'object', required: ['statusCode', 'message'], properties: { statusCode: { type: 'integer', example: 400 }, message: { oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }], example: ['name must be longer than or equal to 2 characters'] }, requestId: { type: 'string', description: 'Only with status 500' } } };
  for (const [path, methods] of Object.entries(doc.paths)) for (const [method, op] of Object.entries(methods as Record<string, any>)) {
    const route = path.replace('/api/v1', ''); const name = `${method.toUpperCase()} ${route}`; const permission = op['x-permission'] as string | undefined;
    op.parameters = op.parameters?.filter((x: any) => x.in !== 'header'); // the browser sends these; asking for them blocks "Execute"
    const body = op.requestBody?.content?.['application/json']; if (body && BODIES[name]) body.example = BODIES[name];
    op.operationId = `${method}${route.replace(/[^a-zA-Z]+(\w)?/g, (_: string, c?: string) => c?.toUpperCase() ?? '')}`;
    const may = !op.security ? 'No login needed.' : !permission ? 'For every login.' : permission === 'PATIENT' ? 'Only for patients.'
      : `Needs the right \`${permission}\` (${PERMISSIONS[permission][1].toLowerCase()}). After installation: ${Object.values(DEFAULT_ROLES).filter((r) => r.permissions.includes(permission)).map((r) => r.name.toLowerCase()).join(', ')}.`;
    op.description = [may, op.description].filter(Boolean).join('\n\n');
    const codes = [op.requestBody || op.parameters?.length ? 400 : 0, op.security || route.includes('login') || route.includes('mfa') || route.includes('refresh') ? 401 : 0, permission ? 403 : 0, route.includes('{') || route.endsWith('claim') ? 404 : 0, ['post', 'put', 'patch'].includes(method) && permission && !/password|reset|status|care-team/.test(route) ? 409 : 0, route.startsWith('/auth/staff') ? 423 : 0, 429];
    for (const c of codes) if (c) op.responses[c] ??= { description: ERRORS[c], content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } };
    const status = Object.keys(op.responses).find((c) => c.startsWith('2'))!; const example = EXAMPLES[name];
    op.responses[status] = example === undefined ? { description: status === '204' ? 'Done, no content' : 'Done' } : { description: 'Done', content: (example as any)?.file ? { [(example as any).file.endsWith('.pdf') ? 'application/pdf' : (example as any).file.endsWith('.hmsbackup') ? 'application/octet-stream' : 'text/csv']: { schema: { type: 'string', format: 'binary' } } } : { 'application/json': { example } } };
  }
  return doc;
}
export function documentation(app: NestExpressApplication) {
  const { path, title, user, password, tryItOut } = config.swagger;
  if (user) {
    const expected = createHash('sha256').update(`Basic ${Buffer.from(`${user}:${password}`).toString('base64')}`).digest();
    app.use(`/${path}`, (req: Request, res: Response, next: NextFunction) => {
      if (timingSafeEqual(createHash('sha256').update(req.headers.authorization ?? '').digest(), expected)) return next();
      res.setHeader('WWW-Authenticate', 'Basic realm="API documentation", charset="UTF-8"');
      res.status(401).json({ statusCode: 401, message: 'Login required' });
    });
  }
  const b = new DocumentBuilder().setTitle(title).setDescription(ABOUT).setVersion('1').addBearerAuth();
  for (const [name, text] of Object.entries(TAGS)) b.addTag(name, text);
  SwaggerModule.setup(path, app, () => complete(SwaggerModule.createDocument(app, b.build())), { jsonDocumentUrl: `${path}/openapi.json`, yamlDocumentUrl: `${path}/openapi.yaml`, customSiteTitle: title, swaggerOptions: { persistAuthorization: false, docExpansion: 'list', filter: true, displayRequestDuration: true, ...(tryItOut ? {} : { supportedSubmitMethods: [] }) } });
}
