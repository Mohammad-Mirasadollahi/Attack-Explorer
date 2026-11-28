import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateThreeCxStep1State } from '../choreography';
import {
  buildCleanroomEnvironment,
  buildHologramPressMachine,
  buildVoipPhoneUnit,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  createContactShadow,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxStep1Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCleanroomPbrPalette(textures);

  root.add(buildCleanroomEnvironment(palette, textures, 15.0, 10.5));

  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(11.4, 0.72, 2.0),
    palette.conveyorSteelMat
  );
  belt.position.set(0, 0.36, 0.2);
  belt.castShadow = true;
  belt.receiveShadow = true;
  root.add(belt);
  root.add(createContactShadow(5.8, 1.2, textures, 0.38));

  // Upstream covert robotic sabotage arm (left)
  const armPivot = new THREE.Group();
  armPivot.position.set(-3.4, 4.4, 0.2);
  const armShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.16, 2.0, 14),
    palette.darkChassisMat
  );
  armShaft.position.y = -1.0;
  armPivot.add(armShaft);
  const armHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.24, 0.5),
    palette.crimsonMetalMat
  );
  armHead.position.y = -2.05;
  armPivot.add(armHead);
  root.add(armPivot);

  const armPlaque = createCleanroomPlaque('PRE-SIGNING TAMPER', 'FFMPEG + D3DCOMPILER SWAP', '#e11d48', textures, 2.4, 0.56);
  armPlaque.position.set(-3.4, 4.45, -1.8);
  root.add(armPlaque);

  // Center: Official Gold Hologram EV Press
  const press = buildHologramPressMachine(palette, textures);
  press.group.position.set(0.2, 0.72, 0.15);
  root.add(press.group);

  // Right: Quality Inspector Scanner Arch
  const gateGroup = new THREE.Group();
  gateGroup.position.set(3.6, 0.72, 0.2);
  const rearPost = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 2.5, 0.26),
    palette.conveyorSteelMat
  );
  rearPost.position.set(0, 1.25, -0.82);
  gateGroup.add(rearPost);
  const scannerBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.2, 1.6),
    palette.emeraldSealMat
  );
  scannerBar.position.set(0, 2.45, -0.05);
  gateGroup.add(scannerBar);
  const scanBeam = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 2.1, 1.25),
    palette.emeraldSealMat
  );
  scanBeam.position.set(0, 1.35, 0.05);
  gateGroup.add(scanBeam);
  root.add(gateGroup);

  const gatePlaque = createCleanroomPlaque('AUTHENTICODE GATE', 'SIGNED = TRUE · WAVED PAST', '#10b981', textures, 2.4, 0.56);
  gatePlaque.position.set(3.6, 4.15, -1.8);
  root.add(gatePlaque);

  const phone = buildVoipPhoneUnit(palette, textures);
  phone.group.position.set(-3.4, 0.74, 0.2);
  root.add(phone.group);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.4, 2.6, 0.2);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.2, 3.0, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(-0.4, 4.1, 9.8),
    defaultCameraTarget: new THREE.Vector3(-0.2, 2.1, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.1, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const s = evaluateThreeCxStep1State(elapsedSec, cutawayMode);
      armPivot.position.y = 4.4 - s.sabotageArmExtend * 1.35;
      phone.group.position.x = -3.4 + s.phoneXProgress * 7.0;
      phone.lidPivot.rotation.x = -s.cutawayOpen * 1.15;
      phone.riggedGear.visible = s.riggedPartsSeated > 0.25;
      phone.hologramSeal.visible = s.hologramAuthentic;
      phone.cipherRibbon.visible = false;
      phone.hoverRadio.visible = false;
      press.ramGroup.position.y = 2.45 - s.pressStampDown * 1.05;
      scanBeam.visible = s.inspectorGreenPass > 0.05;
      palette.emeraldSealMat.emissiveIntensity = 0.4 + s.inspectorGreenPass * 0.75;
      return {
        glitchIntensity: s.sabotageArmExtend * 0.28,
        magicDustIntensity: 0.2 + s.inspectorGreenPass * 0.25,
        stasisIntensity: s.hologramAuthentic ? 0.3 : 0,
        brakeReleaseBoost: s.pressStampDown * 0.35,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
