import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AUKILL_STEP_DURATION_SEC,
  evaluateAukillMemoryDiffState,
} from '../choreography';
import {
  buildBrassEmergencyWrench,
  buildReactorEnvironment,
  createContactShadow,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
} from './pbr-reactor-assets';

export function buildAukillMemoryDiffScene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createReactorPbrPalette(textures);

  root.add(
    buildReactorEnvironment(
      palette,
      textures,
      15.0,
      10.5,
      'MEMORY FORENSICS · RING 0 BYOVD VS HVCI',
      '0xFFFFF80541200000 LOADED VS 0xC0000428 BLOCKED'
    )
  );

  // Left Plinth: Open Reactor Shaft with Loaded PROCEXP152.SYS
  const leftGroup = new THREE.Group();
  leftGroup.position.set(-3.1, 0, 0.2);
  leftGroup.add(createContactShadow(1.7, 1.35, textures, 0.42));

  const leftShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 1.65, 0.92, 22),
    palette.gunmetalMat
  );
  leftShaft.position.y = 0.46;
  leftGroup.add(leftShaft);

  const leftWrench = buildBrassEmergencyWrench(palette);
  leftWrench.position.set(0, 1.48, 0);
  leftWrench.rotation.z = 0.45;
  leftGroup.add(leftWrench);

  const leftRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.1, 0.08, 12, 28),
    palette.crimsonSurgeMat
  );
  leftRing.rotation.x = Math.PI / 2;
  leftRing.position.y = 1.05;
  leftGroup.add(leftRing);

  const leftPlaque = createReactorPlaque(
    'VULNERABLE DSE ONLY',
    'PROCEXP152 IN RING 0 · PPL OFF',
    '#e11d48',
    textures,
    2.9,
    0.56
  );
  leftPlaque.position.set(0, 3.35, -1.55);
  leftGroup.add(leftPlaque);
  root.add(leftGroup);

  // Right Plinth: Sealed HVCI Recall Gate Blocking Load
  const rightGroup = new THREE.Group();
  rightGroup.position.set(3.1, 0, 0.2);
  rightGroup.add(createContactShadow(1.7, 1.35, textures, 0.42));

  const rightShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 1.65, 0.92, 22),
    palette.gunmetalMat
  );
  rightShaft.position.y = 0.46;
  rightGroup.add(rightShaft);

  const sealedCap = new THREE.Mesh(
    new THREE.CylinderGeometry(1.38, 1.42, 0.34, 22),
    palette.emeraldShutterMat
  );
  sealedCap.position.y = 1.12;
  rightGroup.add(sealedCap);

  const rightBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 16, 16),
    palette.sapphireBeaconMat
  );
  rightBeacon.position.y = 1.95;
  rightGroup.add(rightBeacon);

  const rightPlaque = createReactorPlaque(
    'HVCI + DRIVER BLOCKLIST',
    '0xC0000428 · EID 3077 BLOCK',
    '#10b981',
    textures,
    2.9,
    0.56
  );
  rightPlaque.position.set(0, 3.35, -1.55);
  rightGroup.add(rightPlaque);
  root.add(rightGroup);

  // Rear-cantilevered Golden Inspection Gantry (starts centered at x=0)
  const gantryRail = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.24, 0.28),
    palette.steelConsoleMat
  );
  gantryRail.position.set(0, 4.3, -1.0);
  root.add(gantryRail);

  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 4.15, 0.2);
  const arm = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.24, 1.35),
    palette.brassWrenchMat
  );
  arm.position.set(0, 0.12, -0.58);
  scannerCarriage.add(arm);
  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.26, 0.44),
    palette.amberIndicatorMat
  );
  scannerCarriage.add(head);
  const laserCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 3.25),
    palette.amberIndicatorMat
  );
  laserCurtain.position.y = -1.72;
  scannerCarriage.add(laserCurtain);
  root.add(scannerCarriage);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.1, 1.8, 0.2);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.1, 1.8, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.4, 10.6),
    defaultCameraTarget: new THREE.Vector3(0, 1.9, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.0, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AUKILL_STEP_DURATION_SEC) + AUKILL_STEP_DURATION_SEC) %
          AUKILL_STEP_DURATION_SEC) /
        AUKILL_STEP_DURATION_SEC;
      const s = evaluateAukillMemoryDiffState(t, cutawayMode);

      scannerCarriage.position.x = Math.sin(s.forensicSweepProgress * Math.PI * 1.5) * 3.1;
      leftWrench.rotation.y = elapsedSec * 1.4;
      leftWrench.position.y = 1.48 + s.cutawayOpen * 0.28;
      palette.crimsonSurgeMat.emissiveIntensity = 0.35 + s.leftBypassGlow * 0.85;
      palette.emeraldShutterMat.emissiveIntensity = 0.35 + s.rightBlockGlow * 0.85;
      rightBeacon.position.y = 1.95 + Math.sin(elapsedSec * 2.5) * 0.08;

      return {
        glitchIntensity: s.leftBypassGlow * 0.34,
        magicDustIntensity: 0.22 + s.forensicSweepProgress * 0.34,
        stasisIntensity: 0.2 + s.rightBlockGlow * 0.35,
        brakeReleaseBoost: s.rightBlockGlow * 0.26,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
