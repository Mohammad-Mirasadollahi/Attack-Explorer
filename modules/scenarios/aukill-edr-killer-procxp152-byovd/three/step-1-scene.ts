import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AUKILL_STEP_DURATION_SEC,
  evaluateAukillStep1State,
} from '../choreography';
import {
  buildBrassEmergencyWrench,
  buildReactorEnvironment,
  createContactShadow,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
} from './pbr-reactor-assets';

export function buildAukillStep1Scene(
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
      'STEP #1 · SIGNED DRIVER DROP & RING 0 LOAD',
      'PROCEXP152.SYS · VALID MSFT SIG · EID 7045'
    )
  );

  // Left: Maintenance Drop Crate
  const crateGroup = new THREE.Group();
  crateGroup.position.set(-3.6, 0, 0.2);
  crateGroup.add(createContactShadow(1.4, 1.1, textures, 0.4));
  const crate = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.35, 1.6),
    palette.gunmetalMat
  );
  crate.position.y = 0.68;
  crateGroup.add(crate);
  const cratePlaque = createReactorPlaque(
    'AUKILL DROP CRATE',
    'SYSTEM32\\DRIVERS',
    '#f59e0b',
    textures,
    2.4,
    0.52
  );
  cratePlaque.position.set(0, 3.35, -1.5);
  crateGroup.add(cratePlaque);
  root.add(crateGroup);

  // Center: Signature-Only DSE Gate Arch (rear-mounted uprights for unobstructed sightline)
  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, 0, 0.2);
  gateGroup.add(createContactShadow(1.8, 1.2, textures, 0.42));
  for (const sx of [-1.25, 1.25]) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 3.2, 0.36),
      palette.steelConsoleMat
    );
    col.position.set(sx, 1.6, -0.68);
    gateGroup.add(col);
  }
  const archTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 0.42, 1.35),
    palette.gunmetalMat
  );
  archTop.position.set(0, 3.25, -0.2);
  gateGroup.add(archTop);

  const scanCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.5),
    palette.frostedGlassMat
  );
  scanCurtain.position.set(0, 1.7, 0.05);
  gateGroup.add(scanCurtain);

  const gatePlaque = createReactorPlaque(
    'DSE SIGNATURE GATE',
    'VALID CREST · NO BLOCKLIST',
    '#38bdf8',
    textures,
    2.6,
    0.52
  );
  gatePlaque.position.set(0, 3.26, 0.52);
  gateGroup.add(gatePlaque);
  root.add(gateGroup);

  // Right: Reactor Pit Shaft
  const pitGroup = new THREE.Group();
  pitGroup.position.set(3.6, 0, 0.2);
  pitGroup.add(createContactShadow(1.6, 1.4, textures, 0.44));
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 1.6, 0.9, 22),
    palette.gunmetalMat
  );
  shaft.position.y = 0.45;
  pitGroup.add(shaft);
  const hatchLid = new THREE.Mesh(
    new THREE.CylinderGeometry(1.32, 1.32, 0.14, 22),
    palette.hazardStripeMat
  );
  hatchLid.position.set(0, 0.96, 0);
  pitGroup.add(hatchLid);
  const pitPlaque = createReactorPlaque(
    'KERNEL RING 0 PIT',
    'SYSMON EID 6 · EID 7045',
    '#e11d48',
    textures,
    2.5,
    0.52
  );
  pitPlaque.position.set(0, 3.35, -1.5);
  pitGroup.add(pitPlaque);
  root.add(pitGroup);

  const wrench = buildBrassEmergencyWrench(palette);
  wrench.scale.setScalar(1.15);
  wrench.position.set(-3.4, 1.65, 0.2);
  root.add(wrench);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 1.9, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.6, 1.6, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.6, 10.6),
    defaultCameraTarget: new THREE.Vector3(0, 1.8, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AUKILL_STEP_DURATION_SEC) + AUKILL_STEP_DURATION_SEC) %
          AUKILL_STEP_DURATION_SEC) /
        AUKILL_STEP_DURATION_SEC;
      const s = evaluateAukillStep1State(t, cutawayMode);

      wrench.position.x = -3.4 + s.wrenchCarryProgress * 3.4 + s.pitEntryProgress * 3.6;
      wrench.position.y = 1.65 + Math.sin(s.stampScanGlow * Math.PI) * 0.45 - s.pitEntryProgress * 0.85;
      wrench.rotation.z = s.stampScanGlow * 0.45 - s.pitEntryProgress * 1.1;

      scanCurtain.position.y = 1.7 + s.cutawayOpen * 0.85;
      hatchLid.position.x = s.pitEntryProgress * 1.45;
      palette.sapphireBeaconMat.emissiveIntensity = 0.4 + s.stampScanGlow * 0.75;

      return {
        glitchIntensity: s.pitEntryProgress * 0.36,
        magicDustIntensity: 0.22 + s.stampScanGlow * 0.34,
        stasisIntensity: 0.2,
        brakeReleaseBoost: s.pitEntryProgress * 0.32,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
