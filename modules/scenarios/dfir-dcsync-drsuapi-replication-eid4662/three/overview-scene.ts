import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { counterHall } from '@/components/three/kit/sets/counter-hall';
import { markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { GOLD, Cast, RED, during } from './cast';

const TOP = 0.99;

/**
 * Overview. The counter of a key office.
 * The pass has the two marks, so the clerk copies the master key. The copy leaves, the original stays in the machine.
 */
export function buildOverviewScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const s = new Cast(materials);
  const { shop } = s;
  counterHall(s, { wall: 0xdfe3d8 });

  // The plate on which a pass is compared with the two marks.
  const check = s.put(shop.group('checking plate'), 0.2, TOP, 0.14);
  shop.box(check, 'plate base', [0.3, 0.03, 0.24], 0x334155, [0, 0, 0], { bevel: 0.006 });
  shop.box(check, 'plate felt', [0.27, 0.004, 0.2], 0x3f6b7a, [0, 0.03, 0], { ink: 0, bevel: 0 });
  const lamp = s.lamp(0.2, TOP, 0.33, 0.13, 0.034);

  // Copying machine: the original is clamped in front, the blank lies under the head behind it.
  const machine = s.put(shop.group('key copying machine'), 0.13, TOP, -0.66);
  shop.box(machine, 'machine base', [0.4, 0.06, 0.42], 0x47617a, [0, 0, 0], { bevel: 0.012 });
  shop.box(machine, 'original bed', [0.34, 0.012, 0.14], 0x1f3447, [0, 0.06, 0.12], { ink: 0.002 });
  shop.box(machine, 'blank bed', [0.34, 0.012, 0.14], 0xcbd5e1, [0, 0.06, -0.06], { ink: 0.002 });
  shop.box(machine, 'machine column', [0.34, 0.36, 0.05], 0x5b7690, [0, 0.06, -0.185], { bevel: 0.01 });
  const original = s.put(s.bigKey(GOLD, 'original key'), 0.13, TOP + 0.072, -0.54);
  for (const x of [-0.02, 0.06]) shop.box(machine, 'clamp', [0.018, 0.03, 0.05], 0x94a3b8, [x, 0.072, 0.12], { ink: 0.002 });
  const head = s.put(shop.group('press head'), 0, 0.3, 0, 0, machine);
  shop.box(head, 'head plate', [0.3, 0.05, 0.13], 0x94a3b8, [0, 0, -0.07], { bevel: 0.006 });
  shop.box(head, 'head block', [0.1, 0.07, 0.1], 0x64748b, [0, 0.05, -0.1], { bevel: 0.006 });
  const lever = s.put(shop.group('press lever'), 0.13 + 0.14, TOP + 0.4, -0.66 - 0.12);
  shop.bar(lever, 'lever arm', [0, 0, 0], [0.13, 0.1, 0], 0.012, 0x334155, { ink: 0.002 });
  shop.put(lever, 'lever knob', new THREE.SphereGeometry(0.028, 18, 12), 0x111827, [0.14, 0.108, 0], { ink: 0.002 });
  shop.bar(lever, 'lever axle', [0, 0, -0.05], [0, 0, 0.05], 0.02, 0x334155, { ink: 0.002 });
  const copy = s.put(s.bigKey(RED, 'copied key'), 0.13, TOP + 0.072, -0.72);

  const stranger = s.stranger({ x: -2.35, z: -0.12, heading: Math.PI / 2 });
  const clerk = s.clerk({ x: 0.66, z: -0.2, heading: -Math.PI / 2 });
  const pass = s.put(s.pass(), -1.9, 1.05, -0.05, -Math.PI / 2);

  const play = new Choreography().add(stranger, clerk);
  stranger.walk(0.2, [{ x: -0.64, z: -0.12 }], 2.2);
  play.carry(pass, { by: stranger, hands: 'right', from: -1, to: 3.6, place: { x: -0.01, y: TOP + 0.001, z: -0.12 } });
  play.carry(pass, { by: clerk, hands: 'left', from: 4.7, to: 6.6, place: { x: 0.2, y: TOP + 0.034, z: 0.14 } });
  clerk.lookAt(0.8, stranger.bones.head, 3);
  // Half a step to the machine.
  clerk.walk(7.7, [{ x: 0.66, z: -0.5 }], 8.5);
  clerk.turn(8.4, -Math.PI / 2, 8.9);
  const down = new THREE.Euler(0, 0, -0.95);
  play.guide(lever, { by: clerk, hand: 'right', from: 9.3, grip: new THREE.Vector3(0.14, 0.118, 0), close: 0.75, keys: [{ t: 10.4, at: lever.position.toArray(), turn: down }, { t: 11.2, at: lever.position.toArray(), turn: down }, { t: 12.2, at: lever.position.toArray(), turn: new THREE.Euler() }] });
  movedBy(head, { kind: 'part', by: lever });
  play.drive((t) => void (head.position.y = 0.3 - 0.2 * (during(t, 9.35, 10.35) - during(t, 11.25, 12.15))));
  play.carry(copy, { by: clerk, hands: 'right', from: 13.2, to: 16.0, place: { x: 0.0, y: TOP + 0.001, z: -0.16, heading: 0 }, hold: [-0.05, 1.18, 0.36], grips: { right: new THREE.Vector3(0.1, 0.018, 0) } });
  clerk.walk(14.0, [{ x: 0.66, z: -0.2 }], 14.8);
  clerk.turn(14.7, -Math.PI / 2, 15.2);
  play.carry(copy, { by: stranger, hands: 'right', from: 17.2, to: 40, hold: [-0.16, 1.12, 0.34], grips: { right: new THREE.Vector3(-0.09, 0.018, 0) } });
  stranger.lookAt(8.4, original, 12.6);
  stranger.turn(18.2, -Math.PI / 2, 19.3);
  stranger.walk(19.2, [{ x: -1.8, z: 0.1 }], 21.2);
  clerk.lookAt(18.2, stranger.bones.head, 21.2);

  markSubject(stranger.root, [0, 3, 4]);
  markSubject(pass, [0, 1]);
  markSubject(machine, [2]);
  markSubject(clerk.root, [1, 2, 3]);
  markSubject(original, [4]);
  return s.scene(play, [s.anchor(0.2, 1.42, 0.3), s.anchor(0.1, 1.55, -0.72)], (t) => {
    lamp.green.visible = t > 6.9 && t < 20;
    copy.cut(t > 10.4);
  });
}
