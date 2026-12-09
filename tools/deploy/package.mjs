// Release package for staging (5.4) and launch (5.5): `npm run release` → release/<date>-<commit>/
//   nobil-v2-<version>.zip   the theme, ready for Design → Themes → Installieren → Hochladen (assets built fresh)
//   nobil-content.zip        content import: tools/wp/content.json + import-content.php + import-runner.php + the 50 images/
//                            videos it references (same folder layout as the repo, so the import finds them)
//   nobil-import.zip         the same as one WordPress plugin (Plugins → Plugin hochladen; for hosts without SSH or unzip)
//   SHA256SUMS.txt, release.json (commit, version, sizes)
// Steps and order: docs/RUNBOOK.md. The working tree must be clean for the theme/content files (uncommitted changes are listed).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const run = (cmd, args, opts = {}) => String(execFileSync(cmd, args, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], ...opts }) ?? '').trim();

const version = fs.readFileSync(path.join(root, 'theme/nobil-v2/style.css'), 'utf8').match(/^Version:\s*(.+)$/m)[1].trim();
const commit = run('git', ['rev-parse', '--short', 'HEAD']);
const dirty = run('git', ['status', '--porcelain', '--', 'theme/nobil-v2', 'src', 'tools/wp', 'tools/proto']).split('\n').map((l) => l.trim()).filter(Boolean);
const stamp = new Date().toISOString().slice(0, 10);
const out = path.join(root, 'release', `${stamp}-${commit}${dirty.length ? '-dirty' : ''}`);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

console.log('1/4 build + theme assets');
run('npm', ['run', 'theme'], { stdio: 'inherit' });
console.log('2/4 content export');
run('node', ['tools/proto/export-wp.mjs'], { stdio: 'inherit' });

// theme zip: theme/nobil-v2 → nobil-v2/… (no sourcemaps, no macOS / Synology junk)
console.log('3/4 theme zip');
const themeZip = path.join(out, `nobil-v2-${version}.zip`);
run('zip', ['-r', '-X', '-q', themeZip, 'nobil-v2', '-x', '*.DS_Store', '*/@eaDir/*', '*.map'], { cwd: path.join(root, 'theme') });

// content zip: only the assets content.json references
console.log('4/4 content zip');
const content = fs.readFileSync(path.join(root, 'tools/wp/content.json'), 'utf8');
// + the two files import-content.php attaches itself (Yoast logo + share image)
const assets = [...new Set([...content.matchAll(/"src":\s*"([^"]+)"/g)].map((m) => m[1]).concat('icons/app/icon-512.png', 'images/og/nobil-solar-share.jpg'))];
const missing = assets.filter((a) => !fs.existsSync(path.join(root, 'src/assets', a)));
if (missing.length) throw new Error(`content.json references missing assets: ${missing.join(', ')}`);
const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-content-'));
const pkg = path.join(stage, 'nobil-content');
for (const f of ['tools/wp/content.json', 'tools/wp/import-content.php', 'tools/wp/import-runner.php', ...assets.map((a) => `src/assets/${a}`)]) {
  fs.mkdirSync(path.dirname(path.join(pkg, f)), { recursive: true });
  fs.copyFileSync(path.join(root, f), path.join(pkg, f));
}
const contentZip = path.join(out, 'nobil-content.zip');
run('zip', ['-r', '-X', '-q', contentZip, 'nobil-content'], { cwd: stage });
// same content as an uploadable plugin (hosts without SSH or unzip): nobil-import/import-runner.php + nobil-import/nobil-content/
const plugin = path.join(stage, 'nobil-import');
fs.mkdirSync(plugin);
fs.renameSync(pkg, path.join(plugin, 'nobil-content'));
fs.copyFileSync(path.join(root, 'tools/wp/import-runner.php'), path.join(plugin, 'import-runner.php'));
const importZip = path.join(out, 'nobil-import.zip');
run('zip', ['-r', '-X', '-q', importZip, 'nobil-import'], { cwd: stage });
fs.rmSync(stage, { recursive: true, force: true });

const files = [themeZip, contentZip, importZip];
fs.writeFileSync(path.join(out, 'SHA256SUMS.txt'), run('shasum', ['-a', '256', ...files.map((f) => path.basename(f))], { cwd: out }) + '\n');
const info = { version, commit, date: new Date().toISOString(), dirty, assets: assets.length, files: Object.fromEntries(files.map((f) => [path.basename(f), fs.statSync(f).size])) };
fs.writeFileSync(path.join(out, 'release.json'), JSON.stringify(info, null, 2) + '\n');

console.log(`\nrelease → ${path.relative(root, out)}/`);
for (const f of files) console.log(`  ${path.basename(f)}  ${(fs.statSync(f).size / 1048576).toFixed(1)} MB`);
if (dirty.length) console.log(`  ⚠ uncommitted changes in the package:\n    ${dirty.join('\n    ')}`);
