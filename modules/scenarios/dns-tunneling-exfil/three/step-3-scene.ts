import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { mailRoom } from '@/components/three/kit/sets/mail-room';
import { during } from '@/components/three/kit/stage';
import { markSubject } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import * as THREE from 'three';
import { ART, Cast, HOUSE } from './cast';

const DECK = 0.8;
const GAP = 0.78;

/**
 * Step 3. The stranger's sorting room. The belt of the messenger house brings question cards.
 * The stranger lays an answer on the first card, and the belt takes it back. Then each card brings a piece of the drawing.
 */
export function buildStep3Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  const { belt } = mailRoom(c, { wall: 0xb9a3a8, floor: 0x6f6a75, belt: 8.6 });
  // Blue gates of the messenger house at both ends of the belt.
  for (const x of [-1.75, 1.95]) {
    const g = c.put(shop.group('gate of the messenger house'), x, 0, 0.1);
    for (const z of [-1, 1]) shop.box(g, 'gate side', [0.16, 1.5, 0.07], HOUSE, [0, 0, z * 0.42]);
    shop.box(g, 'gate roof', [0.2, 0.16, 0.95], HOUSE, [0, 1.5, 0]);
    for (let i = 0; i < 5; i++) shop.box(g, 'gate strip', [0.008, 0.34, 0.13], 0x93c5fd, [0, 1.16, -0.29 + i * 0.145], { ink: 0, bevel: 0 });
  }

  // Frame with two halves, beside the stranger.
  const table = c.put(shop.desk(0.62, 0.4, 0x5b3b4a, 0x334155, 0.86), 0.52, 0, -0.5);
  table.name = 'frame table';
  const frame = c.put(shop.group('picture frame'), 0.52, 0.86, -0.48);
  shop.box(frame, 'frame bed', [0.4, 0.01, 0.3], 0x111827, [0, 0, 0], { ink: 0.003 });
  for (const k of [-1, 1]) shop.box(frame, 'frame edge', [0.42, 0.03, 0.02], 0xd4a017, [0, 0, k * 0.145], { ink: 0.002 });
  for (const k of [-1, 1]) shop.box(frame, 'frame edge', [0.02, 0.03, 0.3], 0xd4a017, [k * 0.2, 0, 0], { ink: 0.002 });

  const half = ART.w / 2;
  const at0 = 0.1;
  const cards = [0, 1, 2, 3].map((i) => {
    const card = c.put(c.card(half), at0 - 1.75 - i * GAP, DECK + 0.003, 0.1);
    const piece = c.piece(i % 2 ? 0 : 6, 6);
    c.put(piece, card.position.x + card.x0, card.position.y + card.top, 0.1);
    return { card, piece };
  });
  // The first card carries only a short greeting.
  const greeting = c.put(shop.group('greeting piece'), cards[0].piece.position.x, cards[0].piece.position.y, 0.1);
  cards[0].piece.removeFromParent();
  shop.box(greeting, 'greeting sheet', [half - 0.004, 0.008, ART.d], 0xf3ead2, [0, 0, 0], { bevel: 0.001, ink: 0.002 });
  for (const [x, z] of [[-0.04, -0.07], [0.01, -0.07], [-0.015, -0.03]]) shop.box(greeting, 'code bar', [0.03, 0.0015, 0.024], 0x3b2f63, [x, 0.008, z], { ink: 0, bevel: 0 });

  const side = c.put(shop.desk(0.56, 0.4, 0x5b3b4a, 0x334155, 0.86), -0.5, 0, -0.5);
  side.name = 'answer table';

  // The answer waits on the left table, in front of the place for the greeting.
  const answer = c.put(c.answer(), -0.36, 0.861, -0.44);
  const stranger = c.stranger({ x: 0, z: -0.5, heading: 0 });
  const play = new Choreography().add(stranger);
  const run = (t: number) => 1.75 * during(t, 0.2, 3.2) + GAP * (during(t, 8.6, 10.6) + during(t, 13.0, 14.8) + 0.5 * during(t, 17.2, 18.2));
  play.drive((t) => belt.run(run(t)));
  const ride = (o: THREE.Object3D, from: number, to: number) => play.convey(o, { belt: belt.belt, from, to, run });
  cards.forEach(({ card }) => ride(card, 0, 18.5));

  // Phase 1: the greeting arrives and is taken off the card.
  ride(greeting, 0, 3.5);
  const hold = { grip: new THREE.Vector3(0, 0.012, -0.09), close: 0.5 };
  const field = at0 + cards[0].card.x0;
  play.guide(greeting, { by: stranger, hand: 'right', from: 4.2, ...hold, keys: [
    { t: 4.7, at: [field - 0.04, 1.0, 0.02] }, { t: 5.4, at: [-0.52, 1.03, -0.33] }, { t: 5.9, at: [-0.62, 0.861, -0.42] },
  ] });
  stranger.turn(4.7, -0.55, 5.3);
  stranger.turn(6.1, 0.1, 6.7);
  // Phase 2: the answer goes onto the card, and the belt takes both away.
  play.guide(answer, { by: stranger, hand: 'right', from: 6.9, grip: new THREE.Vector3(0, 0.014, -0.07), close: 0.5, keys: [
    { t: 7.4, at: [-0.2, 1.03, -0.28] }, { t: 7.9, at: [field - 0.02, 1.0, 0.04] }, { t: 8.3, at: [field, DECK + 0.003 + cards[0].card.top, 0.1] },
  ] });
  ride(answer, 8.5, 18.5);
  // Phase 3: two pieces of the drawing go into the frame.
  [1, 2].forEach((i) => {
    const { piece } = cards[i];
    const t = i === 1 ? 11.2 : 15.4;
    ride(piece, 0, t - 0.1);
    play.guide(piece, { by: stranger, hand: 'left', from: t, ...hold, keys: [
      { t: t + 0.5, at: [field + 0.06, 1.0, 0.02] }, { t: t + 1.1, at: [0.42, 1.04, -0.34] }, { t: t + 1.6, at: [0.52 + (i === 1 ? -1 : 1) * (half / 2), 0.871, -0.48] },
    ] });
  });
  for (const t of [11.2, 15.4]) {
    stranger.turn(t + 0.45, 0.6, t + 1.05);
    stranger.turn(t + 1.9, 0.1, t + 2.5);
  }
  ride(cards[3].piece, 0, 18.5);
  stranger.lookAt(9.0, cards[1].card, 10.8);

  markSubject(stranger.root, [0, 1, 2]);
  markSubject(cards[0].card, [0]);
  markSubject(answer, [1]);
  markSubject(frame, [2]);
  return c.scene(play, [c.anchor(-1.75, 1.95, 0.1), c.anchor(0.52, 1.2, -0.48)], (t) => {
    // The frame holds the key to the code, so a piece in it shows the drawing.
    cards[1].piece.read(t > 12.85);
    cards[2].piece.read(t > 17.05);
  });
}
