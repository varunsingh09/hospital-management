import { Logger, Module, ValidationPipe } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, NestFactory } from '@nestjs/core';
import { JwtModule, JwtService } from '@nestjs/jwt';
import type { NestExpressApplication } from '@nestjs/platform-express';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { AuthGuard, ErrorFilter, RateGuard } from './common/http.js';
import { documentation } from './common/docs.js';
import { startLive, stopLive } from './common/live.js';
import { requestLog, ServerLog } from './common/log.js';
import { readRoutes } from './common/operations.js';
import { logQueries } from './common/queries.js';
import { loadPlaces } from './common/places.js';
import { AmbulanceController } from './modules/ambulance.js';
import { BackupController, afterRestore, recover } from './modules/backup.js';
import { gate } from './common/maintenance.js';
import { GatewaysController } from './modules/gateways.js';
import { AttendanceController } from './modules/attendance.js';
import { PlacesController } from './modules/places.js';
import { DEFAULT_ROLES, PERMISSIONS } from './common/permissions.js';
import { config } from './config.js';
import { HospitalSettings, Permissions, Roles } from './models/index.js';
import { AuthController, AuthService, MeController, SmsSender } from './modules/auth.js';
import { AppointmentsController, DoctorsController, MyAppointmentsController, QueueController } from './modules/appointments.js';
import { BillingController, MyBillingController, PaymentWebhooks } from './modules/billing.js';
import { FacilityController } from './modules/facility.js';
import { HospitalController, StaffController } from './modules/hospital.js';
import { LaboratoryController, MyResultsController } from './modules/laboratory.js';
import { AccountsController, HrController, InsuranceController, MyFeedbackController, OperationsController } from './modules/office.js';
import { HandoverController, IncidentsController, MedicinesController } from './modules/safety.js';
import { EquipmentController, HousekeepingController, StoreController, WasteController } from './modules/upkeep.js';
import { PrivacyController } from './modules/privacy.js';
import { DataController } from './modules/data.js';
import { PayrollController } from './modules/payroll.js';
import { StaffRecordsController } from './modules/staff.js';
import { PharmacyController } from './modules/pharmacy.js';
import { WebsiteController } from './modules/website.js';
import { MessagesController, NotificationsController, WhatsAppWebhook } from './modules/notifications.js';
import { AdmissionsController, EmergencyController, EncountersController, MyRecordsController } from './modules/treatment.js';
import { MyPatientsController, PatientsController } from './modules/patients.js';

@Module({
  imports: [JwtModule.register({ global: true, secret: config.jwtSecret, verifyOptions: { algorithms: ['HS256'] } })],
  controllers: [HospitalController, AttendanceController, BackupController, GatewaysController, PlacesController, AmbulanceController, FacilityController, DoctorsController, AppointmentsController, QueueController, EncountersController, AdmissionsController, EmergencyController, NotificationsController, LaboratoryController, PharmacyController, BillingController, InsuranceController, OperationsController, HrController, StaffRecordsController, PayrollController, DataController, EquipmentController, HousekeepingController, StoreController, WasteController, PrivacyController, MedicinesController, HandoverController, IncidentsController, AccountsController, MessagesController, WhatsAppWebhook, PaymentWebhooks, WebsiteController, AuthController, MeController, PatientsController, MyPatientsController, MyAppointmentsController, MyRecordsController, MyResultsController, MyBillingController, MyFeedbackController, StaffController],
  providers: [{ provide: APP_FILTER, useClass: ErrorFilter }, { provide: APP_GUARD, useClass: RateGuard }, { provide: APP_GUARD, useClass: AuthGuard }, AuthService, SmsSender],
})
export class AppModule { async onModuleDestroy() { await stopLive(); await mongoose.disconnect(); } }

/** Connects, creates missing collections and indexes, and fills in roles and settings that are missing. Safe to repeat. */
export async function connect() {
  await mongoose.connect(config.mongoUrl, { serverSelectionTimeoutMS: 10_000, autoIndex: false, autoCreate: false, monitorCommands: config.log.queries !== 'off' && config.log.level !== 'off' });
  logQueries(mongoose.connection.getClient());
  const hello = await mongoose.connection.db!.command({ hello: 1 });
  if (!hello.setName && hello.msg !== 'isdbgrid') throw new Error('MongoDB must run as a replica set, because admissions, bills and stock need transactions. See docs/INSTALL.md');
  await recover(); await prepare(); afterRestore(prepare);
}
/** Also after a restore, because the backup can come from an older version. */
async function prepare() {
  const existing = new Set((await mongoose.connection.db!.listCollections({}, { nameOnly: true }).toArray()).map((c) => c.name));
  for (const m of Object.values(mongoose.models)) { if (!existing.has(m.collection.name)) await m.createCollection(); await m.createIndexes(); }
  await loadPlaces();
  const known = new Set((await Permissions.find({}, '_id').lean()).map((p: any) => p._id));
  for (const [code, [module, description]] of Object.entries(PERMISSIONS)) await Permissions.updateOne({ _id: code }, { module, description }, { upsert: true });
  for (const [code, r] of Object.entries(DEFAULT_ROLES)) await Roles.updateOne({ _id: code }, { $setOnInsert: { name: r.name, permissions: code === 'SUPER_ADMIN' ? undefined : r.permissions, system: true }, $set: { worksAs: ['DOCTOR', 'NURSE'].includes(code) ? code : 'OTHER', ...(code === 'SUPER_ADMIN' ? { permissions: r.permissions } : {}) } }, { upsert: true, omitUndefined: true } as any);
  // An update brought new rights: give them to the roles that have them in a new installation. Rights that an administrator took away stay away.
  if (known.size) for (const code of Object.keys(PERMISSIONS).filter((p) => !known.has(p))) await Roles.updateMany({ _id: { $in: Object.keys(DEFAULT_ROLES).filter((r) => DEFAULT_ROLES[r].permissions.includes(code)) } }, { $addToSet: { permissions: code } });
  await HospitalSettings.updateOne({ _id: 'hospital' }, { $setOnInsert: { name: config.product, uhidPrefix: 'HMS', consentNoticeVersion: '1' } }, { upsert: true });
}
export async function createApp(): Promise<NestExpressApplication> {
  Logger.overrideLogger(new ServerLog()); readRoutes(Reflect.getMetadata('controllers', AppModule));
  await connect();
  const db = new Logger('MongoDB'); mongoose.connection.removeAllListeners('disconnected').removeAllListeners('reconnected').on('disconnected', () => db.warn('Connection lost or closed')).on('reconnected', () => db.log('Connected again'));
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { logger: new ServerLog(), rawBody: true });
  app.set('trust proxy', config.trustProxy);
  app.use(requestLog); // first, so that refused requests are logged too
  app.use(gate);
  app.useBodyParser('json', { limit: '200kb' });
  app.use(helmet({ contentSecurityPolicy: config.swagger.enabled ? false : undefined }));
  app.enableCors({ origin: config.corsOrigins, exposedHeaders: ['X-Request-Id'] });
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
  app.enableShutdownHooks();
  if (config.swagger.enabled) documentation(app);
  startLive(app.getHttpServer(), app.get(JwtService));
  return app;
}
export function started(port: number) {
  const log = new Logger('Server'); log.log(`API on http://localhost:${port}/api/v1`);
  if (config.swagger.enabled) log.log(`API documentation on http://localhost:${port}/${config.swagger.path}`);
  if (config.log.dir) log.log(`Log files in ${config.log.dir}, kept for ${config.log.keepDays} days`);
}
