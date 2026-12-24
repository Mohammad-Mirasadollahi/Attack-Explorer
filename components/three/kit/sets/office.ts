import * as THREE from 'three';
import type { Spot, Stage, Views } from '../stage';

/** Office with a desk, a window to the street and a file shelf. The worker faces the viewer. */
export function office(s: Stage, o: { wall?: number; floor?: number; desk?: number; screen?: THREE.Texture | number } = {}) {
  const { shop } = s;
  const wall = o.wall ?? 0xd9e2ea;
  s.street(0, -7.4);
  for (const [x, w] of [[1.5, 0.035]]) shop.box(s.root, 'glazing bar', [w, 1.27, 0.04], 0x82888d, [x, 0.96, -2.4], { ink: 0.002 });
  shop.box(s.root, 'glazing bar', [1.86, 0.035, 0.04], 0x82888d, [1.5, 1.72, -2.4], { ink: 0.002 });
  s.put(shop.floor(18, 5.4, o.floor ?? 0xa48a6c, 0.9), 0, 0, 0);
  s.put(shop.wall(18, 2.9, wall, [{ at: 1.5, width: 1.9, height: 2.25, sill: 0.95 }]), 0, 0, -2.4);
  const desk = s.put(shop.desk(1.8, 0.8, o.desk ?? 0xb98a5a), 0, 0, -0.35);
  s.put(shop.chair(0x3b5876), 0.95, 0, -1.55, 0.5);
  const monitor = s.put(shop.monitor(o.screen ?? 0x9fd3ee), -0.55, 0.74, -0.42, Math.PI - 0.5);
  s.put(shop.keyboard(), -0.28, 0.74, -0.56, Math.PI);
  s.put(shop.shelf(1.7, 0.36, [0.12, 0.62, 1.12, 1.62], 0x6b4f36), -2.6, 0, -2.08);
  for (const y of [0.62, 1.12]) s.put(s.files(16, [0x2f5d8a, 0x3f7f6b, 0x8a6d3b]), -2.6, y, -2.08);
  s.put(shop.crate([0.42, 0.28, 0.28], 0x9db7a5), -2.95, 1.62, -2.08);
  const basket = s.put(shop.group('waste-paper basket'), 1.25, 0, -0.75);
  const rim = [[0, 0], [0.11, 0], [0.15, 0.32], [0.14, 0.32], [0.102, 0.015], [0, 0.015]].map(([r, y]) => new THREE.Vector2(r, y));
  shop.put(basket, 'basket', new THREE.LatheGeometry(rim, 24), 0x64748b, [0, 0, 0], { ink: 0.003 });
  for (const [x, z] of [[0.03, 0.02], [-0.05, -0.02], [0, -0.05]]) shop.put(basket, 'crumpled paper', new THREE.IcosahedronGeometry(0.05, 0), 0xfaf7ee, [x, 0.23 + x, z], { ink: 0.002 });
  const side = s.put(shop.desk(1.2, 0.5, o.desk ?? 0xb98a5a, 0x475569, 0.74), 2.95, 0, -2.0);
  s.sides(-2.4, 2.6, 2.9, wall);
  s.nearWall(18, 2.9, 0, 2.6, wall);
  const views: Views = {
    DIRECTOR: { position: [0.2, 2.2, 3.7], target: [0.05, 1.0, -0.6] },
    VIEW_A: { position: [-2.3, 1.9, 2.1], target: [-0.1, 0.95, -0.6] },
    VIEW_B: { position: [0.2, 2.1, 1.7], target: [0.05, 0.85, -0.5] },
    VIEW_C: { position: [2.5, 1.9, 2.1], target: [0.1, 0.95, -0.6] },
  };
  const spots = {
    desk: { stand: { x: 0.12, z: -1.12, heading: 0 }, work: [0.12, 0.74, -0.5] } as Spot,
    visitor: { stand: { x: 0.2, z: 0.55, heading: Math.PI }, work: [0.2, 0.74, -0.1] } as Spot,
    sideTable: { stand: { x: 2.95, z: -1.38, heading: Math.PI }, work: [2.95, 0.74, -1.95] } as Spot,
  };
  return { desk, monitor, side, spots, views };
}
