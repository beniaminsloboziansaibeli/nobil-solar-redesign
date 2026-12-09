// Build pipeline + dev server for the static prototype. Only dependency: esbuild.
//   npm run build → dist/ (minified, no sourcemaps) + gzip size report against the budget
//   npm run dev   → rebuild on change + serve http://localhost:5173 with live reload
//   npm run dev:lan → same on port 5174, reachable from phones on the same Wi-Fi (only while it runs)
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';

const root = path.resolve(import.meta.dirname, '..');
const dev = process.argv.includes('--dev');
const lan = process.argv.includes('--lan');
const PORT = lan ? 5174 : 5173;
const BUDGET_KB = { js: 120, css: 60 }; // gzip, initial load (CLAUDE.md §7)

/** @type {import('esbuild').BuildOptions} */
const shared = {
  absWorkingDir: root,
  outdir: 'dist',
  bundle: true,
  minify: !dev,
  sourcemap: dev,
  // Oldest browsers with container-query support; esbuild lowers CSS nesting etc. for them.
  target: ['chrome105', 'edge105', 'firefox110', 'safari16', 'ios16'],
  // Fonts/images referenced from CSS are copied into dist/assets/ with a content hash.
  loader: { '.woff2': 'file', '.svg': 'file', '.png': 'file', '.jpg': 'file', '.webp': 'file', '.avif': 'file' },
  assetNames: 'assets/[name]-[hash]',
  logLevel: dev ? 'info' : 'warning',
};

const builds = {
  css: { ...shared, entryPoints: ['src/css/main.css'] },
  // splitting: a dynamic import() of a feature module becomes its own lazy-loaded chunk.
  js: { ...shared, entryPoints: ['src/js/main.js'], format: 'esm', splitting: true, chunkNames: 'chunks/[name]-[hash]' },
};

async function build() {
  let results;
  try {
    results = await Promise.all(Object.values(builds).map((options) => esbuild.build({ ...options, metafile: true })));
  } catch {
    process.exit(1); // esbuild has already printed the errors
  }
  const outputs = Object.assign({}, ...results.map((result) => result.metafile.outputs));
  const gzipKB = (file) => zlib.gzipSync(fs.readFileSync(path.join(root, file))).length / 1024;

  // Initial JS = main.js + the chunks it imports statically (lazy chunks load later, on demand).
  const initial = new Set();
  const collect = (file) => {
    if (initial.has(file)) return;
    initial.add(file);
    for (const { path: dep, kind } of outputs[file].imports) if (kind === 'import-statement') collect(dep);
  };
  collect('dist/main.js');

  for (const file of Object.keys(outputs).filter((f) => /\.(js|css)$/.test(f)).sort()) {
    const lazy = file.endsWith('.js') && !initial.has(file) ? '  (lazy)' : '';
    console.log(`  ${file.padEnd(36)} ${gzipKB(file).toFixed(1).padStart(6)} kB gz${lazy}`);
  }
  const js = [...initial].reduce((sum, file) => sum + gzipKB(file), 0);
  const css = gzipKB('dist/main.css');
  const ok = js <= BUDGET_KB.js && css <= BUDGET_KB.css;
  console.log(
    `\n  Initial load: JS ${js.toFixed(1)}/${BUDGET_KB.js} kB gz · CSS ${css.toFixed(1)}/${BUDGET_KB.css} kB gz` +
      (ok ? '  ✓ within budget' : '  ⚠ OVER BUDGET'),
  );
}

async function serve() {
  const clients = new Set(); // open live-reload connections (Server-Sent Events)
  const notify = (message) => {
    for (const res of clients) res.write(`data: ${message}\n\n`);
  };

  // CSS changes are swapped in place (keeps the scroll position); everything else reloads the page.
  for (const [name, options] of Object.entries(builds)) {
    const message = name === 'css' ? 'css' : 'reload';
    const liveReload = {
      name: 'live-reload',
      setup: (build) =>
        build.onEnd((result) => {
          if (!result.errors.length) notify(message);
        }),
    };
    const ctx = await esbuild.context({ ...options, plugins: [liveReload] });
    await ctx.rebuild().catch(() => {}); // dist/ is ready before the server starts; errors are already logged
    await ctx.watch();
  }

  // HTML and static assets are served straight from disk, so they only need a reload.
  let timer;
  for (const dir of ['prototype', 'src/assets']) {
    fs.watch(path.join(root, dir), { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(() => notify('reload'), 50);
    });
  }

  const server = http.createServer((req, res) => {
    try {
      handle(req, res, clients);
    } catch (error) {
      reply(res, 500, 'text/plain; charset=utf-8', String(error));
    }
  });
  server.on('error', (error) => {
    console.error(error.code === 'EADDRINUSE' ? `Port ${PORT} is busy — is another dev server running?` : error);
    process.exit(1);
  });
  // 127.0.0.1 by default; --lan opens it to the local network (phone testing) — same whitelisted routes, never _backup/.
  const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === 'IPv4' && !i.internal).map((i) => i.address);
  server.listen(PORT, lan ? '0.0.0.0' : '127.0.0.1', () => console.log(`\n  Prototype → http://localhost:${PORT}${lan ? ips.map((ip) => `\n  Phone (same Wi-Fi) → http://${ip}:${PORT}`).join('') : ''}\n`));
}

// URL prefix → folder. Nothing outside these folders is reachable (never _backup/ or docs/).
const ROUTES = [
  ['/dist/', 'dist'],
  ['/assets/', 'src/assets'],
  ['/', 'prototype'],
];

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.map': 'application/json',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

// Injected before </body> of every prototype page in dev mode.
// Not inside iframes (showcase-compare.html): every EventSource holds one of Chrome's 6 connections per host, so a page with
// several framed prototype pages would starve its own asset requests. The top page reloads, which reloads its frames.
const RELOAD_CLIENT = `<script type="module">
  if (window.top === window) new EventSource('/__reload').onmessage = ({ data }) => {
    if (data !== 'css') return location.reload();
    for (const link of document.querySelectorAll('link[rel="stylesheet"][href^="/dist/"]')) {
      const url = new URL(link.href);
      url.searchParams.set('t', Date.now());
      const next = link.cloneNode();
      next.setAttribute('href', url.pathname + url.search);
      next.onload = () => link.remove();
      link.after(next);
    }
  };
</script>`;

function handle(req, res, clients) {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (pathname === '/__reload') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' });
    res.write(': connected\n\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }

  const file = resolveFile(pathname);
  if (!file) return reply(res, 404, 'text/plain; charset=utf-8', `404 Not Found: ${pathname}`);

  const ext = path.extname(file);
  let body = fs.readFileSync(file);
  // byte ranges: Safari (iOS) only plays <video> from servers that answer Range requests with 206
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
  if (range && ext !== '.html') {
    const start = range[1] ? Number(range[1]) : Math.max(0, body.length - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
    if (start > end || start >= body.length) {
      res.writeHead(416, { 'Content-Range': `bytes */${body.length}` });
      return res.end();
    }
    res.writeHead(206, { 'Content-Type': TYPES[ext] ?? 'application/octet-stream', 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${start}-${end}/${body.length}`, 'Content-Length': end - start + 1 });
    return res.end(body.subarray(start, end + 1));
  }
  if (ext === '.html') body = body.toString().replace('</body>', `${RELOAD_CLIENT}\n</body>`);
  reply(res, 200, TYPES[ext] ?? 'application/octet-stream', body);
}

function resolveFile(pathname) {
  let urlPath;
  try {
    urlPath = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const [prefix, dir] = ROUTES.find(([p]) => urlPath.startsWith(p));
  const base = path.join(root, dir);
  let file = path.join(base, urlPath.slice(prefix.length));
  if (file !== base && !file.startsWith(base + path.sep)) return null; // blocks ../ escapes

  // /kontakt → kontakt.html; /kontakt/ → kontakt/index.html, else kontakt.html (live URLs end with a slash)
  const candidates = urlPath.endsWith('/')
    ? [path.join(file, 'index.html'), file === base ? null : `${file.replace(/[\\/]+$/, '')}.html`]
    : [path.extname(file) ? file : `${file}.html`];
  for (const candidate of candidates) {
    try {
      if (candidate && fs.statSync(candidate).isFile()) return candidate;
    } catch {
      // try the next candidate
    }
  }
  return null;
}

function reply(res, status, type, body) {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

fs.rmSync(path.join(root, 'dist'), { recursive: true, force: true });
if (dev) await serve();
else await build();
