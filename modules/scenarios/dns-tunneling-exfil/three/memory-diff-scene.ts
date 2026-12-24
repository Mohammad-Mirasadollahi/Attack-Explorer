import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { evidenceLab } from '@/components/three/kit/sets/evidence-lab';
import { markEffect, markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import * as THREE from 'three';
import { ART, Cast } from './cast';

const TOP = 0.82;

/**
 * Memory section. The helper's box lies beside a card that was caught on its way out.
 * The box holds the whole drawing and the key to the code. The key laid on the coded card shows the same boat.
 */
export function buildMemoryScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  evidenceLab(c, { wall: 0xd9e4dc, table: 0xe8edf2 });

  // Mats that keep the two exhibits apart.
  shop.box(c.root, 'mat left', [0.72, 0.006, 0.56], 0x94a3b8, [-0.56, TOP, -0.06], { bevel: 0.002, ink: 0.003 });
  shop.box(c.root, 'mat right', [0.72, 0.006, 0.56], 0x94a3b8, [0.5, TOP, -0.06], { bevel: 0.002, ink: 0.003 });

  const [w, h, d] = [0.44, 0.13, 0.34];
  const box = c.put(shop.group('box of the helper'), -0.52, TOP + 0.007, -0.17);
  shop.box(box, 'box bottom', [w, 0.02, d], 0x6b7280, [0, 0, 0], { bevel: 0.004 });
  for (const x of [-1, 1]) shop.box(box, 'box side', [0.02, h, d], 0x6b7280, [x * (w / 2 - 0.01), 0, 0], { bevel: 0.004 });
  for (const z of [-1, 1]) shop.box(box, 'box wall', [w, h, 0.02], 0x6b7280, [0, 0, z * (d / 2 - 0.01)], { bevel: 0.004 });
  const lid = shop.group('box lid');
  lid.position.set(-w / 2 + 0.01, h, 0);
  shop.box(lid, 'lid board', [w + 0.012, 0.018, d + 0.012], 0xf08c1b, [w / 2 - 0.01, 0, 0], { bevel: 0.004 });
  for (const z of [-0.1, 0.1]) shop.bar(box, 'box hinge', [-w / 2 - 0.002, h + 0.002, z - 0.03], [-w / 2 - 0.002, h + 0.002, z + 0.03], 0.011, 0x9a5410, { ink: 0.002 });
  box.add(lid);
  // The drawing lies on a pad, high enough to be seen.
  shop.box(box, 'pad', [w - 0.05, 0.05, d - 0.05], 0x334155, [0, 0.02, 0], { ink: 0.002 });
  const drawing = c.drawing();
  drawing.position.set(0, 0.071, 0);
  box.add(drawing);

  // Key to the code: a purple glass plate with a frame. It lies beside the box on the mat.
  const key = c.put(shop.group('key to the code'), -0.52, TOP + 0.007 + 0.0805, -0.17);
  const [kw, kd] = [ART.w + 0.012, ART.d + 0.012];
  for (const k of [-1, 1]) shop.box(key, 'key edge', [kw + 0.02, 0.014, 0.012], 0x7c3aed, [0, 0, k * (kd / 2)], { ink: 0.002 });
  for (const k of [-1, 1]) shop.box(key, 'key edge', [0.012, 0.014, kd], 0x7c3aed, [k * (kw / 2 + 0.004), 0, 0], { ink: 0.002 });
  shop.box(key, 'key glass', [kw, 0.004, kd], 0xb79cff, [0, 0.006, 0], { opacity: 0.22, ink: 0, bevel: 0 });

  const picture = markEffect(c.drawing(0, ART.cols, 0.0015), 'The picture that the violet glass shows while it lies on the coded card.');
  key.add(picture);

  const card = c.put(c.card(), 0.52, TOP + 0.007, -0.17);
  const strip = c.coded();
  strip.position.set(card.x0, card.top, 0);
  card.add(strip);

  const examiner = c.person({ name: 'examiner', top: 'coat', topColor: 0xf8fafc, trousers: 0x334155, gloves: 0x2dd4bf, hair: 'long', hairColor: 0x2b1b12, skin: 0xd8a47f, shoes: 0x1f2937 }, { x: -0.5, z: -0.74, heading: 0 });
  const play = new Choreography().add(examiner);
  play.guide(lid, { by: examiner, hand: 'left', from: 1.6, grip: new THREE.Vector3(w - 0.004, 0.009, -0.03), fixed: { fingers: new THREE.Vector3(0, 1, 0), back: new THREE.Vector3(1, 0, 0) }, close: 0.55, keys: [
    { t: 2.9, at: lid.position.toArray(), turn: new THREE.Euler(0, 0, 1.75) },
  ] });
  play.carry(key, { by: examiner, hands: 'both', from: 5.6, to: 10.0, place: { x: 0.52 + card.x0, y: TOP + 0.007 + card.top + 0.0105, z: -0.17, heading: 0 } });
  examiner.turn(6.5, Math.PI / 2, 7.2);
  examiner.walk(7.1, [{ x: 0.46, z: -0.74 }], 8.3);
  examiner.turn(8.2, 0, 8.9);
  examiner.lookAt(11.4, drawing, 12.9);
  examiner.lookAt(13.1, strip, 15);

  markSubject(box, [0, 1]);
  markSubject(card, [1, 2]);
  markSubject(examiner.root, [0, 1, 2]);
  return c.scene(play, [c.anchor(-0.52, 1.3, -0.17), c.anchor(0.52, 1.15, -0.17)], (t) => void (picture.visible = t > 10.0));
}
