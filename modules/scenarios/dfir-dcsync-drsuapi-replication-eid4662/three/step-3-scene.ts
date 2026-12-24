import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { controlRoom } from '@/components/three/kit/sets/control-room';
import { markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { BLUE, Cast, RED } from './cast';

const TOP = 0.88;
const TABLE = { x: -0.75, z: -0.34 };

/** One half of the record. The ring on its inner edge is only half a ring; the tongue of the second half covers the edge of the first. */
function half(s: Cast, side: 'who' | 'where') {
  const { shop } = s;
  const g = shop.group(side === 'who' ? 'half card with the figure' : 'half card with the place');
  const k = side === 'who' ? 1 : -1;
  // The inner edge lies at x = 0; the card extends to k * 0.22.
  shop.box(g, 'half card', [0.22, 0.012, 0.24], 0xfdf6e6, [k * 0.11, 0, 0], { bevel: 0.003, ink: 0.003 });
  if (side === 'where') shop.box(g, 'card tongue', [0.07, 0.004, 0.06], 0xfdf6e6, [0, 0.0125, 0.075], { bevel: 0.001, ink: 0.002 });
  const ring = shop.put(g, 'half ring', new THREE.TorusGeometry(0.04, 0.007, 8, 24, Math.PI), BLUE, [0, 0.014, -0.05], { ink: 0 });
  ring.rotation.set(-Math.PI / 2, 0, side === 'who' ? -Math.PI / 2 : Math.PI / 2);
  if (side === 'who') {
    s.figure(g, 0.135, 0.0125, -0.035, 1.35, 0x7c4a1e);
    for (const x of [0.105, 0.165]) s.mark(g, x, 0.012, 0.065, 0.024);
  } else {
    // A small desk seen from the side: this is a place, not a person.
    shop.box(g, 'desk sign top', [0.11, 0.003, 0.018], 0x475569, [-0.125, 0.0125, -0.01], { ink: 0, bevel: 0 });
    for (const x of [-0.17, -0.08]) shop.box(g, 'desk sign leg', [0.014, 0.003, 0.06], 0x475569, [x, 0.0125, 0.025], { ink: 0, bevel: 0 });
    shop.box(g, 'desk sign screen', [0.05, 0.003, 0.036], RED, [-0.125, 0.0125, -0.042], { ink: 0, bevel: 0 });
  }
  return g;
}

/**
 * Step 3. The control room with a plan of the whole company.
 * One half card shows who used the marks, the other shows from where. Joined, they give one place on the plan,
 * and it is an ordinary desk and not one of the branch houses.
 */
export function buildStep3Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const s = new Cast(materials);
  const { shop } = s;
  controlRoom(s, { wall: 0x748a9c, floor: 0x66717d });

  s.put(shop.desk(1.76, 0.66, 0xb98a5a, 0x334155, TOP), TABLE.x + 0.07, 0, TABLE.z).name = 'plan table';
  const plan = s.put(shop.group('plan of the company'), TABLE.x + 0.44, TOP, TABLE.z + 0.05);
  shop.box(plan, 'plan board', [0.74, 0.018, 0.5], 0xeef3f6, [0, 0, 0], { bevel: 0.004 });
  for (const [x, z, w, d] of [[0, -0.235, 0.68, 0.012], [0, 0.235, 0.68, 0.012], [-0.34, 0, 0.012, 0.48], [0.34, 0, 0.012, 0.48], [0.02, 0.0, 0.012, 0.48]]) shop.box(plan, 'plan wall', [w, 0.05, d], 0x7d93a6, [x, 0.018, z], { ink: 0.002, bevel: 0 });
  // Two branch houses with their marks on the left, ordinary desks on the right.
  for (const z of [-0.14, 0.13]) {
    const h = s.put(shop.group('branch house'), -0.17, 0.018, z, 0, plan);
    shop.box(h, 'house body', [0.15, 0.08, 0.11], BLUE, [0, 0, 0], { ink: 0.003 });
    const roof = new THREE.Shape([new THREE.Vector2(-0.09, 0), new THREE.Vector2(0.09, 0), new THREE.Vector2(0, 0.06)]);
    shop.put(h, 'house roof', new THREE.ExtrudeGeometry(roof, { depth: 0.13, bevelEnabled: false }), 0x1e3a8a, [0, 0.08, -0.065], { ink: 0.003 });
    s.mark(h, 0.115, 0, 0.0, 0.022);
  }
  for (const [x, z] of [[0.18, -0.14], [0.18, 0.02], [0.18, 0.17]]) {
    const d = s.put(shop.group('small desk'), x, 0.018, z, 0, plan);
    shop.box(d, 'small desk top', [0.14, 0.012, 0.07], 0xb98a5a, [0, 0.045, 0], { ink: 0.002, bevel: 0.002 });
    for (const k of [-1, 1]) shop.box(d, 'small desk leg', [0.012, 0.045, 0.06], 0x475569, [k * 0.06, 0, 0], { ink: 0, bevel: 0 });
    shop.box(d, 'small screen', [0.055, 0.04, 0.006], 0x1f2937, [-0.02, 0.057, 0], { ink: 0.001, bevel: 0 });
  }

  // Red marker, waiting at the right end of the table.
  const marker = s.put(shop.group('red marker'), TABLE.x + 0.88, TOP, TABLE.z - 0.16);
  shop.bar(marker, 'marker foot', [0, 0, 0], [0, 0.012, 0], 0.026, RED, { ink: 0.002 });
  shop.bar(marker, 'marker stem', [0, 0.012, 0], [0, 0.1, 0], 0.008, RED, { ink: 0.002 });
  shop.put(marker, 'marker head', new THREE.SphereGeometry(0.03, 18, 12), RED, [0, 0.12, 0], { ink: 0.002 });

  const who = s.put(half(s, 'who'), TABLE.x - 0.3, 1.05, -0.62);
  const where = s.put(half(s, 'where'), -2.2, 1.05, -0.4, Math.PI / 2);

  const chief = s.person({ name: 'investigator', top: 'shirt', topColor: 0xe8efe4, vest: 0x2f7d5b, trousers: 0x334155, hair: 'short', hairColor: 0x6b7280 }, { x: TABLE.x - 0.3, z: -1.0, heading: 0 });
  const colleague = s.person({ name: 'colleague', top: 'jacket', topColor: 0x3f8a68, trousers: 0x2b3444, hair: 'long', hairColor: 0x2b2118 }, { x: -3.6, z: -0.4, heading: Math.PI / 2 });
  const play = new Choreography().add(chief, colleague);
  const join = TABLE.x - 0.4;
  // The chief reads the first half and lays it down.
  play.carry(who, { by: chief, hands: 'right', from: -1, to: 3.1, palm: true, hold: [-0.02, 1.2, 0.34], place: { x: join, y: TOP, z: TABLE.z - 0.14, heading: 0 }, grips: { right: new THREE.Vector3(0.11, 0.004, -0.1) } });
  colleague.walk(1.4, [{ x: TABLE.x - 1.13, z: -0.4 }], 4.0);
  chief.lookAt(3.6, colleague.bones.head, 5.0);
  // The colleague lays the second half beside it and pushes it until the edges meet.
  play.carry(where, { by: colleague, hands: 'right', from: -1, to: 5.3, hold: [-0.12, 1.1, 0.34], place: { x: join - 0.08, y: TOP, z: TABLE.z - 0.14, heading: 0 }, grips: { right: new THREE.Vector3(-0.21, 0.006, 0) } });
  play.guide(where, { by: colleague, hand: 'right', from: 6.3, grip: new THREE.Vector3(-0.2, 0.014, 0.02), close: 0.2, keys: [{ t: 7.6, at: [join, TOP, TABLE.z - 0.14] }] });
  chief.lookAt(5.2, where, 8.4);
  // The chief goes to the plan and sets the marker at an ordinary desk.
  chief.walk(8.7, [{ x: TABLE.x + 0.52, z: -0.96 }], 9.9);
  chief.turn(9.7, 0, 10.2);
  const goal: [number, number, number] = [TABLE.x + 0.44 + 0.28, TOP + 0.018, TABLE.z - 0.09];
  play.guide(marker, {
    by: chief, hand: 'left', from: 10.9, grip: new THREE.Vector3(0, 0.12, 0), close: 0.7,
    keys: [{ t: 11.35, at: [TABLE.x + 0.86, TOP + 0.24, TABLE.z - 0.16] }, { t: 11.9, at: [TABLE.x + 0.28, TOP + 0.24, TABLE.z - 0.09] }, { t: 12.4, at: [TABLE.x + 0.28, TOP + 0.24, TABLE.z - 0.09] }, { t: 13.3, at: [goal[0], TOP + 0.24, goal[2]] }, { t: 13.9, at: goal }],
  });
  colleague.lookAt(10.4, marker, 16);
  chief.lookAt(14.6, marker, 16);

  markSubject(chief.root, [0, 2]);
  markSubject(who, [0, 1]);
  markSubject(where, [1]);
  markSubject(colleague.root, [1]);
  markSubject(plan, [2]);
  return s.scene(play, [s.anchor(join, 1.12, TABLE.z - 0.14), s.anchor(goal[0], 1.22, goal[2])]);
}
