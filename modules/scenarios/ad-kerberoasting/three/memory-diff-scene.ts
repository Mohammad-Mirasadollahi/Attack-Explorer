import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { evidenceLab } from '@/components/three/kit/sets/evidence-lab';
import { during } from '@/components/three/kit/stage';
import { markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { GREEN, HOLE, Cast, KEY_LIES, RELEASED, TURN_GRIP, LOCK_AT, LOCK_GRIP, inSlot, keyHold, lying, ORANGE } from './cast';

const TOP = 0.82;
const Z = -0.28;
/** Blade of the green key: a third longer than the golden one, so it fits into a deeper lock. */
const LONG = 0.12;
/** The shackle lies flat on the other side of its leg, so everybody sees that the padlock is open. */
const ASIDE = 1.39;

/**
 * Memory section. Two boxes from the same desk. The found key opens the orange padlock and does not turn in the green one.
 * Only the green key opens the green one: many times more teeth, far too many to guess.
 */
export function buildTwoLocksScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const h = new Cast(materials);
  const { shop } = h;
  evidenceLab(h, { wall: 0xcfe0e4 });
  shop.box(h.root, 'examination mat', [0.3, 0.004, 0.42], 0x27455c, [0, TOP, -0.17], { bevel: 0.001, ink: 0.002 });
  const pair = ([[-0.36, ORANGE], [0.33, GREEN]] as const).map(([x, color]) => {
    const box = h.put(h.lockBox(color), x, TOP, Z);
    const lock = h.put(h.lock(color, color === ORANGE), x + LOCK_AT[0], TOP + LOCK_AT[1], Z);
    return { box, lock, hole: HOLE.clone().add(box.position) };
  });
  const Y = TOP + 0.004 + KEY_LIES;
  const short = h.put(h.bigKey([2, 0, 3], 0xe0a92c), -0.06, Y, -0.27);
  short.rotation.copy(lying());
  const long = h.put(h.bigKey(Array.from({ length: 38 }, (_, i) => (i * 7 + Math.floor(i / 3)) % 4), 0x4fb487, LONG, true), 0.07, Y, -0.25);
  long.rotation.copy(lying());
  const examiner = h.person({ name: 'examiner', hair: 'short', hairColor: 0x1f2937, skin: 0xb9805a, top: 'coat', topColor: 0xf8fafc, trousers: 0x475569, shoes: 0x1f2937, gloves: 0x7cc4e8 }, { x: 0, z: -0.64, heading: 0 });
  const play = new Choreography().add(examiner);
  const [left, right] = pair;
  const at = (p: THREE.Vector3, dy: number): [number, number, number] => [p.x, p.y + dy, p.z];

  // 1. The found key turns in the orange padlock.
  play.guide(short, {
    by: examiner, hand: 'right', from: 0.8, grip: TURN_GRIP, close: 0.75, fixed: keyHold('right'),
    keys: [
      { t: 1.6, at: at(left.hole, 0.05), turn: inSlot('right', 0.35) }, { t: 1.95, at: at(left.hole, -0.022) }, { t: 2.05, at: at(left.hole, -0.022) },
      { t: 2.7, at: at(left.hole, -0.022), turn: inSlot('right', 1.5) }, { t: 3.6, at: at(left.hole, -0.022) }, { t: 4.0, at: at(left.hole, 0.06) },
      { t: 4.6, at: [-0.03, Y + 0.05, -0.27], turn: lying() }, { t: 4.8, at: [-0.03, Y, -0.27] },
    ],
  });
  // The shackle springs out and swings aside, and it stays so.
  play.drive((t) => left.lock.open(RELEASED * during(t, 2.5, 2.75) + (ASIDE - RELEASED) * during(t, 2.8, 3.3)));
  // 2. The same key goes into the green padlock and stops.
  play.guide(short, {
    by: examiner, hand: 'left', from: 5.8, grip: TURN_GRIP, close: 0.75, fixed: keyHold('left'),
    keys: [
      { t: 6.7, at: at(right.hole, 0.05), turn: inSlot('left', 0.5) }, { t: 7.05, at: at(right.hole, -0.012) }, { t: 7.15, at: at(right.hole, -0.012) },
      { t: 7.55, at: at(right.hole, -0.012), turn: inSlot('left', 0.67) }, { t: 7.9, at: at(right.hole, -0.012), turn: inSlot('left', 0.5) }, { t: 8.3, at: at(right.hole, -0.012), turn: inSlot('left', 0.67) },
      { t: 8.7, at: at(right.hole, 0.06) }, { t: 9.5, at: [-0.03, Y + 0.04, -0.27], turn: lying() }, { t: 9.75, at: [-0.03, Y, -0.27] },
    ],
  });
  // 3. The green key is lifted, shown beside the short one, and opens the green padlock.
  const bow = new THREE.Vector3(TURN_GRIP.x * ((LONG + 0.038) / 0.128), 0, TURN_GRIP.z);
  play.guide(long, {
    by: examiner, hand: 'left', from: 10.8, grip: bow, close: 0.75, fixed: keyHold('left'),
    keys: [
      { t: 11.4, at: [0.09, TOP + 0.13, -0.25] }, { t: 12.2, at: [0.09, TOP + 0.13, -0.25] },
      { t: 12.9, at: at(right.hole, 0.05), turn: inSlot('left', 0.5) }, { t: 13.3, at: at(right.hole, -0.022) }, { t: 13.4, at: at(right.hole, -0.022) }, { t: 14.1, at: at(right.hole, -0.022), turn: inSlot('left', 1.6) }, { t: 14.4, at: at(right.hole, -0.022) },
      { t: 14.75, at: at(right.hole, 0.06) }, { t: 15.5, at: [0.07, Y + 0.04, -0.25], turn: lying() }, { t: 15.75, at: [0.07, Y, -0.25] },
    ],
  });
  // The padlock is taken off its box, so nobody can miss that it is open.
  play.drive((t) => right.lock.open(RELEASED * during(t, 14.0, 14.4) + (1 - RELEASED) * (during(t, 16.75, 17.1) - during(t, 17.35, 17.7))));
  play.guide(right.lock, {
    by: examiner, hand: 'left', from: 16.7, grip: LOCK_GRIP, close: 0.45,
    keys: [
      { t: 17.25, at: [right.lock.position.x - 0.02, right.lock.position.y + 0.1, Z] }, { t: 17.95, at: [0.03, TOP + 0.08, -0.17] }, { t: 18.25, at: [0.03, TOP + 0.005, -0.17] },
    ],
  });
  examiner.lookAt(9.8, long, 16.2);
  examiner.lookAt(16.2, right.lock, 40);

  markSubject(examiner.root, [0, 1]);
  markSubject(short, [0, 1]);
  markSubject(left.box, [0, 2]);
  markSubject(right.box, [1, 2]);
  markSubject(long, [2]);
  markSubject(right.lock, [2]);
  return h.scene(play, [h.anchor(-0.36, 1.12, Z), h.anchor(0.33, 1.12, Z)]);
}
