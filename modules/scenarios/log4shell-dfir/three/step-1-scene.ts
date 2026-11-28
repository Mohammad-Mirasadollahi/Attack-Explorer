import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  evaluateLog4shellStep1State,
} from '../choreography';
import {
  buildMailroomEnvironment,
  buildSortingConveyor,
  createContactShadow,
  createMailroomPbrPalette,
  createMailroomPlaque,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellStep1Scene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures);

  root.add(
    buildMailroomEnvironment(
      palette,
      textures,
      15.5,
      10.5,
      'STEP 01 · INBOUND SORTING BELT & ARCH CAMERA',
      'NGINX EDGE-GW-02 LOGGING · SURICATA SID 2034649 · OBFUSCATION LIMITS'
    )
  );

  const conveyor = buildSortingConveyor(palette);
  conveyor.group.scale.setScalar(1.35);
  conveyor.group.position.set(0, 0, 0.25);
  root.add(conveyor.group);

  const shadow = createContactShadow(3.1, 1.5, textures);
  shadow.position.set(0, 0.022, 0.25);
  root.add(shadow);

  // Translucent blue edge camera scan flash cone
  const scanMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
  });
  const scanCone = new THREE.Mesh(
    new THREE.ConeGeometry(1.35, 2.2, 22, 1, true),
    scanMat
  );
  scanCone.position.set(0, 2.5, 0.3);
  root.add(scanCone);

  const plaque = createMailroomPlaque(
    'X-API-VERSION HEADER',
    'NGINX + SURICATA SID 2034649',
    '#38bdf8',
    textures,
    3.4,
    0.7
  );
  plaque.position.set(0, 0.42, 2.55);
  plaque.rotation.x = -0.35;
  root.add(plaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.2, 1.8, 0.3);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.8, 3.4, 0.3);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.3, 12.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.45, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.1, 0.25),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((elapsedSec % LOG4SHELL_STEP_DURATION_SEC) + LOG4SHELL_STEP_DURATION_SEC) %
        LOG4SHELL_STEP_DURATION_SEC /
        LOG4SHELL_STEP_DURATION_SEC;
      const st = evaluateLog4shellStep1State(tNorm, cutawayMode);

      conveyor.parcel.position.x = -1.6 + st.parcelRollProgress * 3.15;
      conveyor.cameraLensMat.emissiveIntensity = 0.45 + st.cameraFlashIntensity * 1.4;
      scanMat.opacity = 0.06 + st.cameraFlashIntensity * 0.28;
      palette.crimsonAlertMat.emissiveIntensity =
        0.5 + st.obfuscationBypassGlow * 0.9;

      return {
        glitchIntensity: st.obfuscationBypassGlow * 0.28,
        magicDustIntensity: 0.2 + st.cameraFlashIntensity * 0.3,
        stasisIntensity: 0,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
