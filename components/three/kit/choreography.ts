import * as THREE from 'three';
import { choosePinch, findBar, fromAbove, heightAt, isSupported, isTopped, type Choice, type GraspKind, settle, tilted, wristAt, type Moment, type Tilt } from './grasp';
import { beside, blend, curled, open, turnHand, under as underneath, PALM, type Lean, type Pose } from './hands';
import { ease, Person, type Approach, type Held, type ReachStyle } from './person';
import { movedBy } from './tags';

const UP = new THREE.Vector3(0, 1, 0);
/** Height of the outer face of a handset's handle above the plane of its two cups. */
const HANDLE_TOP = 0.05;

export interface CarryPlan {
  by: Person;
  hands: 'left' | 'right' | 'both';
  /** The hands close on it. The person must already stand within reach. */
  from: number;
  /** The hands let go. */
  to: number;
  /** Where it ends, in the space of its parent. Without this it stays in the hands until `to`. */
  place?: { x: number; y: number; z: number; heading?: number };
  /** Where it is carried, in front of the body: left, up, forward, in metres. */
  hold?: [number, number, number];
  lift?: number;
  lower?: number;
  /** Grip points in the object's own space. Default: its sides, or its near edge for one hand. */
  grips?: Partial<Record<'left' | 'right', THREE.Vector3>>;
  /** One hand under or behind the thing with the palm towards the person, like a mobile phone that is read. */
  palm?: boolean;
  /** How one hand holds it. Without this the kit measures the thing and chooses. Two hands always go under the load. */
  grasp?: GraspKind;
}

/** Where a small thing is on the way: beside the thigh, left or right, up, forward. The front of a flat thing points down a little, like the hand; an upright one hangs. */
const LOW = { x: 0.25, y: 0.87, z: 0.17, pitch: 0.7 };
/** Hands that change their hold: flat on the sides while it stands, under the lower edges while it is carried. */
interface Hold { nearer: THREE.Vector3; settled?: boolean; grips: { g: THREE.Object3D; side: THREE.Vector3; under: THREE.Vector3; out: number; approach: THREE.Vector3; back: THREE.Vector3; held: Held; height?: number }[] }

interface Carry extends Required<Pick<CarryPlan, 'by' | 'from' | 'to' | 'lift' | 'lower'>> {
  obj: THREE.Object3D;
  hold: THREE.Vector3;
  rest: { p: THREE.Vector3; q: THREE.Quaternion };
  turn: THREE.Quaternion;
  place: { p: THREE.Vector3; q: THREE.Quaternion } | null;
  under?: Hold;
  /** A small thing in one hand hangs low beside the body while the person walks. `out` is the side of the hand, `mid` the middle of the thing in body space. */
  low?: { out: number; mid: THREE.Vector3; pitch: number };
  /** Set for things that follow a fixed path instead of the body. */
  path?: (t: number) => { p: THREE.Vector3; q: THREE.Quaternion };
}

/** A place of a thing at one time, in the space of its parent. */
interface Stop { t: number; p: THREE.Vector3; q: THREE.Quaternion; low?: boolean }

/** One point of a guided path. Without `turn` the object keeps its last orientation. */
export interface Key { t: number; at: [number, number, number]; turn?: THREE.Euler }

/**
 * Runs people and the things they handle in the right order, for any time.
 * Carried things follow the body and the hands follow the thing, so grips never slip.
 */
export class Choreography {
  private readonly people: Person[] = [];
  private readonly carries: Carry[] = [];
  private readonly drives: ((t: number) => void)[] = [];
  /** Directions of hands that turn together with the thing they hold. Read after the things have moved. */
  private readonly holds: ((t: number) => void)[] = [];
  private readonly rides: { load: THREE.Object3D; on: THREE.Object3D; from: number; to: number; rest: THREE.Matrix4 | null }[] = [];

  add(...people: Person[]): this {
    this.people.push(...people);
    return this;
  }

  /** Machines, doors and vehicles. They move before the people do. */
  drive(fn: (t: number) => void): this {
    this.drives.push(fn);
    return this;
  }

  /** Call in time order for the same object. */
  carry(obj: THREE.Object3D, plan: CarryPlan): this {
    const { by, from, to } = plan;
    const lift = plan.lift ?? 0.7;
    const lower = plan.lower ?? 0.7;
    const rest = this.settled(obj);
    const box = new THREE.Box3();
    obj.updateMatrixWorld(true);
    const inv = obj.matrixWorld.clone().invert();
    obj.traverse((c) => {
      const m = c as THREE.Mesh;
      if (!m.isMesh) return;
      m.geometry.computeBoundingBox();
      box.union(m.geometry.boundingBox!.clone().applyMatrix4(inv.clone().multiply(m.matrixWorld)));
    });
    const size = box.getSize(new THREE.Vector3());
    const mid = box.getCenter(new THREE.Vector3());
    const h = by.placeAt(from).heading;
    const facing = new THREE.Quaternion().setFromAxisAngle(UP, h);
    const turn = facing.clone().invert().multiply(rest.q);
    // The grips lie on the sides that face the person's hands. Two hands carry a load at the middle of its sides, where its weight is.
    const local = (v: THREE.Vector3) => v.applyQuaternion(turn.clone().invert());
    const nearer = local(new THREE.Vector3(0, 0, 1)).multiplyScalar(-0.15 * local(new THREE.Vector3(0, 0, 1)).multiply(size).length());
    const reachOut = (dir: THREE.Vector3) => {
      const d = local(dir);
      const k = Math.min(...(['x', 'y', 'z'] as const).map((a) => (Math.abs(d[a]) < 1e-4 ? Infinity : size[a] / 2 / Math.abs(d[a]))));
      return mid.clone().addScaledVector(d, k);
    };
    const down = -Math.max(0, size.y / 2 - 0.045);
    // Beside a flat load the hand stands on its edge, so it starts a little above the table.
    const low = 0.045 - size.y / 2;
    const half = (d: THREE.Vector3) => local(d).toArray().reduce((sum, x, i) => sum + Math.abs(x) * size.getComponent(i), 0) / 2;
    const heightAlong = (d: THREE.Vector3) => half(d) * 2;
    const under: Hold = { nearer, grips: [] };
    // Two hands go under a load. One hand does it when it is told to, or when the thing is too large for its fingers.
    const wide = Math.min(size.x, size.z) > 0.135 && size.y > 0.045;
    const single = plan.hands !== 'both' && !plan.palm && (plan.grasp === 'carry' || (!plan.grasp && !plan.grips && wide));
    const hands = plan.hands === 'both' ? (['left', 'right'] as const) : ([plan.hands] as const);
    // Filled at the end of this call; the hands read it later.
    const carried = {} as Carry;
    for (const side of hands) {
      const g = new THREE.Object3D();
      const out = side === 'left' ? 1 : -1;
      const at = plan.grips?.[side] ?? (plan.hands === 'both' || single ? reachOut(new THREE.Vector3(out, 0, 0)).add(new THREE.Vector3(0, low, 0)) : reachOut(new THREE.Vector3(out * 0.25, 0.4, -1).normalize()));
      const turning = (plan.hands === 'both' && !plan.grips) || single;
      g.position.copy(at);
      obj.add(g);
      const inwards = local(new THREE.Vector3(-out * 0.012, 0, 0));
      const hold = { g, side: at.clone(), under: at.clone().setY(mid.y - size.y / 2).add(inwards), out, approach: new THREE.Vector3(), back: new THREE.Vector3(), held: { pose: open(), seat: PALM.clone() } };
      if (turning) under.grips.push(hold);
      if (plan.palm) {
        const facing = (v: THREE.Vector3, t: number) => v.applyAxisAngle(UP, by.placeAt(t).heading);
        this.holds.push((t) => {
          facing(hold.approach.set(-out * 0.45, 0.62, 0.64).normalize(), t);
          facing(hold.back.set(0, -0.6, 0.8).normalize(), t);
        });
      }
      if (plan.palm) {
        // A phone lies against the palm, and the thumb closes over its edge.
        const edge = half(new THREE.Vector3(out, 0, 0)) - out * at.clone().sub(mid).applyQuaternion(turn).x;
        const held = underneath(heightAlong(new THREE.Vector3(0, 0, 1)), edge + 0.012);
        hold.held = edge < 0.05 ? held : { pose: open(), seat: PALM.clone() };
      }
      const when = { start: from - 0.75, hold: from - 0.03, release: to + 0.03, end: to + 0.7 };
      const kept = (style: ReachStyle): ReachStyle => ({ ...style, approach: hold.approach, back: hold.back, held: hold.held });
      if (plan.palm) by.reach(side, g, when, kept({ grip: 0.35 }));
      else if (turning) by.reach(side, g, when, kept({ grip: 0.03 }));
      else if (plan.hands === 'both') by.reach(side, g, when, { grip: 0.03, approach: 'side' });
      else {
        const stops = (): Stop[] => [
          { t: from, p: rest.p, q: rest.q },
          { t: from + lift, p: rest.p, q: new THREE.Quaternion().setFromAxisAngle(UP, by.placeAt(from + lift).heading).multiply(turn) },
          ...this.lowSpans(carried).flatMap((s) => [s.down, s.up].filter((x) => x > from + lift && x < to).map((x) => ({ t: x, ...this.held(carried, x), low: true }))),
          ...(place ? [{ t: to, p: place.p, q: place.q }] : []),
        ];
        this.hold(obj, g, { by, side, from, to, when, stops, hint: plan.grips?.[side], grasp: plan.grasp, style: { grip: 0.6, approach: 'above' } });
        const reach = by.lastReach();
        // Nobody looks at the thing on the way.
        this.holds.push((t) => void (reach.watch = 1 - this.lowness(carried, t)));
      }
      movedBy(obj, { kind: 'hand', by: by.hands[side] });
    }
    // Without a heading it is set down the way it was carried. Asked for late, because turns may be added after this call.
    const at = plan.place;
    const fixed = at?.heading === undefined ? null : new THREE.Quaternion().setFromAxisAngle(UP, at.heading);
    const place = at
      ? { p: new THREE.Vector3(at.x, at.y, at.z), get q() { return fixed ?? new THREE.Quaternion().setFromAxisAngle(UP, by.placeAt(to).heading).multiply(turn); } }
      : null;
    const floor = by.placeAt(from).p.y;
    // The lower it stands, the deeper the knees bend.
    const depth = (y: number) => THREE.MathUtils.clamp((0.95 - (y + mid.y - floor + (plan.hands === 'both' || single ? down + 0.06 : 0))) / 0.6, 0, 1);
    if (depth(rest.p.y) > 0.05) by.crouch(from - 0.85, from - 0.05, from + 0.08, from + lift + 0.25, depth(rest.p.y));
    if (place && depth(place.p.y) > 0.05) by.crouch(to - lower - 0.25, to - 0.08, to + 0.12, to + 0.95, depth(place.p.y));
    const hold = new THREE.Vector3(...(plan.hold ?? [plan.hands === 'both' ? 0 : plan.hands === 'left' ? 0.16 : -0.16, plan.hands === 'both' ? 0.98 + size.y / 2 : 1.02, 0.17 + local(new THREE.Vector3(0, 0, 1)).multiply(size).length() / 2]));
    const middle = mid.clone().applyQuaternion(turn);
    hold.sub(middle);
    const small = plan.hands !== 'both' && !plan.palm && !single && Math.max(size.x, size.y, size.z) < 0.27;
    const loose = small ? { out: plan.hands === 'left' ? 1 : -1, mid: middle, pitch: size.y < 0.1 ? LOW.pitch : 0 } : undefined;
    this.carries.push(Object.assign(carried, { obj, by, from, to, lift, lower, rest, turn, place, hold, under, low: loose }));
    return this;
  }

  /** When a small thing hangs low: `start` to `down` it sinks, `up` to `end` it is raised, before it is used or put down. */
  private lowSpans(c: Carry): { start: number; down: number; up: number; end: number }[] {
    if (!c.low) return [];
    const last = c.place ? c.to - c.lower : c.to;
    return c.by.waysBetween(c.from, last).flatMap((w) => {
      const end = Math.min(w.end, last);
      const start = Math.max(c.from, w.start + 0.2);
      // Somebody who comes in with the thing has it low already. After lifting it from a table, it sinks on the way from the table.
      const coming = c.from < 0 && start < 0.8;
      const span = { start: coming ? c.from - 1 : start, down: coming ? c.from : start + 0.7, up: end - 0.7, end };
      return span.up - Math.max(span.down, 0) > 0.2 ? [span] : [];
    });
  }

  /** How far a thing hangs down beside the body, 0 to 1. */
  private lowness(c: Carry, t: number): number {
    const s = this.lowSpans(c).find((x) => t >= x.start && t <= x.end);
    return s ? ease((t - s.start) / (s.down - s.start)) * (1 - ease((t - s.up) / (s.end - s.up))) : 0;
  }

  /** Where a thing is in the hands at one time, without the way from and to its places. */
  private held(c: Carry, t: number): { p: THREE.Vector3; q: THREE.Quaternion } {
    const at = c.by.placeAt(t);
    const facing = new THREE.Quaternion().setFromAxisAngle(UP, at.heading);
    const p = c.hold.clone();
    const q = c.turn.clone();
    const k = this.lowness(c, t);
    if (c.low && k > 0) {
      const pitch = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), c.low.pitch * k);
      q.premultiply(pitch);
      const middle = p.add(c.low.mid);
      const swing = -c.low.out * c.by.leadAt(t);
      middle.lerp(new THREE.Vector3(c.low.out * LOW.x, LOW.y + 0.02 * Math.abs(swing), LOW.z + 0.09 * swing), k);
      middle.sub(c.low.mid.clone().applyQuaternion(pitch));
    }
    return { p: at.p.clone().add(p.applyQuaternion(facing)), q: facing.multiply(q) };
  }

  private settled(obj: THREE.Object3D) {
    const last = this.carries.filter((c) => c.obj === obj).at(-1);
    if (!last) return { p: obj.position.clone(), q: obj.quaternion.clone() };
    if (last.place) return last.place;
    // Never put down: it is still in the hands, in front of the body.
    const at = last.by.placeAt(last.to);
    const facing = new THREE.Quaternion().setFromAxisAngle(UP, at.heading);
    return { p: at.p.clone().add(last.hold.clone().applyQuaternion(facing)), q: facing.multiply(last.turn) };
  }

  /**
   * One hand moves a thing along set points while the body stays where it is: a pen that writes, a handset to the ear,
   * a lid, a plug. The hand holds `grip`, a point in the object's own space, from the first key to the last.
   * `fixed` gives the directions of the fingers and of the back of the hand in the object's own space, for a hand that turns with it.
   */
  guide(obj: THREE.Object3D, plan: { by: Person; hand: 'left' | 'right'; from: number; keys: Key[]; grip?: THREE.Vector3; approach?: Approach; close?: number; stay?: boolean; grasp?: GraspKind; fixed?: { fingers: THREE.Vector3; back: THREE.Vector3 } }): this {
    const { by, hand, from, keys } = plan;
    const rest = this.settled(obj);
    const g = new THREE.Object3D();
    if (plan.grip) g.position.copy(plan.grip);
    obj.add(g);
    const to = keys.at(-1)!.t;
    const until = plan.stay ? 1e4 : to;
    const fingers = new THREE.Vector3();
    const back = new THREE.Vector3();
    const { fixed } = plan;
    if (fixed) this.holds.push(() => {
      const turned = obj.getWorldQuaternion(new THREE.Quaternion());
      fingers.copy(fixed.fingers).applyQuaternion(turned);
      back.copy(fixed.back).applyQuaternion(turned);
    });
    movedBy(obj, { kind: 'hand', by: by.hands[hand] });
    let q = rest.q.clone();
    const stops = [{ t: from, p: rest.p.clone(), q }, ...keys.map((k) => ({ t: k.t, p: new THREE.Vector3(...k.at), q: (q = k.turn ? new THREE.Quaternion().setFromEuler(k.turn) : q) }))];
    this.hold(obj, g, {
      by, side: hand, from, to: until, when: { start: from - 0.65, hold: from - 0.03, release: until + 0.03, end: until + 0.6 }, stops: () => stops, hint: plan.grip, grasp: plan.grasp, fixed,
      style: { grip: plan.close ?? 0.7, approach: fixed ? fingers : plan.approach ?? 'above', back: fixed ? back : undefined },
    });
    const path = (t: number) => {
      let i = 1;
      while (i < stops.length - 1 && t > stops[i].t) i++;
      const [a, b] = [stops[i - 1], stops[i]];
      const k = ease((t - a.t) / Math.max(1e-3, b.t - a.t));
      return { p: a.p.clone().lerp(b.p, k), q: a.q.clone().slerp(b.q, k) };
    };
    return this.follow(obj, by, from, to, rest, path);
  }

  /** Looks at the scene as it stands when a hand closes, so a choice is the same whether the scene is played or opened at any time. */
  private asAt<T>(from: number, obj: THREE.Object3D, look: () => T): T {
    const things = [...new Set(this.carries.map((c) => c.obj))];
    const now = things.map((o) => ({ o, p: o.position.clone(), q: o.quaternion.clone() }));
    for (const o of things) {
      const all = this.carries.filter((c) => c.obj === o);
      const last = o === obj ? undefined : all.filter((c) => c.to <= from + 0.05).at(-1);
      const own = all.find((c) => c.from === from);
      const at = last?.place ?? (o === obj ? own : all[0])?.rest;
      if (!at || (!last && o !== obj && all[0].from < from)) continue;
      o.position.copy(at.p);
      o.quaternion.copy(at.q);
      o.updateMatrixWorld(true);
    }
    const seen = look();
    for (const { o, p, q } of now) {
      o.position.copy(p);
      o.quaternion.copy(q);
      o.updateMatrixWorld(true);
    }
    return seen;
  }

  /**
   * One hand on a thing. The hold is chosen at the first look, because walks and turns may be added after this call:
   * a fist around a handle, a pinch where the thing is thin enough, otherwise the palm with half-closed fingers.
   */
  private hold(obj: THREE.Object3D, g: THREE.Object3D, plan: {
    by: Person; side: 'left' | 'right'; from: number; to: number; when: { start: number; hold: number; release: number; end: number };
    stops: () => Stop[]; hint?: THREE.Vector3; grasp?: GraspKind; style: ReachStyle; fixed?: { fingers: THREE.Vector3; back: THREE.Vector3 };
  }): void {
    const { by, side, from, to, when, style } = plan;
    const out = side === 'left' ? 1 : -1;
    const seat = PALM.clone();
    const live: ReachStyle = { ...style, grasp: plan.grasp };
    by.reach(side, g, when, live);
    if (plan.grasp === 'open' || plan.grasp === 'carry') return;
    const reach = by.lastReach();
    const facing = (t: number) => new THREE.Quaternion().setFromAxisAngle(UP, by.placeAt(t).heading);
    let chosen: Choice | null | undefined;
    let stops: (Stop & { supported: boolean })[] = [];
    let moments: Moment[] = [];
    let tilts: Tilt[] = [];
    const fingers = new THREE.Vector3();
    const back = new THREE.Vector3();
    const held: Held = { pose: curled(style.grip ?? 0.6), seat };
    const choose = (): Choice | null => {
      obj.updateWorldMatrix(true, true);
      const { parent } = obj;
      const above = parent ? parent.matrixWorld : new THREE.Matrix4();
      const outer = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(above));
      stops = plan.stops().map((s, i) => ({ ...s, supported: !(i === 0 && from < 0) && this.asAt(s.t, obj, () => isSupported(obj, above.clone().multiply(new THREE.Matrix4().compose(s.p, s.q, new THREE.Vector3(1, 1, 1))))) }));
      const hint = plan.hint?.clone();
      if (plan.grasp !== 'pinch' && !plan.fixed && (plan.grasp === 'fist' || (style.grip ?? 0) >= 0.6) && hint && findBar(obj.localToWorld(hint.clone()), obj)) return null;
      const seen = (s: Stop) => facing(s.t).invert().multiply(outer).multiply(s.q);
      const all = stops.filter((_, i) => !(i === 0 && from < 0));
      const relevant = all.filter((s) => !s.low);
      const towards = style.approach instanceof THREE.Vector3 && !plan.fixed ? style.approach.clone().normalize().applyQuaternion(facing(from).invert()) : style.approach === 'direct' ? new THREE.Vector3(0, -0.45, 0.9).normalize() : undefined;
      const shoulder = new THREE.Vector3(out * 0.18, 1.32, 0.12);
      const wayTo = (s: Stop) => (hint?.clone() ?? new THREE.Vector3()).applyQuaternion(s.q).add(s.p).applyMatrix4(above).sub(by.placeAt(s.t).p).applyQuaternion(facing(s.t).invert()).sub(shoulder);
      // Far out to the side the trunk cannot help the arm.
      const near = relevant.every((s) => wayTo(s).length() < 0.62 && wayTo(s).x * out < 0.3);
      moments = all.map((s) => ({ q: seen(s), supported: s.supported, way: wayTo(s) }));
      return choosePinch(obj, { near, out, moments: moments.filter((_, i) => !all[i].low), hint, towards, exact: plan.fixed, topped: this.asAt(from, obj, () => isTopped(obj)) });
    };
    /** One tilt for each stop. Stops at the same place share theirs, so the hand turns with a thing that only turns. */
    const tiltsFor = (c: Choice): Tilt[] => {
      const first = stops.length - moments.length;
      const strains = moments.map((m) => {
        const across = c.across.clone().applyQuaternion(m.q);
        return { across, into: c.into ? c.into.clone().applyQuaternion(m.q) : (c.reach?.clone() ?? fromAbove(out)), make: (lean: Lean) => c.grasp(1, across.y, lean), bent: wristAt(out, m.way) };
      });
      const all: Tilt[] = [];
      for (let i = 0; i < strains.length; ) {
        let end = i + 1;
        while (end < strains.length && stops[first + end].p.distanceTo(stops[first + i].p) < 0.1) end++;
        const one = settle(strains.slice(i, end), out, c.into ? 0 : 0.7);
        for (; i < end; i++) all.push(one);
      }
      return [...stops.slice(0, first).map(() => all[0]), ...all];
    };
    this.holds.push((t) => {
      if (t < when.start || t > when.end) return;
      if (chosen === undefined) {
        chosen = plan.grasp === 'fist' && !plan.hint ? null : choose();
        if (chosen) {
          Object.assign(reach, { held, approach: fingers, back });
          g.position.copy(chosen.at);
          held.firm = chosen.tips;
          tilts = chosen.tips ? tiltsFor(chosen) : [];
        } else if (plan.fixed || plan.grasp === undefined) reach.grasp = undefined;
      }
      if (!chosen) return;
      // Away from what it stood on, thumb and fingers can close under it.
      const next = stops.findIndex((s) => s.t > t);
      const near = [stops[next < 0 ? stops.length - 1 : Math.max(0, next - 1)], stops[next < 0 ? stops.length - 1 : next]];
      const lying = chosen.across.clone().applyQuaternion(obj.getWorldQuaternion(new THREE.Quaternion())).y;
      const lies = (s: Stop) => Math.abs(chosen!.across.clone().applyQuaternion(s.q).y) > 0.5;
      const lifted = Math.min(1, ...near.filter((s) => s.supported && lies(s)).map((s) => THREE.MathUtils.smoothstep(Math.abs(obj.position.y - s.p.y), 0.014, 0.045)));
      const at = next < 0 ? stops.length - 1 : next;
      const [a, b] = [tilts[Math.max(0, at - 1)], tilts[at]];
      const part = next > 0 ? ease((t - stops[at - 1].t) / Math.max(1e-3, stops[at].t - stops[at - 1].t)) : 1;
      const mix = (x: number, y: number) => THREE.MathUtils.lerp(x, y, part);
      const tilt = a && { pitch: mix(a.pitch, b.pitch), yaw: mix(a.yaw, b.yaw), roll: mix(a.roll, b.roll) };
      const grasp = chosen.grasp(lifted, lying, tilt);
      const closed = ease((t - (from - 0.28)) / 0.26) * (1 - ease((t - to - 0.02) / 0.22));
      held.pose = blend(chosen.ready.pose, grasp.pose, closed);
      seat.copy(grasp.seat);
      const turned = obj.getWorldQuaternion(new THREE.Quaternion());
      const into = chosen.into ? chosen.into.clone().applyQuaternion(turned) : (chosen.reach?.clone() ?? fromAbove(out)).applyQuaternion(facing(t));
      const across = chosen.across.clone().applyQuaternion(turned);
      if (chosen.into) {
        // A pinch stays closed when the hand turns about the line from thumb to fingers. It turns a little towards the shoulder, for the arm to reach.
        const place = by.placeAt(t);
        const shoulder = new THREE.Vector3(out * 0.18, 1.32, 0.12).applyQuaternion(facing(t)).add(place.p);
        const from = g.getWorldPosition(new THREE.Vector3()).sub(shoulder);
        const need = plan.fixed ? 1 : THREE.MathUtils.smoothstep(from.length(), 0.6, 0.7);
        const wish = from.projectOnPlane(across);
        if (wish.lengthSq() > 1e-4) into.applyAxisAngle(across, THREE.MathUtils.clamp(Math.atan2(into.clone().cross(wish).dot(across), into.dot(wish)), -0.6, 0.6) * need);
      }
      const q = tilted(grasp, out, across, into, tilt?.roll ?? 0);
      fingers.set(0, -1, 0).applyQuaternion(q);
      back.set(out, 0, 0).applyQuaternion(q);
    });
  }

  /**
   * A telephone at the ear. It follows the head, so the earpiece stays on the ear while the person looks around,
   * and the eyes are free. Guide it out of its cradle first; `from` is when it leaves the last point.
   * A handset lies along x with its microphone at +x. A mobile phone stands upright with its screen to +Z.
   */
  call(obj: THREE.Object3D, plan: { by: Person; hand: 'left' | 'right'; from: number; up: number; kind: 'handset' | 'mobile'; grip: THREE.Vector3; until?: number; back?: Key[] }): this {
    const { by, hand, from, up, until = 1e4 } = plan;
    const sgn = hand === 'left' ? 1 : -1;
    const rest = this.settled(obj);
    const g = new THREE.Object3D();
    g.position.copy(plan.grip);
    // The palm lies on the outside of a handset, not in it, so the fingers can close around the handle.
    if (plan.kind === 'handset') g.position.y = Math.max(g.position.y, HANDLE_TOP);
    // A mobile phone is held near its lower end. Higher up the hand would be right above the shoulder, and the elbow could not hang.
    else g.position.y = Math.min(g.position.y, 0.035);
    obj.add(g);
    const fingers = new THREE.Vector3();
    const outside = new THREE.Vector3();
    by.reach(hand, g, { start: from - 0.65, hold: from - 0.03, release: until + (plan.back ? 0.5 : 0.03), end: until + 0.65 }, { grip: plan.kind === 'handset' ? 0.85 : 0.4, approach: fingers, back: outside, turn: plan.kind === 'handset' ? 0 : 0.55, elbow: plan.kind === 'handset' ? new THREE.Vector3(sgn * 0.4, -0.85, 0.3) : new THREE.Vector3(sgn * 0.12, -1, 0.1), bend: false, watch: false });
    if (plan.back) by.reach(hand, g, { start: until, hold: until + 0.5, release: plan.back.at(-1)!.t + 0.03, end: plan.back.at(-1)!.t + 0.6 }, { grip: 0.8, approach: 'above' });
    movedBy(obj, { kind: 'hand', by: by.hands[hand] });
    // Directions in the space of the head: from the ear to the mouth, and away from the head.
    const down = new THREE.Vector3(-sgn * 0.25, -0.76, 0.6).normalize();
    const away = new THREE.Vector3(sgn, 0, 0).addScaledVector(down, -sgn * down.x).normalize();
    const [x, y] = plan.kind === 'handset' ? [down, away] : [down.clone().cross(away), down.clone().negate()];
    const local = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y)));
    const contact = plan.kind === 'handset' ? new THREE.Vector3(-0.092, 0, 0) : new THREE.Vector3(0, 0.125, 0.006);
    const origin = by.ear(hand).sub(contact.applyQuaternion(local));
    const atEar = (t: number) => {
      // The head does not depend on this hand, so one pass with the telephone at a known place is exact.
      obj.position.copy(rest.p);
      obj.quaternion.copy(rest.q);
      by.at(t);
      const q = by.bones.head.getWorldQuaternion(new THREE.Quaternion());
      // Fingers that lie across the handle can close around it. Along it they would lie on the cheek.
      (plan.kind === 'handset' ? fingers.set(0, 1, 0.1) : fingers.set(-sgn * 0.3, 0.85, -0.4)).applyQuaternion(q);
      outside.set(sgn, 0, 0).applyQuaternion(q);
      return { p: by.bones.head.localToWorld(origin.clone()), q: q.multiply(local) };
    };
    const stops = (plan.back ?? []).map((k) => ({ t: k.t, p: new THREE.Vector3(...k.at), q: k.turn ? new THREE.Quaternion().setFromEuler(k.turn) : null }));
    stops.forEach((s, i) => (s.q ??= stops[i - 1]?.q ?? rest.q));
    const path = (t: number) => {
      const end = stops.at(-1);
      if (end && t >= end.t) return { p: end.p.clone(), q: end.q!.clone() };
      const ear = atEar(t);
      if (t <= until || !stops.length) {
        const k = up <= from ? 1 : ease((t - from) / (up - from));
        // On its way up it swings a little to the front, so the arm is not folded against the chest.
        const ahead = new THREE.Vector3(sgn * 0.25, 0, 1).applyAxisAngle(UP, by.placeAt(t).heading);
        return { p: rest.p.clone().lerp(ear.p, k).addScaledVector(ahead, Math.sin(Math.PI * k) * 0.12), q: rest.q.clone().slerp(ear.q, k) };
      }
      let i = 0;
      while (i < stops.length - 1 && t > stops[i].t) i++;
      const a = i ? { t: stops[i - 1].t, p: stops[i - 1].p, q: stops[i - 1].q! } : { t: until, ...ear };
      const k = ease((t - a.t) / Math.max(1e-3, stops[i].t - a.t));
      return { p: a.p.clone().lerp(stops[i].p, k), q: a.q.clone().slerp(stops[i].q!, k) };
    };
    const last = stops.at(-1);
    this.carries.push({ obj, by, from, to: last?.t ?? until, lift: 0, lower: 0, rest, turn: rest.q, hold: new THREE.Vector3(), place: last ? { p: last.p, q: last.q! } : null, path });
    return this;
  }

  /** A thing that lies on a running belt between two times. `run` gives the metres the belt has moved. */
  convey(obj: THREE.Object3D, plan: { belt: THREE.Object3D; from: number; to: number; run: (t: number) => number }): this {
    const rest = this.settled(obj);
    const start = plan.run(plan.from);
    movedBy(obj, { kind: 'belt', by: plan.belt });
    return this.follow(obj, this.people[0], plan.from, plan.to, rest, (t) => ({ p: rest.p.clone().add(new THREE.Vector3(plan.run(t) - start, 0, 0)), q: rest.q }));
  }

  private follow(obj: THREE.Object3D, by: Person, from: number, to: number, rest: Carry['rest'], path: NonNullable<Carry['path']>): this {
    this.carries.push({ obj, by, from, to, lift: 0, lower: 0, rest, turn: rest.q, hold: new THREE.Vector3(), place: path(to), path });
    return this;
  }

  /**
   * Pushes something on wheels in front of the body, from the moment the hands close until they let go.
   * Its place and direction are the ones it has when this is called.
   */
  push(obj: THREE.Object3D & { roll?: (metres: number) => void; grips: Record<'left' | 'right', THREE.Vector3> }, plan: { by: Person; from: number; to: number }): this {
    const { by, from, to } = plan;
    const start = by.placeAt(from);
    const back = new THREE.Quaternion().setFromAxisAngle(UP, -start.heading);
    const offset = obj.position.clone().sub(start.p).applyQuaternion(back);
    const turn = back.multiply(obj.quaternion);
    const walked = by.distanceAt(from);
    for (const side of ['left', 'right'] as const) {
      const g = new THREE.Object3D();
      g.position.copy(obj.grips[side]);
      obj.add(g);
      by.reach(side, g, { start: from - 0.7, hold: from - 0.03, release: to + 0.03, end: to + 0.7 }, { grip: 0.75, approach: 'above' });
      movedBy(obj, { kind: 'hand', by: by.hands[side] });
    }
    return this.drive((t) => {
      const c = Math.max(from, Math.min(to, t));
      const at = by.placeAt(c);
      const facing = new THREE.Quaternion().setFromAxisAngle(UP, at.heading);
      obj.position.copy(at.p).add(offset.clone().applyQuaternion(facing));
      obj.quaternion.copy(facing).multiply(turn);
      obj.roll?.(by.distanceAt(c) - walked);
    });
  }

  /** Keeps a load on a moving carrier between two times, where it was put down. Call after the carries that load it. */
  ride(load: THREE.Object3D, on: THREE.Object3D, from: number, to = Infinity): this {
    // A load that nobody carries starts from where the scene put it, for every time that is asked.
    const carried = this.carries.some((c) => c.obj === load) || this.rides.some((r) => r.load === load);
    this.rides.push({ load, on, from, to, rest: carried ? null : new THREE.Matrix4().compose(load.position, load.quaternion, load.scale) });
    movedBy(load, { kind: 'part', by: on });
    return this;
  }

  at(t: number): void {
    for (const d of this.drives) d(t);
    const done = new Set<THREE.Object3D>();
    for (const c of [...this.carries].reverse()) {
      if (done.has(c.obj)) continue;
      const first = this.carries.find((x) => x.obj === c.obj) === c;
      if (t < c.from && !first) continue;
      done.add(c.obj);
      if (t < c.from) {
        c.obj.position.copy(c.rest.p);
        c.obj.quaternion.copy(c.rest.q);
        continue;
      }
      if (c.path) {
        const pose = c.path(Math.min(t, c.to));
        c.obj.position.copy(pose.p);
        c.obj.quaternion.copy(pose.q);
        continue;
      }
      const at = c.by.placeAt(Math.min(t, c.to));
      const { p, q } = this.held(c, Math.min(t, c.to));
      // A walking body rises and falls slightly, and so does what it carries.
      p.y += at.walk ? Math.abs(Math.sin((at.s / (at.walk.length / at.walk.steps)) * Math.PI)) * 0.018 * Math.min(1, at.speed) : 0;
      const up = ease((t - c.from) / c.lift);
      // A load goes up first and sideways after that, so it clears the box or shelf it came from. Setting down is the reverse.
      const raise = (from: THREE.Vector3, to: THREE.Vector3, x: number) => {
        const flat = ease((x - 0.3) / 0.7);
        return new THREE.Vector3(THREE.MathUtils.lerp(from.x, to.x, flat), THREE.MathUtils.lerp(from.y, to.y, ease(x / 0.85)), THREE.MathUtils.lerp(from.z, to.z, flat));
      };
      c.obj.position.copy(raise(c.rest.p, p, (t - c.from) / c.lift));
      c.obj.position.y += Math.sin(Math.PI * up) * 0.05;
      c.obj.quaternion.slerpQuaternions(c.rest.q, q, up);
      if (c.place) {
        const down = ease((t - (c.to - c.lower)) / c.lower);
        c.obj.position.copy(raise(c.place.p, c.obj.position.clone(), 1 - (t - (c.to - c.lower)) / c.lower));
        c.obj.position.y += Math.sin(Math.PI * down) * 0.05;
        c.obj.quaternion.slerp(c.place.q, down);
      }
    }
    for (const r of this.rides) {
      if (r.rest) r.rest.decompose(r.load.position, r.load.quaternion, r.load.scale);
      if (t < r.from) continue;
      // Where the load stood on the carrier when the ride began.
      const pose = (time: number) => {
        for (const d of this.drives) d(time);
        return new THREE.Matrix4().compose(r.on.position, r.on.quaternion, new THREE.Vector3(1, 1, 1));
      };
      const rel = pose(r.from).invert();
      const now = pose(Math.min(t, r.to));
      if (t > r.to) pose(t);
      const m = now.multiply(rel).multiply(new THREE.Matrix4().compose(r.load.position, r.load.quaternion, r.load.scale));
      m.decompose(r.load.position, r.load.quaternion, r.load.scale);
    }
    this.posture(t);
    for (const h of this.holds) h(t);
    for (const p of this.people) p.at(t);
  }

  /** Once a load is clear of its support, the hands slide under its lower edges. They leave them again before it is set down. */
  private posture(t: number): void {
    for (const c of this.carries) {
      if (!c.under || t < c.from - 1 || t > c.to + 1) continue;
      if (!c.under.settled) this.settleGrips(c, c.under);
      const k = ease((t - c.from - 0.15) / Math.max(0.2, c.lift - 0.1)) * (c.place ? 1 - ease((t - (c.to - c.lower)) / Math.max(0.2, c.lower - 0.15)) : 1);
      const facing = new THREE.Quaternion().setFromAxisAngle(UP, c.by.placeAt(t).heading);
      for (const h of c.under.grips) {
        h.height ??= heightAt(c.obj, h.under.clone().addScaledVector(h.under.clone().sub(h.side).setY(0), 1.5));
        const below = underneath(h.height);
        h.held.pose = blend(beside(h.height - (h.side.y - h.under.y)), below.pose, k);
        h.held.seat.lerpVectors(PALM, below.seat, k);
        h.g.position.lerpVectors(h.side, h.under, k);
        h.approach.set(-h.out * 0.6 * k, THREE.MathUtils.lerp(-0.3, 0, k), THREE.MathUtils.lerp(1, 0.75, k)).normalize().applyQuaternion(facing);
        h.back.set(h.out * THREE.MathUtils.lerp(1, 0.35, k), -0.95 * k, 0).normalize().applyQuaternion(facing);
      }
    }
  }

  /**
   * Hands that must reach far to pick a load up or to set it down hold it a little behind its middle, all the way:
   * a grip that wanders would slide. Settled at the first look, because walks and turns may be added after the carry.
   */
  private settleGrips(c: Carry, under: Hold): void {
    under.settled = true;
    const far = (time: number, at: { p: THREE.Vector3; q: THREE.Quaternion }, grip: THREE.Vector3) => {
      const body = c.by.placeAt(time);
      const goal = grip.clone().applyQuaternion(at.q).add(at.p).sub(body.p).applyAxisAngle(UP, -body.heading);
      // Low things are harder to reach, because the back is bent already.
      return goal.z - (0.47 + (goal.y - 0.6) * 0.4);
    };
    const over = Math.max(...under.grips.flatMap((h) => [far(c.from, c.rest, h.side), c.place ? far(c.to, c.place, h.side) : 0]));
    const shift = under.nearer.clone().multiplyScalar(THREE.MathUtils.clamp(over / Math.max(1e-3, under.nearer.length()), 0, 1));
    for (const h of under.grips) {
      h.side.add(shift);
      h.under.add(shift);
    }
  }

  dispose(): void {
    for (const p of this.people) p.dispose();
  }
}
