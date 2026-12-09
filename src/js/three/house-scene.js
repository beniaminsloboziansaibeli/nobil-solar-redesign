// 3D house for the energy-flow wow (task 3.2). User feedback 2026-10-07 (round 3): one storey, Fachwerk also on the
// ground-floor walls, no chimney, an abstract light platform instead of a garden (EKD-like), much calmer colours, and
// the technology (heat pump, inverter, battery, wallbox) + cables clearly visible. Everything is built from code.
// Lazy chunk — loaded by modules/house3d.js only when the section comes near the viewport.
// API: const house = createHouse(canvas, { walls }); house.setState({ sun, flows, gridOff }); house.setWalls(); house.dispose()
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import * as TX from './textures.js';

// ---------- dimensions (metres) ----------
const W = 9.6; // house length (x)
const D = 8.6; // house depth (z), front facade at z = +D/2, the technology gable at x = +W/2
const T = 0.32; // wall thickness
const SOCKEL = 0.35; // stone plinth
const H = 3.15; // eave height — one storey
const PITCH = THREE.MathUtils.degToRad(42);
const RIDGE = H + (D / 2) * Math.tan(PITCH);
const ROOF_T = 0.24;
const EAVE_OV = 0.55;
const VERGE_OV = 0.35;
const SILL = 0.9, LINTEL = 2.4; // Fachwerk rails (Brust- / Sturzriegel) = window sill and head

// openings: [left/u, bottom, width, height, options]
const FRONT = [
  [-4.05, SILL, 1.05, LINTEL - SILL, { bars: true }], [-2.15, SILL, 1.05, LINTEL - SILL, { bars: true }],
  [-0.4, SOCKEL, 1.1, LINTEL - SOCKEL, { door: true }],
  [1.35, SILL, 0.95, LINTEL - SILL, { bars: true }], [2.75, SOCKEL + 0.05, 1.6, LINTEL - SOCKEL - 0.05, {}],
];
// tech gable (local u = −world z): one window at the back + the attic window; the front part stays free for the tech
const GABLE = [[-0.45, H + 1.05, 0.9, 1.05, { bars: true }]]; // the lower gable is the tech wall

// ---------- materials (calm: warm whites, warm greys, graphite; orange only for LEDs and the energy flow) ----------
function materials(maxAniso) {
  const brick = TX.brick(), plaster = TX.plaster({ tone: '#f4f4f2' }), tiles = TX.roofTiles();
  const slatTex = TX.slats();
  for (const t of [brick.map, brick.bump, plaster.map, plaster.bump, tiles.map, tiles.bump]) t.anisotropy = maxAniso;
  const std = (o) => new THREE.MeshStandardMaterial(o);
  return {
    brick: std({ map: brick.map, bumpMap: brick.bump, bumpScale: 1.2, roughness: 0.92, color: '#cfc6c0' }),
    plaster: std({ color: '#f4eee5', roughness: 1 }), // warm cream (Architekturmodell, but alive)
    timber: std({ color: '#d9cdbd', roughness: 1 }), // soft warm taupe: a little colour, still calm
    sockel: std({ color: '#ddd4c8', roughness: 1 }),
    tiles: std({ map: tiles.map, bumpMap: tiles.bump, bumpScale: 2, roughness: 0.8, metalness: 0.03, color: '#efe3d8' }), // warm anthracite
    trim: std({ color: '#3a3c40', roughness: 0.6, metalness: 0.1 }),
    zinc: std({ color: '#a4a7aa', roughness: 0.35, metalness: 0.7 }),
    frame: std({ color: '#f7f3ec', roughness: 0.8 }),
    glass: new THREE.MeshStandardMaterial({ color: '#4a4f57', roughness: 0.25, metalness: 0.1, envMapIntensity: 0.8, emissive: '#ffc58c', emissiveIntensity: 0 }),
    shutter: std({ map: slatTex, color: '#8a8c90', roughness: 0.7 }),
    door: std({ color: '#b9ab99', roughness: 0.85 }),
    steel: std({ color: '#c5c8cc', roughness: 0.25, metalness: 0.9 }),
    platform: std({ color: '#d9d8d5', roughness: 1 }), // warm light grey — separates the plot from the cream house
    platformSide: std({ color: '#c7c6c2', roughness: 1 }),
    paving: std({ color: '#cfcecb', roughness: 1 }),
    module: new THREE.MeshPhysicalMaterial({ map: TX.solarCells(), roughness: 0.16, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.1 }),
    moduleEdge: std({ color: '#8b9096', roughness: 0.35, metalness: 0.8 }),
    white: std({ color: '#f7f4ef', roughness: 0.7 }),
    light: std({ color: '#e6e0d7', roughness: 0.8 }),
    anthracite: std({ color: '#33353a', roughness: 0.45, metalness: 0.2 }),
    fan: std({ color: '#2c2e31', roughness: 0.8 }),
    accent: std({ color: '#ef7830', emissive: '#ef7830', emissiveIntensity: 0.8 }),
    screen: std({ color: '#121a22', emissive: '#5d8fb8', emissiveIntensity: 0.3, roughness: 0.2 }),
    cable: std({ color: '#45474c', roughness: 0.6 }), // graphite: the cables must read
    carBody: new THREE.MeshPhysicalMaterial({ color: '#f3f2ef', roughness: 0.3, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.06 }),
    carGlass: new THREE.MeshPhysicalMaterial({ color: '#1a1d22', roughness: 0.05, metalness: 0.3, clearcoat: 1, envMapIntensity: 1.3 }),
    tyre: std({ color: '#1c1d1f', roughness: 0.85 }),
    rim: std({ color: '#3a3c40', roughness: 0.35, metalness: 0.6 }),
    headlight: std({ color: '#ffffff', emissive: '#f4f7ff', emissiveIntensity: 0.4 }),
    taillight: std({ color: '#5a1a1a', emissive: '#a02828', emissiveIntensity: 0.25 }),
    lamp: std({ color: '#fff6e6', emissive: '#ffcf8a', emissiveIntensity: 0 }),
  };
}

const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
const rbox = (w, h, d, r, mat) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat);
const at = (obj, x, y, z) => { obj.position.set(x, y, z); return obj; };
const rect = (x, y, w, h) => { const p = new THREE.Path(); p.moveTo(x, y); p.lineTo(x + w, y); p.lineTo(x + w, y + h); p.lineTo(x, y + h); p.closePath(); return p; };

function wall(outline, holes) {
  const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
  for (const [x, y, w, h] of holes) shape.holes.push(rect(x, y, w, h));
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false }));
  m.userData.wall = true;
  return m;
}

function windowUnit(w, h, M, { bars = false, shutters = false } = {}) {
  const g = new THREE.Group();
  const f = 0.07, d = 0.09;
  g.add(at(box(w, f, d, M.frame), 0, h / 2 - f / 2, 0), at(box(w, f, d, M.frame), 0, -h / 2 + f / 2, 0));
  g.add(at(box(f, h, d, M.frame), -w / 2 + f / 2, 0, 0), at(box(f, h, d, M.frame), w / 2 - f / 2, 0, 0));
  if (w > 1.25 || bars) g.add(at(box(f * 0.8, h, d, M.frame), 0, 0, 0));
  if (bars) g.add(at(box(w, f * 0.6, d * 0.8, M.frame), 0, h * 0.12, 0));
  g.add(at(box(w - f, h - f, 0.02, M.glass), 0, 0, -0.01));
  g.add(at(box(w + 0.12, 0.04, 0.22, M.trim), 0, -h / 2 - 0.02, 0.08));
  if (shutters) for (const s of [-1, 1]) g.add(at(box(w / 2 + 0.04, h + 0.06, 0.035, M.shutter), s * (w * 0.75 + 0.1), 0, 0.15));
  return g;
}

function door(w, h, M) {
  const g = new THREE.Group();
  g.add(box(w, h, 0.07, M.door));
  g.add(at(box(0.18, h * 0.6, 0.075, M.glass), 0, 0.2, 0.001));
  g.add(at(box(0.03, 0.8, 0.05, M.steel), w / 2 - 0.17, 0, 0.06));
  return g;
}

// ---------- Fachwerk: timber beams on a facade plane (local x along the facade, y up, +z out) ----------
function beam(M, x1, y1, x2, y2, w = 0.16) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const straight = x1 === x2 || y1 === y2;
  const m = box(len + (straight ? w : 0), w, 0.06, M.timber);
  m.position.set((x1 + x2) / 2, (y1 + y2) / 2, 0.03);
  m.rotation.z = Math.atan2(y2 - y1, x2 - x1);
  return m;
}

/** wall band from the plinth to the eave: sill + head rails, posts around openings, braces in the free fields */
function fachwerk(M, from, to, openings) {
  const g = new THREE.Group();
  const y0 = SOCKEL + 0.08, y1 = H - 0.1;
  g.add(beam(M, from, y0, to, y0, 0.2), beam(M, from, y1, to, y1, 0.2));
  const band = openings.filter(([, y]) => y < H);
  const posts = [from + 0.09, to - 0.09];
  for (const [x, , w] of band) posts.push(x - 0.08, x + w + 0.08);
  posts.sort((a, b) => a - b);
  // rails at sill and head height, interrupted by the door
  const door = band.find(([, , , , o]) => o.door);
  for (const y of [SILL - 0.06, LINTEL + 0.07]) {
    if (door && y < LINTEL) { g.add(beam(M, from, y, door[0] - 0.08, y, 0.13), beam(M, door[0] + door[2] + 0.08, y, to, y, 0.13)); }
    else g.add(beam(M, from, y, to, y, 0.13));
  }
  for (const p of posts) g.add(beam(M, p, y0, p, y1));
  const fields = [];
  for (let i = 0; i < posts.length - 1; i++) {
    const a = posts[i], b = posts[i + 1];
    if (!band.some(([x, , w]) => a >= x - 0.1 && b <= x + w + 0.1)) fields.push([a, b]);
  }
  const mid = (from + to) / 2;
  for (let i = 0; i < fields.length; i++) {
    const [a, b] = fields[i];
    if (b - a > 1.6) { const m = (a + b) / 2; g.add(beam(M, m, y0, m, y1)); fields.push([a, m], [m, b]); continue; }
    if (b - a < 0.5) continue;
    const left = (a + b) / 2 < mid;
    g.add(left ? beam(M, a, y0 + 0.1, b, y1 - 0.1, 0.14) : beam(M, a, y1 - 0.1, b, y0 + 0.1, 0.14));
  }
  return g;
}

/** gable triangle: two collar beams, posts around the attic window, braces leaning to the middle */
function gableTimber(M) {
  const g = new THREE.Group();
  const hw = (y) => (RIDGE - y) / Math.tan(PITCH) - 0.14;
  const y1 = H + 0.95, y2 = H + 2.35;
  g.add(beam(M, -hw(H), H, hw(H), H, 0.2), beam(M, -hw(y1), y1, hw(y1), y1, 0.14), beam(M, -hw(y2), y2, hw(y2), y2, 0.14));
  for (const x of [-0.6, 0.6]) g.add(beam(M, x, H, x, RIDGE - Math.abs(x) * Math.tan(PITCH) - 0.3));
  for (const s of [-1, 1]) {
    g.add(beam(M, s * 2.1, H, s * 2.1, y1));
    g.add(beam(M, s * 3.6, H + 0.06, s * 2.2, y1 - 0.05, 0.13));
    g.add(beam(M, s * 2.0, y1 + 0.05, s * 0.7, y2 - 0.05, 0.13));
  }
  return g;
}

// ---------- house ----------
function buildHouse(M) {
  const house = new THREE.Group();
  const walls = [];

  const front = wall([[-W / 2, 0], [W / 2, 0], [W / 2, H], [-W / 2, H]], FRONT);
  front.position.z = D / 2 - T;
  walls.push(front);
  FRONT.forEach(([x, y, w, h, o]) => house.add(at(o.door ? door(w, h, M) : windowUnit(w, h, M, o), x + w / 2, y + h / 2, D / 2 - 0.13)));

  const gableWall = (sign, holes) => {
    const g = wall([[-D / 2, 0], [D / 2, 0], [D / 2, H], [0, RIDGE], [-D / 2, H]], holes);
    g.rotation.y = sign * Math.PI / 2;
    g.position.x = sign * (W / 2 - T);
    return g;
  };
  walls.push(gableWall(1, GABLE), gableWall(-1, []));
  for (const [u, y, w, h, o] of GABLE) {
    const unit = windowUnit(w, h, M, o);
    unit.rotation.y = Math.PI / 2;
    house.add(at(unit, W / 2 - 0.13, y + h / 2, -(u + w / 2)));
  }
  const back = box(W, H, T, null);
  back.userData.wall = true;
  walls.push(at(back, 0, H / 2, -D / 2 + T / 2));
  house.add(...walls);

  // Fachwerk: the whole front + the gable triangle; the lower tech gable stays plain plaster so the devices read clearly
  const timber = new THREE.Group();
  const frontT = fachwerk(M, -W / 2, W / 2, FRONT);
  frontT.position.z = D / 2;
  const gableT = gableTimber(M);
  gableT.rotation.y = Math.PI / 2;
  gableT.position.x = W / 2;
  timber.add(frontT, gableT);
  house.add(timber);

  house.add(at(box(W + 0.06, SOCKEL, 0.05, M.sockel), 0, SOCKEL / 2, D / 2 + 0.025));
  house.add(at(box(0.05, SOCKEL, D + 0.06, M.sockel), W / 2 + 0.025, SOCKEL / 2, 0));

  // roof
  const L0 = (D / 2) / Math.cos(PITCH), LR = L0 + EAVE_OV, roofW = W + VERGE_OV * 2;
  M.tiles.map.repeat.set(roofW / 1.2, LR / 1.2);
  M.tiles.bumpMap.repeat.copy(M.tiles.map.repeat);
  const slope = (isBack) => {
    const s = new THREE.Group();
    s.position.set(0, RIDGE, 0);
    s.rotation.set(PITCH, isBack ? Math.PI : 0, 0, 'YXZ');
    s.add(at(box(roofW, ROOF_T, LR, [M.trim, M.trim, M.tiles, M.trim, M.trim, M.trim]), 0, ROOF_T / 2, LR / 2));
    for (const sx of [-1, 1]) s.add(at(box(0.06, 0.3, LR + 0.02, M.trim), sx * (roofW / 2 + 0.03), ROOF_T / 2 - 0.02, LR / 2));
    s.add(at(box(roofW, 0.26, 0.05, M.trim), 0, ROOF_T / 2 - 0.05, LR + 0.025));
    return s;
  };
  const roofFront = slope(false);
  house.add(roofFront, slope(true));
  house.add(at(box(roofW + 0.02, 0.16, 0.36, M.trim), 0, RIDGE + ROOF_T * 1.4, 0));
  const eaveY = RIDGE - LR * Math.sin(PITCH), eaveZ = LR * Math.cos(PITCH);
  const gutter = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, roofW, 16), M.zinc);
  gutter.rotation.z = Math.PI / 2;
  house.add(at(gutter, 0, eaveY - 0.08, eaveZ + 0.1));
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, eaveY, 12), M.zinc);
  house.add(at(pipe, -W / 2 + 0.25, eaveY / 2, D / 2 + 0.12));

  // PV: 3 rows × 7 modules on the front slope (the big one-storey roof carries more)
  const mw = 1.134, ml = 1.722, gap = 0.025, cols = 7, rows = 3;
  const geo = new THREE.BoxGeometry(mw, 0.035, ml);
  const mats = [M.moduleEdge, M.moduleEdge, M.module, M.moduleEdge, M.moduleEdge, M.moduleEdge];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = (c - (cols - 1) / 2) * (mw + gap) + 0.2, z = L0 - 0.45 - ml / 2 - r * (ml + gap);
    roofFront.add(at(new THREE.Mesh(geo, mats), x, ROOF_T + 0.09, z));
  }

  // entrance: canopy, step, lamp
  const dx = -0.4 + 0.55;
  house.add(at(box(1.7, 0.07, 0.9, M.trim), dx, LINTEL + 0.2, D / 2 + 0.45));
  house.add(at(box(1.8, 0.16, 1.0, M.light), dx, 0.08, D / 2 + 0.5));
  house.add(at(box(0.12, 0.22, 0.1, M.lamp), dx + 0.95, 1.85, D / 2 + 0.05));

  return { house, walls, timber, roofFront, L0 };
}

// ---------- technology (real sizes) ----------
function heatPump(M) { // outdoor unit ≈ 1.1 × 0.95 × 0.45 m on its pad; faces local +z, wall behind (local −z)
  const g = new THREE.Group();
  g.add(at(box(1.4, 0.1, 0.8, M.light), 0, 0.05, 0)); // concrete pad
  for (const sx of [-1, 1]) g.add(at(box(0.08, 0.12, 0.5, M.anthracite), sx * 0.42, 0.16, 0)); // feet
  g.add(at(rbox(1.1, 0.95, 0.45, 0.05, M.white), 0, 0.695, 0));
  g.add(at(rbox(1.14, 0.06, 0.49, 0.02, M.light), 0, 1.18, 0)); // lid
  // fan: dark disc, two rings, a cross guard
  const fx = -0.15, fy = 0.7, fz = 0.226;
  g.add(at(new THREE.Mesh(new THREE.CircleGeometry(0.34, 48), M.fan), fx, fy, fz));
  for (const r of [0.35, 0.22]) g.add(at(new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 56), M.light), fx, fy, fz + 0.006));
  g.add(at(box(0.7, 0.014, 0.01, M.light), fx, fy, fz + 0.008), at(box(0.014, 0.7, 0.01, M.light), fx, fy, fz + 0.008));
  g.add(at(new THREE.Mesh(new THREE.CircleGeometry(0.05, 24), M.light), fx, fy, fz + 0.012));
  // service side: louvres + a small status light
  for (let i = 0; i < 6; i++) g.add(at(box(0.24, 0.014, 0.012, M.light), 0.37, 0.42 + i * 0.075, fz));
  g.add(at(box(0.05, 0.012, 0.006, M.accent), 0.37, 0.98, fz + 0.002));
  // insulated pipes to the wall
  for (const y of [0.42, 0.56]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 16), M.anthracite);
    pipe.rotation.x = Math.PI / 2;
    g.add(at(pipe, 0.38, y, -0.47));
  }
  return g;
}

const inverter = (M) => { // ≈ 0.5 × 0.7 × 0.2 m, white with dark cooling fins and a connection box underneath
  const g = new THREE.Group();
  g.add(rbox(0.5, 0.7, 0.2, 0.03, M.white));
  for (const sx of [-1, 1]) g.add(at(box(0.03, 0.62, 0.16, M.anthracite), sx * 0.265, 0, -0.01)); // fins
  g.add(at(rbox(0.22, 0.09, 0.01, 0.01, M.screen), 0, 0.17, 0.101));
  g.add(at(new THREE.Mesh(new THREE.CircleGeometry(0.012, 16), M.accent), 0.17, 0.17, 0.102));
  g.add(at(box(0.42, 0.012, 0.004, M.light), 0, -0.05, 0.101));
  g.add(at(rbox(0.4, 0.1, 0.15, 0.015, M.light), 0, -0.41, -0.01)); // connection box
  for (let k = -1; k <= 1; k++) g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.05, 12), M.anthracite), k * 0.12, -0.48, 0));
  return g;
};

const battery = (M) => { // three stacked modules on a plinth, ≈ 0.62 × 1.4 m
  const g = new THREE.Group();
  g.add(at(box(0.62, 0.08, 0.3, M.trim), 0, 0.04, 0));
  for (let i = 0; i < 3; i++) g.add(at(rbox(0.62, 0.41, 0.3, 0.03, M.anthracite), 0, 0.29 + i * 0.425, 0));
  g.add(at(rbox(0.64, 0.05, 0.32, 0.02, M.trim), 0, 1.385, 0)); // top cover
  g.add(at(box(0.01, 1.05, 0.004, M.accent), 0.25, 0.72, 0.152)); // status light
  return g;
};

const wallbox = (M) => { // ≈ 0.3 × 0.45 m, LED ring, holster with plug, cable hanging in a loop
  const g = new THREE.Group();
  g.add(rbox(0.3, 0.45, 0.13, 0.05, M.anthracite));
  g.add(at(rbox(0.26, 0.24, 0.01, 0.03, M.light), 0, 0.06, 0.066));
  g.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.009, 8, 40), M.accent), 0, 0.06, 0.074));
  g.add(at(rbox(0.08, 0.14, 0.09, 0.02, M.anthracite), 0.26, -0.02, 0.05)); // holster with plug
  const loop = new THREE.CatmullRomCurve3([[0, -0.22, 0.03], [0.02, -0.55, 0.08], [0.15, -0.72, 0.12], [0.27, -0.5, 0.1], [0.27, -0.12, 0.08]].map((q) => new THREE.Vector3(...q)));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(loop, 40, 0.014, 8), M.anthracite));
  return g;
};

// electric crossover (user 2026-10-10: back to this version — no free Model Y with a usable licence exists, and the
// Tesla design is protected anyway): white body up to the belt line, one rounded dark-glass cabin (glass roof), no
// grille, light bars, aero wheels, no badge. Local frame: x = length (nose +x), y = up, z = width.
function ev(M) {
  const g = new THREE.Group();
  const W_ = 1.84, BEV = 0.13;
  const body = new THREE.Shape();
  body.moveTo(-2.25, 0.36);
  body.lineTo(2.1, 0.36);
  body.bezierCurveTo(2.36, 0.36, 2.4, 0.5, 2.39, 0.62); // front bumper
  body.bezierCurveTo(2.38, 0.78, 2.3, 0.86, 2.12, 0.9); // smooth nose, no grille
  body.quadraticCurveTo(1.65, 0.98, 1.12, 1.02); // bonnet
  body.lineTo(-1.9, 1.1); // belt line
  body.quadraticCurveTo(-2.3, 1.12, -2.36, 0.98); // tail
  body.bezierCurveTo(-2.42, 0.8, -2.4, 0.5, -2.25, 0.36);
  const bodyGeo = new THREE.ExtrudeGeometry(body, { depth: W_ - BEV * 2, bevelEnabled: true, bevelThickness: BEV, bevelSize: BEV, bevelSegments: 8, curveSegments: 24 });
  bodyGeo.translate(0, 0, -(W_ - BEV * 2) / 2);
  g.add(new THREE.Mesh(bodyGeo, M.carBody));

  const cab = new THREE.Shape();
  cab.moveTo(1.12, 1.0);
  cab.quadraticCurveTo(0.6, 1.24, 0.22, 1.5); // raked windscreen
  cab.quadraticCurveTo(-0.45, 1.66, -1.05, 1.6); // glass roof arc
  cab.bezierCurveTo(-1.6, 1.52, -1.95, 1.32, -2.12, 1.1); // fastback
  cab.lineTo(1.12, 1.0);
  const cw = W_ - 0.42, cb = 0.12;
  const cabGeo = new THREE.ExtrudeGeometry(cab, { depth: cw - cb * 2, bevelEnabled: true, bevelThickness: cb, bevelSize: cb * 0.6, bevelSegments: 8, curveSegments: 24 });
  cabGeo.translate(0, 0, -(cw - cb * 2) / 2);
  g.add(new THREE.Mesh(cabGeo, M.carGlass));
  for (const sz of [-1, 1]) g.add(at(box(0.06, 0.36, 0.02, M.carBody), -0.42, 1.24, sz * (cw / 2 + 0.06))); // B-pillar

  // wheels: dark tyres, aero discs
  const tyre = new THREE.CylinderGeometry(0.37, 0.37, 0.26, 48), disc = new THREE.CylinderGeometry(0.27, 0.27, 0.265, 40);
  for (const x of [-1.45, 1.44]) for (const sz of [-1, 1]) {
    const t = new THREE.Mesh(tyre, M.tyre), d = new THREE.Mesh(disc, M.rim);
    t.rotation.x = d.rotation.x = Math.PI / 2;
    g.add(at(t, x, 0.37, sz * (W_ / 2 - 0.05)), at(d, x, 0.37, sz * (W_ / 2 - 0.045)));
  }
  // light bars + mirrors
  g.add(at(box(0.04, 0.035, W_ - 0.5, M.headlight), 2.3, 0.84, 0), at(box(0.04, 0.04, W_ - 0.3, M.taillight), -2.36, 1.02, 0));
  for (const sz of [-1, 1]) g.add(at(rbox(0.16, 0.08, 0.12, 0.03, M.carGlass), 0.98, 1.1, sz * (W_ / 2 + 0.04)));
  return g;
}

// ---------- cables + energy flows ----------
const pathOf = (pts) => {
  const p = new THREE.CurvePath();
  for (let i = 0; i < pts.length - 1; i++) p.add(new THREE.LineCurve3(new THREE.Vector3(...pts[i]), new THREE.Vector3(...pts[i + 1])));
  return p;
};
const tube = (pts, r, mat) => {
  const p = pathOf(pts);
  const m = new THREE.Mesh(new THREE.TubeGeometry(p, Math.max(8, Math.round(p.getLength() * 12)), r, 8), mat);
  m.userData.length = p.getLength();
  return m;
};

// ---------- scene ----------
const STATES = {
  high: { sun: [-16, 20, 12], sunColor: '#ffe8cf', sunI: 1.7, hemiI: 1.5, sky: '#fff2e2', ground: '#a8937c', glow: 0, env: 0.4, exposure: 0.95 },
  low: { sun: [18, 8, 10], sunColor: '#ffcf9f', sunI: 1.6, hemiI: 1.1, sky: '#ffe6cc', ground: '#8d7765', glow: 0, env: 0.32, exposure: 0.95 },
  down: { sun: [-12, 14, 8], sunColor: '#8ea6d6', sunI: 0.16, hemiI: 0.08, sky: '#4a5a80', ground: '#1e2028', glow: 1.3, env: 0.05, exposure: 0.9 },
};

export function createHouse(canvas, { walls = 'fachwerk', reducedMotion = false, labels = {} } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' }); // AA = SMAA pass
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // PCFSoftShadowMap was removed from three (it fell back to this anyway)

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const M = materials(renderer.capabilities.getMaxAnisotropy());
  const H_ = buildHouse(M);
  scene.add(H_.house);

  const setWalls = (kind) => {
    const mat = kind === 'brick' ? M.brick : M.plaster;
    for (const w of H_.walls) w.material = mat;
    H_.timber.visible = kind !== 'brick' && kind !== 'plaster';
  };
  setWalls(walls);

  // abstract platform (EKD-like): a light slab with a crisp edge, the drive and path slightly textured; soft shadow below
  const PX0 = -W / 2 - 2.6, PX1 = W / 2 + 5.6, PZ0 = -D / 2 - 2.4, PZ1 = D / 2 + 3.6, PT = 0.45;
  const slab = box(PX1 - PX0, PT, PZ1 - PZ0, [M.platformSide, M.platformSide, M.platform, M.platformSide, M.platformSide, M.platformSide]);
  scene.add(at(slab, (PX0 + PX1) / 2, -PT / 2, (PZ0 + PZ1) / 2));
  const drive = new THREE.Mesh(new THREE.PlaneGeometry(4.2, PZ1 - PZ0 - 1.4), M.paving);
  drive.rotation.x = -Math.PI / 2;
  scene.add(at(drive, W / 2 + 2.9, 0.005, (PZ0 + PZ1) / 2 + 0.7));
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.12 }));
  catcher.rotation.x = -Math.PI / 2;
  scene.add(at(catcher, 0, -PT - 0.01, 0));

  // technology on the tech gable, laid out like a tidy real installation (user 2026-10-10: charger next to the car and
  // visible): front: battery on the floor + inverter straight above it · middle: heat pump on its pad · then the
  // wallbox, with the car parked right beside it (its nose ends behind the heat pump, so nothing is hidden).
  // One cable duct at TRAY height runs back from the inverter with straight drops to the grid line (into the ground =
  // house connection), the heat pump and the wallbox. (Meter cabinet = indoors in Germany → not shown.)
  const onGable = (obj, y, z, out = 0) => { obj.rotation.y = Math.PI / 2; return at(obj, W / 2 + out, y, z); };
  const zInv = 2.6, zBat = zInv, zHp = 0.35, zWb = -1.65, TRAY = 2.05, Y_INV = 2.02;
  scene.add(onGable(wallbox(M), 1.25, zWb, 0.08));
  scene.add(onGable(battery(M), 0, zBat, 0.17));
  scene.add(onGable(inverter(M), Y_INV, zInv, 0.11));
  scene.add(onGable(heatPump(M), 0, zHp, 0.72));

  const carSpot = at(new THREE.Group(), W / 2 + 2.45, 0, -2.75);
  carSpot.rotation.y = -Math.PI / 2; // nose to the street (+z), front end at z ≈ −0.4, beside the wallbox
  const car = ev(M);
  carSpot.add(car);
  scene.add(carSpot);
  const carBox = new THREE.Box3().setFromObject(carSpot);
  const carCorners = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => new THREE.Vector3(i & 1 ? carBox.max.x : carBox.min.x, i & 2 ? carBox.max.y : carBox.min.y, i & 4 ? carBox.max.z : carBox.min.z));

  // cable ducts (Kabelkanal, graphite): every axis-aligned segment on the gable is a slim duct; the energy flows run on
  // the duct's face (XF). Routes are lists of [y, z] on the wall; off-wall parts are plain cables.
  const XF = W / 2 + 0.085; // face of the ducts
  const duct = (y1, z1, y2, z2) => {
    const len = Math.hypot(y2 - y1, z2 - z1) + 0.07;
    const m = box(0.05, y1 === y2 ? 0.07 : len, y1 === y2 ? len : 0.07, M.cable);
    return at(m, W / 2 + 0.025, (y1 + y2) / 2, (z1 + z2) / 2);
  };
  const roofPt = new THREE.Vector3(W / 2 - 0.25, ROOF_T + 0.06, zInv / Math.cos(PITCH));
  H_.house.updateMatrixWorld(true);
  H_.roofFront.localToWorld(roofPt);
  const gableTop = (z) => H + (D / 2 - z) * Math.tan(PITCH);
  const invTop = Y_INV + 0.35, invBottom = Y_INV - 0.46, batTop = 1.41;
  const zL = zInv - 0.26; // inverter's back side, where the duct starts
  const zGrid = zInv - 0.45; // grid drop right beside the inverter + battery („hub")
  const zHome = D / 2 - 0.45; // the house line runs along the gable to the front corner and into the house
  const WALL = {
    pv: [[gableTop(zInv) - 0.3, zInv], [invTop, zInv]], // straight down from the verge into the inverter
    bat: [[invBottom, zInv - 0.12], [batTop, zInv - 0.12]],
    tray: [[TRAY, zL], [TRAY, zWb]],
    wb: [[TRAY, zWb], [1.48, zWb]],
    hp: [[TRAY, zHp - 0.38], [0.62, zHp - 0.38]], // down to the heat pump's pipes
    grid: [[TRAY, zGrid], [0.03, zGrid]],
    home: [[Y_INV, zInv + 0.3], [Y_INV, zHome]],
  };
  const cables = new THREE.Group();
  const gridMat = M.cable.clone(); // the grid duct fades out during a power cut
  for (const [id, pts] of Object.entries(WALL)) for (let n = 0; n < pts.length - 1; n++) {
    const d = duct(pts[n][0], pts[n][1], pts[n + 1][0], pts[n + 1][1]);
    if (id === 'grid') d.material = gridMat;
    cables.add(d);
  }
  const roofCable = [[roofPt.x, roofPt.y, roofPt.z], [W / 2 + VERGE_OV + 0.04, roofPt.y - 0.05, zInv], [XF, gableTop(zInv) - 0.3, zInv]];
  cables.add(tube(roofCable, 0.022, M.cable));
  // grid: from the house connection along the ground to the street edge of the plot (as in the light SVG house)
  const ground = [[XF, 0.03, zGrid], [W / 2 + 0.6, 0.03, zGrid], [W / 2 + 0.6, 0.03, PZ1 - 0.15]];
  cables.add(tube(ground, 0.022, gridMat));
  // charge cable: from the wallbox down to the ground, along the wall base, out to the car's front-left wing
  const charge = [[XF + 0.02, 1.02, zWb], [XF + 0.3, 0.12, zWb + 0.1], [W / 2 + 1.0, 0.05, zWb + 0.45], [W / 2 + 1.48, 0.82, zWb + 0.8]]; // to the front-left wing
  cables.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(charge.map((q) => new THREE.Vector3(...q))), 60, 0.016, 8), M.anthracite));
  scene.add(cables);

  const on = (pts) => pts.map(([y, z]) => [XF, y, z]); // wall route → points on the duct face
  const C = {
    pv: [...roofCable, ...on(WALL.pv)],
    bat: on(WALL.bat),
    home: [[XF, Y_INV, zInv], ...on(WALL.home), [W / 2 - 0.1, Y_INV, zHome]], // from the inverter along the gable into the house
    toWb: [[XF, invTop, zL], [XF, TRAY, zL], ...on(WALL.tray), ...on(WALL.wb).slice(1)],
    toHp: [[XF, invTop, zL], [XF, TRAY, zL], [XF, TRAY, zHp - 0.38], ...on(WALL.hp).slice(1), [W / 2 + 0.48, 0.56, zHp - 0.38]],
    grid: [[XF, invTop, zL], [XF, TRAY, zL], [XF, TRAY, zGrid], ...on(WALL.grid).slice(1), ...ground.slice(1)], // Hausanschluss → street
  };
  const rev = (pts) => [...pts].reverse();
  const FLOWS = {
    'pv-home': [...C.pv, ...C.home],
    'pv-batt': [...C.pv, ...C.bat],
    'pv-car': [...C.pv, ...C.toWb, ...charge],
    'pv-grid': [...C.pv, ...C.grid],
    'batt-home': [...rev(C.bat), ...C.home],
    'pv-hp': [...C.pv, ...C.toHp],
  };
  const dash = TX.dashes();
  const flows = {};
  for (const [id, pts] of Object.entries(FLOWS)) {
    const mat = new THREE.MeshBasicMaterial({ color: '#ef7830', alphaMap: dash.clone(), transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    const m = tube(pts, 0.032, mat);
    mat.alphaMap.repeat.set(m.userData.length / 0.3, 1);
    mat.alphaMap.needsUpdate = true;
    flows[id] = { mesh: m, target: 0 };
    scene.add(m);
  }

  scene.traverse((o) => { if (o.isMesh && !o.material?.transparent && o !== catcher) { o.castShadow = true; o.receiveShadow = true; } });
  cables.traverse((o) => { o.castShadow = false; });
  catcher.receiveShadow = true;

  // lights
  const hemi = new THREE.HemisphereLight(STATES.high.sky, STATES.high.ground, 1);
  const sun = new THREE.DirectionalLight(STATES.high.sunColor, 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 80 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  sun.target.position.set(2, 0, 1);
  const porch = new THREE.PointLight('#ffc983', 0, 6, 1.6);
  scene.add(hemi, sun, sun.target, at(porch, 0.2, 2.2, D / 2 + 0.8));

  // camera: front-right three-quarter view, a little above eye height — sees the PV roof and the whole tech gable
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  const camBase = new THREE.Vector3(22.5, 6.2, 19.5);
  const look = new THREE.Vector3(2.6, 2.2, 0.2);

  // label anchors (world space): HTML chips from the page ([data-label]) are moved to these points every frame;
  // „below" puts the chip under its point (battery, grid) so neighbouring labels do not collide
  const pvAnchor = new THREE.Vector3(0.2, ROOF_T + 0.4, H_.L0 * 0.55);
  H_.roofFront.localToWorld(pvAnchor);
  // off = where the chip sits relative to its point, in px at a 600 px wide stage (scaled with the stage) — the tech
  // gable is narrow in this view, so its labels are pulled into free space and joined to their point by a hairline
  const ANCHORS = {
    pv: { at: pvAnchor, off: [0, -10] },
    inverter: { at: new THREE.Vector3(W / 2 + 0.22, Y_INV, zInv), off: [-70, -70] },
    battery: { at: new THREE.Vector3(W / 2 + 0.33, 1.1, zBat), off: [-40, 70] },
    hp: { at: new THREE.Vector3(W / 2 + 0.95, 0.75, zHp), off: [70, 60] },
    wallbox: { at: new THREE.Vector3(W / 2 + 0.16, 1.25, zWb), off: [60, -80] },
    grid: { at: new THREE.Vector3(W / 2 + 0.6, 0.03, PZ1 - 0.4), off: [-50, 40] },
    ac: { at: new THREE.Vector3(1.82, 1.65, D / 2), off: [0, 0] }, // room behind the window right of the door (Home explorer: Klimaanlage)
    ems: { at: new THREE.Vector3(W / 2 + 0.22, Y_INV + 0.55, zInv), off: [0, 0] }, // above the inverter (Home explorer: Energiemanagement, clear of the battery pin)
  };
  for (const [id, el] of Object.entries(labels)) if (ANCHORS[id]) ANCHORS[id].el = el;
  const v = new THREE.Vector3();
  // label layout per look (<html data-labels>): A „annot" = callouts in a right-hand column (text never on the house),
  // B „num" = numbered dots only, C „chip" = cards at fixed offsets. All lines start at the object's point.
  const setLine = (el, dx, dy) => {
    el.style.setProperty('--len', `${Math.hypot(dx, dy)}px`);
    el.style.setProperty('--ang', `${Math.atan2(dy, dx)}rad`);
  };
  const placeLabels = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    const mode = document.documentElement.dataset.labels || 'num';
    const pts = [];
    for (const a of Object.values(ANCHORS)) {
      if (!a.el) continue;
      v.copy(a.at).project(camera);
      a.x = ((v.x + 1) / 2) * w; a.y = ((1 - v.y) / 2) * h;
      a.el.style.transform = `translate(${a.x}px, ${a.y}px)`;
      if (mode === 'chip') {
        const k = Math.min(1.2, w / 600), dx = a.off[0] * k, dy = a.off[1] * k;
        a.el.style.setProperty('--dx', `${dx}px`);
        a.el.style.setProperty('--dy', `${dy}px`);
        setLine(a.el, dx, dy);
      } else if (mode === 'annot' && a.el.classList.contains('is-active')) pts.push(a);
    }
    if (mode !== 'annot') return;
    // column: texts right-aligned at the stage edge, never over the car (they go above or below it), ≥ gap px apart
    const edge = w - Math.max(16, w * 0.04), gap = 24;
    let top = Infinity, bottom = -Infinity;
    for (const c of carCorners) { v.copy(c).project(camera); const y = ((1 - v.y) / 2) * h; top = Math.min(top, y); bottom = Math.max(bottom, y); }
    const mid = (top + bottom) / 2;
    const above = [], below = [];
    for (const a of pts) (a.y < mid ? above : below).push(a);
    above.sort((p, q) => q.y - p.y);
    let limit = top - 12;
    for (const a of above) { a.ty = Math.min(a.y, limit); limit = a.ty - gap; }
    below.sort((p, q) => p.y - q.y);
    limit = bottom + 12;
    for (const a of below) { a.ty = Math.max(a.y, limit); limit = a.ty + gap; }
    for (const a of pts) {
      const ty = Math.min(h - 14, Math.max(14, a.ty));
      const tw = (a.tw ||= a.el.firstElementChild.offsetWidth);
      const tx = edge - tw; // text left edge
      a.el.style.setProperty('--tx', `${tx - a.x}px`);
      a.el.style.setProperty('--ty', `${ty - a.y}px`);
      setLine(a.el, tx - 10 - a.x, ty - a.y);
    }
  };
  camera.position.copy(camBase);
  camera.lookAt(look);

  // post-processing: ambient occlusion = the „Architekturmodell" look (three's GTAO: same result as n8ao, 74 kB gz lighter)
  // → SMAA (AO needs post-process AA) → tone mapping + sRGB
  const composer = new EffectComposer(renderer);
  const ao = new GTAOPass(scene, camera, 1, 1);
  ao.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1, thickness: 1.5, scale: 1.4, samples: 16 });
  ao.blendIntensity = 1;
  const smaa = new SMAAPass();
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(ao);
  composer.addPass(smaa);
  composer.addPass(new OutputPass());

  const cur = { ...STATES.high, sun: [...STATES.high.sun] };
  let target = STATES.high, gridOff = false;
  const col = new THREE.Color();
  const apply = (k) => {
    for (let i = 0; i < 3; i++) cur.sun[i] += (target.sun[i] - cur.sun[i]) * k;
    for (const key of ['sunI', 'hemiI', 'glow', 'env', 'exposure']) cur[key] += (target[key] - cur[key]) * k;
    sun.position.set(...cur.sun).add(sun.target.position);
    sun.intensity = cur.sunI;
    sun.color.lerp(col.set(target.sunColor), k);
    hemi.color.lerp(col.set(target.sky), k);
    hemi.groundColor.lerp(col.set(target.ground), k);
    hemi.intensity = cur.hemiI;
    scene.environmentIntensity = cur.env;
    M.glass.emissiveIntensity = cur.glow;
    M.lamp.emissiveIntensity = cur.glow * 1.2;
    porch.intensity = cur.glow * 2.2;
    renderer.toneMappingExposure = cur.exposure;
    for (const f of Object.values(flows)) f.mesh.material.opacity += (f.target - f.mesh.material.opacity) * k;
    gridMat.color.lerp(col.set(gridOff ? '#d8d1c6' : '#45474c'), k); // power cut: the grid duct fades out
  };
  apply(1);

  let raf = 0, visible = false, last = performance.now(), scrollT = 0;
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    apply(reducedMotion ? 1 : 1 - Math.exp(-dt * 2.2));
    if (!reducedMotion) {
      for (const f of Object.values(flows)) f.mesh.material.alphaMap.offset.x -= dt * 1.4;
      camera.position.set(camBase.x - scrollT * 2.5, camBase.y - scrollT * 0.8, camBase.z - scrollT * 3);
      camera.lookAt(look);
    }
    composer.render();
    placeLabels();
    raf = visible && !reducedMotion ? requestAnimationFrame(frame) : 0;
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.fov = w / h < 1.3 ? 30 * Math.min(1.7, 1.3 / (w / h)) : 30;
    camera.updateProjectionMatrix();
    kick();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  return {
    setVisible(v) { visible = v; if (v) kick(); },
    setScroll(t) { scrollT = t; },
    setState({ sun: s = 'high', flows: on = [], gridOff: off = false } = {}) {
      target = STATES[s] || STATES.high;
      gridOff = off;
      for (const [id, f] of Object.entries(flows)) f.target = on.includes(id) ? 1 : 0;
      kick();
    },
    setWalls(kind) { setWalls(kind); kick(); },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); pmrem.dispose(); },
  };
}
