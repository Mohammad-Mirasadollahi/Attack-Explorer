import * as THREE from 'three';
import { armTo, WRIST } from './arm';
import { flat, forSide, side as sidePinch, tips, turnHand, type Grasp, type Lean } from './hands';

/**
 * How a hand holds a thing. Without a choice the kit measures the thing and takes the hold that needs the least twist of the wrist.
 * - `pinch`: thumb and fingers close on two opposite sides: keys, cards, sheets, plates, knobs, small things.
 * - `fist`: the fingers go around a bar or handle and the thumb lies over them.
 * - `carry`: the open hand goes under the load from its side; the thumb closes over the edge or stands along the side.
 * - `open`: the hand only touches the thing with the palm.
 */
export type GraspKind = 'pinch' | 'fist' | 'carry' | 'open';

/** A round handle: its middle line and its radius, in the space of the mesh. */
export interface Bar { mesh: THREE.Mesh; middle: THREE.Vector3; axis: THREE.Vector3; radius: number }

const solid = (o: THREE.Object3D): o is THREE.Mesh => {
  const m = o as THREE.Mesh;
  if (!m.isMesh || (m as THREE.SkinnedMesh).isSkinnedMesh) return false;
  return [m.material].flat().some((x) => x.side !== THREE.BackSide);
};
const AXES = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)];

/** The handle at a point of a thing or beside a grip marker. Null when nothing there is long and thin enough for a fist. */
export function findBar(at: THREE.Vector3, of: THREE.Object3D): Bar | null {
  let best: Bar | null = null;
  let least = Infinity;
  of.traverse((o) => {
    if (!solid(o)) return;
    o.geometry.computeBoundingBox();
    const box = o.geometry.boundingBox!;
    if (box.clone().expandByScalar(0.014).distanceToPoint(at.clone().applyMatrix4(o.matrixWorld.clone().invert())) > 0) return;
    const size = box.getSize(new THREE.Vector3()).toArray();
    const long = size.indexOf(Math.max(...size));
    const [a, b] = size.filter((_, i) => i !== long);
    if (size[long] < 0.07 || size[long] < 1.8 * Math.max(a, b) || Math.max(a, b) > 0.06 || Math.max(a, b) > 1.6 * Math.min(a, b) || Math.min(a, b) < 0.013) return;
    const volume = a * b * size[long];
    if (volume >= least) return;
    least = volume;
    best = { mesh: o, middle: box.getCenter(new THREE.Vector3()), axis: AXES[long], radius: (a + b) / 4 };
  });
  return best;
}

/** Measures a thing with rays, in its own space. */
class Probe {
  readonly box = new THREE.Box3();
  private readonly meshes: THREE.Mesh[] = [];
  private readonly ray = new THREE.Raycaster();
  /** How square the last ray met the face: 1 is straight on, 0 is along it. */
  private square = 1;
  constructor(readonly obj: THREE.Object3D) {
    obj.updateMatrixWorld(true);
    const inv = obj.matrixWorld.clone().invert();
    obj.traverse((o) => {
      if (!solid(o)) return;
      this.meshes.push(o);
      o.geometry.computeBoundingBox();
      this.box.union(o.geometry.boundingBox!.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)));
    });
  }

  /** Distance from `p` to the outside of the thing against `dir`, for a ray that comes from far away. Null when it misses. */
  private from(p: THREE.Vector3, dir: THREE.Vector3): number | null {
    const far = 3;
    this.ray.set(p.clone().addScaledVector(dir, -far).applyMatrix4(this.obj.matrixWorld), dir.clone().transformDirection(this.obj.matrixWorld));
    const hit = this.ray.intersectObjects(this.meshes, false)[0];
    if (hit?.face) this.square = Math.abs(hit.face.normal.clone().transformDirection(hit.object.matrixWorld).dot(this.ray.ray.direction));
    return hit ? hit.distance - far : null;
  }

  /** Both outer faces along `dir`, as distances from `p`. */
  span(p: THREE.Vector3, dir: THREE.Vector3): [number, number] | null {
    const lo = this.from(p, dir);
    const hi = this.from(p, dir.clone().negate());
    return lo === null || hi === null ? null : [lo, -hi];
  }

  /** The same for a pinch: also how square the worse of the two faces is met. */
  press(p: THREE.Vector3, dir: THREE.Vector3): { lo: number; hi: number; square: number } | null {
    const lo = this.from(p, dir);
    const first = this.square;
    const hi = this.from(p, dir.clone().negate());
    return lo === null || hi === null ? null : { lo, hi: -hi, square: Math.min(first, this.square) };
  }

  /** The point of the thing that is nearest to `p`, or `p` itself when it is inside. */
  nearest(p: THREE.Vector3): THREE.Vector3 {
    if (AXES.every((a) => { const s = this.span(p, a); return s && s[0] <= 0 && s[1] >= 0; })) return p.clone();
    const best = p.clone();
    let least = Infinity;
    const tri = new THREE.Triangle();
    const q = new THREE.Vector3();
    const inv = this.obj.matrixWorld.clone().invert();
    for (const m of this.meshes) {
      const to = inv.clone().multiply(m.matrixWorld);
      const pos = m.geometry.attributes.position;
      const idx = m.geometry.index;
      for (let i = 0; i < (idx?.count ?? pos.count); i += 3) {
        [tri.a, tri.b, tri.c].forEach((v, k) => v.fromBufferAttribute(pos, idx ? idx.getX(i + k) : i + k).applyMatrix4(to));
        tri.closestPointToPoint(p, q);
        const d = q.distanceToSquared(p);
        if (d < least) {
          least = d;
          best.copy(q);
        }
      }
    }
    return best;
  }
}

/** One moment that the hold has to suit: how the thing lies, seen from the body, and whether it stands on something. */
export interface Moment {
  q: THREE.Quaternion;
  supported: boolean;
  /** The way from the shoulder of a person who stands upright to the thing, seen from the body. */
  way: THREE.Vector3;
}

/** A hold that was chosen for a thing: a point and directions in the space of the thing. */
export interface Choice {
  at: THREE.Vector3;
  /** From the thumb to the fingers. */
  across: THREE.Vector3;
  /** Direction of the fingers into the thing. Without it the hand turns freely about `across` and stays natural. */
  into: THREE.Vector3 | null;
  /** Direction of the fingers seen from the body, when it is not straight from above. */
  reach?: THREE.Vector3;
  /** `lifted` is 0 while the thing lies on something and 1 in the air; `lying` is how far `across` points up, 1 for a sheet that lies under the forefinger. */
  grasp: (lifted: number, lying: number, lean?: Lean) => Grasp;
  /** The hand can be tipped about the thing without losing it, which spares the wrist. */
  tips?: boolean;
  /** The hand just before it closes. */
  ready: Grasp;
}

/** One moment of a pinch, for `settle`: the directions of the hold, and how far the wrist is bent for a turn of the hand. */
export interface Strain { make: (lean: Lean) => Grasp; across: THREE.Vector3; into: THREE.Vector3; bent: (q: THREE.Quaternion, seat: THREE.Vector3) => number }
/** How a hand is tipped about the thing, and how far it is turned about the line from thumb to fingers. */
export interface Tilt extends Lean { roll: number }

/** The turn of a hand that is tipped like this. */
export const tilted = (g: Grasp, out: number, across: THREE.Vector3, into: THREE.Vector3, roll: number) => turnHand(g, out, across, into.clone().applyAxisAngle(across, roll));

/**
 * The tilt of a pinching hand for which the wrist is bent as little as the pads allow, at all given moments together.
 * One tilt for several moments lets the hand turn with the thing, as with a key in its lock.
 */
export function settle(moments: Strain[], out: number, roll: number): Tilt {
  const cost = (x: number[]) => {
    let sum = 0.16 * x[0] ** 2 + 0.3 * x[1] ** 2 + 0.2 * x[2] ** 2;
    for (const { make, across, into, bent } of moments) {
      const g = make({ pitch: x[0], yaw: x[1] });
      sum += (Math.max(0, bent(tilted(g, out, across, into, x[2]), g.seat) - 0.6) ** 2 + 900 * (g.short ?? 0) ** 2) / moments.length;
    }
    return sum;
  };
  const limit = [[-0.72, 0.25], [-0.55, 0.55], [-roll, roll]];
  const x = [0, 0, 0];
  for (let n = 0; n < 12; n++) {
    const now = cost(x);
    const slope = x.map((v, i) => (limit[i][1] ? (cost(x.map((w, k) => (k === i ? v + 0.02 : w))) - now) / 0.02 : 0));
    slope.forEach((s, i) => (x[i] = THREE.MathUtils.clamp(x[i] - 0.28 * THREE.MathUtils.clamp(s, -1.2, 1.2), limit[i][0], limit[i][1])));
  }
  return { pitch: x[0], yaw: x[1], roll: x[2] };
}

/** The angle of the wrist of a body whose shoulder is in the origin, for a hand at `way` that is turned like this. */
export const wristAt = (out: number, way: THREE.Vector3) => (turned: THREE.Quaternion, seat: THREE.Vector3): number =>
  armTo({ at: new THREE.Vector3(), outward: new THREE.Vector3(out, 0, 0), pole: new THREE.Vector3(out * 0.45, -0.75, -0.55), size: 1 }, way.clone().sub(forSide(seat, out).applyQuaternion(turned)), new THREE.Vector3(0, -1, 0).applyQuaternion(turned)).angle;

/** Natural directions seen from the body (left, up, forward), for `out` = 1 on the left side. */
const natural = {
  tips: (out: number) => ({ across: new THREE.Vector3(-out * 0.5, 0, 0.86), into: new THREE.Vector3(-out * 0.1, -0.92, 0.35) }),
  // From above but at a slant, so the palm is beside the thing and the viewer sees it between thumb and fingers.
  outside: (out: number) => ({ across: new THREE.Vector3(out * 0.1, 0, 1), into: new THREE.Vector3(-out * 0.62, -0.78, 0.1) }),
  behind: (out: number) => ({ across: new THREE.Vector3(out * 0.92, 0, 0.4), into: new THREE.Vector3(-out * 0.1, -0.78, 0.62) }),
  flat: (out: number) => ({ across: new THREE.Vector3(0, 1, 0), into: new THREE.Vector3(-out * 0.3, 0, 0.95) }),
  side: (out: number) => ({ across: new THREE.Vector3(0, -1, 0), into: new THREE.Vector3(-out * 0.35, 0, 0.94) }),
};
/** The direction in which the fingers of a pinch from above point, seen from the body. */
export const fromAbove = (out: number) => natural.tips(out).into;

const WIDEST = 0.124;

/**
 * The best pinch for a thing, or null when it has no place that thumb and fingers can close on.
 * `hint` is the point that the scene asks for. `towards` is the direction of the fingers that the scene asks for, seen from the body.
 * `topped` says that something stands on the thing, so the hand comes from its outer side and not from above.
 * `near` says that the thing stays close to the shoulder, so the arm can spare the length for a hand at a slant.
 * `exact` gives the directions of the hand in the space of the thing; then only the place is adjusted.
 */
export function choosePinch(obj: THREE.Object3D, o: { out: number; moments: Moment[]; hint?: THREE.Vector3; towards?: THREE.Vector3; exact?: { fingers: THREE.Vector3; back: THREE.Vector3 }; topped?: boolean; near?: boolean }): Choice | null {
  const probe = new Probe(obj);
  if (probe.box.isEmpty() || !o.moments.length) return null;
  const { out, moments } = o;
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(moments[0].q.clone().invert());
  const size = probe.box.getSize(new THREE.Vector3());
  const middle = probe.box.getCenter(new THREE.Vector3());
  const half = (d: THREE.Vector3) => (Math.abs(d.x) * size.x + Math.abs(d.y) * size.y + Math.abs(d.z) * size.z) / 2;
  const start = o.hint ? probe.nearest(o.hint) : middle.clone().addScaledVector(up, half(up) * 0.8);
  if (o.hint && start.distanceTo(o.hint) > 0.07) return null;
  let best: Choice | null = null;
  let least = Infinity;
  const offer = (cost: number, make: () => Choice) => {
    if (cost >= least) return;
    least = cost;
    best = make();
  };
  /** What the hold costs the arm: the largest twist of the hand away from its natural direction, and a wrist that would be out of reach. */
  const twist = (hold: Grasp | ((lying: number, lean?: Lean) => Grasp), kind: keyof typeof natural, across: THREE.Vector3, into: THREE.Vector3 | null) => {
    const n = natural[kind](out);
    if (o.towards) n.into = o.towards;
    const rest = typeof hold === 'function' ? hold(0) : hold;
    const easy = turnHand(rest, out, n.across, n.into);
    let angle = 0;
    let far = 0;
    let wrist = 0;
    for (const m of moments) {
      const g = typeof hold === 'function' ? hold(across.clone().applyQuaternion(m.q).y) : hold;
      const q = turnHand(g, out, across.clone().applyQuaternion(m.q), into ? into.clone().applyQuaternion(m.q) : n.into);
      angle = Math.max(angle, easy.angleTo(q));
      const bent = wristAt(out, m.way);
      if (typeof hold === 'function') {
        const a = across.clone().applyQuaternion(m.q);
        const n2 = into ? into.clone().applyQuaternion(m.q) : n.into;
        const tilt = settle([{ make: (lean) => hold(a.y, lean), across: a, into: n2, bent }], out, into ? 0 : 0.7);
        const tipped = hold(a.y, tilt);
        wrist = Math.max(wrist, bent(tilted(tipped, out, a, n2, tilt.roll), tipped.seat));
      } else wrist = Math.max(wrist, bent(q, g.seat));
      far = Math.max(far, m.way.clone().sub(forSide(g.seat, out).applyQuaternion(q)).length());
    }
    return (typeof hold === 'function' ? 1.4 : 0.5) * Math.max(0, wrist - WRIST) + 0.8 * Math.max(0, angle - 0.6) + 0.8 * Math.max(0, angle - 1.3) + 8 * Math.max(0, far - 0.58);
  };

  /** Thumb and fingertips on two sides of the thing at `p`, along `across`. */
  const fromTips = (p0: THREE.Vector3, across: THREE.Vector3, into: THREE.Vector3 | null) => {
    const p = p0.clone();
    if (!into) {
      // Not deeper than the fingers are long, and not so low that they would enter the table.
      const s = probe.span(p, up) ?? [half(up) * -1 - p.clone().sub(middle).dot(up), half(up) - p.clone().sub(middle).dot(up)];
      const least = -half(up) - p.clone().sub(middle).dot(up) + 0.009;
      p.addScaledVector(up, Math.max(least, THREE.MathUtils.clamp(0, s[1] - 0.042, Math.max(s[1] - 0.042, s[1] - Math.min(0.012, (s[1] - s[0]) / 2)))));
    }
    // A very low thing is measured at its middle and held at the pads' lower end.
    const low = p.clone();
    const over = low.clone().sub(middle).dot(up) - half(up);
    if (!into && over > -0.001) low.addScaledVector(up, -over - Math.min(0.003, half(up)));
    const met = probe.press(low, across);
    if (!met) return;
    const s = [met.lo, met.hi];
    const width = s[1] - s[0];
    // Fingers that press along a face slide off it. Round and bevelled things may be met a little askew.
    const skew = 5 * Math.max(0, 0.88 - met.square);
    if (width > WIDEST || width < 0.001 || s[0] > 0.05 || s[1] < -0.05) return;
    // Another finger beside the forefinger is on the thing, in it, or free to curl.
    const little = across.clone().cross(into ?? up.clone().negate()).multiplyScalar(out);
    const reaches = (by: number) => { const f = probe.span(p.clone().addScaledVector(little, by), across); return !!f && f[1] > s[0] && f[0] < s[1]; };
    const free = probe.span(p, up);
    const beside = { middle: reaches(0.019), rest: reaches(0.036) && (free?.[1] ?? 0) > 0.016 };
    const g = tips(width, beside);
    p.addScaledVector(across, (s[0] + s[1]) / 2);
    // Nobody takes a lying card by its width, or by something that is printed on it, when an edge is free.
    const off = !into && half(up) < 0.018 && AXES.every((a) => Math.abs(a.dot(up)) > 0.5 || half(a) > 0.022) ? 0.4 : 0;
    const hold = (_: number, __: number, lean?: Lean) => tips(width, beside, 0, 0.012, lean);
    offer(0.25 + width * 3.5 + skew + off + (into ? 0 : twist((_, lean) => hold(1, 0, lean), 'tips', across, null)), () => ({ at: p, across, into, tips: true, grasp: hold, ready: tips(Math.min(width + 0.03, 0.135)) }));
    if (into || !o.near || o.towards || width < 0.035 || width > 0.1) return;
    // At a slant the outer fingers are lower than the forefinger, so the hold is a little higher.
    const height = half(up);
    const low2 = -height - p.clone().sub(middle).dot(up) + Math.min(0.024, height * 1.6);
    const at = p.clone().addScaledVector(up, Math.max(0, low2));
    for (const kind of ['outside', 'behind'] as const) offer(0.05 + width * 3.5 + skew + off + twist((_, lean) => hold(1, 0, lean), kind, across, null), () => ({ at, across, into, reach: natural[kind](out).into, tips: true, grasp: hold, ready: tips(width + 0.03) }));
  };

  /** Where the thing begins when the hand comes along `into`, and how thick it is there. */
  const edgeOf = (thin: THREE.Vector3, into: THREE.Vector3, depths: number[]) => {
    const s = probe.span(start, thin);
    if (!s) return null;
    const p = start.clone().addScaledVector(thin, (s[0] + s[1]) / 2);
    const along = probe.span(p, into);
    if (!along) return null;
    const faces = depths.map((d) => probe.span(p.clone().addScaledVector(into, along[0] + d), thin)).filter((x) => x !== null);
    if (!faces.length) return null;
    const [lo, hi] = [Math.min(...faces.map((f) => f[0])), Math.max(...faces.map((f) => f[1]))];
    return { p: p.addScaledVector(thin, (lo + hi) / 2), first: along[0], depth: along[1] - along[0], height: hi - lo };
  };
  /** A scene that names a point far from this edge means another hold. */
  const away = (first: number) => (o.hint ? Math.max(0, -first - 0.045) * 8 : 0);
  const onSheet = (across: THREE.Vector3, into: THREE.Vector3, effort: number) => {
    const e = edgeOf(across, into, [0.012, 0.03, 0.06]);
    if (!e || e.height > 0.045 || e.depth < 0.045) return;
    offer(0.15 + e.height * 6 + away(e.first) + Math.max(0, 0.1 - e.depth) * 6 + effort, () => ({ at: e.p.clone().addScaledVector(into, e.first), across, into, grasp: (k) => flat(e.height, k), ready: flat(e.height + 0.02, 0) }));
  };
  const onSide = (across: THREE.Vector3, into: THREE.Vector3, effort: number) => {
    const e = edgeOf(across, into, [0.01, 0.02]);
    if (!e || e.height > 0.032 || e.depth < 0.03) return;
    const inset = THREE.MathUtils.clamp(-e.first, 0.012, 0.024);
    offer(0.1 + e.height * 4 + away(e.first) + effort, () => ({ at: e.p.clone().addScaledVector(into, e.first + inset), across, into, grasp: () => sidePinch(e.height), ready: sidePinch(e.height + 0.03) }));
  };

  const onCorner = (across: THREE.Vector3, into: THREE.Vector3, down: THREE.Vector3) => {
    const outwards = across.clone().cross(down).multiplyScalar(out);
    const little = across.clone().cross(into).multiplyScalar(out);
    // Far enough onto the sheet for two fingers and the thumb to close over the edge, not so far that they hide its face.
    const inset = 0.018;
    const e = edgeOf(across, down, [inset]);
    if (!e || e.height > 0.02 || e.depth < 0.03) return;
    const at = e.p.clone().addScaledVector(down, e.first + inset);
    const sides = probe.span(at, outwards);
    // Not at the very corner of a large sheet that the scene wants to be held elsewhere.
    if (sides && sides[1] - sides[0] > 0.03) at.addScaledVector(outwards, THREE.MathUtils.clamp(sides[1] - 0.027, -0.06, 0.06));
    const met = probe.press(at, across);
    if (!met) return;
    at.addScaledVector(across, (met.lo + met.hi) / 2);
    const width = met.hi - met.lo;
    const beside = { middle: !!probe.span(at.clone().addScaledVector(little, 0.022), across), rest: false };
    const grasp = (_: number, lying: number, lean?: Lean) => tips(width, beside, Math.asin(THREE.MathUtils.clamp(lying, 0, 1)) / (Math.PI / 2), inset, lean);
    offer(0.1 + width * 3.5 + away(e.first) + twist((lying, lean) => grasp(1, lying, lean), 'tips', across, into), () => ({ at, across, into, tips: true, grasp, ready: tips(width + 0.03, beside) }));
  };

  if (o.exact) {
    // The scene turned the hand itself: take the pinch whose thumb and fingers then meet on the thing.
    const q = turnHand({ across: new THREE.Vector3(1, 0, 0), into: new THREE.Vector3(0, -1, 0) }, out, o.exact.back, o.exact.fingers);
    const turned = (v: THREE.Vector3) => forSide(v, out).applyQuaternion(q);
    const [a, b] = [tips(0.02), sidePinch(0.02)];
    const e = edgeOf(turned(a.across), turned(a.into), [0.01, 0.02]);
    if (e && e.height < 0.06 && e.first > -0.05) fromTips(e.p.clone().addScaledVector(turned(a.into), e.first + 0.012), turned(a.across), turned(a.into));
    onSide(turned(b.across), turned(b.into), 0);
    return best;
  }

  const flatUp = AXES.reduce((p, a) => (Math.abs(a.dot(up)) > Math.abs(p.dot(up)) ? a : p));
  const [u, v] = AXES.filter((a) => a !== flatUp);
  if (o.topped) {
    const back = moments[0].q.clone().invert();
    for (const inwards of [0, 0.4, 0.8]) {
      const into = new THREE.Vector3(-out * Math.cos(inwards), 0, Math.sin(inwards)).applyQuaternion(back);
      const across = new THREE.Vector3(out * Math.sin(inwards), 0, Math.cos(inwards)).applyQuaternion(back);
      const p = middle.clone();
      const s = probe.span(p, into);
      if (s) fromTips(p.addScaledVector(into, Math.min(0, s[0] + 0.045)), across, into);
    }
    if (best) return best;
  }
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12;
    fromTips(start, u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v, Math.sin(a)), null);
  }
  // Things that lie flat all the time: from the top with the thumb below, or with the thumb on top where no table is in the way.
  const thin = flatUp.clone().multiplyScalar(Math.sign(flatUp.dot(up)) || 1);
  // A sheet that stands at one time and lies at another is held at the outer corner of its upper edge, so that its face stays free:
  // the forefinger is bent over the edge, the thumb is behind it, and the hand stays above the table while the sheet turns between them.
  for (const t of [u, v]) for (const s of [1, -1]) {
    const face = t.clone().multiplyScalar(s);
    const lies = moments.map((m) => face.clone().applyQuaternion(m.q).y);
    if (lies.every((y) => y > -0.3) && lies.some((y) => y > 0.8)) onCorner(face, up.clone().negate().applyAxisAngle(face, -out * 0.6), up.clone().negate());
  }
  if (moments.every((m) => thin.clone().applyQuaternion(m.q).y > 0.8)) {
    for (const edge of [u, v]) for (const s of [1, -1]) for (const a of [-0.35, 0, 0.35]) {
      const into = edge.clone().multiplyScalar(s).applyAxisAngle(thin, a);
      onSheet(thin, into, twist(flat(0.01, 1), 'flat', thin, into));
      const down = thin.clone().negate();
      if (moments.every((m) => !m.supported)) onSide(down, into, twist(sidePinch(0.01), 'side', down, into));
    }
  }
  return best;
}

/** True when a thing that stands at this place in the world has something close under it. */
export function isSupported(obj: THREE.Object3D, world: THREE.Matrix4): boolean {
  let root = obj;
  while (root.parent) root = root.parent;
  const mine = new Set<THREE.Object3D>();
  obj.traverse((o) => mine.add(o));
  const others: THREE.Mesh[] = [];
  root.traverse((o) => solid(o) && !mine.has(o) && others.push(o));
  const { box } = new Probe(obj);
  const placed = box.clone().applyMatrix4(world);
  const c = placed.getCenter(new THREE.Vector3());
  const ray = new THREE.Raycaster();
  ray.far = 0.06;
  const [w, d] = [(placed.max.x - placed.min.x) * 0.35, (placed.max.z - placed.min.z) * 0.35];
  return [[0, 0], [w, d], [-w, d], [w, -d], [-w, -d]].some(([x, z]) => {
    ray.set(new THREE.Vector3(c.x + x, placed.min.y + 0.02, c.z + z), new THREE.Vector3(0, -1, 0));
    return ray.intersectObjects(others, false).length > 0;
  });
}

/** True when another small thing stands on this one, such as a key in a padlock, where a hand from above would be. */
export function isTopped(obj: THREE.Object3D): boolean {
  let root = obj;
  while (root.parent) root = root.parent;
  const mine = new Set<THREE.Object3D>();
  obj.traverse((o) => mine.add(o));
  const room = new Probe(obj).box.clone().applyMatrix4(obj.matrixWorld);
  const size = room.getSize(new THREE.Vector3());
  if (Math.min(size.x, size.z) < 0.05) return false;
  room.min.set(room.min.x + size.x * 0.25, room.max.y + 0.02, room.min.z + size.z * 0.25);
  room.max.set(room.max.x - size.x * 0.25, room.min.y + 0.08, room.max.z - size.z * 0.25);
  let topped = false;
  const box = new THREE.Box3();
  root.traverseVisible((o) => {
    if (topped || mine.has(o) || !solid(o)) return;
    o.geometry.computeBoundingBox();
    box.copy(o.geometry.boundingBox!).applyMatrix4(o.matrixWorld);
    topped = box.intersectsBox(room) && box.getSize(size).length() < 0.25;
  });
  return topped;
}

/** Height of a load at a point, for a hand that goes under it. */
export function heightAt(obj: THREE.Object3D, p: THREE.Vector3): number {
  const s = new Probe(obj).span(p, new THREE.Vector3(0, 1, 0));
  return s ? s[1] - s[0] : 0.2;
}
