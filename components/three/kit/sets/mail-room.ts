import * as THREE from 'three';
import type { Spot, Stage, Views } from '../stage';

/** Sorting room: a belt from left to right, a work table behind it and a hatch in the back wall. */
export function mailRoom(s: Stage, o: { wall?: number; floor?: number; belt?: number } = {}) {
  const { shop } = s;
  const wall = o.wall ?? 0xd8d2c4;
  s.put(shop.floor(18, 5.2, o.floor ?? 0x8b8f86, 1.1), 0, 0, 0);
  s.put(shop.wall(18, 2.9, wall, [{ at: 1.9, width: 1.1, height: 1.75, sill: 0.95 }]), 0, 0, -2.3);
  s.put(shop.wall(6, 2.9, 0xc9d2cb), 1.9, 0, -3.6);
  s.put(shop.shelf(1.5, 0.4, [0.12, 0.7, 1.28, 1.86], 0x5d6b78), 1.9, 0, -3.25);
  for (const x of [1.55, 2.2]) s.put(shop.parcel([0.42, 0.26, 0.3]), x, 1.28, -3.25);
  s.put(shop.floor(6, 1.4, 0x7c817a, 0), 1.9, 0, -3.3);
  const belt = s.put(shop.conveyor(o.belt ?? 4.6, 0.56, 0.8), 0, 0, 0.1);
  const table = s.put(shop.desk(1.7, 0.6, 0xa9754a, 0x475569, 0.9), -1.2, 0, -1.72);
  s.put(shop.shelf(1.7, 0.42, [0.12, 0.65, 1.18, 1.71], 0x5d6b78), -3.4, 0, -1.98);
  for (const [x, y, w] of [[-3.8, 0.12, 0.42], [-3.2, 0.12, 0.5], [-3.7, 0.65, 0.5], [-3.05, 0.65, 0.36], [-3.4, 1.18, 0.46], [-3.6, 1.71, 0.4]] as const) s.put(shop.parcel([w, 0.28, 0.32], w > 0.45 ? 0xc99a62 : 0xb98852), x, y, -1.98);
  const sacks = [3.35, 3.95].map((x, i) => {
    const g = s.put(shop.group('mail sack'), x, 0, -1.85);
    const h = 1 - i * 0.12;
    // A filled sack: wide below, gathered by a cord, with the open rim above.
    const line = [[0, 0], [0.24, 0.0], [0.31, 0.1], [0.32, 0.3], [0.27, 0.52], [0.14, 0.68], [0.075, 0.72], [0.12, 0.8], [0.15, 0.86], [0.1, 0.84], [0, 0.78]].map(([r, y]) => new THREE.Vector2(r, y * h));
    shop.put(g, 'sack', new THREE.LatheGeometry(new THREE.SplineCurve(line).getPoints(40), 28), 0xbda878, [0, 0, 0]).scale.z = 0.85;
    shop.bar(g, 'sack cord', [0, 0.705 * h, 0], [0, 0.735 * h, 0], 0.088, 0x7a4e2c, { ink: 0.002 });
    return g;
  });
  s.sides(-2.3, 2.5, 2.9, wall);
  s.nearWall(18, 2.9, 0, 2.5, wall);
  const views: Views = {
    DIRECTOR: { position: [0, 2.4, 4.1], target: [0, 1.0, -0.6] },
    VIEW_A: { position: [-2.7, 1.9, 2.2], target: [-0.8, 0.95, -0.6] },
    VIEW_B: { position: [0, 2.1, 2.2], target: [0, 0.95, -0.4] },
    VIEW_C: { position: [2.8, 1.9, 2.2], target: [0.9, 0.95, -0.6] },
  };
  const spots = {
    belt: { stand: { x: 0, z: -0.47, heading: 0 }, work: [0, 0.8, 0.02] } as Spot,
    beltLeft: { stand: { x: -1.5, z: -0.47, heading: 0 }, work: [-1.5, 0.8, 0.02] } as Spot,
    table: { stand: { x: -1.2, z: -1.13, heading: Math.PI }, work: [-1.2, 0.9, -1.62] } as Spot,
    hatch: { stand: { x: 1.9, z: -1.62, heading: Math.PI }, work: [1.9, 0.98, -2.2] } as Spot,
  };
  return { belt, table, sacks, spots, views };
}
