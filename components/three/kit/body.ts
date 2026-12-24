import * as THREE from 'three';
import { HAND } from './hands';

/**
 * Smooth clothed bodies grown from distance fields, with skin weights.
 * Original work: no downloaded model, so nothing here needs a third-party licence.
 * 1 unit is 1 metre. The figure faces +Z; its left side is +X. All bones rest world-aligned.
 */

export type BoneName =
  | 'hips' | 'spine' | 'chest' | 'neck' | 'head'
  | 'upperArmL' | 'foreArmL' | 'handL' | 'fingersL'
  | 'upperArmR' | 'foreArmR' | 'handR' | 'fingersR'
  | 'middleL' | 'middleTipL' | 'middleR' | 'middleTipR'
  | 'fingerTipsL' | 'indexL' | 'indexTipL' | 'thumbL' | 'thumbTipL' | 'fingerTipsR' | 'indexR' | 'indexTipR' | 'thumbR' | 'thumbTipR'
  | 'thighL' | 'shinL' | 'footL' | 'thighR' | 'shinR' | 'footR';

type P = [number, number, number];
type Field = (x: number, y: number, z: number) => number;

const WRIST: P = [0.24, 0.888, 0.008];
/** A joint of the hand, `x`, `y`, `z` from the wrist of the left one. `along` goes on from there in a direction. */
const inHand = (side: 1 | -1, at: { x: number; y: number; z: number }, z = at.z, along?: { x: number; y: number; z: number }, by = 0): P =>
  [(WRIST[0] + at.x + (along?.x ?? 0) * by) * side, WRIST[1] + at.y + (along?.y ?? 0) * by, WRIST[2] + z + (along?.z ?? 0) * by];
const DOWN = { x: 0, y: -1, z: 0 };
const handJoints = (side: 1 | -1) => ({
  fingers: inHand(side, HAND.knuckle), tips: inHand(side, HAND.knuckle, 0, DOWN, HAND.inner),
  index: inHand(side, HAND.knuckle, HAND.fingers[0][0]), indexTip: inHand(side, HAND.knuckle, HAND.fingers[0][0], DOWN, HAND.inner),
  middle: inHand(side, HAND.knuckle, HAND.fingers[1][0]), middleTip: inHand(side, HAND.knuckle, HAND.fingers[1][0], DOWN, HAND.inner),
  thumb: inHand(side, HAND.thumb), thumbTip: inHand(side, HAND.thumb, HAND.thumb.z, HAND.thumbRest, HAND.thumbInner),
});
const [LEFT, RIGHT] = [handJoints(1), handJoints(-1)];

/** Rest joints for a 1.76 m adult. */
export const JOINT: Record<BoneName, P> = {
  hips: [0, 0.95, 0], spine: [0, 1.06, 0], chest: [0, 1.24, 0], neck: [0, 1.47, -0.012], head: [0, 1.555, -0.002],
  upperArmL: [0.183, 1.418, -0.01], foreArmL: [0.222, 1.142, -0.018], handL: WRIST, fingersL: LEFT.fingers,
  upperArmR: [-0.183, 1.418, -0.01], foreArmR: [-0.222, 1.142, -0.018], handR: [-WRIST[0], WRIST[1], WRIST[2]], fingersR: RIGHT.fingers,
  fingerTipsL: LEFT.tips, indexL: LEFT.index, indexTipL: LEFT.indexTip, thumbL: LEFT.thumb, thumbTipL: LEFT.thumbTip,
  fingerTipsR: RIGHT.tips, indexR: RIGHT.index, indexTipR: RIGHT.indexTip, thumbR: RIGHT.thumb, thumbTipR: RIGHT.thumbTip,
  middleL: LEFT.middle, middleTipL: LEFT.middleTip, middleR: RIGHT.middle, middleTipR: RIGHT.middleTip,
  thighL: [0.092, 0.92, 0], shinL: [0.099, 0.495, 0.006], footL: [0.105, 0.088, -0.022],
  thighR: [-0.092, 0.92, 0], shinR: [-0.099, 0.495, 0.006], footR: [-0.105, 0.088, -0.022],
};
export const PARENT: Record<BoneName, BoneName | null> = {
  hips: null, spine: 'hips', chest: 'spine', neck: 'chest', head: 'neck',
  upperArmL: 'chest', foreArmL: 'upperArmL', handL: 'foreArmL', fingersL: 'handL',
  upperArmR: 'chest', foreArmR: 'upperArmR', handR: 'foreArmR', fingersR: 'handR',
  fingerTipsL: 'fingersL', indexL: 'handL', indexTipL: 'indexL', thumbL: 'handL', thumbTipL: 'thumbL',
  fingerTipsR: 'fingersR', indexR: 'handR', indexTipR: 'indexR', thumbR: 'handR', thumbTipR: 'thumbR',
  middleL: 'handL', middleTipL: 'middleL', middleR: 'handR', middleTipR: 'middleR',
  thighL: 'hips', shinL: 'thighL', footL: 'shinL', thighR: 'hips', shinR: 'thighR', footR: 'shinR',
};
export const BONES = Object.keys(JOINT) as BoneName[];

/**
 * Sleeved tops are grown with the arms held away from the body. Grown with hanging arms, sleeve and
 * trunk become one piece of cloth, which stretches like a sheet when an arm goes up.
 */
export const OPEN_ARMS = 0.62;
/** Moves a rest point of an arm to where it is with open arms. */
const opened = (p: P, side: 1 | -1): P => {
  const [sx, sy] = [JOINT.upperArmL[0] * side, JOINT.upperArmL[1]];
  const [c, s] = [Math.cos(OPEN_ARMS), Math.sin(OPEN_ARMS) * side];
  const [x, y] = [p[0] - sx, p[1] - sy];
  return [sx + x * c - y * s, sy + x * s + y * c, p[2]];
};

/** Where each bone ends, for skin weights. */
const TIP: Partial<Record<BoneName, P>> = {
  hips: [0, 1.02, 0], spine: JOINT.chest, chest: [0, 1.43, 0], neck: JOINT.head, head: [0, 1.72, 0],
  upperArmL: JOINT.foreArmL, foreArmL: JOINT.handL, upperArmR: JOINT.foreArmR, foreArmR: JOINT.handR,
  thighL: JOINT.shinL, shinL: JOINT.footL, thighR: JOINT.shinR, shinR: JOINT.footR,
};
type Joints = Record<BoneName, P>;
const OPEN_JOINT: Joints = { ...JOINT };
const OPEN_TIP = { ...TIP };
for (const [s, side] of [['L', 1], ['R', -1]] as const) {
  for (const b of [`foreArm${s}`, `hand${s}`, `fingers${s}`] as BoneName[]) OPEN_JOINT[b] = opened(JOINT[b], side);
  OPEN_TIP[`upperArm${s}`] = OPEN_JOINT[`foreArm${s}`];
  OPEN_TIP[`foreArm${s}`] = OPEN_JOINT[`hand${s}`];
}

/* ---------- distance fields ---------- */

/** Math.hypot is many times slower, and this runs millions of times. */
const len3 = (a: number, b: number, c: number) => Math.sqrt(a * a + b * b + c * c);
const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
const union = (k: number, ...f: Field[]): Field => (x, y, z) => {
  let d = f[0](x, y, z);
  for (let i = 1; i < f.length; i++) d = smin(d, f[i](x, y, z), k);
  return d;
};
const cut = (f: Field, plane: Field): Field => (x, y, z) => Math.max(f(x, y, z), plane(x, y, z));
const ellipsoid = (c: P, r: P): Field => (x, y, z) => {
  const px = (x - c[0]) / r[0];
  const py = (y - c[1]) / r[1];
  const pz = (z - c[2]) / r[2];
  const k0 = len3(px, py, pz);
  const k1 = len3(px / r[0], py / r[1], pz / r[2]);
  return k1 < 1e-9 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1;
};
/** A limb: radius goes from ra to rb. `flat` squeezes it along z. */
const limb = (a: P, b: P, ra: number, rb: number, flat = 1): Field => {
  const d: P = [b[0] - a[0], b[1] - a[1], (b[2] - a[2]) / flat];
  const len2 = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
  return (x, y, z) => {
    const p: P = [x - a[0], y - a[1], (z - a[2]) / flat];
    const t = Math.max(0, Math.min(1, (p[0] * d[0] + p[1] * d[1] + p[2] * d[2]) / len2));
    return len3(p[0] - d[0] * t, p[1] - d[1] * t, p[2] - d[2] * t) - (ra + (rb - ra) * t);
  };
};
const mirror = (p: P): P => [-p[0], p[1], p[2]];
const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/* ---------- surface nets ---------- */

interface Surface { position: number[]; normal: number[]; index: number[] }

function polygonise(f: Field, min: P, max: P, cell: number): Surface {
  const n = [0, 1, 2].map((i) => Math.ceil((max[i] - min[i]) / cell) + 1);
  const at = (i: number, j: number, k: number) => i + n[0] * (j + n[1] * k);
  const v = new Float32Array(n[0] * n[1] * n[2]);
  // Blocks far from the surface get one value; only blocks near it are sampled point by point.
  const S = 4;
  const far = S * cell * 1.5;
  for (let bk = 0; bk < n[2]; bk += S) for (let bj = 0; bj < n[1]; bj += S) for (let bi = 0; bi < n[0]; bi += S) {
    const mid = f(min[0] + (bi + S / 2) * cell, min[1] + (bj + S / 2) * cell, min[2] + (bk + S / 2) * cell);
    const flat = Math.abs(mid) > far;
    for (let k = bk; k < Math.min(bk + S, n[2]); k++) for (let j = bj; j < Math.min(bj + S, n[1]); j++) for (let i = bi; i < Math.min(bi + S, n[0]); i++) {
      v[at(i, j, k)] = flat ? mid : f(min[0] + i * cell, min[1] + j * cell, min[2] + k * cell);
    }
  }
  const vert = new Int32Array(v.length).fill(-1);
  const out: Surface = { position: [], normal: [], index: [] };
  const e = cell * 0.35;
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    const o = at(i, j, k);
    const inside = v[o] < 0;
    const row = n[0];
    const slab = n[0] * n[1];
    if (
      inside === v[o + 1] < 0 && inside === v[o + row] < 0 && inside === v[o + row + 1] < 0 &&
      inside === v[o + slab] < 0 && inside === v[o + slab + 1] < 0 && inside === v[o + slab + row] < 0 && inside === v[o + slab + row + 1] < 0
    ) continue;
    let sx = 0, sy = 0, sz = 0, hits = 0;
    const c = [0, 1, 2, 3, 4, 5, 6, 7].map((q) => v[at(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))]);
    for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) {
      if (a & bit) continue;
      const b = a | bit;
      if (c[a] < 0 === c[b] < 0) continue;
      const t = c[a] / (c[a] - c[b]);
      sx += (a & 1) + (bit === 1 ? t : 0);
      sy += ((a >> 1) & 1) + (bit === 2 ? t : 0);
      sz += (a >> 2) + (bit === 4 ? t : 0);
      hits++;
    }
    if (!hits) continue;
    const x = min[0] + (i + sx / hits) * cell;
    const y = min[1] + (j + sy / hits) * cell;
    const z = min[2] + (k + sz / hits) * cell;
    vert[at(i, j, k)] = out.position.length / 3;
    out.position.push(x, y, z);
    const g: P = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)];
    const l = len3(g[0], g[1], g[2]) || 1;
    out.normal.push(g[0] / l, g[1] / l, g[2] / l);
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (flip) out.index.push(a, c, b, a, d, c);
    else out.index.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const s = v[at(i, j, k)] < 0;
    if (s !== v[at(i + 1, j, k)] < 0) quad(vert[at(i, j - 1, k - 1)], vert[at(i, j, k - 1)], vert[at(i, j, k)], vert[at(i, j - 1, k)], !s);
    if (s !== v[at(i, j + 1, k)] < 0) quad(vert[at(i - 1, j, k - 1)], vert[at(i - 1, j, k)], vert[at(i, j, k)], vert[at(i, j, k - 1)], !s);
    if (s !== v[at(i, j, k + 1)] < 0) quad(vert[at(i - 1, j - 1, k)], vert[at(i, j - 1, k)], vert[at(i, j, k)], vert[at(i - 1, j, k)], !s);
  }
  return out;
}

/** A flat cut through a garment: the cloth ends where `normal · p` is greater than `at`. */
interface Seam { normal: P; at: number; near?: (p: P) => boolean }

/**
 * Where cloth is cut, the grid leaves a ragged edge, because the edge runs between its points.
 * This moves the points next to a cut onto the line in which the cloth and the cut meet.
 */
function crisp(s: Surface, cloth: Field, seams: Seam[], cell: number): Surface {
  const e = cell * 0.35;
  for (let i = 0; i < s.position.length; i += 3) {
    const p: P = [s.position[i], s.position[i + 1], s.position[i + 2]];
    for (const { normal: n, at, near } of seams) {
      const past = () => p[0] * n[0] + p[1] * n[1] + p[2] * n[2] - at;
      if (Math.abs(past()) > cell * 0.62 || (near && !near(p))) continue;
      const rim = cloth(...p) > -cell * 0.8;
      let out: P = n;
      for (let k = 0; k < (rim ? 5 : 1); k++) {
        const d = past();
        for (const a of [0, 1, 2]) p[a] -= d * n[a];
        if (!rim) break;
        const g: P = [cloth(p[0] + e, p[1], p[2]) - cloth(p[0] - e, p[1], p[2]), cloth(p[0], p[1] + e, p[2]) - cloth(p[0], p[1] - e, p[2]), cloth(p[0], p[1], p[2] + e) - cloth(p[0], p[1], p[2] - e)];
        // Along the cut only, so that the point stays on it.
        const across = g[0] * n[0] + g[1] * n[1] + g[2] * n[2];
        const flat: P = [g[0] - across * n[0], g[1] - across * n[1], g[2] - across * n[2]];
        const l = len3(...flat) || 1;
        const step = (cloth(...p) * 2 * e) / l;
        for (const a of [0, 1, 2]) p[a] -= (THREE.MathUtils.clamp(step, -cell, cell) * flat[a]) / l;
        out = [flat[0] / l, flat[1] / l, flat[2] / l];
      }
      for (const a of [0, 1, 2]) {
        s.position[i + a] = p[a];
        s.normal[i + a] = out[a];
      }
      break;
    }
  }
  return s;
}

/* ---------- skinning ---------- */

function segmentDistance(p: P, a: P, b: P) {
  const d: P = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1e-9;
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1] + (p[2] - a[2]) * d[2]) / l));
  return len3(p[0] - a[0] - d[0] * t, p[1] - a[1] - d[1] * t, p[2] - a[2] - d[2] * t);
}

/** Bones that may move a point, with the share of each group. Shares blend garments without tearing them. */
type Pull = [BoneName[], number][];

function skin(s: Surface, bones: BoneName[] | ((p: P) => Pull), sharp: number, joint: Joints = JOINT, tip = TIP): THREE.BufferGeometry {
  const count = s.position.length / 3;
  const idx = new Uint16Array(count * 4);
  const wgt = new Float32Array(count * 4);
  const sum = new Float64Array(BONES.length);
  const order = Object.fromEntries(BONES.map((b, i) => [b, i])) as Record<BoneName, number>;
  for (let i = 0; i < count; i++) {
    const p: P = [s.position[i * 3], s.position[i * 3 + 1], s.position[i * 3 + 2]];
    sum.fill(0);
    for (const [group, share] of typeof bones === 'function' ? bones(p) : ([[bones, 1]] as Pull)) {
      if (share <= 0) continue;
      const w = group.map((b) => 1 / (segmentDistance(p, joint[b], tip[b] ?? joint[b]) ** sharp + 1e-7));
      const all = w.reduce((x, y) => x + y, 0);
      group.forEach((b, k) => (sum[order[b]] += (share * w[k]) / all));
    }
    let total = 0;
    for (let k = 0; k < 4; k++) {
      let best = 0;
      for (let b = 1; b < sum.length; b++) if (sum[b] > sum[best]) best = b;
      idx[i * 4 + k] = best;
      wgt[i * 4 + k] = Math.max(0, sum[best]);
      total += Math.max(0, sum[best]);
      sum[best] = -1;
    }
    for (let k = 0; k < 4; k++) wgt[i * 4 + k] /= total;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(s.position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(s.normal, 3));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(idx, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(wgt, 4));
  g.setIndex(s.index);
  return g;
}

/** The same surface pushed outwards, for the ink outline. */
export function inflate(g: THREE.BufferGeometry, by: number): THREE.BufferGeometry {
  const out = g.clone();
  const p = out.attributes.position;
  const n = out.attributes.normal;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * by, p.getY(i) + n.getY(i) * by, p.getZ(i) + n.getZ(i) * by);
  return out;
}

/**
 * Growing a surface takes a few milliseconds, so every shape is grown once and shared.
 * Disposing a shared geometry only frees its copy on the graphics card; it is sent again when needed.
 */
const grown = new Map<string, THREE.BufferGeometry>();
export function shared(key: string, grow: () => THREE.BufferGeometry): THREE.BufferGeometry {
  let g = grown.get(key);
  if (!g) grown.set(key, (g = grow()));
  return g;
}

/* ---------- garments ---------- */

export type TopCut = 'shirt' | 'jacket' | 'coat';
export type HairCut = 'short' | 'long' | 'bun' | 'none';

/** Lowest point of the neck opening of a vest, and the point where the lapels of a coat meet. */
const VEST_NECK = 1.446;
/** Distance from the middle of the neck, looked at from above. */
const fromNeck = (x: number, z: number) => Math.hypot(x, z + 0.014);
const LAPEL = 1.255;
const TRUNK: BoneName[] = ['chest', 'spine', 'hips'];

/** The trunk of a top without its sleeves. Cloth hangs straight down from the hips; otherwise the hem would close like a drop. */
const trunkField = (loose: number): Field[] => [
  ellipsoid([0, 1.3, 0.004], [0.172 + loose, 0.2, 0.116 + loose]),
  ellipsoid([0, 1.1, 0.006], [0.147 + loose, 0.19, 0.104 + loose]),
  ellipsoid([0, 0.96, 0], [0.163 + loose, 0.14, 0.12 + loose]),
  // Shoulders fall from the neck to the arms.
  limb([0, 1.436, -0.014], [-0.142, 1.4, -0.012], 0.064 + loose, 0.05 + loose),
  limb([0, 1.436, -0.014], [0.142, 1.4, -0.012], 0.064 + loose, 0.05 + loose),
  limb([0, 1.42, -0.014], [0, 1.492, -0.014], 0.082, 0.06),
];
const looseness = (kind: TopCut) => (kind === 'shirt' ? 0 : kind === 'jacket' ? 0.006 : 0.008);

/**
 * The side of the trunk under the arm, moved by the trunk alone. Between trunk and sleeve the cloth folds when an arm
 * hangs or reaches forward, and a fold can open. This closed piece lies in the same surface and shows cloth there.
 * Without a vest it also covers the shoulder up to the arm, so that a raised arm leaves no dent beside the neck.
 */
export function flankGeometry(kind: TopCut, under = false): THREE.BufferGeometry {
  const body = union(0.06, ...trunkField(looseness(kind)));
  const all: Field = (x, y, z) => {
    const rim = Math.max(1.17 - y, under ? y - 1.4 : Math.min(y - 1.4, Math.max(y - 1.47, 0.1 - Math.abs(x))));
    // Towards its cut rim it sinks under the cloth, so the rim draws no line.
    return Math.max(body(x, y, z) + 0.016 * THREE.MathUtils.smoothstep(rim, -0.03, 0), rim);
  };
  return skin(polygonise(all, [-0.23, 1.14, -0.17], [0.23, 1.5, 0.17], 0.0125), TRUNK, 5);
}

/** Raised pieces that lie on a coat or a vest: the lapels and the collar, and the lines of front edge, buttons and pockets. */
export type Trim = 'coat lapels' | 'coat rims' | 'coat shirt' | 'coat lines' | 'vest lines';

/** `under` is for a top that is worn below a vest. */
export function topGeometry(kind: TopCut | 'vest' | Trim, under = false): THREE.BufferGeometry {
  const vest = kind === 'vest' || kind === 'vest lines';
  const coat = kind === 'coat' || kind === 'coat lapels' || kind === 'coat lines' || kind === 'coat shirt' || kind === 'coat rims';
  const loose = kind === 'shirt' ? 0 : kind === 'jacket' ? 0.006 : vest ? 0.017 : 0.008;
  const hem = coat ? 0.6 : kind === 'jacket' ? 0.86 : vest ? 0.9 : 0.93;
  const sleeve = (m: (p: P) => P): Field => {
    const { upperArmL, foreArmL, handL } = OPEN_JOINT;
    const wrist = lerp(foreArmL, handL, 1.1);
    return union(0.02, limb(m([upperArmL[0] - 0.004, upperArmL[1] - 0.01, upperArmL[2]]), m(foreArmL), 0.05 + loose, 0.045 + loose), limb(m(foreArmL), m(wrist), 0.045 + loose, 0.0285 + loose * 0.5));
  };
  const id = (p: P): P => p;
  const parts = trunkField(loose);
  const left = sleeve(id);
  const rightArm = sleeve(mirror);
  // The lower edge stands clear of the trousers. Two surfaces that lie in one another would show a ragged line.
  if (kind === 'shirt') parts.push(limb([0, 1.03, -0.002], [0, 0.88, -0.01], 0.158, 0.186, 0.7));
  if (kind === 'jacket' || vest) parts.push(limb([0, 1.0, -0.012], [0, 0.8, -0.018], 0.15 + loose, (kind === 'jacket' ? 0.172 : 0.155) + loose, 0.8));
  if (coat) parts.push(limb([0, 0.95, 0], [0, 0.6, 0], 0.168, 0.205, 0.78));
  const body = union(0.06, ...parts);
  const below: Seam = { normal: [0, -1, 0], at: -hem };
  // Cloth is assigned by garment part, not by distance alone.
  const drape = (p: P): Pull => {
    const s = p[0] > 0 ? 'L' : 'R';
    // Around the armhole of a vest, vest and top both stay on the trunk, up to the shoulder. Pulled along by the arm,
    // the edge would tear open under the armpit, and one of the two would come through the other.
    const soft = under || vest ? THREE.MathUtils.smoothstep(p[1], 1.37, 1.42) : 1;
    const arm = THREE.MathUtils.smoothstep(body(...p) - (s === 'L' ? left : rightArm)(...p), THREE.MathUtils.lerp(-0.004, -0.022, soft), THREE.MathUtils.lerp(0.006, 0.03, soft)) * (vest ? soft : 1);
    const high = THREE.MathUtils.smoothstep(p[1], 1.27, 1.4);
    const near = Math.min(0.5, soft * high * THREE.MathUtils.smoothstep(Math.abs(p[0]), 0.08, 0.2) * 0.6);
    // Cloth on top of the shoulder stays on the trunk. Turned with an arm that reaches forward, it would stand out behind the shoulder as a lump.
    const joint = OPEN_JOINT[`upperArm${s}`];
    const elbow = OPEN_JOINT[`foreArm${s}`];
    const along = ((p[0] - joint[0]) * (elbow[0] - joint[0]) + (p[1] - joint[1]) * (elbow[1] - joint[1])) / Math.hypot(elbow[0] - joint[0], elbow[1] - joint[1]);
    const limbShare = Math.max(arm, near) * (under || vest ? THREE.MathUtils.smoothstep(along, -0.035, 0.055) : 1);
    // The skirt of a coat passes over from the trunk to both legs without a step.
    const skirt = coat ? 1 - THREE.MathUtils.smoothstep(p[1], 0.8, 1.0) : 0;
    return [[TRUNK, (1 - limbShare) * (1 - skirt)], [['hips', 'thighL', 'thighR'], (1 - limbShare) * skirt], [[`upperArm${s}`, `foreArm${s}`], limbShare]];
  };
  if (kind === 'vest') {
    // Without sleeves: cut around each open arm. It moves with the same bones as the top below, so that never comes through.
    // Above the shoulder the opening runs straight up, so no tip of cloth stands off there.
    const hole = (s: number): Field => union(0.03, limb([0.226 * s, 1.41, -0.01], [0.5 * s, 1.115, -0.01], 0.088, 0.1, 1.05), limb([0.246 * s, 1.56, -0.01], [0.236 * s, 1.41, -0.01], 0.096, 0.092, 1.5));
    // The opening ends close to the neck. A deep one shows a large piece of the top, and on somebody who leans forward that looks like a hood.
    const neck: Field = (x, y, z) => Math.min(Math.max(VEST_NECK + Math.abs(x) * 1.1 - y, 0.02 - z), Math.max(fromNeck(x, z) - 0.069, 1.43 - y));
    const holes = [hole(1), hole(-1)];
    // Only the shoulders cover a part of the arms. Lower down a rest of sleeve would stand off as a lip.
    const cap = (arm: Field) => cut(arm, (_x, y) => 1.37 - y);
    // Rounded seams: a hard cut across the grid would come out jagged.
    const whole = union(0.02, body, cap(left), cap(rightArm));
    const cloth: Field = (x, y, z) => {
      const away = Math.max(-Math.min(holes[0](x, y, z), holes[1](x, y, z)), -neck(x, y, z), y - 1.498);
      return Math.max(-smin(-whole(x, y, z), -away, 0.016), hem - y);
    };
    return skin(crisp(polygonise(cloth, [-0.28, hem - 0.03, -0.2], [0.28, 1.51, 0.2], 0.0092), whole, [below], 0.0092), drape, 5, OPEN_JOINT, OPEN_TIP);
  }
  if (kind === 'coat lapels' || kind === 'coat lines' || kind === 'coat shirt' || kind === 'coat rims' || kind === 'vest lines') {
    // Thin pieces of the same cloth shape, so they lie on it and move with it.
    const worn = vest ? body : union(0.035, body, left, rightArm);
    const lift = (by: number, area: Field): Field => (x, y, z) => {
      const d = worn(x, y, z);
      return Math.max(d - by, -0.012 - d, area(x, y, z));
    };
    const front = (f: Field): Field => (x, y, z) => Math.max(f(x, y, z), 0.02 - z);
    const line = (a: [number, number], b: [number, number], r: number): Field => front((x, y) => limb([a[0], a[1], 0], [b[0], b[1], 0], r, r)(x, y, 0));
    const dots = (x0: number, r: number, ...at: number[]): Field => front((x, y) => Math.min(...at.map((b) => Math.hypot(x - x0, y - b) - r)));
    // Half the width of the opening of a coat, from the closing up to the neck.
    const open = (y: number) => 0.004 + 0.05 * Math.min(1, (y - LAPEL) / (1.43 - LAPEL));
    if (kind === 'coat shirt') {
      // The shirt in the opening, and around the neck.
      const chest: Field = front((x, y) => Math.max(Math.abs(x) - open(y) - 0.006, LAPEL - y));
      const round: Field = (x, y, z) => Math.max(fromNeck(x, z) - 0.08, 1.43 - y);
      return skin(polygonise(lift(0.0055, (x, y, z) => Math.max(Math.min(chest(x, y, z), round(x, y, z)), y - 1.497)), [-0.12, LAPEL - 0.02, -0.12], [0.12, 1.52, 0.17], 0.006), drape, 5, OPEN_JOINT, OPEN_TIP);
    }
    if (kind === 'coat lapels' || kind === 'coat rims') {
      // Each lapel runs from the closing up to the collar, which lies around the neck. A notch divides them.
      const lapel: Field = front((x, y) => {
        const side = Math.abs(x);
        const outer = open(y) + 0.012 + 0.05 * Math.min(1, ((y - LAPEL) / (1.43 - LAPEL)) * 1.15);
        const notch = 0.0045 - Math.abs(y - 1.4 + (side - 0.08) * 0.5);
        return Math.max(open(y) - side, side - outer, LAPEL - y, y - 1.45, Math.min(notch, side - 0.075));
      });
      const collar: Field = (x, y, z) => Math.max(1.45 - y, y - 1.496, 0.076 - fromNeck(x, z), fromNeck(x, z) - 0.112, z > 0 ? open(y) - Math.abs(x) : -1);
      const shape: Field = (x, y, z) => Math.min(lapel(x, y, z), collar(x, y, z));
      // White cloth on white cloth is only seen by its edge, so the edge is a piece of its own.
      const rim: Field = (x, y, z) => Math.max(shape(x, y, z) - 0.0062, -shape(x, y, z), y - 1.482);
      const piece = kind === 'coat rims' ? lift(0.0095, rim) : lift(0.0105, shape);
      return skin(polygonise(piece, [-0.16, LAPEL - 0.02, -0.15], [0.16, 1.52, 0.19], kind === 'coat rims' ? 0.0042 : 0.0055), drape, 5, OPEN_JOINT, OPEN_TIP);
    }
    const all = kind === 'coat lines'
      ? union(0.001, lift(0.0075, line([0, hem + 0.012], [0, LAPEL], 0.0042)), lift(0.012, dots(0.034, 0.0125, 1.2, 1.07, 0.94)), ...[1, -1].map((s) => lift(0.0075, line([0.075 * s, 0.93], [0.135 * s, 0.93], 0.005))), lift(0.0075, line([0.075, 1.275], [0.118, 1.275], 0.0045)))
      : union(0.001, lift(0.0075, line([0, hem + 0.012], [0, VEST_NECK + 0.004], 0.0052)), lift(0.0125, line([0, VEST_NECK - 0.012], [0, VEST_NECK - 0.03], 0.0075)), ...[1, -1].map((s) => lift(0.0075, line([0.06 * s, 1.03], [0.112 * s, 1.0], 0.0042))));
    return skin(polygonise(all, [-0.16, hem - 0.01, 0.0], [0.16, 1.48, 0.21], 0.0045), drape, 5, OPEN_JOINT, OPEN_TIP);
  }
  // The field below the hem and above the collar is cut flat, and so is each sleeve, under the band of `cuffGeometry`.
  const cuff = (side: 1 | -1): Seam => {
    const [elbow, hand] = [OPEN_JOINT[side === 1 ? 'foreArmL' : 'foreArmR'], OPEN_JOINT[side === 1 ? 'handL' : 'handR']];
    const d: P = [hand[0] - elbow[0], hand[1] - elbow[1], hand[2] - elbow[2]];
    const l = len3(...d);
    const normal: P = [d[0] / l, d[1] / l, d[2] / l];
    const end = lerp(elbow, hand, 0.93);
    return { normal, at: normal[0] * end[0] + normal[1] * end[1] + normal[2] * end[2], near: (p) => p[0] * side > 0.3 };
  };
  const cuffs = [cuff(1), cuff(-1)];
  const cloth = union(under ? 0.014 : 0.035, body, left, rightArm);
  const ends: Field = (x, y, z) => {
    const { normal: n, at } = cuffs[x > 0 ? 0 : 1];
    return Math.max(hem - y, y - 1.492, Math.abs(x) > 0.3 ? x * n[0] + y * n[1] + z * n[2] - at : -1);
  };
  return skin(crisp(polygonise(cut(cloth, ends), [-0.62, hem - 0.03, -0.2], [0.62, 1.54, 0.2], 0.0195), cloth, [below, ...cuffs], 0.0195), drape, 5, OPEN_JOINT, OPEN_TIP);
}

export function trouserGeometry(): THREE.BufferGeometry {
  const leg = (m: (p: P) => P): Field =>
    union(0.03, limb(m(JOINT.thighL), m(JOINT.shinL), 0.086, 0.058), limb(m(JOINT.shinL), m([0.105, 0.05, -0.022]), 0.058, 0.058), ellipsoid(m([0.1, 0.36, -0.02]), [0.052, 0.12, 0.054]));
  const all = cut(union(0.03, union(0.05, ellipsoid([0, 0.955, -0.004], [0.155, 0.12, 0.112]), ellipsoid([0, 0.9, -0.03], [0.15, 0.085, 0.1])), leg((p) => p), leg(mirror)), (_x, y) => Math.max(0.062 - y, y - 1.03));
  // Under the top the trousers are a little narrower, so they never come through its lower edge.
  const worn: Field = (x, y, z) => all(x, y, z) + 0.016 * THREE.MathUtils.smoothstep(y, 0.865, 0.925);
  return skin(polygonise(worn, [-0.22, 0.01, -0.17], [0.22, 1.06, 0.16], 0.0205), (p) => {
    // The waist belongs to the hips alone. Moved along by a thigh, it would come out below the top when somebody bends.
    const waist = THREE.MathUtils.smoothstep(p[1], 0.8, 0.905);
    return [[['hips'], waist], [p[0] > 0 ? ['hips', 'thighL', 'shinL'] : ['hips', 'thighR', 'shinR'], 1 - waist]];
  }, 5);
}

export function shoeGeometry(side: 1 | -1, part: 'upper' | 'sole'): THREE.BufferGeometry {
  const m = (p: P): P => [p[0] * side, p[1], p[2]];
  const last = union(0.03, limb(m([0.105, 0.042, -0.05]), m([0.112, 0.036, 0.115]), 0.038, 0.037), limb(m([0.105, 0.05, -0.028]), m([0.105, 0.115, -0.024]), 0.043, 0.047), ellipsoid(m([0.109, 0.035, 0.075]), [0.047, 0.036, 0.075]));
  const lo: P = [Math.min(0.03 * side, 0.18 * side), -0.012, -0.12];
  const hi: P = [Math.max(0.03 * side, 0.18 * side), 0.16, 0.18];
  const bone: BoneName[] = [side === 1 ? 'footL' : 'footR'];
  return part === 'upper'
    ? skin(polygonise(cut(last, (_x, y) => Math.max(0.016 - y, y - 0.128)), lo, hi, 0.0115), bone, 2)
    : skin(polygonise(cut((x, y, z) => last(x, Math.max(y, 0.022), z) - 0.004, (_x, y) => Math.max(-y, y - 0.02)), lo, hi, 0.0095), bone, 2);
}

const headField = ((): Field => {
  const face = union(
    0.028,
    ellipsoid([0, 1.665, -0.012], [0.077, 0.094, 0.096]),
    ellipsoid([0, 1.625, 0.03], [0.06, 0.068, 0.058]),
    limb([0, 1.59, 0.046], [0, 1.566, 0.056], 0.036, 0.026),
    limb([0.04, 1.6, 0.01], [0.018, 1.572, 0.046], 0.026, 0.022),
    limb([-0.04, 1.6, 0.01], [-0.018, 1.572, 0.046], 0.026, 0.022)
  );
  const detailed = union(
    0.011,
    face,
    limb([0, 1.652, 0.083], [0, 1.622, 0.1], 0.009, 0.0125),
    ellipsoid([0.078, 1.637, -0.012], [0.011, 0.028, 0.018]),
    ellipsoid([-0.078, 1.637, -0.012], [0.011, 0.028, 0.018]),
    limb([-0.022, 1.588, 0.079], [0.022, 1.588, 0.079], 0.008, 0.008)
  );
  const sockets = union(0.004, ellipsoid([0.031, 1.648, 0.094], [0.018, 0.012, 0.016]), ellipsoid([-0.031, 1.648, 0.094], [0.018, 0.012, 0.016]));
  const carved: Field = (x, y, z) => -smin(-detailed(x, y, z), sockets(x, y, z), 0.012);
  return carved;
})();

/** How far forward the skin of the face lies at a height and distance from the middle. Eyes, brows and mouth sit on it. */
export function faceDepth(x: number, y: number): number {
  let [inside, outside] = [0, 0.16];
  for (let i = 0; i < 18; i++) {
    const m = (inside + outside) / 2;
    if (headField(x, y, m) < 0) inside = m;
    else outside = m;
  }
  return inside;
}

export function headGeometry(): THREE.BufferGeometry {
  const all = union(0.03, headField, limb([0, 1.44, -0.016], [0, 1.57, -0.012], 0.054, 0.05));
  const g = skin(polygonise(all, [-0.11, 1.4, -0.13], [0.11, 1.78, 0.135], 0.0082), ['head', 'neck', 'chest'], 6);
  return ownHead(g);
}

/** The face belongs to the head alone. A small pull of the neck would lift the skin over the eyes. */
function ownHead(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const { position: p, skinIndex: idx, skinWeight: w } = g.attributes;
  const head = BONES.indexOf('head');
  for (let i = 0; i < p.count; i++) {
    const k = THREE.MathUtils.smoothstep(p.getY(i), 1.545, 1.59);
    for (let s = 0; s < 4; s++) {
      const own = idx.getComponent(i, s) === head;
      w.setComponent(i, s, w.getComponent(i, s) * (1 - k) + (own ? k : 0));
    }
  }
  return g;
}

export function hairGeometry(cutName: Exclude<HairCut, 'none'>): THREE.BufferGeometry {
  const cap = ellipsoid([0, 1.676, -0.013], [0.088, 0.101, 0.108]);
  // The hair goes on down the back of the head to the nape.
  const extra: Field[] = [limb([0, 1.665, -0.05], [0, 1.566, -0.046], 0.068, 0.05, 0.85)];
  if (cutName === 'long') extra.push(limb([0, 1.64, -0.07], [0, 1.47, -0.075], 0.075, 0.055, 0.6));
  if (cutName === 'bun') extra.push(ellipsoid([0, 1.786, -0.062], [0.046, 0.043, 0.045]));
  const mass = union(0.03, cap, ...extra);
  // Keep the face, ears and neck clear.
  const free: Field = (x, y, z) => {
    const hairline = 1.7 + Math.abs(x) * 0.25;
    const face = Math.max(y - hairline, 0.028 - z);
    const ear = Math.max(y - 1.672, -0.022 - z);
    const nape = (cutName === 'long' ? 1.45 : 1.545) - y;
    return Math.max(-face, -ear, nape);
  };
  return skin(polygonise(cut(mass, free), [-0.115, 1.4, -0.19], [0.115, 1.85, 0.12], 0.0095), ['head'], 2);
}

/**
 * The ends of upper arm and forearm at the elbow, each moved by its own bone alone. Plain skinning lets a strongly bent
 * sleeve collapse; these two keep its thickness and form a real corner. Hidden inside the sleeve while the arm is straight.
 */
export function elbowGeometry(side: 1 | -1, kind: TopCut, part: 'upper' | 'fore'): THREE.BufferGeometry {
  const loose = looseness(kind);
  const S = side === 1 ? 'L' : 'R';
  const elbow = OPEN_JOINT[`foreArm${S}`];
  // The upper piece runs up into the shoulder, so the arm stays one line and no gap opens in the armpit.
  const to = lerp(elbow, OPEN_JOINT[part === 'upper' ? `upperArm${S}` : `hand${S}`], part === 'upper' ? 0.82 : 0.5);
  const [r0, r1] = [0.0415 + loose, (part === 'upper' ? 0.0475 : 0.036) + loose];
  const lo = elbow.map((v, i) => Math.min(v, to[i]) - 0.07) as P;
  const hi = elbow.map((v, i) => Math.max(v, to[i]) + 0.07) as P;
  return skin(polygonise(limb(elbow, to, r0, r1), lo, hi, 0.0115), [part === 'upper' ? `upperArm${S}` : `foreArm${S}`], 2, OPEN_JOINT, OPEN_TIP);
}

/** The band at the end of a sleeve. It lies close to the wrist and has a round edge, so no hand comes out of an open tube. */
export function cuffGeometry(side: 1 | -1, kind: TopCut): THREE.BufferGeometry {
  const S = side === 1 ? 'L' : 'R';
  const [elbow, hand] = [OPEN_JOINT[`foreArm${S}`], OPEN_JOINT[`hand${S}`]];
  const [from, to] = [lerp(elbow, hand, kind === 'coat' ? 0.82 : 0.86), lerp(elbow, hand, 0.968)];
  const d: P = [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
  const l = len3(...d);
  const [wide, round] = [0.0322 + looseness(kind) * 0.75, 0.009];
  const band: Field = (x, y, z) => {
    const p: P = [x - from[0], y - from[1], z - from[2]];
    const s = (p[0] * d[0] + p[1] * d[1] + p[2] * d[2]) / l;
    // A little wider towards the arm, like the sleeve that it closes.
    const out = Math.sqrt(Math.max(0, p[0] ** 2 + p[1] ** 2 + p[2] ** 2 - s * s)) - (wide + 0.0022 * (1 - s / l)) + round;
    const end = Math.abs(s - l / 2) - l / 2 + round;
    return Math.min(Math.max(out, end), 0) + Math.sqrt(Math.max(out, 0) ** 2 + Math.max(end, 0) ** 2) - round;
  };
  const lo = from.map((v, i) => Math.min(v, to[i]) - 0.045) as P;
  const hi = from.map((v, i) => Math.max(v, to[i]) + 0.045) as P;
  return skin(polygonise(band, lo, hi, 0.006), [`foreArm${S}`], 2, OPEN_JOINT, OPEN_TIP);
}

/** Several closed surfaces as one geometry. */
function joined(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const out = new THREE.BufferGeometry();
  for (const name of ['position', 'normal', 'skinWeight', 'skinIndex']) {
    const size = parts[0].attributes[name].itemSize;
    const all = parts.flatMap((p) => Array.from(p.attributes[name].array));
    out.setAttribute(name, name === 'skinIndex' ? new THREE.Uint16BufferAttribute(all, size) : new THREE.Float32BufferAttribute(all, size));
  }
  let first = 0;
  out.setIndex(parts.flatMap((p) => {
    const index = Array.from(p.index!.array, (i) => i + first);
    first += p.attributes.position.count;
    return index;
  }));
  return out;
}

/** Between which fingers a furrow runs on the back of the hand. */
const FURROWS = [0, 1, 2].map((i) => (HAND.fingers[i][0] + HAND.fingers[i + 1][0]) / 2);

/** The middle of the hand with its wrist. On its back every knuckle stands out, with a furrow between two of them. */
function palmField(side: 1 | -1): Field {
  const m = (x: number, y: number, z: number): P => [(WRIST[0] + x) * side, WRIST[1] + y, WRIST[2] + z];
  const { knuckle: k, thumb: t } = HAND;
  const flesh = union(
    0.014,
    limb(m(-0.001, 0.034, -0.001), m(0, -0.02, 0), 0.0215, 0.0255),
    // The forearm goes on inside the sleeve, so a bent wrist never shows a gap.
    limb(m(-0.007, 0.1, -0.01), m(-0.001, 0.02, -0.001), 0.016, 0.022),
    ellipsoid(m(0.001, -0.049, 0), [0.0172, 0.046, 0.0405]),
    limb(m(k.x, k.y + 0.006, 0.026), m(k.x, k.y + 0.008, -0.025), 0.0106, 0.0098),
    // Ball of the thumb.
    limb(m(t.x, t.y + 0.004, t.z - 0.01), m(t.x - 0.003, t.y - 0.028, t.z + 0.004), 0.0145, 0.0115)
  );
  const bony = union(0.007, flesh, ...HAND.fingers.map(([z], i) => ellipsoid(m(k.x + 0.0058, k.y + 0.003, z), i === 3 ? [0.0078, 0.0105, 0.0066] : [0.009, 0.012, 0.0076])));
  const furrows = union(0.002, ...FURROWS.map((z) => limb(m(k.x + 0.0165, k.y + 0.026, z * 0.9), m(k.x + 0.0125, k.y - 0.008, z), 0.0025, 0.0048)));
  return (x, y, z) => -smin(-bony(x, y, z), furrows(x, y, z), 0.005);
}

/** Thin lines in the furrows, for the ink: from above, a closed hand would be one smooth lump without them. */
export function handLines(side: 1 | -1): THREE.BufferGeometry {
  const palm = palmField(side);
  const S = side === 1 ? 'L' : 'R';
  const { knuckle: k } = HAND;
  return joined(FURROWS.map((z) => {
    const points = [0.017, 0.011, 0.004, -0.004, -0.011].map((y) => {
      let [inside, outside] = [0, 0.04];
      const at = (x: number): P => [(WRIST[0] + x) * side, WRIST[1] + k.y + y, WRIST[2] + z * (1 - y * 4)];
      for (let i = 0; i < 16; i++) {
        const x = (inside + outside) / 2;
        if (palm(...at(x)) < 0) inside = x;
        else outside = x;
      }
      return new THREE.Vector3(...at(inside + 0.0004));
    });
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 10, 0.0015, 6);
    return skin({ position: Array.from(tube.attributes.position.array), normal: Array.from(tube.attributes.normal.array), index: Array.from(tube.index!.array) }, [`hand${S}`], 2);
  }));
}

/**
 * Palm, four fingers and thumb. Each finger is a surface of its own that starts inside the palm, so fingers can part
 * and close one by one. The joints are the ones in `HAND`, which the holds are computed with.
 */
export function handGeometry(side: 1 | -1): THREE.BufferGeometry {
  const S = side === 1 ? 'L' : 'R';
  const m = (x: number, y: number, z: number): P => [(WRIST[0] + x) * side, WRIST[1] + y, WRIST[2] + z];
  const { knuckle: k, thumb: t, thumbRest: d } = HAND;
  /** Grows one piece and lets its vertices pass from bone to bone at each joint, along the piece. */
  const piece = (f: Field, ends: P[], room: number, cell: number, bones: BoneName[], along: (p: P) => number, joints: number[], soft = 0.009) => {
    const lo = [0, 1, 2].map((i) => Math.min(...ends.map((e) => e[i])) - room) as P;
    const hi = [0, 1, 2].map((i) => Math.max(...ends.map((e) => e[i])) + room) as P;
    const g = skin(polygonise(f, lo, hi, cell), [bones[0]], 2);
    const { position: p, skinIndex, skinWeight } = g.attributes;
    for (let i = 0; i < p.count; i++) {
      const s = along([p.getX(i), p.getY(i), p.getZ(i)]);
      const past = joints.map((j) => THREE.MathUtils.smoothstep(s, j - soft, j + soft));
      const w = bones.map((_, n) => (past[n - 1] ?? 1) * (1 - (past[n] ?? 0)));
      skinIndex.setXYZW(i, ...([0, 1, 2, 3].map((n) => (bones[n] ? BONES.indexOf(bones[n]) : 0)) as [number, number, number, number]));
      skinWeight.setXYZW(i, ...([0, 1, 2, 3].map((n) => w[n] ?? 0) as [number, number, number, number]));
    }
    return g;
  };
  const palm = palmField(side);
  // Along the arm, from the hand upwards.
  const parts = [piece(palm, [m(-0.02, -0.09, -0.04), m(0.02, 0.1, 0.045)], 0.016, 0.0054, [`hand${S}`, `foreArm${S}`], (p) => p[1] - WRIST[1], [-0.003], 0.027)];
  HAND.fingers.forEach(([z, tip], i) => {
    const r = HAND.fingerRadius * (i === 3 ? 0.92 : 1);
    const [a, b, c] = [m(k.x, k.y + 0.012, z), m(k.x, k.y - HAND.inner, z), m(k.x, k.y - HAND.inner - tip, z)];
    parts.push(piece(union(0.004, limb(a, b, r * 1.0, r * 0.95), limb(b, c, r * 0.97, r * 0.86), ellipsoid(m(k.x + 0.0012, k.y - HAND.inner, z), [r * 1.06, r * 1.05, r * 1.04])), [a, c], 0.017, 0.0058, ([[`hand${S}`, `index${S}`, `indexTip${S}`], [`hand${S}`, `middle${S}`, `middleTip${S}`]] as BoneName[][])[i] ?? [`hand${S}`, `fingers${S}`, `fingerTips${S}`], (p) => WRIST[1] + k.y - p[1], [0, HAND.inner]));
  });
  const on = (by: number) => m(t.x + d.x * by, t.y + d.y * by, t.z + d.z * by);
  const [a, b, c] = [on(-0.004), on(HAND.thumbInner), on(HAND.thumbInner + HAND.thumbPad + 0.003)];
  const root = on(0);
  parts.push(piece(union(0.004, limb(a, b, 0.0135, 0.0106), limb(b, c, 0.0106, 0.0088)), [a, c], 0.02, 0.0062, [`hand${S}`, `thumb${S}`, `thumbTip${S}`], (p) => (p[0] - root[0]) * d.x * side + (p[1] - root[1]) * d.y + (p[2] - root[2]) * d.z, [0, HAND.thumbInner]));
  return joined(parts);
}
