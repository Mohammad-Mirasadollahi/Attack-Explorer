import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiStep1State,
} from '../choreography';
import {
  buildWorkshopEnvironment,
  createContactShadow,
  createWorkshopPbrPalette,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiStep1Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures);

  root.add(
    buildWorkshopEnvironment(
      palette,
      textures,
      15.0,
      10.5,
      'STEP #1 · GETPROCADDRESS EXPORT LOOKUP',
      'AMSI.DLL!AMSISCANBUFFER @ 0x7FF9C2142840 · EID 4104'
    )
  );

  // Center-Left: Scanner Cabinet & Stamped Brass Serial Plaque
  const cabinetGroup = new THREE.Group();
  cabinetGroup.position.set(-1.4, 0, 0.2);
  cabinetGroup.add(createContactShadow(2.2, 1.4, textures, 0.42));

  const cabinet = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 2.2, 1.8),
    palette.anodizedSteelMat
  );
  cabinet.position.y = 1.1;
  cabinetGroup.add(cabinet);

  const serialPlaque = createWorkshopPlaque(
    'AmsiScanBuffer',
    '0x7FF9C2142840 · EXPORT',
    '#f59e0b',
    textures,
    2.8,
    0.72
  );
  serialPlaque.position.set(0, 1.35, 0.94);
  cabinetGroup.add(serialPlaque);
  root.add(cabinetGroup);

  // Brass Magnifier Carriage sweeping across export table
  const magnifier = new THREE.Group();
  magnifier.position.set(-2.4, 1.5, 1.55);
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.09, 12, 26),
    palette.brassJumperMat
  );
  magnifier.add(rim);
  const lens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.48, 0.08, 22),
    palette.frostedGlassMat
  );
  lens.rotation.x = Math.PI / 2;
  magnifier.add(lens);
  root.add(magnifier);

  // Right: Pre-Bypass Paper-Tape Transcript Printer (PowerShell EID 4104)
  const printerGroup = new THREE.Group();
  printerGroup.position.set(3.2, 0, 0.2);
  printerGroup.add(createContactShadow(1.6, 1.2, textures, 0.4));

  const printerBox = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 1.75, 1.6),
    palette.anodizedSteelMat
  );
  printerBox.position.y = 0.88;
  printerGroup.add(printerBox);

  const paperTape = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 1.4, 0.08),
    palette.emeraldSafeMat
  );
  paperTape.position.set(0, 2.15, 0.52);
  printerGroup.add(paperTape);

  const printerPlaque = createWorkshopPlaque(
    'POWERSHELL EID 4104',
    'SCRIPT BLOCK TRANSCRIPT',
    '#10b981',
    textures,
    2.5,
    0.54
  );
  printerPlaque.position.set(0, 3.55, -1.4);
  printerGroup.add(printerPlaque);
  root.add(printerGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.4, 1.8, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.2, 2.0, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 4.4, 10.4),
    defaultCameraTarget: new THREE.Vector3(0.4, 1.8, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 1.8, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const s = evaluateAmsiStep1State(t, cutawayMode);

      magnifier.position.x = s.magnifierX;
      magnifier.scale.setScalar(0.95 + s.addressLocked * 0.2);
      palette.amberRwxMat.emissiveIntensity = 0.35 + s.addressLocked * 0.85;

      paperTape.scale.set(1, Math.max(0.08, s.paperTapeProgress), 1);
      paperTape.position.y = 1.65 + s.paperTapeProgress * 0.65;
      cabinet.position.y = 1.1 + s.cutawayLift * 0.12;

      return {
        glitchIntensity: s.addressLocked * 0.25,
        magicDustIntensity: 0.2 + s.paperTapeProgress * 0.34,
        stasisIntensity: s.paperTapeProgress * 0.35,
        brakeReleaseBoost: s.addressLocked * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
