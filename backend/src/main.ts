import { config } from './config.js';
import { createApp, started } from './app.js';
import { Outbox } from './modules/notifications.js';
import { background } from './common/maintenance.js';
import { startBackups } from './modules/backup.js';
import { reconcile } from './modules/billing.js';
import { closeLog, write } from './common/log.js';

const end = async (what: string, e: any) => { write('error', 'Server', `${what}: ${e?.message ?? e}`, { stack: e?.stack }); await closeLog(); process.exit(1); };
process.on('uncaughtException', (e) => end('Stopped by an unexpected error', e)); // the state is unknown now: whatever starts the server starts it again
process.on('unhandledRejection', (e) => end('Stopped by an unexpected error', e));
try {
  const app = await createApp();
  await app.listen(config.port);
  started(config.port);
  const outbox = new Outbox(); outbox.start();
  const hourly = setInterval(() => void background(reconcile).catch((e) => write('error', 'Billing', e.message)), 3_600_000); const stopBackups = startBackups();
  for (const s of ['SIGTERM', 'SIGINT'] as const) process.once(s, () => { clearInterval(hourly); stopBackups(); void outbox.stop(); });
} catch (e) { await end('The server cannot start', e); }
