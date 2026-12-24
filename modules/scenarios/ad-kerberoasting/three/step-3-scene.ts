import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { workshop } from '@/components/three/kit/sets/workshop';
import { during } from '@/components/three/kit/stage';
import { markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { HOLE, Cast, KEY_LIES, LOCK_GRIP, RELEASED, TURN_GRIP, LOCK_AT, inSlot, keyHold, lying } from './cast';

const TOP = 0.86;
const BOX = new THREE.Vector3(-0.06, TOP, -0.46);

/**
 * Step 3. A private workshop. One key after another goes into the padlock, and the hands of the clock run on.
 * The first two keys do not turn. The third one does, the box opens, and the visitor takes out the sealed packet. No desk, no guard and no alarm is near.
 */
export function buildKeyTrialScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const h = new Cast(materials);
  const { shop } = h;
  workshop(h, { wall: 0xb3a28c });
  const box = h.put(h.lockBox(), BOX.x, BOX.y, BOX.z);
  const lock = h.put(h.lock(), BOX.x + LOCK_AT[0], BOX.y + LOCK_AT[1], BOX.z);
  const hole = HOLE.clone().add(BOX);

  // Mats: keys that are still to be tried on one side, keys that did not fit on the other.
  markSubject(shop.box(h.root, 'mat with new keys', [0.26, 0.006, 0.36], 0x2f4a5f, [0.31, TOP, -0.44], { bevel: 0.002, ink: 0.002 }), [2]);
  markSubject(shop.box(h.root, 'mat with tried keys', [0.42, 0.006, 0.36], 0x5a3a3a, [0.68, TOP, -0.44], { bevel: 0.002, ink: 0.002 }), [2]);
  const Y = TOP + 0.006 + KEY_LIES;
  const patterns = [[3, 1, 2], [1, 2, 1], [2, 0, 3]];
  const pick = (i: number): [number, number, number] => [0.24 + i * 0.06, Y, -0.44];
  const keys = patterns.map((p, i) => {
    const k = h.put(h.bigKey(p, i === 2 ? 0xe0a92c : 0xb9c0c8), ...pick(i));
    k.rotation.copy(lying());
    return k;
  });
  for (let i = 0; i < 12; i++) {
    const k = h.put(h.bigKey([(i * 2) % 4, (i + 1) % 4, (i * 3) % 4], 0xaab2bb), 0.635 + (i % 6) * 0.042, Y, -0.48 + Math.floor(i / 6) * 0.115);
    k.rotation.copy(lying(((i * 5) % 7) * 0.012 - 0.036));
  }

  h.put(h.memberCard(), -0.5, TOP, -0.4, 0.3);

  // Wall clock. Its hands show that this takes time.
  const clock = h.put(shop.group('wall clock'), 1.62, 1.56, -2.2);
  shop.bar(clock, 'clock case', [0, 0, 0], [0, 0, 0.05], 0.24, 0x3b4a5c, { ink: 0.004 });
  shop.bar(clock, 'clock face', [0, 0, 0.05], [0, 0, 0.056], 0.21, 0xfffaf0, { ink: 0 });
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    shop.box(clock, 'clock mark', [0.014, 0.03, 0.003], 0x334155, [Math.sin(a) * 0.18, Math.cos(a) * 0.18 - 0.015, 0.057], { ink: 0, bevel: 0 });
  }
  const pointer = (name: string, l: number, w: number, z: number) => {
    const g = h.put(shop.group(name), 0, 0, z, 0, clock);
    shop.box(g, `${name} bar`, [w, l, 0.004], 0x1e293b, [0, -0.02, 0], { bevel: 0.001, ink: 0 });
    return movedBy(g, { kind: 'motor', by: clock });
  };
  const [hours, minutes] = [pointer('hour hand', 0.12, 0.018, 0.06), pointer('minute hand', 0.18, 0.012, 0.066)];

  const visitor = h.visitor({ x: 0.14, z: -0.88, heading: 0 });
  const play = new Choreography().add(visitor);
  // The clock stands still during a try. Between two tries, when the view changes, much time has passed at once.
  play.drive((t) => {
    const o = t < 4.3 ? 2.35 : t < 7.3 ? 4.1 : 5.85;
    minutes.rotation.z = -o * Math.PI * 2;
    hours.rotation.z = -(o * Math.PI) / 6;
  });

  // 1. and 2. Two wrong keys: they go in, turn a little and stop.
  h.tryKey(play, keys[0], visitor, 'left', hole, { from: 0.4, turn: 0.22, back: [0.51, Y, -0.48], pause: 0.3 });
  h.tryKey(play, keys[1], visitor, 'left', hole, { from: 4.6, turn: 0.22, back: [0.56, Y, -0.47], pause: 0.3 });
  // 3. The third one turns.
  const over = (dy: number): [number, number, number] => [hole.x, hole.y + dy, hole.z];
  play.guide(keys[2], { by: visitor, hand: 'left', from: 8.8, grip: TURN_GRIP, close: 0.75, fixed: keyHold('left'), keys: [{ t: 9.6, at: over(0.05), turn: inSlot('left') }, { t: 9.95, at: over(-0.022) }, { t: 10.1, at: over(-0.022) }, { t: 10.8, at: over(-0.022), turn: inSlot('left', 1.25) }, { t: 11.3, at: over(-0.022) }, { t: 11.6, at: over(0.05) }, { t: 12.4, at: [0.4, Y, -0.42], turn: lying(0) }] });
  play.drive((t) => lock.open(RELEASED * during(t, 10.7, 11.2) + (1 - RELEASED) * (during(t, 13.05, 13.4) - during(t, 13.9, 14.3))));
  // The key is put down, the padlock is taken off, the lid goes up, and the packet comes out.
  const lifted = (x: number, y: number, z: number): [number, number, number] => [x, y, z];
  play.guide(lock, { by: visitor, hand: 'left', from: 13.0, grip: LOCK_GRIP, close: 0.45, keys: [{ t: 13.6, at: lifted(lock.position.x - 0.02, lock.position.y + 0.12, lock.position.z) }, { t: 14.3, at: lifted(0.22, TOP + 0.09, -0.5) }, { t: 14.6, at: lifted(0.22, TOP + 0.006, -0.5) }] });
  play.guide(box.lid, { by: visitor, hand: 'right', from: 15.4, grip: box.edge.position, close: 0.5, grasp: 'pinch', keys: [{ t: 16.45, at: box.lid.position.toArray(), turn: new THREE.Euler(0, 0, 1.84) }] });
  // Both hands go down along its sides and lift it level.
  const [halfWidth, holdAt] = [0.085, 0.07];
  const down = new THREE.Vector3(0, -0.94, 0.34);
  play.guide(box.packet, { by: visitor, hand: 'left', from: 17.4, grip: new THREE.Vector3(halfWidth, holdAt, 0), grasp: 'open', close: 0.05, stay: true, fixed: { fingers: down, back: new THREE.Vector3(1, 0, 0) }, keys: [{ t: 18.5, at: [0, 0.18, -0.01] }] });
  visitor.reach('right', h.put(new THREE.Group(), -halfWidth, holdAt, 0, 0, box.packet), { start: 16.75, hold: 17.37, release: 40, end: 41 }, { grip: 0.05, approach: down, back: new THREE.Vector3(-1, 0, 0) });
  movedBy(box.packet, { kind: 'hand', by: visitor.hands.right });
  visitor.lookAt(16.2, box.packet, 40);

  for (const [i, k] of keys.slice(0, 3).entries()) markSubject(k, [i]);
  markSubject(visitor.root, [0, 1]);
  markSubject(lock);
  markSubject(box);
  return h.scene(play, [h.anchor(hole.x, 1.2, hole.z), h.anchor(0.7, 0.92, -0.44)]);
}
