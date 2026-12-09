// Dot-matrix map of Bayern + Baden-Württemberg for the region section (EKD principle, Nobil only shows its two states).
// Outline: tools/proto/data/bundeslaender-niedrig.geo.json (isellsoap/deutschlandGeoJSON, The Unlicense, DIVA-GIS data).
// Only used at generation time — the page gets a small inline SVG.
import fs from 'node:fs';
import path from 'node:path';

const geo = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, 'data/bundeslaender-niedrig.geo.json'), 'utf8'));
const states = { bw: 'Baden-Württemberg', by: 'Bayern' };
const polys = {}; // id → array of polygons (each: array of rings [[lon, lat], …])
for (const [id, name] of Object.entries(states)) {
  const g = geo.features.find((f) => f.properties.name === name).geometry;
  polys[id] = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
}

const inRing = (x, y, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const inPolys = (lon, lat, list) => list.some(([outer, ...holes]) => inRing(lon, lat, outer) && !holes.some((h) => inRing(lon, lat, h)));

// equirectangular, corrected for the latitude of southern Germany
const K = Math.cos((48.9 * Math.PI) / 180);
const all = Object.values(polys).flat(3);
const lons = all.map((p) => p[0]), lats = all.map((p) => p[1]);
const box = { w: Math.min(...lons), e: Math.max(...lons), s: Math.min(...lats), n: Math.max(...lats) };
const W = 1000, scale = W / ((box.e - box.w) * K), H = Math.round((box.n - box.s) * scale);
export const project = (lon, lat) => [(lon - box.w) * K * scale, (box.n - lat) * scale];
const unproject = (x, y) => [x / (K * scale) + box.w, box.n - y / scale];

// hexagonal dot grid
const step = 14, rowH = step * 0.866;
const dots = { bw: [], by: [] };
for (let row = 0, y = step / 2; y < H; row++, y += rowH) {
  for (let x = step / 2 + (row % 2 ? step / 2 : 0); x < W; x += step) {
    const [lon, lat] = unproject(x, y);
    for (const id of Object.keys(states)) if (inPolys(lon, lat, polys[id])) { dots[id].push([x, y]); break; }
  }
}
// one path per state: every dot is a zero-length line with a round cap (stroke-width = dot size in CSS) — tiny markup
const n = (v) => Math.round(v * 2) / 2;
const dotPath = (list) => list.map(([x, y]) => `M${n(x)} ${n(y)}h0`).join('');

export const mapSize = { W, H, dot: 6.2 };
// projection constants for the WordPress theme (PHP places pins: x = (lon − w)·K·scale, y = (n − lat)·scale)
export const mapProjection = { w: box.w, n: box.n, K, scale };
export const mapSvg = (labels = '') => `<svg class="rg-map__dots" viewBox="0 0 ${W} ${H}" aria-hidden="true">
                <path class="bw" d="${dotPath(dots.bw)}"/>
                <path class="by" d="${dotPath(dots.by)}"/>${labels}
              </svg>`;
