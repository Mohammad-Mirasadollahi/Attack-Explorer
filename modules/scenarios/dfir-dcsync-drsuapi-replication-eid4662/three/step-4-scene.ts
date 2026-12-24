import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { gatehouse } from '@/components/three/kit/sets/gatehouse';
import { markSubject, movedBy } from '@/components/three/kit/tags';
import { fall } from '@/components/three/kit/parts';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { GREEN, Cast, RED, during } from './cast';

const TOP = 0.95;
const ROW = -1.3;
/** Depth of one place in the row. A new plate pushes the others by this much. */
const PITCH = 0.17;
const FIRST = -1.33;
const LIE = TOP + 0.018;

type Sign = 'square' | 'triangle' | 'circle' | 'cross';

/** Raised pattern. The pass has the triangle, so only the plate with the triangle fits. */
function sign(s: Cast, parent: THREE.Object3D, kind: Sign, y: number, color: number, r = 0.042) {
  const { shop } = s;
  if (kind === 'square') shop.box(parent, 'square sign', [r * 1.7, 0.01, r * 1.7], color, [0, y, 0], { ink: 0.002, bevel: 0 });
  else if (kind === 'cross') for (const a of [0, 1]) shop.box(parent, 'cross sign', [a ? r * 0.6 : r * 2, 0.01, a ? r * 2 : r * 0.6], color, [0, y, 0], { ink: 0, bevel: 0 });
  else shop.put(parent, `${kind} sign`, new THREE.CylinderGeometry(r * (kind === 'circle' ? 1 : 1.25), r * (kind === 'circle' ? 1 : 1.25), 0.01, kind === 'circle' ? 28 : 3), color, [0, y + 0.005, 0], { ink: 0.002 });
}

/**
 * Step 4. The gate of the company, with a tester that keeps two pattern plates: the current one and the one before.
 * The first new plate only moves the stolen pattern to the second place, and the false pass still works.
 * The second new plate pushes it out. The lamp turns red and the door closes.
 */
export function buildStep4Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const s = new Cast(materials);
  const { shop } = s;
  const room = gatehouse(s, { wall: 0xd5dacb });

  const tester = s.put(shop.group('pattern tester'), ROW, TOP, 0);
  shop.box(tester, 'tester bed', [0.28, 0.016, 0.52], 0x334155, [0, 0, -1.26], { ink: 0.003, bevel: 0.002 });
  for (const x of [-1, 1]) shop.box(tester, 'tester rail', [0.02, 0.05, 0.52], 0x64748b, [x * 0.13, 0, -1.26], { ink: 0.002, bevel: 0.002 });
  // Two places count: their frames are light.
  for (const i of [0, 1]) shop.box(tester, 'valid place', [0.045, 0.008, PITCH - 0.02], 0xf1f5f9, [0.165, 0, FIRST + i * PITCH], { ink: 0.002, bevel: 0 });
  const seats = [0, 1].map((i) => s.lamp(ROW + 0.165, TOP + 0.006, FIRST + i * PITCH, 0.05, 0.02));

  const plate = (name: string, kind: Sign, color: number, x: number, y: number, z: number) => {
    const g = s.put(shop.group(name), x, y, z);
    shop.box(g, 'plate body', [0.22, 0.026, PITCH - 0.008], color, [0, 0, 0], { bevel: 0.004, ink: 0.003 });
    sign(s, g, kind, 0.026, 0xffffff);
    return g;
  };
  const oldest = plate('oldest plate', 'square', 0x94a3b8, ROW, LIE, FIRST + PITCH);
  const stolen = plate('plate of the stolen pattern', 'triangle', RED, ROW, LIE, FIRST);
  const stack = ROW - 0.29;
  shop.box(s.root, 'plate stand', [0.24, 0.012, 0.19], 0x1f3447, [stack, TOP, -1.5], { ink: 0.002, bevel: 0 });
  const second = plate('second new plate', 'cross', 0x0f766e, stack, TOP + 0.013, -1.5);
  const first = plate('first new plate', 'circle', GREEN, stack, TOP + 0.052, -1.5);

  // Box for plates that no longer count, in front of the desk.
  const bin = s.put(shop.group('box for old plates'), ROW, 0, -0.76);
  shop.box(bin, 'bin bottom', [0.44, 0.02, 0.36], 0x8f6b43, [0, 0.36, 0], { bevel: 0.003 });
  for (const x of [-1, 1]) shop.box(bin, 'bin side', [0.02, 0.2, 0.36], 0xb7854f, [x * 0.21, 0.36, 0], { bevel: 0.003 });
  for (const z of [-1, 1]) shop.box(bin, 'bin wall', [0.44, z > 0 ? 0.12 : 0.2, 0.02], 0xb7854f, [0, 0.36, z * 0.17], { bevel: 0.003 });
  for (const x of [-1, 1]) for (const z of [-1, 1]) shop.box(bin, 'bin leg', [0.03, 0.36, 0.03], 0x7a5a36, [x * 0.19, 0, z * 0.15], { ink: 0.002 });

  // Reader for the pass, wired to the row and to the door.
  const reader = s.put(shop.group('pass reader'), ROW + 0.33, TOP, -1.13);
  shop.box(reader, 'reader plate', [0.2, 0.02, 0.24], 0x1f3447, [0, 0, 0], { bevel: 0.004 });
  const pass = s.put(shop.group('false pass'), ROW + 0.4, 1.05, -0.95);
  shop.box(pass, 'pass card', [0.14, 0.012, 0.2], RED, [0, 0, 0], { bevel: 0.003, ink: 0.003 });
  const shape = s.put(shop.group('pass sign'), 0, 0, -0.03, 0, pass);
  sign(s, shape, 'triangle', 0.012, 0xffffff);
  const gateLamp = s.lamp(-0.96, TOP, -1.5, 0.3, 0.052);

  const guard = s.person({ name: 'guard', top: 'shirt', topColor: 0x4b6b8a, vest: 0x2f7d5b, trousers: 0x2b3444, headwear: 'cap', headwearColor: 0x2f7d5b, hair: 'short' }, { x: ROW - 0.08, z: -1.95 });
  const stranger = s.stranger({ x: ROW + 0.62, z: -0.72, heading: Math.PI + 0.35 });
  const play = new Choreography().add(guard, stranger);

  play.carry(pass, { by: stranger, hands: 'left', from: -1, to: 1.6, place: { x: ROW + 0.33, y: TOP + 0.02, z: -1.13, heading: 0 } });
  guard.lookAt(0, stranger.bones.head, 2.6);

  const feed = FIRST - PITCH;
  const insert = (g: THREE.Group, from: number) =>
    play.guide(g, {
      by: guard, hand: 'right', from, grip: new THREE.Vector3(0, 0.035, -0.045), close: 0.35,
      keys: [{ t: from + 0.45, at: [stack, TOP + 0.2, -1.5] }, { t: from + 1.1, at: [ROW, TOP + 0.2, feed] }, { t: from + 1.5, at: [ROW, LIE, feed] }, { t: from + 2.5, at: [ROW, LIE, FIRST] }],
    });
  const A = 3.6;
  const B = 8.4;
  insert(first, A);
  // Later the first new plate is pushed on by the second.
  insert(second, B);
  const pushed = (t: number, from: number) => PITCH * THREE.MathUtils.clamp(during(t, from + 1.5, from + 2.5), 0, 1);
  movedBy(stolen, { kind: 'part', by: first }, { kind: 'gravity' });
  movedBy(oldest, { kind: 'part', by: stolen }, { kind: 'gravity' });
  movedBy(first, { kind: 'part', by: second });
  /** Over the front edge a plate tips and drops into the box. */
  const drop = (g: THREE.Group, t: number, start: number, rest: number) => {
    const x = Math.min(1, Math.max(0, (t - start) / 0.42));
    if (x <= 0) return;
    g.position.z += 0.11 * x;
    g.position.y = rest + fall(t, start, LIE - rest, 0.08);
    g.rotation.x = 0.35 * Math.sin(Math.PI * x) + 0.12 * x;
  };
  play.drive((t) => {
    for (const g of [oldest, stolen]) g.rotation.x = 0;
    oldest.position.set(ROW, LIE, FIRST + PITCH + pushed(t, A));
    drop(oldest, t, A + 2.45, 0.395);
    stolen.position.set(ROW, LIE, FIRST + pushed(t, A) + pushed(t, B));
    drop(stolen, t, B + 2.45, 0.43);
    room.door.leaf.position.z = -0.85 * (during(t, 2.0, 3.2) - during(t, B + 3.0, B + 4.2));
  });
  movedBy(room.door.leaf, { kind: 'motor', by: room.door.leaf.parent! });

  guard.lookAt(B + 2.7, gateLamp.g, 15);
  stranger.lookAt(1.9, seats[0].g, 3.6);
  stranger.lookAt(B + 0.4, stolen, B + 3);
  stranger.turn(B + 3.4, Math.PI / 2 + 0.3, B + 4.5);
  stranger.walk(B + 4.4, [{ x: 0.0, z: -0.34 }], B + 5.6);
  stranger.reach('right', room.door.grip, { start: B + 5.7, hold: B + 6.4, release: B + 7.6, end: B + 8.2 }, { grip: 0.75 });

  markSubject(stolen, [0, 1]);
  markSubject(guard.root, [0, 1]);
  markSubject(stranger.root, [2]);
  return s.scene(play, [s.anchor(ROW, 1.12, FIRST + 0.05), s.anchor(-0.96, 1.38, -1.5)], (t) => {
    const placed = t > 1.8;
    const moved = t > A + 2.4;
    const out = t > B + 2.3;
    // While the guard pushes the first new plate in, the new one is carried by hand and then by the next one.
    if (t > B + 1.5) first.position.z = FIRST + pushed(t, B);
    seats[0].green.visible = placed && !moved;
    seats[1].green.visible = moved && !out;
    gateLamp.green.visible = placed && !out;
    gateLamp.red.visible = out;
  });
}
