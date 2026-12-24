import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { markEffect, markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { Cast, GREEN, RED, during } from './cast';

const TOP = 0.98;
/** How far the clerk turns towards the telephone. */
const TOWARDS = 0.5;

/**
 * Step 2. An office counter with a window to the street.
 * An ordinary note is copied into the logbook. The note with the telephone sign is obeyed instead:
 * the line in the book stays unfinished, the red handset is lifted, and a stranger outside answers.
 */
export function buildStep2Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  c.put(shop.floor(12, 4.4, 0xb08a63, 0.9), 0, 0, 0.2);
  c.put(shop.floor(20, 3.2, 0x7d8794, 1.6), 0, 0, -3.6);
  c.put(shop.wall(12, 2.7, 0xe9e2d2, [{ at: 1.3, width: 1.5, height: 2.1, sill: 0.95 }]), 0, 0, -1.6);
  c.put(shop.wall(20, 4.6, 0xa8674f), 0, 0, -5.1);
  c.street(0, -5.1);
  c.put(shop.shelf(1.7, 0.36, [0.12, 0.62, 1.12, 1.62], 0x6b4f36), -2.2, 0, -1.3);
  c.put(c.files(17, [0x2f5d8a, 0x3f7f6b, 0x8a6d3b]), -2.2, 0.62, -1.3);
  c.put(c.files(12, [0x8a6d3b, 0x2f5d8a]), -2.4, 1.12, -1.3);
  c.put(c.files(15, [0x3f7f6b, 0x2f5d8a, 0x64748b]), -2.28, 1.62, -1.3);
  c.put(shop.crate([0.5, 0.36, 0.3], 0xb7854f), -2.5, 0.12, -1.3);

  const counter = c.put(shop.group('counter'), 0, 0, 0.2);
  shop.box(counter, 'counter top', [2.5, 0.045, 0.74], 0x9a6a3f, [0, TOP - 0.045, 0]);
  shop.box(counter, 'counter front', [2.36, TOP - 0.05, 0.05], 0xc7986a, [0, 0, 0.27]);
  for (const x of [-1, 1]) shop.box(counter, 'counter side', [0.05, TOP - 0.05, 0.6], 0xb1845a, [x * 1.155, 0, 0]);
  for (const x of [-0.78, 0, 0.78]) shop.box(counter, 'counter panel', [0.66, 0.66, 0.016], 0xb1845a, [x, 0.14, 0.303], { ink: 0.003 });

  c.nearWall(12, 2.7, 0, 2.2, 0xe9e2d2);

  const log = c.logbook(9, 4);
  const at = c.layBook(log, -0.06, TOP, 0.13, Math.PI);
  const tray = c.put(shop.group('finished tray'), -0.69, TOP, 0.0);
  shop.box(tray, 'tray base', [0.26, 0.012, 0.33], GREEN, [0, 0, 0], { bevel: 0.004 });
  for (const x of [-1, 1]) shop.box(tray, 'tray edge', [0.012, 0.05, 0.33], GREEN, [x * 0.124, 0, 0], { bevel: 0.004, ink: 0.003 });
  const plain = c.put(c.note('plain'), -0.475, TOP, 0.0);
  const order = c.put(c.note('order'), -0.475, TOP, 0.3);

  const phone = c.telephone();
  // The keys look to the clerk.
  c.put(phone.base, 0.5, TOP, -0.02, Math.PI);
  const cradle = phone.cradle.clone().applyEuler(phone.base.rotation).add(phone.base.position);
  c.put(phone.handset, cradle.x, cradle.y, cradle.z, Math.PI);

  // The outside line: cable along the wall to a box with a lamp beside the window.
  const box = c.put(shop.group('outside line box'), 0.4, 1.35, -1.47);
  shop.box(box, 'line box', [0.24, 0.32, 0.1], 0xd7dde5, [0, 0, 0]);
  const lamp = shop.put(box, 'line lamp', new THREE.SphereGeometry(0.035, 18, 12), RED, [0, 0.23, 0.055], { ink: 0.003 });
  const lit = markEffect(shop.put(box, 'line lamp light', new THREE.SphereGeometry(0.043, 18, 12), 0xff0a1e, [0, 0.23, 0.055], { ink: 0, glow: 0.9 }), 'The lamp when it is on.');
  // The telephone cable leaves over the back edge of the counter and runs along the floor to the wall.
  shop.cable(c.root, 'telephone cable', [[0.45, TOP + 0.02, -0.12], [0.5, TOP + 0.008, -0.17], [0.52, TOP - 0.02, -0.19], [0.52, 0.3, -0.2], [0.5, 0.012, -0.3], [0.46, 0.012, -0.9], [0.4, 0.02, -1.44], [0.4, 0.3, -1.46], [0.4, 1.36, -1.46]], 0.0065, 0x475569);

  const { pen, grip, flat, up } = c.pen();
  c.put(pen, ...at(4, 0));
  const clerk = c.clerk({ x: 0.0, z: -0.36 });
  const stranger = c.stranger({ x: 3.1, z: -2.45, heading: -Math.PI / 2 });
  const mobile = c.put(c.mobile(), 2.9, 0.86, -2.2);
  mobile.rotation.set(-0.6, Math.PI / 2, 0, 'YXZ');

  const play = new Choreography().add(clerk, stranger);
  // Between two uses the pen lies on the full page of the open book.
  const rest: [number, number, number] = [0.03, TOP + 0.0425, 0.17];
  const over: [number, number, number] = [-0.05, TOP + 0.12, 0.16];
  play.guide(pen, { by: clerk, hand: 'right', from: 0, grip, close: 0.8, keys: [{ t: 0.3, at: at(4, 0) }, { t: 1.8, at: at(4, 1) }, { t: 2.15, at: over, turn: flat }, { t: 2.4, at: rest }] });
  play.guide(plain, { by: clerk, hand: 'right', from: 2.95, grip: new THREE.Vector3(0.05, 0.006, -0.1), close: 0.45, keys: [{ t: 3.35, at: [-0.5, TOP + 0.09, 0] }, { t: 3.95, at: [-0.69, TOP + 0.09, 0] }, { t: 4.3, at: [-0.69, TOP + 0.014, 0] }] });
  play.guide(pen, { by: clerk, hand: 'right', from: 5.05, grip, close: 0.8, keys: [{ t: 5.3, at: over, turn: up }, { t: 5.7, at: at(5, 0) }, { t: 6.8, at: at(5, 0.4) }, { t: 7.5, at: at(5, 0.4) }, { t: 7.9, at: over, turn: flat }, { t: 8.15, at: rest }] });
  return finish(c, play, { log, order, phone, cradle, clerk, stranger, mobile, lit, lamp });
}

function finish(c: Cast, play: Choreography, s: {
  log: ReturnType<Cast['logbook']>; order: THREE.Group; phone: ReturnType<Cast['telephone']>; cradle: THREE.Vector3;
  clerk: ReturnType<Cast['clerk']>; stranger: ReturnType<Cast['stranger']>; mobile: THREE.Group; lit: THREE.Mesh; lamp: THREE.Mesh;
}): BespokeSection3DScene {
  const { clerk, stranger } = s;
  // The note itself lies ready; the clerk reads it, and the eyes go from note to telephone.
  clerk.turn(2.2, -0.32, 2.9);
  clerk.turn(4.35, 0, 5.0);
  // Half a step to the telephone, so the call needs no deep bend.
  clerk.walk(8.1, [{ x: 0.17, z: -0.36 }], 8.6);
  clerk.turn(8.45, TOWARDS, 9.0);
  // The free hand rests at the lower corner of the book.
  const page = c.anchor(0.19, TOP + 0.045, -0.04);
  clerk.reach('left', page, { start: -1, hold: -0.5, release: 7.3, end: 8.1 }, { grip: 0.1, approach: new THREE.Vector3(0.05, -0.22, 0.97), back: new THREE.Vector3(0, 1, 0.2), watch: false, bend: false });
  clerk.lookAt(5.2, s.order, 7.4);
  clerk.lookAt(7.6, s.phone.base, 9.6);
  play.guide(s.phone.handset, {
    by: clerk, hand: 'left', from: 8.9, grip: new THREE.Vector3(0.026, 0.035, 0), close: 0.85,
    // Held low while the other hand dials, then raised to the ear.
    keys: [{ t: 9.3, at: [s.cradle.x, s.cradle.y + 0.14, s.cradle.z - 0.02] }, { t: 9.8, at: [0.4, 1.28, 0.02], turn: new THREE.Euler(0, Math.PI - 0.3, -0.25) }, { t: 11.5, at: [0.4, 1.28, 0.02] }],
  });
  play.call(s.phone.handset, { by: clerk, hand: 'left', kind: 'handset', from: 11.5, up: 12.4, grip: new THREE.Vector3(0.026, 0.035, 0) });
  clerk.reach('right', s.phone.keys, { start: 9.7, hold: 10.2, release: 11.4, end: 12.0 }, { grip: 0.75, approach: 'above' });
  stranger.lookAt(12.2, clerk.bones.head, 15.5);
  // The stranger walks up to the window, turns, and answers.
  stranger.walk(9.6, [{ x: 1.42, z: -2.45 }], 11.4);
  stranger.turn(11.3, 0.15, 12.0);
  play.carry(s.mobile, { by: stranger, hands: 'right', from: -1, to: 12.05, hold: [-0.12, 1.14, 0.3], palm: true, grips: { right: new THREE.Vector3(0, 0.05, -0.006) } });
  play.call(s.mobile, { by: stranger, hand: 'right', kind: 'mobile', from: 12.05, up: 12.9, grip: new THREE.Vector3(0, 0.05, -0.006) });
  markSubject(clerk.root);
  markSubject(s.log.book, [0]);
  markSubject(s.phone.base, [1, 2]);
  return c.scene(play, [c.anchor(-0.2, 1.05, 0.2), c.anchor(0.43, 1.15, 0.05)], (t) => {
    s.log.write(4, during(t, 0.3, 1.8));
    s.log.write(5, 0.4 * during(t, 5.6, 6.8));
    s.lit.visible = t > 11.3;
    s.phone.cord();
  });
}
