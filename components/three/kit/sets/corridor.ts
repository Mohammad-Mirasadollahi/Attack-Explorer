import type { Spot, Stage, Views } from '../stage';

/** Corridor with numbered doors in the back wall and a cleared place behind each. `doors[i]` opens towards the viewer. */
export function corridor(s: Stage, o: { wall?: number; floor?: number; door?: number; doors?: number[] } = {}) {
  const { shop } = s;
  const wall = o.wall ?? 0xdcd6e2;
  const at = o.doors ?? [-2.6, 0, 2.6];
  s.put(shop.floor(18, 6.2, o.floor ?? 0x7f7a8c, 1.0), 0, 0, -0.9);
  s.put(shop.wall(18, 2.9, wall, at.map((x) => ({ at: x, width: 0.95, height: 2.1 }))), 0, 0, -1.3);
  s.put(shop.wall(18, 2.9, 0xbfc9d4), 0, 0, -3.8);
  // Rooms behind the doors.
  for (const x of [-1.3, 1.3, -3.9, 3.9]) if (at.length === 3) s.put(s.along(shop.wall(2.4, 2.9, 0xbfc9d4)), x, 0, -2.56, Math.PI / 2);
  // Runner on the floor and lamps between the doors.
  shop.box(s.root, 'carpet', [10.2, 0.008, 1.5], 0x7a3b4b, [0, 0, 0.1], { bevel: 0, ink: 0.002 });
  for (const z of [-0.6, 0.8]) shop.box(s.root, 'carpet edge', [10.2, 0.0095, 0.05], 0xd2b48c, [0, 0, z], { bevel: 0, ink: 0 });
  for (const x of at.slice(1).map((a, i) => (a + at[i]) / 2 - 0.1)) {
    shop.box(s.root, 'lamp plate', [0.1, 0.2, 0.03], 0xb98a3e, [x, 1.82, -1.215], { ink: 0.002 });
    shop.bar(s.root, 'lamp shade', [x, 1.9, -1.13], [x, 2.12, -1.13], 0.075, 0xffedc2, { glow: 0.35, ink: 0.003 });
    shop.bar(s.root, 'lamp arm', [x, 1.9, -1.21], [x, 1.93, -1.13], 0.012, 0xb98a3e, { ink: 0 });
  }
  const cabinets = at.map((x) => {
    const g = s.put(shop.group('steel cabinet'), x, 0, -3.45);
    shop.box(g, 'cabinet case', [0.95, 1.5, 0.5], 0x7d93a6, [0, 0, 0]);
    for (let i = 0; i < 4; i++) {
      shop.box(g, 'cabinet drawer', [0.87, 0.33, 0.016], 0x8fa5b8, [0, 0.06 + i * 0.36, 0.252], { ink: 0.003 });
      shop.bar(g, 'drawer handle', [-0.1, 0.26 + i * 0.36, 0.28], [0.1, 0.26 + i * 0.36, 0.28], 0.01, 0xe2e8f0, { ink: 0 });
    }
    return g;
  });
  const doors = at.map((x) => s.put(shop.door(0.95, 2.1, o.door ?? 0x8a5a34), x, 0, -1.3));
  const plates = at.map((x, i) => {
    const g = s.put(shop.group(`door plate ${i + 1}`), x + 0.72, 1.45, -1.22);
    shop.box(g, 'plate', [0.2, 0.16, 0.014], 0xf8fafc, [0, 0, 0], { ink: 0.003 });
    for (let k = 0; k <= i; k++) shop.box(g, 'plate mark', [0.018, 0.09, 0.006], 0x1e293b, [(k - i / 2) * 0.04, 0.035, 0.008], { ink: 0, bevel: 0 });
    return g;
  });
  s.sides(-1.3, 2.1, 2.9, wall);
  s.nearWall(18, 2.9, 0, 2.1, wall);
  const views: Views = {
    DIRECTOR: { position: [0.1, 2.2, 4.2], target: [0, 1.1, -1.0] },
    VIEW_A: { position: [-2.9, 1.9, 1.8], target: [-1.6, 1.1, -1.2] },
    VIEW_B: { position: [0.2, 1.9, 1.8], target: [0, 1.1, -1.2] },
    VIEW_C: { position: [2.9, 1.9, 1.8], target: [1.6, 1.1, -1.2] },
  };
  const spots = Object.fromEntries(at.map((x, i) => [`door${i + 1}`, { stand: { x: x + 0.12, z: -0.62, heading: Math.PI }, work: [x + 0.27, 1.05, -1.16] } as Spot])) as Record<string, Spot>;
  return { doors, plates, cabinets, spots, views };
}
