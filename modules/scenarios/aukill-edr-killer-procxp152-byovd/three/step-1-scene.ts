import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AUKILL_STEP_DURATION_SEC,
  evaluateAukillStep1State,
} from '../choreography';
import {
  buildBrassEmergencyWrench,
  buildDseCheckpointArch,
  buildReactorEnvironment,
  buildToolLockerAssembly,
  createContactShadow,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
} from './pbr-reactor-assets';

export function buildAukillStep1Scene(
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createReactorPbrPalette(textures, isSoftwareGl);

  root.add(
    buildReactorEnvironment(
      palette,
      textures,
      15.5,
      10.8,
      'STEP #1 · SIGNED DRIVER DROP & RING 0 LOAD',
      'PROCEXP152.SYS v16.32 · VALID MSFT SIG · SYSMON EID 6 & EID 7045'
    )
  );

  // Left: Industrial Maintenance Drop Crate (aukill.exe PID 5104)
  const crateGroup = buildToolLockerAssembly(palette, textures, true);
  crateGroup.position.set(-3.9, 0, 0.2);
  const cratePlaque = createReactorPlaque(
    'AUKILL.EXE (PID 5104)',
    'SYSTEM32\\DRIVERS\\PROCEXP152.SYS',
    '#f59e0b',
    textures,
    2.7,
    0.52
  );
  cratePlaque.position.set(0, 3.45, -1.55);
  crateGroup.add(cratePlaque);
  root.add(crateGroup);

  // Center: Multi-part Crest-Only DSE Checkpoint Arch + Gatehouse Audit Console
  const dseRig = buildDseCheckpointArch(palette, textures);
  dseRig.group.position.set(0, 0, 0.15);
  const gatePlaque = createReactorPlaque(
    'DSE CREST-ONLY GATE',
    'VALID MSFT STAMP · NO RECALL CHECK',
    '#38bdf8',
    textures,
    2.95,
    0.52
  );
  gatePlaque.position.set(0, 3.45, 0.42);
  dseRig.group.add(gatePlaque);
  root.add(dseRig.group);

  // Right: Recessed Kernel Ring 0 Reactor Pit Shaft with Split Sliding Steel Hatch
  const pitGroup = new THREE.Group();
  pitGroup.position.set(3.95, 0, 0.2);
  pitGroup.add(createContactShadow(1.75, 1.55, textures, 0.46));

  const shaftOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(1.55, 1.75, 0.94, 24),
    palette.gunmetalMat
  );
  shaftOuter.position.y = 0.47;
  shaftOuter.castShadow = true;
  pitGroup.add(shaftOuter);

  const shaftInner = new THREE.Mesh(
    new THREE.CylinderGeometry(1.25, 1.25, 0.85, 24),
    palette.darkChassisMat
  );
  shaftInner.position.y = 0.56;
  pitGroup.add(shaftInner);

  const shaftHazard = new THREE.Mesh(
    new THREE.TorusGeometry(1.52, 0.1, 10, 28),
    palette.hazardStripeMat
  );
  shaftHazard.rotation.x = Math.PI / 2;
  shaftHazard.position.y = 0.96;
  pitGroup.add(shaftHazard);

  const ring0GlowMat = palette.crimsonSurgeMat.clone();
  const ring0Core = new THREE.Mesh(
    new THREE.TorusGeometry(1.06, 0.065, 10, 26),
    ring0GlowMat
  );
  ring0Core.rotation.x = Math.PI / 2;
  ring0Core.position.y = 0.92;
  pitGroup.add(ring0Core);

  // Split sliding blast hatch doors
  const hatchLeft = new THREE.Mesh(
    new THREE.BoxGeometry(1.24, 0.14, 2.35),
    palette.brushedSteelMat
  );
  hatchLeft.position.set(-0.63, 1.02, 0);
  pitGroup.add(hatchLeft);

  const hatchRight = new THREE.Mesh(
    new THREE.BoxGeometry(1.24, 0.14, 2.35),
    palette.brushedSteelMat
  );
  hatchRight.position.set(0.63, 1.02, 0);
  pitGroup.add(hatchRight);

  const pitPlaque = createReactorPlaque(
    'KERNEL RING 0 PIT',
    '0xFFFFF80541200000 · EID 7045',
    '#e11d48',
    textures,
    2.75,
    0.52
  );
  pitPlaque.position.set(0, 3.45, -1.55);
  pitGroup.add(pitPlaque);
  root.add(pitGroup);

  // Forged Brass Emergency Wrench gliding from crate through DSE arch into Ring 0 pit
  const wrench = buildBrassEmergencyWrench(palette);
  wrench.scale.setScalar(1.18);
  wrench.position.set(-3.75, 1.85, 0.25);
  root.add(wrench);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 1.9, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.95, 1.65, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.7, 11.2),
    defaultCameraTarget: new THREE.Vector3(0, 1.8, 0.15),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AUKILL_STEP_DURATION_SEC) + AUKILL_STEP_DURATION_SEC) %
          AUKILL_STEP_DURATION_SEC) /
        AUKILL_STEP_DURATION_SEC;
      const s = evaluateAukillStep1State(t, cutawayMode);

      wrench.position.x =
        -3.75 + s.wrenchCarryProgress * 3.75 + s.pitEntryProgress * 3.95;
      wrench.position.y =
        1.85 + Math.sin(s.stampScanGlow * Math.PI) * 0.42 - s.pitEntryProgress * 0.92;
      wrench.rotation.z = s.stampScanGlow * 0.35 - s.pitEntryProgress * 1.15;

      dseRig.scanCurtain.position.y = 1.72 + s.cutawayOpen * 0.72;
      dseRig.statusLampMat.emissiveIntensity = 0.45 + s.stampScanGlow * 0.95;
      hatchLeft.position.x = -0.63 - s.pitEntryProgress * 0.92;
      hatchRight.position.x = 0.63 + s.pitEntryProgress * 0.92;
      ring0GlowMat.emissiveIntensity = 0.3 + s.pitEntryProgress * 1.0;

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
