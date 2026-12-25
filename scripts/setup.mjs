/** Prepares everything for development. Safe to repeat: settings and data that exist are kept. */
import { spawn } from 'node:child_process';
import { appendFileSync, copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 9)) { console.error(`Node.js 22.9 or newer is needed; this is ${process.versions.node}. Get it from https://nodejs.org`); process.exit(1); }
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
// not a blocking call: this process has to keep reading MongoDB's output, or MongoDB stops
const npm = (args, cwd) => new Promise((done, fail) => spawn('npm', args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' }).on('error', fail).on('exit', (code) => (code ? fail(new Error(`"npm ${args.join(' ')}" failed in ${cwd}`)) : done())));
if (!existsSync('.env')) { copyFileSync('.env.example', '.env'); console.log('.env created with test values'); }
else {
  const have = new Set([...readFileSync('.env', 'utf8').matchAll(/^([A-Z][A-Z0-9_]*)=/gm)].map((m) => m[1]));
  const missing = readFileSync('.env.example', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z][A-Z0-9_]*=/.test(l) && !have.has(l.split('=')[0]));
  // Settings from before LOG_BODIES kept the log for 14 days; now 3 are normal. Any other number was chosen by somebody and stays.
  if (!have.has('LOG_BODIES')) { const old = readFileSync('.env', 'utf8'); const now = old.replace(/^LOG_KEEP_DAYS=14[ \t]*(\r?)$/m, 'LOG_KEEP_DAYS=3$1'); if (now !== old) { writeFileSync('.env', now); console.log('.env: LOG_KEEP_DAYS changed from 14 to 3'); } }
  if (missing.length) appendFileSync('.env', `\n# Added by npm run setup\n${missing.join('\n')}\n`);
}
process.loadEnvFile('.env');
for (const part of ['backend', 'admin', 'website']) { console.log(`Installing ${part}`); await npm(['install', '--no-audit', '--no-fund', '--loglevel=error'], part); }
let stop = null;
try {
  stop = await (await import('./mongo.mjs')).startLocalMongo();
  await npm(['run', '-s', 'seed'], 'backend');
  console.log('\nReady. Start everything with: npm start');
} catch (e) {
  console.error(`\nThe database step failed: ${e.message}\nIf MongoDB could not be downloaded, put the address of an Atlas cluster into MONGODB_URL in .env (see docs/INSTALL.md) and run this again.`);
  process.exitCode = 1;
} finally { await stop?.(); }
