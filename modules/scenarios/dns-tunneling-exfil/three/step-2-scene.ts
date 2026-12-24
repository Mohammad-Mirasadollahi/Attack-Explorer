import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { Choreography } from '@/components/three/kit/choreography';
import { gatehouse } from '@/components/three/kit/sets/gatehouse';
import { during } from '@/components/three/kit/stage';
import { markSubject, movedBy } from '@/components/three/kit/tags';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import * as THREE from 'three';
import { Cast } from './cast';

/**
 * Step 2. The entrance of the boat yard. A colleague shows a question card at the desk, and the guard's register counts it.
 * The helper walks past the desk and lays a coded card straight into the tray of the messenger house. The register does not move.
 */
export function buildStep2Scene(materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const c = new Cast(materials);
  const { shop } = c;
  const room = gatehouse(c, { wall: 0xcfd8c8, floor: 0x949a8c });
  const top = 0.95;

  // Register with five flags. Each push on the knob raises one.
  const register = c.put(shop.group('register of questions'), -1.04, top, -1.34);
  shop.box(register, 'register case', [0.3, 0.17, 0.12], 0x0f766e, [0, 0, 0]);
  shop.box(register, 'register window', [0.26, 0.07, 0.004], 0xf8fafc, [0, 0.055, 0.061], { ink: 0, bevel: 0 });
  const flags = [0, 1, 2, 3].map((i) => {
    const f = shop.group(`flag ${i + 1}`);
    f.position.set(-0.09 + i * 0.06, 0, 0.0);
    register.add(f);
    shop.box(f, 'flag', [0.045, 0.14, 0.012], 0xfacc15, [0, 0.02, 0.03], { ink: 0.002 });
    movedBy(f, { kind: 'motor', by: register });
    return f;
  });
  const knob = shop.group('register knob');
  register.add(knob);
  shop.bar(knob, 'knob stem', [0, 0.1, -0.03], [0, 0.23, -0.03], 0.01, 0xcbd5e1, { ink: 0.002 });
  shop.bar(knob, 'knob head', [0, 0.23, -0.03], [0, 0.255, -0.03], 0.034, 0xef4444, { ink: 0.002 });
  const press = new THREE.Object3D();
  press.position.set(0, 0.257, -0.03);
  knob.add(press);

  const tray = c.houseTray(0.12, -1.0);
  const plain = c.put(c.plainCard(), -1.45, top, -1.12, Math.PI);
  const long = c.card();
  c.put(long, 0, 1.1, 0, 2.3);
  const strip = c.coded();
  strip.position.set(long.x0, long.top, 0);
  long.add(strip);

  const guard = c.person({ name: 'guard', top: 'shirt', topColor: 0x9fb3c8, trousers: 0x273549, vest: 0x0f766e, hair: 'bun', hairColor: 0x3b2417, skin: 0xefc2a0 }, { ...room.spots.guard.stand, x: -1.32 });
  const colleague = c.person({ name: 'colleague', top: 'shirt', topColor: 0xf2c14e, trousers: 0x3b4a5e, hair: 'short', hairColor: 0x5b3a1e, skin: 0xb77b56 }, { x: -1.45, z: -0.6, heading: Math.PI });
  const helper = c.helper({ x: -2.3, z: 1.75, heading: 2.3 });

  const play = new Choreography().add(guard, colleague, helper);
  // Phase 1: the colleague's card is counted.
  play.carry(plain, { by: colleague, hands: 'both', from: -1, to: 1.6, place: { x: -1.45, y: top, z: -1.12 } });
  guard.lookAt(0.3, plain, 2.4);
  guard.reach('left', press, { start: 2.0, hold: 2.8, release: 4.0, end: 4.7 }, { grip: 0.15, approach: 'above' });
  movedBy(knob, { kind: 'hand', by: guard.hands.left });
  play.drive((t) => {
    knob.position.y = -0.035 * (during(t, 3.0, 3.4) - during(t, 3.5, 3.9));
    flags[0].position.y = 0.105 * during(t, 3.15, 3.9);
  });
  // Phase 2: it goes into the tray.
  play.carry(plain, { by: colleague, hands: 'both', from: 4.6, to: 8.0, place: { x: 0.1, y: tray.top, z: -1.0, heading: Math.PI / 2 } });
  colleague.turn(5.4, Math.PI / 2, 6.1);
  colleague.walk(6.0, [{ x: -0.42, z: -0.98 }], 7.1);
  colleague.turn(8.7, 0.6, 9.3);
  colleague.walk(9.2, [{ x: 0.15, z: 0.35 }, { x: 2.0, z: 0.8 }], 11.4);
  // Phase 3: the helper goes straight to the tray.
  play.carry(long, { by: helper, hands: 'both', from: -1, to: 14.5, place: { x: 0.1, y: tray.top + 0.026, z: -1.0, heading: Math.PI / 2 } });
  helper.walk(9.0, [{ x: -1.1, z: 0.65 }, { x: -0.75, z: -0.55 }, { x: -0.41, z: -0.98 }], 12.6);
  helper.turn(12.65, Math.PI / 2, 13.3);
  guard.lookAt(9.0, register, 15.5);
  helper.lookAt(15.2, guard.bones.head, 16.5);

  markSubject(register, [0]);
  markSubject(guard.root, [0]);
  markSubject(plain, [0, 1]);
  markSubject(colleague.root, [1]);
  markSubject(tray.g, [1, 2]);
  markSubject(helper.root, [2]);
  markSubject(long, [2]);
  return c.scene(play, [c.anchor(-1.04, 1.5, -1.34), c.anchor(0.12, 1.5, -1.0)]);
}
