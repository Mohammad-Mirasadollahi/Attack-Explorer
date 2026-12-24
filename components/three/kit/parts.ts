import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { AnimeMaterialLibrary } from '../anime-toon-materials';
import { movedBy } from './tags';

/**
 * Real objects at real size, in metres. Each stands on y = 0 and faces +Z.
 * These are single objects. A scene arranges its own; the kit never supplies a finished room.
 */

type V3 = [number, number, number];
export interface Finish { glow?: number; opacity?: number; bevel?: number; ink?: number; map?: THREE.Texture }

const INK = 0.005;

/** Object that opens. `open` takes 0 to 1. The scene must declare what opens it, normally a hand: movedBy(leaf, ...). */
export interface Opening { open: (k: number) => void }

export class Workshop {
  private readonly made: { dispose: () => void }[] = [];
  private readonly mats = new Map<string, THREE.Material>();
  constructor(private readonly lib: AnimeMaterialLibrary) {}

  dispose(): void {
    for (const m of this.made) m.dispose();
  }

  keep<T extends { dispose: () => void }>(x: T): T {
    this.made.push(x);
    return x;
  }

  paint(color: number, f: Finish = {}): THREE.Material {
    const key = `${color}|${f.glow ?? 0}|${f.opacity ?? 1}|${f.map?.uuid ?? ''}`;
    let m = this.mats.get(key);
    if (!m) {
      m = this.keep(this.lib.createToonMaterial(color, {
        emissive: f.glow ? color : 0,
        emissiveIntensity: f.glow ?? 0,
        transparent: (f.opacity ?? 1) < 1,
        opacity: f.opacity ?? 1,
        map: f.map,
      }));
      this.mats.set(key, m);
    }
    return m;
  }

  /** Adds a shape with its ink line. The line has the same width on every side. */
  put(parent: THREE.Object3D, name: string, g: THREE.BufferGeometry, color: number, at: V3, f: Finish = {}): THREE.Mesh {
    this.keep(g);
    const o = new THREE.Mesh(g, this.paint(color, f));
    o.name = name;
    o.position.set(...at);
    o.castShadow = (f.opacity ?? 1) === 1;
    o.receiveShadow = true;
    const ink = f.ink ?? INK;
    if (ink > 0 && (f.opacity ?? 1) === 1) {
      g.computeBoundingBox();
      const s = g.boundingBox!.getSize(new THREE.Vector3());
      const c = g.boundingBox!.getCenter(new THREE.Vector3());
      const line = new THREE.Mesh(g, this.lib.inkOutlineMaterial);
      line.scale.set(1 + (2 * ink) / Math.max(s.x, 0.01), 1 + (2 * ink) / Math.max(s.y, 0.01), 1 + (2 * ink) / Math.max(s.z, 0.01));
      line.position.copy(c).sub(c.clone().multiply(line.scale));
      line.raycast = () => {};
      o.add(line);
    }
    parent.add(o);
    return o;
  }

  /** Box with softened edges. `at` is the middle of its underside. */
  box(parent: THREE.Object3D, name: string, size: V3, color: number, at: V3, f: Finish = {}): THREE.Mesh {
    const r = Math.min(f.bevel ?? 0.012, Math.min(...size) * 0.45);
    // Small edges need no curve, and flat ones no edge at all. One rounded box costs up to 300 triangles.
    const g = r < 0.0015 ? new THREE.BoxGeometry(...size) : new RoundedBoxGeometry(...size, r < 0.02 ? 1 : 2, r);
    return this.put(parent, name, g, color, [at[0], at[1] + size[1] / 2, at[2]], f);
  }

  /** Round bar or drum between two points. */
  bar(parent: THREE.Object3D, name: string, from: V3, to: V3, radius: number, color: number, f: Finish = {}): THREE.Mesh {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const o = this.put(parent, name, new THREE.CylinderGeometry(radius, radius, a.distanceTo(b), radius > 0.05 ? 28 : 10), color, a.clone().add(b).multiplyScalar(0.5).toArray() as V3, f);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
    return o;
  }

  /** Flexible cable or hose through the given points. */
  cable(parent: THREE.Object3D, name: string, points: V3[], radius: number, color: number, f: Finish = {}): THREE.Mesh {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.25);
    return this.put(parent, name, new THREE.TubeGeometry(curve, points.length * 10, radius, 8), color, [0, 0, 0], { ink: 0, ...f });
  }

  group(name: string): THREE.Group {
    const g = new THREE.Group();
    g.name = name;
    return g;
  }

  /* ----- building ----- */

  floor(w: number, d: number, color = 0x8b95a5, seam = 1.2): THREE.Group {
    const g = this.group('floor');
    this.box(g, 'floor slab', [w, 0.12, d], color, [0, -0.12, 0], { bevel: 0.004 });
    const dark = new THREE.Color(color).multiplyScalar(0.82).getHex();
    if (seam > 0) {
      for (let x = -w / 2 + seam; x < w / 2 - 0.05; x += seam) this.box(g, 'floor joint', [0.012, 0.002, d - 0.02], dark, [x, 0, 0], { ink: 0, bevel: 0 });
      for (let z = -d / 2 + seam; z < d / 2 - 0.05; z += seam) this.box(g, 'floor joint', [w - 0.02, 0.002, 0.012], dark, [0, 0, z], { ink: 0, bevel: 0 });
    }
    return g;
  }

  /** Straight wall along x. `at` is the middle of an opening. It reaches the floor, or starts at `sill` for a window. */
  wall(w: number, h: number, color = 0xd6dbe3, openings: { at: number; width: number; height: number; sill?: number }[] = [], thick = 0.14): THREE.Group {
    const g = this.group('wall');
    let x = -w / 2;
    const base = new THREE.Color(color).multiplyScalar(0.6).getHex();
    // One plate with real openings. Separate panels would show their seams.
    const cuts = [...openings].sort((p, q) => p.at - q.at);
    const plate = new THREE.Shape();
    plate.moveTo(-w / 2, 0);
    for (const o of cuts.filter((c) => !c.sill)) {
      plate.lineTo(o.at - o.width / 2, 0);
      plate.lineTo(o.at - o.width / 2, o.height);
      plate.lineTo(o.at + o.width / 2, o.height);
      plate.lineTo(o.at + o.width / 2, 0);
    }
    plate.lineTo(w / 2, 0);
    plate.lineTo(w / 2, h);
    plate.lineTo(-w / 2, h);
    plate.closePath();
    for (const o of cuts) {
      if (!o.sill) continue;
      const hole = new THREE.Path();
      hole.moveTo(o.at - o.width / 2, o.sill);
      hole.lineTo(o.at - o.width / 2, o.height);
      hole.lineTo(o.at + o.width / 2, o.height);
      hole.lineTo(o.at + o.width / 2, o.sill);
      hole.closePath();
      plate.holes.push(hole);
    }
    const body = new THREE.ExtrudeGeometry(plate, { depth: thick, bevelEnabled: false }).translate(0, 0, -thick / 2);
    // The ink line stays behind the face and shows only at the edges.
    this.put(g, 'wall plate', body, color, [0, 0, 0]).children[0].scale.z = 0.9;
    const skirt = (a: number, b: number) => {
      if (b - a > 0.02) this.box(g, 'skirting', [b - a + 0.024, 0.1, thick + 0.03], base, [(a + b) / 2, 0, 0], { ink: 0 });
    };
    for (const o of cuts) {
      if (o.sill) {
        this.box(g, 'window sill', [o.width + 0.12, 0.03, thick + 0.12], base, [o.at, o.sill, 0], { ink: 0.003 });
        for (const x of [-1, 1]) this.box(g, 'window frame', [0.045, o.height - o.sill, 0.06], base, [o.at + x * (o.width / 2 - 0.022), o.sill, 0], { ink: 0.003 });
        this.box(g, 'window frame', [o.width, 0.045, 0.06], base, [o.at, o.height - 0.045, 0], { ink: 0.003 });
        continue;
      }
      skirt(x, o.at - o.width / 2);
      x = o.at + o.width / 2;
    }
    skirt(x, w / 2);
    // The shadow of such thin edges would only be a row of teeth.
    for (const o of g.children) if (o.name.startsWith('window')) o.castShadow = false;
    return g;
  }

  /** Hinged door for an opening of the same size. `handle` is what a hand takes. Opens towards +Z. */
  door(w = 0.95, h = 2.1, color = 0x8a5a34, swing = 1.45): THREE.Group & Opening & { leaf: THREE.Group; handle: THREE.Mesh; bolt: THREE.Mesh } {
    const g = this.group('door');
    const frame = new THREE.Color(color).multiplyScalar(0.6).getHex();
    for (const s of [-1, 1]) this.box(g, 'door post', [0.06, h, 0.2], frame, [s * (w / 2 - 0.03), 0, 0]);
    this.box(g, 'door head', [w, 0.06, 0.2], frame, [0, h - 0.06, 0]);
    const leaf = this.group('door leaf');
    leaf.position.set(-w / 2 + 0.065, 0, 0.07);
    g.add(leaf);
    const lw = w - 0.14;
    this.box(leaf, 'door panel', [lw, h - 0.076, 0.045], color, [lw / 2 + 0.005, 0.012, 0]);
    for (const y of [0.22, 1.16]) this.box(leaf, 'door inlay', [lw - 0.24, y < 1 ? 0.7 : 0.7, 0.012], new THREE.Color(color).multiplyScalar(0.82).getHex(), [lw / 2, y, 0.022], { ink: 0.003 });
    this.box(leaf, 'lock plate', [0.05, 0.2, 0.012], 0xb9c2cf, [lw - 0.06, 0.95, 0.023], { ink: 0.002 });
    const handle = this.bar(leaf, 'door handle', [lw - 0.16, 1.05, 0.065], [lw - 0.05, 1.05, 0.065], 0.011, 0xe2e8f0, { ink: 0.002 });
    this.bar(leaf, 'handle neck', [lw - 0.055, 1.05, 0.02], [lw - 0.055, 1.05, 0.07], 0.01, 0xe2e8f0, { ink: 0 });
    const bolt = this.box(leaf, 'bolt', [0.05, 0.026, 0.02], 0xe2e8f0, [lw + 0.012, 0.99, 0], { ink: 0.002 });
    return Object.assign(g, { leaf, handle, bolt, open: (k: number) => void (leaf.rotation.y = -k * swing) });
  }

  /* ----- furniture ----- */

  desk(w = 1.5, d = 0.75, color = 0xb98a5a, legs = 0x475569, h = 0.74): THREE.Group {
    const g = this.group('desk');
    this.box(g, 'desk top', [w, 0.035, d], color, [0, h - 0.035, 0]);
    for (const x of [-1, 1]) {
      for (const z of [-1, 1]) this.box(g, 'desk leg', [0.05, h - 0.035, 0.05], legs, [x * (w / 2 - 0.05), 0, z * (d / 2 - 0.06)]);
      this.box(g, 'desk rail', [0.03, 0.06, d - 0.15], legs, [x * (w / 2 - 0.05), h - 0.1, 0], { ink: 0 });
    }
    this.box(g, 'modesty panel', [w - 0.14, 0.32, 0.018], legs, [0, h - 0.36, -d / 2 + 0.06], { ink: 0.003 });
    return g;
  }

  /** Office chair. The sitter's hips go to the seat, 0.46 m up. */
  chair(color = 0x334155): THREE.Group {
    const g = this.group('chair');
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3;
      this.bar(g, 'chair foot', [0, 0.1, 0], [Math.sin(a) * 0.28, 0.07, Math.cos(a) * 0.28], 0.016, 0x1f2937, { ink: 0.002 });
      this.put(g, 'castor', new THREE.SphereGeometry(0.032, 12, 8), 0x0f172a, [Math.sin(a) * 0.28, 0.032, Math.cos(a) * 0.28], { ink: 0 });
    }
    this.bar(g, 'gas lift', [0, 0.09, 0], [0, 0.4, 0], 0.026, 0x64748b, { ink: 0.002 });
    this.box(g, 'seat', [0.46, 0.07, 0.44], color, [0, 0.39, 0], { bevel: 0.03 });
    this.box(g, 'back stem', [0.05, 0.4, 0.025], 0x1f2937, [0, 0.42, -0.245], { ink: 0.002 });
    const back = this.box(g, 'chair back', [0.42, 0.46, 0.055], color, [0, 0.6, -0.225], { bevel: 0.026 });
    back.rotation.x = -0.12;
    return g;
  }

  /** Steel shelving. `levels` are the heights of the boards. */
  shelf(w = 1.6, d = 0.5, levels: number[] = [0.12, 0.65, 1.18, 1.71], color = 0x64748b): THREE.Group {
    const g = this.group('shelf');
    const h = Math.max(...levels) + 0.12;
    for (const x of [-1, 1]) for (const z of [-1, 1]) this.box(g, 'shelf post', [0.045, h, 0.045], color, [x * (w / 2 - 0.022), 0, z * (d / 2 - 0.022)], { bevel: 0.004 });
    for (const y of levels) {
      this.box(g, 'shelf board', [w - 0.05, 0.028, d], 0xcbd5e1, [0, y - 0.028, 0], { bevel: 0.004 });
      for (const z of [-1, 1]) this.box(g, 'shelf beam', [w - 0.09, 0.05, 0.02], 0xd97706, [0, y - 0.075, z * (d / 2 - 0.014)], { ink: 0.002 });
    }
    return g;
  }

  /* ----- computers ----- */

  /** `screen` shows a texture or a plain lit colour. */
  monitor(screen: THREE.Texture | number = 0x38bdf8, w = 0.56): THREE.Group & { screen: THREE.Mesh } {
    const g = this.group('monitor');
    const h = w * 0.58;
    this.box(g, 'monitor foot', [0.24, 0.014, 0.17], 0x334155, [0, 0, -0.03]);
    this.box(g, 'monitor stem', [0.045, 0.2, 0.025], 0x334155, [0, 0.01, -0.06], { ink: 0.003 });
    this.box(g, 'monitor case', [w, h, 0.032], 0x1e293b, [0, 0.13, -0.025]);
    return Object.assign(g, { screen: this.screenPlane(g, screen, w - 0.03, h - 0.03, [0, 0.13 + h / 2, -0.0075]) });
  }

  laptop(screen: THREE.Texture | number = 0x38bdf8): THREE.Group & Opening & { screen: THREE.Mesh; lid: THREE.Group } {
    const g = this.group('laptop');
    this.box(g, 'laptop base', [0.34, 0.016, 0.235], 0x94a3b8, [0, 0, 0], { bevel: 0.006, ink: 0.003 });
    this.box(g, 'laptop keys', [0.29, 0.002, 0.1], 0x1e293b, [0, 0.0155, -0.03], { ink: 0 });
    this.box(g, 'touch pad', [0.1, 0.002, 0.06], 0x64748b, [0, 0.0155, 0.07], { ink: 0 });
    const lid = this.group('laptop lid');
    lid.position.set(0, 0.017, -0.115);
    g.add(lid);
    this.box(lid, 'laptop cover', [0.34, 0.225, 0.009], 0x94a3b8, [0, 0, 0], { bevel: 0.004, ink: 0.003 });
    const plane = this.screenPlane(lid, screen, 0.315, 0.195, [0, 0.117, 0.0055]);
    const open = (k: number) => void (lid.rotation.x = Math.PI / 2 - k * (Math.PI / 2 + 0.28));
    open(1);
    return Object.assign(g, { screen: plane, lid, open });
  }

  private screenPlane(parent: THREE.Object3D, screen: THREE.Texture | number, w: number, h: number, at: V3): THREE.Mesh {
    const m = this.keep(new THREE.MeshBasicMaterial(typeof screen === 'number' ? { color: screen } : { map: screen }));
    const o = new THREE.Mesh(this.keep(new THREE.PlaneGeometry(w, h)), m);
    o.name = 'screen';
    o.position.set(...at);
    parent.add(o);
    return o;
  }

  keyboard(): THREE.Group {
    const g = this.group('keyboard');
    this.box(g, 'keyboard base', [0.43, 0.018, 0.135], 0x334155, [0, 0, 0], { bevel: 0.006, ink: 0.003 });
    for (let r = 0; r < 4; r++) this.box(g, 'key row', [0.4, 0.007, 0.022], 0xcbd5e1, [0, 0.016, -0.045 + r * 0.029], { bevel: 0.002, ink: 0 });
    return g;
  }

  /** One server that slides out of its rack. */
  server(color = 0x475569, lamp = 0x22c55e, units = 2): THREE.Group & { lamp: THREE.Mesh } {
    const g = this.group('server');
    const h = 0.0445 * units - 0.004;
    this.box(g, 'server case', [0.445, h, 0.68], color, [0, 0, -0.34], { bevel: 0.004, ink: 0.003 });
    for (let i = 0; i < 6; i++) this.box(g, 'drive bay', [0.05, h - 0.02, 0.012], 0x1e293b, [-0.18 + i * 0.056, 0.01, 0.002], { bevel: 0.003, ink: 0 });
    const lampMesh = this.put(g, 'server lamp', new THREE.SphereGeometry(0.008, 10, 8), lamp, [0.19, h / 2, 0.004], { glow: 1, ink: 0 });
    return Object.assign(g, { lamp: lampMesh });
  }

  /** Open 19-inch rack. `slot(n)` gives the resting position of a server, counted from the bottom. */
  rack(h = 1.9, color = 0x1f2937): THREE.Group & { slot: (n: number, units?: number) => THREE.Vector3 } {
    const g = this.group('rack');
    for (const x of [-1, 1]) {
      for (const z of [-0.37, 0.37]) this.box(g, 'rack post', [0.06, h, 0.06], color, [x * 0.27, 0, z], { bevel: 0.004 });
      this.box(g, 'rack side', [0.012, h - 0.098, 0.7], new THREE.Color(color).multiplyScalar(1.5).getHex(), [x * 0.293, 0.06, 0], { ink: 0.002, bevel: 0.003 });
      for (let y = 0.16; y < h - 0.14; y += 0.089) this.box(g, 'rack runner', [0.02, 0.006, 0.7], 0x64748b, [x * 0.232, y - 0.007, 0], { ink: 0, bevel: 0 });
    }
    this.box(g, 'rack back', [0.54, h - 0.1, 0.012], new THREE.Color(color).multiplyScalar(0.7).getHex(), [0, 0.06, -0.385], { ink: 0, bevel: 0 });
    this.box(g, 'rack base', [0.6, 0.08, 0.8], color, [0, 0, 0]);
    this.box(g, 'rack top', [0.6, 0.04, 0.8], color, [0, h - 0.04, 0]);
    return Object.assign(g, { slot: (n: number) => new THREE.Vector3(0, 0.16 + n * 0.089, 0.4) });
  }

  /* ----- goods ----- */

  crate(size: V3 = [0.6, 0.45, 0.45], color = 0xb7854f): THREE.Group {
    const g = this.group('crate');
    const [w, h, d] = size;
    this.box(g, 'crate core', [w - 0.03, h - 0.01, d - 0.03], new THREE.Color(color).multiplyScalar(0.72).getHex(), [0, 0.005, 0], { ink: 0 });
    const n = Math.max(2, Math.round(h / 0.13));
    const s = h / n;
    for (let i = 0; i < n; i++) {
      for (const z of [-1, 1]) this.box(g, 'crate plank', [w, s - 0.012, 0.018], color, [0, i * s + 0.006, z * (d / 2 - 0.009)], { bevel: 0.004, ink: 0.003 });
      for (const x of [-1, 1]) this.box(g, 'crate plank', [0.018, s - 0.012, d - 0.036], color, [x * (w / 2 - 0.009), i * s + 0.006, 0], { bevel: 0.004, ink: 0.003 });
    }
    this.box(g, 'crate lid', [w, 0.02, d], color, [0, h - 0.02, 0], { bevel: 0.004, ink: 0.003 });
    for (const x of [-1, 1]) for (const z of [-1, 1]) this.box(g, 'crate batten', [0.05, h, 0.014], new THREE.Color(color).multiplyScalar(0.86).getHex(), [x * (w / 2 - 0.035), 0, z * (d / 2 + 0.004)], { bevel: 0.003, ink: 0.003 });
    return g;
  }

  parcel(size: V3 = [0.4, 0.28, 0.3], color = 0xc99a62, tape = 0xe8d3a8): THREE.Group {
    const g = this.group('parcel');
    const [w, h, d] = size;
    this.box(g, 'carton', size, color, [0, 0, 0], { bevel: 0.008 });
    this.box(g, 'tape', [0.05, h + 0.004, d + 0.004], tape, [0, -0.001, 0], { bevel: 0.004, ink: 0 });
    this.box(g, 'label', [Math.min(0.14, w * 0.34), 0.002, Math.min(0.1, d * 0.4)], 0xf8fafc, [w * 0.28, h, 0], { bevel: 0, ink: 0 });
    return g;
  }

  barrel(color = 0x2563eb, r = 0.29, h = 0.88): THREE.Group {
    const g = this.group('barrel');
    this.bar(g, 'drum', [0, 0, 0], [0, h, 0], r, color);
    for (const y of [0.012, h * 0.34, h * 0.67, h - 0.012]) {
      const o = this.put(g, 'drum ring', new THREE.TorusGeometry(r, 0.012, 8, 36), new THREE.Color(color).multiplyScalar(0.75).getHex(), [0, y, 0], { ink: 0 });
      o.rotation.x = Math.PI / 2;
    }
    this.bar(g, 'bung', [r * 0.55, h, 0], [r * 0.55, h + 0.02, 0], 0.035, 0xcbd5e1, { ink: 0.002 });
    return g;
  }

  /** Things for one hand: they lie flat, long side along x. */
  document(color = 0xf8fafc, lines = 0x64748b): THREE.Group {
    const g = this.group('document');
    this.box(g, 'sheet', [0.21, 0.004, 0.297], color, [0, 0, 0], { bevel: 0.001, ink: 0.002 });
    for (let i = 0; i < 7; i++) this.box(g, 'text line', [i % 3 === 2 ? 0.09 : 0.15, 0.001, 0.008], lines, [i % 3 === 2 ? -0.03 : 0, 0.004, -0.11 + i * 0.03], { ink: 0, bevel: 0 });
    return g;
  }

  keyCard(color = 0x2563eb): THREE.Group {
    const g = this.group('key card');
    this.box(g, 'card', [0.086, 0.003, 0.054], color, [0, 0, 0], { bevel: 0.001, ink: 0.002 });
    this.box(g, 'card photo', [0.022, 0.001, 0.028], 0xf1f5f9, [-0.024, 0.003, 0], { ink: 0, bevel: 0 });
    return g;
  }

  key(color = 0xeab308): THREE.Group {
    const g = this.group('key');
    const bow = this.put(g, 'key bow', new THREE.TorusGeometry(0.02, 0.006, 10, 22), color, [-0.045, 0.006, 0], { ink: 0.0015 });
    bow.rotation.x = Math.PI / 2;
    this.box(g, 'key blade', [0.07, 0.008, 0.011], color, [0.01, 0.002, 0], { bevel: 0.002, ink: 0.0015 });
    for (const x of [0.022, 0.034]) this.box(g, 'key bit', [0.007, 0.007, 0.014], color, [x, 0.002, 0.011], { bevel: 0.001, ink: 0 });
    return g;
  }

  /** The shackle lifts and swings as it opens. */
  padlock(color = 0xd4a017): THREE.Group & Opening {
    const g = this.group('padlock');
    this.box(g, 'lock body', [0.12, 0.1, 0.05], color, [0, 0, 0], { bevel: 0.014 });
    this.bar(g, 'keyhole', [0, 0.05, 0.02], [0, 0.05, 0.027], 0.011, 0x1f2937, { ink: 0 });
    const shackle = this.group('shackle');
    shackle.position.set(-0.035, 0.09, 0);
    g.add(shackle);
    this.put(shackle, 'shackle bow', new THREE.TorusGeometry(0.035, 0.009, 10, 20, Math.PI), 0xcbd5e1, [0.035, 0.05, 0], { ink: 0.002 });
    this.bar(shackle, 'shackle leg', [0, -0.03, 0], [0, 0.05, 0], 0.009, 0xcbd5e1, { ink: 0 });
    this.bar(shackle, 'shackle leg', [0.07, 0, 0], [0.07, 0.05, 0], 0.009, 0xcbd5e1, { ink: 0 });
    // A spring inside the body lifts the shackle.
    movedBy(shackle, { kind: 'motor', by: g });
    return Object.assign(g, {
      open: (k: number) => {
        shackle.position.y = 0.09 + Math.min(1, k * 2.5) * 0.028;
        shackle.rotation.y = Math.max(0, (k - 0.4) / 0.6) * 1.9;
      },
    });
  }

  /* ----- machines and vehicles ----- */

  private wheel(parent: THREE.Object3D, name: string, r: number, width: number, at: V3, rim = 0xcbd5e1): THREE.Group {
    const g = this.group(name);
    g.position.set(...at);
    parent.add(g);
    this.bar(g, 'tyre', [-width / 2, 0, 0], [width / 2, 0, 0], r, 0x1c1f26, { ink: 0.003 });
    this.bar(g, 'rim', [-width / 2 - 0.004, 0, 0], [width / 2 + 0.004, 0, 0], r * 0.6, rim, { ink: 0.002 });
    // Spokes make the turning visible.
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      this.box(g, 'spoke', [width + 0.014, r * 0.16, r * 0.16], 0x475569, [0, Math.cos(a) * r * 0.4 - r * 0.08, Math.sin(a) * r * 0.4], { bevel: 0.002, ink: 0 });
    }
    movedBy(g, { kind: 'part', by: parent });
    return g;
  }

  /** Platform trolley, pushed at `grips` from behind (-Z side). Loads stand on `deck` height. */
  trolley(color = 0x2563eb): THREE.Group & { roll: (metres: number) => void; deck: number; grips: Record<'left' | 'right', THREE.Vector3> } {
    const g = this.group('trolley');
    this.box(g, 'trolley deck', [0.6, 0.04, 0.95], color, [0, 0.17, 0.05]);
    for (const x of [-0.26, 0.26]) this.bar(g, 'trolley post', [x, 0.2, -0.4], [x, 1.0, -0.46], 0.016, 0xcbd5e1, { ink: 0.002 });
    this.bar(g, 'trolley handle', [-0.275, 1.0, -0.46], [0.275, 1.0, -0.46], 0.017, 0x1f2937, { ink: 0.002 });
    const wheels = [[-0.24, 0.4], [0.24, 0.4], [-0.24, -0.3], [0.24, -0.3]].map(([x, z], i) => {
      this.box(g, 'wheel fork', [0.07, 0.07, 0.06], 0x475569, [x, 0.115, z], { ink: 0.002 });
      return this.wheel(g, `trolley wheel ${i + 1}`, 0.075, 0.035, [x, 0.075, z]);
    });
    return Object.assign(g, {
      roll: (s: number) => wheels.forEach((w) => (w.rotation.x = s / 0.075)),
      deck: 0.21,
      grips: { left: new THREE.Vector3(0.19, 1.0, -0.46), right: new THREE.Vector3(-0.19, 1.0, -0.46) },
    });
  }

  /** Delivery van, front to +Z. Its cargo floor is 0.55 m up and the rear doors open outwards. */
  van(color = 0xf1f5f9, stripe = 0x2563eb): THREE.Group & Opening & { roll: (metres: number) => void; steer: (rad: number) => void; deck: number; doors: THREE.Group[] } {
    const g = this.group('van');
    const W = 1.86;
    const R = 0.34;
    const axles = [1.52, -1.42];
    const profile = (o: number) => {
      const s = new THREE.Shape();
      s.moveTo(-2.4 + o, 0.36);
      for (const z of [axles[1], axles[0]]) {
        s.lineTo(z - R - 0.07, 0.36);
        s.absarc(z, 0.36, R + 0.07, Math.PI, 0, true);
      }
      s.lineTo(2.34, 0.36);
      s.quadraticCurveTo(2.46, 0.4, 2.45, 0.62);
      s.quadraticCurveTo(2.43, 0.98, 2.22, 1.06);
      s.lineTo(1.72, 1.2);
      s.lineTo(1.16, 2.02);
      s.quadraticCurveTo(1.08, 2.16, 0.86, 2.18);
      s.lineTo(-2.32 + o, 2.2);
      s.quadraticCurveTo(-2.4 + o, 2.2, -2.4 + o, 2.12);
      s.closePath();
      return s;
    };
    // Two side walls and separate skins, so the cargo room is really empty.
    const side = (x: number, name: string) => {
      const e = new THREE.ExtrudeGeometry(profile(0), { depth: 0.03, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 14 });
      e.rotateY(-Math.PI / 2);
      this.put(g, name, e, color, [x, 0, 0]);
    };
    side(W / 2 - 0.02, 'van left side');
    side(-W / 2 + 0.05, 'van right side');
    this.box(g, 'van roof', [W - 0.1, 0.04, 3.2], color, [0, 2.17, -0.74]);
    this.box(g, 'van floor', [W - 0.1, 0.1, 4.6], 0x475569, [0, 0.45, 0]);
    for (const x of [-1, 1]) this.box(g, 'wheel box', [0.32, 0.3, 0.92], 0x64748b, [x * (W / 2 - 0.2), 0.52, axles[1]], { ink: 0.003 });
    this.box(g, 'van bulkhead', [W - 0.1, 1.6, 0.04], 0x64748b, [0, 0.55, 0.4], { ink: 0 });
    const bonnet = this.box(g, 'van bonnet', [W - 0.08, 0.05, 0.62], color, [0, 1.09, 1.99]);
    bonnet.rotation.x = 0.27;
    this.box(g, 'van nose', [W - 0.08, 0.62, 0.1], color, [0, 0.42, 2.38]);
    this.box(g, 'van grille', [0.9, 0.16, 0.03], 0x1f2937, [0, 0.68, 2.44], { ink: 0.003 });
    this.box(g, 'van bumper', [W + 0.02, 0.18, 0.14], 0x334155, [0, 0.34, 2.42]);
    this.box(g, 'van rear bumper', [W + 0.02, 0.14, 0.12], 0x334155, [0, 0.34, -2.44]);
    const glass = this.box(g, 'windscreen', [W - 0.16, 1.0, 0.03], 0x1e3a52, [0, 1.1, 1.43], { ink: 0.004 });
    glass.rotation.x = -0.6;
    for (const x of [-1, 1]) {
      const pane = new THREE.Shape();
      pane.moveTo(0.5, 1.24);
      pane.lineTo(1.52, 1.24);
      pane.lineTo(1.08, 1.92);
      pane.lineTo(0.5, 1.96);
      pane.closePath();
      const e = new THREE.ExtrudeGeometry(pane, { depth: 0.012, bevelEnabled: false });
      e.rotateY(-Math.PI / 2);
      this.put(g, 'cab window', e, 0x1e3a52, [x * (W / 2 + 0.006) + 0.006, 0, 0], { ink: 0.004 });
      this.box(g, 'van stripe', [0.012, 0.12, 2.6], stripe, [x * (W / 2 + 0.004), 0.95, -1.0], { ink: 0, bevel: 0.002 });
      this.box(g, 'cab door seam', [0.008, 1.3, 0.012], 0x334155, [x * (W / 2 + 0.004), 0.6, 0.44], { ink: 0, bevel: 0 });
      this.box(g, 'door pull', [0.02, 0.03, 0.14], 0x334155, [x * (W / 2 + 0.008), 1.06, 0.58], { ink: 0 });
      this.box(g, 'mirror', [0.12, 0.2, 0.06], 0x1f2937, [x * (W / 2 + 0.08), 1.26, 1.5], { ink: 0.003 });
      this.box(g, 'headlamp', [0.26, 0.14, 0.05], 0xfef3c7, [x * (W / 2 - 0.2), 0.78, 2.42], { glow: 0.5, ink: 0.003 });
      this.box(g, 'tail lamp', [0.1, 0.32, 0.03], 0xdc2626, [x * (W / 2 - 0.05), 0.75, -2.43], { glow: 0.3, ink: 0.003 });
    }
    const wheels: THREE.Group[] = [];
    const mounts: THREE.Group[] = [];
    for (const z of axles) for (const x of [-1, 1]) {
      const mount = this.group('axle');
      mount.position.set(x * (W / 2 - 0.13), R, z);
      g.add(mount);
      this.bar(mount, 'axle stub', [-x * 0.34, 0, 0], [0, 0, 0], 0.05, 0x334155, { ink: 0 });
      wheels.push(this.wheel(mount, 'van wheel', R, 0.2, [0, 0, 0]));
      if (z > 0) {
        mounts.push(mount);
        movedBy(mount, { kind: 'part', by: g });
      }
    }
    const doors = [-1, 1].map((x) => {
      const leaf = this.group(x < 0 ? 'right rear door' : 'left rear door');
      leaf.position.set(x * (W / 2 - 0.02), 0.52, -2.42);
      g.add(leaf);
      this.box(leaf, 'rear door skin', [W / 2 - 0.03, 1.64, 0.045], color, [-x * (W / 4 - 0.012), 0, 0]);
      this.box(leaf, 'rear door window', [W / 2 - 0.3, 0.42, 0.056], 0x1e3a52, [-x * (W / 4 - 0.01), 1.05, 0], { ink: 0.003 });
      // Seen from the inside when open: a grey lining with a grab handle, and hinges at the edge.
      this.box(leaf, 'rear door lining', [W / 2 - 0.2, 0.72, 0.012], 0x94a3b8, [-x * (W / 4 - 0.01), 0.16, 0.026], { ink: 0.003 });
      this.box(leaf, 'rear door grab handle', [0.2, 0.03, 0.03], 0x1f2937, [-x * (W / 4 + 0.02), 0.7, 0.036], { ink: 0.002 });
      for (const y of [0.2, 1.36]) this.box(leaf, 'rear door hinge', [0.05, 0.1, 0.07], 0x475569, [-x * 0.012, y, 0], { ink: 0.002 });
      this.box(leaf, 'rear door pull', [0.03, 0.18, 0.03], 0x334155, [-x * (W / 2 - 0.12), 0.62, -0.03], { ink: 0.002 });
      return leaf;
    });
    movedBy(g, { kind: 'self' });
    return Object.assign(g, {
      deck: 0.55,
      doors,
      roll: (s: number) => wheels.forEach((w) => (w.rotation.x = s / R)),
      steer: (a: number) => mounts.forEach((m) => (m.rotation.y = a)),
      open: (k: number) => doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * k * 1.75)),
    });
  }

  /** Belt conveyor along x. `run(metres)` moves the belt; goods ride at `deck` height at the same rate. */
  conveyor(length = 3, width = 0.6, h = 0.8): THREE.Group & { run: (metres: number) => void; deck: number; belt: THREE.Mesh } {
    const g = this.group('conveyor');
    for (const z of [-1, 1]) this.box(g, 'side rail', [length, 0.14, 0.05], 0x2563eb, [0, h - 0.12, z * (width / 2 + 0.03)]);
    for (const x of [-1, 0, 1]) for (const z of [-1, 1]) this.box(g, 'conveyor leg', [0.06, h - 0.1, 0.05], 0x475569, [x * (length / 2 - 0.25), 0, z * (width / 2 + 0.03)]);
    const belt = this.box(g, 'belt', [length - 0.1, 0.03, width], 0x1f2937, [0, h - 0.03, 0], { ink: 0.003 });
    for (const x of [-1, 1]) this.bar(g, 'end drum', [x * (length / 2 - 0.05), h - 0.05, -width / 2], [x * (length / 2 - 0.05), h - 0.05, width / 2], 0.05, 0x94a3b8, { ink: 0.002 });
    this.box(g, 'belt return', [length - 0.1, 0.012, width], 0x1f2937, [0, h - 0.101, 0], { ink: 0, bevel: 0.002 });
    // Seams go round both drums and come back underneath, like the real belt.
    const top = length - 0.1;
    const r = 0.052;
    const loop = 2 * top + 2 * Math.PI * r;
    const n = Math.round(loop / 0.3);
    const marks = Array.from({ length: n }, () => {
      const m = this.box(g, 'belt seam', [0.014, 0.003, width - 0.06], 0x64748b, [0, h, 0], { ink: 0, bevel: 0 });
      return movedBy(m, { kind: 'belt', by: belt });
    });
    const run = (metres: number) =>
      marks.forEach((m, i) => {
        const s = ((((i * loop) / n + metres) % loop) + loop) % loop;
        const arc = Math.PI * r;
        const y = h - 0.05;
        if (s < top) m.position.set(s - top / 2, y + r, 0);
        else if (s < top + arc) m.position.set(top / 2 + Math.sin((s - top) / r) * r, y + Math.cos((s - top) / r) * r, 0);
        else if (s < 2 * top + arc) m.position.set(top / 2 - (s - top - arc), y - r, 0);
        else m.position.set(-top / 2 - Math.sin((s - 2 * top - arc) / r) * r, y - Math.cos((s - 2 * top - arc) / r) * r, 0);
        m.rotation.z = s < top ? 0 : s < top + arc ? -(s - top) / r : s < 2 * top + arc ? Math.PI : Math.PI - (s - 2 * top - arc) / r;
      });
    run(0);
    return Object.assign(g, { run, deck: h, belt });
  }
}

/* ----- movement that obeys weight ----- */

const G = 9.81;

/** Height above the resting place of something that falls from `height` at `start`, with one small bounce. */
export function fall(t: number, start: number, height: number, bounce = 0.18): number {
  const x = t - start;
  if (x <= 0) return height;
  const hit = Math.sqrt((2 * height) / G);
  if (x < hit) return height - (G * x * x) / 2;
  const v = G * hit * bounce;
  const y = x - hit;
  return y < (2 * v) / G ? v * y - (G * y * y) / 2 : 0;
}

/** A hinged or hanging thing that was knocked at `start`: swings and comes to rest. Range about ±1. */
export function swingOut(t: number, start: number, period = 1.1, rest = 1.4): number {
  const x = t - start;
  return x <= 0 ? 0 : Math.sin((x * 2 * Math.PI) / period) * Math.exp((-x * 2.2) / rest);
}
