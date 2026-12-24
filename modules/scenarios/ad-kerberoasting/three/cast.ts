import * as THREE from 'three';
import type { Choreography } from '@/components/three/kit/choreography';
import { Stage, type Place } from '@/components/three/kit/stage';
import { movedBy } from '@/components/three/kit/tags';
import type { Person } from '@/components/three/kit/person';

/** The sign of the service room. It is on the card, on the box and on the real door. */
export const ORANGE = 0xf08a17;
export const GREEN = 0x2f9e6b;
/** Height of the closed box, and of the upper face of a padlock that lies on it. */
export const BOX_H = 0.156;
/** Padlock and keys have the size of real ones: the lock fits into a palm, a key is as long as a finger. */
const LOCK_SIZE = 0.62;
const KEY_SIZE = 0.62;
export const LOCK_TOP = BOX_H + 0.052 * LOCK_SIZE;
/** Middle of the staple on the box. */
const STAPLE_X = 0.155;
/** Where the padlock lies on the lid, and where its keyhole is, in the space of the box. */
export const LOCK_AT: [number, number, number] = [STAPLE_X - 0.175 * LOCK_SIZE, BOX_H, 0];
export const HOLE = new THREE.Vector3(LOCK_AT[0] + 0.05 * LOCK_SIZE, LOCK_TOP, 0);
/** Middle of a padlock that lies flat, in its own space. */
export const LOCK_GRIP = new THREE.Vector3(0.05 * LOCK_SIZE, 0.052, 0);
/** Height of a key that lies flat, above the face it lies on. */
export const KEY_LIES = 0.0075 * KEY_SIZE;
/** The rim of the bow. A hand that turns the key far holds it here and moves on a small arc. */
export const TURN_GRIP = new THREE.Vector3(-0.128 * KEY_SIZE, 0, 0.015);
/** Key that stands on its tip and is turned by `a`. */
export const upright = (a = 0) => new THREE.Euler(0, a, -Math.PI / 2, 'YXZ');
/** Directions of a hand that holds a key at a slant, in the space of the key: from above when the key lies, with the forearm behind it when it stands in a lock. */
export function keyHold(hand: 'left' | 'right'): { fingers: THREE.Vector3; back: THREE.Vector3 } {
  const s = hand === 'left' ? 1 : -1;
  const fingers = new THREE.Vector3(0.55, -0.75, 0.4 * s).normalize();
  const back = new THREE.Vector3(0, 1, 0).cross(fingers).normalize().applyAxisAngle(fingers, s * 2.4);
  return { fingers, back };
}
/** A key that stands in a slot, `k` radians on from where it goes in. The two hands are mirrored, so the wrist stays nearly straight. */
export const inSlot = (hand: 'left' | 'right', k = 0) => upright(hand === 'left' ? k - 0.25 : Math.PI + 0.25 - k);
/** Key that lies flat with its tip away from a person who looks to +Z. */
export const lying = (a = 0) => new THREE.Euler(0, -Math.PI / 2 + a, 0, 'YXZ');

/** Shackle of an open padlock that lies somewhere. */
export const RELEASED = 0.4;
/** Where the packet stands in the box, and its ribbon loop, by which it is lifted. */
export const PACKET_AT: [number, number, number] = [0, 0.013, 0];
export const LOOP = new THREE.Vector3(0, 0.122, 0);

export type LockBox = THREE.Group & { packet: THREE.Group; lid: THREE.Group; edge: THREE.Object3D; swing: (k: number) => void };

/** Things and people that all scenes of this scenario share. `Stage.scene` frees them at the end with `shop.dispose()`. */
export class Cast extends Stage {
  visitor(at: Place): Person {
    return this.person({ name: 'visitor', hair: 'short', hairColor: 0x2b1d14, skin: 0xe0ac85, top: 'jacket', topColor: 0x8f2740, trousers: 0x2d3748, shoes: 0x1f2937, headwear: 'cap', headwearColor: 0x3b1420 }, at);
  }

  clerk(at: Place): Person {
    return this.person({ name: 'clerk', hair: 'bun', hairColor: 0x5b3a22, skin: 0xf0c4a0, top: 'shirt', topColor: 0xe8f0f7, vest: 0x2b6c8f, trousers: 0x334155, shoes: 0x3b2a20, height: 0.96 }, at);
  }

  /** Service sign: three stacked discs on a coloured plate, facing +Z. The origin is the middle of its back. */
  sign(size: number, color = ORANGE): THREE.Group {
    const g = this.shop.group('service sign');
    const d = size * 0.06;
    this.shop.box(g, 'sign plate', [size, size, d], color, [0, -size / 2, d / 2], { bevel: size * 0.05, ink: 0.002 });
    for (const k of [-1, 0, 1]) this.shop.box(g, 'sign disc', [size * 0.62, size * 0.17, d * 0.5], 0xfffbf2, [0, k * size * 0.24 - size * 0.085, d * 1.2], { bevel: size * 0.07, ink: 0 });
    return g;
  }

  /** Head and shoulders: the card of an ordinary member. */
  face(size: number): THREE.Group {
    const g = this.shop.group('member picture');
    this.shop.box(g, 'picture plate', [size, size, 0.003], 0xd5dde6, [0, -size / 2, 0.0015], { bevel: 0, ink: 0.001 });
    this.shop.bar(g, 'picture head', [0, size * 0.14, 0.003], [0, size * 0.14, 0.0045], size * 0.19, 0x64748b, { ink: 0 });
    this.shop.box(g, 'picture shoulders', [size * 0.66, size * 0.26, 0.0015], 0x64748b, [0, -size * 0.38, 0.00375], { bevel: 0, ink: 0 });
    return g;
  }

  /** Blue membership card that lies flat. */
  memberCard(): THREE.Group {
    const card = this.shop.group('membership card');
    const g = this.shop.group('card face');
    g.scale.setScalar(0.78);
    card.add(g);
    this.shop.box(g, 'card', [0.13, 0.005, 0.085], 0x2563eb, [0, 0, 0], { bevel: 0.002, ink: 0.002 });
    const face = this.face(0.052);
    face.rotation.x = -Math.PI / 2;
    face.position.set(-0.03, 0.005, 0);
    g.add(face);
    for (const z of [-0.016, 0.004]) this.shop.box(g, 'card line', [0.042, 0.001, 0.009], 0xe2e8f0, [0.032, 0.005, z], { bevel: 0, ink: 0 });
    return card;
  }

  /** Steel box. The lid opens at +X. The staple for the padlock stands at this edge. */
  lockBox(color = ORANGE): LockBox {
    const { shop } = this;
    const g = shop.group('locked box');
    const steel = 0x8ea6b8;
    const [w, h, d] = [0.3, BOX_H - 0.012, 0.24];
    shop.box(g, 'box floor', [w, 0.012, d], steel, [0, 0, 0], { bevel: 0.003 });
    for (const k of [-1, 1]) {
      shop.box(g, 'box side', [w, h, 0.012], steel, [0, 0, k * (d / 2 - 0.006)], { bevel: 0.003, ink: 0.003 });
      shop.box(g, 'box end', [0.012, h, d - 0.02], steel, [k * (w / 2 - 0.006), 0, 0], { bevel: 0.003, ink: 0.003 });
      const s = this.put(this.sign(0.105, color), 0, h / 2, k * (d / 2), k > 0 ? 0 : Math.PI, g);
      s.name = 'sign on the box';
    }
    for (const k of [-1, 1]) this.put(this.sign(0.09, color), k * (w / 2), h * 0.44, 0, (k * Math.PI) / 2, g);
    shop.box(g, 'box ledge', [0.045, 0.012, 0.1], 0x6f8799, [w / 2 + 0.018, h - 0.014, 0], { bevel: 0.003, ink: 0.002 });
    // What the box protects: a sealed packet with a ribbon in the colour of the room.
    const packet = this.put(shop.group('sealed packet'), ...PACKET_AT, 0, g);
    const [pw, ph, pd] = [0.17, 0.1, 0.13];
    shop.box(packet, 'packet paper', [pw, ph, pd], 0xf4e3bd, [0, 0, 0], { bevel: 0.004, ink: 0.002 });
    shop.box(packet, 'ribbon along', [pw + 0.004, ph + 0.003, 0.022], color, [0, -0.0005, 0], { bevel: 0.002, ink: 0.001 });
    shop.box(packet, 'ribbon across', [0.022, ph + 0.003, pd + 0.004], color, [0, -0.0005, 0], { bevel: 0.002, ink: 0.001 });
    shop.put(packet, 'ribbon loop', new THREE.TorusGeometry(0.013, 0.004, 8, 18), color, [0, ph + 0.013, 0], { ink: 0.001 });
    const lid = shop.group('box lid');
    lid.position.set(-w / 2, h, 0);
    g.add(lid);
    shop.box(lid, 'lid plate', [w, 0.012, d + 0.008], 0x9db4c5, [w / 2, 0, 0], { bevel: 0.003, ink: 0.003 });
    // Wider than the ledge of the box, so the thumb finds room under it.
    shop.box(lid, 'lid ledge', [0.045, 0.012, 0.18], 0x9db4c5, [w + 0.018, 0, 0], { bevel: 0.003, ink: 0.002 });
    // The staple belongs to the box and comes up through the ledge of the lid.
    const staple = shop.put(g, 'staple', new THREE.TorusGeometry(0.017, 0.004, 8, 16, Math.PI), 0xdbe4ec, [STAPLE_X, BOX_H + 0.012, 0], { ink: 0.0015 });
    staple.castShadow = false;
    for (const k of [-1, 1]) shop.bar(g, 'staple leg', [STAPLE_X + k * 0.017, h - 0.004, 0], [STAPLE_X + k * 0.017, BOX_H + 0.013, 0], 0.004, 0xdbe4ec, { ink: 0 });
    const edge = new THREE.Object3D();
    edge.position.set(w + 0.03, 0.006, 0.072);
    lid.add(edge);
    return Object.assign(g, { packet, lid, edge, swing: (k: number) => void (lid.rotation.z = k * 1.75) });
  }

  /** Padlock that lies flat: keyhole up, shackle to +X. At `RELEASED` the shackle is out but still points straight on, at 1 it is swung aside, away from the viewer or `near` to him. */
  lock(color = ORANGE, near = false): THREE.Group & { open: (k: number) => void } {
    const g = this.shop.group('padlock on the lid');
    const body = this.shop.group('padlock in real size');
    body.scale.setScalar(LOCK_SIZE);
    g.add(body);
    const p = this.shop.padlock(color);
    const k = near ? -1 : 1;
    p.setRotationFromMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, k), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, k, 0)));
    if (near) this.shop.bar(body, 'round of the keyhole', [0.05, 0.045, 0], [0.05, 0.052, 0], 0.011, 0x1f2937, { ink: 0 });
    p.position.y = 0.025;
    body.add(p);
    const slot = this.shop.box(body, 'key slot', [0.03, 0.001, 0.007], 0x0f172a, [0.05, 0.052, 0], { bevel: 0, ink: 0 });
    slot.receiveShadow = false;
    return Object.assign(g, { open: p.open });
  }

  /** Old key. The origin is its tip, the blade points to +X. Every pattern of teeth is another key. */
  bigKey(teeth: number[], color = 0xd9a62e, length = 0.09, dense = false): THREE.Group {
    const key = this.shop.group('key');
    const g = this.shop.group('key in real size');
    g.scale.setScalar(KEY_SIZE);
    key.add(g);
    this.shop.box(g, 'key blade', [length, 0.008, 0.012], color, [-length / 2, -0.004, 0], { bevel: 0.002, ink: 0.0015 });
    const bow = this.shop.put(g, 'key bow', new THREE.TorusGeometry(0.023, 0.007, 10, 24), color, [-length - 0.026, 0, 0], { ink: 0.0015 });
    bow.rotation.x = Math.PI / 2;
    this.shop.box(g, 'key collar', [0.01, 0.014, 0.02], color, [-length + 0.006, -0.007, 0], { bevel: 0.002, ink: 0.001 });
    // Fine teeth on both edges, one beside the other: no longer a key that somebody finds by trying.
    if (dense) teeth.forEach((n, i) => {
      const deep = 0.003 + n * 0.0016;
      this.shop.box(g, 'fine key tooth', [0.0032, 0.007, deep], color, [-0.004 - Math.floor(i / 2) * 0.0054, -0.0035, (i % 2 ? 1 : -1) * (0.006 + deep / 2)], { bevel: 0, ink: 0.0006 });
    });
    else teeth.forEach((n, i) => this.shop.box(g, 'key tooth', [0.007, 0.007, 0.004 + n * 0.005], color, [-0.006 - i * 0.011, -0.0035, 0.006 + (0.004 + n * 0.005) / 2], { bevel: 0.001, ink: 0.001 }));
    return key;
  }

  /** Small reader for membership cards. Its lamp answers. */
  reader(): THREE.Group & { lamp: THREE.Mesh; top: number } {
    const g = this.shop.group('card reader');
    this.shop.box(g, 'reader case', [0.19, 0.04, 0.18], 0x334155, [0, 0, -0.015], { bevel: 0.008, ink: 0.003 });
    this.shop.box(g, 'reader field', [0.15, 0.003, 0.1], 0x94a3b8, [0, 0.04, 0], { bevel: 0, ink: 0 });
    const lamp = this.pilotLamp(g, 'reader lamp', [0, 0.04, -0.078], 0x22c55e, 0x14532d);
    return Object.assign(g, { lamp, top: 0.043 });
  }

  /** Small lamp set into a housing: a metal socket, and a glass that is dark until `visible` puts the lit one over it. `at` is on the face of the housing. */
  pilotLamp(parent: THREE.Object3D, name: string, at: [number, number, number], lit: number, dark: number): THREE.Mesh {
    const { shop } = this;
    const [x, y, z] = at;
    const dome = (r: number) => new THREE.SphereGeometry(r, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    shop.bar(parent, `${name} socket`, [x, y - 0.004, z], [x, y + 0.005, z], 0.0185, 0xaab4c0, { ink: 0.0015 });
    shop.bar(parent, `${name} seat`, [x, y, z], [x, y + 0.0058, z], 0.0145, 0x111827, { ink: 0 });
    shop.put(parent, `${name} dark glass`, dome(0.0115), dark, [x, y + 0.0055, z], { ink: 0 });
    return shop.put(parent, name, dome(0.0125), lit, [x, y + 0.0055, z], { glow: 0.25, ink: 0.001 });
  }

  /** Lock of the real door, on its left face. The key goes in along +X. Returns the place of the key tip. */
  doorLock(leaf: THREE.Group): THREE.Vector3 {
    this.shop.box(leaf, 'lock plate', [0.012, 0.16, 0.1], ORANGE, [-0.028, 1.33, 0.38], { bevel: 0.003, ink: 0.003 }).castShadow = false;
    this.shop.bar(leaf, 'lock cylinder', [-0.034, 1.41, 0.38], [-0.052, 1.41, 0.38], 0.026, 0xe2e8f0, { ink: 0.002 }).castShadow = false;
    this.shop.box(leaf, 'lock slot', [0.002, 0.03, 0.006], 0x0f172a, [-0.053, 1.395, 0.38], { bevel: 0, ink: 0 });
    return new THREE.Vector3(-0.053, 1.41, 0.38);
  }

  /** Sign that stands out from the wall above a door, so it is seen from the front. */
  doorSign(x: number, y: number, z: number): THREE.Group {
    const g = this.put(this.shop.group('sign over the door'), x, y, z);
    this.put(this.sign(0.36), 0, 0, 0.012, 0, g);
    this.shop.box(g, 'sign back', [0.4, 0.4, 0.014], 0x47382a, [0, -0.2, 0], { ink: 0.003 });
    // High above the floor its shadow would be a loose patch far behind the door.
    return this.open(g);
  }

  /** One try: the key is taken, put into the padlock, turned by `turn` and laid down again. Returns when the hand lets go. */
  tryKey(play: Choreography, key: THREE.Object3D, by: Person, hand: 'left' | 'right', hole: THREE.Vector3, o: { from: number; turn: number; back: [number, number, number]; pause?: number }): number {
    const { from: t, turn, back } = o;
    const wait = o.pause ?? 0.45;
    const at = (dy: number): [number, number, number] => [hole.x, hole.y + dy, hole.z];
    const [a, b] = [inSlot(hand), inSlot(hand, turn)];
    const end = t + 3.0 + wait;
    play.guide(key, {
      by, hand, from: t, grip: TURN_GRIP, close: 0.75, fixed: keyHold(hand),
      keys: [
        { t: t + 0.85, at: at(0.05), turn: a },
        { t: t + 1.2, at: at(-0.022) },
        { t: t + 1.25, at: at(-0.022) },
        { t: t + 1.7, at: at(-0.022), turn: b },
        { t: t + 1.7 + wait, at: at(-0.022) },
        { t: t + 2.05 + wait, at: at(0.05) },
        { t: t + 2.8 + wait, at: [back[0], back[1] + 0.04, back[2]], turn: lying() },
        { t: end, at: back },
      ],
    });
    return end;
  }
}

/** Something small that was laid on a carried box, at `at` in the space of the box, goes with it. Call from `after`. */
export function riding(thing: THREE.Object3D, on: THREE.Object3D, from: number, at: [number, number, number], turn = 0): (t: number) => void {
  const rel = new THREE.Matrix4().makeRotationY(turn).setPosition(...at);
  movedBy(thing, { kind: 'part', by: on });
  return (t) => {
    if (t < from) return;
    on.updateMatrix();
    on.matrix.clone().multiply(rel).decompose(thing.position, thing.quaternion, thing.scale);
  };
}
