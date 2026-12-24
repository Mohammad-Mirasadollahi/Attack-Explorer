import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { office } from '@/components/three/kit/sets/office';
import { markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { Cast } from './cast';

const DESK = 0.74;
const AT = { x: 0.47, z: -0.42 };
const ROWS = [-0.17, -0.055, 0.06];
const PLATE = 0.024;

/**
 * Step 1. An office with the board of permissions on the desk.
 * The helper gets two marks for one job. The job ends and the helper leaves, the marks stay.
 * Later a stranger lays down the helper's pass, and the lamp of this row still turns green.
 */
export function buildStep1Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const s = new Cast(materials);
  const { shop } = s;
  office(s, { wall: 0xd8dfcf });

  const board = s.put(shop.group('permission board'), AT.x, DESK, AT.z);
  shop.box(board, 'board plate', [0.66, PLATE, 0.5], 0x22384d, [0, 0, 0], { bevel: 0.008 });
  // Two branch houses on the viewer's side, the helper's row next to the office worker.
  ROWS.forEach((z, i) => {
    shop.box(board, 'board row', [0.6, 0.004, 0.1], i ? 0xe6edf4 : 0xffe9c7, [0, PLATE, z], { ink: 0, bevel: 0 });
    if (i) s.house(board, -0.22, PLATE + 0.004, z, 1.15);
    else s.figure(board, -0.22, PLATE + 0.004, z, 1.15, 0x7c4a1e);
    for (const x of [-0.07, 0.05]) {
      shop.bar(board, 'mark socket', [x, PLATE + 0.003, z], [x, PLATE + 0.0055, z], 0.036, 0x64748b, { ink: 0 });
      if (i) s.mark(board, x, PLATE + 0.004, z, 0.03);
    }
  });
  const lamps = ROWS.map((z) => s.lamp(0.23, PLATE + 0.004, z, 0.03, 0.022, board));
  // Slot for a pass at the visitor's side of the board.
  shop.box(board, 'pass slot', [0.4, 0.006, 0.12], 0x3f6b7a, [0.08, PLATE, 0.18], { ink: 0.002, bevel: 0 });
  const dish = s.put(shop.group('dish for marks'), 0.86, DESK, -0.6);
  shop.bar(dish, 'dish', [0, 0, 0], [0, 0.012, 0], 0.045, 0x7a4e2c, { ink: 0.003 });
  const marks = [s.mark(s.root, 0.86, DESK + 0.012, -0.6, 0.03), s.mark(s.root, 0.86, DESK + 0.026, -0.6, 0.03)];
  marks.forEach((m, i) => (m.name = `helper's mark ${i + 1}`));

  // The helper's machine for the one job.
  const kit = s.put(shop.crate([0.44, 0.26, 0.3], 0xb98852), 2.75, DESK, -1.95, Math.PI);
  kit.name = "helper's box";
  shop.box(kit, 'box sign', [0.16, 0.12, 0.004], 0xffe9c7, [0, 0.07, -0.16], { ink: 0.002, bevel: 0 });
  const sign = s.put(shop.group('box figure'), 0, 0.13, -0.162, 0, kit);
  sign.rotation.x = -Math.PI / 2;
  s.figure(sign, 0, 0, 0, 1.1, 0x7c4a1e);

  const worker = s.clerk({ x: 0.5, z: -0.97 });
  const helper = s.person({ name: 'helper', top: 'coat', topColor: 0xc98b45, trousers: 0x4b5563, hair: 'short', hairColor: 0x2b2118, headwear: 'cap', headwearColor: 0x7c4a1e }, { x: 1.75, z: -0.75, heading: Math.PI * 2 - 1.7 });
  const stranger = s.stranger({ x: -2.5, z: 1.15, heading: Math.PI / 2 });
  const pass = s.put(s.pass(), -2.1, 1.0, 1.15, -Math.PI / 2);

  const play = new Choreography().add(worker, helper, stranger);
  const y = DESK + PLATE + 0.004;
  // The upper mark goes first.
  const lay = (m: THREE.Group, x: number, from: number) =>
    play.guide(m, { by: worker, hand: 'left', from, grip: new THREE.Vector3(0, 0.012, 0), close: 0.55, keys: [{ t: from + 0.4, at: [0.84, DESK + 0.14, -0.6] }, { t: from + 1.0, at: [AT.x + x, DESK + 0.14, AT.z + ROWS[0]] }, { t: from + 1.35, at: [AT.x + x, y, AT.z + ROWS[0]] }] });
  lay(marks[1], -0.07, 0.8);
  lay(marks[0], 0.05, 3.0);
  helper.lookAt(0, board, 4.6);
  worker.lookAt(4.9, helper.bones.head, 9.4);

  helper.turn(4.6, Math.PI / 2 + 0.6, 5.6);
  helper.walk(5.5, [{ x: 2.72, z: -1.4 }], 6.4);
  helper.turn(6.3, Math.PI, 6.9);
  play.carry(kit, { by: helper, hands: 'both', from: 7.3, to: 40 });
  helper.turn(8.1, 0.75, 9.2);
  helper.walk(9.1, [{ x: 4.3, z: 0.6 }], 11.0);

  stranger.walk(9.4, [{ x: 0.7, z: 1.05 }, { x: 1.5, z: 0.5 }, { x: 1.16, z: -0.22 }], 12.4);
  stranger.turn(12.2, -Math.PI / 2, 12.9);
  play.carry(pass, { by: stranger, hands: 'right', from: -1, to: 14.2, place: { x: AT.x + 0.13, y: DESK + PLATE + 0.007, z: AT.z + 0.18 } });
  worker.lookAt(11.4, stranger.bones.head, 13.2);
  worker.lookAt(13.6, lamps[0].g, 17);
  stranger.lookAt(14.4, lamps[0].g, 17);

  markSubject(worker.root, [0]);
  markSubject(board, [0, 2]);
  markSubject(helper.root, [1]);
  markSubject(stranger.root, [2]);
  return s.scene(play, [s.anchor(AT.x - 0.02, 0.98, AT.z - 0.17), s.anchor(2.75, 1.25, -1.95)], (t) => {
    lamps[0].green.visible = t > 14.7;
  });
}
