import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { markEffect, markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { Cast, GREEN, RED, during } from './cast';

const TOP = 0.92;
/** Where the engineer stands while changing the books. */
const POST = { x: -0.08, z: -0.83 };

/** Thick rule book. The cover shows what to do with a note: dial, or write. */
function ruleBook(c: Cast, kind: 'dial' | 'write'): THREE.Group {
  const color = kind === 'dial' ? RED : GREEN;
  const g = c.shop.group(kind === 'dial' ? 'red rule book' : 'green rule book');
  c.shop.box(g, 'rule book pages', [0.27, 0.05, 0.35], 0xfffbeb, [0.006, 0.008, 0], { bevel: 0.003, ink: 0 });
  for (const y of [0, 0.057]) c.shop.box(g, 'rule book cover', [0.3, 0.01, 0.38], color, [0, y, 0], { bevel: 0.003 });
  c.shop.box(g, 'rule book spine', [0.012, 0.066, 0.38], color, [-0.148, 0, 0], { bevel: 0.003, ink: 0.003 });
  c.shop.box(g, 'cover label', [0.21, 0.002, 0.2], 0xfffdf5, [0.005, 0.067, 0], { bevel: 0, ink: 0 });
  if (kind === 'dial') c.handsetSign(g, 0.17, 0.069);
  else {
    for (const [z, w] of [[-0.05, 0.15], [-0.015, 0.15], [0.02, 0.09]]) c.shop.box(g, 'label line', [w, 0.002, 0.012], 0x1e3a8a, [-0.07 + w / 2, 0.069, z], { ink: 0, bevel: 0 });
    c.shop.box(g, 'label pen', [0.1, 0.004, 0.016], 0x111827, [0.055, 0.069, 0.055], { ink: 0, bevel: 0 }).rotation.y = 0.8;
  }
  return g;
}

/**
 * Step 4. The engineer pulls the plug of the outside line and closes the cabinet,
 * then replaces the red rule book by a green one. The same red note arrives again:
 * now it is only copied, the telephone stays silent, and the stranger outside gives up.
 */
export function buildStep4Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  c.put(shop.floor(13, 4.6, 0xa7b39a, 0.8), 0.1, 0, 0.3);
  c.put(shop.floor(20, 3.2, 0x7d8794, 1.6), 0.1, 0, -3.6);
  c.put(shop.wall(13, 2.7, 0xd9e3d4, [{ at: 1.95, width: 1.6, height: 2.1, sill: 0.95 }]), 0.1, 0, -1.7);
  c.put(shop.wall(20, 4.6, 0xa8674f), 0.1, 0, -5.1);
  c.street(0.1, -5.1);
  c.nearWall(13, 2.7, 0.1, 2.5, 0xd9e3d4);

  // Line cabinet on the wall: socket, plug, hook, door.
  const cab = c.put(shop.group('line cabinet'), -1.75, 1.0, -1.52);
  shop.box(cab, 'cabinet back', [0.62, 0.74, 0.02], 0x94a3b8, [0, 0, -0.1]);
  for (const x of [-1, 1]) shop.box(cab, 'cabinet side', [0.02, 0.74, 0.2], 0xcbd5e1, [x * 0.3, 0, 0]);
  for (const y of [0, 0.72]) shop.box(cab, 'cabinet board', [0.62, 0.02, 0.2], 0xcbd5e1, [0, y, 0]);
  shop.box(cab, 'socket', [0.13, 0.13, 0.05], 0x1f2937, [-0.07, 0.44, -0.07], { bevel: 0.01 });
  for (const i of [0, 1, 2]) shop.bar(cab, 'inner cable', [0.12 + i * 0.05, 0.02, -0.06], [0.12 + i * 0.05, 0.7, -0.06], 0.012, [0x2563eb, 0xf59e0b, 0x64748b][i], { ink: 0 });
  shop.box(cab, 'plug rest', [0.16, 0.02, 0.17], 0x64748b, [-0.13, 0.12, -0.005], { bevel: 0.004, ink: 0.003 });
  const door = shop.group('cabinet door');
  door.position.set(-0.3, 0, 0.11);
  cab.add(door);
  shop.box(door, 'door plate', [0.6, 0.74, 0.02], 0xe2e8f0, [0.3, 0, 0]);
  shop.box(door, 'door stripe', [0.44, 0.1, 0.006], GREEN, [0.3, 0.32, 0.012], { ink: 0, bevel: 0.002 });
  shop.bar(door, 'cabinet knob', [0.53, 0.37, 0.01], [0.53, 0.37, 0.05], 0.018, 0x475569, { ink: 0.002 });
  const knob = new THREE.Object3D();
  // The engineer stands beside the swing of the door and pulls it by its free edge.
  knob.position.set(0.598, 0.37, 0.01);
  door.add(knob);
  // The open door stands along the light. Its shadow would be a thin spike.
  c.open(door);
  const lampOff = shop.put(c.root, 'line lamp', new THREE.SphereGeometry(0.04, 18, 12), 0x64748b, [-1.75, 1.88, -1.575], { ink: 0.003 });
  // Lamp holder on the wall, joined to the cabinet.
  shop.box(c.root, 'lamp holder', [0.12, 0.12, 0.04], 0x475569, [-1.75, 1.82, -1.61], { bevel: 0.008, ink: 0.003 });
  shop.bar(c.root, 'lamp cable', [-1.75, 1.73, -1.61], [-1.75, 1.83, -1.61], 0.012, 0x475569, { ink: 0 });
  const red = markEffect(shop.put(c.root, 'line lamp red', new THREE.SphereGeometry(0.046, 18, 12), 0xff0a1e, [-1.75, 1.88, -1.575], { ink: 0, glow: 0.9 }), 'The lamp while the outside line is open.');
  void lampOff;

  const plug = shop.group('red plug');
  shop.box(plug, 'plug body', [0.095, 0.085, 0.11], RED, [0, -0.0425, 0.03], { bevel: 0.012 });
  shop.bar(plug, 'plug pin', [0, 0, -0.05], [0, 0, 0], 0.012, 0xcbd5e1, { ink: 0 });
  shop.bar(plug, 'cable end', [0, 0, 0.08], [0, -0.02, 0.13], 0.011, RED, { ink: 0 });
  const socket = new THREE.Vector3(-1.82, 1.505, -1.52);
  c.put(plug, socket.x, socket.y, socket.z);

  // Lectern with the rule book, and a table with the new one.
  const lectern = c.put(shop.group('lectern'), 0.42, 0, POST.z);
  shop.box(lectern, 'lectern foot', [0.42, 0.04, 0.42], 0x5b4330, [0, 0, 0]);
  shop.box(lectern, 'lectern post', [0.12, TOP - 0.08, 0.12], 0x7a5a3d, [0, 0.04, 0]);
  shop.box(lectern, 'lectern top', [0.4, 0.04, 0.46], 0x7a5a3d, [0, TOP - 0.04, 0]);
  const table = c.put(shop.desk(1.2, 0.56, 0xb98a5a, 0x475569, TOP), -0.2, 0, -1.34);
  table.name = 'side table';
  const crate = c.put(shop.group('crate for old books'), 0.13, TOP, -1.38);
  shop.box(crate, 'crate floor', [0.5, 0.015, 0.42], 0x8d6a45, [0, 0, 0], { bevel: 0.003 });
  for (const x of [-1, 1]) shop.box(crate, 'crate end', [0.015, 0.07, 0.42], 0x8d6a45, [x * 0.25, 0, 0], { bevel: 0.003, ink: 0.003 });
  for (const z of [-1, 1]) shop.box(crate, 'crate side', [0.5, 0.07, 0.015], 0x8d6a45, [0, 0, z * 0.205], { bevel: 0.003, ink: 0.003 });
  const H = Math.PI / 2;
  const old = c.put(ruleBook(c, 'dial'), 0.42, TOP, POST.z, 0);
  const TAKE = Math.PI + 0.42;
  const fresh = c.put(ruleBook(c, 'write'), -0.4, TOP, -1.32, TAKE - H);

  // The clerk's desk under the window.
  const desk = c.put(shop.group('writing desk'), 1.85, 0, 0.12);
  shop.box(desk, 'desk top', [1.7, 0.045, 0.72], 0x8a5a34, [0, TOP - 0.045, 0]);
  for (const x of [-1, 1]) shop.box(desk, 'desk side', [0.06, TOP - 0.05, 0.62], 0x7a4e2c, [x * 0.78, 0, 0]);
  shop.box(desk, 'desk front', [1.5, 0.4, 0.03], 0xa06f43, [0, TOP - 0.47, 0.25]);
  const log = c.logbook(9, 5);
  const bookAt = { x: 1.62, z: 0.05 };
  const line = c.layBook(log, bookAt.x, TOP, bookAt.z, Math.PI);
  c.put(c.note('order'), 1.17, TOP, 0.08);
  const phone = c.telephone(0xb01f38);
  c.put(phone.base, 2.34, TOP, 0.0, Math.PI);
  c.put(phone.handset, 2.34, TOP + 0.1, 0.055, Math.PI);
  const { pen, grip, flat, up } = c.pen();
  c.put(pen, 1.71, TOP + 0.0425, 0.09).rotation.copy(flat);

  const engineer = c.engineer({ x: -1.3, z: -1.06, heading: Math.PI + 0.85 });
  const clerk = c.clerk({ x: 1.8, z: -0.42 });
  const stranger = c.stranger({ x: 1.72, z: -2.55, heading: 0.1 });
  const mobile = c.put(c.mobile(), 1.67, 1.1, -2.3);
  mobile.rotation.set(-0.6, 0.1 + Math.PI, 0, 'YXZ');
  const play = new Choreography().add(engineer, clerk, stranger);

  // Phase 1: unplug, close the cabinet.
  const shelf: [number, number, number] = [-1.88, 1.184, -1.565];
  play.guide(plug, { by: engineer, hand: 'left', from: 0.5, grip: new THREE.Vector3(0, -0.03, 0.1), close: 0.55, approach: 'direct', keys: [{ t: 1.7, at: [socket.x, socket.y, socket.z + 0.17] }, { t: 2.5, at: [shelf[0], shelf[1] + 0.06, shelf[2] + 0.08] }, { t: 2.9, at: shelf }] });
  // A short step to the open door. From the first place its edge is out of reach.
  engineer.walk(2.75, [{ x: -1.43, z: -1.02 }], 3.35);
  engineer.reach('left', knob, { start: 3.2, hold: 3.85, release: 4.9, end: 5.4 }, { grip: 0.7, elbow: new THREE.Vector3(1, -0.25, -0.1) });
  movedBy(door, { kind: 'hand', by: engineer.hands.left });
  // He turns with the door, so the arm stays in view.
  engineer.turn(3.9, Math.PI + 0.2, 4.7);
  play.drive((t) => void (door.rotation.y = -1.75 * (1 - during(t, 3.9, 4.8))));

  // Phase 2: the red book goes into the crate, the green one onto the lectern.
  engineer.walk(5.1, [{ x: -0.9, z: -0.8 }, { x: POST.x, z: POST.z }], 6.5);
  engineer.turn(6.4, H, 6.7);
  play.carry(old, { by: engineer, hands: 'both', from: 7.0, to: 8.4, place: { x: 0.13, y: TOP + 0.016, z: -1.35, heading: H } });
  engineer.turn(7.4, Math.PI - 0.42, 8.0);
  engineer.turn(8.6, TAKE, 9.0);
  play.carry(fresh, { by: engineer, hands: 'both', from: 9.35, to: 10.9, place: { x: 0.42, y: TOP, z: POST.z } });
  engineer.turn(9.75, H, 10.5);

  // Phase 3: the red note is copied like any other. The telephone stays where it is.
  clerk.lookAt(8.6, fresh, 11.0);
  clerk.lookAt(11.0, phone.base, 12.0);
  play.guide(pen, { by: clerk, hand: 'right', from: 11.8, grip, close: 0.8, stay: true, keys: [{ t: 12.05, at: [1.62, TOP + 0.13, 0.08], turn: up }, { t: 12.45, at: line(5, 0) }, { t: 13.5, at: line(5, 0.8) }, { t: 13.9, at: line(6, 0) }, { t: 15.1, at: line(6, 0.7) }] });
  // The free hand rests beside the book.
  clerk.reach('left', c.anchor(1.99, TOP + 0.042, -0.06), { start: 10.9, hold: 11.7, release: 30 }, { grip: 0.1, approach: new THREE.Vector3(0.05, -0.22, 0.97), back: new THREE.Vector3(0, 1, 0.2), watch: false, bend: false });
  engineer.turn(11.4, 0.9, 12.2);
  engineer.lookAt(11.8, clerk.bones.head, 16.5);
  play.carry(mobile, { by: stranger, hands: 'right', from: -1, to: 40, hold: [-0.12, 1.14, 0.3], palm: true, grips: { right: new THREE.Vector3(0, -0.03, -0.006) } });
  stranger.turn(12.5, -Math.PI / 2, 13.3);
  stranger.walk(13.2, [{ x: -0.8, z: -2.7 }], 15.6);

  markSubject(engineer.root, [0, 1]);
  markSubject(plug, [0]);
  markSubject(fresh, [1]);
  markSubject(clerk.root, [2]);
  markSubject(log.book, [2]);
  return c.scene(play, [c.anchor(-1.75, 2.05, -1.5), c.anchor(0.42, 1.2, POST.z)], (t) => {
    log.write(5, 0.8 * during(t, 12.45, 13.5));
    log.write(6, 0.7 * during(t, 13.9, 15.1));
    red.visible = t < 1.5;
    phone.cord();
  });
}
