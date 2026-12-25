/** Starts Expo for one of the two apps, with the settings from .env in the project root. */
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('.', import.meta.url)); process.chdir(here); const [app, command, ...rest] = process.argv.slice(2);
if (!['patient', 'staff'].includes(app) || !command) { console.error('Use: npm run patient, npm run staff, or npm run website'); process.exit(1); } if (existsSync('../.env')) process.loadEnvFile('../.env');
const web = command === 'website'; const args = web ? ['export', '--platform', 'web', '--output-dir', '.web', '--clear'] : [command, ...rest];
const r = spawnSync(process.execPath, ['node_modules/expo/bin/cli', ...args], { stdio: 'inherit', env: { ...process.env, EXPO_PUBLIC_APP: app, EXPO_NO_TELEMETRY: '1', ...(web ? { APP_ON_WEBSITE: '1', NODE_ENV: 'production' } : {}) } });
if (web && r.status === 0) {
  // git ignores every folder with the name node_modules
  if (existsSync('.web/assets/node_modules')) { renameSync('.web/assets/node_modules', '.web/assets/packages'); for (const f of readdirSync('.web/_expo/static/js/web')) { const p = `.web/_expo/static/js/web/${f}`; writeFileSync(p, readFileSync(p, 'utf8').replaceAll('assets/node_modules/', 'assets/packages/')); } }
  rmSync('../website/app', { recursive: true, force: true }); cpSync('.web', '../website/app', { recursive: true }); rmSync('.web', { recursive: true }); console.log('The website now has the new patient app at /app'); }
process.exit(r.status ?? 1);
