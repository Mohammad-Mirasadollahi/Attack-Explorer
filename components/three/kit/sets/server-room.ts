import type { Spot, Stage, Views } from '../stage';

/** Machine room: racks along the back wall, cable tray, console table. `racks[i].slot(n)` takes a server. */
export function serverRoom(s: Stage, o: { wall?: number; floor?: number; lamp?: number } = {}) {
  const { shop } = s;
  const wall = o.wall ?? 0xc6d3de;
  s.put(shop.floor(18, 5.2, o.floor ?? 0x9fb0bd, 0.6), 0, 0, 0);
  s.put(shop.wall(18, 2.95, wall), 0, 0, -2.3);
  const racks = [-2.1, -1.3, -0.5, 0.3].map((x) => s.put(s.open(shop.rack(2.0, 0x3b4a5c)), x, 0, -1.78));
  const servers = racks.map((r, i) =>
    [1, 4, 7, 10, 13, 16].map((n, j) => {
      const g = shop.server((i + j) % 3 ? 0x475569 : 0x5b6b7f, o.lamp ?? 0x22c55e);
      g.position.copy(r.slot(n)).add(r.position);
      s.root.add(g);
      return g;
    }),
  );
  const tray = s.put(shop.group('cable tray'), -0.9, 2.32, -1.78);
  for (const z of [-1, 1]) shop.box(tray, 'tray side', [3.6, 0.07, 0.02], 0x94a3b8, [0, 0, z * 0.16], { ink: 0.003 });
  shop.box(tray, 'tray floor', [3.6, 0.012, 0.3], 0x94a3b8, [0, 0, 0], { ink: 0, bevel: 0 });
  for (const [i, c] of [0x2563eb, 0xd97706, 0x334155].entries()) shop.bar(tray, 'tray cable', [-1.78, 0.03, -0.08 + i * 0.08], [1.78, 0.03, -0.08 + i * 0.08], 0.022, c, { ink: 0 });
  // Bundles come down from the tray into every rack.
  for (const [i, x] of [-1.2, -0.4, 0.4, 1.2].entries()) shop.cable(tray, 'rack cable', [[x, 0.03, 0.1], [x, 0.02, 0.2], [x + 0.02, -0.15, 0.2], [x, -0.33, 0.12]], 0.02, [0x2563eb, 0xd97706][i % 2], { ink: 0.002 });
  for (const x of [-1.6, 1.6]) shop.bar(tray, 'tray hanger', [x, 0, -0.16], [x, 0.28, -0.5], 0.012, 0x64748b, { ink: 0 });
  const table = s.put(shop.desk(1.4, 0.7, 0xd5dde5, 0x475569, 0.9), 2.3, 0, -0.75);
  const cooler = s.put(shop.group('cooling unit'), 3.75, 0, -1.85);
  shop.box(cooler, 'cooler case', [1.0, 2.0, 0.7], 0xe5ebf1, [0, 0, 0]);
  for (let i = 0; i < 9; i++) shop.box(cooler, 'cooler slat', [0.8, 0.03, 0.012], 0x94a3b8, [0, 1.15 + i * 0.075, 0.352], { ink: 0, bevel: 0 });
  shop.box(cooler, 'cooler panel', [0.22, 0.14, 0.012], 0x1e293b, [0.25, 0.9, 0.352], { ink: 0.002 });
  s.along(s.open(cooler));
  s.open(tray);
  s.sides(-2.3, 2.5, 2.95, wall);
  s.nearWall(18, 2.95, 0, 2.5, wall);
  const views: Views = {
    DIRECTOR: { position: [0.3, 2.3, 4.1], target: [0.3, 1.05, -0.8] },
    VIEW_A: { position: [-2.4, 1.9, 1.9], target: [-0.7, 1.05, -1.1] },
    VIEW_B: { position: [-0.4, 1.9, 1.6], target: [-0.4, 1.05, -1.1] },
    VIEW_C: { position: [3.6, 1.9, 1.9], target: [1.9, 1.0, -0.7] },
  };
  const spots = {
    rack: { stand: { x: -0.5, z: -0.82, heading: Math.PI }, work: [-0.5, 1.05, -1.36] } as Spot,
    rackRight: { stand: { x: 0.3, z: -0.82, heading: Math.PI }, work: [0.3, 1.05, -1.36] } as Spot,
    console: { stand: { x: 2.3, z: -1.43, heading: 0 }, work: [2.3, 0.9, -0.88] } as Spot,
  };
  return { racks, servers, tray, table, spots, views };
}
