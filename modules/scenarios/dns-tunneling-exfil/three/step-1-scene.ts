import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { workshop } from '@/components/three/kit/sets/workshop';
import { during } from '@/components/three/kit/stage';
import { markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import * as THREE from 'three';
import { ART, Cast } from './cast';

const TOP = 0.86;

/**
 * Step 1. A workshop. The helper lays a sheet into a press. Under the plate it is coded and cut into three pieces.
 * Each piece goes into the free field of one question card, in front of the red address.
 */
export function buildStep1Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  workshop(c, { wall: 0xc4b49a, bench: 0xa87440 });

  const at = { x: 0.36, z: -0.54 };
  const press = c.put(shop.group('coding press'), at.x, TOP, at.z);
  shop.box(press, 'press bed', [0.46, 0.04, 0.3], 0x33475b, [0, 0, 0]);
  for (const k of [-1, 1]) shop.bar(press, 'press post', [k * 0.205, 0.04, 0.05], [k * 0.205, 0.46, 0.05], 0.013, 0xcbd5e1, { ink: 0.002 });
  shop.box(press, 'press bridge', [0.46, 0.035, 0.05], 0x33475b, [0, 0.46, 0.05]);
  const plate = shop.group('press plate');
  press.add(plate);
  shop.box(plate, 'plate', [0.375, 0.035, 0.26], 0x7c3aed, [0, 0, 0]);
  for (const k of [-1, 1]) shop.bar(plate, 'plate sleeve', [k * 0.205, 0, 0.05], [k * 0.205, 0.05, 0.05], 0.022, 0x5b21b6, { ink: 0.002 });
  for (const k of [-1, 1]) shop.box(plate, 'sleeve arm', [0.03, 0.03, 0.04], 0x5b21b6, [k * 0.186, 0.003, 0.05], { ink: 0 });
  shop.bar(plate, 'plate stem', [0, 0.03, -0.05], [0, 0.11, -0.05], 0.014, 0xcbd5e1, { ink: 0.002 });
  shop.bar(plate, 'plate handle', [-0.1, 0.12, -0.05], [0.1, 0.12, -0.05], 0.017, 0xfacc15, { ink: 0.002 });
  const knob = new THREE.Object3D();
  knob.position.set(0, 0.135, -0.05);
  plate.add(knob);

  const sheet = c.drawing();
  c.put(sheet, at.x, TOP + 0.041, at.z);
  const n = ART.cols / 3;
  const w = ART.w / 3;
  const pieces = [0, 1, 2].map((i) => c.put(c.piece(i * n, n), at.x + (i - 1) * w, TOP + 0.041, at.z));
  const card = c.put(c.card(), -0.24, TOP + 0.001, -0.53);

  const helper = c.helper({ x: 0.02, z: -1.02, heading: 0.3 });
  const play = new Choreography().add(helper);
  play.carry(sheet, { by: helper, hands: 'both', from: -1, to: 2.4, place: { x: at.x, y: TOP + 0.041, z: at.z, heading: 0 } });
  helper.reach('left', knob, { start: 3.0, hold: 3.8, release: 6.6, end: 7.2 }, { grip: 0.75, approach: 'above' });
  movedBy(plate, { kind: 'hand', by: helper.hands.left });
  play.drive((t) => void (plate.position.y = 0.27 - 0.22 * (during(t, 4.0, 5.0) - during(t, 5.6, 6.5))));
  helper.turn(6.7, 0.2, 7.2);
  pieces.forEach((p, i) => {
    const t = 7.9 + i * 2.6;
    if (i) helper.turn(t - 0.9, i === 2 ? 0.5 : 0.35, t - 0.35);
    helper.turn(t + 0.4, -0.3, t + 1.0);
    const goal = [card.position.x + card.x0 + (i - 1) * w, card.position.y + card.top, card.position.z] as const;
    play.guide(p, { by: helper, hand: 'right', from: t, grip: new THREE.Vector3(0, 0.012, -0.09), close: 0.5, keys: [
      { t: t + 0.6, at: [at.x + (i - 1) * w * 0.7, TOP + 0.13, at.z - 0.1] },
      { t: t + 1.2, at: [goal[0], TOP + 0.13, goal[2] - 0.02] },
      { t: t + 1.6, at: [...goal] },
    ] });
  });

  markSubject(card, [1, 2]);
  markSubject(press, [0, 1]);
  markSubject(helper.root, [0, 1, 2]);
  return c.scene(play, [c.anchor(at.x, 1.5, at.z), c.anchor(-0.24, 1.0, -0.5)], (t) => {
    // The plate covers the sheet completely while it changes.
    sheet.visible = t < 5.3;
    for (const p of pieces) p.visible = t >= 5.3;
  });
}
