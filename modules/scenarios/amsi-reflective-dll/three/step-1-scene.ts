import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiStep1State,
} from '../choreography';
import {
  buildPaperTapePrinter,
  buildWorkshopEnvironment,
  createContactShadow,
  createTelemetryScreen,
  createWorkshopPbrPalette,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiStep1Scene(
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures, isSoftwareGl);

  root.add(
    buildWorkshopEnvironment(
      palette,
      textures,
      16.2,
      10.8,
      'STEP #1 · ENCODED POWERSHELL & AMSISCANBUFFER LOOKUP',
      'WINWORD (PID 3820) -> POWERSHELL (PID 5412) · 0x7FF9C2142840 · EID 4104'
    )
  );

  // FAR-LEFT: Executive Mail Chute (winword.exe PID 3820 -> Q4_Budget_Review.docm)
  const chuteGroup = new THREE.Group();
  chuteGroup.position.set(-4.75, 0, -0.55);
  chuteGroup.add(createContactShadow(1.3, 1.1, textures, 0.36));

  const chuteShaft = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 3.6, 0.95),
    palette.gunmetalMat
  );
  chuteShaft.position.y = 2.4;
  chuteGroup.add(chuteShaft);

  const chuteTray = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 0.85, 1.3),
    palette.anodizedSteelMat
  );
  chuteTray.position.set(0.25, 0.425, 0.35);
  chuteGroup.add(chuteTray);

  // Macro document packet emerging from chute
  const macroSlip = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.14, 0.54),
    palette.crimsonThreatMat
  );
  macroSlip.position.set(0.25, 1.1, 0.35);
  chuteGroup.add(macroSlip);

  const chutePlaque = createWorkshopPlaque(
    'MAIL CHUTE · WINWORD',
    'PID 3820 -> PWSH -ENC 5412',
    '#f59e0b',
    textures,
    2.45,
    0.58
  );
  chutePlaque.position.set(0.15, 3.55, 0.56);
  chuteGroup.add(chutePlaque);
  root.add(chuteGroup);

  // CENTER-LEFT: X-Ray Scanner Cabinet & Stamped Brass Serial Plaque (amsi.dll)
  const cabinetGroup = new THREE.Group();
  cabinetGroup.position.set(-0.75, 0, 0.15);
  cabinetGroup.add(createContactShadow(2.45, 1.5, textures, 0.44));

  // Conveyor pedestal legs & belt rim
  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.88, 2.0),
    palette.gunmetalMat
  );
  benchBase.position.y = 0.44;
  cabinetGroup.add(benchBase);

  const cabinetBody = new THREE.Mesh(
    new THREE.BoxGeometry(3.85, 1.68, 1.76),
    palette.anodizedSteelMat
  );
  cabinetBody.position.y = 1.72;
  cabinetGroup.add(cabinetBody);

  // Top X-ray status hood (lifts slightly in cutaway)
  const cabinetHood = new THREE.Mesh(
    new THREE.BoxGeometry(3.96, 0.24, 1.86),
    palette.gunmetalMat
  );
  cabinetHood.position.y = 2.66;
  cabinetGroup.add(cabinetHood);

  // Stamped Brass Serial Plaque mounted flush on front of cabinet
  const brassFrame = new THREE.Mesh(
    new THREE.BoxGeometry(3.04, 0.94, 0.12),
    palette.brassJumperMat
  );
  brassFrame.position.set(0, 1.72, 0.9);
  cabinetGroup.add(brassFrame);

  const serialPlaque = createWorkshopPlaque(
    'amsi.dll!AmsiScanBuffer',
    'LIVE VA: 0x7FF9C2142840 · PAGE_EXECUTE_READ',
    '#f59e0b',
    textures,
    2.88,
    0.78
  );
  serialPlaque.position.set(0, 1.72, 0.97);
  cabinetGroup.add(serialPlaque);

  // Glowing export lock highlight ring around target address
  const lockRingMat = palette.amberRwxMat.clone();
  const lockRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.055, 12, 28),
    lockRingMat
  );
  lockRing.position.set(0.35, 1.72, 1.06);
  cabinetGroup.add(lockRing);

  // Cabinet rear telemetry display
  const exportScreen = createTelemetryScreen(
    'P/INVOKE EXPORT RESOLVER',
    [
      'LoadLibrary("amsi.dll")',
      'GetProcAddress("AmsiScanBuffer")',
      'RET VA: 0x7FF9C2142840',
      'SYSMON EID 1: PID 3820->5412',
    ],
    '#38bdf8',
    textures,
    2.95,
    1.45
  );
  exportScreen.position.set(0, 3.65, -0.75);
  cabinetGroup.add(exportScreen);
  root.add(cabinetGroup);

  // Articulated Brass Optical Magnifier Carriage sweeping across the serial plaque
  const magnifier = new THREE.Group();
  magnifier.position.set(-2.4, 1.72, 1.65);
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.085, 12, 28),
    palette.brassJumperMat
  );
  magnifier.add(rim);
  const lens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 0.08, 22),
    palette.blueSafetyGlassMat
  );
  lens.rotation.x = Math.PI / 2;
  magnifier.add(lens);
  const magHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.1, 0.72, 12),
    palette.brassDarkMat
  );
  magHandle.position.set(0, -0.82, 0);
  magnifier.add(magHandle);
  root.add(magnifier);

  // RIGHT: Mechanical Paper-Tape Transcript Printer (PowerShell Operational EID 4104)
  const printer = buildPaperTapePrinter(palette, textures);
  printer.group.position.set(3.85, 0, -0.2);
  printer.group.rotation.y = -0.22;
  root.add(printer.group);
  const printerShadow = createContactShadow(1.65, 1.3, textures, 0.4);
  printerShadow.position.set(3.85, 0.02, -0.2);
  root.add(printerShadow);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.75, 1.8, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.85, 2.65, -0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.8, 4.6, 8.8),
    defaultCameraTarget: new THREE.Vector3(0.4, 1.9, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const s = evaluateAmsiStep1State(t, cutawayMode);

      // Encoded macro document glides forward out of Word mail chute
      macroSlip.position.x = 0.25 + s.scrollUnroll * 0.65;
      macroSlip.position.y = 1.0 + Math.sin(s.scrollUnroll * Math.PI) * 0.2;

      // Brass magnifier glides right and snaps onto AmsiScanBuffer plaque
      magnifier.position.x = -2.4 + (s.magnifierX + 2.4) * 0.78;
      magnifier.scale.setScalar(0.92 + s.addressLocked * 0.16);
      lockRingMat.emissiveIntensity = 0.2 + s.addressLocked * 1.1;
      lockRing.scale.setScalar(0.88 + s.addressLocked * 0.18);

      // Overhead paper tape reels out permanently capturing EID 4104
      printer.ribbon.scale.set(1, Math.max(0.12, s.paperTapeProgress), 1);
      printer.ribbon.position.y = 2.08 + s.paperTapeProgress * 0.78;
      printer.statusLedMat.emissiveIntensity = 0.4 + s.paperTapeProgress * 0.9;

      cabinetHood.position.y = 2.66 + s.cutawayLift * 0.42;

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
