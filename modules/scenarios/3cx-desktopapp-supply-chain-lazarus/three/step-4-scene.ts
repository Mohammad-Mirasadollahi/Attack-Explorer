import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateThreeCxStep4State } from '../choreography';
import {
  buildCleanroomEnvironment,
  buildVoipPhoneUnit,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  createContactShadow,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxStep4Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCleanroomPbrPalette(textures);

  root.add(buildCleanroomEnvironment(palette, textures, 15.0, 10.5));

  // Walnut trader desk spanning center
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 0.9, 2.8),
    palette.walnutDeskMat
  );
  desk.position.set(0, 0.45, 0.3);
  desk.castShadow = true;
  desk.receiveShadow = true;
  root.add(desk);
  root.add(createContactShadow(4.4, 1.6, textures, 0.42));

  // Left: Signed 3CX VoIP Phone (ICONICSTEALER)
  const phone = buildVoipPhoneUnit(palette, textures);
  phone.group.position.set(-2.2, 0.92, 0.35);
  phone.hologramSeal.visible = true;
  root.add(phone.group);

  // Right: Browser Password Tray (Chrome / Edge Login Data)
  const trayGroup = new THREE.Group();
  trayGroup.position.set(2.3, 0.92, 0.35);
  const trayBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.34, 1.5),
    palette.conveyorSteelMat
  );
  trayBase.position.y = 0.17;
  trayGroup.add(trayBase);
  const trayPlaque = createCleanroomPlaque(
    'BROWSER CREDENTIAL TRAY',
    'CHROME / EDGE LOGIN DATA',
    '#38bdf8',
    textures,
    2.1,
    0.48
  );
  trayPlaque.position.set(0, 0.88, -0.78);
  trayGroup.add(trayPlaque);
  root.add(trayGroup);

  // Siphoned keycards flying from browser tray into phone
  const keycards: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const kc = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.08, 0.36),
      palette.cyanBeaconMat
    );
    kc.position.set(2.3, 1.25 + i * 0.12, 0.35);
    root.add(kc);
    keycards.push(kc);
  }

  // Elevated selective VIP Vault (Gopuram) with golden crown
  const vipGroup = new THREE.Group();
  vipGroup.position.set(0.2, 4.1, -0.2);
  const vipCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.76, 0),
    palette.crimsonMetalMat
  );
  vipGroup.add(vipCore);
  const vipCrown = new THREE.Mesh(
    new THREE.TorusGeometry(0.65, 0.08, 12, 24),
    palette.goldBrassMat
  );
  vipCrown.rotation.x = Math.PI / 2;
  vipCrown.position.y = 0.55;
  vipGroup.add(vipCrown);
  root.add(vipGroup);

  const vipTether = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 2.7, 10),
    palette.crimsonMetalMat
  );
  vipTether.position.set(-0.9, 2.6, 0.1);
  vipTether.rotation.z = -0.68;
  root.add(vipTether);

  // Rear Behavioral EDR Watch Panel
  const edrPanel = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.9, 0.24),
    palette.violetWatchMat
  );
  edrPanel.position.set(0, 4.5, -3.5);
  root.add(edrPanel);
  const edrPlaque = createCleanroomPlaque(
    'CROWDSTRIKE BEHAVIORAL EDR',
    'ALERT: SIGNED VOIP READS LOGIN DATA',
    '#8b5cf6',
    textures,
    3.2,
    0.72
  );
  edrPlaque.position.set(0, 4.5, -3.35);
  root.add(edrPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.1, 2.1, 0.3);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.2, 4.1, -0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 4.2, 9.8),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.4, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.4, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const s = evaluateThreeCxStep4State(elapsedSec, cutawayMode);
      phone.lidPivot.rotation.x = -s.cutawayOpen * 1.1;
      phone.riggedGear.rotation.y = elapsedSec * 3.4;

      keycards.forEach((kc, idx) => {
        const local = Math.max(0, Math.min(1, s.keycardSiphon * 1.25 - idx * 0.14));
        kc.position.x = 2.3 - local * 4.5;
        kc.position.y = 1.25 + idx * 0.12 + Math.sin(local * Math.PI) * 1.35;
        kc.rotation.z = Math.sin(local * Math.PI) * 0.45;
      });

      vipGroup.visible = s.vipTetherActive > 0.04;
      vipGroup.scale.setScalar(Math.max(0.01, s.vipTetherActive));
      vipGroup.rotation.y = elapsedSec * 1.4;
      vipTether.visible = s.vipTetherActive > 0.25;

      palette.violetWatchMat.emissiveIntensity =
        0.28 + s.edrAlertLevel * (0.7 + 0.35 * Math.sin(elapsedSec * 8));

      return {
        glitchIntensity: s.edrAlertLevel * 0.38,
        magicDustIntensity: 0.22 + s.keycardSiphon * 0.32,
        stasisIntensity: s.containmentActive ? 0.35 : 0,
        brakeReleaseBoost: s.vipTetherActive * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
