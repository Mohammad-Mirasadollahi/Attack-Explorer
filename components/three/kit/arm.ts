import * as THREE from 'three';
import { JOINT } from './body';

/** The arm as two bones, and how far a wrist has to bend. All angles are radians. */

const length = (a: readonly number[], b: readonly number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const UPPER = length(JOINT.upperArmL, JOINT.foreArmL);
export const FORE = length(JOINT.foreArmL, JOINT.handL);
/** A wrist that is bent further than this looks broken. */
export const WRIST = 1.0;

/** Closed-form solve for a two-part limb. Returns the middle joint. */
export function bend(a: THREE.Vector3, target: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3): { mid: THREE.Vector3; end: THREE.Vector3 } {
  const d = target.clone().sub(a);
  const len = THREE.MathUtils.clamp(d.length(), Math.abs(l1 - l2) + 0.01, (l1 + l2) * 0.9995);
  d.normalize();
  const cos = THREE.MathUtils.clamp((l1 * l1 + len * len - l2 * l2) / (2 * l1 * len), -1, 1);
  const side = pole.clone().addScaledVector(d, -pole.dot(d));
  if (side.lengthSq() < 1e-8) side.set(0, 0, 1).addScaledVector(d, -d.z);
  side.normalize();
  return {
    mid: a.clone().addScaledVector(d, l1 * cos).addScaledVector(side, l1 * Math.sqrt(1 - cos * cos)),
    end: a.clone().addScaledVector(d, len),
  };
}

/** A shoulder with the directions of the body it belongs to. `size` is the scale of the person. */
export interface Shoulder {
  at: THREE.Vector3;
  outward: THREE.Vector3;
  /** Where the elbow hangs to. */
  pole: THREE.Vector3;
  size: number;
  /** Share of the swing that the elbow may take, 1 when it is left out. */
  free?: number;
}

/**
 * The arm to a wrist whose hand points along `hand`. The elbow hangs, but where the wrist would have to bend too far it
 * swings out and up, so that the forearm comes in line with the hand. It never goes into the trunk.
 */
export function armTo(s: Shoulder, wrist: THREE.Vector3, hand: THREE.Vector3, share = 1): { mid: THREE.Vector3; end: THREE.Vector3; fore: THREE.Vector3; angle: number } {
  const solve = (pole: THREE.Vector3) => {
    const { mid, end } = bend(s.at, wrist, UPPER * s.size, FORE * s.size, pole);
    const fore = end.clone().sub(mid).normalize();
    return { mid, end, fore, angle: fore.angleTo(hand) };
  };
  const hanging = solve(s.pole);
  // Beside a hand at the height of the shoulder the elbow has little room, and a small step would throw it from low to high.
  const high = THREE.MathUtils.smoothstep((wrist.y - s.at.y) / s.size, -0.24, -0.02);
  const need = THREE.MathUtils.smoothstep(hanging.angle, 0.55, 1.35) * share * (s.free ?? 1) * (1 - 0.7 * high);
  if (need <= 0) return hanging;
  const d = wrist.clone().sub(s.at).normalize();
  const ideal = wrist.clone().addScaledVector(hand, -FORE * s.size).sub(s.at).projectOnPlane(d).divideScalar(FORE * s.size);
  const pole = s.pole.clone().projectOnPlane(d).normalize();
  const angle = Math.atan2(pole.clone().cross(ideal).dot(d), pole.dot(ideal));
  // A turn that would go almost all the way round fades out, so the elbow never flips from one way to the other.
  const way = Math.sign(angle) * Math.min(Math.abs(angle), 1.7 * THREE.MathUtils.smoothstep(Math.PI - Math.abs(angle), 0, 1.2));
  // Outwards it may go far, inwards the trunk is in the way.
  const out = THREE.MathUtils.clamp(d.clone().cross(pole).dot(s.outward) * 2.5, -1, 1);
  const swing = THREE.MathUtils.clamp(way, -0.9 + 0.4 * out, 0.9 + 0.4 * out);
  const most = need * THREE.MathUtils.smoothstep(ideal.length(), 0.03, 0.4);
  return solve(pole.applyAxisAngle(d, swing * most));
}
