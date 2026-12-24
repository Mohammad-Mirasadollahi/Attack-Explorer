import * as THREE from 'three';
import type { Spot, Stage, Views } from '../stage';

/** Public hall with a long counter. Visitors stand left of it, staff right of it; both are seen from the side. */
export function counterHall(s: Stage, o: { wall?: number; floor?: number; counter?: number; staffWall?: number } = {}) {
  const { shop } = s;
  const wall = o.wall ?? 0xe3d9c6;
  const wood = o.counter ?? 0x8f5f3a;
  s.put(shop.floor(18, 5.4, o.floor ?? 0xb7b1a4, 1.0), 0, 0, 0);
  s.put(shop.wall(18, 3.0, wall), 0, 0, -2.4);
  const counter = s.put(shop.group('counter'), 0, 0, -0.35);
  shop.box(counter, 'counter body', [0.56, 0.94, 3.2], wood, [0, 0, 0]);
  shop.box(counter, 'counter top', [0.72, 0.05, 3.3], 0xe8dcc6, [0, 0.94, 0], { bevel: 0.012 });
  for (let i = -2; i <= 2; i++) for (const x of [-1, 1]) shop.box(counter, 'counter panel', [0.012, 0.66, 0.5], 0xa9774c, [x * 0.283, 0.14, i * 0.61], { ink: 0.003 }).receiveShadow = false;
  shop.box(counter, 'counter foot', [0.6, 0.09, 3.22], 0x3f2d20, [0, 0, 0], { ink: 0 });
  // Edge-on to the light the long sides would only show stripes.
  counter.children.forEach((c) => c.name === 'counter body' && (c.receiveShadow = false));
  // Far end of the counter: letter scales, forms in a tray, a bell.
  const kit = s.put(shop.group('counter things'), 0, 0.99, -1.62);
  shop.box(kit, 'scales foot', [0.24, 0.07, 0.26], 0x47617a, [0.12, 0, 0]);
  shop.bar(kit, 'scales stem', [0.12, 0.07, 0], [0.12, 0.13, 0], 0.03, 0x94a3b8, { ink: 0.002 });
  shop.box(kit, 'scales plate', [0.28, 0.016, 0.24], 0xdbe3ea, [0.12, 0.13, 0]);
  shop.box(kit, 'form tray', [0.26, 0.04, 0.34], 0x2f5d8a, [-0.16, 0, 0.02]);
  shop.box(kit, 'forms', [0.21, 0.02, 0.29], 0xfaf7ee, [-0.16, 0.035, 0.02], { ink: 0.002 });
  shop.bar(kit, 'bell foot', [-0.16, 0, 0.36], [-0.16, 0.015, 0.36], 0.05, 0x334155, { ink: 0.002 });
  shop.put(kit, 'bell', new THREE.SphereGeometry(0.044, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0xe0b84a, [-0.16, 0.015, 0.36], { ink: 0.002 });
  shop.bar(kit, 'bell button', [-0.16, 0.055, 0.36], [-0.16, 0.072, 0.36], 0.008, 0xe2e8f0, { ink: 0 });
  // Pigeon-holes on the staff side.
  const holes = s.put(shop.group('pigeon-holes'), 2.35, 0.95, -2.2);
  shop.box(holes, 'holes back', [2.4, 1.32, 0.02], 0x5b3b24, [0, 0, -0.12], { bevel: 0, ink: 0 });
  for (let i = 0; i <= 8; i++) shop.box(holes, 'holes upright', [0.022, 1.32, 0.26], wood, [-1.2 + i * 0.3, 0, 0], { bevel: 0.002, ink: 0.002 });
  for (let j = 0; j <= 4; j++) shop.box(holes, 'holes board', [2.42, 0.022, 0.26], wood, [0, j * 0.325, 0], { bevel: 0.002, ink: 0.002 });
  for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if ((i * 5 + j * 3) % 4) shop.box(holes, 'letters in hole', [0.2, 0.05 + ((i + j) % 3) * 0.035, 0.2], [0xf6efe0, 0xdfe8f0, 0xf1dfc0][(i + j) % 3], [-1.05 + i * 0.3, 0.022 + j * 0.325, 0.0], { bevel: 0.002, ink: 0.002 });
  const base = s.put(shop.desk(2.5, 0.5, wood, 0x3f2d20, 0.95), 2.35, 0, -2.08);
  // Waiting side.
  const bench = s.put(shop.group('bench'), -2.9, 0, -1.95);
  shop.box(bench, 'bench seat', [1.7, 0.06, 0.42], wood, [0, 0.4, 0]);
  for (const x of [-0.7, 0.7]) shop.box(bench, 'bench leg', [0.07, 0.4, 0.36], 0x3f2d20, [x, 0, 0], { ink: 0.003 });
  shop.box(bench, 'bench back', [1.7, 0.3, 0.04], wood, [0, 0.52, -0.2]);
  for (const x of [-0.7, 0.7]) shop.box(bench, 'bench stay', [0.06, 0.4, 0.04], 0x3f2d20, [x, 0.42, -0.23], { ink: 0 });
  s.sides(-2.4, 2.6, 3.0, wall);
  s.nearWall(18, 3.0, 0, 2.6, wall);
  const views: Views = {
    DIRECTOR: { position: [-0.2, 2.3, 4.0], target: [0.1, 1.05, -0.6] },
    VIEW_A: { position: [-2.4, 1.9, 2.4], target: [0.1, 1.0, -0.6] },
    VIEW_B: { position: [0.1, 2.15, 2.1], target: [0.05, 0.95, -0.4] },
    VIEW_C: { position: [2.6, 2.0, 2.3], target: [0.4, 1.05, -0.8] },
  };
  const spots = {
    visitor: { stand: { x: -0.74, z: -0.2, heading: Math.PI / 2 }, work: [-0.2, 0.99, -0.2] } as Spot,
    clerk: { stand: { x: 0.74, z: -0.2, heading: -Math.PI / 2 }, work: [0.2, 0.99, -0.2] } as Spot,
    holes: { stand: { x: 2.2, z: -1.42, heading: Math.PI }, work: [2.2, 0.95, -1.98] } as Spot,
    queue: { stand: { x: -2.0, z: 0.1, heading: Math.PI / 2 }, work: [-1.5, 0.99, 0.1] } as Spot,
  };
  return { counter, holes, base, bench, spots, views };
}
