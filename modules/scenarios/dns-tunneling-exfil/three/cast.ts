import * as THREE from 'three';
import type { Person } from '@/components/three/kit/person';
import { Stage, type Place } from '@/components/three/kit/stage';
import { markEffect } from '@/components/three/kit/tags';

/**
 * People and props of `dns-tunneling-exfil`.
 * World: a boat yard that lets no parcel out. Only question cards leave, carried by the messenger house.
 * Each scene frees its workshop through `Stage.scene()`, which calls `shop.dispose()`.
 * A helper hides coded pieces of a drawing on the front part of the cards. The red end is the stranger's address.
 */
export const RED = 0xd9203b;
export const HOUSE = 0x1f6fd1;
/** Size of the drawing, and of the part of a card that carries pieces of it. */
export const ART = { w: 0.33, d: 0.24, cols: 12 } as const;

/** Boat, one letter per field: w mast, y sail, r hull. */
const BOAT = ['.....w......', '.....wyy....', '.....wyyy...', '.....wyyyy..', '.....w......', '.rrrrrrrrrr.', '..rrrrrrrr..', '............'];
const INK: Record<string, number> = { w: 0xffffff, y: 0xffd21f, r: 0xff6a1f };
/** Which bars of the code are dark. One row per twelfth of the width. */
const CODE = [0b10110100, 0b01101011, 0b11010010, 0b00101101, 0b10011010, 0b01110100, 0b11001011, 0b00110110, 0b10101001, 0b01010111, 0b11100100, 0b00011011];

export class Cast extends Stage {
  helper(at: Place): Person {
    return this.person({ name: 'helper', top: 'jacket', topColor: 0x6b7280, trousers: 0x27303f, headwear: 'beanie', headwearColor: 0xf08c1b, skin: 0xe3ab84, shoes: 0x111827 }, at);
  }

  stranger(at: Place): Person {
    return this.person({ name: 'stranger', top: 'jacket', topColor: 0x8f1d34, trousers: 0x1f2937, hair: 'short', hairColor: 0x2b1d14, headwear: 'cap', headwearColor: 0x5c1222, skin: 0xd9a27c, gloves: 0x1f2937, shoes: 0x111827 }, at);
  }

  messenger(at: Place): Person {
    return this.person({ name: 'messenger', top: 'shirt', topColor: 0xdbeafe, vest: HOUSE, trousers: 0x1e3a5f, headwear: 'cap', headwearColor: HOUSE, skin: 0xc58c66, hair: 'short', shoes: 0x3f2d20 }, at);
  }

  /** The drawing of the boat, or `count` columns of it from `first`. Its middle lies at the origin. */
  drawing(first = 0, count: number = ART.cols, thick = 0.008): THREE.Group {
    const g = this.shop.group('drawing of the boat');
    const cell = ART.w / ART.cols;
    const w = count * cell;
    this.shop.box(g, 'drawing sheet', [w - (count < ART.cols ? 0.009 : 0.004), thick, ART.d], 0x1d5fae, [0, 0, 0], { bevel: 0.001, ink: 0.002 });
    BOAT.forEach((row, j) => {
      for (let i = first; i < first + count; ) {
        const c = row[i];
        let n = 1;
        while (i + n < first + count && row[i + n] === c) n++;
        if (c !== '.') this.shop.box(g, 'drawn line', [n * cell - 0.001, 0.0015, ART.d / 8], INK[c], [(i - first + n / 2) * cell - w / 2, thick, (j + 0.5) * (ART.d / 8) - ART.d / 2], { ink: 0, bevel: 0 });
        i += n;
      }
    });
    return g;
  }

  /** The same columns after coding: nothing but dark and light bars. */
  coded(first = 0, count: number = ART.cols, thick = 0.008): THREE.Group {
    const g = this.shop.group('coded piece');
    const cell = ART.w / ART.cols;
    const w = count * cell;
    this.shop.box(g, 'coded sheet', [w - (count < ART.cols ? 0.009 : 0.004), thick, ART.d], 0xf3ead2, [0, 0, 0], { bevel: 0.001, ink: 0.002 });
    for (let i = 0; i < count; i++) for (let j = 0; j < 8; j++) if ((CODE[first + i] >> j) & 1) this.shop.box(g, 'code bar', [cell - 0.004, 0.0015, ART.d / 8 - 0.004], 0x3b2f63, [(i + 0.5) * cell - w / 2, thick, (j + 0.5) * (ART.d / 8) - ART.d / 2], { ink: 0, bevel: 0 });
    return g;
  }

  /** Piece that shows its coded face, or the drawing once `read(true)` is called. */
  piece(first: number, count: number): THREE.Group & { read: (plain: boolean) => void } {
    const g = this.shop.group('piece');
    // The drawing is only light on the coded sheet: it shows while the key lies with it.
    const plain = markEffect(this.drawing(first, count, 0.0015), 'The picture that the key to the code makes visible on the coded sheet.');
    plain.position.y = 0.0097;
    g.add(this.coded(first, count), plain);
    const read = (p: boolean) => void (plain.visible = p);
    read(false);
    return Object.assign(g, { read });
  }

  /** Question card: a field of `field` metres for text on the left, the red address on the right. `x0` is the middle of the field. */
  card(field: number = ART.w, address = RED): THREE.Group & { x0: number; top: number; w: number } {
    const g = this.shop.group('question card');
    const end = 0.15;
    const w = field + end + 0.03;
    const d = ART.d + 0.05;
    this.shop.box(g, 'card board', [w, 0.016, d], 0xfaf6ea, [0, 0, 0], { bevel: 0.003, ink: 0.004 });
    const x0 = -w / 2 + 0.015 + field / 2;
    const tail = w / 2 - end / 2 - 0.008;
    this.shop.box(g, 'address field', [end - 0.012, 0.008, d - 0.024], address, [tail, 0.016, 0], { bevel: 0.001, ink: 0.002 });
    // The sign of the addressee: a white ring with a dot.
    const ring = this.shop.put(g, 'address ring', new THREE.TorusGeometry(0.04, 0.008, 8, 28), 0xffffff, [tail, 0.024, 0], { ink: 0 });
    ring.rotation.x = Math.PI / 2;
    this.shop.bar(g, 'address dot', [tail, 0.023, 0], [tail, 0.028, 0], 0.015, 0xffffff, { ink: 0 });
    return Object.assign(g, { x0, top: 0.0165, w });
  }

  /** Ordinary question: one short word and a green address. */
  plainCard(): THREE.Group {
    const g = this.shop.group('ordinary question card');
    this.shop.box(g, 'card board', [0.34, 0.016, 0.24], 0xfaf6ea, [0, 0, 0], { bevel: 0.003, ink: 0.004 });
    this.shop.box(g, 'address field', [0.12, 0.008, 0.21], 0x17976a, [0.1, 0.016, 0], { bevel: 0.001, ink: 0.002 });
    for (const [z, w] of [[-0.05, 0.13], [0.0, 0.09]] as const) this.shop.box(g, 'word', [w, 0.002, 0.018], 0x334155, [-0.075, 0.016, z], { ink: 0, bevel: 0 });
    return g;
  }

  /** Answer of the stranger: a red-edged plate that shows what to fetch, the blue drawing. */
  answer(): THREE.Group {
    const g = this.shop.group('answer plate');
    this.shop.box(g, 'answer board', [0.2, 0.012, 0.2], RED, [0, 0, 0], { bevel: 0.003, ink: 0.003 });
    this.shop.box(g, 'answer field', [0.165, 0.003, 0.165], 0xffffff, [0, 0.012, 0], { ink: 0, bevel: 0 });
    this.shop.box(g, 'wanted sheet', [0.1, 0.002, 0.075], 0x1d5fae, [0, 0.015, -0.03], { ink: 0, bevel: 0 });
    this.shop.box(g, 'arrow shaft', [0.024, 0.002, 0.034], RED, [0, 0.015, 0.03], { ink: 0, bevel: 0 });
    const tip = this.shop.put(g, 'arrow tip', new THREE.CylinderGeometry(0.03, 0.03, 0.002, 3), RED, [0, 0.016, 0.055], { ink: 0 });
    tip.rotation.y = 0;
    return g;
  }

  /** Blue tray of the messenger house on a stand. Cards in it go out. */
  houseTray(x: number, z: number, turn = 0, h = 0.84): { g: THREE.Group; top: number } {
    const g = this.put(this.shop.group('tray of the messenger house'), x, 0, z, turn);
    for (const a of [-1, 1]) for (const b of [-1, 1]) this.shop.box(g, 'tray leg', [0.045, h, 0.045], 0x334155, [a * 0.2, 0, b * 0.29], { ink: 0.003 });
    this.shop.box(g, 'tray floor', [0.48, 0.03, 0.68], HOUSE, [0, h, 0]);
    for (const a of [-1, 1]) this.shop.box(g, 'tray rim', [0.02, 0.075, 0.68], 0x174f98, [a * 0.23, h, 0], { ink: 0.003 });
    for (const b of [-1, 1]) this.shop.box(g, 'tray rim', [0.48, 0.075, 0.02], 0x174f98, [0, h, b * 0.33], { ink: 0.003 });
    this.shop.box(g, 'tray skirt', [0.44, 0.3, 0.6], 0x2b7de0, [0, h - 0.34, 0], { ink: 0.003 });
    // The sign of the house: a white wheel.
    const wheel = this.shop.put(g, 'house sign', new THREE.TorusGeometry(0.075, 0.013, 8, 28), 0xffffff, [0, h - 0.19, 0.302], { ink: 0 });
    wheel.rotation.z = 0;
    for (const a of [0, Math.PI / 2]) this.shop.box(g, 'house sign spoke', [0.14, 0.014, 0.006], 0xffffff, [0, h - 0.197, 0.3], { ink: 0, bevel: 0 }).rotation.z = a;
    return { g, top: h + 0.031 };
  }
}
