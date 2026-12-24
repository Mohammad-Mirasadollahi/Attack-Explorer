import type * as THREE from 'three';

/**
 * Declarations a scene makes about its objects so the inspector (scripts/qc.mjs) can test them.
 * A declaration is a claim, not a pass: contact, direction and timing are measured.
 */
export type MotionCause =
  /** A hand carries or pushes it. `by` is the hand object of a person rig. */
  | { kind: 'hand'; by: THREE.Object3D }
  /** Another moving part carries, pushes or pulls it. */
  | { kind: 'part'; by: THREE.Object3D }
  /** A machine drives it. `by` is the visible drive: a motor, belt bed, piston or rail. */
  | { kind: 'motor'; by: THREE.Object3D }
  /** It rides a running belt. `by` is the belt. Constant speed is normal here. */
  | { kind: 'belt'; by: THREE.Object3D }
  /** It falls. */
  | { kind: 'gravity' }
  /** Only vehicles and people move themselves. */
  | { kind: 'self' };

export interface PersonTag {
  /** Markers under the ball of each foot. */
  feet: [THREE.Object3D, THREE.Object3D];
  hands: { left: THREE.Object3D; right: THREE.Object3D };
}

export interface QcTag {
  /** What the viewer must see: always, or in the listed phases (0-based). */
  subject?: true | number[];
  causes?: MotionCause[];
  /** Hangs from something outside the stage. The reason is printed in the inspection report. */
  mounted?: string;
  /** Light, beam or highlight, not a solid thing. The reason is printed in the inspection report. */
  effect?: string;
  person?: PersonTag;
}

export function qcTag(obj: THREE.Object3D): QcTag | undefined {
  return obj.userData.qc as QcTag | undefined;
}

function merge<T extends THREE.Object3D>(obj: T, tag: QcTag): T {
  obj.userData.qc = { ...(obj.userData.qc as QcTag | undefined), ...tag };
  return obj;
}

export const markSubject = <T extends THREE.Object3D>(obj: T, phases?: number[]): T =>
  merge(obj, { subject: phases ?? true });

export const movedBy = <T extends THREE.Object3D>(obj: T, ...causes: MotionCause[]): T =>
  merge(obj, { causes: [...(qcTag(obj)?.causes ?? []), ...causes] });

export const markMounted = <T extends THREE.Object3D>(obj: T, reason: string): T => merge(obj, { mounted: reason });

export const markEffect = <T extends THREE.Object3D>(obj: T, reason: string): T => merge(obj, { effect: reason });

export const markPerson = <T extends THREE.Object3D>(obj: T, person: PersonTag): T => merge(obj, { person });
