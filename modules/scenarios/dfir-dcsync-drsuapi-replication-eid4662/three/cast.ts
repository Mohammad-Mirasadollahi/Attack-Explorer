import * as THREE from 'three';
import { Stage, during, type Place } from '@/components/three/kit/stage';
import { markEffect } from '@/components/three/kit/tags';

export { during };

export const RED = 0xe11d48;
export const GOLD = 0xe3a81c;
export const GREEN = 0x16a34a;
export const BLUE = 0x2563eb;

/** People and things of the key office. Red belongs to the stranger, gold to the office, green to the repair. `Stage.scene()` frees the set with `shop.dispose()`. */
export class Cast extends Stage {
  stranger(at: Place) {
    return this.person({ name: 'stranger', top: 'jacket', topColor: 0xb4233f, trousers: 0x27303f, hair: 'short', hairColor: 0x2b1d14, headwear: 'cap', headwearColor: 0x6e1526 }, at);
  }

  clerk(at: Place) {
    return this.person({ name: 'clerk', top: 'shirt', topColor: 0xf4efe4, vest: 0x2f5d8a, trousers: 0x3b4252, hair: 'bun', hairColor: 0x5a3a22 }, at);
  }

  /** The key itself lies flat along x, with its teeth at +x. A blank has no teeth yet. */
  bigKey(color: number, name = 'large key') {
    const g = this.shop.group(name);
    const ring = this.shop.put(g, 'key ring', new THREE.TorusGeometry(0.036, 0.011, 12, 28), color, [-0.09, 0.011, 0], { ink: 0.002 });
    ring.rotation.x = Math.PI / 2;
    this.shop.bar(g, 'key shaft', [-0.052, 0.011, 0], [0.13, 0.011, 0], 0.011, color, { ink: 0.002 });
    const teeth = [0.075, 0.1, 0.123].map((x, i) => this.shop.box(g, 'key tooth', [0.015, 0.016, [0.04, 0.026, 0.046][i]], color, [x, 0.003, [0.028, 0.021, 0.031][i]], { bevel: 0.002, ink: 0.002 }));
    return Object.assign(g, { cut: (done: boolean) => teeth.forEach((m) => (m.visible = done)) });
  }

  /** One gold mark: the right to order copies. */
  mark(parent: THREE.Object3D, x: number, y: number, z: number, r = 0.026) {
    const g = this.put(this.shop.group('gold mark'), x, y, z, 0, parent);
    this.shop.bar(g, 'mark disc', [0, 0, 0], [0, 0.012, 0], r, GOLD, { ink: 0.002 });
    this.shop.bar(g, 'mark centre', [0, 0.012, 0], [0, 0.0135, 0], r * 0.55, 0xfff1c2, { ink: 0 });
    return g;
  }

  /** Order pass, long side along z. The figure shows whose pass it is, the two marks what it allows. */
  pass() {
    const g = this.shop.group('order pass');
    this.shop.box(g, 'pass card', [0.17, 0.008, 0.25], 0xfdf6e6, [0, 0, 0], { bevel: 0.003, ink: 0.003 });
    this.shop.box(g, 'pass band', [0.17, 0.0025, 0.045], RED, [0, 0.0075, -0.1], { ink: 0, bevel: 0 });
    this.figure(g, 0, 0.0085, -0.025, 0.8);
    for (const x of [-0.038, 0.038]) this.mark(g, x, 0.007, 0.075);
    return g;
  }

  /** Flat sign of a person. */
  figure(parent: THREE.Object3D, x: number, y: number, z: number, k = 1, color = 0x475569) {
    this.shop.bar(parent, 'figure head', [x, y, z - 0.026 * k], [x, y + 0.003, z - 0.026 * k], 0.017 * k, color, { ink: 0 });
    this.shop.box(parent, 'figure shoulders', [0.062 * k, 0.003, 0.034 * k], color, [x, y, z + 0.018 * k], { ink: 0, bevel: 0.001 });
  }

  /** Flat sign of a branch house. */
  house(parent: THREE.Object3D, x: number, y: number, z: number, k = 1, color = BLUE) {
    this.shop.box(parent, 'house sign', [0.056 * k, 0.003, 0.038 * k], color, [x, y, z + 0.013 * k], { ink: 0, bevel: 0 });
    const roof = new THREE.Shape([new THREE.Vector2(-0.038 * k, 0), new THREE.Vector2(0.038 * k, 0), new THREE.Vector2(0, 0.036 * k)]);
    const m = this.shop.put(parent, 'house roof', new THREE.ExtrudeGeometry(roof, { depth: 0.003, bevelEnabled: false }), color, [x, y + 0.003, z - 0.006 * k], { ink: 0 });
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
  }

  /** Lamp on a stem. The lights show one at a time. */
  lamp(x: number, y: number, z: number, stem = 0.12, r = 0.03, parent: THREE.Object3D = this.root) {
    const g = this.put(this.shop.group('signal lamp'), x, y, z, 0, parent);
    this.shop.bar(g, 'lamp foot', [0, 0, 0], [0, 0.012, 0], r * 1.3, 0x334155, { ink: 0.002 });
    this.shop.bar(g, 'lamp stem', [0, 0.01, 0], [0, stem, 0], r * 0.3, 0x475569, { ink: 0 });
    this.shop.put(g, 'lamp glass', new THREE.SphereGeometry(r, 18, 12), 0x94a3b8, [0, stem + r * 0.8, 0], { ink: 0.002 });
    const light = (name: string, color: number) => {
      const m = markEffect(this.shop.put(g, name, new THREE.SphereGeometry(r * 1.12, 18, 12), color, [0, stem + r * 0.8, 0], { ink: 0, glow: 0.8 }), 'The lamp while it is on.');
      m.visible = false;
      return m;
    };
    return { g, green: light('green light', 0x0fbf4f), red: light('red light', 0xff0a1e) };
  }
}
