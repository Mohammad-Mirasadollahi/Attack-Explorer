import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '../anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { contactShadow } from './contact';
import { Workshop } from './parts';
import { Person, type PersonLook, type Where } from './person';

export type V3 = [number, number, number];
export type Place = Where & { heading?: number };
/** Where a person stands to work, and where the thing they work on lies. */
export interface Spot { stand: Place; work: V3 }
export interface View { position: V3; target: V3 }
/** Camera values that show a set well. Copy them into the section's `cameraPresets` and move closer to the action. */
export type Views = Record<'DIRECTOR' | 'VIEW_A' | 'VIEW_B' | 'VIEW_C', View>;

/** 0 to 1 between two times, evenly eased. */
export const during = (t: number, a: number, b: number) => THREE.MathUtils.smootherstep(t, a, b);

/**
 * One scene under construction: its root, its workshop and its people. The ready-made places in `./sets` build into it.
 * A place supplies architecture and furniture. The mechanism of the attack, its props and people belong to the scene.
 */
export class Stage {
  /** The light runs along walls between rooms: shadows fall to the back and never into the next room. */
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

  person(look: PersonLook, at: Place): Person {
    const p = new Person(look, this.materials, at);
    this.root.add(p.root);
    return p;
  }

  /** Walls that are cut open for the viewer throw no shadow. Otherwise the cut edge would draw spikes on the walls behind. */
  open<T extends THREE.Object3D>(o: T): T {
    o.traverse((m) => (m.castShadow = false));
    return o;
  }

  /**
   * Soft contact shadow under everything that touches the top of `on`, also fingers. For bright tables, on which things seem to float.
   * `w` and `d` are the size of the top and `y` its height.
   */
  contact(on: THREE.Object3D, w: number, d: number, y: number): void {
    const sheet = contactShadow(this.root, on, w - 0.02, d - 0.02, y);
    this.shop.keep(sheet.geometry);
    this.shop.keep(sheet.material);
    on.add(sheet);
  }

  /** A wall or door that stands along the light. It takes no shadow, which would only be stripes. */
  along<T extends THREE.Object3D>(o: T): T {
    o.traverse((m) => (m.receiveShadow = false));
    return o;
  }

  /** Closes a room left and right, so no camera sees past the end of the back wall. */
  sides(back: number, front: number, h: number, color: number, x = 5.2): void {
    for (const k of [-1, 1]) this.put(this.along(this.open(this.shop.wall(front - back, h, color))), k * x, 0, (front + back) / 2, Math.PI / 2);
  }

  /** The other side of the street: a house front with windows, a plinth and a kerb. */
  street(x: number, z: number): void {
    const { shop } = this;
    const g = this.put(shop.group('house across the street'), x, 0, z);
    this.put(shop.wall(20, 4.4, 0xb5806a), 0, 0, 0, 0, g);
    // The pavement and the road reach up to the wall of the room.
    this.put(shop.floor(20, -z - 2.2, 0x7b828a, 0), 0, 0, (-z - 2.2) / 2 - 0.2, 0, g);
    shop.box(g, 'plinth', [20, 0.5, 0.06], 0x6d4a40, [0, 0, 0.09], { bevel: 0, ink: 0.003 });
    shop.box(g, 'kerb', [20, 0.12, 0.5], 0xa3abb5, [0, 0, 0.35], { bevel: 0.01, ink: 0.003 });
    for (let i = -3; i <= 3; i++) {
      shop.box(g, 'house window frame', [0.86, 1.2, 0.05], 0xe2d9c8, [i * 1.9, 1.05, 0.09], { bevel: 0.006, ink: 0.003 });
      for (const s of [-1, 1]) shop.box(g, 'house window glass', [0.35, 1.06, 0.02], 0x8fb0c4, [i * 1.9 + s * 0.195, 1.12, 0.115], { bevel: 0, ink: 0.002 });
      shop.box(g, 'house window ledge', [0.98, 0.05, 0.14], 0xcabfae, [i * 1.9, 1.0, 0.12], { bevel: 0.006, ink: 0.003 });
    }
  }

  /** Door on a rail, in a wall across the view at `x`. `room` is the side of the rail and the handle. It slides away from the viewer. */
  slidingDoor(x: number, z: number, room: 1 | -1): { leaf: THREE.Group; grip: THREE.Object3D } {
    const { shop } = this;
    const g = this.put(shop.group('sliding door'), x + room * 0.115, 0, z);
    shop.box(g, 'door rail', [0.05, 0.06, 2.0], 0x475569, [0, 2.2, -0.42]);
    const leaf = shop.group('door leaf');
    g.add(leaf);
    shop.box(leaf, 'door panel', [0.045, 2.18, 1.08], 0x3f6b7a, [0, 0.015, 0]);
    for (const k of [-1, 1]) for (const y of [0.25, 1.2]) shop.box(leaf, 'door inlay', [0.012, 0.75, 0.6], 0x335866, [k * 0.022, y, -0.12], { ink: 0.003 });
    // The other side has a flat recessed pull, because the leaf slides along the wall there.
    for (const z of [-0.33, 0.33]) shop.box(leaf, 'door pull', [0.014, 0.3, 0.08], 0xe2e8f0, [-room * 0.021, 0.92, z], { ink: 0.003 });
    const hx = room * 0.075;
    shop.bar(leaf, 'door handle', [hx, 0.9, 0.38], [hx, 1.25, 0.38], 0.014, 0xe2e8f0, { ink: 0.002 });
    for (const y of [0.93, 1.22]) shop.bar(leaf, 'handle neck', [room * 0.02, y, 0.38], [hx, y, 0.38], 0.01, 0xe2e8f0, { ink: 0 });
    const grip = new THREE.Object3D();
    grip.position.set(hx, 1.06, 0.38);
    leaf.add(grip);
    // Edge-on to the light its shadow would be one stray line on the back wall.
    this.along(this.open(g));
    return { leaf, grip };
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
