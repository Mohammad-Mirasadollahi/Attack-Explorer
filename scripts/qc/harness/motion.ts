import * as THREE from 'three';
import { qcTag, type MotionCause } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';

/** Limits for checks B4 to B9. 1 unit is 1 metre. Loosening one needs a reason in the batch report. */
export const LIMITS = {
  step: 1 / 30,
  supportGap: 0.03,
  /** Square metres from which a flat thing at height 0 counts as floor. */
  floorArea: 2,
  penetration: 0.05,
  jump: 0.25,
  jumpRatio: 4,
  minSpeed: 0.03,
  slowPeak: 0.35,
  edgeShare: 0.4,
  contactGap: 0.12,
  footSlide: 0.05,
  /** Radians between the line through both feet and the hips of a standing person, and the seconds it may last. */
  stanceTwist: 1.0,
  stanceTime: 0.6,
  /** The same for one planted foot, also while walking. */
  toeTwist: 1.2,
  toeTime: 0.2,
  handSlide: 0.06,
  minPartSize: 0.06,
};

export interface Finding {
  check: string;
  severity: 'S1' | 'S2' | 'S3';
  observed: string;
  expected: string;
  atSeconds?: number;
  camera?: string;
}

const v = () => new THREE.Vector3();
const fmt = (n: number) => n.toFixed(2);

export function nameOf(o: THREE.Object3D): string {
  if (o.name) return o.name;
  let p: THREE.Object3D | null = o.parent;
  const kind = (o as THREE.Mesh).isMesh ? (o as THREE.Mesh).geometry.type.replace('Geometry', '').toLowerCase() : 'group';
  while (p && !p.name) p = p.parent;
  const w = o.getWorldPosition(v());
  return `unnamed ${kind}${p?.name ? ` in ${p.name}` : ''} at (${w.toArray().map((n) => n.toFixed(1)).join(', ')})`;
}

const effVisible = (o: THREE.Object3D) => {
  for (let p: THREE.Object3D | null = o; p; p = p.parent) if (!p.visible) return false;
  return true;
};
const tagAbove = (o: THREE.Object3D, key: 'effect' | 'mounted' | 'person') => {
  for (let p: THREE.Object3D | null = o; p; p = p.parent) if (qcTag(p)?.[key]) return p;
  return null;
};

export function isSolidMesh(o: THREE.Object3D): o is THREE.Mesh {
  const m = o as THREE.Mesh;
  if (!m.isMesh || tagAbove(m, 'effect')) return false;
  const mats = Array.isArray(m.material) ? m.material : [m.material];
  return mats.some((x) => x && x.visible && x.side !== THREE.BackSide && x.depthWrite && !(x.transparent && x.opacity < 0.6));
}

/* ---------- geometry helpers ---------- */

class Shape {
  box = new THREE.Box3();
  tris: Float32Array | null = null;
  /** Evenly picked vertices and triangle centres, local space. */
  points: THREE.Vector3[] = [];
  constructor(readonly mesh: THREE.Mesh) {
    const g = mesh.geometry;
    g.computeBoundingBox();
    this.box.copy(g.boundingBox!);
    const pos = g.attributes.position;
    const idx = g.index;
    const n = idx ? idx.count : pos.count;
    const at = (i: number) => (idx ? idx.getX(i) : i);
    const triCount = Math.floor(n / 3);
    const stride = Math.max(1, Math.floor(pos.count / 90));
    for (let i = 0; i < pos.count; i += stride) this.points.push(v().fromBufferAttribute(pos, i));
    if (triCount > 6000) return;
    const edges = new Map<string, number>();
    const key = (i: number) => `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;
    const tris = new Float32Array(triCount * 9);
    const tStride = Math.max(1, Math.floor(triCount / 90));
    for (let t = 0; t < triCount; t++) {
      const id = [at(t * 3), at(t * 3 + 1), at(t * 3 + 2)];
      const ks = id.map(key);
      id.forEach((i, j) => tris.set([pos.getX(i), pos.getY(i), pos.getZ(i)], t * 9 + j * 3));
      if (t % tStride === 0) {
        const c = v();
        id.forEach((i) => c.add(v().fromBufferAttribute(pos, i)));
        this.points.push(c.divideScalar(3));
      }
      if (new Set(ks).size < 3) continue;
      for (let j = 0; j < 3; j++) {
        const a = ks[j];
        const b = ks[(j + 1) % 3];
        const e = a < b ? `${a}|${b}` : `${b}|${a}`;
        edges.set(e, (edges.get(e) ?? 0) + 1);
      }
    }
    // Only a closed surface has an inside.
    if ([...edges.values()].every((c) => c % 2 === 0)) this.tris = tris;
  }

  /** How deep a local point lies inside, 0 when outside. */
  depth(p: THREE.Vector3): number {
    if (!this.tris || !this.box.containsPoint(p)) return 0;
    const ray = new THREE.Ray(p, _dir);
    let hits = 0;
    let best = Infinity;
    for (let i = 0; i < this.tris.length; i += 9) {
      _a.fromArray(this.tris, i);
      _b.fromArray(this.tris, i + 3);
      _c.fromArray(this.tris, i + 6);
      if (ray.intersectTriangle(_a, _b, _c, false, _h)) hits++;
      _t.set(_a, _b, _c).closestPointToPoint(p, _h);
      best = Math.min(best, _h.distanceToSquared(p));
    }
    return hits % 2 ? Math.sqrt(best) : 0;
  }
}
const _dir = new THREE.Vector3(0.5377, 0.7143, 0.4481).normalize();
const _a = v();
const _b = v();
const _c = v();
const _h = v();
const _t = new THREE.Triangle();

function worldPoints(mesh: THREE.Mesh, shape: Shape): THREE.Vector3[] {
  const sk = mesh as THREE.SkinnedMesh;
  if (sk.isSkinnedMesh) {
    const pos = sk.geometry.attributes.position;
    const stride = Math.max(1, Math.floor(pos.count / 160));
    const out: THREE.Vector3[] = [];
    for (let i = 0; i < pos.count; i += stride) {
      out.push(sk.applyBoneTransform(i, v().fromBufferAttribute(pos, i)).applyMatrix4(sk.matrixWorld));
    }
    return out;
  }
  return shape.points.map((p) => p.clone().applyMatrix4(mesh.matrixWorld));
}

/** Distance from a world point to an oriented mesh box. */
function pointToBox(mesh: THREE.Object3D, box: THREE.Box3, p: THREE.Vector3): number {
  const local = p.clone().applyMatrix4(mesh.matrixWorld.clone().invert());
  const near = box.clampPoint(local, v());
  return near.applyMatrix4(mesh.matrixWorld).distanceTo(p);
}

/* ---------- the inspection ---------- */

export function inspectMotion(scene: BespokeSection3DScene, durationSec: number, phaseAt: (t: number) => number = () => 0): { findings: Finding[]; notes: string[] } {
  const root = scene.root;
  const findings: Finding[] = [];
  const notes: string[] = [];
  const add = (f: Finding) => findings.push(f);
  const at = (t: number) => {
    scene.update(t, phaseAt(t), false, 'AUTO');
    root.updateMatrixWorld(true);
  };

  const clock = [performance.now()];
  const lap = (what: string) => {
    clock.push(performance.now());
    laps.push(`${what} ${Math.round(clock.at(-1)! - clock.at(-2)!)} ms`);
  };
  const laps: string[] = [];
  at(0);
  const nodes: THREE.Object3D[] = [];
  root.traverse((o) => nodes.push(o));
  const meshes = nodes.filter((o) => (o as THREE.Mesh).isMesh) as THREE.Mesh[];
  const shapes = new Map<THREE.Mesh, Shape>(meshes.map((m) => [m, new Shape(m)]));
  const people = nodes.filter((o) => qcTag(o)?.person);
  const inPerson = (o: THREE.Object3D) => tagAbove(o, 'person');
  for (const o of nodes) {
    const t = qcTag(o);
    if (t?.mounted) notes.push(`mounted: ${nameOf(o)}: ${t.mounted}`);
    if (t?.effect) notes.push(`effect: ${nameOf(o)}: ${t.effect}`);
  }

  // Local boxes of whole subtrees, in the node's own space.
  const subtreeBox = new Map<THREE.Object3D, THREE.Box3>();
  for (const o of nodes) {
    const b = new THREE.Box3();
    const inv = o.matrixWorld.clone().invert();
    o.traverse((c) => {
      const m = c as THREE.Mesh;
      if (!m.isMesh || tagAbove(m, 'effect')) return;
      b.union(shapes.get(m)!.box.clone().applyMatrix4(inv.clone().multiply(m.matrixWorld)));
    });
    subtreeBox.set(o, b);
  }

  /* --- sample the whole timeline --- */
  const N = Math.max(2, Math.round(durationSec / LIMITS.step));
  const time = (i: number) => (i / N) * durationSec * 0.9999;
  const speed = nodes.map(() => new Float32Array(N + 1));
  const visible = nodes.map(() => new Uint8Array(N + 1));
  const prev = nodes.map((o) => o.matrix.clone());
  const corners = nodes.map((o) => {
    const b = subtreeBox.get(o)!;
    if (b.isEmpty()) return [];
    return [0, 1, 2, 3, 4, 5, 6, 7].map((k) =>
      v().set(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z)
    );
  });
  const candidate = nodes.map((o, i) => corners[i].length > 0 && o !== root && !tagAbove(o, 'effect') && (!inPerson(o) || Boolean(qcTag(o)?.person)));
  const grows = new Set<number>();
  const soles = people.map((p) => qcTag(p)!.person!.feet.map(() => [] as THREE.Vector3[]));
  const turned = people.map(() => [] as number[]);
  const toes = people.map(() => [[], []] as [number[], number[]]);

  for (let i = 0; i <= N; i++) {
    at(time(i));
    nodes.forEach((o, n) => {
      if (!candidate[n]) return;
      visible[n][i] = effVisible(o) ? 1 : 0;
      if (i > 0 && !o.matrix.equals(prev[n])) {
        const s0 = prev[n].getMaxScaleOnAxis();
        const s1 = o.matrix.getMaxScaleOnAxis();
        if (Math.abs(s1 - s0) > 0.002 * Math.max(s0, s1) && visible[n][i]) grows.add(n);
        let d = 0;
        for (const c of corners[n]) {
          d = Math.max(d, c.clone().applyMatrix4(o.matrix).distanceTo(c.clone().applyMatrix4(prev[n])));
        }
        speed[n][i] = visible[n][i] && visible[n][i - 1] ? d / LIMITS.step : 0;
      }
      prev[n].copy(o.matrix);
    });
    people.forEach((p, k) =>
      qcTag(p)!.person!.feet.forEach((f, side) => soles[k][side].push(effVisible(p) ? f.getWorldPosition(v()) : v().set(NaN, NaN, NaN)))
    );
    people.forEach((p, k) => {
      const ahead = p.getWorldDirection(v());
      turned[k].push(Math.atan2(ahead.x, ahead.z));
      qcTag(p)!.person!.feet.forEach((f, side) => {
        const toe = f.getWorldDirection(v());
        toes[k][side].push(Math.atan2(toe.x, toe.z));
      });
    });
  }

  lap('timeline');
  const size = (n: number) => subtreeBox.get(nodes[n])!.getSize(v()).length();
  const parts = nodes.map((_, n) => n).filter((n) => candidate[n] && size(n) > LIMITS.minPartSize && speed[n].some((s) => s > LIMITS.minSpeed));

  /* --- episodes: B6, B7, B8 --- */
  for (const n of parts) {
    const o = nodes[n];
    const s = speed[n];
    const person = qcTag(o)?.person;
    const causes: MotionCause[] = qcTag(o)?.causes ?? [];

    for (let i = 1; i <= N; i++) {
      const step = s[i] * LIMITS.step;
      const near = Math.max(s[i - 1] ?? 0, s[i + 1] ?? 0) * LIMITS.step;
      if (step > LIMITS.jump && step > LIMITS.jumpRatio * near) {
        add({ check: 'B6', severity: 'S2', atSeconds: time(i), observed: `${nameOf(o)} jumps ${fmt(step)} m in one step`, expected: 'It travels the distance.' });
        s[i] = 0;
        break;
      }
    }

    const episodes: [number, number][] = [];
    for (let i = 1; i <= N; i++) {
      if (s[i] <= LIMITS.minSpeed) continue;
      const last = episodes.at(-1);
      if (last && i - last[1] <= 2) last[1] = i;
      else episodes.push([i, i]);
    }
    let causeReported = false;
    let easeReported = false;
    for (const [a, z] of episodes) {
      let peak = 0;
      for (let i = a; i <= z; i++) peak = Math.max(peak, s[i]);

      if (!person && !causeReported) {
        const why = causes.length ? causeProblem(o, n, causes, a, z) : 'nothing declares what moves it';
        if (why) {
          causeReported = true;
          add({ check: 'B7', severity: 'S2', atSeconds: time(a), observed: `${nameOf(o)} moves but ${why}`, expected: 'A hand, motor, falling weight or touching part causes it.' });
        }
      }

      // Belts run at constant speed, and so do wheels and shafts. A motor that shifts something must ramp.
      const driven = causes.some((c) => c.kind === 'belt') || (causes.some((c) => c.kind === 'motor') && spinsOnly(o));
      const falls = causes.some((c) => c.kind === 'gravity');
      const pushed = causes.some((c) => c.kind === 'part' || c.kind === 'hand');
      if (!person && !driven && !easeReported && peak > LIMITS.slowPeak && z - a >= 3) {
        const startsHard = a > 1 && s[a] > LIMITS.edgeShare * peak && !pushed;
        const endsHard = z < N && s[z] > LIMITS.edgeShare * peak && !falls && !pushed;
        if (startsHard || endsHard) {
          easeReported = true;
          add({
            check: 'B8', severity: 'S3', atSeconds: time(startsHard ? a : z),
            observed: `${nameOf(o)} ${startsHard ? 'starts' : 'stops'} at ${Math.round((100 * s[startsHard ? a : z]) / peak)}% of its top speed (${fmt(peak)} m/s)`,
            expected: 'It speeds up and slows down gradually.',
          });
        }
      }
    }
    if (grows.has(n) && !person) {
      add({ check: 'B7', severity: 'S2', observed: `${nameOf(o)} changes size`, expected: 'Solid things keep their size; they are carried in, uncovered or assembled.' });
    }
  }

  function spinsOnly(o: THREE.Object3D) {
    at(0);
    const p0 = o.position.clone();
    for (let i = 0; i <= N; i += 5) {
      at(time(i));
      if (o.position.distanceTo(p0) > 0.01) return false;
    }
    return true;
  }

  function causeProblem(o: THREE.Object3D, n: number, causes: MotionCause[], a: number, z: number): string | null {
    if (causes.some((c) => c.kind === 'self')) {
      return o.children.length > 0 && parts.some((m) => m !== n && isUnder(nodes[m], o)) ? null : 'it claims to move itself without turning wheels or working legs';
    }
    const box = subtreeBox.get(o)!;
    let good = 0;
    let total = 0;
    let lastY = NaN;
    let lastDrop = 0;
    let gravityOk = 0;
    const grip = new Map<THREE.Object3D, THREE.Vector3>();
    const before = new Map<THREE.Object3D, THREE.Vector3>();
    let slide = 0;
    // A hand that turns a key stays in one place, but it turns by the same angle as the key.
    const turnOf = (x: THREE.Object3D, was: Map<THREE.Object3D, THREE.Quaternion>) => {
      const q = x.getWorldQuaternion(new THREE.Quaternion());
      const angle = was.has(x) ? was.get(x)!.angleTo(q) : 0;
      was.set(x, q);
      return angle;
    };
    const turned = new Map<THREE.Object3D, THREE.Quaternion>();
    for (let i = a; i <= z; i += 2) {
      at(time(i));
      const ownTurn = turnOf(o, turned);
      total++;
      let ok = false;
      const y = o.getWorldPosition(v()).y;
      if (causes.some((c) => c.kind === 'gravity') && !Number.isNaN(lastY)) {
        const drop = lastY - y;
        if (drop > 0 && drop >= lastDrop * 0.8) gravityOk++;
        ok = drop > 0;
        lastDrop = drop;
      } else if (causes.some((c) => c.kind === 'gravity')) ok = true;
      lastY = y;
      for (const c of causes) {
        if (c.kind === 'gravity' || c.kind === 'self') continue;
        const by = c.by;
        const byBox = subtreeBox.get(by);
        const p = by.getWorldPosition(v());
        const gap = gapBetween(o, box, by, byBox);
        const moved = before.has(by) ? before.get(by)!.distanceTo(p) > 0.0015 || speed[nodes.indexOf(by)]?.[i] > LIMITS.minSpeed : true;
        before.set(by, p);
        const handTurn = turnOf(by, turned);
        const turnsIt = c.kind === 'hand' && ownTurn > 0.01 && handTurn > ownTurn * 0.7 && handTurn < ownTurn * 1.4;
        if (gap > LIMITS.contactGap) {
          grip.delete(by);
          continue;
        }
        if (c.kind === 'motor' || c.kind === 'belt' || moved || turnsIt) ok = true;
        if (c.kind === 'hand') {
          const local = p.clone().applyMatrix4(o.matrixWorld.clone().invert());
          if (!grip.has(by)) grip.set(by, local);
          else slide = Math.max(slide, local.distanceTo(grip.get(by)!));
        }
      }
      if (ok) good++;
    }
    if (slide > LIMITS.handSlide) {
      add({ check: 'B9', severity: 'S2', atSeconds: time(a), observed: `the hand slides ${fmt(slide)} m along ${nameOf(o)} while holding it`, expected: 'The hand stays on its grip.' });
    }
    if (total > 2 && good / total < 0.85) return `its declared cause touches or drives it for only ${Math.round((100 * good) / total)}% of the movement`;
    void gravityOk;
    return null;
  }

  function gapBetween(o: THREE.Object3D, box: THREE.Box3, by: THREE.Object3D, byBox?: THREE.Box3): number {
    let best = pointToBox(o, box, by.getWorldPosition(v()));
    if (byBox && !byBox.isEmpty()) {
      const c = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => v().set(k & 1 ? byBox.max.x : byBox.min.x, k & 2 ? byBox.max.y : byBox.min.y, k & 4 ? byBox.max.z : byBox.min.z).applyMatrix4(by.matrixWorld));
      for (const p of c) best = Math.min(best, pointToBox(o, box, p));
      const d = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => v().set(k & 1 ? box.max.x : box.min.x, k & 2 ? box.max.y : box.min.y, k & 4 ? box.max.z : box.min.z).applyMatrix4(o.matrixWorld));
      d.push(box.getCenter(v()).applyMatrix4(o.matrixWorld));
      for (const p of d) best = Math.min(best, pointToBox(by, byBox, p));
    }
    return best;
  }

  function isUnder(o: THREE.Object3D, top: THREE.Object3D) {
    for (let p: THREE.Object3D | null = o; p; p = p.parent) if (p === top) return true;
    return false;
  }

  lap('causes');
  /* --- things that pop in or out in plain sight: B6 --- */
  const eye = scene.defaultCameraPos.clone();
  const ray = new THREE.Raycaster();
  nodes.forEach((o, n) => {
    if (!candidate[n] || size(n) < 0.3 || (o.parent && candidate[nodes.indexOf(o.parent)] && visible[nodes.indexOf(o.parent)].every((x, i) => x === visible[n][i]))) return;
    for (let i = 1; i <= N; i++) {
      if (visible[n][i] === visible[n][i - 1]) continue;
      const shown = visible[n][i] === 1;
      at(time(shown ? i : i - 1));
      const c = subtreeBox.get(o)!.getCenter(v()).applyMatrix4(o.matrixWorld);
      ray.set(eye, c.clone().sub(eye).normalize());
      const hit = ray.intersectObjects(meshes.filter((m) => isSolidMesh(m) && effVisible(m)), false)[0];
      if (!hit || !isUnder(hit.object, o)) continue;
      add({ check: 'B6', severity: 'S2', atSeconds: time(i), observed: `${nameOf(o)} ${shown ? 'appears from nothing' : 'vanishes'} in plain sight`, expected: 'It enters, leaves or is uncovered.' });
      break;
    }
  });

  /* --- feet: B9 --- */
  people.forEach((p, k) => {
    const floor = Math.min(...soles[k].flat().map((q) => q.y).filter((y) => !Number.isNaN(y)));
    soles[k].forEach((path, side) => {
      let start: THREE.Vector3 | null = null;
      let worst = 0;
      let when = 0;
      path.forEach((q, i) => {
        if (Number.isNaN(q.y) || q.y > floor + 0.012) start = null;
        else if (!start) start = q;
        else {
          const d = Math.hypot(q.x - start.x, q.z - start.z);
          if (d > worst) {
            worst = d;
            when = time(i);
          }
        }
      });
      if (worst > LIMITS.footSlide) {
        add({ check: 'B9', severity: 'S2', atSeconds: when, observed: `${nameOf(p)}: the ${side ? 'right' : 'left'} foot slides ${fmt(worst)} m while on the floor`, expected: 'A planted foot stays where it is.' });
      }
    });
  });

  // A standing person's feet belong under the hips. When only the body turns, the legs cross.
  people.forEach((p, k) => {
    let since = -1;
    for (let i = 1; i <= N; i++) {
      const [l, r] = [soles[k][0][i], soles[k][1][i]];
      const still = !Number.isNaN(l.y) && !Number.isNaN(r.y) && [0, 1].every((s) => soles[k][s][i].distanceTo(soles[k][s][i - 1]) < 0.002);
      const across = Math.atan2(-(l.z - r.z), l.x - r.x);
      const off = Math.abs(((((across - turned[k][i]) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
      if (!still || off < LIMITS.stanceTwist) since = -1;
      else if (since < 0) since = i;
      else if (time(i) - time(since) > LIMITS.stanceTime) {
        add({ check: 'B9', severity: 'S2', atSeconds: time(i), observed: `${nameOf(p)}: the feet point ${Math.round((off * 180) / Math.PI)}° away from the hips while standing`, expected: 'Feet follow a turn, so the legs do not cross.' });
        break;
      }
    }
  });

  // A foot that stays behind when somebody walks off the other way looks broken.
  people.forEach((p, k) => {
    for (const side of [0, 1]) {
      let since = -1;
      for (let i = 1; i <= N; i++) {
        const planted = soles[k][side][i].distanceTo(soles[k][side][i - 1]) < 0.002;
        const off = Math.abs(((((toes[k][side][i] - turned[k][i]) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
        if (!planted || off < LIMITS.toeTwist) since = -1;
        else if (since < 0) since = i;
        else if (time(i) - time(since) > LIMITS.toeTime) {
          add({ check: 'B9', severity: 'S2', atSeconds: time(i), observed: `${nameOf(p)}: a planted foot points ${Math.round((off * 180) / Math.PI)}° away from the body`, expected: 'The person turns first and walks afterwards.' });
          return;
        }
      }
    }
  });

  lap('visibility');
  /* --- support and clipping: B4, B5 --- */
  const solid = meshes.filter((m) => isSolidMesh(m) && shapes.get(m)!.box.getSize(v()).length() > LIMITS.minPartSize);
  const floating = new Map<string, { t: number; n: number }>();
  const clip = new Map<string, { t: number; depth: number; min: number; a: string; b: string }>();
  const partOf = (m: THREE.Object3D) => {
    let hit = -1;
    for (let p: THREE.Object3D | null = m; p; p = p.parent) {
      const n = nodes.indexOf(p);
      if (parts.includes(n) || qcTag(p)?.person) hit = n;
    }
    return hit;
  };
  const owner = new Map(solid.map((m) => [m, partOf(m)]));
  const SHOTS = 18;
  for (let k = 0; k < SHOTS; k++) {
    const i = Math.round(((k + 0.5) / SHOTS) * N);
    at(time(i));
    const live = solid.filter(effVisible);
    const pts = new Map(live.map((m) => [m, worldPoints(m, shapes.get(m)!)]));
    const aabb = new Map(live.map((m) => [m, new THREE.Box3().setFromPoints(pts.get(m)!)]));
    for (const m of live) if (!(m as THREE.SkinnedMesh).isSkinnedMesh) aabb.get(m)!.union(shapes.get(m)!.box.clone().applyMatrix4(m.matrixWorld));

    // Union of touching meshes; a group that reaches neither floor nor mount floats.
    const parent = live.map((_, x) => x);
    const find = (x: number): number => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const body = new Map<THREE.Object3D, number>();
    live.forEach((m, x) => {
      const p = inPerson(m);
      if (!p) return;
      if (body.has(p)) parent[find(x)] = find(body.get(p)!);
      else body.set(p, x);
    });
    for (let x = 0; x < live.length; x++) {
      for (let y = x + 1; y < live.length; y++) {
        if (find(x) === find(y)) continue;
        const A = live[x];
        const B = live[y];
        if (!aabb.get(A)!.clone().expandByScalar(LIMITS.supportGap).intersectsBox(aabb.get(B)!)) continue;
        if (touches(A, B, pts) || touches(B, A, pts) || boxesTouch(A, B)) parent[find(x)] = find(y);
      }
    }
    // Height 0 is not enough: past the edge of the floor there is nothing to stand on.
    const floors = live.map((m) => aabb.get(m)!).filter((b) => b.max.y > -0.3 && b.max.y < 0.05 && (b.max.x - b.min.x) * (b.max.z - b.min.z) > LIMITS.floorArea);
    const overFloor = (b: THREE.Box3) => {
      const c = b.getCenter(v());
      return !floors.length || floors.some((f) => f === b || (c.x > f.min.x && c.x < f.max.x && c.z > f.min.z && c.z < f.max.z));
    };
    const grounded = new Set<number>();
    live.forEach((m, x) => {
      const b = aabb.get(m)!;
      if ((b.min.y <= LIMITS.supportGap && overFloor(b)) || tagAbove(m, 'mounted')) grounded.add(find(x));
    });
    const seen = new Set<number>();
    live.forEach((m, x) => {
      const g = find(x);
      if (grounded.has(g) || seen.has(g)) return;
      seen.add(g);
      const o = owner.get(m)!;
      if (o >= 0 && qcTag(nodes[o])?.causes?.some((c) => c.kind === 'gravity') && speed[o][i] > LIMITS.minSpeed) return;
      const group = live.filter((_, w) => find(w) === g);
      const biggest = group.sort((p, q) => aabb.get(q)!.getSize(v()).length() - aabb.get(p)!.getSize(v()).length())[0];
      const label = nameOf(biggest).replace(/ at \(.*/, '');
      const id = `${biggest.id}`;
      const e = floating.get(id) ?? { t: time(i), n: 0 };
      e.n++;
      floating.set(id, e);
      (e as { label?: string }).label = biggest.name ? label : nameOf(biggest);
    });

    for (const A of live) {
      const oa = owner.get(A)!;
      if (oa < 0) continue;
      for (const B of live) {
        if (A === B || owner.get(B) === oa || !shapes.get(B)!.tris || (B as THREE.SkinnedMesh).isSkinnedMesh) continue;
        const id = `${A.id}|${B.id}`;
        let depth = 0;
        if (aabb.get(A)!.intersectsBox(aabb.get(B)!)) {
          const inv = B.matrixWorld.clone().invert();
          for (const p of pts.get(A)!) depth = Math.max(depth, shapes.get(B)!.depth(p.clone().applyMatrix4(inv)));
        }
        const e = clip.get(id) ?? { t: 0, depth: 0, min: Infinity, a: nameOf(A), b: nameOf(B) };
        e.min = Math.min(e.min, depth);
        if (depth > e.depth) {
          e.depth = depth;
          e.t = time(i);
        }
        clip.set(id, e);
      }
    }
  }

  lap('contact');
  notes.push(laps.join(', '));
  function touches(A: THREE.Mesh, B: THREE.Mesh, pts: Map<THREE.Mesh, THREE.Vector3[]>) {
    if ((B as THREE.SkinnedMesh).isSkinnedMesh) return false;
    const box = shapes.get(B)!.box.clone().expandByScalar(LIMITS.supportGap);
    const inv = B.matrixWorld.clone().invert();
    return pts.get(A)!.some((p) => box.containsPoint(p.clone().applyMatrix4(inv)));
  }
  function boxesTouch(A: THREE.Mesh, B: THREE.Mesh) {
    if ((A as THREE.SkinnedMesh).isSkinnedMesh || (B as THREE.SkinnedMesh).isSkinnedMesh) return false;
    return obbTouch(shapes.get(A)!.box, A.matrixWorld, shapes.get(B)!.box, B.matrixWorld, LIMITS.supportGap);
  }

  for (const e of floating.values()) {
    if (e.n < 2) continue;
    add({ check: 'B4', severity: 'S2', atSeconds: e.t, observed: `${(e as { label?: string }).label} floats: nothing holds it up`, expected: 'It rests on something, hangs from something or is held.' });
  }
  // One line per moving part is enough to find the cause.
  const reported = new Set<string>();
  for (const e of [...clip.values()].sort((p, q) => q.depth - p.depth)) {
    if (e.depth <= LIMITS.penetration || e.depth < e.min + 0.03 || reported.has(e.a)) continue;
    reported.add(e.a);
    add({ check: 'B5', severity: 'S2', atSeconds: e.t, observed: `${e.a} goes ${fmt(e.depth)} m into ${e.b}`, expected: 'Solid things do not pass through each other.' });
  }
  return { findings, notes };
}

/** Separating-axis test for two oriented boxes, with a margin in metres. */
function obbTouch(a: THREE.Box3, ma: THREE.Matrix4, b: THREE.Box3, mb: THREE.Matrix4, margin: number): boolean {
  const pa = corner8(a, ma);
  const pb = corner8(b, mb);
  const ax = [0, 1, 2].map((i) => v().setFromMatrixColumn(ma, i).normalize());
  const bx = [0, 1, 2].map((i) => v().setFromMatrixColumn(mb, i).normalize());
  const axes = [...ax, ...bx];
  for (const p of ax) for (const q of bx) {
    const c = p.clone().cross(q);
    if (c.lengthSq() > 1e-6) axes.push(c.normalize());
  }
  return axes.every((d) => {
    const [a0, a1] = span(pa, d);
    const [b0, b1] = span(pb, d);
    return a0 <= b1 + margin && b0 <= a1 + margin;
  });
}
const corner8 = (b: THREE.Box3, m: THREE.Matrix4) =>
  [0, 1, 2, 3, 4, 5, 6, 7].map((k) => v().set(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).applyMatrix4(m));
const span = (pts: THREE.Vector3[], d: THREE.Vector3): [number, number] => {
  let lo = Infinity;
  let hi = -Infinity;
  for (const p of pts) {
    const x = p.dot(d);
    lo = Math.min(lo, x);
    hi = Math.max(hi, x);
  }
  return [lo, hi];
};
