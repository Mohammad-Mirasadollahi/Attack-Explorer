import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '../anime-toon-materials';
import { cuffGeometry, elbowGeometry, handLines, faceDepth, flankGeometry,
  BONES, JOINT, OPEN_ARMS, PARENT, handGeometry, hairGeometry, headGeometry, inflate, shared, shoeGeometry, topGeometry, trouserGeometry,
  type BoneName, type HairCut, type TopCut,
} from './body';
import { FORE, UPPER, WRIST, armTo, bend, type Shoulder } from './arm';
import { findBar, type Bar, type GraspKind } from './grasp';
import { PALM as LEFT_PALM, applyPose, blend, curled, fist, forSide, relaxed, type HandBones, type Pose } from './hands';
import { markPerson, movedBy } from './tags';

/** Scene objects a person can wear on the head. */
export type Headwear = 'none' | 'cap' | 'hardhat' | 'beanie';

export interface PersonLook {
  name: string;
  skin?: number;
  hair?: HairCut;
  hairColor?: number;
  top?: TopCut;
  topColor?: number;
  trousers?: number;
  shoes?: number;
  headwear?: Headwear;
  headwearColor?: number;
  gloves?: number;
  /** Work vest or tabard over the top. */
  vest?: number;
  /** 1 is 1.76 m. */
  height?: number;
}

type Side = 'left' | 'right';
/** How the hand meets the target: straight from the shoulder, along its side, from above, or a fixed world direction. */
export type Approach = 'direct' | 'side' | 'above' | THREE.Vector3;
export interface Where { x: number; z: number; y?: number }

interface Walk { start: number; end: number; path: THREE.Vector3[]; length: number; steps: number; first: 0 | 1 }
interface Turn { start: number; end: number; heading: number }
export interface ReachStyle {
  /** How far the fingers close, 0 to 1. */
  grip?: number;
  approach?: Approach;
  /** World direction of the back of the hand. Read on every frame, so it may be updated. */
  back?: THREE.Vector3;
  /** Where the elbow points: left, up, forward of the body. */
  elbow?: THREE.Vector3;
  /** False keeps the trunk straight. */
  bend?: boolean;
  /** How far the shoulders turn towards this hand, in radians. It brings the elbow down when the hand is above the shoulder. */
  turn?: number;
  /** False leaves the eyes free. Otherwise they follow the working hand. A number between 0 and 1 follows it in part. */
  watch?: boolean | number;
  /**
   * How the hand holds the target. A firm grip (`grip` 0.7 or more) on an object that sits on a bar or handle becomes a `fist`
   * by itself: the hand turns along the handle and closes around it. `open` prevents this.
   */
  grasp?: GraspKind;
  /** Set by `Choreography` for things it has measured: the pose of the hand and the place of the thing in it. Read on every frame. */
  held?: Held;
}
/** A measured hold, in the space of a left hand. */
export interface Held {
  pose: Pose;
  seat: THREE.Vector3;
  /** The hand is turned for the wrist already. Turned any further, it would lose the thing. */
  firm?: boolean;
}
interface Reach extends ReachStyle { side: Side; target: THREE.Object3D | THREE.Vector3; start: number; hold: number; release: number; end: number; grip: number; bar?: Bar | null }
/** One reach, or several in the middle of a hand-over. `k` is the share that each style takes from the ones before it. */
interface Active { w: number; goal: THREE.Vector3; grip: number; bend: number; watch: number; turn: number; styles: { style: Reach; k: number; seat: THREE.Vector3; pose: Pose }[]; seat: THREE.Vector3; pose: Pose }
interface Span { start: number; full: number; release: number; end: number; amount: number }
interface Look { target: THREE.Object3D | THREE.Vector3; start: number; end: number }

const UP = new THREE.Vector3(0, 1, 0);
const J = Object.fromEntries(BONES.map((b) => [b, new THREE.Vector3(...JOINT[b])])) as Record<BoneName, THREE.Vector3>;
const THIGH = J.thighL.distanceTo(J.shinL);
const SHIN = J.shinL.distanceTo(J.footL);
/** Ball of the foot, relative to the ankle at rest. */
const BALL = new THREE.Vector3(0.006, -0.088, 0.112);
const PALM = LEFT_PALM;
/** A hand that hangs has slightly bent fingers. */
const IDLE = relaxed();
const ARM = UPPER + FORE + PALM.length();
const WALK_SPEED = 1.25;
const RAMP = 0.45;
/** Metres before and after a corner in which the body turns. */
const CORNER = 0.4;

const clamp = THREE.MathUtils.clamp;
export const ease = (x: number) => {
  const c = clamp(x, 0, 1);
  return c * c * c * (c * (c * 6 - 15) + 10);
};
const between = (t: number, a: number, b: number) => (b <= a ? (t >= b ? 1 : 0) : clamp((t - a) / (b - a), 0, 1));

/** Distance covered with an even speed-up and slow-down. */
export function travel(t: number, dur: number, dist: number) {
  const r = Math.min(RAMP, dur / 2);
  const v = dist / (dur - r);
  const x = clamp(t, 0, dur);
  if (x < r) return (v * x * x) / (2 * r);
  if (x > dur - r) return dist - (v * (dur - x) ** 2) / (2 * r);
  return v * (x - r / 2);
}

function along(path: THREE.Vector3[], s: number): { p: THREE.Vector3; heading: number } {
  let left = Math.max(0, s);
  for (let i = 1; i < path.length; i++) {
    const d = path[i].clone().sub(path[i - 1]);
    const l = d.length();
    if (left <= l || i === path.length - 1) {
      const k = Math.min(left, l) / (l || 1);
      const here = Math.atan2(d.x, d.z);
      // The body turns evenly around a corner: half of it before the corner, half after it.
      const before = i > 1 ? path[i - 1].clone().sub(path[i - 2]) : null;
      const next = path[i + 1]?.clone().sub(path[i]);
      const near = Math.min(CORNER, l / 2);
      const smooth = (x: number) => x * x * (3 - 2 * x);
      let heading = here;
      if (next && l - left < near) heading = here + shortest(here, Math.atan2(next.x, next.z)) * smooth(0.5 - (l - left) / near / 2);
      else if (before && left < near) heading = here - shortest(Math.atan2(before.x, before.z), here) * smooth(0.5 - left / near / 2);
      return { p: path[i - 1].clone().addScaledVector(d, k), heading };
    }
    left -= l;
  }
  return { p: path[0].clone(), heading: 0 };
}
const shortest = (a: number, b: number) => ((((b - a) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;

/** World rotation that takes a rest direction and its reference side to new ones. */
function aim(restDir: THREE.Vector3, restSide: THREE.Vector3, dir: THREE.Vector3, side: THREE.Vector3): THREE.Quaternion {
  const basis = (d: THREE.Vector3, s: THREE.Vector3) => {
    const y = d.clone().normalize();
    const x = s.clone().addScaledVector(y, -s.dot(y));
    if (x.lengthSq() < 1e-8) x.set(1, 0, 0).addScaledVector(y, -y.x);
    x.normalize();
    return new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y));
  };
  return new THREE.Quaternion().setFromRotationMatrix(basis(dir, side).multiply(basis(restDir, restSide).transpose()));
}

/**
 * A person whose whole performance is a function of time, so the timeline can be scrubbed.
 * Queue actions while building the scene, then call `at(t)` from the scene's update.
 * Planted feet are fixed in the world by construction; hands reach by solving the arm.
 */
export class Person {
  readonly root = new THREE.Group();
  /** Follow these with carried things. They sit in the palm. */
  readonly hands: Record<Side, THREE.Object3D> = { left: new THREE.Object3D(), right: new THREE.Object3D() };
  readonly bones = {} as Record<BoneName, THREE.Bone>;
  private readonly feet: [THREE.Object3D, THREE.Object3D] = [new THREE.Object3D(), new THREE.Object3D()];
  private readonly walks: Walk[] = [];
  private readonly turns: Turn[] = [];
  private readonly reaches: Reach[] = [];
  private readonly bends: Span[] = [];
  private readonly sits: (Span & { height: number })[] = [];
  private readonly looks: Look[] = [];
  private readonly irises: THREE.Mesh[] = [];
  private readonly made: { dispose: () => void }[] = [];
  private readonly seed: number;

  constructor(private readonly look: PersonLook, materials: AnimeMaterialLibrary, private readonly home: Where & { heading?: number }) {
    this.root.name = look.name;
    this.seed = [...look.name].reduce((a, c) => a + c.charCodeAt(0), 0) % 7;
    const skeleton = new THREE.Group();
    skeleton.name = `${look.name} body`;
    this.root.add(skeleton);
    skeleton.scale.setScalar(look.height ?? 1);
    for (const b of BONES) {
      const bone = new THREE.Bone();
      bone.name = b;
      this.bones[b] = bone;
      const p = PARENT[b];
      bone.position.copy(p ? J[b].clone().sub(J[p]) : J[b]);
      (p ? this.bones[p] : skeleton).add(bone);
    }
    this.dress(skeleton, materials);
    for (const [side, s] of [['left', 1], ['right', -1]] as const) {
      const hand = this.hands[side];
      hand.name = `${look.name} ${side} hand`;
      hand.position.set(PALM.x * s, PALM.y, PALM.z);
      this.bones[side === 'left' ? 'handL' : 'handR'].add(hand);
      const ball = this.feet[side === 'left' ? 0 : 1];
      ball.position.set(BALL.x * s, BALL.y, BALL.z);
      this.bones[side === 'left' ? 'footL' : 'footR'].add(ball);
    }
    markPerson(this.root, { feet: this.feet, hands: this.hands });
    movedBy(this.root, { kind: 'self' });
  }

  /* ----- actions, in seconds of the scene timeline ----- */

  /** Walks through the given points. Returns the arrival time. Speed defaults to a normal pace. */
  walk(start: number, points: Where[], end?: number): number {
    const from = this.placeAt(start);
    const path = [from.p, ...points.map((p) => new THREE.Vector3(p.x, p.y ?? this.home.y ?? 0, p.z))];
    let length = 0;
    for (let i = 1; i < path.length; i++) length += path[i].distanceTo(path[i - 1]);
    if (length < 0.05) return start;
    const steps = Math.max(1, Math.ceil(length / (0.52 * (this.look.height ?? 1)) - 0.15));
    const stop = end ?? start + length / WALK_SPEED + RAMP;
    this.walks.push({ start, end: stop, path, length, steps, first: 0 });
    this.walks.sort((a, b) => a.start - b.start);
    return stop;
  }

  /** Turns on the spot with small steps. Heading 0 faces +Z, positive turns towards +X. */
  turn(start: number, heading: number, end = start + 0.8): number {
    this.turns.push({ start, end, heading });
    this.turns.sort((a, b) => a.start - b.start);
    return end;
  }

  /**
   * Moves a hand to a target, keeps it there and lets go. With an object as target the hand follows it.
   * `hold` is when the hand arrives, `release` when it lets go.
   */
  reach(side: Side, target: THREE.Object3D | THREE.Vector3, when: { start: number; hold: number; release: number; end?: number }, opts: ReachStyle = {}): void {
    this.reaches.push({ ...opts, side, target, ...when, end: when.end ?? when.release + 0.6, grip: opts.grip ?? 0.55 });
  }

  /** The reach that was queued last, for a hold that is measured later. */
  lastReach(): ReachStyle {
    return this.reaches.at(-1)!;
  }

  /** Knees and back bend, 0 to 1, for lifting something from the floor. */
  crouch(start: number, full: number, release: number, end: number, amount = 1): void {
    this.bends.push({ start, full, release, end, amount });
  }

  sit(start: number, seated: number, stand: number, end: number, seatHeight = 0.46): void {
    this.sits.push({ start, full: seated, release: stand, end, amount: 1, height: seatHeight });
  }

  /** To look at a person, give `person.bones.head`. The root of a person lies on the floor. */
  lookAt(start: number, target: THREE.Object3D | THREE.Vector3, end: number): void {
    this.looks.push({ start, end, target });
  }

  /* ----- evaluation ----- */

  placeAt(t: number): { p: THREE.Vector3; heading: number; speed: number; walk: Walk | null; s: number } {
    let p = new THREE.Vector3(this.home.x, this.home.y ?? 0, this.home.z);
    let heading = this.home.heading ?? 0;
    let speed = 0;
    let active: Walk | null = null;
    let s = 0;
    const events = [...this.walks.map((w) => ({ at: w.start, w })), ...this.turns.map((u) => ({ at: u.start, u }))].sort((a, b) => a.at - b.at);
    for (const e of events) {
      if (t < e.at) break;
      if ('w' in e) {
        const w = e.w;
        const dur = w.end - w.start;
        const x = travel(t - w.start, dur, w.length);
        const a = along(w.path, x);
        const settle = ease((t - w.start) / Math.min(0.5, dur * 0.5));
        heading += shortest(heading, a.heading) * settle;
        p = a.p;
        if (t < w.end) {
          speed = (travel(t - w.start + 0.02, dur, w.length) - x) / 0.02;
          active = w;
          s = x;
        }
      } else heading += shortest(heading, e.u.heading) * ease(between(t, e.u.start, e.u.end));
    }
    return { p, heading, speed, walk: active, s };
  }

  /** Outside of one ear, in the space of the head bone. A knitted hat or long hair lies between ear and telephone. */
  ear(side: Side): THREE.Vector3 {
    const out = this.look.headwear === 'beanie' || this.look.hair === 'long' ? 0.101 : 0.092;
    return new THREE.Vector3(side === 'left' ? out : -out, 0.082, -0.016);
  }

  /** Metres walked so far. Wheels that the person pushes turn by this. */
  distanceAt(t: number): number {
    return this.walks.reduce((sum, w) => sum + travel(t - w.start, w.end - w.start, w.length), 0);
  }

  /** Which leg leads while walking, from -1 (right) to 1 (left). Arms swing against it. */
  leadAt(t: number): number {
    const { heading, speed } = this.placeAt(t);
    const apart = this.footAt(t, 0).p.sub(this.footAt(t, 1).p);
    return clamp(apart.dot(new THREE.Vector3(Math.sin(heading), 0, Math.cos(heading))) / 0.7, -1, 1) * Math.min(1, clamp(speed / WALK_SPEED, 0, 1.2) * 1.5);
  }

  /** The times between `from` and `to` in which the person is on the way for more than a step or two. Short stops in between count as walking. */
  waysBetween(from: number, to: number): { start: number; end: number }[] {
    const ways: { start: number; end: number; length: number }[] = [];
    for (const w of this.walks) {
      if (w.end <= from || w.start >= to) continue;
      const last = ways.at(-1);
      if (last && w.start - last.end < 1.6) Object.assign(last, { end: w.end, length: last.length + w.length });
      else ways.push({ start: w.start, end: w.end, length: w.length });
    }
    return ways.filter((w) => w.length > 0.8);
  }

  /** World position of the ball of one foot, its lift phase and pitch. */
  private footAt(t: number, side: 0 | 1): { p: THREE.Vector3; yaw: number; pitch: number } {
    const w = [...this.walks].reverse().find((x) => t >= x.start);
    const lateral = (side ? -1 : 1) * 0.112;
    const H = this.look.height ?? 1;
    const spot = (at: { p: THREE.Vector3; heading: number }) =>
      at.p.clone().add(new THREE.Vector3(lateral * H, 0, 0.09 * H).applyAxisAngle(UP, at.heading));
    // A turn that begins during the last steps of a walk: the body starts to turn, the feet follow once both stand.
    const lastTurn = this.turns
      .filter((x) => !w || x.start > w.start)
      .map((x) => {
        const start = w ? Math.max(x.start, w.end) : x.start;
        const next = Math.min(...this.walks.filter((y) => y.start >= start).map((y) => y.start));
        return { start, end: Math.max(start + 1e-3, Math.min(next, Math.max(x.end, start + 0.4))), done: x.end };
      })
      .filter((x) => t >= x.start)
      .at(-1);
    if (lastTurn) {
      // Pairs of small steps: first the foot on the side of the turn, then the other.
      // A large turn takes several pairs, because the legs would cross in a single one.
      const before = this.footAt(lastTurn.start - 1e-4, side);
      const goal = this.placeAt(Math.max(lastTurn.end, lastTurn.done) + 1e-4);
      const angle = shortest(before.yaw, goal.heading);
      const pairs = Math.max(1, Math.ceil(Math.abs(angle) / 1.1));
      const first = side === (angle > 0 ? 0 : 1);
      const spent = between(t, lastTurn.start, lastTurn.end) * pairs;
      const n = Math.min(pairs - 1, Math.floor(spent));
      const stand = (i: number) => (i === 0 ? { p: before.p, yaw: before.yaw } : { p: spot({ p: goal.p, heading: goal.heading - angle * (1 - i / pairs) }), yaw: before.yaw + angle * (i / pairs) });
      const [a, b] = [stand(n), stand(n + 1)];
      const k = first ? between(spent - n, 0, 0.5) : between(spent - n, 0.5, 1);
      const e = ease(k);
      const p = a.p.clone().lerp(b.p, e);
      p.y += Math.sin(Math.PI * k) * Math.min(0.06, (a.p.distanceTo(b.p) + Math.abs(angle / pairs) * 0.1) * 0.4);
      return { p, yaw: a.yaw + (b.yaw - a.yaw) * e, pitch: 0 };
    }
    if (!w) return { p: spot(this.placeAt(t)), yaw: this.placeAt(t).heading, pitch: 0 };

    const step = w.length / w.steps;
    const s = travel(t - w.start, w.end - w.start, w.length) / step;
    const n = w.steps;
    const start = this.footBefore(w, side);
    const plant = (j: number) => (j <= 0 ? start : (() => {
      const a = along(w.path, Math.min(j, n) * step);
      return { p: spot(a), yaw: a.heading };
    })());
    // Step j is made by this foot when j has this foot's parity. It lands half a step ahead of the body.
    const mine = side === w.first ? 1 : 0;
    let from = plant(0);
    for (let j = 1; j <= n + 1; j++) {
      if (j % 2 !== mine) continue;
      const lift = Math.max(0, j === n + 1 ? n - 0.52 : j - 1.28);
      const land = j === n + 1 ? n - 0.002 : j - 0.5;
      const to = plant(j);
      if (s < lift) {
        const roll = j > 1 ? ease(between(s, lift - 0.3, lift)) : 0;
        return { ...from, pitch: roll * 0.55 };
      }
      if (s < land) {
        const k = between(s, lift, land);
        const e = k * k * (3 - 2 * k);
        const p = from.p.clone().lerp(to.p, e);
        const far = Math.min(1, from.p.distanceTo(to.p) / step);
        p.y += Math.sin(Math.PI * Math.pow(k, 0.8)) * 0.075 * far;
        const rolled = j > 1 ? 0.55 : 0.2 * Math.sin(Math.PI * Math.min(1, k * 2));
        const pitch = k < 0.55 ? rolled * (1 - ease(k / 0.55)) : -0.22 * Math.sin(Math.PI * between(k, 0.55, 1)) * far;
        return { p, yaw: from.yaw + shortest(from.yaw, to.yaw) * e, pitch };
      }
      from = to;
    }
    return { ...from, pitch: 0 };
  }

  private footBefore(w: Walk, side: 0 | 1): { p: THREE.Vector3; yaw: number } {
    const { p, yaw } = this.footAt(w.start - 1e-4, side);
    return { p, yaw };
  }

  private static amount(list: Span[], t: number): number {
    let a = 0;
    for (const s of list) a = Math.max(a, s.amount * ease(between(t, s.start, s.full)) * (1 - ease(between(t, s.release, s.end))));
    return a;
  }

  /** Poses the whole body for time t. */
  at(t: number): void {
    const H = this.look.height ?? 1;
    const B = this.bones;
    const place = this.placeAt(t);
    const { p, heading } = place;
    const yaw = new THREE.Quaternion().setFromAxisAngle(UP, heading);
    const crouch = Person.amount(this.bends, t);
    const sit = Person.amount(this.sits, t);
    const seat = this.sits.find((x) => t >= x.start && t <= x.end)?.height ?? 0.46;
    const stride = clamp(place.speed / WALK_SPEED, 0, 1.2);
    const feet = [this.footAt(t, 0), this.footAt(t, 1)] as const;

    this.root.position.copy(p);
    this.root.quaternion.copy(yaw);
    this.root.updateMatrixWorld(true);
    const parentWorld = this.root.parent ? this.root.parent.matrixWorld.clone() : new THREE.Matrix4();
    const parentQ = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(parentWorld));
    const world = (v: THREE.Vector3) => v.clone().applyMatrix4(parentWorld);
    const facing = parentQ.clone().multiply(yaw);
    const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(facing);
    const right = new THREE.Vector3(-1, 0, 0).applyQuaternion(facing);

    // Drives arm swing and hip twist.
    const lead = this.leadAt(t);
    const breath = Math.sin(t * 1.7 + this.seed) * 0.006;
    // Standing people shift their weight slowly from one leg to the other.
    const sway = Math.sin(t * 0.8 + this.seed * 2) * 0.016 * Math.max(0, 1 - stride) * (1 - sit);

    /* ankles from the planted balls */
    const ankles = feet.map((f, i) => {
      const q = parentQ.clone().multiply(new THREE.Quaternion().setFromAxisAngle(UP, f.yaw)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), f.pitch));
      const off = new THREE.Vector3(BALL.x * (i ? -1 : 1), BALL.y, BALL.z).multiplyScalar(H).applyQuaternion(q);
      return { q, p: world(f.p).sub(off) };
    });

    /* pelvis: as high as both legs allow, lowered for crouching and sitting */
    const hipQ = facing.clone().multiply(new THREE.Quaternion().setFromAxisAngle(UP, -lead * 0.12));
    const centre = world(p);
    const pelvis = centre.clone().addScaledVector(right, sway).addScaledVector(forward, -0.012 * H - crouch * 0.16 - sit * 0.3);
    const reachLen = (THIGH + SHIN) * H * 0.992;
    let top = centre.y + JOINT.hips[1] * H;
    ankles.forEach((a, i) => {
      const hip = new THREE.Vector3((i ? -1 : 1) * JOINT.thighL[0], JOINT.thighL[1] - JOINT.hips[1], 0).multiplyScalar(H).applyQuaternion(hipQ);
      const flat = Math.hypot(pelvis.x + hip.x - a.p.x, pelvis.z + hip.z - a.p.z);
      top = Math.min(top, a.p.y + Math.sqrt(Math.max(0.05, reachLen * reachLen - flat * flat)) - hip.y);
    });
    const crouched = centre.y + 0.52 * H;
    const seated = centre.y + seat + 0.1 * H;
    pelvis.y = THREE.MathUtils.lerp(THREE.MathUtils.lerp(top, Math.min(top, crouched), crouch), Math.min(top, seated), sit);

    /* reaching: how far must the trunk help? */
    const act = (['left', 'right'] as const).map((side) => this.reachAt(t, side));
    let lean = crouch * 0.62 + 0.03 * stride + sit * 0.04;
    let twist = lead * 0.1;
    act.forEach((r, i) => {
      if (r) twist += (i ? -1 : 1) * r.turn;
      if (!r || !r.bend) return;
      // Where the shoulder would be for a given lean, with the hips going back to keep the balance.
      const shoulderAt = (a: number) =>
        new THREE.Vector3((i ? -1 : 1) * 0.183, 0.468 * Math.cos(a * 0.8), 0.468 * Math.sin(a * 0.8) - Math.sin(a) * 0.17).multiplyScalar(H).applyQuaternion(facing).add(pelvis);
      const base = lean;
      const missing = (a: number) => shoulderAt(a).distanceTo(r.goal) - ARM * H * 0.95;
      let need = base;
      let [before, now] = [0, missing(base)];
      while (need < 1.1 && now > 0) {
        need += 0.03;
        [before, now] = [now, missing(need)];
      }
      // The exact lean between the last two steps, or the body would move in jerks.
      if (need > base && now <= 0) need -= (0.03 * now) / (now - before);
      // Out of reach even when bending: then bending does not help, and the scene must bring the person closer.
      need = THREE.MathUtils.lerp(need, Math.min(need, base + 0.3), now > 0 ? 1 : THREE.MathUtils.smoothstep(need, 0.9, 1.1));
      lean = Math.max(lean, base + (need - base) * r.w * r.bend);
      const to = r.goal.clone().sub(shoulderAt(need)).setY(0);
      // An arm that crosses the body brings its shoulder along, or the shoulder would fold.
      const across = clamp(to.dot(right) * (i ? -1 : 1) * 1.7, 0, 0.6);
      twist += r.w * r.bend * (i ? 1 : -1) * ((act[1 - i] ? 0 : clamp(to.dot(forward) * 0.4, 0, 0.25)) + across * (1 - 0.6 * (act[1 - i]?.w ?? 0)));
    });
    twist = clamp(twist, -0.75, 0.75);
    lean = Math.min(lean, 1.15);
    const setWorld = (bone: THREE.Bone, q: THREE.Quaternion) => {
      const pq = bone.parent!.getWorldQuaternion(new THREE.Quaternion());
      bone.quaternion.copy(pq.invert().multiply(q));
      bone.updateMatrixWorld(true);
    };
    /* the hand of an active reach: its direction, its back, and where that puts the wrist */
    const pose = (r: Active, style: Reach, sgn: number, shoulder: THREE.Vector3) => {
      const outward = new THREE.Vector3(sgn, 0, 0).applyQuaternion(facing);
      const approach = style.approach ?? 'direct';
      let dir: THREE.Vector3;
      if (approach === 'side') dir = forward.clone().addScaledVector(UP, -0.3).normalize();
      else if (approach === 'above') dir = forward.clone().multiplyScalar(0.8).addScaledVector(UP, -0.6).normalize();
      else dir = approach === 'direct' ? r.goal.clone().sub(shoulder).normalize() : approach.clone().normalize();
      // The back of the hand: outwards when gripping a side, upwards when pressing or taking.
      const back = style.back ?? (approach === 'side' ? outward : outward.clone().multiplyScalar(0.35).addScaledVector(UP, 0.94).addScaledVector(forward, dir.y < -0.75 ? 0.8 : 0));
      if (style.bar) {
        // Along the handle, with the thumb inwards on a lying one and upwards on a standing one.
        const axis = style.bar.axis.clone().transformDirection(style.bar.mesh.matrixWorld);
        const thumb = dir.clone().cross(back).multiplyScalar(sgn).normalize().addScaledVector(UP, 0.8);
        if (axis.dot(thumb) < 0) axis.negate();
        dir = dir.clone().addScaledVector(axis, -dir.dot(axis));
        if (dir.lengthSq() < 0.04) dir.copy(forward).addScaledVector(axis, -forward.dot(axis));
        dir.normalize();
        return aim(new THREE.Vector3(0, -1, 0), new THREE.Vector3(sgn, 0, 0), dir, axis.cross(dir).multiplyScalar(sgn));
      }
      return aim(new THREE.Vector3(0, -1, 0), new THREE.Vector3(sgn, 0, 0), dir, back);
    };
    /** The arm of one side: where its elbow hangs to. */
    const armAt = (r: Active | null, sgn: number, at: THREE.Vector3): Shoulder => {
      const chestQ = facing.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(lean * 0.35, twist, 0, 'YXZ')));
      const pole = new THREE.Vector3(sgn * 0.45, -0.75, -0.55);
      for (const { style, k } of r?.styles ?? []) pole.lerp(style.elbow ?? new THREE.Vector3(sgn * 0.45, -0.75, -0.55), k * r!.w);
      return { at, outward: new THREE.Vector3(sgn, 0, 0).applyQuaternion(facing), pole: pole.applyQuaternion(chestQ), size: H, free: r?.styles.reduce((x, { style, k }) => THREE.MathUtils.lerp(x, style.elbow ? 0.4 : 1, k), 1) };
    };
    const along = (q: THREE.Quaternion) => new THREE.Vector3(0, -1, 0).applyQuaternion(q);
    const wristOf = (goal: THREE.Vector3, seat: THREE.Vector3, sgn: number, q: THREE.Quaternion) => goal.clone().sub(forSide(seat, sgn).multiplyScalar(H).applyQuaternion(q));
    /**
     * The turn of the hand of a reach. A fist turns about its bar, and any hand gives way a
     * little where the wrist would still be bent too far. Seat and pose of the reach follow.
     */
    const settled = (r: Active, sgn: number, at: THREE.Vector3): THREE.Quaternion => {
      const arm = armAt({ ...r, w: 1 }, sgn, at);
      let work: THREE.Quaternion | null = null;
      for (const { style, k, seat, pose: shape } of r.styles) {
        let one = { q: pose(r, style, sgn, at), seat, pose: shape };
        if (!style.held?.firm) {
          const axis = style.bar?.axis.clone().transformDirection(style.bar.mesh.matrixWorld);
          for (let n = 0; n < 3; n++) {
            const hand = along(one.q);
            const { fore, angle } = armTo(arm, wristOf(r.goal, one.seat, sgn, one.q), hand);
            const over = Math.max(0, angle - WRIST * 0.95);
            if (!over) break;
            const about = axis ?? hand.clone().cross(fore).normalize();
            const [from, to] = [hand.clone().projectOnPlane(about), fore.clone().projectOnPlane(about)];
            const way = Math.atan2(from.clone().cross(to).dot(about), from.dot(to));
            const most = axis ? 0.4 : 0.12;
            one = { ...one, q: new THREE.Quaternion().setFromAxisAngle(about, clamp(way, -1, 1) * Math.min(1, most * (over / (over + 0.15)) / Math.max(0.2, Math.min(1, Math.abs(way))))).multiply(one.q) };
          }
        }
        if (!work) {
          work = one.q;
          r.seat = one.seat.clone();
          r.pose = one.pose;
        } else {
          work.slerp(one.q, k);
          r.seat.lerp(one.seat, k);
          r.pose = blend(r.pose, one.pose, k);
        }
      }
      return work!;
    };
    B.hips.parent!.updateMatrixWorld(true);
    const upright = pelvis.clone();
    const trunk = (part: number, tw: number) => facing.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(lean * part + breath, tw, sway * 2, 'YXZ')));
    const bendTrunk = () => {
      // Hips go back as the trunk goes forward, which keeps the balance over the feet.
      pelvis.copy(upright);
      if (sit < 0.5) pelvis.addScaledVector(forward, -Math.sin(lean) * 0.17 * H);
      B.hips.position.copy(B.hips.parent!.worldToLocal(pelvis.clone()));
      setWorld(B.hips, hipQ.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(lean * 0.22 - sit * 0.08, stride > 0.05 ? 0 : twist * 0.25, 0, 'YXZ'))));
      setWorld(B.spine, trunk(0.55, twist * 0.5));
      setWorld(B.chest, trunk(1, twist));
    };
    bendTrunk();
    const turns = act.map((r, i) => (r ? settled(r, i ? -1 : 1, B[i ? 'upperArmR' : 'upperArmL'].getWorldPosition(new THREE.Vector3())) : null));
    // The first guess of the lean is close. Correct it by the distance that is really missing.
    const most = Math.min(1.25, lean + 0.6);
    for (let k = 0; k < 8 && act.some((r) => r && r.bend > 0); k++) {
      let missing = 0;
      act.forEach((r, i) => {
        if (!r || !r.bend) return;
        const shoulder = B[i ? 'upperArmR' : 'upperArmL'].getWorldPosition(new THREE.Vector3());
        missing = Math.max(missing, (wristOf(r.goal, r.seat, i ? -1 : 1, turns[i]!).distanceTo(shoulder) - (UPPER + FORE) * H * 0.985) * r.w * r.bend);
      });
      if (missing <= 0.001) break;
      lean = Math.min(most, lean + missing * 1.8);
      bendTrunk();
    }

    /* legs */
    (['L', 'R'] as const).forEach((s, i) => {
      const a = ankles[i];
      const hip = B[`thigh${s}`].getWorldPosition(new THREE.Vector3());
      const toe = new THREE.Vector3(0, 0, 1).applyQuaternion(parentQ.clone().multiply(new THREE.Quaternion().setFromAxisAngle(UP, feet[i].yaw)));
      const pole = toe.clone().multiplyScalar(0.6).add(forward).addScaledVector(right, (i ? 1 : -1) * (0.12 + crouch * 0.35));
      const { mid, end } = bend(hip, a.p, THIGH * H, SHIN * H, pole);
      const side = right.clone().negate();
      setWorld(B[`thigh${s}`], aim(J[`shin${s}`].clone().sub(J[`thigh${s}`]), new THREE.Vector3(1, 0, 0), mid.clone().sub(hip), side));
      setWorld(B[`shin${s}`], aim(J[`foot${s}`].clone().sub(J[`shin${s}`]), new THREE.Vector3(1, 0, 0), end.clone().sub(mid), side));
      setWorld(B[`foot${s}`], a.q);
    });

    /* arms */
    (['L', 'R'] as const).forEach((s, i) => {
      const sgn = i ? -1 : 1;
      const shoulder = B[`upperArm${s}`].getWorldPosition(new THREE.Vector3());
      // The elbow hangs down with its weight, also when the trunk leans forward.
      const swing = -sgn * lead * 0.52;
      const relaxed = new THREE.Vector3(sgn * (0.026 + 0.02 * crouch), -(UPPER + FORE) * 0.965, 0.03 + swing * 0.42 + stride * 0.05).multiplyScalar(H).applyQuaternion(facing).add(shoulder);
      relaxed.y += Math.abs(swing) * 0.07 * H;
      if (sit > 0) relaxed.lerp(shoulder.clone().add(new THREE.Vector3(sgn * -0.02, -0.38, 0.32).multiplyScalar(H).applyQuaternion(facing)), sit);
      const r = act[i];
      const goal = relaxed.clone();
      const outward = new THREE.Vector3(sgn, 0, 0).applyQuaternion(facing);
      let work: THREE.Quaternion | null = null;
      if (r) {
        work = turns[i]!;
        const wrist = wristOf(r.goal, r.seat, sgn, work);
        const arc = Math.sin(Math.PI * r.w) * 0.05;
        goal.lerp(wrist, r.w);
        goal.y += arc;
      }
      const arm = armAt(r, sgn, shoulder);
      const { mid, end } = armTo(arm, goal, work ? along(work) : goal.clone().sub(shoulder).normalize(), work ? r!.w : 0);
      const hinge = mid.clone().sub(shoulder).projectOnPlane(end.clone().sub(shoulder).normalize());
      if (hinge.lengthSq() < 1e-6) hinge.copy(arm.pole);
      setWorld(B[`upperArm${s}`], aim(J[`foreArm${s}`].clone().sub(J[`upperArm${s}`]), new THREE.Vector3(sgn * 0.45, 0, -0.55), mid.clone().sub(shoulder), hinge));
      const foreRest = J[`hand${s}`].clone().sub(J[`foreArm${s}`]);
      const foreDir = end.clone().sub(mid).normalize();
      setWorld(B[`foreArm${s}`], aim(foreRest, new THREE.Vector3(sgn * 0.45, 0, -0.55), foreDir, hinge));
      const w = r?.w ?? 0;
      const idle = aim(new THREE.Vector3(0, -1, 0), new THREE.Vector3(sgn, 0, 0), foreDir, outward);
      setWorld(B[`hand${s}`], work ? idle.slerp(work, w) : idle);
      const parts: HandBones = { index: B[`index${s}`], indexTip: B[`indexTip${s}`], middle: B[`middle${s}`], middleTip: B[`middleTip${s}`], fingers: B[`fingers${s}`], fingerTips: B[`fingerTips${s}`], thumb: B[`thumb${s}`], thumbTip: B[`thumbTip${s}`] };
      applyPose(parts, sgn, r ? blend(IDLE, r.pose, w) : IDLE);
      // The marker of the hand lies where the thing is held.
      this.hands[i ? 'right' : 'left'].position.copy(forSide(r ? PALM.clone().lerp(r.seat, w) : PALM, sgn));
    });

    /* head: looks at the active target, else at the working hand, else ahead */
    const eye = B.head.getWorldPosition(new THREE.Vector3());
    const want = new THREE.Vector3();
    let total = 0;
    const add = (v: THREE.Vector3, w: number) => {
      if (w <= 0) return;
      want.addScaledVector(v.clone().sub(eye).normalize(), w);
      total += w;
    };
    for (const l of this.looks) add(targetPoint(l.target), 2 * ease(between(t, l.start, l.start + 0.45)) * (1 - ease(between(t, l.end - 0.45, l.end))));
    act.forEach((r) => r && add(r.goal, r.w * r.watch));
    add(eye.clone().add(forward).add(new THREE.Vector3(0, -0.06, 0)), Math.max(0.05, 1 - total));
    const local = want.normalize().applyQuaternion(facing.clone().invert());
    // Somebody who waits looks around a little.
    const idle = Math.max(0, 1 - total) * (Math.sin(t * 0.55 + this.seed * 1.7) * 0.16 + Math.sin(t * 0.21 + this.seed) * 0.1);
    const hy = clamp(Math.atan2(local.x, local.z) + idle, -1.15, 1.15);
    // The eyes take a part of a low look, and the neck leans forward, so the chin stays clear of the collar.
    const low = clamp(-Math.asin(clamp(local.y, -1, 1)), -0.6, 0.95);
    const hp = low > 0 ? Math.min(0.52, low * 0.72) : low;
    for (const iris of this.irises) iris.position.y = iris.userData.y - clamp((low - hp) * 0.011, 0, 0.0035);
    const chestTurn = twist;
    setWorld(B.neck, facing.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(lean * 0.45 + Math.max(0, hp) * 0.75 + Math.min(0, hp) * 0.35, chestTurn + (hy - chestTurn) * 0.4, 0, 'YXZ'))));
    setWorld(B.head, facing.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(hp + 0.02, hy, 0, 'YXZ'))));
    this.root.updateMatrixWorld(true);
  }

  private reachAt(t: number, side: Side): Active | null {
    let best: Active | null = null;
    const mine = this.reaches.filter((r) => r.side === side && t >= r.start && t <= r.end);
    for (const r of mine) {
      const w = ease(between(t, r.start, r.hold)) * (1 - ease(between(t, r.release, r.end)));
      const { goal, seat, pose } = Person.hold(r);
      const bends = r.bend === false ? 0 : 1;
      const watches = Number(r.watch ?? true);
      const turn = w * (r.turn ?? 0);
      if (!best) best = { w, goal, grip: r.grip, bend: bends, watch: watches, turn, styles: [{ style: r, k: 1, seat: seat.clone(), pose }], seat, pose };
      else {
        // Hand over from one target to the next without dropping the arm.
        const k = w / Math.max(1e-6, w + best.w);
        const mix = (a: number, b: number) => THREE.MathUtils.lerp(a, b, k);
        best = { w: Math.max(w, best.w), goal: best.goal.lerp(goal, k), grip: mix(best.grip, r.grip), bend: mix(best.bend, bends), watch: mix(best.watch, watches), turn: Math.max(best.turn, turn), styles: [...best.styles, { style: r, k, seat: seat.clone(), pose }], seat: best.seat.lerp(seat, k), pose: blend(best.pose, pose, k) };
      }
    }
    return best;
  }

  /** Where the hand of a reach goes, what it looks like there, and which point of it lies on the goal. */
  private static hold(r: Reach): { goal: THREE.Vector3; seat: THREE.Vector3; pose: Pose } {
    const goal = targetPoint(r.target);
    if (r.held) return { goal, seat: r.held.seat.clone(), pose: r.held.pose };
    // Looked for at the first use, when everything stands in its place.
    if (r.bar === undefined) r.bar = r.target instanceof THREE.Object3D && r.target.parent && (r.grasp ? r.grasp === 'fist' : r.grip >= 0.7) ? findBar(goal, r.target.parent) : null;
    if (r.bar) {
      const { mesh, middle, axis, radius } = r.bar;
      mesh.updateWorldMatrix(true, false);
      const on = goal.clone().applyMatrix4(mesh.matrixWorld.clone().invert()).sub(middle);
      goal.copy(middle).addScaledVector(axis, on.dot(axis)).applyMatrix4(mesh.matrixWorld);
      return { goal, ...fist(radius) };
    }
    return { goal, seat: PALM.clone(), pose: r.grasp === 'fist' ? fist(0.014).pose : curled(r.grip) };
  }

  dispose(): void {
    for (const m of this.made) m.dispose();
  }

  /* ----- clothes ----- */

  private dress(skeleton: THREE.Object3D, lib: AnimeMaterialLibrary): void {
    const L = this.look;
    const mat = (c: number) => {
      const m = lib.createToonMaterial(c);
      this.made.push(m);
      return m;
    };
    const bones = BONES.map((b) => this.bones[b]);
    // Bones rest world-aligned, so the inverse bind matrix is a plain shift.
    const skel = new THREE.Skeleton(bones, BONES.map((b) => new THREE.Matrix4().makeTranslation(-J[b].x, -J[b].y, -J[b].z)));
    // Tops are grown with open arms, so for them the arm bones also undo that turn about the shoulder.
    const open = new THREE.Skeleton(bones, BONES.map((b) => {
      const arm = /^(upperArm|foreArm|hand|fingers|fingerTips|middle|middleTip|index|indexTip|thumb|thumbTip)([LR])$/.exec(b);
      const shift = new THREE.Matrix4().makeTranslation(-J[b].x, -J[b].y, -J[b].z);
      if (!arm) return shift;
      const s = J[`upperArm${arm[2] as 'L' | 'R'}`];
      return shift.multiply(new THREE.Matrix4().makeTranslation(s.x, s.y, s.z)).multiply(new THREE.Matrix4().makeRotationZ(arm[2] === 'L' ? -OPEN_ARMS : OPEN_ARMS)).multiply(new THREE.Matrix4().makeTranslation(-s.x, -s.y, -s.z));
    }));
    this.made.push(skel, open);
    // Loose clothes make the shoulders wide, so the head is a little larger than in the plain body.
    this.bones.head.scale.setScalar(1.06);
    const wear = (name: string, key: string, grow: () => THREE.BufferGeometry, m: THREE.Material, ink = 0.0045, fit = skel) => {
      const g = shared(key, grow);
      const o = new THREE.SkinnedMesh(g, m);
      o.name = `${L.name} ${name}`;
      o.castShadow = true;
      // Arms and caps would throw blotches on cloth and face. The colour steps alone model the body.
      o.receiveShadow = false;
      o.frustumCulled = false;
      o.bind(fit, new THREE.Matrix4());
      skeleton.add(o);
      this.made.push(g);
      if (ink) {
        const og = shared(`${key} ink`, () => inflate(g, ink));
        const line = new THREE.SkinnedMesh(og, lib.inkOutlineMaterial);
        line.frustumCulled = false;
        line.bind(fit, new THREE.Matrix4());
        skeleton.add(line);
        this.made.push(og);
      }
    };
    const skinMat = mat(L.skin ?? 0xe0ac86);
    // Skin in shade stays warm instead of turning grey under the sky light.
    skinMat.emissive.setHex(L.skin ?? 0xe0ac86).multiply(new THREE.Color(0.75, 0.42, 0.3));
    skinMat.emissiveIntensity = 0.42;
    const dark = mat(0x1c1917);
    const lineMat = mat(new THREE.Color(L.gloves ?? L.skin ?? 0xe0ac86).multiplyScalar(0.32).getHex());
    wear('head', 'head', headGeometry, skinMat, 0.003);
    const topMat = mat(L.topColor ?? 0x3b6ea5);
    const under = L.vest !== undefined;
    wear('top', `top ${L.top ?? 'shirt'}${under ? ' under' : ''}`, () => topGeometry(L.top ?? 'shirt', under), topMat, 0.0045, open);
    for (const s of [1, -1] as const) for (const part of ['upper', 'fore'] as const) wear(`${s === 1 ? 'left' : 'right'} elbow ${part}`, `elbow ${s} ${part} ${L.top ?? 'shirt'}`, () => elbowGeometry(s, L.top ?? 'shirt', part), topMat, 0.0045, open);
    for (const s of [1, -1] as const) wear(s === 1 ? 'left cuff' : 'right cuff', `cuff ${s} ${L.top ?? 'shirt'}`, () => cuffGeometry(s, L.top ?? 'shirt'), topMat, 0.0032, open);
    wear('flanks', `flanks ${L.top ?? 'shirt'}${under ? ' under' : ''}`, () => flankGeometry(L.top ?? 'shirt', under), topMat, under ? 0 : 0.0045);
    const shade = (c: number, k: number) => mat(new THREE.Color(c).multiplyScalar(k).getHex());
    if (L.top === 'coat') {
      const seam = shade(L.topColor ?? 0x3b6ea5, 0.16);
      wear('coat lapels', 'coat lapels', () => topGeometry('coat lapels'), shade(L.topColor ?? 0x3b6ea5, 0.8), 0, open);
      wear('coat shirt', 'coat shirt', () => topGeometry('coat shirt'), mat(0x5b7fa8), 0, open);
      wear('coat front', 'coat lines', () => topGeometry('coat lines'), seam, 0, open);
      wear('coat rims', 'coat rims', () => topGeometry('coat rims'), seam, 0, open);
    }
    wear('trousers', 'trousers', trouserGeometry, mat(L.trousers ?? 0x2b3445));
    for (const s of [1, -1] as const) {
      wear(s === 1 ? 'left shoe' : 'right shoe', `shoe ${s}`, () => shoeGeometry(s, 'upper'), mat(L.shoes ?? 0x3f2d20), 0.003);
      wear(s === 1 ? 'left sole' : 'right sole', `sole ${s}`, () => shoeGeometry(s, 'sole'), dark, 0);
      wear(s === 1 ? 'left palm' : 'right palm', `hand ${s}`, () => handGeometry(s), L.gloves === undefined ? skinMat : mat(L.gloves), 0.0025);
      wear(s === 1 ? 'left hand lines' : 'right hand lines', `hand lines ${s}`, () => handLines(s), lineMat, 0);
    }
    if ((L.hair ?? 'short') !== 'none' && L.headwear !== 'beanie') wear('hair', `hair ${L.hair ?? 'short'}`, () => hairGeometry((L.hair ?? 'short') as Exclude<HairCut, 'none'>), mat(L.hairColor ?? 0x2f1d12), 0.003);

    const onHead = (name: string, g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, parent = this.bones.head) => {
      const o = new THREE.Mesh(g, m);
      o.name = `${L.name} ${name}`;
      o.position.set(x, y - J.head.y, z - J.head.z);
      o.castShadow = true;
      parent.add(o);
      this.made.push(g);
      return o;
    };
    const white = mat(0xf8fafc);
    const brow = mat(L.hairColor ?? 0x2f1d12);
    // Eyes, brows and mouth sit on the skin, so none of them stands off the face when the head turns.
    const line = (name: string, pts: [number, number][], r: number, m: THREE.Material) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, faceDepth(x, y) - r * 0.45)));
      return onHead(name, new THREE.TubeGeometry(curve, 12, r, 7), m, 0, 0, 0);
    };
    for (const s of [1, -1]) {
      // The eye is turned with the curve of the face, so its white does not stand out at the side.
      const deep = faceDepth(s * 0.03, 1.647);
      const slope = Math.atan2(faceDepth(s * 0.022, 1.647) - faceDepth(s * 0.038, 1.647), 0.016);
      const eye = onHead('eye', new THREE.SphereGeometry(0.0125, 16, 12), white, s * 0.03, 1.647, deep - 0.0027);
      eye.scale.set(1.05, 0.8, 0.4);
      eye.rotation.y = s * slope;
      const iris = onHead('iris', new THREE.SphereGeometry(0.0062, 12, 8), dark, s * 0.0295, 1.647, deep + 0.0011);
      iris.scale.set(1, 1.1, 0.42);
      iris.rotation.y = s * slope;
      iris.userData.y = iris.position.y;
      this.irises.push(iris);
      line('brow', [0.02, 0.028, 0.036, 0.044].map((x, i) => [s * x, 1.6695 + [0, 0.0016, 0.001, -0.0016][i]]), 0.003, brow);
    }
    line('mouth', [-0.014, -0.007, 0, 0.007, 0.014].map((x) => [x, 1.588]), 0.0022, mat(0x8f4a3c));

    const hat = mat(L.headwearColor ?? 0x1f2937);
    if (L.headwear === 'cap' || L.headwear === 'hardhat') {
      const hard = L.headwear === 'hardhat';
      const r = hard ? 0.129 : 0.107;
      const dome = onHead('hat', new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), hat, 0, 1.69, -0.016);
      dome.scale.set(0.9, hard ? 0.86 : 0.82, 1.06);
      const brim = onHead('brim', new THREE.CylinderGeometry(hard ? 0.1 : 0.075, hard ? 0.103 : 0.078, 0.008, 24), hat, 0, hard ? 1.692 : 1.698, hard ? 0.058 : 0.086);
      // The peak of a cap points down a little and shades the eyes.
      if (!hard) brim.rotation.x = 0.14;
      brim.scale.set(1.02, 1, 1.05);
      if (hard) {
        const ridge = onHead('ridge', new THREE.CapsuleGeometry(0.011, 0.16, 4, 8), hat, 0, 1.796, -0.016);
        const rim = onHead('rim', new THREE.CylinderGeometry(0.134, 0.136, 0.012, 28), hat, 0, 1.691, -0.016);
        rim.scale.set(0.9, 1, 1.06);
        // It sits level with the forehead and low at the back, turned about the middle of the head.
        const seat = new THREE.Group();
        seat.position.set(0, 1.67 - J.head.y, -0.014 - J.head.z);
        seat.rotation.x = -0.13;
        this.bones.head.add(seat);
        for (const part of [dome, brim, ridge, rim]) {
          part.position.sub(seat.position);
          seat.add(part);
        }
        ridge.rotation.x = Math.PI / 2;
      }
    } else if (L.headwear === 'beanie') {
      const o = onHead('beanie', new THREE.SphereGeometry(0.104, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), hat, 0, 1.685, -0.014);
      o.scale.set(0.93, 1.02, 1.06);
      o.rotation.x = -0.18;
      (o.material as THREE.Material).side = THREE.DoubleSide;
    }
    if (L.vest !== undefined) {
      wear('vest', 'vest', () => topGeometry('vest'), mat(L.vest), 0.0045, open);
      wear('vest front', 'vest lines', () => topGeometry('vest lines'), mat(0xdbe3ea), 0.0025, open);
    }
  }
}

function targetPoint(target: THREE.Object3D | THREE.Vector3): THREE.Vector3 {
  return target instanceof THREE.Vector3 ? target.clone() : target.getWorldPosition(new THREE.Vector3());
}
