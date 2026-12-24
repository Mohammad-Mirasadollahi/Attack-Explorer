import * as THREE from 'three';
import type { Spot, Stage, Views } from '../stage';

/** Craftsman's workshop: heavy bench, tool wall, vice, wood store. The worker faces the viewer. */
export function workshop(s: Stage, o: { wall?: number; floor?: number; bench?: number } = {}) {
  const { shop } = s;
  const wall = o.wall ?? 0xb9a58c;
  s.put(shop.floor(18, 5.2, o.floor ?? 0x7d756b, 0.7), 0, 0, 0);
  s.put(shop.wall(18, 2.9, wall), 0, 0, -2.3);
  const bench = s.put(shop.group('workbench'), 0, 0, -0.3);
  const wood = o.bench ?? 0xa87440;
  shop.box(bench, 'bench top', [2.4, 0.08, 0.8], wood, [0, 0.78, 0], { bevel: 0.01 });
  for (const x of [-1, 1]) for (const z of [-1, 1]) shop.box(bench, 'bench leg', [0.1, 0.78, 0.1], 0x7b5230, [x * 1.08, 0, z * 0.31]);
  shop.box(bench, 'bench shelf', [2.1, 0.04, 0.66], 0x7b5230, [0, 0.2, 0]);
  s.put(shop.crate([0.5, 0.28, 0.4], 0x8c7a5b), -0.65, 0.24, -0.3);
  s.put(shop.parcel([0.42, 0.24, 0.34]), 0.35, 0.24, -0.3);
  const vice = s.put(shop.group('vice'), 0.98, 0.86, -0.08);
  const iron = 0x3f6079;
  shop.box(vice, 'vice base plate', [0.2, 0.02, 0.2], iron, [0, 0, -0.03]);
  shop.bar(vice, 'vice swivel', [0, 0.02, -0.03], [0, 0.05, -0.03], 0.075, iron, { ink: 0.003 });
  shop.box(vice, 'vice body', [0.12, 0.08, 0.2], iron, [0, 0.05, -0.04], { bevel: 0.015 });
  shop.box(vice, 'vice anvil', [0.09, 0.05, 0.07], 0x5b7892, [0, 0.12, -0.1], { bevel: 0.006, ink: 0.003 });
  shop.box(vice, 'fixed jaw', [0.18, 0.08, 0.045], iron, [0, 0.12, -0.02], { bevel: 0.008 });
  shop.box(vice, 'slide', [0.06, 0.045, 0.16], 0x94a3b8, [0, 0.065, 0.12], { ink: 0.003 });
  shop.box(vice, 'moving jaw', [0.18, 0.15, 0.045], iron, [0, 0.05, 0.075], { bevel: 0.008 });
  for (const z of [0.006, 0.048]) shop.box(vice, 'jaw plate', [0.17, 0.035, 0.008], 0xdbe3ea, [0, 0.16, z], { bevel: 0, ink: 0.002 });
  shop.bar(vice, 'vice screw', [0, 0.087, 0.09], [0, 0.087, 0.25], 0.017, 0xcbd5e1, { ink: 0.002 });
  shop.bar(vice, 'screw head', [0, 0.087, 0.225], [0, 0.087, 0.265], 0.027, 0x94a3b8, { ink: 0.002 });
  shop.bar(vice, 'vice lever', [-0.07, 0.03, 0.245], [0.08, 0.15, 0.245], 0.008, 0xe2e8f0, { ink: 0.002 });
  for (const [x, y] of [[-0.07, 0.03], [0.08, 0.15]]) shop.put(vice, 'lever knob', new THREE.SphereGeometry(0.014, 12, 8), 0xe2e8f0, [x, y, 0.245], { ink: 0.002 });
  const board = s.put(shop.group('tool wall'), -0.2, 1.2, -2.2);
  shop.box(board, 'tool board', [2.8, 1.1, 0.03], 0x8a6a48, [0, 0, 0]);
  const hang = (name: string, x: number) => {
    shop.bar(board, 'tool hook', [x, 0.86, 0.02], [x, 0.86, 0.06], 0.008, 0x334155, { ink: 0 });
    const g = shop.group(name);
    g.position.set(x, 0, 0.045);
    board.add(g);
    return g;
  };
  const steel = 0xcbd5e1;
  const flat = { bevel: 0.003, ink: 0.003 };
  const hammer = hang('hammer', -1.12);
  shop.bar(hammer, 'hammer shaft', [0, 0.38, 0], [0, 0.84, 0], 0.017, 0xc9974f, { ink: 0.002 });
  shop.box(hammer, 'hammer head', [0.2, 0.06, 0.05], 0x64748b, [0.01, 0.8, 0], { bevel: 0.01, ink: 0.003 });
  for (const [i, x] of [-0.8, -0.62].entries()) {
    const g = hang('screwdriver', x);
    // The nail goes through the end of the handle.
    g.position.y = 0.035;
    shop.bar(g, 'screwdriver handle', [0, 0.68, 0], [0, 0.84, 0], 0.026, [0xb3392e, 0xd29a2e][i], { ink: 0.003 });
    shop.bar(g, 'screwdriver shaft', [0, 0.44 + i * 0.08, 0], [0, 0.68, 0], 0.009, steel, { ink: 0.002 });
  }
  const spanner = hang('spanner', -0.38);
  shop.box(spanner, 'spanner shaft', [0.034, 0.36, 0.014], steel, [0, 0.46, 0], flat);
  shop.put(spanner, 'spanner ring', new THREE.TorusGeometry(0.036, 0.014, 8, 20), steel, [0, 0.846, 0], { ink: 0.002 });
  // The open end is one piece: a round head with a slot, turned a little to the side like a real spanner.
  const head = new THREE.Shape();
  head.moveTo(0.017, -0.052);
  head.lineTo(0.017, -0.004);
  head.lineTo(0, 0.008);
  head.lineTo(-0.017, -0.004);
  head.lineTo(-0.017, -0.052);
  head.lineTo(-0.03, -0.046);
  head.bezierCurveTo(-0.058, -0.012, -0.04, 0.03, -0.017, 0.044);
  head.lineTo(0.017, 0.044);
  head.bezierCurveTo(0.04, 0.03, 0.058, -0.012, 0.03, -0.046);
  head.closePath();
  shop.put(spanner, 'spanner head', new THREE.ExtrudeGeometry(head, { depth: 0.012, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 1, curveSegments: 10 }), steel, [0, 0.43, -0.006], { ink: 0.0025 }).rotation.z = 0.26;
  const pliers = hang('pliers', -0.1);
  // The joint rests on the nail, and the handles hang down on both sides of it.
  pliers.position.y = 0.212;
  for (const k of [-1, 1]) {
    shop.bar(pliers, 'pliers handle', [k * 0.058, 0.42, 0], [k * 0.02, 0.68, 0], 0.014, 0x2f5d8a, { ink: 0.003 });
    shop.bar(pliers, 'pliers jaw', [k * 0.014, 0.68, 0], [k * 0.006, 0.8, 0], 0.013, steel, { ink: 0.002 });
  }
  shop.bar(pliers, 'pliers joint', [0, 0.68, -0.012], [0, 0.68, 0.018], 0.024, 0x94a3b8, { ink: 0.002 });
  // Hand saw: toothed lower edge, narrow tip, closed grip. It hangs from the hook by its grip.
  const saw = hang('saw', 0.98);
  const p = (x: number, y: number) => new THREE.Vector2(x, y);
  const teeth = Array.from({ length: 45 }, (_, i) => p(-0.5 + (i / 44) * 0.44, 0.66 - (i / 44) * 0.06 - (i % 2) * 0.014));
  shop.put(saw, 'saw blade', new THREE.ExtrudeGeometry(new THREE.Shape([p(-0.5, 0.74), ...teeth, p(-0.06, 0.8)]), { depth: 0.004, bevelEnabled: false }), steel, [0, 0, 0], { ink: 0.002 });
  const grip = new THREE.Shape([p(-0.08, 0.6), p(-0.08, 0.82), p(0.02, 0.87), p(0.09, 0.84), p(0.075, 0.72), p(0.1, 0.6), p(0.02, 0.58)]);
  grip.holes.push(new THREE.Path([p(-0.025, 0.64), p(0.04, 0.63), p(0.03, 0.73), p(0.04, 0.8), p(-0.025, 0.78)]));
  shop.put(saw, 'saw grip', new THREE.ExtrudeGeometry(grip, { depth: 0.02, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2 }), 0x8a4f2a, [0, 0, -0.008], { ink: 0.002 });
  shop.bar(board, 'tool hook', [1.0, 0.782, 0.02], [1.0, 0.782, 0.08], 0.008, 0x334155, { ink: 0 });
  // Try square, resting with its blade on its own peg.
  const square = shop.group('try square');
  square.position.set(0.3, 0, 0.045);
  board.add(square);
  shop.box(square, 'square stock', [0.035, 0.2, 0.022], 0x7a4e2c, [0, 0.36, 0], flat);
  shop.box(square, 'square blade', [0.24, 0.035, 0.008], steel, [0.12, 0.52, 0], flat);
  shop.bar(board, 'tool hook', [0.42, 0.511, 0.02], [0.42, 0.511, 0.075], 0.008, 0x334155, { ink: 0 });
  s.put(shop.shelf(1.5, 0.45, [0.12, 0.7, 1.28, 1.8], 0x5d6b78), 2.9, 0, -1.98);
  for (const [x, y, c] of [[2.55, 0.12, 0xb7854f], [3.2, 0.7, 0x8fa88c], [2.6, 1.28, 0xb7854f]] as const) s.put(shop.crate([0.5, 0.34, 0.36], c), x, y, -1.98);
  s.put(shop.barrel(0x3f6b7a, 0.24, 0.7), -2.7, 0, -1.8);
  s.sides(-2.3, 2.5, 2.9, wall);
  s.nearWall(18, 2.9, 0, 2.5, wall);
  const views: Views = {
    DIRECTOR: { position: [0.1, 2.15, 3.5], target: [0, 1.0, -0.5] },
    VIEW_A: { position: [-2.2, 1.9, 2.0], target: [-0.1, 0.95, -0.5] },
    VIEW_B: { position: [0, 2.1, 1.6], target: [0, 0.9, -0.45] },
    VIEW_C: { position: [2.4, 1.9, 2.0], target: [0.1, 0.95, -0.5] },
  };
  const spots = {
    bench: { stand: { x: 0, z: -1.05, heading: 0 }, work: [0, 0.86, -0.45] } as Spot,
    benchLeft: { stand: { x: -0.7, z: -1.05, heading: 0 }, work: [-0.7, 0.86, -0.45] } as Spot,
    tools: { stand: { x: -0.6, z: -1.65, heading: Math.PI }, work: [-0.6, 1.5, -2.15] } as Spot,
  };
  return { bench, vice, board, spots, views };
}
