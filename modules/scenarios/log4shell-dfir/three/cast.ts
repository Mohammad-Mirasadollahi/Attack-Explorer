import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Workshop } from '@/components/three/kit/parts';
import { Person, type Where } from '@/components/three/kit/person';
import { markEffect, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';

/** People and small objects that return in every scene of this story. Rooms and mechanisms belong to the scenes. */

export const RED = 0xd11f3a;
export const GREEN = 0x159a63;
/** Length of one piece of the telephone cord at rest. */
const COIL = 0.012;
type Place = Where & { heading?: number };

export class Cast {
  /** The light runs along the walls between rooms: shadows fall to the back and never into the next room. */
  readonly root = Object.assign(new THREE.Group(), { userData: { keyLight: [1.2, 26, 19] } });
  readonly shop: Workshop;
  private front: THREE.Object3D | null = null;

  constructor(readonly materials: AnimeMaterialLibrary) {
    this.shop = new Workshop(materials);
  }

  put<T extends THREE.Object3D>(o: T, x: number, y: number, z: number, turn = 0, parent: THREE.Object3D = this.root): T {
    o.position.set(x, y, z);
    o.rotation.y = turn;
    parent.add(o);
    return o;
  }

  private person(p: Person): Person {
    this.root.add(p.root);
    return p;
  }

  /** The clerk's one duty is to copy notes into the logbook. */
  clerk(at: Place): Person {
    return this.person(new Person({ name: 'clerk', top: 'shirt', topColor: 0x5b8bd0, vest: 0x26466f, trousers: 0x334155, hair: 'bun', hairColor: 0x3b2314, skin: 0xd9a07a, height: 0.97 }, this.materials, at));
  }

  stranger(at: Place): Person {
    return this.person(new Person({ name: 'stranger', top: 'jacket', topColor: RED, trousers: 0x1f2937, hair: 'short', hairColor: 0x2b1d14, headwear: 'cap', headwearColor: 0x6e1022, skin: 0xe0ac86 }, this.materials, at));
  }

  guard(at: Place): Person {
    return this.person(new Person({ name: 'guard', top: 'jacket', topColor: 0x1f3b63, trousers: 0x17243a, headwear: 'cap', headwearColor: 0x1f3b63, skin: 0x8d5a3b, height: 1.0 }, this.materials, at));
  }

  engineer(at: Place): Person {
    return this.person(new Person({ name: 'engineer', top: 'shirt', topColor: 0x374151, vest: GREEN, trousers: 0x4b5563, headwear: 'hardhat', headwearColor: 0xf4c430, skin: 0xc68a63 }, this.materials, at));
  }

  expert(at: Place): Person {
    return this.person(new Person({ name: 'investigator', top: 'coat', topColor: 0xf1f5f9, trousers: 0x334155, hair: 'short', hairColor: 0x1f1712, skin: 0xc68a63, gloves: 0x2f9e78 }, this.materials, at));
  }

  /** Walls that are cut open for the viewer throw no shadow. Otherwise the cut edge would draw spikes on the walls behind. */
  open<T extends THREE.Object3D>(o: T): T {
    o.traverse((m) => (m.castShadow = false));
    return o;
  }

  /** A wall or door that stands along the light. It takes no shadow, which would only be stripes. */
  along<T extends THREE.Object3D>(o: T): T {
    o.traverse((m) => (m.receiveShadow = false));
    return o;
  }

  /** The other side of the street: a house front with windows, a plinth and a kerb. */
  street(x: number, z: number): void {
    const { shop } = this;
    const g = this.put(shop.group('house across the street'), x, 0, z);
    shop.box(g, 'plinth', [20, 0.5, 0.06], 0x6d4a40, [0, 0, 0.09], { bevel: 0, ink: 0.003 });
    shop.box(g, 'kerb', [20, 0.12, 0.5], 0xa3abb5, [0, 0, 0.35], { bevel: 0.01, ink: 0.003 });
    for (let i = -3; i <= 3; i++) {
      shop.box(g, 'house window frame', [0.86, 1.2, 0.05], 0xe2d9c8, [i * 1.9, 1.05, 0.09], { bevel: 0.006, ink: 0.003 });
      for (const s of [-1, 1]) shop.box(g, 'house window glass', [0.35, 1.06, 0.02], 0x8fb0c4, [i * 1.9 + s * 0.195, 1.12, 0.115], { bevel: 0, ink: 0.002 });
      shop.box(g, 'house window ledge', [0.98, 0.05, 0.14], 0xcabfae, [i * 1.9, 1.0, 0.12], { bevel: 0.006, ink: 0.003 });
    }
  }

  /** The unknown device: a small unit with two aerials. */
  device(): THREE.Group {
    const { shop } = this;
    const g = shop.group('unknown device');
    shop.box(g, 'device case', [0.3, 0.12, 0.2], 0x27272a, [0, 0, 0]);
    for (const z of [-1, 1]) shop.box(g, 'device stripe', [0.24, 0.05, 0.006], RED, [0, 0.035, z * 0.1], { ink: 0.002 });
    for (const x of [-0.11, 0.11]) shop.bar(g, 'aerial', [x, 0.12, 0], [x, 0.26, 0], 0.006, 0x111827, { ink: 0 });
    return g;
  }

  /** Door on a rail, in a wall across the view at `x`. `room` is the side of the rail and the handle. It slides away from the viewer. */
  slidingDoor(x: number, z: number, room: 1 | -1): { leaf: THREE.Group; grip: THREE.Object3D } {
    const { shop } = this;
    const g = this.put(shop.group('sliding door'), x + room * 0.115, 0, z);
    shop.box(g, 'door rail', [0.05, 0.06, 2.0], 0x475569, [0, 2.2, -0.42]);
    const leaf = shop.group('door leaf');
    g.add(leaf);
    shop.box(leaf, 'door panel', [0.045, 2.18, 1.08], 0x3f6b7a, [0, 0.015, 0]);
    for (const y of [0.25, 1.2]) shop.box(leaf, 'door inlay', [0.012, 0.75, 0.6], 0x335866, [room * 0.022, y, -0.12], { ink: 0.003 });
    const hx = room * 0.075;
    shop.bar(leaf, 'door handle', [hx, 0.9, 0.38], [hx, 1.25, 0.38], 0.014, 0xe2e8f0, { ink: 0.002 });
    for (const y of [0.93, 1.22]) shop.bar(leaf, 'handle neck', [room * 0.02, y, 0.38], [hx, y, 0.38], 0.01, 0xe2e8f0, { ink: 0 });
    const grip = new THREE.Object3D();
    grip.position.set(hx, 1.06, 0.38);
    leaf.add(grip);
    this.along(g);
    return { leaf, grip };
  }

  /** Lays the logbook down for a reader and returns the pen position in the room for line `n` at `k`. */
  layBook(log: ReturnType<Cast['logbook']>, x: number, y: number, z: number, turn: number): (n: number, k: number) => [number, number, number] {
    this.put(log.book, x, y, z, turn);
    return (n, k) => new THREE.Vector3(...log.line(n, k)).applyAxisAngle(new THREE.Vector3(0, 1, 0), turn).add(log.book.position).toArray();
  }

  /** The telephone sign, lying flat, about `w` wide. `cut` shifts its three parts apart. */
  handsetSign(parent: THREE.Object3D, w: number, y: number, cut = 0, color = RED): THREE.Group {
    const g = this.shop.group('telephone sign');
    const T = 0.004;
    const part = (name: string, size: [number, number], x: number, z: number, turn: number) => {
      const o = this.shop.box(g, name, [size[0], T, size[1]], color, [x, 0, z], { ink: 0, bevel: 0.001 });
      o.rotation.y = turn;
    };
    part('sign grip', [w * 0.62, w * 0.17], 0, -w * 0.16 - cut * w * 0.12, cut * 0.35);
    part('sign ear piece', [w * 0.24, w * 0.34], -w * 0.36 - cut * w * 0.1, cut * w * 0.24, cut * -0.7);
    part('sign mouth piece', [w * 0.24, w * 0.34], w * 0.36 + cut * w * 0.12, -cut * w * 0.12, cut * 0.8);
    g.position.y = y;
    parent.add(g);
    return g;
  }

  /** A note on stiff paper, lying flat, top edge away from the reader. */
  note(kind: 'plain' | 'order' | 'cut'): THREE.Group {
    const g = this.shop.group(kind === 'plain' ? 'ordinary note' : 'note with telephone sign');
    this.shop.box(g, 'note paper', [0.2, 0.005, 0.27], kind === 'plain' ? 0xfffdf5 : 0xffe9ec, [0, 0, 0], { bevel: 0.001, ink: 0.003 });
    const line = (z: number, w: number) => this.shop.box(g, 'note line', [w, 0.0015, 0.011], 0x334155, [-0.075 + w / 2, 0.005, z], { ink: 0, bevel: 0 });
    if (kind === 'plain') [-0.095, -0.06, -0.025, 0.01, 0.045].forEach((z, i) => line(z, i % 2 ? 0.11 : 0.15));
    else {
      line(-0.105, 0.15);
      this.handsetSign(g, 0.15, 0.005, kind === 'cut' ? 1 : 0);
      line(0.1, 0.09);
    }
    return g;
  }

  /** Desk telephone, keys to +Z, towards the person who uses it. The handset is a separate object on a coiled cord at `side`. */
  telephone(color = RED, side: 1 | -1 = 1): { base: THREE.Group; handset: THREE.Group; cradle: THREE.Vector3; keys: THREE.Object3D; cord: () => void } {
    const s = this.shop;
    const base = s.group('telephone');
    s.box(base, 'telephone foot', [0.25, 0.05, 0.23], color, [0, 0, 0], { bevel: 0.02 });
    s.box(base, 'telephone body', [0.21, 0.035, 0.18], color, [0, 0.045, -0.015], { bevel: 0.015 });
    for (const x of [-0.085, 0.085]) s.box(base, 'cradle fork', [0.03, 0.03, 0.05], 0x1f2937, [x, 0.075, -0.055], { bevel: 0.006, ink: 0.002 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s.box(base, 'telephone key', [0.022, 0.008, 0.018], 0xf8fafc, [-0.034 + c * 0.034, 0.079, 0.005 + r * 0.025], { bevel: 0.002, ink: 0 });
    s.box(base, 'cord socket', [0.022, 0.026, 0.034], 0x1f2937, [side * 0.128, 0.014, 0.02], { bevel: 0.004, ink: 0.002 });
    const keys = new THREE.Object3D();
    keys.position.set(0, 0.095, 0.03);
    base.add(keys);
    const handset = s.group('handset');
    s.box(handset, 'handset grip', [0.2, 0.026, 0.036], color, [0, 0.022, 0], { bevel: 0.012 });
    for (const x of [-0.092, 0.092]) s.box(handset, 'handset cup', [0.055, 0.034, 0.055], color, [x, 0, 0], { bevel: 0.015 });
    const beads = Array.from({ length: 34 }, (_, i) => {
      // Coil and core in one piece: the core reaches to the next coil, so a stretched cord never falls into pieces.
      const core = new THREE.CylinderGeometry(0.0052, 0.0052, COIL, 8).rotateX(Math.PI / 2).translate(0, 0, COIL / 2);
      const shape = mergeGeometries([new THREE.TorusGeometry(0.0058, 0.0025, 6, 12), core])!;
      core.dispose();
      const b = s.put(this.root, `cord coil ${i + 1}`, shape, 0x1f2937, [0, 0, 0], { ink: 0 });
      return b;
    });
    beads.forEach((b, i) => movedBy(b, { kind: 'part', by: i ? beads[i - 1] : handset }));
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const p = new THREE.Vector3();
    const next = new THREE.Vector3();
    const beside = new THREE.Vector3();
    const along = new THREE.Vector3();
    // On the hook the cord lies in an open loop beside the telephone: out, along, up from the socket.
    const loop = new THREE.CatmullRomCurve3(Array.from({ length: 7 }, () => new THREE.Vector3()));
    const LOOP = [[0.035, -0.075, 0.03], [0.09, -0.055, 0], [0.115, 0.005, 0], [0.085, 0.06, 0], [0.035, 0.04, 0]];
    let lying = 0;
    const shapeLoop = () => {
      lying = 1 - THREE.MathUtils.smoothstep(a.distanceTo(b), 0.14, 0.34);
      loop.points[0].copy(a);
      LOOP.forEach(([out, front, up], i) => loop.points[i + 1].copy(b).addScaledVector(beside, out).addScaledVector(along, front).setY(b.y - 0.014 + up));
      loop.points[6].copy(b);
    };
    const at = (k: number, out: THREE.Vector3) => {
      out.lerpVectors(a, b, k);
      out.y -= Math.sin(Math.PI * k) * Math.max(0.07, 0.2 - a.distanceTo(b) * 0.2);
      return lying > 0 ? out.lerp(loop.getPoint(Math.min(1, k)), lying) : out;
    };
    /** Call after the hands have moved. */
    const cord = () => {
      this.root.updateMatrixWorld(true);
      handset.localToWorld(a.set(0.1, 0.004, 0));
      base.localToWorld(b.set(side * 0.142, 0.027, 0.02));
      beside.set(side, 0, 0).transformDirection(base.matrixWorld);
      along.set(0, 0, 1).transformDirection(base.matrixWorld);
      shapeLoop();
      beads.forEach((o, i) => {
        at(i / (beads.length - 1), p);
        p.y = Math.max(p.y, b.y - 0.016);
        o.position.copy(p);
        at((i + 1) / (beads.length - 1), next);
        o.lookAt(next.x === p.x && next.y === p.y && next.z === p.z ? b : next);
        o.scale.z = Math.max(0.3, next.distanceTo(p) / COIL);
      });
    };
    return { base, handset, cradle: new THREE.Vector3(0, 0.1, -0.055), keys, cord };
  }

  /** Mobile phone, standing upright, screen to +Z. */
  mobile(): THREE.Group {
    const g = this.shop.group('mobile phone');
    this.shop.box(g, 'mobile body', [0.074, 0.15, 0.011], 0x111827, [0, 0, 0], { bevel: 0.005, ink: 0.003 });
    this.shop.box(g, 'mobile screen', [0.064, 0.132, 0.001], 0x7dd3fc, [0, 0.009, 0.0055], { ink: 0, bevel: 0, glow: 0.7 });
    return g;
  }

  /** Open logbook with written lines. `write` draws line n from 0 to 1. `line(n, k)` is the pen position there. */
  logbook(rows = 9, written = 3): { book: THREE.Group; write: (n: number, k: number) => void; line: (n: number, k: number) => [number, number, number] } {
    const s = this.shop;
    const book = s.group('logbook');
    s.box(book, 'book cover', [0.6, 0.014, 0.4], 0x7c2d12, [0, 0, 0], { bevel: 0.005 });
    for (const x of [-1, 1]) s.box(book, 'book page', [0.283, 0.02, 0.375], 0xfffbeb, [x * 0.143, 0.012, 0], { bevel: 0.006, ink: 0.002 });
    const W = 0.225;
    const z = (n: number) => -0.145 + n * 0.035;
    const strokes = Array.from({ length: rows }, (_, n) => {
      const o = s.box(book, 'ink line', [W, 0.0016, 0.011], 0x1e3a8a, [0, 0, 0], { ink: 0, bevel: 0 });
      o.geometry.translate(W / 2, 0, 0);
      markEffect(o, 'Ink that the pen leaves on the page.');
      // The right page is written, so a right hand works in front of its own shoulder.
      o.position.set(0.03, 0.0325, z(n));
      o.scale.x = n < written ? 1 : 0.001;
      o.visible = n < written;
      return o;
    });
    for (let n = 0; n < rows; n++) s.box(book, 'old line', [n % 3 === 1 ? 0.15 : W, 0.0016, 0.009], 0x94a3b8, [-0.143, 0.032, z(n)], { ink: 0, bevel: 0 });
    return {
      book,
      write: (n, k) => {
        strokes[n].visible = k > 0.004;
        strokes[n].scale.x = Math.max(0.001, k);
      },
      line: (n, k) => [0.03 + W * k, 0.034, z(n)],
    };
  }

  /** Pen that stands on its tip, leaning like a pen in a right hand. `flat` lays it down, `up` takes it up again. */
  pen(): { pen: THREE.Group; grip: THREE.Vector3; flat: THREE.Euler; up: THREE.Euler } {
    const pen = this.shop.group('pen');
    const top = new THREE.Vector3(0.012, 0.115, -0.1);
    const p = (k: number): [number, number, number] => [top.x * k, top.y * k, top.z * k];
    this.shop.bar(pen, 'pen tip', [0, 0, 0], p(0.13), 0.0045, 0xcbd5e1, { ink: 0 });
    this.shop.bar(pen, 'pen barrel', p(0.12), p(1), 0.0085, 0x1d4ed8, { ink: 0.002 });
    const down = new THREE.Quaternion().setFromUnitVectors(top.clone().normalize(), new THREE.Vector3(-0.35, 0, -0.94).normalize());
    // The palm is behind the tip, and the pen lies between thumb and forefinger.
    const grip = new THREE.Vector3(-0.03, 0.058, -0.066);
    // When it is laid down, the hand is above it and not beside it.
    const axis = top.clone().normalize();
    const beside = grip.clone().addScaledVector(axis, -grip.dot(axis)).normalize().applyQuaternion(down);
    down.premultiply(new THREE.Quaternion().setFromUnitVectors(beside, new THREE.Vector3(0, 1, 0)));
    return { pen, grip, flat: new THREE.Euler().setFromQuaternion(down), up: new THREE.Euler() };
  }

  /** Row of lever files for a shelf board. */
  files(n: number, colors: number[], w = 0.075): THREE.Group {
    const g = this.shop.group('files');
    for (let i = 0; i < n; i++) {
      this.shop.box(g, 'file', [w - 0.006, 0.31, 0.27], colors[i % colors.length], [(i - (n - 1) / 2) * w, 0, 0], { bevel: 0.004, ink: 0.003 });
      this.shop.box(g, 'file label', [w * 0.6, 0.1, 0.003], 0xf8fafc, [(i - (n - 1) / 2) * w, 0.15, 0.136], { ink: 0, bevel: 0 });
    }
    return g;
  }

  /** The near wall that is normally left away. The view "sealed" shows it, with one wide window. */
  nearWall(w: number, h: number, x: number, z: number, color: number): void {
    this.front = this.put(this.shop.wall(w, h, color, [{ at: 0, width: w - 0.9, height: h - 0.35, sill: 0.7 }]), x, 0, z);
    this.front.visible = false;
  }

  scene(play: { at: (t: number) => void; dispose: () => void }, anchors: [THREE.Object3D, THREE.Object3D], after: (t: number) => void = () => {}): BespokeSection3DScene {
    return {
      root: this.root,
      defaultCameraPos: new THREE.Vector3(0, 2.4, 5),
      defaultCameraTarget: new THREE.Vector3(0, 1.1, 0),
      primaryAnchor: anchors[0],
      secondaryAnchor: anchors[1],
      particleCenter: new THREE.Vector3(0, -50, 0),
      update: (t, _phase, _paused, cutaway) => {
        if (this.front) this.front.visible = cutaway === 'SEALED';
        play.at(t);
        after(t);
        return { glitchIntensity: 0, magicDustIntensity: 0, stasisIntensity: 0, brakeReleaseBoost: 0 };
      },
      dispose: () => {
        play.dispose();
        this.shop.dispose();
      },
    };
  }

  anchor(x: number, y: number, z: number): THREE.Object3D {
    const o = new THREE.Object3D();
    o.position.set(x, y, z);
    this.root.add(o);
    return o;
  }
}

/** 0 to 1 between two times, evenly eased. */
export const during = (t: number, a: number, b: number) => THREE.MathUtils.smootherstep(t, a, b);
