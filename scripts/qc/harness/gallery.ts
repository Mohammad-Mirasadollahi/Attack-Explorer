import * as THREE from 'three';
import { Choreography } from '@/components/three/kit/choreography';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Stage, type Spot, type Views } from '@/components/three/kit/stage';
import { markSubject } from '@/components/three/kit/tags';
import { office } from '@/components/three/kit/sets/office';
import { counterHall } from '@/components/three/kit/sets/counter-hall';
import { workshop } from '@/components/three/kit/sets/workshop';
import { archive } from '@/components/three/kit/sets/archive';
import { serverRoom } from '@/components/three/kit/sets/server-room';
import { gatehouse } from '@/components/three/kit/sets/gatehouse';
import { mailRoom } from '@/components/three/kit/sets/mail-room';
import { corridor } from '@/components/three/kit/sets/corridor';
import { controlRoom } from '@/components/three/kit/sets/control-room';
import { evidenceLab } from '@/components/three/kit/sets/evidence-lab';
import type { Section3DDescriptor } from '@/lib/section-3d-registry';

/** Every ready-made place with one person who works at each spot in turn. For `qc.mjs look|glance|capture set-<name>`. */
const SETS: Record<string, (s: Stage) => { spots: Record<string, Spot>; views: Views }> = {
  'set-office': (s) => office(s),
  'set-counter-hall': (s) => counterHall(s),
  'set-workshop': (s) => workshop(s),
  'set-archive': (s) => archive(s),
  'set-server-room': (s) => serverRoom(s),
  'set-gatehouse': (s) => gatehouse(s),
  'set-mail-room': (s) => mailRoom(s),
  'set-corridor': (s) => corridor(s),
  'set-control-room': (s) => controlRoom(s),
  'set-evidence-lab': (s) => evidenceLab(s),
};
/** Five people who take, carry and put down one thing with each hand, or one with both. For a close look at the holds of the kit: `glance holds step-1`. */
const HOLDS = 'holds';
/** Two people in a vest and two in a lab coat, who stand, lean a little (2 s) and lean far (4 s). For a close look at the clothes: `glance garments step-1`. */
const GARMENTS = 'garments';
export const isSet = (id: string) => id in SETS || id === HOLDS || id === GARMENTS;
const GARMENT_VIEWS: Views = {
  DIRECTOR: { position: [0, 2.1, 3.6], target: [0, 1.0, -0.3] },
  VIEW_A: { position: [-1.95, 1.75, 1.4], target: [-1.95, 1.1, -0.5] },
  VIEW_B: { position: [0.65, 1.75, 1.4], target: [0.65, 1.1, -0.5] },
  VIEW_C: { position: [3.4, 1.6, 0.4], target: [1.95, 1.1, -0.5] },
};

const HOLD_VIEWS: Views = {
  DIRECTOR: { position: [0, 1.75, 3.4], target: [0, 1.0, 0] },
  VIEW_A: { position: [-2.6, 1.5, 1.4], target: [-1.6, 1.0, -0.1] },
  VIEW_B: { position: [0.3, 1.5, 1.4], target: [0, 1.0, -0.1] },
  VIEW_C: { position: [2.6, 1.5, 1.4], target: [1.6, 1.0, -0.1] },
};

function holdScene(materials: AnimeMaterialLibrary) {
  const s = new Stage(materials);
  const { shop } = s;
  s.put(shop.floor(9, 4, 0x8794a3), 0, 0, 0);
  s.put(shop.desk(5.6, 0.7, 0xb98a5a, 0x4b3524, 0.8), 0, 0, 0.05);
  const things: Record<string, () => THREE.Group> = {
    key: () => {
      const g = shop.group('key');
      shop.box(g, 'key blade', [0.012, 0.008, 0.09], 0xd9a62e, [0, 0.003, 0.05], { bevel: 0.002, ink: 0.0015 });
      const bow = shop.put(g, 'key bow', new THREE.TorusGeometry(0.023, 0.007, 10, 24), 0xd9a62e, [0, 0.007, -0.02], { ink: 0.0015 });
      bow.rotation.x = Math.PI / 2;
      shop.box(g, 'key bit', [0.02, 0.008, 0.02], 0xd9a62e, [0.012, 0.003, 0.08], { bevel: 0.001, ink: 0.001 });
      return g;
    },
    card: () => {
      const g = shop.group('card');
      shop.box(g, 'card plate', [0.09, 0.005, 0.13], 0x2563eb, [0, 0, 0], { bevel: 0.002, ink: 0.002 });
      return g;
    },
    padlock: () => {
      const g = shop.group('padlock lying');
      const p = shop.padlock(0xf08a17);
      p.rotation.x = -Math.PI / 2;
      p.position.set(0, 0.025, 0.05);
      g.add(p);
      return g;
    },
    device: () => {
      const g = shop.group('device');
      shop.box(g, 'device case', [0.2, 0.07, 0.14], 0xc81e3a, [0, 0, 0], { bevel: 0.01 });
      return g;
    },
  };
  const play = new Choreography();
  const shirts = [0x5b8bd0, 0x7a3b4b, 0x3f7f6b, 0xb08a3e, 0x64748b];
  [...Object.keys(things), 'box'].forEach((name, i) => {
    const x = (i - 2) * 1.05;
    const p = s.person({ name: `${name} worker`, topColor: shirts[i], trousers: 0x334155 }, { x, z: -0.62 });
    play.add(p);
    markSubject(p.root);
    if (name === 'box') {
      const box = s.put(shop.parcel([0.34, 0.2, 0.26]), x, 0.8, -0.1);
      play.carry(box, { by: p, hands: 'both', from: 1.2, to: 4.4, place: { x, y: 0.8, z: -0.08 } });
      return;
    }
    for (const [hand, k] of [['left', 1], ['right', -1]] as const) {
      const o = s.put(things[name](), x + k * 0.24, 0.8, -0.14);
      play.carry(o, { by: p, hands: hand, from: 1.2, to: 4.4, place: { x: x + k * 0.2, y: 0.8, z: -0.1 } });
    }
  });
  return s.scene(play, [s.anchor(0, 1.7, -0.6), s.anchor(1, 1, 0)]);
}

function garmentScene(materials: AnimeMaterialLibrary) {
  const s = new Stage(materials);
  s.put(s.shop.floor(9, 4, 0x8794a3), 0, 0, 0);
  s.put(s.shop.desk(5.6, 0.9, 0xb98a5a, 0x4b3524, 0.74), 0, 0, 0);
  const play = new Choreography();
  const looks = [
    { name: 'vest over a jacket', top: 'jacket', topColor: 0xc8102e, vest: 0x2563a8, trousers: 0x1f2937, hair: 'short', hairColor: 0x2b1d14, headwear: 'cap', headwearColor: 0x6e1022 },
    { name: 'vest over a shirt', top: 'shirt', topColor: 0xe9eef4, vest: 0x3f6f8f, trousers: 0x334155, hair: 'bun', hairColor: 0x4a2f1d, skin: 0xc98f68, height: 0.96 },
    { name: 'lab coat', top: 'coat', topColor: 0xf4f7fa, trousers: 0x334155, hair: 'short', hairColor: 0x2a1c14, skin: 0xb97f57, gloves: 0x3b82a6 },
    { name: 'lab coat, long hair', top: 'coat', topColor: 0xf4f7fa, trousers: 0x3b4658, hair: 'long', hairColor: 0x2a1a12, skin: 0xcf9a74, height: 0.96 },
  ] as const;
  looks.forEach((look, i) => {
    const x = (i - 1.5) * 1.3;
    const p = s.person(look, { x, z: -0.76 });
    play.add(p);
    markSubject(p.root);
    const flat = { grip: 0.08, grasp: 'open', approach: new THREE.Vector3(0, -0.35, 0.94), back: new THREE.Vector3(0, 1, 0.3) } as const;
    p.reach('right', s.anchor(x - 0.17, 0.77, -0.27), { start: 0.6, hold: 1.4, release: 9.5 }, flat);
    p.reach('left', s.anchor(x + 0.2, 0.77, 0.12), { start: 2.8, hold: 3.6, release: 9.5 }, flat);
  });
  return s.scene(play, [s.anchor(0, 1.7, -0.6), s.anchor(1, 1, 0)]);
}

/** The views are part of a set, so they are read from a throw-away copy. */
export function setDescriptor(id: string, materials: AnimeMaterialLibrary): Section3DDescriptor {
  const s = new Stage(materials);
  const views = id === HOLDS ? HOLD_VIEWS : id === GARMENTS ? GARMENT_VIEWS : SETS[id](s).views;
  s.shop.dispose();
  const phase = (n: number) => ({
    id: n, shortLabel: `${n}. Work`, stageTag: `PLACE 0${n}`, title: 'Someone works here', storyExcerpt: 'A person reaches for the work place.',
    technicalParallel: 'Ready-made place.', accentHex: '#38BDF8', startSec: (n - 1) * 3, endSec: n * 3,
  });
  return {
    scenarioId: id, sectionKey: 'step-1', sceneKind: id, stageBadge: 'SET', mitreId: 'T0000', title: id, storyCue: '', technicalCue: '', storyMappings: [],
    accentHex: '#38BDF8', secondaryHex: '#F43F5E', durationSec: 9,
    callouts: [
      { id: 'a', tag: 'A', title: 'Place', subtitle: 'place', tone: 'sky' },
      { id: 'b', tag: 'B', title: 'Person', subtitle: 'person', tone: 'amber' },
    ],
    phases: [phase(1), phase(2), phase(3)],
    cameraPresets: Object.entries(views).map(([k, v]) => ({ id: k, label: k, ...v })),
  } as unknown as Section3DDescriptor;
}

/** One person per spot, up to three. Each reaches to the work place in one phase. */
export function setScene(id: string, materials: AnimeMaterialLibrary) {
  if (id === HOLDS) return holdScene(materials);
  if (id === GARMENTS) return garmentScene(materials);
  const s = new Stage(materials);
  const { spots } = SETS[id](s);
  const play = new Choreography();
  const looks = [
    { name: 'worker one', top: 'shirt', topColor: 0x5b8bd0, vest: 0x26466f, trousers: 0x334155, hair: 'bun', hairColor: 0x3b2314, skin: 0xd9a07a, height: 0.97 },
    { name: 'worker two', top: 'jacket', topColor: 0x7a3b4b, trousers: 0x1f2937, hair: 'short', hairColor: 0x1f1712, skin: 0x8d5a3b },
    { name: 'worker three', top: 'shirt', topColor: 0x3f7f6b, trousers: 0x4b5563, hair: 'short', hairColor: 0x6b4a2b, skin: 0xe0ac86, height: 1.02 },
  ] as const;
  const list = Object.values(spots).slice(0, 3);
  list.forEach((spot, i) => {
    const p = s.person(looks[i], spot.stand);
    const [x, y, z] = spot.work;
    const from = i * 3;
    p.reach('right', s.anchor(x, y + 0.085, z), { start: from + 0.4, hold: from + 1.2, release: from + 2, end: from + 2.8 }, { grip: 0.3, approach: 'above' });
    markSubject(p.root, [i]);
    play.add(p);
  });
  const [w] = list;
  return s.scene(play, [s.anchor(...w.work), s.anchor(w.stand.x, 1.7, w.stand.z)]);
}
