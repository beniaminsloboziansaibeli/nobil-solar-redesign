// Procedural canvas textures for the 3D house (no image downloads): Klinker brick, plaster, roof tiles, pavers,
// lawn, solar cells. Every texture is drawn once with a seeded random, so the scene looks the same on every load.
// Scale convention: one texture tile = `size` metres → the geometry's UVs are in metres, repeat = 1 / size.
import * as THREE from 'three';

const rng = (seed) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const canvas = (w, h = w) => {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
};

const finish = (c, size, { color = true, maxAniso = 8 } = {}) => {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / size, 1 / size);
  t.anisotropy = maxAniso;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

// fine grain on top of any fill, keeps big surfaces from looking like plastic
const grain = (ctx, w, h, r, amount, alpha) => {
  for (let i = 0; i < amount; i++) {
    const v = r() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${alpha * r()})`;
    ctx.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
  }
};

/** German Klinker brick, NF format (240 × 71 mm + 10 mm joint), running bond. Returns { map, bump }. */
export function brick({ size = 2, seed = 7 } = {}) {
  const px = 1024, r = rng(seed);
  const [c, ctx] = canvas(px);
  const [b, bctx] = canvas(px);
  const rows = 24, cols = 8, ch = px / rows, cw = px / cols, joint = Math.max(2, ch * 0.13);
  ctx.fillStyle = '#c9c1b6'; ctx.fillRect(0, 0, px, px); // mortar
  bctx.fillStyle = '#000'; bctx.fillRect(0, 0, px, px);
  const reds = ['#8f3a2b', '#9c4130', '#a54a37', '#87352a', '#b0553f', '#7e3226', '#98402f'];
  for (let y = 0; y < rows; y++) {
    const off = y % 2 ? cw / 2 : 0;
    for (let x = -1; x <= cols; x++) {
      const bx = x * cw + off + joint / 2, by = y * ch + joint / 2, bw = cw - joint, bh = ch - joint;
      ctx.fillStyle = reds[Math.floor(r() * reds.length)];
      ctx.fillRect(bx, by, bw, bh);
      // burnt / lighter patches per brick
      const g = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
      g.addColorStop(0, `rgba(40,10,5,${0.25 * r()})`);
      g.addColorStop(1, `rgba(255,190,150,${0.12 * r()})`);
      ctx.fillStyle = g; ctx.fillRect(bx, by, bw, bh);
      bctx.fillStyle = `rgb(${200 + r() * 55},${200 + r() * 55},${200 + r() * 55})`;
      bctx.fillRect(bx, by, bw, bh);
    }
  }
  grain(ctx, px, px, r, 26000, 0.08);
  return { map: finish(c, size), bump: finish(b, size, { color: false }) };
}

/** Smooth white plaster (Edelputz) with a soft scratch structure. */
export function plaster({ size = 2, seed = 11, tone = '#f1efea' } = {}) {
  const px = 512, r = rng(seed);
  const [c, ctx] = canvas(px);
  const [b, bctx] = canvas(px);
  ctx.fillStyle = tone; ctx.fillRect(0, 0, px, px);
  bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, px, px);
  for (let i = 0; i < 9000; i++) {
    const x = r() * px, y = r() * px, s = 1 + r() * 2.5, v = Math.floor(100 + r() * 100);
    bctx.fillStyle = `rgb(${v},${v},${v})`; bctx.fillRect(x, y, s, s);
  }
  grain(ctx, px, px, r, 14000, 0.035);
  return { map: finish(c, size), bump: finish(b, size, { color: false }) };
}

/** Anthracite concrete roof tiles (Frankfurter Pfanne look): courses with a shadow at each lower edge. */
export function roofTiles({ size = 1.2, seed = 3 } = {}) {
  const px = 512, r = rng(seed);
  const [c, ctx] = canvas(px);
  const [b, bctx] = canvas(px);
  const rows = 4, cols = 4, th = px / rows, tw = px / cols;
  for (let y = 0; y < rows; y++) {
    for (let x = -1; x <= cols; x++) {
      const off = y % 2 ? tw / 2 : 0, tx = x * tw + off, ty = y * th;
      const base = 74 + r() * 10;
      const g = ctx.createLinearGradient(0, ty, 0, ty + th);
      g.addColorStop(0, `rgb(${base + 14},${base + 15},${base + 18})`);
      g.addColorStop(0.82, `rgb(${base},${base + 1},${base + 4})`);
      g.addColorStop(1, `rgb(${base - 30},${base - 30},${base - 28})`);
      ctx.fillStyle = g; ctx.fillRect(tx, ty, tw, th);
      // the wave of the tile
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(tx + tw * 0.62, ty, tw * 0.08, th);
      ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(tx + tw * 0.1, ty, tw * 0.3, th);
      ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(tx, ty, 2, th);
      const bg = bctx.createLinearGradient(0, ty, 0, ty + th);
      bg.addColorStop(0, '#9a9a9a'); bg.addColorStop(0.85, '#d0d0d0'); bg.addColorStop(1, '#202020');
      bctx.fillStyle = bg; bctx.fillRect(tx, ty, tw, th);
    }
  }
  grain(ctx, px, px, r, 8000, 0.06);
  return { map: finish(c, size), bump: finish(b, size, { color: false }) };
}

/** Grey concrete pavers in running bond (driveway, path). */
export function pavers({ size = 1.6, seed = 5 } = {}) {
  const px = 512, r = rng(seed);
  const [c, ctx] = canvas(px);
  const rows = 8, cols = 4, ph = px / rows, pw = px / cols;
  ctx.fillStyle = '#8f8d88'; ctx.fillRect(0, 0, px, px);
  for (let y = 0; y < rows; y++) {
    for (let x = -1; x <= cols; x++) {
      const off = y % 2 ? pw / 2 : 0, v = 168 + r() * 26;
      ctx.fillStyle = `rgb(${v},${v - 2},${v - 6})`;
      ctx.fillRect(x * pw + off + 2, y * ph + 2, pw - 4, ph - 4);
    }
  }
  grain(ctx, px, px, r, 12000, 0.07);
  return { map: finish(c, size) };
}

/** Mown lawn: muted green with fine blades and soft patches. */
export function lawn({ size = 4, seed = 9 } = {}) {
  const px = 512, r = rng(seed);
  const [c, ctx] = canvas(px);
  ctx.fillStyle = '#8f9a7e'; // muted sage — the site palette, not a saturated green ctx.fillRect(0, 0, px, px);
  for (let i = 0; i < 60; i++) {
    const g = ctx.createRadialGradient(r() * px, r() * px, 0, r() * px, r() * px, 40 + r() * 80);
    g.addColorStop(0, `rgba(${r() > 0.5 ? '170,176,150' : '110,120,95'},0.22)`); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, px, px);
  }
  for (let i = 0; i < 30000; i++) {
    const v = r();
    ctx.fillStyle = v > 0.5 ? `rgba(190,196,170,${0.25 * r()})` : `rgba(80,90,65,${0.25 * r()})`;
    ctx.fillRect(r() * px, r() * px, 1, 2 + r() * 3);
  }
  return { map: finish(c, size) };
}

/** One solar module face: 6 × 10 dark cells with fine busbars (texture covers exactly one module, repeat 1). */
export function solarCells({ seed = 13 } = {}) {
  const w = 256, h = 416, r = rng(seed);
  const [c, ctx] = canvas(w, h);
  ctx.fillStyle = '#0d1016'; ctx.fillRect(0, 0, w, h);
  const cols = 6, rows = 10, gx = (w - 16) / cols, gy = (h - 16) / rows;
  ctx.translate(8, 8);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const v = 18 + r() * 6;
      ctx.fillStyle = `rgb(${v},${v + 3},${v + 10})`;
      ctx.fillRect(x * gx + 1.5, y * gy + 1.5, gx - 3, gy - 3);
      ctx.fillStyle = 'rgba(140,150,170,0.18)';
      for (let k = 1; k < 4; k++) ctx.fillRect(x * gx + (gx * k) / 4, y * gy + 2, 0.8, gy - 4);
    }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // aluminium frame around the module
  ctx.strokeStyle = '#9aa0a8'; ctx.lineWidth = 7; ctx.strokeRect(3.5, 3.5, w - 7, h - 7);
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 1; ctx.strokeRect(7.5, 7.5, w - 15, h - 15);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Foliage: dense small leaves for hedges and tree crowns (tinted by the material colour). */
export function foliage({ seed = 21 } = {}) {
  const px = 256, r = rng(seed);
  const [c, ctx] = canvas(px);
  ctx.fillStyle = '#b8b8b8'; ctx.fillRect(0, 0, px, px);
  for (let i = 0; i < 2200; i++) {
    const v = Math.floor(140 + r() * 115);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.beginPath(); ctx.ellipse(r() * px, r() * px, 2 + r() * 3, 1 + r() * 2, r() * Math.PI, 0, Math.PI * 2); ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Timber beams (Fachwerk): graphite-brown wood with long soft grain streaks. */
export function wood({ seed = 31 } = {}) {
  const px = 256, r = rng(seed);
  const [c, ctx] = canvas(px);
  ctx.fillStyle = '#b0aba5'; ctx.fillRect(0, 0, px, px);
  for (let i = 0; i < 140; i++) {
    const y = r() * px, v = r() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${0.04 + r() * 0.05})`;
    ctx.fillRect(0, y, px, 0.6 + r() * 1.8);
  }
  grain(ctx, px, px, r, 3000, 0.05);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Window shutter slats (Fensterläden), tinted by the material colour. */
export function slats() {
  const [c, ctx] = canvas(64, 256);
  ctx.fillStyle = '#d0d0d0'; ctx.fillRect(0, 0, 64, 256);
  for (let y = 0; y < 256; y += 10) { ctx.fillStyle = '#7a7a7a'; ctx.fillRect(4, y + 7, 56, 3); }
  ctx.strokeStyle = '#8a8a8a'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, 60, 252);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Moving dashes for the energy flow tubes (u runs along the tube). */
export function dashes() {
  const [c, ctx] = canvas(64, 8);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 64, 8);
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 36, 8);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
