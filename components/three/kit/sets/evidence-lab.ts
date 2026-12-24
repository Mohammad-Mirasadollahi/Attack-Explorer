import type { Spot, Stage, Views } from '../stage';

/** Laboratory for comparing two pieces of evidence, left and right on a bright table. The examiner faces the viewer. */
export function evidenceLab(s: Stage, o: { wall?: number; floor?: number; table?: number } = {}) {
  const { shop } = s;
  const wall = o.wall ?? 0xd3e3e6;
  s.put(shop.floor(18, 4.8, o.floor ?? 0xb3bfc9, 0.6), 0, 0, 0);
  s.put(shop.wall(18, 2.85, wall), 0, 0, -2.1);
  const cabinet = s.put(shop.group('wall cabinet'), 0, 1.45, -1.88);
  shop.box(cabinet, 'cabinet box', [3.2, 0.7, 0.3], 0xf1f5f9, [0, 0, 0]);
  // The gaps between the doors are a dark plate behind them. Ink around such flat doors would break into loose dashes in a wide shot.
  shop.box(cabinet, 'cabinet gap', [3.14, 0.64, 0.01], 0x93a5b1, [0, 0.03, 0.148], { ink: 0, bevel: 0 });
  for (let i = 0; i < 4; i++) {
    shop.box(cabinet, 'cabinet door', [0.774, 0.628, 0.022], 0xe2ebf1, [-1.179 + i * 0.786, 0.036, 0.152], { ink: 0, bevel: 0.003 });
    shop.bar(cabinet, 'cabinet knob', [-1.2 + i * 0.8 + (i % 2 ? -0.3 : 0.3), 0.16, 0.17], [-1.2 + i * 0.8 + (i % 2 ? -0.3 : 0.3), 0.28, 0.17], 0.01, 0x94a3b8, { ink: 0 });
  }
  const side = s.put(shop.group('side bench'), 0, 0, -1.78);
  shop.box(side, 'side bench body', [4.4, 0.77, 0.5], 0x9fb4c0, [0, 0.09, 0]);
  shop.box(side, 'side bench plinth', [4.3, 0.1, 0.42], 0x5b6b78, [0, 0, 0], { ink: 0 });
  shop.box(side, 'side bench gap', [4.36, 0.73, 0.01], 0x6f8492, [0, 0.11, 0.248], { ink: 0, bevel: 0 });
  shop.box(side, 'side bench top', [4.5, 0.04, 0.56], 0xf1f5f9, [0, 0.86, 0], { bevel: 0.008 });
  for (let i = 0; i < 5; i++) {
    shop.box(side, 'side bench front', [0.858, 0.718, 0.022], 0xb1c4cf, [-1.744 + i * 0.872, 0.116, 0.252], { ink: 0, bevel: 0.003 });
    // Handles like those of the wall cabinet, near the edge where the door opens.
    const x = -1.744 + i * 0.872 + (i % 2 ? -0.34 : 0.34);
    shop.bar(side, 'side bench handle', [x, 0.58, 0.275], [x, 0.74, 0.275], 0.011, 0x64748b, { ink: 0 });
  }
  const scope = s.put(shop.group('microscope'), 1.5, 0.9, -1.75);
  // Turned to its side, because the curved arm, the slanted eyepiece and the lens over the stage make its outline.
  scope.rotation.y = 1.15;
  shop.box(scope, 'microscope foot', [0.15, 0.035, 0.25], 0x334155, [0, 0, 0.01], { bevel: 0.01 });
  const arm: [number, number][] = [[0.03, -0.075], [0.11, -0.105], [0.2, -0.11], [0.28, -0.085], [0.325, -0.03], [0.33, 0.035]];
  for (let i = 1; i < arm.length; i++) shop.bar(scope, 'microscope arm', [0, ...arm[i - 1]], [0, ...arm[i]], 0.021, 0xe2e8f0, { ink: 0.002 });
  shop.bar(scope, 'eyepiece tube', [0, 0.33, 0.03], [0, 0.42, -0.05], 0.022, 0xe2e8f0, { ink: 0.002 });
  shop.bar(scope, 'eyepiece', [0, 0.415, -0.0456], [0, 0.448, -0.075], 0.026, 0x1e293b, { ink: 0.002 });
  shop.bar(scope, 'lens turret', [0, 0.27, 0.035], [0, 0.32, 0.035], 0.032, 0x334155, { ink: 0.002 });
  shop.bar(scope, 'objective', [0, 0.185, 0.035], [0, 0.275, 0.035], 0.013, 0x94a3b8, { ink: 0.002 });
  shop.bar(scope, 'second objective', [0, 0.215, 0.085], [0, 0.275, 0.05], 0.011, 0x94a3b8, { ink: 0.002 });
  shop.box(scope, 'microscope stage', [0.15, 0.016, 0.17], 0x1e293b, [0, 0.145, 0.02], { ink: 0.002 });
  shop.bar(scope, 'focus knob', [-0.045, 0.085, -0.09], [0.045, 0.085, -0.09], 0.028, 0x1e293b, { ink: 0.002 });
  // Sample bottles with neck, cap and label.
  for (let i = 0; i < 5; i++) {
    const h = 0.13 + (i % 2) * 0.04;
    const g = s.put(shop.group('sample bottle'), -1.95 + i * 0.18, 0.9, -1.8);
    shop.bar(g, 'bottle', [0, 0, 0], [0, h, 0], 0.055, [0x8fc1d4, 0xd9b77a, 0xa7c9a0][i % 3], { ink: 0.003 });
    shop.bar(g, 'bottle neck', [0, h, 0], [0, h + 0.03, 0], 0.026, 0xdbe7ee, { ink: 0.002 });
    shop.bar(g, 'bottle cap', [0, h + 0.03, 0], [0, h + 0.06, 0], 0.031, 0x1e293b, { ink: 0.002 });
    shop.box(g, 'bottle label', [0.06, 0.06, 0.004], 0xffffff, [0, h * 0.3, 0.054], { ink: 0, bevel: 0 });
  }
  // Rack with test tubes, and a sink.
  const tubes = s.put(shop.group('test tube rack'), -0.85, 0.9, -1.75);
  for (const y of [0, 0.1]) shop.box(tubes, 'rack board', [0.42, 0.014, 0.09], 0xb98a5a, [0, y, 0], { ink: 0.002 });
  for (const x of [-0.2, 0.2]) shop.box(tubes, 'rack end', [0.014, 0.12, 0.09], 0xb98a5a, [x, 0, 0], { ink: 0.002 });
  for (let i = 0; i < 6; i++) shop.bar(tubes, 'test tube', [-0.15 + i * 0.06, 0.014, 0], [-0.15 + i * 0.06, 0.17, 0], 0.014, [0x5fb3d4, 0xd46a6a, 0xe6c15c][i % 3], { ink: 0.002 });
  shop.box(s.root, 'sink', [0.5, 0.008, 0.34], 0x7f909c, [0.75, 0.899, -1.76], { ink: 0.003 });
  shop.bar(s.root, 'tap', [0.75, 0.9, -1.97], [0.75, 1.14, -1.97], 0.016, 0xcbd5e1, { ink: 0.002 });
  shop.bar(s.root, 'tap spout', [0.75, 1.14, -1.98], [0.75, 1.12, -1.8], 0.014, 0xcbd5e1, { ink: 0.002 });
  const table = s.put(shop.desk(2.3, 0.8, 0xe8edf2, 0x475569, 0.82), 0, 0, 0);
  s.contact(table, 2.3, 0.8, 0.82);
  s.sides(-2.1, 2.3, 2.85, wall);
  s.nearWall(18, 2.85, 0, 2.3, wall);
  const views: Views = {
    DIRECTOR: { position: [0.05, 2.05, 2.7], target: [0, 0.98, -0.3] },
    VIEW_A: { position: [-1.7, 1.75, 1.6], target: [-0.2, 0.92, -0.2] },
    VIEW_B: { position: [0, 2.15, 1.3], target: [0, 0.85, -0.15] },
    VIEW_C: { position: [1.7, 1.75, 1.6], target: [0.2, 0.92, -0.2] },
  };
  const spots = {
    middle: { stand: { x: 0, z: -0.76, heading: 0 }, work: [0, 0.82, -0.18] } as Spot,
    left: { stand: { x: -0.55, z: -0.76, heading: 0 }, work: [-0.55, 0.82, -0.18] } as Spot,
    right: { stand: { x: 0.55, z: -0.76, heading: 0 }, work: [0.55, 0.82, -0.18] } as Spot,
  };
  return { cabinet, side, table, spots, views };
}
