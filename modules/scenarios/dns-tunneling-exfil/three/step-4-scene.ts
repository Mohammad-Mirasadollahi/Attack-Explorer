import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { counterHall } from '@/components/three/kit/sets/counter-hall';
import { markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import * as THREE from 'three';
import { Cast, RED } from './cast';

const TOP = 0.99;

/**
 * Step 4. The counter of the messenger house. A guard puts the stranger's red sign on the list of refused addresses.
 * The next coded card is answered with "no such address" at the counter and locked away. The blue tray stays empty.
 */
export function buildStep4Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  counterHall(c, { wall: 0xd3dfe6, floor: 0xa9b3b8, counter: 0x3f6f8f });

  // List of refused addresses: a stand with room for signs.
  const list = c.put(shop.group('list of refused addresses'), 0.12, TOP, -1.02, 0.25);
  shop.box(list, 'list foot', [0.34, 0.02, 0.18], 0x1e293b, [0, 0, 0]);
  const back = shop.group('list board');
  back.position.set(0, 0.02, -0.05);
  back.rotation.x = -0.25;
  list.add(back);
  shop.box(back, 'board', [0.34, 0.36, 0.014], 0xf8fafc, [0, 0, 0]);
  shop.box(back, 'board head', [0.34, 0.06, 0.006], 0x111827, [0, 0.3, 0.009], { ink: 0, bevel: 0 });
  shop.box(back, 'board ledge', [0.3, 0.012, 0.04], 0x1e293b, [0, 0.03, 0.025], { ink: 0.002 });
  // The sign of the stranger, on a plate of its own.
  const sign = shop.group('red address sign');
  shop.box(sign, 'sign plate', [0.18, 0.2, 0.01], RED, [0, 0, 0], { ink: 0.003 });
  shop.put(sign, 'sign ring', new THREE.TorusGeometry(0.052, 0.009, 8, 28), 0xffffff, [0, 0.1, 0.008], { ink: 0 });
  shop.bar(sign, 'sign dot', [0, 0.1, 0.006], [0, 0.1, 0.013], 0.018, 0xffffff, { ink: 0 });
  c.root.updateMatrixWorld(true);
  const seat = back.localToWorld(new THREE.Vector3(0, 0.043, 0.024));
  const lean = new THREE.Euler().setFromQuaternion(back.getWorldQuaternion(new THREE.Quaternion()));
  c.put(sign, 0.8, 1.1, -0.9);

  // Answer plate of the counter: a black cross.
  const refusal = c.put(shop.group('refusal plate'), 0.26, TOP, 0.4);
  shop.box(refusal, 'refusal board', [0.2, 0.012, 0.2], 0xf8fafc, [0, 0, 0], { ink: 0.003 });
  for (const k of [-1, 1]) shop.box(refusal, 'refusal cross', [0.19, 0.002, 0.03], 0x111827, [0, 0.012 + k * 0.0004, 0], { ink: 0, bevel: 0 }).rotation.y = (k * Math.PI) / 4;

  // Locked box for refused cards, and the tray that stays empty.
  const box = c.put(shop.group('box for refused cards'), 2.0, 0, 0.0);
  shop.box(box, 'box body', [0.5, 0.56, 0.72], 0x9f2435, [0, 0, 0]);
  for (const k of [-1, 1]) shop.box(box, 'box rim', [0.024, 0.14, 0.72], 0x7f1d2c, [k * 0.238, 0.56, 0], { ink: 0.003 });
  for (const k of [-1, 1]) shop.box(box, 'box rim', [0.5, 0.14, 0.024], 0x7f1d2c, [0, 0.56, k * 0.348], { ink: 0.003 });
  c.put(shop.padlock(), 0, 0.3, 0.385, 0, box);
  c.houseTray(2.15, -1.12);

  const card = c.card();
  const strip = c.coded();
  strip.position.set(card.x0, card.top, 0);
  card.add(strip);
  c.put(card, 0, 1.1, 0.8);

  const clerk = c.messenger({ x: 1.4, z: 0.42, heading: -2.2 });
  const guard = c.person({ name: 'guard', top: 'shirt', topColor: 0x9fb3c8, trousers: 0x273549, vest: 0x0f766e, hair: 'bun', hairColor: 0x3b2417, skin: 0xefc2a0 }, { x: 1.5, z: -1.05, heading: -Math.PI / 2 });
  const helper = c.helper({ x: -2.5, z: 0.35, heading: Math.PI / 2 });
  const play = new Choreography().add(clerk, guard, helper);

  // Phase 1: the sign goes on the list.
  play.carry(sign, { by: guard, hands: 'right', from: -1, to: 2.0, hold: [-0.14, 1.12, 0.36] });
  guard.walk(0.4, [{ x: 0.74, z: -1.02 }], 1.7);
  play.guide(sign, { by: guard, hand: 'right', from: 2.0, grip: new THREE.Vector3(0, 0.19, 0), close: 0.6, keys: [
    { t: 2.7, at: [seat.x + 0.1, seat.y + 0.12, seat.z + 0.06], turn: lean },
    { t: 3.4, at: seat.toArray() },
  ] });
  clerk.lookAt(1.6, sign, 4.4);

  // Phase 2: the coded card arrives.
  play.carry(card, { by: helper, hands: 'both', from: -1, to: 7.4, place: { x: 0.0, y: TOP, z: -0.02 } });
  helper.walk(3.9, [{ x: -1.3, z: -0.02 }, { x: -0.62, z: -0.02 }], 6.2);
  clerk.walk(4.3, [{ x: 0.62, z: -0.02 }], 5.5);
  clerk.turn(5.4, -Math.PI / 2, 6.0);
  clerk.lookAt(7.6, sign, 8.7);

  // Phase 3: refused at the counter.
  play.guide(refusal, { by: clerk, hand: 'left', from: 9.6, grip: new THREE.Vector3(0.07, 0.014, 0), close: 0.4, keys: [
    { t: 10.6, at: [0.08, TOP, 0.4] },
  ] });
  play.carry(card, { by: clerk, hands: 'both', from: 12.0, to: 15.6, place: { x: 1.97, y: 0.561, z: 0.0 } });
  clerk.turn(12.8, Math.PI / 2, 13.7);
  clerk.walk(13.6, [{ x: 1.54, z: 0.0 }], 14.6);
  helper.lookAt(9.6, refusal, 12.0);
  helper.turn(12.4, -Math.PI / 2, 13.3);
  helper.walk(13.2, [{ x: -2.4, z: 0.3 }], 15.4);
  guard.lookAt(5.6, card, 15.8);

  markSubject(guard.root, [0]);
  markSubject(list, [0]);
  markSubject(card, [1, 2]);
  markSubject(clerk.root, [1, 2]);
  markSubject(box, [2]);
  return c.scene(play, [c.anchor(0.12, 1.6, -1.02), c.anchor(2.0, 1.2, 0.0)]);
}
