import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import * as THREE from 'three';
import { Cast, HOUSE } from './cast';

const WINDOW = -0.55;
const DOOR = 1.75;
const TOP = 0.96;

/**
 * Overview. Three rooms in one cut: the boat yard, the messenger house and the stranger's room.
 * One card makes the whole trip: loaded, handed over, delivered, answered and brought back.
 */
export function buildOverviewScene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  const back = -2.2;
  c.put(shop.floor(5.0, 4.8, 0xb8a78c, 1.0), WINDOW - 2.5, 0, 0.1);
  c.put(shop.floor(DOOR - WINDOW, 4.8, 0x8fb0cf, 1.0), (DOOR + WINDOW) / 2, 0, 0.1);
  c.put(shop.floor(3.6, 4.8, 0x6d5a62, 1.0), DOOR + 1.8, 0, 0.1);
  c.put(shop.wall(5.0, 2.9, 0xe4d9c2), WINDOW - 2.5, 0, back);
  c.put(shop.wall(DOOR - WINDOW, 2.9, 0xc4d9ee), (DOOR + WINDOW) / 2, 0, back);
  c.put(shop.wall(3.6, 2.9, 0xa88a92), DOOR + 1.8, 0, back);
  // Dividing walls end where the cards pass, so both sides stay visible.
  c.put(c.along(c.open(shop.wall(2.4, 2.9, 0xd4dde4, [{ at: -0.35, width: 1.3, height: 2.0, sill: 0.92 }]))), WINDOW, 0, -0.98, Math.PI / 2);
  c.put(c.along(c.open(shop.wall(2.4, 2.9, 0xbcc4cf, [{ at: -0.35, width: 1.05, height: 2.15 }]))), DOOR, 0, -0.98, Math.PI / 2);
  const counter = c.put(shop.group('window counter'), WINDOW, 0, -0.63);
  shop.box(counter, 'counter top', [0.6, 0.04, 1.2], 0xf1f5f9, [0, TOP - 0.04, 0], { bevel: 0.01 });

  // Boat yard: bench with the cut drawing, and a model of the boat.
  c.put(shop.desk(1.5, 0.66, 0xa9754a, 0x475569, 0.84), -2.3, 0, -0.5).name = 'yard bench';
  const model = c.put(shop.group('boat model'), -2.9, 1.35, -1.98);
  shop.box(model, 'model shelf', [0.9, 0.04, 0.3], 0x7a5230, [0, -0.04, 0]);
  for (const x of [-0.35, 0.35]) shop.box(model, 'shelf bracket', [0.03, 0.16, 0.24], 0x5b3b24, [x, -0.2, -0.02], { ink: 0.002 });
  shop.box(model, 'hull', [0.5, 0.09, 0.14], 0xff6a1f, [0, 0.03, 0], { bevel: 0.02 });
  shop.box(model, 'keel', [0.34, 0.04, 0.07], 0xc2410c, [0, 0, 0], { bevel: 0.01 });
  shop.bar(model, 'mast', [-0.03, 0.11, 0], [-0.03, 0.58, 0], 0.011, 0xf8fafc, { ink: 0.002 });
  const sail = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.23, 0), new THREE.Vector2(0, 0.4)]);
  shop.put(model, 'sail', new THREE.ExtrudeGeometry(sail, { depth: 0.008, bevelEnabled: false }), 0xffd21f, [-0.018, 0.15, -0.004], { ink: 0.003 });
  c.put(shop.barrel(0x3f6b7a, 0.22, 0.62), -4.0, 0, -1.7);

  // Messenger house: sign and pigeon shelf.
  const sign = c.put(shop.group('sign of the messenger house'), 0.6, 1.72, back + 0.09);
  shop.box(sign, 'sign plate', [0.62, 0.62, 0.02], HOUSE, [0, 0, 0]);
  shop.put(sign, 'sign wheel', new THREE.TorusGeometry(0.2, 0.026, 10, 36), 0xffffff, [0, 0.31, 0.014], { ink: 0 });
  for (const a of [0, Math.PI / 2]) shop.box(sign, 'sign spoke', [0.38, 0.03, 0.008], 0xffffff, [0, 0.295, 0.012], { ink: 0, bevel: 0 }).rotation.z = a;
  c.put(shop.shelf(1.3, 0.34, [0.12, 0.6, 1.08], 0x5b7892), 0.6, 0, back + 0.27);
  for (const [x, y] of [[0.25, 0.12], [0.8, 0.12], [0.45, 0.6]]) c.put(shop.parcel([0.36, 0.22, 0.26], 0xc99a62), x, y, back + 0.27);

  // Stranger's room: a narrow table with the picture frame. Messenger and stranger stand on its two long sides.
  c.put(shop.desk(1.44, 0.5, 0x5b3b4a, 0x334155, 0.84), 3.05, 0, -0.56, Math.PI / 2).name = 'stranger table';
  const frame = c.put(shop.group('picture frame'), 3.08, 0.84, -0.96, -Math.PI / 2);
  shop.box(frame, 'frame bed', [0.4, 0.01, 0.3], 0x111827, [0, 0, 0], { ink: 0.003 });
  for (const k of [-1, 1]) shop.box(frame, 'frame edge', [0.42, 0.03, 0.02], 0xd4a017, [0, 0, k * 0.145], { ink: 0.002 });
  for (const k of [-1, 1]) shop.box(frame, 'frame edge', [0.02, 0.03, 0.3], 0xd4a017, [k * 0.2, 0, 0], { ink: 0.002 });
  c.put(shop.shelf(1.3, 0.34, [0.12, 0.62, 1.12, 1.62], 0x4b3a44), 3.9, 0, back + 0.27);
  c.put(c.files(12, [0x8f1d34, 0x3b3f55]), 3.9, 1.12, back + 0.27);
  c.nearWall(13, 2.9, 0, 2.4, 0xd4dde4);

  const card = c.put(c.card(), -2.3, 0.841, -0.53);
  const piece = c.put(c.piece(0, 12), -1.84, 0.841, -0.53);
  const goal = { x: 3.0, z: -0.42 };
  const field: [number, number, number] = [goal.x, 0.841 + card.top, goal.z + card.x0];

  // What lies on the card moves with it. Each load has a carrier that copies the movement of the card between two times.
  const pose = () => new THREE.Matrix4().compose(card.position, card.quaternion, new THREE.Vector3(1, 1, 1));
  const atBench = pose();
  const atTable = new THREE.Matrix4().compose(new THREE.Vector3(goal.x, 0.841, goal.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.PI / 2), new THREE.Vector3(1, 1, 1));
  let now = 0;
  const onCard = (name: string, load: THREE.Object3D, from: number, to: number, start: THREE.Matrix4) => {
    const g = shop.group(name);
    c.root.add(g);
    g.add(load);
    const back = start.clone().invert();
    g.updateMatrix = () => {
      if (now < from) g.matrix.identity();
      else g.matrix.copy(now < to ? pose() : atTable).multiply(back);
      g.matrixWorldNeedsUpdate = true;
    };
    return movedBy(g, { kind: 'part', by: card });
  };
  onCard('load of the card', piece, 3.0, 14.5, atBench);
  const answer = c.put(c.answer(), 3.12, 0.841, 0.0, -Math.PI / 2);
  onCard('answer on the card', answer, 19.0, Infinity, atTable);
  // Places on the stranger's table, seen from the carrier of the piece.
  const seen = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyMatrix4(atBench.clone().multiply(atTable.clone().invert())).toArray();

  const helper = c.helper({ x: -2.22, z: -1.06, heading: 0 });
  const clerk = c.messenger({ x: 0.1, z: -0.6, heading: -Math.PI / 2 });
  const stranger = c.stranger({ x: 3.56, z: -0.5, heading: -Math.PI / 2 });
  const play = new Choreography().add(helper, clerk, stranger);
  const hold = { grip: new THREE.Vector3(0, 0.012, -0.09), close: 0.5 };
  const load = [card.position.x + card.x0, 0.841 + card.top, -0.53] as [number, number, number];

  // 1: the coded piece goes on the card.
  play.drive((t) => void (now = t));
  play.guide(piece, { by: helper, hand: 'left', from: 1.0, ...hold, keys: [
    { t: 1.6, at: [-1.92, 1.0, -0.58] }, { t: 2.4, at: [load[0], 1.0, -0.55] }, { t: 2.9, at: load },
  ] });
  // 2: over the counter.
  play.carry(card, { by: helper, hands: 'both', from: 4.4, to: 8.6, place: { x: WINDOW, y: TOP, z: -0.6 } });
  helper.turn(5.2, Math.PI / 2, 6.0);
  helper.walk(5.9, [{ x: -1.5, z: -1.0 }, { x: WINDOW - 0.62, z: -0.6 }], 7.5);
  helper.turn(7.4, Math.PI / 2, 7.9);
  // 3: the messenger carries it out.
  play.carry(card, { by: clerk, hands: 'both', from: 9.6, to: 14.0, place: { x: goal.x, y: 0.841, z: goal.z, heading: -Math.PI / 2 } });
  clerk.turn(10.4, Math.PI / 2, 11.3);
  clerk.walk(11.2, [{ x: 1.7, z: -0.55 }, { x: 2.46, z: goal.z }], 12.9);
  clerk.turn(12.8, Math.PI / 2, 13.3);
  // 4: the stranger takes the piece and lays an answer on the card.
  play.guide(piece, { by: stranger, hand: 'right', from: 15.0, ...hold, keys: [
    { t: 15.5, at: seen(3.05, 1.0, field[2] - 0.08) }, { t: 16.1, at: seen(3.12, 1.0, -0.92) }, { t: 16.5, at: seen(3.08, 0.851, -0.96) },
  ] });
  play.guide(answer, { by: stranger, hand: 'left', from: 17.0, grip: new THREE.Vector3(0, 0.014, -0.07), close: 0.5, keys: [
    { t: 17.5, at: [3.12, 1.0, -0.1] }, { t: 18.1, at: [3.03, 1.0, field[2]] }, { t: 18.5, at: field },
  ] });
  // 5: the messenger brings the answer back.
  play.carry(card, { by: clerk, hands: 'both', from: 19.6, to: 24.4, place: { x: WINDOW, y: TOP, z: -0.6, heading: Math.PI / 2 } });
  clerk.turn(20.4, -Math.PI / 2, 21.3);
  clerk.walk(21.2, [{ x: 1.7, z: -0.58 }, { x: 0.07, z: -0.6 }], 23.3);
  clerk.turn(23.2, -Math.PI / 2, 23.7);
  helper.lookAt(21.5, card, 26);

  markSubject(helper.root, [0, 1]);
  markSubject(card, [0, 1, 2, 3, 4]);
  markSubject(clerk.root, [2, 4]);
  markSubject(stranger.root, [3]);
  return c.scene(play, [c.anchor(0.6, 2.45, back + 0.1), c.anchor(3.08, 1.25, -1.0)], (t) => {
    // The frame holds the key to the code, so the piece in it shows the drawing.
    piece.read(t > 16.55);
  });
}
