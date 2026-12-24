import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { markEffect, markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { Cast, during } from './cast';

/** Parcel with a large sign on its front. */
function signedParcel(c: Cast, cut: boolean): THREE.Group {
  const { shop } = c;
  const g = shop.parcel([0.44, 0.34, 0.34], cut ? 0xcfa36c : 0xc18f55);
  const label = c.shop.box(g, 'front label', [0.34, 0.26, 0.006], 0xffe9ec, [0, 0.04, 0.171], { bevel: 0.002, ink: 0.003 });
  label.name = 'front label';
  const face = c.shop.group('front sign');
  face.position.set(0, 0.17, 0.175);
  face.rotation.x = Math.PI / 2;
  g.add(face);
  c.handsetSign(face, 0.27, 0, cut ? 1 : 0);
  // The same label on top, so the sign can be read from every side.
  shop.box(g, 'top label', [0.34, 0.006, 0.24], 0xffe9ec, [0, 0.341, 0], { bevel: 0.002, ink: 0.003 });
  c.handsetSign(g, 0.25, 0.348, cut ? 1 : 0);
  g.name = cut ? 'parcel with the cut sign' : 'parcel with the plain sign';
  return g;
}

/**
 * Step 1. An entrance hall with a belt and a scanner.
 * The guard compares every parcel with one forbidden picture. The exact sign is taken off the belt.
 * The same sign cut into three pieces does not match, so it rides through the hatch to the clerk.
 */
export function buildStep1Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  c.put(shop.floor(15, 5.6, 0x9aa7b5, 1.3), 1.4, 0, 0.1);
  c.put(shop.wall(15, 2.9, 0xcfdbe6), 1.4, 0, -2.6);
  // The wall between hall and office stands across the belt and is cut short towards the viewer.
  const divider = c.put(c.along(c.open(shop.wall(2.3, 2.9, 0xb9c8d6, [{ at: -0.55, width: 0.86, height: 1.5, sill: 0.62 }]))), 2.35, 0, -1.4 + 0.0, Math.PI / 2);
  divider.position.z = -0.55 - 0.0;

  const belt = c.put(shop.conveyor(6.2, 0.56, 0.8), 0.1, 0, 0);
  const scanner = c.put(shop.group('scanner'), -1.15, 0, 0);
  for (const z of [-1, 1]) shop.box(scanner, 'scanner side', [0.8, 1.5, 0.09], 0xe5ebf1, [0, 0, z * 0.44]);
  // The tunnel is lined with dark rubber.
  for (const z of [-1, 1]) shop.box(scanner, 'scanner lining', [0.78, 1.48, 0.012], 0x1e293b, [0, 0, z * 0.39], { ink: 0, bevel: 0 });
  for (const x of [-1, 1]) shop.box(scanner, 'scanner base plate', [0.02, 0.64, 0.8], 0xcdd5de, [x * 0.385, 0, 0], { ink: 0.003, bevel: 0 });
  shop.box(scanner, 'scanner roof', [0.8, 0.16, 0.97], 0xe5ebf1, [0, 1.5, 0]);
  shop.box(scanner, 'scanner stripe', [0.81, 0.07, 0.98], 0x2563eb, [0, 1.42, 0], { ink: 0 });
  for (const x of [-0.42, 0.42]) for (let i = 0; i < 5; i++) shop.box(scanner, 'rubber strip', [0.008, 0.3, 0.13], 0x475569, [x, 1.11, -0.3 + i * 0.15], { ink: 0, bevel: 0 });
  const post = shop.group('signal lamp');
  c.put(post, -0.85, 1.66, 0.3);
  shop.bar(post, 'lamp stem', [0, 0, 0], [0, 0.1, 0], 0.012, 0x475569, { ink: 0 });
  const dark = shop.bar(post, 'lamp glass', [0, 0.1, 0], [0, 0.24, 0], 0.045, 0x64748b);
  const red = markEffect(shop.bar(post, 'red light', [0, 0.1, 0], [0, 0.241, 0], 0.047, 0xff0a1e, { ink: 0, glow: 0.8 }), 'The lamp when it shows red.');
  const green = markEffect(shop.bar(post, 'green light', [0, 0.1, 0], [0, 0.241, 0], 0.047, 0x0fbf4f, { ink: 0, glow: 0.7 }), 'The lamp when it shows green.');
  dark.visible = true;

  // The one forbidden picture, framed, beside the guard.
  const board = c.put(shop.group('picture of the forbidden sign'), 1.42, 1.62, -2.5);
  shop.box(board, 'picture frame', [0.86, 0.72, 0.03], 0x1f3b63, [0, 0, 0]);
  shop.box(board, 'picture paper', [0.78, 0.64, 0.01], 0xfdfdfb, [0, 0.04, 0.014], { ink: 0 });
  const picture = shop.group('picture sign');
  picture.position.set(0, 0.37, 0.026);
  picture.rotation.x = Math.PI / 2;
  board.add(picture);
  c.handsetSign(picture, 0.44, 0, 0);
  const bar = shop.box(board, 'forbidden bar', [0.86, 0.05, 0.006], 0x111827, [0, 0.345, 0.03], { ink: 0, bevel: 0 });
  bar.rotation.z = 0.6;

  // Refused goods go into a red cage behind the guard.
  const cage = c.put(shop.group('refused goods'), 0.02, 0, -1.68);
  shop.box(cage, 'cage base', [0.95, 0.56, 0.62], 0x9f2435, [0, 0, 0]);
  for (const [x, z, w, d] of [[0, 0.3, 0.95, 0.03], [0, -0.3, 0.95, 0.03], [0.46, 0, 0.03, 0.6], [-0.46, 0, 0.03, 0.6]]) shop.box(cage, 'cage rim', [w, 0.18, d], 0x9f2435, [x, 0.56, z], { ink: 0.003 });

  // The office behind the hatch.
  c.put(shop.desk(1.3, 0.7, 0xa9754a, 0x475569, 0.9), 4.35, 0, -0.98);
  c.put(shop.shelf(1.5, 0.34, [0.12, 0.62, 1.12, 1.62], 0x6b4f36), 3.95, 0, -2.3);
  c.put(c.files(15, [0x2f5d8a, 0x3f7f6b, 0x8a6d3b]), 3.95, 0.62, -2.3);
  c.put(c.files(13, [0x8a6d3b, 0x2f5d8a]), 3.95, 1.12, -2.3);
  c.put(c.logbook(9, 5).book, 4.62, 0.9, -0.98);
  c.put(shop.barrel(0x64748b, 0.17, 0.5), -4.1, 0, -2.1);
  // A stand for goods that wait their turn.
  const stand = c.put(shop.group('hand cart'), -3.28, 0, -0.55);
  shop.box(stand, 'cart table', [0.6, 0.05, 0.44], 0x475569, [0, 0.61, 0]);
  for (const x of [-1, 1]) for (const z of [-1, 1]) shop.box(stand, 'cart leg', [0.045, 0.61, 0.045], 0x334155, [x * 0.26, 0, z * 0.18], { ink: 0.003 });

  const first = c.put(signedParcel(c, false), -3.2, 0.9, 0.0);
  const second = c.put(signedParcel(c, true), -3.25, 0.66, -0.485, Math.PI / 2 + 0.1);
  const visitor = c.stranger({ x: -3.2, z: 0.0, heading: Math.PI / 2 });
  const guard = c.guard({ x: 0.36, z: -0.57 });
  const clerk = c.clerk({ x: 3.47, z: 0.0, heading: -Math.PI / 2 });

  c.nearWall(15, 2.9, 1.4, 2.6, 0xcfdbe6);

  const run = (t: number) => 3.1 * during(t, 2.2, 5.3) + 5.65 * during(t, 9.5, 13.7);
  const lay = 0.803;
  const play = new Choreography().add(visitor, guard, clerk);
  play.drive((t) => belt.run(run(t)));
  play.carry(first, { by: visitor, hands: 'both', from: -1, to: 1.45, place: { x: -2.7, y: lay, z: 0, heading: 0 } });
  play.convey(first, { belt: belt.belt, from: 2.1, to: 5.35, run });
  play.carry(first, { by: guard, hands: 'both', from: 5.7, to: 8.3, place: { x: 0.08, y: 0.562, z: -1.58, heading: -Math.PI } });
  guard.lookAt(3.6, first, 5.5);
  guard.turn(6.35, -Math.PI + 0.45, 7.0);
  guard.walk(6.9, [{ x: 0.13, z: -1.13 }], 7.6);
  guard.walk(8.7, [{ x: 0.72, z: -0.66 }], 9.7);
  guard.turn(9.6, 0, 10.2);

  visitor.turn(2.2, Math.PI + 0.1, 3.0);
  play.carry(second, { by: visitor, hands: 'both', from: 4.2, to: 8.6, place: { x: -2.7, y: lay, z: 0, heading: 0 } });
  visitor.turn(5.1, Math.PI / 2, 5.9);
  play.convey(second, { belt: belt.belt, from: 9.4, to: 13.75, run });
  guard.lookAt(10.4, second, 13.4);
  guard.turn(12.6, 0.75, 13.5);
  guard.lookAt(13.8, clerk.bones.head, 16.2);
  play.carry(second, { by: clerk, hands: 'both', from: 14.2, to: 16.85, place: { x: 4.02, y: 0.9, z: -0.86 } });
  // First the turn away from the belt, then the way to the desk.
  clerk.turn(14.6, 2.13, 15.35);
  clerk.walk(15.3, [{ x: 3.95, z: -0.3 }], 16.05);
  clerk.turn(15.95, Math.PI, 16.35);

  markSubject(first, [0]);
  markSubject(second, [1, 2]);
  markSubject(guard.root, [0, 1]);
  markSubject(clerk.root, [2]);
  return c.scene(play, [c.anchor(-1.15, 1.9, 0), c.anchor(1.42, 2.2, -2.4)], (t) => {
    red.visible = t > 4.4 && t < 8.8;
    green.visible = t > 10.6;
  });
}
