import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { createPlaqueTexture } from '@/components/three/step-stage-primitives';
import { Choreography } from '@/components/three/kit/choreography';
import { Person, travel } from '@/components/three/kit/person';
import { Workshop, fall } from '@/components/three/kit/parts';
import { markSubject, movedBy, qcTag } from '@/components/three/kit/tags';
import type { Section3DDescriptor } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';

/**
 * One sound little scene and copies of it with a single known fault. `qc.mjs selftest` must find
 * every planted fault and must find nothing in the sound copy (QUALITY-CONTROL.md section 7).
 */
export { PLANTED } from '../planted-list.mjs';

const DURATION = 6;
const smooth = (t: number, a: number, b: number) => {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return x * x * x * (x * (x * 6 - 15) + 10);
};

const PEOPLE = new Set(['planted-people', 'planted-slide', 'planted-stance', 'planted-foot', 'planted-grip']);

export function plantedDescriptor(id: string): Section3DDescriptor {
  const far = id === 'planted-tiny' ? 4 : 1;
  const phase = (n: number) => ({
    id: n, shortLabel: `${n}. Phase`, stageTag: `PHASE 0${n}`, title: 'Box is pushed along the bench', storyExcerpt: 'A pusher slides a box along the bench.',
    technicalParallel: 'Planted test scene.', accentHex: '#38BDF8', startSec: (n - 1) * 2, endSec: n * 2,
  });
  const cam = (cid: string, x: number, y: number, z: number) => ({ id: cid, label: cid, position: [x * far, y * far, z * far], target: [0, 0.9, 0] });
  return {
    scenarioId: id, sectionKey: 'step-1', sceneKind: id, stageBadge: 'PLANTED', mitreId: 'T0000', title: id, storyCue: '', technicalCue: '', storyMappings: [],
    accentHex: '#38BDF8', secondaryHex: '#F43F5E', durationSec: DURATION,
    callouts: [
      { id: 'a', tag: 'A', title: 'Box', subtitle: 'box', tone: 'sky' },
      { id: 'b', tag: 'B', title: 'Pusher', subtitle: 'pusher', tone: 'amber' },
    ],
    phases: [phase(1), phase(2), phase(3)],
    cameraPresets: PEOPLE.has(id) ? [cam('DIRECTOR', 0, 1.7, 3.6), cam('VIEW_A', -2.2, 1.6, 2.9), cam('VIEW_B', 0, 1.8, 3.5), cam('VIEW_C', 2.4, 1.6, 2.9)] : [cam('DIRECTOR', 0, 3, 7.5), cam('VIEW_A', -2.5, 2.8, 7), cam('VIEW_B', 0, 3.4, 6.5), cam('VIEW_C', 2.5, 2.8, 7)],
  } as unknown as Section3DDescriptor;
}

/** People: one carries a crate between two tables, one stands. The fault copy drags a planted foot. */
function peopleScene(id: string, materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const root = new THREE.Group();
  const made: { dispose: () => void }[] = [];
  const box = (name: string, w: number, h: number, d: number, color: number, x: number, y: number, z: number) => {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = materials.createToonMaterial(color);
    const o = new THREE.Mesh(g, m);
    o.name = name;
    o.position.set(x, y, z);
    o.castShadow = true;
    o.receiveShadow = true;
    made.push(g, m);
    root.add(o);
    return o;
  };
  box('floor', 10, 0.2, 6, 0x64748b, 0, -0.1, 0);
  box('left table', 0.8, 0.8, 1.2, 0x8b5e34, -2.2, 0.4, 0);
  box('right table', 0.8, 0.8, 1.2, 0x8b5e34, 2.2, 0.4, 0);
  const crate = box('crate', 0.42, 0.3, 0.36, 0xd97706, -2.05, 0.95, 0);
  const porter = new Person({ name: 'porter', topColor: 0x2f6f4f, vest: 0xf97316, headwear: 'hardhat', headwearColor: 0xfacc15 }, materials, { x: -0.6, z: 0.9, heading: -Math.PI / 2 });
  const clerk = new Person({ name: 'clerk', top: 'jacket', topColor: 0x334155, hair: 'bun', hairColor: 0x5b3a1e, skin: 0xc68a63, height: 0.96 }, materials, { x: 0.2, z: -1.5 });
  root.add(porter.root, clerk.root);
  porter.walk(0.1, [{ x: -1.47, z: 0 }], 1.5);
  porter.turn(1.45, -Math.PI / 2, 1.9);
  porter.turn(2.9, Math.PI / 2, 3.7);
  porter.walk(3.65, [{ x: 1.47, z: 0 }], 6.4);
  clerk.lookAt(0.3, crate, 7.6);
  if (id === 'planted-foot') clerk.walk(2, [{ x: 0.2, z: -2.6 }], 4);
  const play = new Choreography().add(porter, clerk);
  play.carry(crate, { by: porter, hands: 'both', from: 2.15, to: 7.2, place: { x: 2.05, y: 0.95, z: 0 } });
  markSubject(porter.root);
  markSubject(crate);
  const anchor = new THREE.Object3D();
  root.add(anchor);
  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 2.2, 6),
    defaultCameraTarget: new THREE.Vector3(0, 0.9, 0),
    primaryAnchor: anchor,
    secondaryAnchor: anchor,
    particleCenter: new THREE.Vector3(),
    update: (t) => {
      play.at(t * (8 / DURATION));
      if (id === 'planted-grip') crate.position.y -= 0.12 * smooth(t, 2.6, 4.4);
      if (id === 'planted-slide') clerk.root.position.x += t * 0.2;
      if (id === 'planted-stance') {
        // Only the body turns. The feet stay where they were.
        const feet = qcTag(clerk.root)!.person!.feet;
        const were = feet.map((f) => f.getWorldPosition(new THREE.Vector3()));
        clerk.root.rotation.y += 1.4 * smooth(t, 1, 2);
        clerk.root.updateMatrixWorld(true);
        feet.forEach((f, i) => f.position.copy(f.parent!.worldToLocal(were[i])));
      }
      return { glitchIntensity: 0, magicDustIntensity: 0, stasisIntensity: 0, brakeReleaseBoost: 0 };
    },
    dispose: () => {
      made.forEach((m) => m.dispose());
      play.dispose();
    },
  };
}

/** Every object of the kit, some at work: a door is opened, a trolley pushed, a van drives in, parcels ride a belt. */
function partsScene(materials: AnimeMaterialLibrary, floorDepth: number): BespokeSection3DScene {
  const root = new THREE.Group();
  const shop = new Workshop(materials);
  const place = <T extends THREE.Object3D>(o: T, x: number, y: number, z: number, turn = 0): T => {
    o.position.set(x, y, z);
    o.rotation.y = turn;
    root.add(o);
    return o;
  };
  place(shop.floor(16, floorDepth), 0, 0, 0);
  place(shop.wall(9, 2.7, 0xd6dbe3, [{ at: 3, width: 0.95, height: 2.1 }]), -1.5, 0, -3);
  const door = place(shop.door(), 1.5, 0, -3);
  const desk = place(shop.desk(), -4.4, 0, -1.9);
  place(shop.chair(), -4.4, 0, -2.45);
  place(shop.monitor(), -4.7, 0.74, -1.95);
  place(shop.keyboard(), -4.7, 0.74, -1.68);
  place(shop.laptop(), -4.0, 0.74, -1.85, -0.3);
  const rack = place(shop.rack(), -2.7, 0, -2.4);
  for (let i = 0; i < 6; i++) {
    const s = shop.server(i % 2 ? 0x475569 : 0x64748b, i === 3 ? 0xef4444 : 0x22c55e);
    const p = rack.slot(i * 2 + 1);
    place(s, -2.7, p.y, -2.4 + p.z);
  }
  place(shop.shelf(), -1.3, 0, -2.6);
  place(shop.crate([0.5, 0.36, 0.38]), -1.6, 0.65, -2.6);
  place(shop.parcel(), -1.0, 1.18, -2.6);
  place(shop.barrel(), 0.1, 0, -2.5);
  place(shop.padlock(), -3.85, 0.74, -1.62).open(1);
  place(shop.key(), -4.3, 0.74, -1.62);
  place(shop.document(), -5.0, 0.74, -1.6);
  place(shop.keyCard(), -4.1, 0.74, -1.58);
  const van = place(shop.van(), 5.4, 0, -6.5);
  const line = place(shop.conveyor(), -3.6, 0, 1.6);
  const goods = [0, 1].map((i) => movedBy(place(shop.parcel([0.32, 0.22, 0.28]), -4.6 + i * 0.9, line.deck + 0.003, 1.6), { kind: 'belt', by: line.belt }));
  const trolley = place(shop.trolley(), 0.3, 0, 0.6, Math.PI / 2);
  const load = place(shop.crate(), 0.35, trolley.deck, 0.6, Math.PI / 2);
  const dropped = movedBy(place(shop.parcel(), 2.6, 0, 2.6, 0.4), { kind: 'gravity' });

  const guard = new Person({ name: 'guard', top: 'jacket', topColor: 0x1e3a5f, headwear: 'cap', headwearColor: 0x1e3a5f }, materials, { x: 2.12, z: -2.2, heading: Math.PI });
  const mover = new Person({ name: 'mover', topColor: 0x9a3412, trousers: 0x3f3f46, skin: 0x8d5a3b, hairColor: 0x111111 }, materials, { x: -0.55, z: 0.6, heading: Math.PI / 2 });
  root.add(guard.root, mover.root);
  guard.reach('left', door.handle, { start: 0.3, hold: 1.0, release: 3.0 }, { grip: 0.8 });
  movedBy(door.leaf, { kind: 'hand', by: guard.hands.left });
  mover.walk(1.2, [{ x: 1.6, z: 0.6 }], 3.6);
  const play = new Choreography().add(guard, mover);
  play.drive((t) => {
    door.open(0.42 * smooth(t, 1.1, 2.9));
    const s = travel(t - 0.2, 4.6, 5.2);
    van.position.z = -6.5 + s;
    van.roll(s);
    line.run(t * 0.22);
    goods.forEach((g, i) => (g.position.x = -4.6 + i * 0.9 + t * 0.22));
    dropped.position.y = fall(t, 0, 1.2);
  });
  play.push(trolley, { by: mover, from: 1.0, to: 3.9 });
  play.ride(load, trolley, 1.0);
  for (const o of [desk, guard.root, mover.root, trolley, van]) markSubject(o);
  const anchor = new THREE.Object3D();
  root.add(anchor);
  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 3, 8),
    defaultCameraTarget: new THREE.Vector3(0, 1, 0),
    primaryAnchor: anchor,
    secondaryAnchor: anchor,
    particleCenter: new THREE.Vector3(),
    update: (t) => {
      play.at(t);
      return { glitchIntensity: 0, magicDustIntensity: 0, stasisIntensity: 0, brakeReleaseBoost: 0 };
    },
    dispose: () => {
      shop.dispose();
      play.dispose();
    },
  };
}

export function plantedScene(id: string, materials: AnimeMaterialLibrary): BespokeSection3DScene {
  if (id === 'planted-parts') return partsScene(materials, 20);
  if (id === 'planted-edge') return partsScene(materials, 9);
  if (PEOPLE.has(id)) return peopleScene(id, materials);
  const has = (f: string) => id === `planted-${f}`;
  const root = new THREE.Group();
  const made: { dispose: () => void }[] = [];
  const box = (name: string, w: number, h: number, d: number, color: number, x: number, y: number, z: number, parent: THREE.Object3D = root) => {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = materials.createToonMaterial(color);
    const o = new THREE.Mesh(g, m);
    o.name = name;
    o.position.set(x, y, z);
    made.push(g, m);
    parent.add(o);
    return o;
  };
  box('floor', 12, 0.2, 8, 0x475569, 0, -0.1, 0);
  const bench = markSubject(new THREE.Group());
  root.add(bench);
  box('bench', 5, 0.9, 1.2, 0x94a3b8, 0, 0.45, 0, bench);
  const cargo = box('box', 0.7, 0.7, 0.7, 0xf59e0b, -1, 1.25, 0, bench);
  const pusher = box('pusher', 0.3, 0.5, 0.6, 0xdc2626, -1.5, 1.15, 0, bench);
  const rail = box('rail', 4.4, 0.06, 0.2, 0x1e293b, -0.2, 0.93, 0.45, bench);
  movedBy(pusher, { kind: 'motor', by: rail });
  if (!has('nocause')) movedBy(cargo, { kind: 'part', by: pusher });
  if (has('hidden')) box('pillar', 3.4, 4, 0.3, 0x64748b, 0, 2, 2.2);
  if (has('floating')) box('crate', 0.6, 0.6, 0.6, 0x10b981, 2.2, 2.4, -1.4);
  if (has('clipping')) box('post', 0.3, 0.8, 0.4, 0x10b981, 0.3, 1.3, 0);
  const pop = has('popin') ? box('crate', 0.8, 0.8, 0.8, 0x10b981, 3.2, 0.4, 1.4) : null;

  const tex = createPlaqueTexture('BENCH', 'PLANTED', '#0F172A', '#38BDF8');
  const signMat = new THREE.MeshBasicMaterial({ map: tex });
  const signGeo = new THREE.PlaneGeometry(1.2, 0.5);
  made.push(signMat, signGeo, ...(has('leak') ? [] : [tex]));
  const sign = new THREE.Mesh(signGeo, signMat);
  sign.name = 'sign';
  sign.position.set(0, 0.45, 0.61);
  if (has('sign')) {
    box('sign post', 0.1, 3, 0.1, 0x64748b, -3.2, 1.5, -1);
    sign.position.set(-3.2, 2.7, -0.94);
  }
  root.add(sign);
  const anchor = (x: number) => {
    const o = new THREE.Object3D();
    o.position.set(x, 2, 0);
    root.add(o);
    return o;
  };

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 3, 7.5),
    defaultCameraTarget: new THREE.Vector3(0, 0.9, 0),
    primaryAnchor: anchor(-1),
    secondaryAnchor: anchor(1),
    particleCenter: new THREE.Vector3(),
    update: (t) => {
      let k = smooth(t, 0.2, 1.8) + smooth(t, 2.2, 3.8) + (has('static') ? 0 : smooth(t, 4.2, 5.8));
      if (has('abrupt')) k = Math.max(0, Math.min(3, (t - 0.5) * 0.62));
      if (has('teleport')) k = t < 1 ? 0 : t < 3 ? 1 : t < 5 ? 2 : 3;
      cargo.position.x = -1 + k * 0.8;
      pusher.position.x = -1.5 + k * 0.8;
      if (has('falsecause')) {
        pusher.position.x = -2;
        pusher.position.z = 0.1 * k;
      }
      if (pop) pop.visible = t > 3;
      return { glitchIntensity: 0, magicDustIntensity: 0, stasisIntensity: 0, brakeReleaseBoost: 0 };
    },
    dispose: () => made.forEach((m) => m.dispose()),
  };
}
