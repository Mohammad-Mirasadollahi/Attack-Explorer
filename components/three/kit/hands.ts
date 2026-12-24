import * as THREE from 'three';

/**
 * How a hand looks while it holds something. All points are metres from the wrist of a hanging left hand:
 * the fingers point to -Y, the palm looks to -X and the thumb lies at +Z. The right hand is its mirror image.
 * Every pose is computed from the size of the thing, so that thumb and fingers end on its surface.
 */

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
type Two = [number, number];

/** Joints and radii of the grown hand. `body.ts` builds the surface around exactly these. */
export const HAND = {
  knuckle: V(0.003, -0.084, 0),
  /** Where each finger stands along the row of knuckles, and how long its outer part is. The first one is the forefinger. */
  fingers: [[0.028, 0.036], [0.0092, 0.041], [-0.0095, 0.038], [-0.0272, 0.024]] as Two[],
  /** From the knuckle to the middle joint. One length for all, because ring and little finger share their bones. */
  inner: 0.044,
  /** From the middle joint to the pad. */
  pad: 0.033,
  fingerRadius: 0.0092,
  thumb: V(-0.004, -0.026, 0.03),
  thumbInner: 0.05,
  thumbPad: 0.036,
  thumbRadius: 0.0098,
  /** From the bone to the skin at the pads, which are slimmer, and pressed in a little: what is held really touches both. */
  indexTouch: 0.0061,
  thumbTouch: 0.0078,
  /** Direction in which the thumb is grown. */
  thumbRest: V(-0.12, -0.84, 0.53).normalize(),
} as const;
/** The middle of the palm's surface. */
export const PALM = V(-0.018, -0.062, 0.002);

/** Bends of the knuckle and of the middle joint in radians (`fingers` are ring and little finger), and the directions of both parts of the thumb. */
export interface Pose {
  index: Two; middle: Two; fingers: Two; thumb: [THREE.Vector3, THREE.Vector3];
  /** How far the ball of the thumb has moved in front of the palm, 0 to 1. */
  oppose?: number }

/** A pose with the place of the held thing in it. */
export interface Grasp {
  pose: Pose;
  /** The middle of the thing between the finger surfaces. */
  seat: THREE.Vector3;
  /** From the thumb to the fingers, through the thing. */
  across: THREE.Vector3;
  /** Where the fingers point: from the hand into the thing. */
  into: THREE.Vector3;
  /** Metres that the thumb is too short to reach the other side. */
  short?: number;
}

const copy = (p: Pose): Pose => ({ index: [...p.index], middle: [...p.middle], fingers: [...p.fingers], thumb: [p.thumb[0].clone(), p.thumb[1].clone()], oppose: p.oppose ?? 0 });
const mix = THREE.MathUtils.lerp;
export function blend(a: Pose, b: Pose, k: number): Pose {
  if (k <= 0) return copy(a);
  if (k >= 1) return copy(b);
  const two = (x: Two, y: Two): Two => [mix(x[0], y[0], k), mix(x[1], y[1], k)];
  return { index: two(a.index, b.index), middle: two(a.middle, b.middle), fingers: two(a.fingers, b.fingers), thumb: [0, 1].map((i) => a.thumb[i].clone().lerp(b.thumb[i], k).normalize()) as Pose['thumb'], oppose: mix(a.oppose ?? 0, b.oppose ?? 0, k) };
}

/** Where the ball of an opposed thumb lies, from its place at rest. */
const OPPOSED = V(-0.02, -0.004, -0.004);
/** Thumb whose pad ends at `pad` and presses along `press`. Out of reach it points there. */
function thumbTo(pad: THREE.Vector3, press: THREE.Vector3, pole = V(0.3, 0.1, 1), oppose = 0): Pose['thumb'] {
  const base = HAND.thumb.clone().addScaledVector(OPPOSED, oppose);
  const { thumbInner: a, thumbPad: b, thumbTouch } = HAND;
  const tip = pad.clone().addScaledVector(press, -thumbTouch);
  const d = tip.sub(base);
  const len = THREE.MathUtils.clamp(d.length(), Math.abs(a - b) + 0.012, (a + b) * 0.998);
  d.normalize();
  const cos = THREE.MathUtils.clamp((a * a + len * len - b * b) / (2 * a * len), -1, 1);
  const side = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
  const joint = d.clone().multiplyScalar(a * cos).addScaledVector(side, a * Math.sqrt(1 - cos * cos));
  return [joint.clone().normalize(), d.multiplyScalar(len).sub(joint).normalize()];
}

const bent = (angle: number) => V(-Math.sin(angle), -Math.cos(angle), 0);
/** The middle of the pad of the forefinger inside the finger, and the direction of its last part. */
function indexPad([a, b]: Two) {
  const end = bent(a + b);
  return { core: HAND.knuckle.clone().setZ(HAND.fingers[0][0]).addScaledVector(bent(a), HAND.inner).addScaledVector(end, HAND.pad), end };
}

/** How the hand is tipped about the held thing while both pads stay on it: towards its fingers and sideways, in radians. */
export interface Lean { pitch: number; yaw: number }
const NO_LEAN: Lean = { pitch: 0, yaw: 0 };

/** How the other fingers stand to a thing between thumb and forefinger: is it as wide as two fingers, and as the whole hand? */
export interface Beside { middle: boolean; rest: boolean }

/**
 * Thumb and bent forefinger close on two opposite sides, `width` apart. The middle finger lies beside the forefinger,
 * ring and little finger are curled into the palm, unless the thing is so wide that they help or would be in it.
 * `lying` goes from 0 for a sheet that stands to 1 for one that lies: then the forefinger is on top and the thumb at its edge,
 * `inset` away, because on a table nothing can be under it.
 */
export function tips(width: number, beside: Beside = { middle: false, rest: false }, lying = 0, inset = 0.012, lean: Lean = NO_LEAN): Grasp {
  // Things wider than a palm need more bent fingers, so that the thumb still reaches the other side.
  const far = THREE.MathUtils.smoothstep(width, 0.09, 0.125);
  const wide = THREE.MathUtils.smoothstep(width, 0.015, 0.07);
  const down = THREE.MathUtils.clamp(lying, 0, 1);
  const curlMore = THREE.MathUtils.clamp(-lean.pitch / 0.7, 0, 1) * (1 - far) * 0.12;
  const index: Two = [mix(mix(mix(0.95, 0.8, wide), 0.87, far), 0.85, down) + curlMore, mix(mix(mix(1, 0.6, wide), 0.69, far), 0.85, down) + curlMore];
  const { core, end } = indexPad(index);
  // The faces of the thing need not be square to the last joint: a round pad also touches them askew.
  const slope = mix(mix(1.35, index[0] + index[1], wide), 0.05, down) + lean.pitch;
  const press = V(-Math.cos(slope) * Math.cos(lean.yaw), Math.sin(slope) * Math.cos(lean.yaw), Math.sin(lean.yaw));
  const into = bent(slope);
  // Pressed with the tip instead of the pad, a finger is a little longer.
  const pad = core.addScaledVector(press, HAND.indexTouch + 0.003 * Math.max(0, end.dot(press)));
  const pole = V(0.3, 0.1, 1);
  const across = pad.clone().addScaledVector(press, width);
  const edgeAt = pad.clone().addScaledVector(into, -inset).addScaledVector(press, width / 2);
  const toEdge = THREE.MathUtils.smoothstep(down, 0.25, 0.6);
  const target = across.clone().addScaledVector(press, HAND.thumbTouch).lerp(edgeAt.clone().addScaledVector(into, -HAND.thumbTouch), toEdge);
  // The ball of the thumb comes forward only as far as the thumb would be too short.
  const most = HAND.thumbInner + HAND.thumbPad;
  const oppose = THREE.MathUtils.smoothstep(target.distanceTo(HAND.thumb), most * 0.86, most * 1.2);
  const short = Math.max(0, target.distanceTo(HAND.thumb.clone().addScaledVector(OPPOSED, oppose)) - most);
  const against = thumbTo(across, press.clone().negate(), pole, oppose);
  const edge = thumbTo(edgeAt, into, pole, oppose);
  const help = THREE.MathUtils.smoothstep(width, 0.045, 0.075);
  const middle: Two = beside.middle ? [...index] : [index[0] + mix(0.1, 0.03, help), index[1] + mix(0.12, 0.04, help)];
  const along: Two = [index[0], index[1]];
  const fingers: Two = beside.rest ? along : [mix(1.35, along[0], help), mix(1.45, along[1], help)];
  const curl = (a: Two, b: Two): Two => [mix(a[0], b[0], down), mix(a[1], b[1], down)];
  return {
    // On a table ring and little finger stay off the sheet, but not under the table.
    pose: { index, middle, fingers: curl(fingers, beside.rest ? along : [0.95, 1.35]), thumb: [0, 1].map((i) => against[i].clone().lerp(edge[i], toEdge).normalize()) as Pose['thumb'], oppose },
    seat: pad.clone().addScaledVector(press, width / 2),
    across: press.clone().negate(),
    into,
    short,
  };
}

/** The thumb presses from above on the side of the bent forefinger, as for a key in a door. */
export function side(width: number): Grasp {
  const index: Two = [1.2, 1.2];
  const at = HAND.knuckle.clone().setZ(HAND.fingers[0][0] + HAND.fingerRadius * 0.82).addScaledVector(bent(index[0]), HAND.inner).addScaledVector(bent(index[0] + index[1]), 0.008);
  const press = V(0, 0, -1);
  return {
    pose: { index, middle: [1.27, 1.32], fingers: [1.35, 1.45], thumb: thumbTo(at.clone().setZ(at.z + width), press, V(0.9, 0.2, 0.5)) },
    seat: at.clone().setZ(at.z + width / 2),
    across: press,
    into: V(-0.3, -0.95, 0).normalize(),
  };
}

/**
 * Fingers on top of a flat thing and the thumb under its near edge. While it lies on a table, `lifted` is 0 and the thumb
 * waits in front of the edge. The seat is a point of the near edge at half height.
 */
export function flat(height: number, lifted: number): Grasp {
  const k = THREE.MathUtils.clamp(height / 0.04, 0, 1);
  const index: Two = [mix(0.3, 0.1, k), mix(0.48, 0.22, k)];
  const { core } = indexPad(index);
  // The upper face lies below the palm, or against it when the thing is thick.
  const top = Math.min(core.x - HAND.indexTouch, -0.0185);
  const reach = mix(-0.094, -0.076, k);
  const edge = reach + 0.012;
  const z = 0.026;
  const under = thumbTo(V(top - height, reach, z), V(1, 0, 0), V(-0.1, 0.35, 1));
  const front = thumbTo(V(top - Math.max(0.0, height - HAND.thumbRadius), edge + 0.002, z), V(0, -1, 0), V(-0.1, 0.35, 1));
  const pose: Pose = { index, middle: [index[0], index[1] - 0.02], fingers: [index[0], index[1] + 0.03], thumb: under };
  return { pose: blend({ ...pose, thumb: front }, pose, lifted), seat: V(top - height / 2, edge, 0.012), across: V(1, 0, 0), into: V(0, -1, 0) };
}

/** A closed fist around a bar of this radius that runs along the row of knuckles. The thumb lies over the fingers. */
export function fist(radius: number): Grasp {
  const r = THREE.MathUtils.clamp(radius, 0.006, 0.03);
  // Middle of the bar: against the palm, just below the knuckles.
  const seat = V(PALM.x - r, HAND.knuckle.y + 0.012 - r * 0.25, 0);
  // Each part of the fingers touches the bar: its line passes the middle at the distance of both radii.
  const touch = (from: THREE.Vector3, least: number, most: number) => {
    let best = least;
    for (let a = least; a <= most; a += 0.02) {
      const gap = seat.clone().sub(from).dot(V(-Math.cos(a), Math.sin(a), 0));
      if (gap < r + HAND.fingerRadius) break;
      best = a;
    }
    return best;
  };
  const a = touch(HAND.knuckle, 0.35, 1.5);
  const joint = HAND.knuckle.clone().addScaledVector(bent(a), HAND.inner);
  const b = touch(joint, a + 0.5, Math.min(a + 1.75, 3.3)) - a;
  const outside = joint.clone().addScaledVector(bent(a + b), 0.012).addScaledVector(V(-Math.cos(a + b), Math.sin(a + b), 0), -HAND.fingerRadius);
  outside.z = 0.02;
  return { pose: { index: [a, b], middle: [a, b], fingers: [a, b], thumb: thumbTo(outside, V(0.85, -0.5, 0).normalize(), V(-0.2, 0.3, 1)) }, seat, across: V(0, 0, 1), into: V(0, -1, 0) };
}

/** The open hand under a load. The thumb closes over the edge of a flat one and stands along the side of a high one. */
export function under(height: number, edge = 0.03): Grasp {
  const seat = V(PALM.x - 0.0005, -0.066, 0.012);
  const over = height < 0.06;
  const thumb: Pose['thumb'] = over
    ? thumbTo(V(seat.x - height, mix(-0.078, -0.05, THREE.MathUtils.smoothstep(height, 0.03, 0.055)), Math.min(0.02, edge - 0.01)), V(1, 0, 0), V(-0.15, 0.3, 1))
    : [V(-0.62, -0.45, 0.64).normalize(), V(-0.93, -0.36, 0.05).normalize()];
  return { pose: { index: [0.05, 0.1], middle: [0.07, 0.12], fingers: [0.08, 0.15], thumb }, seat, across: V(1, 0, 0), into: V(0, -1, 0) };
}

/** The open hand flat against something. */
export const open = (): Pose => ({ index: [0.03, 0.08], middle: [0.05, 0.1], fingers: [0.06, 0.13], thumb: [V(0.02, -0.8, 0.6).normalize(), V(0.03, -0.95, 0.3).normalize()] });

/** The hand against the side of a load whose upper edge lies `rim` above the middle of the palm. The thumb hooks over a low edge. */
export function beside(rim: number): Pose {
  const hook = thumbTo(V(PALM.x - 0.022, -0.082, Math.max(0.024, PALM.z + rim)), V(0, 0, -1), V(0.4, 0.2, 1));
  return blend({ ...open(), thumb: hook }, open(), THREE.MathUtils.smoothstep(rim, 0.055, 0.075));
}

/** A hand that holds nothing that is known: `grip` 0 is flat, 1 is a fist. */
export function curled(grip: number): Pose {
  const g = THREE.MathUtils.clamp(grip, 0, 1);
  const closed: Pose = { index: [1.2, 1.15], middle: [1.26, 1.24], fingers: [1.3, 1.3], thumb: fist(0.012).pose.thumb };
  const half: Pose = { index: [0.46, 0.5], middle: [0.56, 0.6], fingers: [0.66, 0.74], thumb: [V(-0.4, -0.76, 0.5).normalize(), V(-0.5, -0.85, 0.12).normalize()] };
  const flatHand: Pose = { ...open(), index: [0.08, 0.16], middle: [0.12, 0.2], fingers: [0.17, 0.28] };
  return g < 0.5 ? blend(flatHand, half, g / 0.5) : blend(half, closed, (g - 0.5) / 0.5);
}

/** A hand that hangs or is on its way: every finger a little more bent than the one before it. */
export const relaxed = (): Pose => ({ index: [0.26, 0.36], middle: [0.36, 0.46], fingers: [0.46, 0.6], thumb: curled(0.3).thumb });

/** Mirrors a point or direction of the left hand for the right one. */
export const forSide = (v: THREE.Vector3, sgn: number) => V(v.x * sgn, v.y, v.z);

export interface HandBones { index: THREE.Object3D; indexTip: THREE.Object3D; middle: THREE.Object3D; middleTip: THREE.Object3D; fingers: THREE.Object3D; fingerTips: THREE.Object3D; thumb: THREE.Object3D; thumbTip: THREE.Object3D }
const Z = V(0, 0, 1);
export function applyPose(b: HandBones, sgn: number, p: Pose): void {
  b.index.quaternion.setFromAxisAngle(Z, -sgn * p.index[0]);
  b.indexTip.quaternion.setFromAxisAngle(Z, -sgn * p.index[1]);
  b.middle.quaternion.setFromAxisAngle(Z, -sgn * p.middle[0]);
  b.middleTip.quaternion.setFromAxisAngle(Z, -sgn * p.middle[1]);
  b.fingers.quaternion.setFromAxisAngle(Z, -sgn * p.fingers[0]);
  b.fingerTips.quaternion.setFromAxisAngle(Z, -sgn * p.fingers[1]);
  const rest = forSide(HAND.thumbRest, sgn);
  b.thumb.position.copy(forSide(HAND.thumb.clone().addScaledVector(OPPOSED, p.oppose ?? 0), sgn));
  b.thumb.quaternion.setFromUnitVectors(rest, forSide(p.thumb[0], sgn).normalize());
  b.thumbTip.quaternion.setFromUnitVectors(rest, forSide(p.thumb[1], sgn).normalize().applyQuaternion(b.thumb.quaternion.clone().invert()));
}

/** Rotation of a hand for which `across` and `into` of its grasp point along two given directions. The first one is exact. */
export function turnHand(g: Pick<Grasp, 'across' | 'into'>, sgn: number, across: THREE.Vector3, into: THREE.Vector3): THREE.Quaternion {
  const basis = (a: THREE.Vector3, n: THREE.Vector3) => {
    const x = a.clone().normalize();
    const y = n.clone().addScaledVector(x, -n.dot(x));
    if (y.lengthSq() < 1e-6) y.set(0, 1, 0).addScaledVector(x, -x.y);
    if (y.lengthSq() < 1e-6) y.set(0, 0, 1);
    y.normalize();
    return new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y));
  };
  return new THREE.Quaternion().setFromRotationMatrix(basis(across, into).multiply(basis(forSide(g.across, sgn), forSide(g.into, sgn)).transpose()));
}
