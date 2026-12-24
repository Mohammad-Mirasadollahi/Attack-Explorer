import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { markEffect, markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { Cast, during } from './cast';

const TOP = 0.98;
const FRONT = -2.2;
const BACK = 1.9;
const DOOR = -0.55;
const WEST = -Math.PI / 2;

/**
 * Overview. The whole house in one cut: street on the left, office in the middle, yard on the right.
 * A note comes in through the window, the clerk stops copying and makes a call,
 * opens the back door from the inside, and a second stranger puts a device into the servers.
 */
export function buildOverviewScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  c.put(shop.floor(5.4, 4.2, 0x7d8794, 1.4), FRONT - 2.7, 0, 0);
  c.put(shop.floor(BACK - FRONT, 4.2, 0xc3a27c, 0.8), (FRONT + BACK) / 2, 0, 0);
  c.put(shop.floor(6.0, 4.2, 0x6b7280, 2.0), BACK + 3.0, 0, 0);
  c.put(shop.wall(5.4, 3.7, 0x9c5a45), FRONT - 2.7, 0, -2.1);
  c.put(shop.wall(BACK - FRONT, 3.7, 0xe4dcc9), (FRONT + BACK) / 2, 0, -2.1);
  c.put(shop.wall(6.0, 3.7, 0x9c5a45), BACK + 3.0, 0, -2.1);
  c.put(c.along(shop.wall(2.0, 3.7, 0xd8cfba, [{ at: -0.3, width: 1.0, height: 2.05, sill: 1.0 }])), FRONT, 0, -1.05, Math.PI / 2);
  c.put(c.along(shop.wall(2.1, 3.7, 0xd8cfba, [{ at: -0.5, width: 0.98, height: 2.12 }])), BACK, 0, -1.05, Math.PI / 2);
  c.nearWall(15.5, 2.8, 0.15, 2.15, 0xe4dcc9);

  // Office furniture.
  const counter = c.put(shop.group('counter'), -1.89, 0, -0.35);
  shop.box(counter, 'counter top', [0.44, 0.045, 2.2], 0x9a6a3f, [0, TOP - 0.045, 0]);
  for (const z of [-1, 0, 1]) shop.box(counter, 'counter side', [0.38, TOP - 0.05, 0.05], 0xb1845a, [0, 0, z * 1.05]);
  shop.box(counter, 'counter back', [0.03, TOP - 0.05, 2.1], 0xc7986a, [-0.17, 0, 0]);
  c.put(shop.shelf(1.5, 0.36, [0.12, 0.62, 1.12, 1.62], 0x6b4f36), -0.75, 0, -1.8);
  c.put(c.files(15, [0x2f5d8a, 0x3f7f6b, 0x8a6d3b]), -0.75, 0.62, -1.8);
  c.put(c.files(11, [0x8a6d3b, 0x2f5d8a]), -0.9, 1.12, -1.8);
  c.put(c.files(13, [0x3f7f6b, 0x64748b]), -0.8, 1.62, -1.8);

  const log = c.logbook(9, 5);
  const line = c.layBook(log, -1.89, TOP, -0.22, Math.PI / 2);
  const phone = c.telephone(undefined, -1);
  c.put(phone.base, -1.89, TOP, 0.34, Math.PI / 2);
  const cradle = new THREE.Vector3(-0.055, 0.1, 0).add(phone.base.position);
  c.put(phone.handset, cradle.x, cradle.y, cradle.z, WEST);
  const { pen, grip, flat, up } = c.pen();
  // The pen lies on the full page of the book until the clerk needs it.
  const lying = new THREE.Euler(flat.x, flat.y + WEST, flat.z, 'YXZ');
  c.put(pen, -1.96, TOP + 0.0425, -0.13).rotation.copy(lying);
  const writing = new THREE.Euler(up.x, up.y + WEST, up.z, 'YXZ');

  // Rack with its flank to the viewer.
  const facing = WEST + 0.42;
  const rack = c.put(shop.rack(1.8, 0x4b5a70), 1.12, 0, -1.55, facing);
  const inRack = (p: THREE.Vector3) => p.applyAxisAngle(new THREE.Vector3(0, 1, 0), facing).add(rack.position);
  const lamps: THREE.Mesh[] = [];
  for (const n of [0, 2, 4, 6, 14]) {
    const s = shop.server(0x475569, 0x22c55e, 2);
    const p = inRack(rack.slot(n));
    c.put(s, p.x, p.y, p.z, facing);
    lamps.push(markEffect(shop.put(s, 'red server lamp', new THREE.SphereGeometry(0.024, 12, 8), 0xff0a1e, [0.19, 0.042, 0.006], { ink: 0, glow: 0.9 }), 'The lamp when the server is under foreign control.'));
  }
  const slot = rack.slot(8.6);
  shop.box(rack, 'rack shelf', [0.47, 0.012, 0.5], 0x64748b, [0, slot.y - 0.012, 0.13], { ink: 0.003 });
  const goal = inRack(new THREE.Vector3(0, slot.y, 0.27));
  const front = inRack(new THREE.Vector3(0, 0, 0.8));

  const door = c.slidingDoor(BACK, DOOR, -1);
  const van = c.put(shop.van(0xe5e7eb, 0xd11f3a), 5.52, 0, -0.6, Math.PI / 2);
  van.open(1);
  // The far door stands out behind the van, the near one is folded back along its side.
  van.doors[1].rotation.y = -1.9;
  const device = c.put(c.device(), 3.27, van.deck, -0.6, WEST);

  const stranger = c.stranger({ x: -2.6, z: -0.93, heading: Math.PI / 2 });
  const clerk = c.clerk({ x: -1.44, z: -0.06, heading: WEST });
  const second = c.stranger({ x: 2.5, z: 0.45, heading: 1.0 });
  second.root.name = 'second stranger';
  const mobile = c.put(c.mobile(), 2.6, 1.04, 0.7);
  // The screen looks at the person who reads it.
  mobile.rotation.set(-0.6, 1.0 + Math.PI, 0, 'YXZ');
  const note = c.put(c.note('order'), -2.3, 1.2, -0.8, Math.PI / 2);
  const play = new Choreography().add(stranger, clerk, second);

  // 1. A note comes in through the window.
  play.guide(note, { by: stranger, hand: 'right', from: -1, grip: new THREE.Vector3(0.03, 0.004, -0.115), close: 0.6, keys: [{ t: 1.0, at: [-2.3, 1.2, -0.8] }, { t: 2.2, at: [-2.02, TOP + 0.08, -0.8] }, { t: 2.6, at: [-2.0, TOP, -0.8] }] });
  stranger.lookAt(0, clerk.bones.head, 3.0);
  clerk.lookAt(1.2, note, 4.6);
  stranger.turn(2.8, WEST, 3.5);
  stranger.walk(3.4, [{ x: -6.6, z: -0.5 }], 6.8);
  // 2. The clerk starts to copy and stops in the middle of the line.
  play.guide(pen, { by: clerk, hand: 'right', from: 4.3, grip, close: 0.8, keys: [{ t: 4.6, at: [-1.92, TOP + 0.13, -0.2], turn: writing }, { t: 5.1, at: line(5, 0) }, { t: 6.3, at: line(5, 0.45) }, { t: 7.5, at: line(5, 0.45) }, { t: 7.95, at: [-1.92, TOP + 0.13, -0.2], turn: lying }, { t: 8.25, at: [-1.96, TOP + 0.0425, -0.13] }] });
  clerk.lookAt(5.6, note, 7.2);
  clerk.lookAt(7.3, phone.base, 9.6);
  // 3. The call.
  play.guide(phone.handset, {
    by: clerk, hand: 'left', from: 9.0, grip: new THREE.Vector3(0.026, 0.035, 0), close: 0.85,
    keys: [{ t: 9.4, at: [cradle.x + 0.02, cradle.y + 0.14, cradle.z] }, ],
  });
  play.call(phone.handset, {
    by: clerk, hand: 'left', kind: 'handset', from: 9.4, up: 10.3, until: 12.7, grip: new THREE.Vector3(0.026, 0.035, 0),
    back: [{ t: 13.3, at: [cradle.x, cradle.y + 0.1, cradle.z], turn: new THREE.Euler(0, WEST, 0) }, { t: 13.55, at: [cradle.x, cradle.y, cradle.z] }],
  });
  // While speaking, the clerk turns away from the window.
  clerk.turn(9.7, WEST + 0.5, 10.6);
  clerk.turn(12.6, WEST, 13.2);
  clerk.turn(13.5, 1.85, 14.3);
  // 4. The back door is opened from the inside.
  clerk.walk(14.2, [{ x: -0.6, z: -0.3 }, { x: 1.4, z: DOOR - 0.23 }], 16.5);
  clerk.turn(16.3, Math.PI / 2, 16.6);
  clerk.reach('right', door.grip, { start: 16.4, hold: 16.95, release: 17.95, end: 18.5 }, { grip: 0.8 });
  movedBy(door.leaf, { kind: 'hand', by: clerk.hands.right });
  play.drive((t) => void (door.leaf.position.z = -0.85 * during(t, 17.0, 17.9)));
  // The second stranger answers, puts the mobile phone into the van and takes the device.
  second.walk(8.9, [{ x: 2.84, z: -0.6 }], 10.1);
  second.turn(10.0, Math.PI / 2 - 1.1, 10.7);
  play.carry(mobile, { by: second, hands: 'right', from: -1, to: 10.6, hold: [-0.12, 1.12, 0.3], palm: true, grips: { right: new THREE.Vector3(0, 0.03, -0.006) } });
  play.call(mobile, {
    by: second, hand: 'right', kind: 'mobile', from: 10.6, up: 11.4, until: 13.3, grip: new THREE.Vector3(0, 0.03, -0.006),
    back: [{ t: 14.1, at: [3.22, van.deck + 0.05, -0.3], turn: new THREE.Euler(-Math.PI / 2, 0, 0) }, { t: 14.3, at: [3.22, van.deck + 0.006, -0.3] }],
  });
  second.turn(13.3, Math.PI / 2, 14.0);
  second.crouch(13.4, 14.1, 14.3, 14.9, 0.8);
  play.carry(device, { by: second, hands: 'both', from: 15.1, to: 22.4, place: { x: goal.x, y: goal.y, z: goal.z, heading: facing } });
  second.turn(16.1, WEST, 17.0);
  // 5. The second stranger puts the device into the servers.
  clerk.walk(18.1, [{ x: 0.6, z: -0.1 }, { x: -0.3, z: -0.75 }], 19.7);
  clerk.turn(19.7, Math.PI - 0.9, 20.4);
  second.walk(18.7, [{ x: 1.5, z: DOOR + 0.08 }, { x: 0.75, z: -0.72 }, { x: front.x, z: front.z }], 21.0);
  second.turn(20.9, facing + Math.PI, 21.4);
  clerk.lookAt(20.0, second.bones.head, 24.5);

  markSubject(stranger.root, [0]);
  markSubject(note, [0]);
  markSubject(clerk.root, [1, 2, 3]);
  markSubject(log.book, [1]);
  markSubject(phone.base, [2]);
  markSubject(door.leaf, [3]);
  markSubject(second.root, [2, 4]);
  markSubject(device, [4]);
  return c.scene(play, [c.anchor(-1.89, 1.15, -0.2), c.anchor(1.12, 2.0, -1.5)], (t) => {
    log.write(5, 0.45 * during(t, 5.1, 6.3));
    lamps.forEach((l, i) => (l.visible = t > 22.5 + i * 0.12));
    phone.cord();
  });
}
