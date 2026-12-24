import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { gatehouse } from '@/components/three/kit/sets/gatehouse';
import { during } from '@/components/three/kit/stage';
import { markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { Cast, TURN_GRIP } from './cast';

const EAST = Math.PI / 2;

/**
 * Step 4. The found key opens the real door with the orange sign. The guard sees a key that fits, nods, greets and returns to his screen.
 * Inside, the visitor puts a red device on the table, and its lamp starts to shine.
 */
export function buildRealDoorScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const h = new Cast(materials);
  const { shop } = h;
  const set = gatehouse(h, { wall: 0xc6d0d8, inside: 0xe2d3bd });
  const { leaf, grip } = set.door;
  // The thin posts of the frame would draw one pointed line on the back wall.
  h.root.traverse((o) => void (o.name === 'door frame' && (o.castShadow = false)));
  const tip = h.doorLock(leaf);
  // Edge-on to the light its shadow would be a stray line on the back wall.
  h.open(h.put(h.sign(0.3), -0.026, 0.9, -0.12, -EAST, leaf));
  h.doorSign(0.6, 2.38, 0.1);
  const rail = set.door.leaf.parent!;
  const hole = tip.clone().add(rail.position);

  // The room behind: ledgers of the finance office and its machine.
  const rack = h.put(shop.rack(1.5, 0x44546a), 4.25, 0, -1.85);
  for (const n of [1, 4, 7, 10]) {
    const p = rack.slot(n);
    h.put(shop.server(0x52647a), p.x + 4.25, p.y, p.z - 1.85);
  }
  const screen = h.put(shop.monitor(0x7a4a10, 0.44), 3.12, 0.82, -0.66, 0.15);
  screen.name = 'finance screen';

  const guard = h.person({ name: 'guard', hair: 'short', hairColor: 0x6b7280, skin: 0xc98f68, top: 'shirt', topColor: 0x24486b, trousers: 0x1f2937, headwear: 'cap', headwearColor: 0x16324a, shoes: 0x111827 }, { x: -1.4, z: -1.9, heading: 0 });
  const visitor = h.visitor({ x: -3.7, z: 0.14, heading: EAST });
  const key = h.put(h.bigKey([2, 0, 3], 0xe0a92c), -3.3, 1.15, 0.3);
  const device = h.put(shop.group('red device'), -3.4, 1.05, 0.3);
  shop.box(device, 'device case', [0.2, 0.07, 0.14], 0xc81e3a, [0, 0, 0], { bevel: 0.01 });
  shop.box(device, 'device grille', [0.1, 0.004, 0.08], 0x7f1125, [-0.03, 0.07, 0], { bevel: 0, ink: 0 });
  shop.bar(device, 'device aerial', [0.0, 0.06, 0.055], [0.0, 0.16, 0.055], 0.005, 0x1f2937, { ink: 0 });
  const lamp = h.pilotLamp(device, 'device lamp', [0.065, 0.07, 0.035], 0xff3b30, 0x4c0b14);
  const play = new Choreography().add(guard, visitor);

  const rest = { grip: 0.1, approach: new THREE.Vector3(0.05, -0.22, 0.97), back: new THREE.Vector3(0, 1, 0.2), watch: false, bend: false };
  guard.reach('left', h.anchor(-1.22, 0.962, -1.54), { start: -2, hold: -1, release: 60, end: 61 }, rest);
  const right = h.anchor(-1.58, 0.962, -1.54);
  guard.reach('right', right, { start: -2, hold: -1, release: 4.3, end: 4.9 }, rest);
  // A short greeting with the open hand, two nods, and back to the work.
  guard.reach('right', h.anchor(-1.66, 1.42, -1.58), { start: 4.3, hold: 4.9, release: 5.5, end: 6.2 }, { grip: 0.08, approach: new THREE.Vector3(0.15, 1, 0.1).normalize(), back: new THREE.Vector3(-0.3, 0, -1), watch: false, bend: false });
  guard.reach('right', right, { start: 5.5, hold: 6.2, release: 60, end: 61 }, rest);
  // 1. To the door with the orange sign. The scene begins in the middle of the walk.
  visitor.walk(-1, [{ x: 0.05, z: -0.44 }], 2.9);
  const seen = h.anchor(0, 1.6, 0);
  play.drive((t) => {
    const { p } = visitor.placeAt(t);
    const nod = Math.sin(Math.PI * during(t, 4.6, 5.0)) + 0.8 * Math.sin(Math.PI * during(t, 5.05, 5.45));
    seen.position.set(p.x, 1.6 - nod * 1.1, p.z);
  });
  guard.lookAt(0.3, seen, 6.3);
  // The key is in the far hand, so the device in the near one stays in sight.
  play.carry(device, { by: visitor, hands: 'right', from: -3, to: 13.2, hold: [-0.22, 1.06, 0.1], place: { x: 2.72, y: 0.82, z: -0.76 } });
  play.carry(key, { by: visitor, hands: 'left', from: -3, to: 3.4, hold: [0.13, 1.2, 0.33], grips: { left: TURN_GRIP }, place: { x: hole.x - 0.08, y: hole.y, z: hole.z, heading: 0 } });
  // 2. The key fits, and the door slides open.
  const along = { fingers: new THREE.Vector3(1, 0, 0), back: new THREE.Vector3(0, 0, -1) };
  play.guide(key, { by: visitor, hand: 'left', from: 3.5, grip: TURN_GRIP, close: 0.75, fixed: along, keys: [{ t: 3.9, at: [hole.x + 0.022, hole.y, hole.z] }, { t: 4.1, at: [hole.x + 0.022, hole.y, hole.z] }, { t: 4.9, at: [hole.x + 0.022, hole.y, hole.z], turn: new THREE.Euler(1.2, 0, 0) }] });
  play.ride(key, leaf, 5.0);
  // He takes the handle near its upper end, so he need not bend.
  const upper = h.put(new THREE.Group(), grip.position.x, 1.17, grip.position.z, 0, leaf);
  visitor.reach('left', upper, { start: 4.95, hold: 5.6, release: 6.85, end: 7.4 }, { grip: 0.8 });
  movedBy(leaf, { kind: 'hand', by: visitor.hands.left });
  play.drive((t) => void (leaf.position.z = -0.75 * during(t, 5.75, 6.8)));
  guard.lookAt(6.5, h.anchor(-1.9, 1.05, -1.4), 60);
  // 3. Inside: a foreign device begins to work.
  visitor.walk(7.6, [{ x: 0.9, z: -0.58 }, { x: 1.55, z: -1.14 }, { x: 2.72, z: -1.14 }], 11.6);
  visitor.turn(11.4, 0, 12.2);
  // He presses the switch, and the lamp answers. He goes on looking at it.
  visitor.reach('left', h.anchor(2.785, 0.9, -0.725), { start: 13.3, hold: 13.9, release: 14.15, end: 14.8 }, { grip: 0.45, approach: 'above' });
  visitor.lookAt(12.4, h.anchor(2.76, 0.88, -0.72), 60);

  markSubject(visitor.root);
  markSubject(key, [1]);
  markSubject(leaf, [1]);
  markSubject(device, [2]);
  return h.scene(play, [h.anchor(0.5, 1.6, -0.26), h.anchor(2.72, 1.05, -0.76)], (t) => void (lamp.visible = t > 14.05));
}
