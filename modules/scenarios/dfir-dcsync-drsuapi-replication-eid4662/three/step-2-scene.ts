import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { mailRoom } from '@/components/three/kit/sets/mail-room';
import { markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { GOLD, Cast, RED, during } from './cast';

const BELT = 0.803;
const BENCH = { x: 1.64, z: -0.65, top: 0.86 };
const FAR = -1.6;
const NEAR = 1.06;

/**
 * Step 2. The mail room, with a partition between the public side and the key office.
 * The stranger only lays a card on the belt. The clerk checks it, stamps the pattern of the master key
 * into a red tile, hangs the master stamp back, and the belt brings the tile out.
 */
export function buildStep2Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const s = new Cast(materials);
  const { shop } = s;
  const room = mailRoom(s);

  // Partition behind the belt and a gate over it: the stranger never enters the office.
  s.put(s.along(s.open(shop.wall(1.75, 2.3, 0xb7c4c9))), -0.3, 0, -1.4, Math.PI / 2);
  const gate = s.put(shop.group('belt gate'), -0.3, 0, 0.1);
  for (const z of [-1, 1]) shop.box(gate, 'gate post', [0.12, 1.42, 0.07], 0x47617a, [0, 0, z * 0.4]);
  shop.box(gate, 'gate beam', [0.14, 0.14, 0.87], 0x47617a, [0, 1.36, 0]);
  for (let i = 0; i < 5; i++) shop.box(gate, 'gate strip', [0.008, 0.3, 0.12], 0x8aa0b2, [0, 1.07, -0.28 + i * 0.14], { ink: 0, bevel: 0 });

  const bench = s.put(shop.group('stamping bench'), BENCH.x, 0, BENCH.z);
  shop.box(bench, 'bench body', [0.5, BENCH.top - 0.04, 0.72], 0x4f7185, [0, 0, 0], { bevel: 0.01 });
  shop.box(bench, 'bench plate', [0.54, 0.04, 0.76], 0xe8dcc6, [0, BENCH.top - 0.04, 0], { bevel: 0.006 });
  // Outline with two marks for the card, a bed for the tile, a holder for the master stamp.
  shop.box(bench, 'card field', [0.27, 0.004, 0.19], 0x3f6b7a, [-0.07, BENCH.top, 0.26], { ink: 0.002, bevel: 0 });
  shop.box(bench, 'tile bed', [0.32, 0.006, 0.24], 0x334155, [-0.07, BENCH.top, 0.04], { ink: 0.002, bevel: 0 });
  shop.box(bench, 'stamp holder', [0.32, 0.02, 0.2], 0x1f3447, [-0.07, BENCH.top, -0.25], { ink: 0.002 });
  const lamp = s.lamp(BENCH.x + 0.19, BENCH.top, BENCH.z + 0.26, 0.2, 0.036);

  const stamp = s.put(shop.group('master key stamp'), BENCH.x - 0.07, BENCH.top + 0.02, BENCH.z - 0.25);
  shop.box(stamp, 'stamp plate', [0.27, 0.03, 0.15], GOLD, [0, 0, 0], { bevel: 0.006 });
  s.put(s.bigKey(0xfff1c2, 'key on the stamp'), -0.02, 0.03, 0.03, 0, stamp);
  shop.bar(stamp, 'stamp neck', [0, 0.03, -0.035], [0, 0.11, -0.035], 0.012, 0x7a4e2c, { ink: 0.002 });
  shop.put(stamp, 'stamp knob', new THREE.SphereGeometry(0.03, 18, 12), 0x7a4e2c, [0, 0.13, -0.035], { ink: 0.002 });

  const tile = s.put(shop.group('red tile'), BENCH.x - 0.07, BENCH.top + 0.006, BENCH.z + 0.04);
  shop.box(tile, 'tile body', [0.3, 0.045, 0.2], RED, [0, 0, 0], { bevel: 0.006 });
  const print = s.put(s.bigKey(0x5b0f1d, 'print of the key'), -0.02, 0.0405, 0.0, 0, tile);
  print.scale.set(1.05, 0.3, 1.05);

  const stranger = s.stranger({ x: FAR, z: -0.5 });
  const clerk = s.clerk({ x: NEAR, z: -0.52 });
  const card = s.put(s.pass(), FAR - 0.1, 1.05, -0.1);

  const play = new Choreography().add(stranger, clerk);
  const metres = NEAR - FAR;
  const run = (t: number) => metres * (during(t, 2.4, 5.5) - during(t, 15.7, 18.8));
  play.drive((t) => room.belt.run(run(t)));
  play.carry(card, { by: stranger, hands: 'right', from: -1, to: 1.7, place: { x: FAR, y: BELT, z: 0.04, heading: 0 } });
  play.convey(card, { belt: room.belt.belt, from: 2.35, to: 5.55, run });
  stranger.lookAt(2.4, card, 5);
  clerk.lookAt(3.6, card, 5.2);
  clerk.turn(6.9, Math.PI / 2, 7.7);
  play.carry(card, { by: clerk, hands: 'right', from: 6.0, to: 8.7, place: { x: BENCH.x - 0.07, y: BENCH.top + 0.004, z: BENCH.z + 0.26, heading: Math.PI / 2 } });
  const [bx, bz] = [BENCH.x - 0.07, BENCH.z];
  play.guide(stamp, {
    by: clerk, hand: 'left', from: 9.6, grip: new THREE.Vector3(0, 0.15, -0.035), close: 0.75,
    keys: [
      { t: 10.0, at: [bx, BENCH.top + 0.16, bz - 0.25] }, { t: 10.5, at: [bx, BENCH.top + 0.16, bz + 0.04] }, { t: 10.95, at: [bx, BENCH.top + 0.05, bz + 0.04] },
      { t: 11.5, at: [bx, BENCH.top + 0.05, bz + 0.04] }, { t: 12.0, at: [bx, BENCH.top + 0.16, bz + 0.04] }, { t: 12.6, at: [bx, BENCH.top + 0.16, bz - 0.25] }, { t: 13.0, at: [bx, BENCH.top + 0.02, bz - 0.25] },
    ],
  });
  play.carry(tile, { by: clerk, hands: 'both', from: 13.7, to: 15.4, place: { x: NEAR, y: BELT, z: 0.02 } });
  clerk.turn(14.2, 0, 14.8);
  play.convey(tile, { belt: room.belt.belt, from: 15.6, to: 18.9, run });
  stranger.lookAt(16.4, tile, 19);
  play.carry(tile, { by: stranger, hands: 'both', from: 19.4, to: 40 });

  markSubject(stranger.root, [0, 2]);
  markSubject(card, [0]);
  markSubject(clerk.root, [1, 2]);
  markSubject(tile, [1, 2]);
  return s.scene(play, [s.anchor(-0.3, 1.62, 0.1), s.anchor(BENCH.x - 0.05, 1.2, BENCH.z - 0.25)], (t) => {
    lamp.green.visible = t > 9.1 && t < 15.5;
    print.visible = t > 11.2;
  });
}
