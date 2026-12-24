import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { archive } from '@/components/three/kit/sets/archive';
import { markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { GREEN, Cast, ORANGE } from './cast';

const TABLE = 0.8;
const TRAY = new THREE.Vector3(0, TABLE, -0.3);
/** Middle of the booklet that the other member reads. */
const SPINE = new THREE.Vector3(0.82, TABLE, -0.385);
const QUARTER = Math.PI / 2;

/**
 * Step 1. A public drawer with one card for each member. Most cards show a person, two also show the sign of a service room.
 * The visitor takes the drawer to the table and lays out exactly these two. Another member reads beside him: this is open to everybody.
 */
export function buildDirectorySearchScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const h = new Cast(materials);
  const { shop } = h;
  archive(h, { wall: 0xcfd6cb, table: 0xa87547 });

  // Cabinet for the card drawers, open to everybody.
  const cabinet = h.put(shop.group('card cabinet'), -1.98, 0, -0.88);
  shop.box(cabinet, 'cabinet body', [0.6, 0.86, 1.1], 0x9a6a3c, [0, 0, 0]);
  shop.box(cabinet, 'cabinet top', [0.66, 0.03, 1.16], 0x7d5430, [0, 0.86, 0]);
  for (let r = 0; r < 4; r++) for (const z of [-0.36, 0, 0.36]) {
    shop.box(cabinet, 'card drawer front', [0.014, 0.18, 0.32], 0xb98450, [0.302, 0.04 + r * 0.205, z], { ink: 0.003 });
    shop.box(cabinet, 'drawer label', [0.004, 0.05, 0.12], 0xf8f3e6, [0.311, 0.13 + r * 0.205, z], { ink: 0, bevel: 0 });
    shop.bar(cabinet, 'drawer knob', [0.31, 0.09 + r * 0.205, z], [0.33, 0.09 + r * 0.205, z], 0.013, 0xd9b45a, { ink: 0.001 });
  }

  // The drawer that is carried. Its long side is z, the cards stand in it one behind the other.
  const tray = h.put(shop.group('drawer with cards'), -1.8, 0.89, -0.88, -QUARTER);
  shop.box(tray, 'drawer floor', [0.25, 0.012, 0.42], 0x8a5c33, [0, 0, 0], { bevel: 0.002 });
  for (const k of [-1, 1]) {
    shop.box(tray, 'drawer side', [0.012, 0.085, 0.42], 0xa9743f, [k * 0.125, 0, 0], { bevel: 0.002, ink: 0.003 });
    shop.box(tray, 'drawer end', [0.25, 0.085, 0.012], 0xa9743f, [0, 0, k * 0.21], { bevel: 0.002, ink: 0.003 });
  }
  const card = (z: number, sign?: number) => {
    const g = h.put(shop.group(sign === undefined ? 'member card' : 'card with a service sign'), 0, 0.013, z, 0, tray);
    shop.box(g, 'card sheet', [0.21, 0.145, 0.004], sign === undefined ? 0xf3ead6 : 0xfffaf0, [0, 0, 0], { bevel: 0.0008, ink: 0.0018 });
    for (const back of [0, Math.PI]) {
      const s = back ? -0.002 : 0.002;
      if (sign === undefined) h.put(h.face(0.055), back ? 0.055 : -0.055, 0.1, s, back, g);
      else {
        h.put(h.face(0.055), back ? 0.055 : -0.055, 0.095, s, back, g);
        h.put(h.sign(0.09, sign), back ? -0.045 : 0.045, 0.085, s, back, g);
      }
    }
    return g;
  };
  for (const z of [-0.17, -0.135, -0.03, 0.005, 0.04, 0.075, 0.11, 0.145, 0.18]) card(z);
  const orange = card(-0.1, ORANGE);
  const green = card(-0.065, GREEN);

  const visitor = h.visitor({ x: -1.46, z: -0.88, heading: -QUARTER });
  const reader = h.person({ name: 'other member', hair: 'long', hairColor: 0x9a5b2b, skin: 0xd8a27c, top: 'shirt', topColor: 0x3f7f6b, trousers: 0x3b4252, shoes: 0x5b4636, height: 0.95 }, { x: 0.87, z: -0.71, heading: 0 });
  // Her booklet lies open. Two of its pages are turned during the scene, from her right to her left.
  const booklet = h.put(shop.group('open booklet'), SPINE.x, SPINE.y, SPINE.z);
  shop.box(booklet, 'booklet cover', [0.37, 0.003, 0.26], 0x2f5d8a, [0, 0, 0], { bevel: 0.001, ink: 0.002 });
  const lines = (g: THREE.Group, x: number, y: number, z0: number) => {
    for (let i = 0; i < 6; i++) shop.box(g, 'text line', [i % 3 === 1 ? 0.07 : 0.11, 0.0006, 0.007], 0x64748b, [x, y, z0 + i * 0.03], { ink: 0, bevel: 0 });
  };
  for (const k of [-1, 1]) {
    shop.box(booklet, 'booklet pages', [0.172, 0.004, 0.245], 0xf8fafc, [k * 0.088, 0.003, 0], { bevel: 0.001, ink: 0.001 });
    lines(booklet, k * 0.088, 0.007, -0.08);
  }
  const pages = [0, 1].map((i) => {
    const page = h.put(shop.group('page'), SPINE.x, SPINE.y + 0.0105 - i * 0.0012, SPINE.z);
    shop.box(page, 'page sheet', [0.165, 0.0012, 0.235], 0xfdfcf7, [0.0855, -0.0006, 0], { bevel: 0, ink: 0.001 });
    lines(page, 0.085, 0.0006, -0.08);
    lines(page, 0.085, -0.0012, -0.08);
    page.rotation.z = Math.PI;
    return page;
  });
  const more = h.put(shop.document(0xfdf6e3), 0.6, TABLE, -0.02, 0.4);
  more.name = 'second document';
  const play = new Choreography().add(visitor, reader);
  const rest = { grip: 0.1, approach: new THREE.Vector3(0.05, -0.22, 0.97), back: new THREE.Vector3(0, 1, 0.2), watch: false };
  reader.reach('left', h.anchor(1.05, TABLE + 0.012, -0.54), { start: -2, hold: -1, release: 40, end: 41 }, rest);
  const beside = h.anchor(0.64, TABLE + 0.012, -0.54);
  const turns = [2.0, 11.6];
  for (const [i, from] of turns.entries()) {
    const y = pages[i].position.y - 0.0024 * (1 - i);
    const at: [number, number, number] = [SPINE.x, y, SPINE.z];
    play.guide(pages[i], { by: reader, hand: 'right', from, grip: new THREE.Vector3(0.155, 0, -0.07), close: 0.5, keys: [{ t: from + 0.6, at, turn: new THREE.Euler(0, 0, QUARTER) }, { t: from + 1.2, at, turn: new THREE.Euler(0, 0, 0) }] });
  }
  for (const [start, release] of [[-2, 1.4], [3.3, 11.0], [12.9, 40]]) reader.reach('right', beside, { start, hold: start + 0.6, release, end: release + 0.6 }, rest);
  // She looks up when somebody comes to the table, and later at the first card that he lays down.
  reader.lookAt(-1, booklet, 4.0);
  reader.lookAt(4.0, visitor.bones.head, 5.5);
  reader.lookAt(5.5, booklet, 9.0);
  reader.lookAt(9.0, orange, 10.6);
  reader.lookAt(10.6, booklet, 40);

  // 1. The drawer goes to the table.
  visitor.turn(1.5, QUARTER, 2.7);
  visitor.walk(2.6, [{ x: 0, z: -0.71 }], 4.3);
  visitor.turn(4.1, 0, 4.8);
  play.carry(tray, { by: visitor, hands: 'both', from: 0.7, to: 5.5, hold: [0, 1.04, 0.325], place: { x: TRAY.x, y: TRAY.y, z: TRAY.z } });
  // 2. and 3. Two cards are lifted out and laid down side by side.
  const flat = new THREE.Euler(-QUARTER, 0, 0);
  const layOut = (c: THREE.Group, hand: 'left' | 'right', x: number, from: number) => {
    const { z } = c.position;
    play.guide(c, {
      by: visitor, hand, from, grip: new THREE.Vector3(hand === 'left' ? 0.05 : -0.05, 0.142, 0), close: 0.75,
      keys: [
        { t: from + 0.8, at: [0, 0.2, z] },
        { t: from + 1.7, at: [x * 0.45, 0.24, z] },
        { t: from + 2.4, at: [x, 0.06, z + 0.05], turn: flat },
        { t: from + 2.7, at: [x, 0.0035, z + 0.05] },
      ],
    });
  };
  layOut(orange, 'left', 0.25, 7.0);
  layOut(green, 'right', -0.25, 10.9);
  visitor.lookAt(5.6, orange, 10.35);
  visitor.lookAt(9.9, green, 14.1);
  visitor.lookAt(13.7, orange, 40);

  markSubject(visitor.root);
  markSubject(tray, [0]);
  markSubject(orange, [1, 2]);
  markSubject(green, [2]);
  return h.scene(play, [h.anchor(-1.98, 1.0, -0.88), h.anchor(0.3, 0.9, -0.25)]);
}
