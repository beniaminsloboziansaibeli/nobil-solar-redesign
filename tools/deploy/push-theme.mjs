// Upload a release of theme nobil-v2 to the live webspace over SFTP (key auth, no password, no browser).
//   npm run release                         → release/<date>-<commit>/nobil-v2-<v>-novideo.zip
//   node tools/deploy/push-theme.mjs [zip]  → deploys that zip (default: the -novideo zip of the newest release/ folder)
//   node tools/deploy/push-theme.mjs --rollback   → swaps nobil-v2.prev back in (the previous release)
//   --dry  → extract + list what would happen, no upload
// Connection from .env (see .env.example): DEPLOY_SFTP_HOST, DEPLOY_SFTP_USER, DEPLOY_SSH_KEY. The SFTP user should be
// chrooted to /wp-content/themes (key auth only, .ssh/authorized_keys in that folder). Order: upload to nobil-v2.new → delete the old nobil-v2.prev → rename nobil-v2 → nobil-v2.prev,
// nobil-v2.new → nobil-v2 (two renames in one batch, milliseconds apart). The live folder never holds a half-uploaded theme.
// Deploys from a release zip, never from the working tree (uncommitted files must not go live). After it: WPFC „Clear Cache and
// Minified CSS/JS" + BASE=https://nobil-solar.de node tools/qa/smoke.mjs (RUNBOOK §5).
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const THEME = 'nobil-v2';
const root = path.resolve(import.meta.dirname, '../..');

// minimal .env reader (no dependency): KEY=value lines, # comments; real environment variables win
const envFile = path.join(root, '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !line.trimStart().startsWith('#') && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}
const need = (name) => {
  if (!process.env[name]) { console.error(`✗ ${name} missing — copy .env.example to .env and fill it in`); process.exit(1); }
  return process.env[name];
};
const HOST = need('DEPLOY_SFTP_HOST');
const USER = need('DEPLOY_SFTP_USER');
const KEY = need('DEPLOY_SSH_KEY').replace(/^~(?=\/)/, os.homedir());
const args = process.argv.slice(2);
const dry = args.includes('--dry');
const rollback = args.includes('--rollback');
const control = path.join(os.tmpdir(), `nobil-sftp-${process.pid}`);
const ssh = ['-o', 'IdentitiesOnly=yes', '-i', KEY, '-o', 'BatchMode=yes', '-o', 'ControlMaster=auto',
  '-o', `ControlPath=${control}`, '-o', 'ControlPersist=60'];

// one sftp batch; lines starting with „-" may fail (sftp batch syntax); returns stdout
function sftp(lines, { quiet = false } = {}) {
  const run = spawnSync('sftp', [...ssh, '-b', '-', `${USER}@${HOST}`], { input: lines.join('\n') + '\n', encoding: 'utf8', maxBuffer: 64 << 20 });
  if (run.status !== 0) {
    if (!quiet) process.stderr.write(run.stderr || run.stdout);
    throw new Error(`sftp failed (${lines[0]}${lines.length > 1 ? ' …' : ''})`);
  }
  return run.stdout;
}

// entries of a remote folder: [{ name, dir }]
function list(dir) {
  return sftp([`ls -la ${dir}`]).split('\n')
    .filter((l) => /^[d-][rwx-]{9}/.test(l))
    .map((l) => ({ dir: l[0] === 'd', name: path.posix.basename(l.trim().split(/\s+/).slice(8).join(' ')) }))
    .filter((e) => e.name !== '.' && e.name !== '..');
}

const exists = (name) => list('.').some((e) => e.dir && e.name === name);

// sftp has no „rm -r": walk the tree, then remove files and folders bottom-up in one batch
function removeTree(dir) {
  const files = [];
  const dirs = [];
  const walk = (d) => {
    dirs.unshift(d);
    for (const e of list(d)) (e.dir ? walk : (f) => files.push(f))(`${d}/${e.name}`);
  };
  walk(dir);
  const q = (p) => `"${p.replace(/"/g, '\\"')}"`;
  sftp([...files.map((f) => `rm ${q(f)}`), ...dirs.map((d) => `rmdir ${q(d)}`)]);
  console.log(`  removed ${dir} (${files.length} files, ${dirs.length} folders)`);
}

function newestZip() {
  const rel = path.join(root, 'release');
  const dirs = fs.readdirSync(rel).filter((d) => fs.existsSync(path.join(rel, d, 'release.json'))).sort();
  if (!dirs.length) throw new Error('no release/ folder — run npm run release first');
  const dir = path.join(rel, dirs.at(-1));
  const zip = fs.readdirSync(dir).find((f) => f.startsWith(`${THEME}-`) && f.endsWith('-novideo.zip'));
  if (!zip) throw new Error(`no ${THEME}-…-novideo.zip in ${dir}`);
  return path.join(dir, zip);
}

try {
  if (!fs.existsSync(KEY)) throw new Error(`key missing: ${KEY}`);
  if (rollback) {
    if (!exists(`${THEME}.prev`)) throw new Error(`no ${THEME}.prev on the server — nothing to roll back to`);
    console.log(`rollback: ${THEME} ⇄ ${THEME}.prev`);
    if (!dry) sftp([`rename ${THEME} ${THEME}.failed`, `rename ${THEME}.prev ${THEME}`, `rename ${THEME}.failed ${THEME}.prev`]);
    console.log('done — clear the WPFC cache. Run again to swap back.');
    process.exit(0);
  }

  const zip = path.resolve(args.find((a) => !a.startsWith('--')) || newestZip());
  if (!/-novideo\.zip$/.test(zip)) console.warn('⚠ not a -novideo zip: assets/video (~large) will be uploaded too');
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-deploy-'));
  execFileSync('unzip', ['-q', zip, '-d', work]);
  const local = path.join(work, THEME);
  if (!fs.existsSync(path.join(local, 'style.css'))) throw new Error(`${zip} has no ${THEME}/style.css`);
  const count = execFileSync('find', [local, '-type', 'f'], { encoding: 'utf8' }).trim().split('\n').length;
  console.log(`zip: ${path.relative(root, zip)} (${count} files)`);

  if (dry) {
    console.log(`dry run — server folders: ${list('.').filter((e) => e.dir).map((e) => e.name).join(', ')}`);
    process.exit(0);
  }
  if (exists(`${THEME}.new`)) removeTree(`${THEME}.new`); // left over from a failed run
  console.log(`upload → ${THEME}.new …`);
  const t = Date.now();
  sftp([`lcd ${work}`, `put -r ${THEME} ${THEME}.new`], { quiet: false });
  const remote = list(`${THEME}.new`).map((e) => e.name);
  if (!remote.includes('style.css') || !remote.includes('functions.php')) throw new Error(`${THEME}.new incomplete — live theme untouched`);
  console.log(`  uploaded in ${Math.round((Date.now() - t) / 1000)} s`);
  if (exists(`${THEME}.prev`)) removeTree(`${THEME}.prev`);
  sftp([`rename ${THEME} ${THEME}.prev`, `rename ${THEME}.new ${THEME}`]);
  console.log(`live: ${THEME} = new release, previous kept as ${THEME}.prev (rollback: --rollback)`);
  fs.rmSync(work, { recursive: true, force: true });
} catch (error) {
  console.error(`✗ ${error.message}`);
  process.exitCode = 1;
} finally {
  spawnSync('ssh', ['-o', `ControlPath=${control}`, '-O', 'exit', `${USER}@${HOST}`], { stdio: 'ignore' });
}
