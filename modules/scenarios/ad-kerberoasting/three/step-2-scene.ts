import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { counterHall } from '@/components/three/kit/sets/counter-hall';
import { during } from '@/components/three/kit/stage';
import { markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { BOX_H, GREEN, Cast, LOCK_AT, LOCK_GRIP, LOOP, ORANGE, PACKET_AT, RELEASED, riding } from './cast';

const TOP = 0.99;
const EAST = Math.PI / 2;
/** Where the box stands when it has been pushed over to the visitor. */
const NEAR_X = -0.13;
/** The reader stands clear of the box, so both hands on the box stay in sight. */
const READER_Z = 0.34;
const ON_LID: [number, number, number] = [-0.088, BOX_H, 0];

/**
 * Step 2. The visitor lays an ordinary membership card on the reader. The lamp turns green, and that is the only check.
 * The clerk puts a sealed packet into the box, closes it, hangs on the padlock of the orange room and lets the visitor carry it away.
 */
export function buildServiceDeskScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const h = new Cast(materials);
  const { shop } = h;
  counterHall(h, { wall: 0xe6dcc8 });
  const box = h.put(h.lockBox(), 0.0, TOP, -0.2);
  const lock = h.put(h.lock(), 0.17, TOP, -0.52);
  box.packet.position.set(0.2, 0, 0.29);
  box.swing(0.55);
  const reader = h.put(h.reader(), -0.2, TOP, READER_Z);

  // Behind the clerk hang the keys of all rooms, each under its sign.
  const board = h.put(shop.group('key board'), 0.55, 1.3, -2.31);
  shop.box(board, 'key board plate', [0.86, 0.56, 0.02], 0x7a5230, [0, 0, 0]);
  for (const [i, c] of [0x3b82c4, ORANGE, GREEN].entries()) {
    h.put(h.sign(0.13, c), -0.27 + i * 0.27, 0.44, 0.02, 0, board);
    shop.bar(board, 'key hook', [-0.27 + i * 0.27, 0.31, 0.02], [-0.27 + i * 0.27, 0.31, 0.05], 0.006, 0xd5dde6, { ink: 0 });
    const k = h.put(h.bigKey([1, 3, 2]), -0.27 + i * 0.27, 0.224, 0.036, 0, board);
    k.rotation.z = -EAST;
  }

  const visitor = h.visitor({ x: -2.3, z: -0.2, heading: EAST });
  const clerk = h.clerk({ x: 0.57, z: -0.2, heading: -EAST });
  const card = h.put(h.memberCard(), -1.95, 1.1, -0.05);
  const play = new Choreography().add(visitor, clerk);

  // 1. Only the card is checked.
  visitor.walk(0.1, [{ x: -0.53, z: -0.17 }], 1.9);
  play.carry(card, { by: visitor, hands: 'right', from: -1, to: 3.0, hold: [-0.14, 1.1, 0.36], place: { x: -0.2, y: TOP + reader.top, z: READER_Z, heading: 0 } });
  clerk.lookAt(0.2, visitor.bones.head, 2.2);
  clerk.lookAt(2.2, card, 3.0);
  // The packet goes into the open box. `packet` moves in the space of the box, which stands still here.
  play.guide(box.packet, { by: clerk, hand: 'left', from: 3.3, grip: LOOP, close: 0.75, approach: new THREE.Vector3(-0.45, -0.85, 0).normalize(), keys: [{ t: 3.75, at: [0.12, 0.25, 0.12] }, { t: 4.1, at: [PACKET_AT[0], 0.19, 0] }, { t: 4.5, at: PACKET_AT }] });
  // 2. The lid is closed, and the padlock of the orange room is put on.
  play.guide(box.lid, { by: clerk, hand: 'left', from: 5.2, grip: box.edge.position, close: 0.5, grasp: 'pinch', keys: [{ t: 6.0, at: box.lid.position.toArray(), turn: new THREE.Euler(0, 0, 0) }] });
  play.drive((t) => lock.open(Math.max(0, RELEASED + (1 - RELEASED) * during(t, 6.9, 7.3) - during(t, 8.0, 8.4))));
  const goal = new THREE.Vector3(...LOCK_AT).add(box.position);
  play.guide(lock, { by: clerk, hand: 'right', from: 6.6, grip: LOCK_GRIP, close: 0.45, keys: [{ t: 7.2, at: [goal.x + 0.05, goal.y + 0.13, goal.z - 0.1] }, { t: 7.8, at: [goal.x, goal.y, goal.z] }, { t: 8.45, at: [goal.x, goal.y, goal.z] }] });
  visitor.lookAt(4.6, lock, 8.6);
  // She pushes it over the counter to him.
  play.guide(box, { by: clerk, hand: 'left', from: 8.8, grip: new THREE.Vector3(0.155, 0.1, 0.07), grasp: 'open', close: 0.12, approach: new THREE.Vector3(-0.75, -0.45, -0.1).normalize(), keys: [{ t: 9.35, at: [NEAR_X, TOP, -0.2] }] });
  // 3. The visitor takes the box and leaves. Nobody asked what it is for.
  play.guide(card, { by: visitor, hand: 'right', from: 9.5, grip: new THREE.Vector3(-0.045, 0.003, 0), close: 0.6, keys: [{ t: 10.0, at: [-0.18, TOP + 0.27, 0.12], turn: new THREE.Euler(0, 0, 0) }, { t: 10.5, at: [NEAR_X + ON_LID[0], TOP + ON_LID[1], box.position.z], turn: new THREE.Euler(0, EAST, 0) }] });
  // The hands are placed by the size of the box, so it is measured the way it is carried: closed, with the packet inside.
  const apart = box.packet.position.clone();
  box.packet.position.set(...PACKET_AT);
  box.swing(0);
  play.carry(box, { by: visitor, hands: 'both', from: 11.3, to: 40 });
  box.packet.position.copy(apart);
  box.swing(0.55);
  visitor.turn(12.1, -EAST, 13.0);
  visitor.walk(12.9, [{ x: -1.6, z: -0.12 }], 14.5);
  clerk.lookAt(8.8, box, 11.6);
  const withCard = riding(card, box, 10.6, ON_LID, EAST);
  const withLock = riding(lock, box, 8.5, LOCK_AT);

  markSubject(visitor.root, [0, 2]);
  markSubject(card, [0]);
  markSubject(clerk.root, [1]);
  markSubject(box);
  markSubject(lock, [1]);
  return h.scene(play, [h.anchor(-0.22, 1.12, READER_Z), h.anchor(0.12, 1.25, -0.2)], (t) => {
    reader.lamp.visible = t > 3.0;
    withCard(t);
    withLock(t);
  });
}
