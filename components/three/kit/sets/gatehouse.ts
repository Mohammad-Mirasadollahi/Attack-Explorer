import type { Spot, Stage, Views } from '../stage';

/** Guarded entrance: a wall across the view with a sliding door, a guard's desk outside it, a room inside it. */
export function gatehouse(s: Stage, o: { wall?: number; floor?: number; inside?: number } = {}) {
  const { shop } = s;
  const wall = o.wall ?? 0xcbd3da;
  s.put(shop.floor(18, 5.2, o.floor ?? 0x8e979f, 1.0), 0, 0, 0);
  s.street(-4.2, -6.6);
  // The gate window: whoever arrives from the street is seen here first.
  s.put(shop.wall(9.6, 2.9, wall, [{ at: 0.05, width: 1.4, height: 2.05, sill: 1.0 }]), -4.2, 0, -2.3);
  shop.box(s.root, 'glazing bar', [0.035, 1.03, 0.04], 0x7a7f83, [-4.15, 1.01, -2.3], { ink: 0.002 });
  s.put(shop.chair(0x3b5876), -0.72, 0, -1.86, -0.35);
  s.put(shop.wall(8.4, 2.9, o.inside ?? 0xc3cfd2), 4.8, 0, -2.3);
  // The cut edge of the dividing wall ends behind the door opening, so the way through stays visible.
  s.put(s.along(s.open(shop.wall(2.35, 2.9, wall, [{ at: -0.45, width: 1.0, height: 2.18 }]))), 0.6, 0, -1.09, Math.PI / 2);
  const door = s.slidingDoor(0.6, -0.64, -1);
  const desk = s.put(shop.desk(1.3, 0.62, 0x6f5a45, 0x334155, 0.95), -1.5, 0, -1.3);
  // A frame in another colour on both faces shows where the wall has its opening.
  for (const k of [-1, 1]) {
    for (const z of [-1.17, -0.11]) shop.box(s.root, 'door frame', [0.03, 2.24, 0.09], 0x334e5c, [0.6 + k * 0.08, 0, z], { ink: 0.003 });
    shop.box(s.root, 'door frame', [0.03, 0.09, 1.15], 0x334e5c, [0.6 + k * 0.08, 2.18, -0.64], { ink: 0.003 });
  }
  // People come in by the street door on the left. A fence across the room leaves only the lane of the turnstile.
  s.put(shop.door(1.0, 2.1, 0x47617a), -5.05, 0, -0.02, Math.PI / 2);
  const fence = (from: number, to: number) => {
    const n = Math.max(1, Math.round((to - from) / 0.9));
    for (let i = 0; i <= n; i++) shop.bar(s.root, 'fence post', [-3.45, 0, from + ((to - from) * i) / n], [-3.45, 1.0, from + ((to - from) * i) / n], 0.026, 0x94a3b8, { ink: 0.003 });
    for (const [y, r] of [[1.0, 0.026], [0.55, 0.014], [0.15, 0.014]]) shop.bar(s.root, 'fence bar', [-3.45, y, from], [-3.45, y, to], r, y > 0.9 ? 0xd97706 : 0x94a3b8, { ink: 0.003 });
  };
  fence(-2.2, -0.5);
  fence(0.42, 2.4);
  s.put(shop.shelf(1.7, 0.4, [0.12, 0.62, 1.12, 1.62], 0x75808a), 3.1, 0, -2.0);
  for (const y of [0.62, 1.12]) s.put(s.files(16, [0x2f5d8a, 0x8a3b3b, 0xb08a3e]), 3.1, y, -2.0);
  const table = s.put(shop.desk(1.4, 0.7, 0xb98a5a, 0x475569, 0.82), 2.75, 0, -0.6);
  // What a guard needs: a screen, a key cabinet, a pass sign and a red-and-white barrier post.
  s.put(shop.monitor(0x16324a, 0.42), -1.98, 0.95, -1.36, Math.PI - 0.4);
  const keys = s.put(shop.group('key cabinet'), -2.75, 1.25, -2.17);
  shop.box(keys, 'key cabinet case', [0.7, 0.62, 0.09], 0x47617a, [0, 0, 0]);
  shop.box(keys, 'key cabinet back', [0.62, 0.54, 0.006], 0xe8edf2, [0, 0.04, 0.046], { ink: 0, bevel: 0 });
  for (let i = 0; i < 5; i++) for (const y of [0.42, 0.2]) {
    shop.bar(keys, 'key hook', [-0.24 + i * 0.12, y + 0.1, 0.046], [-0.24 + i * 0.12, y + 0.1, 0.07], 0.005, 0x64748b, { ink: 0 });
    if ((i + y * 10) % 3 > 0.5) shop.box(keys, 'hanging key', [0.018, 0.09, 0.008], 0xd4a017, [-0.24 + i * 0.12, y + 0.015, 0.058], { ink: 0.0015, bevel: 0.002 });
  }
  // Three-armed turnstile at the open end of the fence, with its card reader.
  const turnstile = s.put(shop.group('turnstile'), -3.45, 0, -0.35);
  shop.box(turnstile, 'turnstile case', [0.75, 0.95, 0.24], 0xb6c2cd, [0, 0, 0], { bevel: 0.03 });
  shop.box(turnstile, 'turnstile top', [0.77, 0.03, 0.26], 0x334155, [0, 0.95, 0]);
  shop.box(turnstile, 'card reader', [0.14, 0.02, 0.12], 0x22c55e, [0.22, 0.98, 0], { ink: 0.002 });
  shop.bar(turnstile, 'turnstile hub', [0, 0.78, 0.12], [0, 0.78, 0.2], 0.07, 0x334155);
  // One arm bars the lane at hip height, the other two point down along the housing.
  shop.bar(turnstile, 'turnstile arm', [0, 0.8, 0.18], [0, 0.8, 0.7], 0.022, 0xe2e8f0, { ink: 0.003 });
  for (const x of [-0.24, 0.24]) shop.bar(turnstile, 'turnstile arm', [0, 0.77, 0.18], [x, 0.42, 0.24], 0.022, 0xe2e8f0, { ink: 0.003 });
  const sign = s.put(shop.group('pass sign'), -0.35, 1.5, -2.21);
  shop.box(sign, 'sign plate', [0.5, 0.62, 0.02], 0x1d4ed8, [0, 0, 0]);
  shop.box(sign, 'pass card', [0.32, 0.42, 0.008], 0xffffff, [0, 0.1, 0.012], { ink: 0, bevel: 0 });
  shop.bar(sign, 'pass head', [0, 0.38, 0.018], [0, 0.38, 0.026], 0.055, 0x1d4ed8, { ink: 0 });
  shop.box(sign, 'pass shoulders', [0.18, 0.09, 0.008], 0x1d4ed8, [0, 0.21, 0.018], { ink: 0 });
  shop.box(sign, 'pass line', [0.22, 0.025, 0.008], 0x64748b, [0, 0.145, 0.018], { ink: 0, bevel: 0 });
  s.sides(-2.3, 2.5, 2.9, wall);
  s.nearWall(18, 2.9, 0, 2.5, wall);
  const views: Views = {
    DIRECTOR: { position: [0.2, 2.4, 4.2], target: [0.1, 1.05, -0.6] },
    VIEW_A: { position: [-0.7, 2.1, 2.9], target: [-2.2, 1.0, -0.9] },
    VIEW_B: { position: [-0.6, 2.0, 2.1], target: [-0.3, 1.05, -0.7] },
    VIEW_C: { position: [2.9, 1.9, 2.3], target: [1.4, 1.0, -0.7] },
  };
  const spots = {
    guard: { stand: { x: -1.45, z: -1.94, heading: 0 }, work: [-1.45, 0.95, -1.42] } as Spot,
    visitor: { stand: { x: -1.45, z: -0.62, heading: Math.PI }, work: [-1.45, 0.95, -1.14] } as Spot,
    door: { stand: { x: -0.02, z: -0.2, heading: Math.PI / 2 }, work: [0.41, 1.06, -0.26] } as Spot,
    inside: { stand: { x: 1.35, z: -0.64, heading: Math.PI / 2 }, work: [1.9, 0.9, -0.64] } as Spot,
    insideTable: { stand: { x: 2.75, z: -1.28, heading: 0 }, work: [2.75, 0.82, -0.75] } as Spot,
  };
  return { door, desk, turnstile, table, spots, views };
}
