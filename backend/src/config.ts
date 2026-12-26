/** The only place that reads settings. Checked once at startup; explained in .env.example. */
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const env = process.env;
const production = env.NODE_ENV === 'production';
function need(name: string, pattern = /.+/, fallback = ''): string {
  const v = env[name] ?? fallback;
  if (!pattern.test(v)) throw new Error(`${name} is missing or not valid, see .env.example`);
  return v;
}
function num(name: string, fallback: number, min = 1): number {
  const v = env[name] ? Number(env[name]) : fallback;
  if (!Number.isFinite(v) || v < min) throw new Error(`${name} must be a number of at least ${min}`);
  return v;
}
/** One of the values; the first is used if nothing is set. */
function one(name: string, values: string[]): string {
  const v = env[name] || values[0];
  if (!values.includes(v)) throw new Error(`${name} must be one of: ${[...new Set(values)].join(', ')}`);
  return v;
}
const list = (name: string) => (env[name] ?? '').split(',').map((v) => v.trim()).filter(Boolean);

export const config = {
  publicUrl: (env.PUBLIC_API_URL || 'https://<your server>').replace(/\/$/, ''),
  production, port: num('PORT', 4000), corsOrigins: list('CORS_ORIGINS'), trustProxy: num('TRUST_PROXY_HOPS', 0, 0), product: env.PUBLIC_PRODUCT_NAME || 'Hospital',
  payments: { razorpay: { id: env.RAZORPAY_KEY_ID ?? '', secret: env.RAZORPAY_KEY_SECRET ?? '', webhook: env.RAZORPAY_WEBHOOK_SECRET ?? '' }, cashfree: { id: env.CASHFREE_APP_ID ?? '', secret: env.CASHFREE_SECRET_KEY ?? '', live: env.CASHFREE_LIVE === 'true' }, mock: (env.TEST_PAYMENTS || String(!production)) === 'true' },
  messages: {
    panelUrl: (env.PANEL_URL || `http://localhost:${env.ADMIN_PORT || 5180}`).replace(/\/$/, ''), onlyTo: list('MESSAGES_ONLY_TO').map((x) => x.toLowerCase()), keepDays: num('MESSAGES_KEEP_DAYS', 180), quiet: need('MESSAGES_QUIET_HOURS', /^$|^([01]?\d|2[0-3])-([01]?\d|2[0-3])$/, '21-9'),
    email: one('EMAIL_PROVIDER', [production ? 'off' : 'console', 'console', 'off', 'smtp']), smtp: { host: env.SMTP_HOST ?? '', port: num('SMTP_PORT', 587), user: env.SMTP_USER ?? '', password: env.SMTP_PASSWORD ?? '', from: env.EMAIL_FROM ?? '' },
    sms: one('SMS_PROVIDER', ['console', 'off', 'msg91', 'twilio']), push: one('PUSH_PROVIDER', [production ? 'off' : 'console', 'console', 'off', 'fcm']), fcm: { project: env.FCM_PROJECT_ID ?? '', email: env.FCM_CLIENT_EMAIL ?? '', key: (env.FCM_PRIVATE_KEY ?? '').replaceAll('\\n', '\n') }, msg91: { key: env.MSG91_AUTH_KEY ?? '', sender: env.MSG91_SENDER ?? '' }, twilio: { account: env.TWILIO_ACCOUNT_SID ?? '', token: env.TWILIO_AUTH_TOKEN ?? '', from: env.TWILIO_FROM ?? '' },
    whatsapp: one('WHATSAPP_PROVIDER', [production ? 'off' : 'console', 'console', 'off', 'meta']), meta: { phoneId: env.WHATSAPP_PHONE_NUMBER_ID ?? '', token: env.WHATSAPP_ACCESS_TOKEN ?? '', appSecret: env.WHATSAPP_APP_SECRET ?? '', verifyToken: env.WHATSAPP_VERIFY_TOKEN ?? '', version: need('WHATSAPP_API_VERSION', /^v\d+\.\d+$/, 'v27.0') },
  },
  backup: { dir: resolve(fileURLToPath(new URL('../../../', import.meta.url)), env.BACKUP_DIR || '.data/backups'), copyDir: env.BACKUP_COPY_DIR ? resolve(fileURLToPath(new URL('../../../', import.meta.url)), env.BACKUP_COPY_DIR) : null },
  log: { level: one('LOG_LEVEL', ['info', 'debug', 'warn', 'error', 'off']), json: one('LOG_FORMAT', [production ? 'json' : 'text', 'text', 'json']) === 'json', dir: env.LOG_DIR ? resolve(fileURLToPath(new URL('../../../', import.meta.url)), env.LOG_DIR) : null, keepDays: num('LOG_KEEP_DAYS', 3), bodies: one('LOG_BODIES', ['safe', 'full', 'off']), bodyMax: num('LOG_BODY_MAX', 4000, 100), hide: list('LOG_HIDE'), queries: one('LOG_QUERIES', ['slow', 'all', 'off']), queryMs: num('LOG_QUERY_MS', 100), slowMs: num('LOG_SLOW_MS', 1000) },
  mongoUrl: env.MONGODB_URL === 'local' ? `mongodb://127.0.0.1:${num('MONGODB_LOCAL_PORT', 27027)}/hms?replicaSet=hms` : need('MONGODB_URL', /^mongodb(\+srv)?:\/\//), localDatabase: env.MONGODB_URL === 'local',
  redisUrl: env.REDIS_URL || null, swagger: { enabled: (env.SWAGGER_ENABLED || String(!production)) === 'true', path: env.SWAGGER_PATH || 'docs', title: env.SWAGGER_TITLE || `${env.PUBLIC_PRODUCT_NAME || 'Hospital'} API`, user: env.SWAGGER_USER ?? '', password: env.SWAGGER_PASSWORD ?? '', tryItOut: (env.SWAGGER_TRY_IT_OUT || 'true') === 'true' },
  jwtSecret: need('JWT_SECRET', /.{32,}/), dataKey: Buffer.from(need('DATA_KEY', /^[0-9a-fA-F]{64}$/), 'hex'),
  accessMinutes: num('ACCESS_TOKEN_MINUTES', 15), staffHours: num('STAFF_SESSION_HOURS', 12), patientDays: num('PATIENT_SESSION_DAYS', 30), maxFailed: num('MAX_FAILED_LOGINS', 5), lockMinutes: num('LOCK_MINUTES', 15),
  mfaRoles: list('MFA_ROLES'), testCode: env.TEST_LOGIN_CODE ?? '',  perLogin: num('RATE_PER_LOGIN', 300), perAddress: num('RATE_PER_ADDRESS', 1000),
};
if (config.testCode && !/^\d{6}$/.test(config.testCode)) throw new Error('TEST_LOGIN_CODE must be 6 digits, or empty');
if (!/^[a-z0-9][a-z0-9/-]*$/i.test(config.swagger.path) || /^api(\/|$)/i.test(config.swagger.path)) throw new Error('SWAGGER_PATH may hold letters, digits, - and /, and must not start with api');
if (!!config.swagger.user !== !!config.swagger.password) throw new Error('Set both SWAGGER_USER and SWAGGER_PASSWORD, or neither');
const { messages: m } = config;
const missing = [
  ...(m.email === 'smtp' ? [['SMTP_HOST', m.smtp.host], ['EMAIL_FROM', m.smtp.from]] : []), ...(m.sms === 'msg91' ? [['MSG91_AUTH_KEY', m.msg91.key]] : []), ...(m.sms === 'twilio' ? [['TWILIO_ACCOUNT_SID', m.twilio.account], ['TWILIO_AUTH_TOKEN', m.twilio.token], ['TWILIO_FROM', m.twilio.from]] : []),
  ...(m.push === 'fcm' ? [['FCM_PROJECT_ID', m.fcm.project], ['FCM_CLIENT_EMAIL', m.fcm.email], ['FCM_PRIVATE_KEY', m.fcm.key]] : []),
  ...(m.whatsapp === 'meta' ? [['WHATSAPP_PHONE_NUMBER_ID', m.meta.phoneId], ['WHATSAPP_ACCESS_TOKEN', m.meta.token]] : []),
].filter(([, v]) => !v).map(([name]) => name);
for (const [name, p] of [['RAZORPAY_KEY_SECRET and RAZORPAY_WEBHOOK_SECRET', config.payments.razorpay], ['CASHFREE_SECRET_KEY', config.payments.cashfree]] as const) if (p.id && (!p.secret || ('webhook' in p && !p.webhook))) missing.push(name);
if (missing.length) throw new Error(`A provider is chosen, but these settings are empty: ${missing.join(', ')}`);
if (production) {
  const wrong = [
    config.localDatabase && 'MONGODB_URL=local', !config.redisUrl && 'an empty REDIS_URL', config.testCode && 'TEST_LOGIN_CODE', config.jwtSecret.startsWith('test-only') && 'the test JWT_SECRET',
    config.payments.mock && 'TEST_PAYMENTS=true', config.log.bodies === 'full' && 'LOG_BODIES=full (patient data in the log)', config.payments.razorpay.id.startsWith('rzp_test') && 'a Razorpay test key',
    config.swagger.enabled && config.swagger.password.length < 12 && 'Swagger without SWAGGER_USER and a SWAGGER_PASSWORD of at least 12 characters',
    config.dataKey.toString('latin1').startsWith('test') && 'the test DATA_KEY', ['console', 'off'].includes(m.sms) && 'SMS_PROVIDER=console or off (patients log in by SMS)', [m.email, m.whatsapp, m.push].includes('console') && 'EMAIL_PROVIDER, WHATSAPP_PROVIDER or PUSH_PROVIDER=console', m.onlyTo.length && 'MESSAGES_ONLY_TO', !m.panelUrl.startsWith('https://') && 'PANEL_URL without https',
    !['SUPER_ADMIN', 'HOSPITAL_ADMIN'].every((r) => config.mfaRoles.includes(r)) && 'MFA_ROLES without SUPER_ADMIN and HOSPITAL_ADMIN',
  ].filter(Boolean);
  if (wrong.length) throw new Error(`Not allowed in production: ${wrong.join('; ')}`);
}
