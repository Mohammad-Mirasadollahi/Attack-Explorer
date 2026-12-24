import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { during } from '@/components/three/kit/stage';
import { markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { BOX_H, HOLE, Cast, KEY_LIES, LOCK_GRIP, RELEASED, TURN_GRIP, LOCK_AT, inSlot, keyHold, lying, ORANGE, riding } from './cast';

const EAST = Math.PI / 2;
const DESK = -2.55;
const DESK_TOP = 0.98;
const BENCH = 0.86;
const DOOR_X = 2.55;
const DOOR_Z = -0.62;
/** Where the card lies on the lid, beside the padlock. */
const ON_LID = -0.088;

/**
 * Overview, in one cut from left to right: service desk, own workshop, real door.
 * A member gets a locked box, tries keys in peace until one fits, and opens the room with the same sign.
 */
export function buildWholeWayScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const h = new Cast(materials);
  const { shop } = h;
  const [w1, w2] = [-1.0, 1.35];
  // Three rooms with their own floor and wall colour.
  for (const [a, b, floor, wall] of [[-5.2, w1, 0xb7b1a4, 0xe6dcc8], [w1, w2, 0x7d756b, 0xa8957c], [w2, 5.2, 0x8e979f, 0xc6d0d8]] as const) {
    h.put(shop.floor(b - a, 4.4, floor, 0.8), (a + b) / 2, 0, 0);
    h.put(shop.wall(b - a, 3.0, wall), (a + b) / 2, 0, -2.15);
  }
  for (const x of [w1, w2]) h.put(h.along(h.open(shop.wall(0.7, 3.0, 0x8f8069))), x, 0, -1.8, EAST);
  h.sides(-2.15, 2.2, 3.0, 0xd8cfba);
  h.nearWall(10.4, 3.0, 0, 2.2, 0xe6dcc8);

  // Service desk.
  const desk = h.put(shop.group('service desk'), DESK, 0, -0.35);
  shop.box(desk, 'desk body', [0.4, DESK_TOP - 0.05, 2.2], 0x8f5f3a, [-0.06, 0, 0]).receiveShadow = false;
  shop.box(desk, 'desk top', [0.66, 0.05, 2.3], 0xe8dcc6, [0, DESK_TOP - 0.05, 0]);
  const boards = h.put(shop.shelf(1.5, 0.34, [0.12, 0.66, 1.2, 1.74], 0x8f6a45), -3.6, 0, -1.9);
  boards.name = 'shelf with locked boxes';
  for (const [i, c] of [0x3b82c4, 0x2f9e6b, 0x8b5cb5, 0x3b82c4].entries()) h.put(h.lockBox(c), -3.95 + (i % 2) * 0.7, i < 2 ? 0.66 : 1.2, -1.9);
  const reader = h.put(h.reader(), DESK + 0.14, DESK_TOP, 0.12);
  // It stands turned to the visitor, so that the two hands keep their sides until it is on the bench.
  const box = h.put(h.lockBox(), DESK + 0.06, DESK_TOP, -0.28, -EAST);
  const lock = h.put(h.lock(), DESK - 0.2, DESK_TOP, 0.08, -EAST);

  // Workshop.
  const bench = h.put(shop.desk(1.7, 0.7, 0xa87440, 0x6b4a2d, BENCH), 0.15, 0, -0.55);
  bench.name = 'workbench';
  h.put(shop.shelf(1.3, 0.34, [0.12, 0.7, 1.3, 1.85], 0x5d6b78), 0.2, 0, -1.92);
  for (const [x, y, c] of [[-0.1, 0.12, 0xb7854f], [0.5, 0.7, 0x8fa88c], [-0.05, 1.3, 0xb7854f]] as const) h.put(shop.crate([0.46, 0.3, 0.28], c), x, y, -1.92);
  const Y = BENCH + 0.006 + KEY_LIES;
  shop.box(h.root, 'key mat', [0.42, 0.006, 0.3], 0x2f4a5f, [-0.36, BENCH, -0.73], { bevel: 0.002, ink: 0.002 });
  const keys = [[3, 1, 2], [2, 0, 3], [1, 2, 1], [0, 3, 1]].map((p, i) => {
    const k = h.put(h.bigKey(p, i === 1 ? 0xe0a92c : 0xb9c0c8), -0.24 - i * 0.065, Y, -0.7);
    k.rotation.copy(lying());
    return k;
  });

  // The real door with the same sign.
  h.put(h.along(h.open(shop.wall(2.2, 3.0, 0xc6d0d8, [{ at: -0.45, width: 1.0, height: 2.18 }]))), DOOR_X, 0, -1.06, EAST);
  const door = h.slidingDoor(DOOR_X, DOOR_Z, -1);
  const tip = h.doorLock(door.leaf);
  const hole2 = tip.clone().add(door.leaf.parent!.position);
  h.doorSign(DOOR_X, 2.36, 0.06);
  for (const [x, slots] of [[3.62, [1, 4, 7, 10, 13]], [4.42, [1, 3, 6, 9, 11]]] as const) {
    const rack = h.put(shop.rack(1.8, 0x44546a), x, 0, -1.75);
    for (const n of slots) {
      const p = rack.slot(n);
      h.put(shop.server(0x52647a), p.x + x, p.y, p.z - 1.75);
    }
  }
  h.put(h.sign(0.3, ORANGE), 4.02, 2.3, -2.07);

  const visitor = h.visitor({ x: -0.95, z: 0.1, heading: -EAST });
  const clerk = h.clerk({ x: DESK - 0.49, z: -0.24, heading: EAST });
  const card = h.put(h.memberCard(), -1.4, 1.1, 0.2);
  const play = new Choreography().add(visitor, clerk);

  // 1. A valid membership card is all that is asked for.
  visitor.walk(0.1, [{ x: DESK + 0.52, z: -0.16 }], 1.6);
  play.carry(card, { by: visitor, hands: 'left', from: -1, to: 2.7, hold: [0.14, 1.1, 0.36], place: { x: DESK + 0.14, y: DESK_TOP + reader.top, z: 0.12, heading: 0 } });
  clerk.lookAt(0.2, visitor.bones.head, 2.0);
  clerk.lookAt(2.1, card, 4.0);
  // 2. The clerk hangs on the padlock, and the visitor takes the box away.
  play.drive((t) => void (t < 7 && lock.open(Math.max(0, RELEASED + (1 - RELEASED) * during(t, 4.9, 5.2) - during(t, 5.6, 5.95)))));
  const L = box.position.clone().add(new THREE.Vector3(0, LOCK_AT[1], LOCK_AT[0]));
  play.guide(lock, { by: clerk, hand: 'left', from: 4.5, grip: LOCK_GRIP, close: 0.45, keys: [{ t: 5.0, at: [L.x - 0.05, L.y + 0.13, L.z + 0.12] }, { t: 5.5, at: [L.x, L.y, L.z] }, { t: 6.0, at: [L.x, L.y, L.z] }] });
  // The card goes with him, on the lid.
  play.guide(card, { by: visitor, hand: 'left', from: 6.2, grip: new THREE.Vector3(0.045, 0.003, 0), close: 0.6, keys: [{ t: 6.6, at: [DESK + 0.12, DESK_TOP + 0.27, -0.02] }, { t: 7.05, at: [box.position.x, DESK_TOP + BOX_H, box.position.z + ON_LID] }] });
  play.carry(box, { by: visitor, hands: 'both', from: 7.9, to: 12.0, place: { x: 0.12, y: BENCH, z: -0.7, heading: 0 } });
  visitor.turn(8.6, EAST, 9.4);
  visitor.walk(9.3, [{ x: -1.05, z: -0.75 }, { x: -0.6, z: -1.08 }, { x: 0.1, z: -1.08 }], 11.1);
  visitor.turn(10.9, 0, 11.4);
  // 3. The first key does not turn.
  const hole = HOLE.clone().add(new THREE.Vector3(0.12, BENCH, -0.7));
  h.tryKey(play, keys[0], visitor, 'right', hole, { from: 12.8, turn: 0.2, back: [-0.2, Y, -0.7], pause: 0.1 });
  // 4. The second one does.
  const over = (dy: number): [number, number, number] => [hole.x, hole.y + dy, hole.z];
  play.guide(keys[1], { by: visitor, hand: 'right', from: 16.6, grip: TURN_GRIP, close: 0.75, fixed: keyHold('right'), keys: [{ t: 17.3, at: over(0.05), turn: inSlot('right') }, { t: 17.6, at: over(-0.022) }, { t: 17.7, at: over(-0.022) }, { t: 18.3, at: over(-0.022), turn: inSlot('right', 1.05) }, { t: 19.0, at: over(-0.022) }, { t: 19.4, at: over(0.06) }] });
  play.drive((t) => void (t > 7 && lock.open(during(t, 18.2, 18.7))));
  // 5. The same key opens the real door.
  play.carry(keys[1], { by: visitor, hands: 'right', from: 19.4, to: 22.9, hold: [-0.13, 1.2, 0.33], grips: { right: TURN_GRIP }, place: { x: hole2.x - 0.08, y: hole2.y, z: hole2.z, heading: 0 } });
  visitor.walk(19.9, [{ x: 1.1, z: -1.1 }, { x: DOOR_X - 0.55, z: DOOR_Z - 0.03 }], 21.9);
  visitor.turn(21.7, EAST, 22.2);
  const at2 = (): [number, number, number] => [hole2.x + 0.022, hole2.y, hole2.z];
  play.guide(keys[1], { by: visitor, hand: 'right', from: 23.0, grip: TURN_GRIP, close: 0.75, fixed: { fingers: new THREE.Vector3(1, 0, 0), back: new THREE.Vector3(0, 0, 1) }, keys: [{ t: 23.35, at: at2() }, { t: 23.45, at: at2() }, { t: 24.1, at: at2(), turn: new THREE.Euler(-1.2, 0, 0) }] });
  play.ride(keys[1], door.leaf, 24.2);
  visitor.reach('right', door.grip, { start: 24.12, hold: 24.7, release: 25.65, end: 26.2 }, { grip: 0.8 });
  movedBy(door.leaf, { kind: 'hand', by: visitor.hands.right });
  play.drive((t) => void (door.leaf.position.z = -0.78 * during(t, 24.72, 25.6)));
  visitor.walk(26.0, [{ x: DOOR_X + 1.1, z: DOOR_Z + 0.04 }], 27.8);
  const withLock = riding(lock, box, 6.1, LOCK_AT);
  const withCard = riding(card, box, 7.1, [ON_LID, BOX_H, 0], EAST);

  markSubject(visitor.root);
  markSubject(card, [0]);
  markSubject(clerk.root, [0]);
  markSubject(box, [1, 2, 3]);
  markSubject(keys[0], [2]);
  markSubject(keys[1], [3, 4]);
  return h.scene(play, [h.anchor(DESK, 1.2, -0.2), h.anchor(DOOR_X, 1.9, -0.1)], (t) => {
    reader.lamp.visible = t > 2.7;
    withLock(t);
    withCard(t);
  });
}
