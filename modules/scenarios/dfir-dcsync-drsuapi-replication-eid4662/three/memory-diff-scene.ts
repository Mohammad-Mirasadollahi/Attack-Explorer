import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { evidenceLab } from '@/components/three/kit/sets/evidence-lab';
import { markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { BLUE, GOLD, Cast, RED } from './cast';

const TOP = 0.82;
const X = 0.56;
const Z = -0.16;
/** The same row of pins is in both cases and in the holes of the template. */
const PINS = [0, 1, 1, 0, 1, 0, 1, 1];

/** Opened case with a row of pins and a small compartment with a lid. */
function openedCase(s: Cast, own: boolean) {
  const { shop } = s;
  const g = shop.group(own ? 'case of the key office' : 'case from the desk');
  const color = own ? BLUE : 0x64748b;
  // The pins lie on the inner side of both cases, so the examiner reaches them from the middle.
  const k = own ? 1 : -1;
  shop.box(g, 'case bottom', [0.72, 0.02, 0.46], color, [0, 0, 0], { bevel: 0.004 });
  for (const x of [-1, 1]) shop.box(g, 'case side', [0.02, 0.1, 0.46], color, [x * 0.35, 0, 0], { bevel: 0.004 });
  for (const z of [-1, 1]) shop.box(g, 'case wall', [0.72, z > 0 ? 0.085 : 0.1, 0.02], color, [0, 0, z * 0.22], { bevel: 0.004 });
  shop.box(g, 'case lining', [0.68, 0.006, 0.42], 0xe8edf2, [0, 0.02, 0], { ink: 0, bevel: 0 });
  // Front sign: the house of the office or the desk of a worker.
  const front = s.put(shop.group('case sign'), -0.24, 0.042, 0.231, 0, g);
  front.rotation.x = Math.PI / 2;
  if (own) s.house(front, 0, 0, 0, 0.85, 0xffffff);
  else {
    shop.box(front, 'desk sign top', [0.08, 0.003, 0.012], 0xffffff, [0, 0, 0], { ink: 0, bevel: 0 });
    for (const x of [-0.03, 0.03]) shop.box(front, 'desk sign leg', [0.01, 0.003, 0.03], 0xffffff, [x, 0, 0.018], { ink: 0, bevel: 0 });
  }
  shop.box(g, 'pin strip', [0.36, 0.012, 0.1], 0x334155, [k * 0.14, 0.026, -0.1], { ink: 0.002, bevel: 0 });
  PINS.forEach((p, i) => p && shop.bar(g, 'pin', [k * 0.14 - 0.14 + i * 0.04, 0.038, -0.1], [k * 0.14 - 0.14 + i * 0.04, 0.062, -0.1], 0.013, GOLD, { ink: 0.002 }));
  // Compartment for what was received.
  for (const [x, z, w, d] of [[0, -0.01, 0.25, 0.012], [0, -0.19, 0.25, 0.012], [-0.12, -0.1, 0.012, 0.19], [0.12, -0.1, 0.012, 0.19]]) shop.box(g, 'compartment wall', [w, 0.05, d], 0x475569, [x - k * 0.2, 0.026, z], { ink: 0.002, bevel: 0 });
  return g;
}

/**
 * Memory section. Two opened cases on the laboratory table: one of the key office, one from an ordinary desk.
 * The same template fits both, so the pattern alone proves nothing. Only the case from the desk holds a copied key.
 */
export function buildMemoryScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const s = new Cast(materials);
  const { shop } = s;
  evidenceLab(s, { wall: 0xd9e2dc });
  s.put(openedCase(s, true), -X, TOP, Z);
  s.put(openedCase(s, false), X, TOP, Z);
  const lampA = s.lamp(-X + 0.14, TOP + 0.026, Z + 0.1, 0.09, 0.03);
  const lampB = s.lamp(X - 0.14, TOP + 0.026, Z + 0.1, 0.09, 0.03);

  // Template with the holes in the same places, held by a bow.
  const template = s.put(shop.group('template'), 0, TOP, -0.3);
  shop.box(template, 'template plate', [0.36, 0.012, 0.1], 0x0f766e, [0, 0, 0], { bevel: 0.002, ink: 0.003 });
  PINS.forEach((p, i) => p && shop.bar(template, 'template hole', [-0.14 + i * 0.04, 0.012, 0], [-0.14 + i * 0.04, 0.0135, 0], 0.014, 0x0b1f1d, { ink: 0 }));
  for (const x of [-0.05, 0.05]) shop.bar(template, 'bow leg', [x, 0.01, -0.035], [x, 0.09, -0.035], 0.006, 0xcbd5e1, { ink: 0.002 });
  shop.bar(template, 'bow', [-0.055, 0.09, -0.035], [0.055, 0.09, -0.035], 0.01, 0xcbd5e1, { ink: 0.002 });

  // Lids of the two compartments. The left one already stands open and shows that it is empty.
  const lid = (x: number, open: number) => {
    const g = s.put(shop.group('compartment lid'), x + 0.32, TOP + 0.078, Z - 0.1);
    shop.box(g, 'lid plate', [0.25, 0.01, 0.19], 0x94a3b8, [-0.125, 0, 0], { bevel: 0.002, ink: 0.003 });
    shop.bar(g, 'lid hinge', [0, 0, -0.09], [0, 0, 0.09], 0.009, 0x475569, { ink: 0.002 });
    g.rotation.z = open;
    return g;
  };
  lid(-X - 0.4, -1.75);
  const right = lid(X, 0);
  const found = s.put(s.bigKey(RED, 'copied key'), X + 0.2, TOP + 0.028, Z - 0.1);
  found.scale.setScalar(0.85);

  const examiner = s.person({ name: 'examiner', top: 'coat', topColor: 0xf8fafc, trousers: 0x334155, hair: 'bun', hairColor: 0x8a4b2a, gloves: 0x5eb3c9 }, { x: 0, z: -0.8 });
  const play = new Choreography().add(examiner);
  const grip = new THREE.Vector3(0, 0.1, -0.035);
  const [a, b] = [-X + 0.14, X - 0.14];
  const seat = TOP + 0.052;
  // The right hand serves the case on its side, the left hand the other one.
  play.guide(template, { by: examiner, hand: 'right', from: 1.0, grip, close: 0.8, keys: [{ t: 1.5, at: [0, TOP + 0.24, -0.3] }, { t: 2.4, at: [a, TOP + 0.24, Z - 0.1] }, { t: 3.1, at: [a, seat, Z - 0.1] }, { t: 4.2, at: [a, seat, Z - 0.1] }, { t: 4.7, at: [a, TOP + 0.24, Z - 0.1] }, { t: 5.5, at: [0, TOP + 0.2, -0.3] }, { t: 5.9, at: [0, TOP, -0.3] }] });
  play.guide(template, { by: examiner, hand: 'left', from: 6.6, grip, close: 0.8, keys: [{ t: 7.0, at: [0, TOP + 0.24, -0.3] }, { t: 7.8, at: [b, TOP + 0.24, Z - 0.1] }, { t: 8.4, at: [b, seat, Z - 0.1] }] });
  examiner.walk(9.1, [{ x: 0.68, z: -0.8 }], 10.0);
  examiner.turn(9.9, 0, 10.4);
  // The left hand is on the side of the hinge, so the lid opens away from the body.
  play.guide(right, { by: examiner, hand: 'left', from: 11.0, grip: new THREE.Vector3(-0.24, 0.008, 0), close: 0.5, fixed: { fingers: new THREE.Vector3(0, -0.35, 1), back: new THREE.Vector3(0, 1, 0) }, keys: [{ t: 12.1, at: right.position.toArray(), turn: new THREE.Euler(0, 0, -1.75) }] });
  // The key is lifted and turned with its flat side to the front, held at the ring.
  const show = new THREE.Euler(Math.PI / 2, 0, 0);
  play.guide(found, { by: examiner, hand: 'right', from: 13.1, grip: new THREE.Vector3(-0.115, 0.012, 0), close: 0.8, keys: [{ t: 13.6, at: [X + 0.18, TOP + 0.2, Z - 0.1] }, { t: 14.4, at: [X + 0.12, 1.24, -0.4], turn: show }, { t: 40, at: [X + 0.12, 1.24, -0.4], turn: show }] });

  markSubject(examiner.root);
  markSubject(template, [0, 1]);
  markSubject(found, [2]);
  return s.scene(play, [s.anchor(-X + 0.14, 1.02, Z - 0.1), s.anchor(X + 0.2, 1.05, Z - 0.1)], (t) => {
    lampA.green.visible = t > 3.3;
    lampB.green.visible = t > 8.6 && t <= 13.7;
    lampB.red.visible = t > 13.7;
  });
}
