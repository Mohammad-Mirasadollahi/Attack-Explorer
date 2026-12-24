import * as THREE from 'three';
import type { Spot, Stage, Views } from '../stage';

/** Watch room: a wall of screens, a long desk with two places. The watchers sit side-on to the viewer and face the screens on the right-hand wall. */
export function controlRoom(s: Stage, o: { wall?: number; floor?: number; screens?: (THREE.Texture | number)[] } = {}) {
  const { shop } = s;
  const wall = o.wall ?? 0x5f7387;
  const pictures = o.screens ?? [0x16324a, 0x16324a, 0x16324a, 0x16324a, 0x16324a, 0x16324a];
  s.put(shop.floor(18, 5.2, o.floor ?? 0x55606e, 1.0), 0, 0, 0);
  s.put(shop.wall(18, 3.0, wall), 0, 0, -2.3);
  s.put(s.along(s.open(shop.wall(4.8, 3.0, wall))), 3.0, 0, 0.1, Math.PI / 2);
  const frame = s.put(shop.group('screen wall'), 2.89, 1.05, -0.2, -Math.PI / 2);
  s.along(frame);
  shop.box(frame, 'screen frame', [3.9, 1.62, 0.08], 0x1e293b, [0, 0, 0]);
  const screens = pictures.map((p, i) => {
    const m = shop.monitor(p, 1.2);
    // Only its case and screen are used; foot and stem would stand in the air.
    m.children.filter((c) => /foot|stem/.test(c.name)).forEach((c) => (c.visible = false));
    m.position.set(-1.27 + (i % 3) * 1.27, i < 3 ? 0.72 : -0.06, 0.07);
    frame.add(m);
    if (typeof p === 'number') {
      // Curves, bars and a floor plan in turn, so that a plain screen reads as a screen.
      const glow = { ink: 0, bevel: 0, glow: 0.5 };
      const line = [0x67e8f9, 0x86efac, 0xfcd34d][i % 3];
      shop.box(m, 'screen heading', [0.5, 0.03, 0.002], 0xcbd5e1, [-0.27, 0.72, -0.006], glow);
      if (i % 3 === 1) for (let k = 0; k < 9; k++) shop.box(m, 'screen bar', [0.07, 0.12 + ((k * 7) % 5) * 0.075, 0.002], line, [-0.44 + k * 0.11, 0.2, -0.006], glow);
      else if (i % 3 === 0) {
        const y = (k: number) => 0.3 + ((k * 5) % 7) * 0.045;
        for (let k = 0; k < 9; k++) shop.bar(m, 'screen curve', [-0.48 + k * 0.106, y(k), -0.005], [-0.48 + (k + 1) * 0.106, y(k + 1), -0.005], 0.007, line, glow);
        for (const h of [0.25, 0.4, 0.55]) shop.box(m, 'screen grid', [1.0, 0.004, 0.002], 0x3f5f7a, [0, h, -0.0065], glow);
      } else {
        for (const [x, y0, w, h] of [[-0.3, 0.45, 0.4, 0.2], [0.2, 0.45, 0.46, 0.2], [-0.4, 0.2, 0.2, 0.2], [0.08, 0.2, 0.62, 0.2]]) shop.box(m, 'screen room', [w, h, 0.002], 0x2c5876, [x, y0, -0.006], glow);
        for (const [x, y0] of [[-0.3, 0.53], [0.3, 0.55], [0.1, 0.3]]) shop.box(m, 'screen dot', [0.04, 0.04, 0.002], line, [x, y0, -0.004], glow);
      }
    }
    return m;
  });
  // The long side of the desk runs front to back.
  const place = s.put(shop.group('watch desk'), 1.0, 0, -0.35, -Math.PI / 2);
  const desk = s.put(shop.desk(3.2, 0.8, 0xc9d3dc, 0x334155, 0.76), 0, 0, 0, Math.PI, place);
  const monitors = [-1.2, 0.3].map((x) => s.put(shop.monitor(0x16324a, 0.5), x, 0.76, -0.16, 0.25, place));
  for (const m of monitors) for (let k = 0; k < 4; k++) shop.box(m, 'screen row', [0.36 - (k % 2) * 0.12, 0.018, 0.002], k ? 0x67e8f9 : 0xcbd5e1, [-0.03 - (k % 2) * 0.06, 0.33 - k * 0.05, -0.006], { ink: 0, bevel: 0, glow: 0.5 });
  for (const x of [-0.72, 0.78]) s.put(shop.keyboard(), x, 0.76, 0.2, 0, place);
  // Pushed back to the wall while the watch stands.
  for (const x of [-1.5, -2.3]) s.put(shop.chair(0x2f4858), x, 0, -1.85, 0.3);
  s.put(shop.document(), 1.38, 0.76, 0.1, 0.2, place);
  shop.bar(place, 'mug', [1.3, 0.76, -0.22], [1.3, 0.85, -0.22], 0.038, 0xd97706, { ink: 0.003 });
  shop.bar(place, 'mug opening', [1.3, 0.8505, -0.22], [1.3, 0.8515, -0.22], 0.031, 0x3b2314, { ink: 0 });
  shop.put(place, 'mug handle', new THREE.TorusGeometry(0.024, 0.007, 8, 18), 0xd97706, [1.345, 0.805, -0.22], { ink: 0.002 });
  const cabinet = s.put(shop.group('log cabinet'), -3.4, 0, -1.95);
  shop.box(cabinet, 'log cabinet case', [1.3, 0.9, 0.42], 0x7d93a6, [0, 0, 0]);
  for (const x of [-0.32, 0.32]) shop.box(cabinet, 'log cabinet door', [0.6, 0.8, 0.014], 0x8fa5b8, [x, 0.05, 0.212], { ink: 0.003 });
  s.put(s.files(12, [0x2f5d8a, 0x8a3b3b, 0x3f7f6b]), -3.4, 0.9, -1.95);
  s.sides(-2.3, 2.5, 3.0, wall);
  s.nearWall(18, 3.0, 0, 2.5, wall);
  const views: Views = {
    DIRECTOR: { position: [-1.5, 2.2, 3.7], target: [1.0, 1.1, -0.5] },
    VIEW_A: { position: [-2.2, 1.9, 1.6], target: [1.0, 1.1, -0.5] },
    VIEW_B: { position: [-0.7, 1.9, 1.9], target: [0.9, 1.0, -0.4] },
    VIEW_C: { position: [2.4, 2.1, 2.2], target: [0.4, 1.0, -0.5] },
  };
  const spots = {
    back: { stand: { x: 0.27, z: -1.07, heading: Math.PI / 2 }, work: [0.8, 0.76, -1.07] } as Spot,
    front: { stand: { x: 0.27, z: 0.43, heading: Math.PI / 2 }, work: [0.8, 0.76, 0.43] } as Spot,
    supervisor: { stand: { x: -1.0, z: -0.5, heading: Math.PI / 2 }, work: [-0.6, 1.0, -0.5] } as Spot,
  };
  return { frame, screens, desk, monitors, spots, views };
}
