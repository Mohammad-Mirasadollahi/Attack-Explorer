import type { Spot, Stage, Views } from '../stage';

/** Records archive: lines of shelves with files and a reading table in front. The reader faces the viewer. */
export function archive(s: Stage, o: { wall?: number; floor?: number; files?: number[]; table?: number } = {}) {
  const { shop } = s;
  const wall = o.wall ?? 0xc8cfc4;
  const colors = o.files ?? [0x8a3b3b, 0x2f5d8a, 0x3f7f6b, 0xb08a3e];
  s.put(shop.floor(18, 5.6, o.floor ?? 0x6f7d86, 1.0), 0, 0, 0);
  s.put(shop.wall(18, 3.0, wall), 0, 0, -2.55);
  const shelves = [-3.3, -1.1, 1.1, 3.3].map((x, i) => {
    const g = s.put(shop.shelf(2.05, 0.4, [0.12, 0.6, 1.08, 1.56, 2.04], 0x75808a), x, 0, -2.22);
    for (const [j, y] of [0.12, 0.6, 1.08, 1.56].entries()) s.put(s.files(20 - ((i * 3 + j * 5) % 6), colors.slice((i + j) % 2, ((i + j) % 2) + 3), 0.085), x - ((i + j) % 2) * 0.1, y, -2.22);
    for (const k of [-0.55, 0.15]) s.put(shop.crate([0.5, 0.26, 0.32], 0xa8926a), x + k, 2.04, -2.22);
    return g;
  });
  const table = s.put(shop.desk(2.2, 0.85, o.table ?? 0x9c6b41, 0x4b3524, 0.8), 0, 0, -0.1);
  const ladder = s.put(shop.group('ladder'), 3.35, 0, -1.68);
  for (const x of [-0.2, 0.2]) shop.bar(ladder, 'ladder side', [x, 0, 0.3], [x, 2.1, -0.27], 0.032, 0xc9974f, { ink: 0.003 });
  for (let i = 1; i < 7; i++) shop.bar(ladder, 'ladder step', [-0.2, i * 0.29, 0.3 - i * 0.0787], [0.2, i * 0.29, 0.3 - i * 0.0787], 0.022, 0xc9974f, { ink: 0.002 });
  // It leans against a rail that runs along all shelves. A bracket holds the rail on the outer posts and on the posts between two shelves.
  const rail = s.put(shop.group('ladder rail'), 0, 2.0, -1.972);
  shop.bar(rail, 'rail tube', [-4.36, 0, 0], [4.36, 0, 0], 0.016, 0x475569, { ink: 0.002 });
  for (const x of [-4.302, -2.298, -2.102, -0.098, 0.098, 2.102, 2.298, 4.302]) {
    shop.box(rail, 'rail bracket plate', [0.04, 0.09, 0.012], 0x334155, [x, -0.045, -0.042], { bevel: 0.003, ink: 0.002 });
    shop.bar(rail, 'rail bracket', [x, 0, -0.04], [x, 0, 0], 0.01, 0x334155, { ink: 0.0015 });
    shop.bar(rail, 'rail clamp', [x - 0.014, 0, 0], [x + 0.014, 0, 0], 0.023, 0x334155, { ink: 0.002 });
  }
  for (const k of [-1, 1]) shop.bar(rail, 'rail end cap', [k * 4.35, 0, 0], [k * 4.375, 0, 0], 0.022, 0x334155, { ink: 0.002 });
  s.sides(-2.55, 2.6, 3.0, wall);
  s.nearWall(18, 3.0, 0, 2.65, wall);
  const views: Views = {
    DIRECTOR: { position: [0.1, 2.3, 4.0], target: [0, 1.05, -0.6] },
    VIEW_A: { position: [-2.5, 1.9, 2.2], target: [-0.1, 1.0, -0.6] },
    VIEW_B: { position: [0.05, 2.1, 1.9], target: [0, 0.9, -0.3] },
    VIEW_C: { position: [2.5, 1.9, 2.2], target: [0.1, 1.0, -0.6] },
  };
  const spots = {
    table: { stand: { x: 0, z: -0.88, heading: 0 }, work: [0, 0.8, -0.27] } as Spot,
    tableLeft: { stand: { x: -0.65, z: -0.88, heading: 0 }, work: [-0.65, 0.8, -0.27] } as Spot,
    front: { stand: { x: 0.4, z: 0.72, heading: Math.PI }, work: [0.4, 0.8, 0.12] } as Spot,
    shelf: { stand: { x: -1.1, z: -1.52, heading: Math.PI }, work: [-1.1, 1.08, -2.08] } as Spot,
  };
  return { shelves, table, ladder, spots, views };
}
