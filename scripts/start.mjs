/** Starts MongoDB (if MONGODB_URL=local), backend, admin panel and website. Ctrl+C stops all of them. */
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { startLocalMongo } from './mongo.mjs';

const env = process.env; const root = fileURLToPath(new URL('..', import.meta.url)); const running = []; let stopping = false; let stopMongo = null;
if (env.NODE_ENV === 'production') { console.error('This is for development only.'); process.exit(1); }
async function stop(code) { if (stopping) return; stopping = true; for (const p of running) p.kill('SIGTERM'); await new Promise((d) => setTimeout(d, 1000)); await stopMongo?.(); process.exit(code); }
process.on('SIGINT', () => stop(0)); process.on('SIGTERM', () => stop(0));
function start(name, folder, args) {
  const p = spawn(process.execPath, args, { cwd: root + folder, env: { ...env, NO_COLOR: '1' }, stdio: ['ignore', 'pipe', 'pipe'], detached: process.platform !== 'win32' }); // detached: Ctrl+C reaches only this script, which then stops them in order
  for (const o of [p.stdout, p.stderr]) o.on('data', (d) => { for (const l of d.toString().split('\n')) if (l.trim()) console.log(`${name.padEnd(8)}| ${l}`); });
  p.on('exit', (c) => { if (!stopping) { console.error(`${name} stopped (${c}); stopping the rest`); stop(1); } }); running.push(p);
}
const port = env.PORT || 4000; const up = async () => (await fetch(`http://localhost:${port}/api/v1/health`).catch(() => null))?.ok;
if (await up()) { console.error(`Port ${port} is in use already. Stop the other server, or change PORT in .env.`); process.exit(1); }
stopMongo = await startLocalMongo();
const build = spawn(process.execPath, ['node_modules/typescript/bin/tsc'], { cwd: `${root}backend`, stdio: 'inherit' });
if (await new Promise((d) => build.on('exit', d))) await stop(1);
start('backend', 'backend', ['dist/src/main.js']);
while (!stopping && !(await up())) await new Promise((d) => setTimeout(d, 300));
if (!stopping) {
  start('admin', 'admin', ['node_modules/vite/bin/vite.js']);
  const web = spawn(process.execPath, ['node_modules/typescript/bin/tsc'], { cwd: `${root}website`, stdio: 'inherit' }); if (await new Promise((d) => web.on('exit', d))) await stop(1); start('website', 'website', ['dist/server.js']);
  console.log(`
  Admin panel  http://localhost:${env.ADMIN_PORT || 5180}     ${env.ADMIN_EMAIL}, or doctor@test.local, reception@test.local ...; passwords in .env
  Website      http://localhost:${env.WEBSITE_PORT || 5190}     with the patient app under "Patient login"; login code ${env.TEST_LOGIN_CODE || 'comes by SMS'}
  API docs     http://localhost:${port}/${env.SWAGGER_PATH || 'docs'}${env.SWAGGER_ENABLED === 'false' ? ' (off)' : ''}
  Log files    ${env.LOG_DIR ? `${env.LOG_DIR}, kept for ${env.LOG_KEEP_DAYS || 3} days, requests and answers: ${env.LOG_BODIES || 'safe'}` : 'off, LOG_DIR is empty'}
  Ctrl+C stops everything.
`);
}
