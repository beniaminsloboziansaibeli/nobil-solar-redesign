// Light house — the symbolic SVG twin of the 3D house (src/js/three/house-scene.js). It is the poster while Three.js
// loads, the fallback without WebGL/JS and what slow connections see (user 2026-10-10: „arrange it logically, more
// symbolic, like EKD, seen from lower down — switchable in the constructor"). Same house, same order on the tech gable,
// same ducts, same numbered parts — simplified forms. Generated SVG, colours via classes → CSS tokens (.ill2 in
// components/illustration.css).
// One unit system: 12.5 units = 1 m (house 9.6 × 8.6 m like the 3D). x → length (gable at x = W), y → depth (front
// facade at y = D), z → up. 3D coordinates map as x = (x3 + 4.8)·k, y = (z3 + 4.3)·k (k = 12.5).
const f = (n) => +n.toFixed(1);
const RAD = Math.PI / 180;

/** Camera of each view: azimuth from the front facade towards the gable, elevation, distance in m (0 = parallel). */
export const VIEWS2 = {
  low: { name: 'Augenhöhe', az: 46, el: 9, dist: 30 }, // ✓ default: two-point perspective, near the 3D camera
  mid: { name: 'Leicht erhöht', az: 46, el: 19, dist: 32 },
  iso: { name: 'Iso von oben', az: 45, el: 35.26, dist: 0 }, // first symbolic version (parallel isometric)
};
export const VIEW2 = 'low';

// ---------- dimensions (from the 3D house) ----------
const k = 12.5;
const W = 9.6 * k, D = 8.6 * k, H = 3.15 * k, OV = 0.55 * k, SOCKEL = 0.35 * k;
const PITCH = (42 * Math.PI) / 180;
const RIDGE = H + (D / 2) * Math.tan(PITCH);
const EAVE = H - OV * Math.tan(PITCH);
const SILL = 0.9 * k, LINTEL = 2.4 * k;
const xs = (x3) => (x3 + 4.8) * k; // 3D x → svg x
const ys = (z3) => (z3 + 4.3) * k; // 3D z → svg y
const ASPECT = 1.25; // same frame as the 3D canvas (the stage keeps its size when 3D takes over)

// tech gable, front → back (as in 3D)
const yInv = ys(2.6), yHp = ys(0.35), yWb = ys(-1.65);
const yGD = yInv - 0.45 * k; // grid drop right beside the inverter + battery („hub")
const yH = yHp + 0.67 * k; // heat-pump line, just in front of the unit
const yHome = D - 0.45 * k, INVM = 2.02 * k; // house line: inverter mid-height → front corner
const TRAY = 2.05 * k, INV0 = 1.67 * k, INV1 = 2.37 * k, BAT1 = 1.41 * k;
const X = W + 0.5; // duct face on the gable
const gableTop = (y) => H + (D - y) * Math.tan(PITCH); // for y in the front half
// car beside the wallbox, nose to the street
const CX0 = W + 1.53 * k, CX1 = W + 3.37 * k, CY0 = ys(-2.75 - 2.37), CY1 = ys(-2.75 + 2.37);

/** Builds one view: { svg(on), markers, vb, at(x, y, z) → 'left:…%;top:…%' in svg units (for extra pins, e.g. Home explorer) }. */
function build(view) {
  const { az, el, dist } = VIEWS2[view];
  const sa = Math.sin(az * RAD), ca = Math.cos(az * RAD), se = Math.sin(el * RAD), ce = Math.cos(el * RAD);
  const G = 1.2; // scale (keeps stroke widths comparable between the views)
  const L = dist * k;
  const T = [W / 2 + 1.6 * k, D / 2, 1.6 * k]; // aim: house + tech gable
  const E = [T[0] + L * sa, T[1] + L * ca, T[2] + L * Math.tan(el * RAD)]; // eye (perspective views)
  // perspective = two-point (vertical picture plane): verticals stay vertical, like an architect's drawing
  const proj = (x, y, z) => {
    if (!L) return [(x * ca - y * sa) * G, ((x * sa + y * ca) * se - z * ce) * G];
    const vx = x - E[0], vy = y - E[1], vz = z - E[2];
    const s = (L / -(vx * sa + vy * ca)) * G;
    return [(vx * ca - vy * sa) * s, -vz * s];
  };
  // a face with normal n through point q faces the camera
  const sees = (n, q) => (L ? n[0] * (E[0] - q[0]) + n[1] * (E[1] - q[1]) + n[2] * (E[2] - q[2]) : n[0] * sa * ce + n[1] * ca * ce + n[2] * se) > 0;
  const far = (q) => (L ? -Math.hypot(E[0] - q[0], E[1] - q[1], E[2] - q[2]) : q[0] * sa * ce + q[1] * ca * ce + q[2] * se); // sort key, small = far

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const p = (x, y, z = 0) => {
    const [Xs, Ys] = proj(x, y, z);
    minX = Math.min(minX, Xs); maxX = Math.max(maxX, Xs); minY = Math.min(minY, Ys); maxY = Math.max(maxY, Ys);
    return [f(Xs), f(Ys)];
  };
  const pts = (list) => list.map((q) => p(...q).join(',')).join(' ');
  const poly = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
  const line = (list) => `M${list.map((q) => p(...q).join(' ')).join('L')}`;
  const path = (cls, list, extra = '') => `<path class="${cls}"${extra} d="${line(list)}"/>`;
  // faces of an axis-aligned box: +y „front", +x „side", top
  const box = (x0, y0, z0, x1, y1, z1, cls = ['top', 'front', 'side']) =>
    poly(cls[1], [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]) +
    poly(cls[2], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]) +
    poly(cls[0], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]);
  const onFront = (y, x0, x1, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  const onSide = (x, y0, y1, z0, z1) => [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]];
  // circle in a plane: 'x' (on a gable-facing face), 'z' (on the ground)
  const ring = (cls, [a, b, c], r, plane, n = 28) => poly(cls, Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2, u = r * Math.cos(t), v = r * Math.sin(t);
    return plane === 'x' ? [a, b + u, c + v] : [a + u, b + v, c];
  }));

  const parts = [];
  const add = (s) => parts.push(s);
  // wrap everything added since `from` in a group — lets pages show/hide one component (quiz: „Ihr System entsteht“)
  const group = (id, from) => parts.splice(from, parts.length - from, `<g data-part="${id}">${parts.slice(from).join('')}</g>`);

  // ---------- platform (abstract slab), drive, path, soft contact shadows ----------
  const PX0 = -1.4 * k, PX1 = W + 4.6 * k, PY0 = -1.6 * k, PY1 = D + 2.6 * k, PT = (L ? 0.4 : 0.6) * k;
  add(poly('plate-front', [[PX0, PY1, 0], [PX1, PY1, 0], [PX1, PY1, -PT], [PX0, PY1, -PT]]));
  add(poly('plate-side', [[PX1, PY0, 0], [PX1, PY1, 0], [PX1, PY1, -PT], [PX1, PY0, -PT]]));
  add(poly('plate', [[PX0, PY0, 0], [PX1, PY0, 0], [PX1, PY1, 0], [PX0, PY1, 0]]));
  add(poly('drive', [[W + 1.2 * k, PY0 + 0.4 * k, 0], [W + 4.0 * k, PY0 + 0.4 * k, 0], [W + 4.0 * k, PY1 - 0.4 * k, 0], [W + 1.2 * k, PY1 - 0.4 * k, 0]]));
  add(poly('slab', [[xs(-0.4) - 2, D, 0], [xs(0.7) + 2, D, 0], [xs(0.7) + 2, PY1, 0], [xs(-0.4) - 2, PY1, 0]]));
  add(poly('soft-shadow', [[0, D, 0], [W, D, 0], [W + 0.5 * k, D + 0.5 * k, 0], [0.3 * k, D + 0.5 * k, 0]]));
  add(poly('soft-shadow', [[W, 0, 0], [W, D, 0], [W + 0.5 * k, D + 0.5 * k, 0], [W + 0.5 * k, 0.3 * k, 0]]));
  add(poly('soft-shadow', [[CX0 - 0.1 * k, CY0 + 0.1 * k, 0], [CX1 + 0.3 * k, CY0 + 0.1 * k, 0], [CX1 + 0.3 * k, CY1 + 0.25 * k, 0], [CX0 - 0.1 * k, CY1 + 0.25 * k, 0]]));

  // ---------- house: one storey, Fachwerk as a few calm lines ----------
  add(poly('wall-front', [[0, D, 0], [W, D, 0], [W, D, H], [0, D, H]]));
  add(poly('wall-side', [[W, 0, 0], [W, D, 0], [W, D, H], [W, D / 2, RIDGE], [W, 0, H]]));
  add(poly('plinth', onFront(D, 0, W, 0, SOCKEL)) + poly('plinth-side', onSide(W, 0, D, 0, SOCKEL)));
  const OPEN = [[-4.05, 1.05, SILL, LINTEL], [-2.15, 1.05, SILL, LINTEL], [-0.4, 1.1, SOCKEL, LINTEL, 'door'], [1.35, 0.95, SILL, LINTEL], [2.75, 1.6, SOCKEL + 0.6, LINTEL]];
  // timber: rails at plinth, sill, head and eave + posts beside every opening (drawn first, windows sit on top)
  let timber = '';
  for (const z of [SOCKEL + 1, SILL - 0.6, LINTEL + 0.8, H - 1]) timber += line([[0, D, z], [W, D, z]]);
  for (const [x3, w3] of OPEN) for (const x of [xs(x3) - 1, xs(x3 + w3) + 1]) timber += line([[x, D, SOCKEL + 1], [x, D, H - 1]]);
  for (const x of [1, W - 1]) timber += line([[x, D, SOCKEL + 1], [x, D, H - 1]]);
  add(`<path class="timber" d="${timber}"/>`);
  for (const [x3, w3, z0, z1, door] of OPEN) {
    const x0 = xs(x3), x1 = xs(x3 + w3), g = 1.4;
    add(poly('win-frame', onFront(D, x0, x1, z0, z1)) + poly(door ? 'door' : 'glass', onFront(D + 0.01, x0 + g, x1 - g, z0 + (door ? 0 : g), z1 - g)));
  }
  // gable: rail + two posts in the triangle + the attic window
  {
    const yA = ys(-0.45), yB = ys(0.45), z0 = H + 1.05 * k, z1 = z0 + 1.05 * k;
    let t = line([[W, 2, H + 1], [W, D - 2, H + 1]]);
    for (const y of [yA - 1, yB + 1]) t += line([[W, y, H + 1], [W, y, RIDGE - Math.abs(y - D / 2) * Math.tan(PITCH) - 2]]);
    add(`<path class="timber" d="${t}"/>`);
    add(poly('win-frame-side', onSide(W, yA, yB, z0, z1)) + poly('glass-side', onSide(W + 0.01, yA + 1.4, yB - 1.4, z0 + 1.4, z1 - 1.4)));
  }

  // roof: front slope (faces +y), barge boards, fascia, ridge; a few calm tile rows
  const roofAt = (u, v, lift = 3) => [-OV + u * (W + 2 * OV), D + OV - v * (D / 2 + OV), EAVE + v * (D / 2 + OV) * Math.tan(PITCH) + lift];
  add(poly('roof-edge', [[W + OV, -OV, EAVE], [W + OV, D / 2, RIDGE], [W + OV, D / 2, RIDGE + 3], [W + OV, -OV, EAVE + 3]]));
  add(poly('roof-edge', [[W + OV, D / 2, RIDGE], [W + OV, D + OV, EAVE], [W + OV, D + OV, EAVE + 3], [W + OV, D / 2, RIDGE + 3]]));
  add(poly('roof', [roofAt(0, 0), roofAt(1, 0), roofAt(1, 1), roofAt(0, 1)]));
  let tiles = '';
  for (let i = 1; i < 7; i++) tiles += line([roofAt(0, i / 7), roofAt(1, i / 7)]);
  add(`<path class="tiles" d="${tiles}"/>`);
  add(poly('fascia', [[-OV, D + OV, EAVE], [W + OV, D + OV, EAVE], [W + OV, D + OV, EAVE + 3], [-OV, D + OV, EAVE + 3]]));
  add(poly('ridge', [[-OV, D / 2 - 1, RIDGE + 3], [W + OV, D / 2 - 1, RIDGE + 3], [W + OV, D / 2 + 2, RIDGE + 1.5], [-OV, D / 2 + 2, RIDGE + 1.5]]));

  // solar array: one calm field, 3 rows × 7 modules as thin seams (same count as 3D)
  const COLS = 7, ROWS = 3, u0 = 0.1, u1 = 0.94, v0 = 0.1, v1 = 0.9;
  const pv = (u, v) => roofAt(u0 + (u1 - u0) * u, v0 + (v1 - v0) * v, 4.5);
  let seams = '';
  for (let c = 1; c < COLS; c++) seams += line([pv(c / COLS, 0), pv(c / COLS, 1)]);
  for (let r = 1; r < ROWS; r++) seams += line([pv(0, r / ROWS), pv(1, r / ROWS)]);
  add(`<g class="pv" data-part="pv">${poly('module', [pv(0, 0), pv(1, 0), pv(1, 1), pv(0, 1)])}<path class="seams" d="${seams}"/></g>`);

  // ---------- ducts on the gable (graphite) + energy flows (orange, switched by module energyflow) ----------
  const DUCTS = {
    pv: [[X, yInv, gableTop(yInv) + 4.5], [X, yInv, INV1]], // from the edge of the array straight down the gable
    bat: [[X, yInv - 1.5, INV0], [X, yInv - 1.5, BAT1]],
    tray: [[X, yInv - 0.26 * k, TRAY], [X, yWb, TRAY]],
    grid: [[X, yGD, TRAY], [X, yGD, 0]],
    hp: [[X, yH, TRAY], [X, yH, 0.6 * k]],
    wb: [[X, yWb, TRAY], [X, yWb, 1.47 * k]],
    home: [[X, yInv + 0.3 * k, INVM], [X, yHome, INVM]], // along the gable to the front corner, into the house
  };
  // grid: from the house connection along the ground to the street edge of the plot (EKD: a line to the plate edge)
  const GX = W + 0.6 * k, ground = [[X, yGD, 0], [GX, yGD, 0], [GX, PY1, 0]];
  // heat pump: the line leaves the wall in front of the unit and enters its side (drawn after the unit)
  const hpIn = [[X, yH, 0.6 * k], [W + 0.72 * k, yH, 0.6 * k], [W + 0.72 * k, yHp + 0.55 * k, 0.6 * k]];
  const charge = [[W + 0.15 * k, yWb, 1.03 * k], [W + 0.4 * k, yWb + 0.1 * k, 0.1 * k], [W + 1.0 * k, yWb + 0.45 * k, 0.05 * k], [CX0, yWb + 0.8 * k, 0.8 * k]];
  add(poly('pit', [[W + 0.2, yGD - 3, 0.05], [W + 6, yGD - 3, 0.05], [W + 6, yGD + 3, 0.05], [W + 0.2, yGD + 3, 0.05]]));
  add(`<g class="ducts">${path('cable duct-grid', ground)}${Object.entries(DUCTS).map(([id, d]) => path(`duct${id === 'grid' ? ' duct-grid' : ''}`, d, ` data-duct="${id}"`)).join('')}${path('cable', charge, ' data-duct="wb"')}</g>`);
  const home = [...DUCTS.home, [W - 2, yHome, INVM]];
  const toTray = [[X, yInv, INV1], [X, yInv - 0.26 * k, INV1], [X, yInv - 0.26 * k, TRAY]];
  const FLOWS = {
    'pv-home': [...DUCTS.pv, [X, yInv, INVM], ...home],
    'pv-batt': [...DUCTS.pv, [X, yInv - 1.5, INV0], ...DUCTS.bat],
    'pv-car': [...DUCTS.pv, ...toTray, [X, yWb, TRAY], ...DUCTS.wb.slice(1), ...charge],
    'pv-grid': [...DUCTS.pv, ...toTray, [X, yGD, TRAY], ...ground],
    'batt-home': [[X, yInv - 1.5, BAT1], [X, yInv - 1.5, INV0], [X, yInv, INVM], ...home],
    'pv-hp': [...DUCTS.pv, ...toTray, ...DUCTS.hp],
  };
  const FRONT_FLOWS = { 'pv-hp': hpIn }; // parts of flows in front of a device
  const flowsAt = parts.length; // the flow paths go here: above the ducts, below the devices (they run into them)

  // ---------- devices on the gable (in front of the ducts) ----------
  let at0 = parts.length;
  add(box(W, yInv - 0.31 * k, 0, W + 0.3 * k, yInv + 0.31 * k, BAT1, ['bat-top', 'bat-front', 'bat-side'])); // battery
  add(poly('led-bar', onSide(W + 0.3 * k + 0.01, yInv - 0.12 * k, yInv + 0.12 * k, BAT1 - 0.14 * k, BAT1 - 0.11 * k)));
  group('battery', at0);
  at0 = parts.length;
  add(box(W, yInv - 0.25 * k, INV0, W + 0.2 * k, yInv + 0.25 * k, INV1, ['dev-top', 'dev-front', 'dev-side'])); // inverter
  add(poly('dev-screen', onSide(W + 0.2 * k + 0.01, yInv - 0.1 * k, yInv + 0.1 * k, INV1 - 0.32 * k, INV1 - 0.2 * k)));
  group('inverter', at0);
  at0 = parts.length;
  add(box(W, yWb - 0.15 * k, 1.03 * k, W + 0.13 * k, yWb + 0.15 * k, 1.47 * k, ['dev-top', 'wb-front', 'wb-side'])); // wallbox
  add(ring('led', [W + 0.13 * k + 0.02, yWb, 1.3 * k], 0.06 * k, 'x', 12));
  group('wallbox', at0);
  at0 = parts.length;
  // heat pump on its pad, fan to the drive (clear of every window)
  add(box(W + 0.35 * k, yHp - 0.7 * k, 0, W + 1.1 * k, yHp + 0.7 * k, 0.1 * k, ['pad-top', 'pad-front', 'pad-side']));
  add(box(W + 0.5 * k, yHp - 0.55 * k, 0.1 * k, W + 0.95 * k, yHp + 0.55 * k, 1.05 * k, ['hp-top', 'hp-front', 'hp-side']));
  add(ring('hp-fan', [W + 0.95 * k + 0.02, yHp + 0.12 * k, 0.58 * k], 0.33 * k, 'x') + ring('hp-hub', [W + 0.95 * k + 0.04, yHp + 0.12 * k, 0.58 * k], 0.07 * k, 'x', 12));
  add(path('duct', hpIn));
  group('heatpump', at0);
  const frontAt = parts.length;

  // ---------- car: one extruded side profile (white body, dark glass), wheels ----------
  const carAt = parts.length;
  {
    // side profile from the tail (0) to the nose (4.74 m): [y, z] in m
    const P = [[0.06, 0.3], [0, 0.62], [0.04, 0.98], [0.42, 1.47], [0.78, 1.6], [2.45, 1.62], [3.3, 1.06], [4.5, 0.88], [4.74, 0.62], [4.7, 0.3]];
    const GLASS = new Set([2, 3, 4, 5]); // strips 2→3 rear glass … 5→6 windscreen
    const q = ([y, z], x) => [x, CY0 + y * k, z * k];
    const cy = P.reduce((s, [y]) => s + y, 0) / P.length, cz = P.reduce((s, [, z]) => s + z, 0) / P.length;
    const strips = [];
    P.forEach((a, i) => {
      const b = P[(i + 1) % P.length];
      let n = [0, b[1] - a[1], -(b[0] - a[0])];
      if (n[1] * ((a[0] + b[0]) / 2 - cy) + n[2] * ((a[1] + b[1]) / 2 - cz) < 0) n = n.map((v) => -v);
      const mid = q([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], (CX0 + CX1) / 2);
      if (!sees(n, mid)) return;
      const cls = GLASS.has(i) ? 'car-glass' : n[2] > Math.hypot(n[1], n[2]) * 0.6 ? 'car-top' : 'car-front';
      strips.push([far(mid), poly(cls, [q(a, CX0), q(b, CX0), q(b, CX1), q(a, CX1)])]);
    });
    add(strips.sort((s1, s2) => s1[0] - s2[0]).map(([, s]) => s).join(''));
    add(poly('car-side', P.map((pt) => q(pt, CX1))));
    add(poly('car-glass', [[0.5, 1.02], [0.8, 1.44], [2.38, 1.47], [3.14, 1.07]].map((pt) => q(pt, CX1 + 0.01))));
    add(path('car-pillar', [q([1.9, 1.04], CX1 + 0.02), q([1.9, 1.47], CX1 + 0.02)]));
    // light bar on the nose
    const nose = (t, x) => q([4.5 + 0.24 * t, 0.88 - 0.26 * t], x);
    add(poly('car-light', [nose(0.2, CX0 + 0.2 * k), nose(0.2, CX1 - 0.2 * k), nose(0.45, CX1 - 0.2 * k), nose(0.45, CX0 + 0.2 * k)]));
    for (const wy of [0.86, 3.86]) add(ring('wheel', [CX1 + 0.02, CY0 + wy * k, 0.36 * k], 0.36 * k, 'x') + ring('rim', [CX1 + 0.04, CY0 + wy * k, 0.36 * k], 0.22 * k, 'x', 20));
  }

  group('car', carAt);

  // power cut: an orange break across the grid line on the ground
  const cutY = (yGD + PY1) / 2;
  add(path('cut', [[GX - 0.35 * k, cutY - 0.3 * k, 0], [GX + 0.35 * k, cutY + 0.3 * k, 0]]));

  // ---------- frame: fit, pad, keep the 3D canvas aspect (extra room goes to the sky) ----------
  const pad = 8;
  let w = maxX - minX + pad * 2, h = maxY - minY + pad * 2;
  if (w / h > ASPECT) h = w / ASPECT; else w = h * ASPECT;
  const vb = { x: f((minX + maxX) / 2 - w / 2), y: f(maxY + pad - h), w: f(w), h: f(h) };
  const at = (x, y, z = 0) => { const [Xs, Ys] = proj(x, y, z); return `left:${f(((Xs - vb.x) / vb.w) * 100)}%;top:${f(((Ys - vb.y) / vb.h) * 100)}%`; };

  // numbered markers (same parts + order as the 3D labels), placed so that the ones shown together never touch
  const markers = [
    ['pv', at(...pv(0.5, 0.5))],
    ['inverter', at(W + 0.2 * k, yInv, INV1 + 0.45 * k)], // above the inverter
    ['battery', at(W + 0.3 * k, yInv, 0.55 * k)], // on the battery
    ['hp', at(W + 0.95 * k, yHp, 0.58 * k)], // on the fan
    ['wallbox', at(W + 0.13 * k, yWb, 1.85 * k)], // above the wallbox
    ['grid', at(GX, PY1 - 0.15 * k, 0)], // where the grid line reaches the street edge
  ];
  const flows = (on, list) => Object.entries(list).map(([id, l]) => path(`flow ef-flow${on.includes(id) ? ' is-on' : ''}`, l, ` data-flow="${id}"`));
  const svg = (on = []) => `<svg class="ill2" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" aria-hidden="true">
${[...parts.slice(0, flowsAt), ...flows(on, FLOWS), ...parts.slice(flowsAt, frontAt), ...flows(on, FRONT_FLOWS), ...parts.slice(frontAt)].join('\n')}
</svg>`;
  return { svg, markers, vb, at };
}

/** All views: { low: { svg(on), markers, vb }, … }. */
export const HOUSE2 = Object.fromEntries(Object.keys(VIEWS2).map((v) => [v, build(v)]));
