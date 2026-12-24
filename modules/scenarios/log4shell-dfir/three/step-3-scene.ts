import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { markEffect, markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { Cast, RED, during } from './cast';

const WALL = 0.1;
const DOOR = -1.1;
const BENCH = { x: 1.95, z: -0.62, top: 0.72 };

/** Red carton that the stranger brings. Its lid is hinged on the left, seen from the front. */
function delivery(c: Cast) {
  const g = c.shop.group('red box');
  const [w, h, d] = [0.46, 0.3, 0.36];
  c.shop.box(g, 'box bottom', [w, 0.02, d], RED, [0, 0, 0], { bevel: 0.004 });
  for (const x of [-1, 1]) c.shop.box(g, 'box side', [0.02, h, d], RED, [x * (w / 2 - 0.01), 0, 0], { bevel: 0.004 });
  for (const z of [-1, 1]) c.shop.box(g, 'box wall', [w, h, 0.02], RED, [0, 0, z * (d / 2 - 0.01)], { bevel: 0.004 });
  const lid = c.shop.group('box lid');
  lid.position.set(-w / 2 + 0.01, h, 0);
  c.shop.box(lid, 'lid board', [w + 0.012, 0.018, d + 0.012], 0xb3162f, [w / 2 - 0.01, 0, 0], { bevel: 0.004 });
  for (const z of [-0.1, 0.1]) c.shop.bar(g, 'box hinge', [-w / 2 - 0.002, h + 0.002, z - 0.03], [-w / 2 - 0.002, h + 0.002, z + 0.03], 0.011, 0x5b0f1d, { ink: 0.002 });
  g.add(lid);
  return { g, lid, hold: { grip: new THREE.Vector3(w - 0.004, 0.009, -0.03), fixed: { fingers: new THREE.Vector3(0, 1, 0), back: new THREE.Vector3(1, 0, 0) } } };
}

/**
 * Step 3. Yard and server room side by side, with the wall between them cut open.
 * The call ends. The stranger brings a red box, the clerk opens the back door from the inside,
 * unpacks the device and puts it into the rack. The camera in the corner records all of it.
 */
export function buildStep3Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  c.put(shop.floor(8.6, 6.2, 0x6b7280, 2.1), WALL - 4.3, 0, -0.3);
  c.put(shop.floor(5.0, 6.2, 0xdfe5ea, 0.7), WALL + 2.5, 0, -0.3);
  c.put(shop.wall(8.6, 3.0, 0x9c5a45), WALL - 4.3, 0, -3.3);
  c.put(shop.wall(5.0, 3.0, 0xc9d8dc), WALL + 2.5, 0, -3.3);
  c.put(c.along(c.open(shop.wall(4.4, 3.0, 0xb7c7cc))), WALL + 5.0, 0, -1.1, Math.PI / 2);
  // Side wall with the back door. It ends in front of the door so the viewer sees both sides.
  c.put(c.along(shop.wall(2.9, 3.0, 0xb7c7cc, [{ at: -0.75, width: 0.98, height: 2.12 }])), WALL, 0, -1.85, Math.PI / 2);
  c.nearWall(13.6, 3.0, -1.7, 2.7, 0xc9d8dc);
  const door = c.slidingDoor(WALL, DOOR, 1);
  shop.box(c.put(shop.group('door mat'), WALL - 0.72, 0, DOOR), 'mat', [0.7, 0.026, 0.95], 0x9a8a72, [0, 0, 0], { bevel: 0.008, ink: 0.004 });
  shop.box(c.root, 'mat field', [0.56, 0.006, 0.81], 0x7b6c58, [WALL - 0.72, 0.024, DOOR], { bevel: 0.002, ink: 0.003 });

  const van = c.put(shop.van(0xe5e7eb, RED), -5.05, 0, -1.25, -Math.PI / 2);
  van.open(1);
  // The far door stands out behind the van, the near one is folded back along its side.
  van.doors[0].rotation.y = 1.9;
  const box = delivery(c);
  c.put(box.g, -2.86, van.deck, -1.25, Math.PI);

  c.put(shop.desk(1.05, 0.62, 0xd9dee4, 0x475569, 0.86), 1.27, 0, -2.86).name = 'phone table';
  const phone = c.telephone();
  c.put(phone.base, 1.02, 0.86, -2.82);
  const cradle = phone.cradle.clone().add(phone.base.position);
  c.put(phone.handset, cradle.x, cradle.y, cradle.z);
  c.put(shop.desk(1.05, 0.62, 0xd9dee4, 0x475569, BENCH.top), BENCH.x + 0.14, 0, BENCH.z).name = 'work bench';

  // The rack shows its front to the room and its flank to the viewer.
  const facing = -Math.PI / 2 + 0.42;
  const rack = c.put(shop.rack(1.9, 0x4b5a70), 3.95, 0, -1.75, facing);
  const inRack = (p: THREE.Vector3) => p.applyAxisAngle(new THREE.Vector3(0, 1, 0), facing).add(rack.position);
  const lamps: THREE.Mesh[] = [];
  for (const n of [0, 2, 4, 6, 14, 16]) {
    const s = shop.server(0x475569, 0x22c55e, 2);
    const p = inRack(rack.slot(n));
    c.put(s, p.x, p.y, p.z, facing);
    lamps.push(markEffect(shop.put(s, 'red server lamp', new THREE.SphereGeometry(0.02, 12, 8), 0xff0a1e, [0.19, 0.042, 0.006], { ink: 0, glow: 0.9 }), 'The lamp when the server is under foreign control.'));
  }
  const slot = rack.slot(8.6);
  shop.box(rack, 'rack shelf', [0.47, 0.012, 0.5], 0x64748b, [0, slot.y - 0.012, 0.13], { ink: 0.003 });
  const goal = inRack(new THREE.Vector3(0, slot.y, 0.27));
  const front = inRack(new THREE.Vector3(0, 0, 0.27 + 0.53));
  const found = c.device();

  // Camera on the back wall, with a recording lamp.
  const eye = c.put(shop.group('security camera'), 2.75, 2.2, -3.2, -0.2);
  shop.box(eye, 'camera foot', [0.2, 0.3, 0.05], 0x94a3b8, [0, -0.14, -0.02]);
  shop.bar(eye, 'camera arm', [0, 0.07, 0], [0, 0.05, 0.1], 0.026, 0xe2e8f0, { ink: 0.002 });
  const head = shop.box(eye, 'camera body', [0.15, 0.13, 0.2], 0xf8fafc, [0, -0.05, 0.14]);
  head.rotation.x = 0.35;
  shop.bar(head, 'camera lens', [0, 0, 0.09], [0, 0, 0.125], 0.045, 0x0f172a, { ink: 0.002 });
  const rec = markEffect(shop.put(head, 'recording lamp', new THREE.SphereGeometry(0.022, 12, 8), 0xff0a1e, [0.052, 0.03, 0.103], { ink: 0, glow: 0.9 }), 'The lamp while the camera records an alarm.');
  c.open(head);

  const clerk = c.clerk({ x: 0.92, z: -2.3, heading: Math.PI });
  const stranger = c.stranger({ x: -2.42, z: -1.25, heading: -Math.PI / 2 + 1.0 });
  const play = new Choreography().add(clerk, stranger);

  // Phase 1: the clerk hangs up. The stranger takes the red box out of the van.
  play.call(phone.handset, {
    by: clerk, hand: 'right', kind: 'handset', from: -1, up: -1, until: 0.9, grip: new THREE.Vector3(0.026, 0.035, 0),
    back: [{ t: 1.7, at: [cradle.x, cradle.y + 0.1, cradle.z], turn: new THREE.Euler() }, { t: 2.0, at: [cradle.x, cradle.y, cradle.z] }],
  });
  stranger.turn(0.9, -Math.PI / 2, 1.8);
  play.carry(box.g, { by: stranger, hands: 'both', from: 2.8, to: 10.9, place: { x: BENCH.x, y: BENCH.top + 0.002, z: BENCH.z, heading: 0 } });
  stranger.turn(4.2, Math.PI / 2, 5.3);
  stranger.walk(5.2, [{ x: -0.95, z: DOOR }], 6.6);
  stranger.walk(8.6, [{ x: 0.5, z: DOOR + 0.08 }, { x: BENCH.x - 0.55, z: BENCH.z }], 10.2);
  stranger.turn(9.95, Math.PI / 2, 10.3);

  // Phase 2: the clerk slides the back door open from the inside.
  clerk.turn(2.1, -1.0, 2.9);
  clerk.walk(2.85, [{ x: 0.75, z: -1.9 }, { x: 0.62, z: DOOR - 0.23 }], 4.6);
  clerk.turn(4.5, -Math.PI / 2, 5.1);
  clerk.reach('left', door.grip, { start: 5.2, hold: 5.9, release: 7.5, end: 8.1 }, { grip: 0.8 });
  movedBy(door.leaf, { kind: 'hand', by: clerk.hands.left });
  play.drive((t) => void (door.leaf.position.z = -0.85 * during(t, 6.0, 7.4)));

  // Phase 3: the clerk unpacks the device and puts it into the rack.
  clerk.turn(7.45, Math.PI / 2, 8.05);
  clerk.walk(7.95, [{ x: 1.0, z: -1.7 }, { x: BENCH.x + 0.12, z: BENCH.z - 0.53 }], 9.5);
  clerk.turn(9.4, 0, 10.0);
  play.guide(box.lid, { by: clerk, hand: 'right', from: 11.5, ...box.hold, close: 0.55, keys: [{ t: 12.3, at: box.lid.position.toArray(), turn: new THREE.Euler(0, 0, 1.72) }] });
  // Its direction in the box is the one that brings its front to the room once it stands in the rack.
  const packed = new THREE.Vector3(BENCH.x, BENCH.top + 0.024, BENCH.z);
  c.put(found, packed.x, packed.y, packed.z, Math.PI);
  play.carry(found, { by: clerk, hands: 'both', from: 12.95, to: 16.6, lift: 0.9, place: { x: goal.x, y: goal.y, z: goal.z, heading: facing } });
  clerk.turn(13.75, Math.PI / 2, 14.25);
  clerk.walk(14.1, [{ x: BENCH.x + 0.75, z: BENCH.z - 0.62 }, { x: front.x, z: front.z }], 15.6);
  clerk.turn(15.4, facing + Math.PI, 15.8);
  stranger.lookAt(11.4, found, 17.9);

  markSubject(clerk.root, [0, 1, 2]);
  markSubject(box.g, [0, 1]);
  markSubject(found, [2]);
  return c.scene(play, [c.anchor(0.2, 2.45, DOOR), c.anchor(3.9, 2.1, -1.75)], (t) => {
    // Until it is unpacked, the closed box hides the device.
    found.visible = t > 11.5;
    lamps.forEach((l, i) => (l.visible = t > 16.7 + i * 0.12));
    rec.visible = t > 6.0;
    phone.cord();
  });
}
