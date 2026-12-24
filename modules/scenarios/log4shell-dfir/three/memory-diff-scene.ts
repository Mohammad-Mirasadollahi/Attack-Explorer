import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { Cast, GREEN, RED } from './cast';

const TOP = 0.8;
const CASE = { w: 0.46, d: 0.38, h: 0.15, x: 0.58, z: -0.08 };

/** Tool case with a lid hinged on its outer side and a tray with one hollow for each tool. */
function toolCase(c: Cast, side: 1 | -1, color: number, name: string) {
  const { shop } = c;
  const { w, d, h } = CASE;
  const g = shop.group(name);
  shop.box(g, 'case floor', [w, 0.02, d], color, [0, 0, 0], { bevel: 0.006 });
  for (const x of [-1, 1]) shop.box(g, 'case end', [0.02, h, d], color, [x * (w / 2 - 0.01), 0, 0], { bevel: 0.004 });
  for (const z of [-1, 1]) shop.box(g, 'case side', [w, h, 0.02], color, [0, 0, z * (d / 2 - 0.01)], { bevel: 0.004 });
  shop.box(g, 'foam tray', [w - 0.045, 0.05, d - 0.045], 0x334155, [0, 0.02, 0], { ink: 0, bevel: 0.002 });
  // The same three harmless tools lie in both cases, in the same order.
  const y = 0.071;
  const row = (i: number) => -0.125 + i * 0.05;
  shop.box(g, 'ruler', [0.3, 0.012, 0.028], 0xf4c430, [-0.06, y, row(0)], { bevel: 0.002, ink: 0.003 });
  shop.bar(g, 'pencil', [-0.21, y + 0.009, row(1)], [0.08, y + 0.009, row(1)], 0.009, 0x38bdf8, { ink: 0.002 });
  shop.bar(g, 'brush handle', [-0.21, y + 0.01, row(2)], [0.0, y + 0.01, row(2)], 0.01, 0xb98a5a, { ink: 0.002 });
  shop.box(g, 'brush hair', [0.08, 0.02, 0.03], 0x7a5a3d, [0.04, y, row(2)], { bevel: 0.004, ink: 0.002 });
  // The hollow for the telephone handset.
  shop.box(g, 'empty hollow', [0.3, 0.003, 0.085], side < 0 ? 0x0f172a : 0xe8fff4, [0, 0.07, 0.09], { ink: 0, bevel: 0 });
  const lid = shop.group(`lid of the ${name}`);
  lid.position.set(side * (w / 2 - 0.005), h, 0);
  shop.box(lid, 'lid plate', [w, 0.022, d], color, [-side * (w / 2 - 0.005), 0, 0], { bevel: 0.006 });
  shop.box(lid, 'lid stripe', [w * 0.7, 0.004, 0.06], side < 0 ? 0xcbd5e1 : 0xd1fae5, [-side * (w / 2), 0.021, 0], { ink: 0, bevel: 0 });
  for (const z of [-0.11, 0.11]) shop.bar(g, 'case hinge', [side * (w / 2 + 0.004), h + 0.004, z - 0.03], [side * (w / 2 + 0.004), h + 0.004, z + 0.03], 0.012, 0x334155, { ink: 0.002 });
  g.add(lid);
  // The palm lies against the free edge and the fingers bend over the outer face. The hand turns with the lid.
  return { g, lid, hold: { grip: new THREE.Vector3(-side * (w - 0.004), 0.011, -0.03), fixed: { fingers: new THREE.Vector3(0, 1, 0), back: new THREE.Vector3(-side, 0, 0) } } };
}

/**
 * Memory comparison. Evidence table with two tool cases.
 * The old case holds a red telephone handset and a foreign red box. The new case holds the same tools,
 * but the place of the handset is empty.
 */
export function buildMemoryScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  c.put(shop.floor(6.6, 4.4, 0xb9c4d0, 0.6), 0, 0, 0);
  c.put(shop.wall(6.6, 2.8, 0xcfe0ea), 0, 0, -2.0);
  for (const s of [-1, 1]) {
    c.put(shop.shelf(1.7, 0.4, [0.12, 0.62, 1.12, 1.62], 0x94a3b8), s * 1.95, 0, -1.7);
    for (const [y, n] of [[0.62, 4], [1.12, 3], [1.62, 4]] as const) for (let i = 0; i < n; i++) c.put(shop.crate([0.32, 0.24, 0.28], [0x7da7c4, 0x9db7a5, 0xc9b28a][(i + n) % 3]), s * 1.95 + (i - (n - 1) / 2) * 0.4, y, -1.7);
  }
  c.nearWall(6.6, 2.8, 0, 2.05, 0xcfe0ea);
  const board = c.put(shop.group('comparison board'), 0, 1.35, -1.9);
  shop.box(board, 'board plate', [1.3, 0.8, 0.03], 0xf8fafc, [0, 0, 0]);
  shop.box(board, 'board middle', [0.012, 0.7, 0.004], 0x64748b, [0, 0.05, 0.017], { ink: 0, bevel: 0 });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) shop.box(board, 'board line', [0.42, 0.035, 0.004], i < 3 ? 0x64748b : s < 0 ? RED : 0xe2e8f0, [s * 0.32, 0.58 - i * 0.15, 0.017], { ink: 0, bevel: 0 });

  const table = c.put(shop.desk(2.2, 0.76, 0xe2e8f0, 0x475569, TOP), 0, 0, 0.02);
  table.name = 'evidence table';
  shop.box(c.put(shop.group('evidence mat'), 0, TOP, 0.0), 'mat', [0.68, 0.008, 0.44], 0x1e3a5f, [0, 0, 0], { bevel: 0, ink: 0 });
  const older = toolCase(c, -1, 0x64748b, 'old tool case');
  const newer = toolCase(c, 1, GREEN, 'new tool case');
  c.put(older.g, -CASE.x, TOP, CASE.z);
  c.put(newer.g, CASE.x, TOP, CASE.z);

  const phone = c.telephone();
  phone.base.removeFromParent();
  c.root.children.filter((o) => o.name.startsWith('cord coil')).forEach((o) => o.removeFromParent());
  const handset = c.put(phone.handset, -CASE.x, TOP + 0.074, CASE.z + 0.09);
  handset.name = 'red handset';
  const foreign = shop.group('foreign red box');
  shop.box(foreign, 'foreign box body', [0.1, 0.065, 0.09], RED, [0, 0, 0]);
  shop.box(foreign, 'foreign box label', [0.075, 0.003, 0.055], 0xfffdf5, [0, 0.065, 0], { ink: 0, bevel: 0 });
  for (const z of [-0.012, 0.012]) shop.box(foreign, 'label print', [0.055, 0.002, 0.008], 0x111827, [0, 0.068, z], { ink: 0, bevel: 0 });
  c.put(foreign, -CASE.x + 0.165, TOP + 0.071, CASE.z - 0.07);

  // Magnifier, lying on the right edge of the mat.
  const lens = shop.group('magnifier');
  const ring = shop.put(lens, 'magnifier ring', new THREE.TorusGeometry(0.055, 0.008, 10, 28), 0x1f2937, [0, 0.009, 0], { ink: 0.002 });
  ring.rotation.x = Math.PI / 2;
  shop.bar(lens, 'magnifier glass', [0, 0.007, 0], [0, 0.011, 0], 0.052, 0x9fd8f5, { ink: 0, opacity: 0.2 });
  shop.bar(lens, 'magnifier handle', [0.055, 0.009, -0.03], [0.15, 0.009, -0.09], 0.011, 0x7a4e2c, { ink: 0.002 });
  c.put(lens, 0.14, TOP + 0.008, 0.06);

  const expert = c.expert({ x: -0.4, z: -0.52 });
  const play = new Choreography().add(expert);
  // Phase 1: open the old case and take out the handset.
  play.guide(older.lid, { by: expert, hand: 'right', from: 0.9, ...older.hold, close: 0.85, keys: [{ t: 2.0, at: older.lid.position.toArray(), turn: new THREE.Euler(0, 0, 1.62) }] });
  play.guide(handset, { by: expert, hand: 'left', from: 3.0, grip: new THREE.Vector3(0, 0.035, 0), close: 0.85, keys: [{ t: 3.5, at: [-0.48, TOP + 0.34, 0] }, { t: 4.3, at: [-0.18, TOP + 0.12, -0.04] }, { t: 4.7, at: [-0.18, TOP + 0.025, -0.04] }] });
  expert.walk(4.75, [{ x: -0.04, z: -0.52 }], 5.3);
  expert.turn(5.2, 0, 5.6);
  // Phase 2: the foreign box from the same case, looked at through the magnifier.
  play.guide(foreign, { by: expert, hand: 'right', from: 6.0, grip: new THREE.Vector3(0, 0.05, 0), close: 0.6, keys: [{ t: 6.5, at: [-0.34, TOP + 0.33, -0.06] }, { t: 7.1, at: [0.04, TOP + 0.1, -0.1] }, { t: 7.4, at: [0.04, TOP + 0.009, -0.1] }] });
  play.guide(lens, { by: expert, hand: 'left', from: 7.6, grip: new THREE.Vector3(0.125, 0.015, -0.074), close: 0.75, keys: [{ t: 8.4, at: [0.05, TOP + 0.2, -0.08], turn: new THREE.Euler(0.35, 0, 0) }, { t: 9.3, at: [0.065, TOP + 0.19, -0.06] }, { t: 9.9, at: [0.14, TOP + 0.05, 0.06], turn: new THREE.Euler() }, { t: 10.1, at: [0.14, TOP + 0.008, 0.06] }] });
  // The free hand rests on the table while the other one holds the glass.
  expert.reach('right', c.anchor(-0.27, TOP + 0.04, -0.2), { start: 7.6, hold: 8.2, release: 9.8, end: 10.5 }, { grip: 0.1, approach: new THREE.Vector3(0.05, -0.22, 0.97), back: new THREE.Vector3(0, 1, 0.2), watch: false });
  // Phase 3: a step to the new case. The hand points at the empty place.
  expert.walk(10.5, [{ x: 0.24, z: -0.52 }], 11.6);
  expert.turn(11.3, 0, 11.9);
  play.guide(newer.lid, { by: expert, hand: 'left', from: 12.2, ...newer.hold, close: 0.85, keys: [{ t: 13.1, at: newer.lid.position.toArray(), turn: new THREE.Euler(0, 0, -1.62) }] });
  const gap = c.anchor(CASE.x - 0.06, TOP + 0.1, CASE.z + 0.07);
  expert.reach('left', gap, { start: 13.6, hold: 14.3, release: 20 }, { grip: 0.35, approach: 'above' });

  markSubject(expert.root, [0, 1, 2]);
  markSubject(older.g, [0]);
  markSubject(handset, [0]);
  markSubject(foreign, [1]);
  markSubject(newer.g, [2]);
  return c.scene(play, [c.anchor(-CASE.x, TOP + 0.3, CASE.z), c.anchor(CASE.x, TOP + 0.3, CASE.z)]);
}
