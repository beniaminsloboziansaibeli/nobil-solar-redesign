// LAN proxy for the Local WordPress site (phone testing on the same Wi-Fi, no Live Link account needed).
//   node tools/wp-lan.mjs   → http://<lan-ip>:5175 (only while it runs; the Local site must be started)
// Forwards to Local's nginx with the site's Host header and rewrites absolute site URLs in headers + text bodies
// to the LAN address, so links, assets, redirects and wp-admin work from the phone. The database is never changed.
import http from 'node:http';
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';

const SITE_ID = process.env.LOCAL_SITE_ID || 'your-local-site-id';
const PORT = Number(process.env.PORT) || 5175;

const sites = JSON.parse(fs.readFileSync(path.join(os.homedir(), 'Library/Application Support/Local/sites.json'), 'utf8'));
const site = sites[SITE_ID];
if (!site) throw new Error(`Local site ${SITE_ID} not found in sites.json`);
const DOMAIN = site.domain;
const UPSTREAM_PORT = site.services.nginx.ports.HTTP[0];

const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === 'IPv4' && !i.internal).map((i) => i.address);
const TEXT = /^(text\/|application\/(json|javascript|xml|rss\+xml|atom\+xml|ld\+json)|image\/svg)/;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

// Site URL forms in output: http(s)://domain, the JSON-escaped http:\/\/domain and the URL-encoded http%3A%2F%2Fdomain.
const siteUrl = new RegExp(`https?(:(\\\\?/){2}|%3A%2F%2F)${esc(DOMAIN)}`, 'gi');
const toLan = (text, origin) => text.replace(siteUrl, (m) => {
  if (m.includes('\\/')) return origin.replace(/\//g, '\\/');
  if (m.includes('%')) return encodeURIComponent(origin);
  return origin;
});

const server = http.createServer((req, res) => {
  const host = req.headers.host || `localhost:${PORT}`;
  const origin = `http://${host}`;
  const lanRe = new RegExp(`^${esc(origin)}`);

  const headers = { ...req.headers, host: DOMAIN, 'accept-encoding': 'identity' };
  for (const h of ['origin', 'referer']) if (headers[h]) headers[h] = headers[h].replace(lanRe, `http://${DOMAIN}`);

  const up = http.request({ host: '127.0.0.1', port: UPSTREAM_PORT, method: req.method, path: req.url, headers }, (upRes) => {
    const out = { ...upRes.headers };
    if (out.location) out.location = toLan(out.location, origin);
    if (out.link) out.link = toLan(out.link, origin);
    if (out['set-cookie']) out['set-cookie'] = out['set-cookie'].map((c) => c.replace(/;\s*domain=[^;]*/i, ''));

    if (!TEXT.test(out['content-type'] || '')) {
      res.writeHead(upRes.statusCode, out);
      return upRes.pipe(res);
    }
    const chunks = [];
    upRes.on('data', (c) => chunks.push(c));
    upRes.on('end', () => {
      const body = Buffer.from(toLan(Buffer.concat(chunks).toString('utf8'), origin));
      delete out['transfer-encoding'];
      out['content-length'] = body.length;
      res.writeHead(upRes.statusCode, out);
      res.end(body);
    });
  });
  up.on('error', () => {
    res.writeHead(502, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(`Local site not reachable on port ${UPSTREAM_PORT} — start "${site.name}" in the Local app.`);
  });
  req.pipe(up);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  WordPress (${DOMAIN}) → http://localhost:${PORT}`);
  for (const ip of ips) console.log(`  Phone (same Wi-Fi) → http://${ip}:${PORT}`);
  console.log('');
});
