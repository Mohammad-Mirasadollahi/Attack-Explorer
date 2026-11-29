import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiStep1State,
} from '../choreography';
import {
  buildCovertTechnician,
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
      24.4,
      13.6,
      'STEP #1 · ENCODED POWERSHELL & AMSISCANBUFFER LOOKUP',
      'WINWORD (PID 3820) -> POWERSHELL (PID 5412) · 0x7FF9C2142840 · EID 4104',
      '#38bdf8'
    )
  );

  // FAR-LEFT: Executive Brass Mail Chute (winword.exe PID 3820 -> Q4_Budget_Review.docm)
  const chuteGroup = new THREE.Group();
  chuteGroup.position.set(-4.2, 0, -0.35);
  chuteGroup.add(createContactShadow(1.45, 1.2, textures, 0.42));

  const chuteShaft = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 4.6, 1.02),
    palette.gunmetalMat
  );
  chuteShaft.position.y = 3.2;
  chuteGroup.add(chuteShaft);

  const chuteCollar = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.24, 1.18),
    palette.brassJumperMat
  );
  chuteCollar.position.set(0, 1.22, 0.04);
  chuteGroup.add(chuteCollar);

  const chuteTray = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 0.92, 1.42),
    palette.anodizedSteelMat
  );
  chuteTray.position.set(0.32, 0.46, 0.36);
  chuteGroup.add(chuteTray);

  const chuteMouth = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.44, 0.24),
    palette.darkChassisMat
  );
  chuteMouth.position.set(0.18, 1.15, 0.56);
  chuteGroup.add(chuteMouth);

  // Encoded macro document packet gliding out of Word mail chute
  const macroSlip = new THREE.Group();
  const slipBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.14, 0.58),
    palette.crimsonThreatMat
  );
  macroSlip.add(slipBody);
  const slipBand = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.16, 0.6),
    palette.amberRwxMat
  );
  macroSlip.add(slipBand);
  macroSlip.position.set(0.28, 1.04, 0.36);
  chuteGroup.add(macroSlip);

  const chutePlaque = createWorkshopPlaque(
    'MAIL CHUTE · WINWORD',
    'PID 3820 -> PWSH -ENC 5412',
    '#f59e0b',
    textures,
    2.55,
    0.58
  );
  chutePlaque.position.set(0.15, 2.72, 0.64);
  chuteGroup.add(chutePlaque);
  root.add(chuteGroup);

  // Covert Technician standing beside the shared workbench in the same Ring 3 room
  const technician = buildCovertTechnician(palette);
  technician.position.set(-2.45, 0, 1.35);
  technician.rotation.y = 0.68;
  root.add(technician);
  const techShadow = createContactShadow(0.65, 0.65, textures, 0.38);
  techShadow.position.set(-2.45, 0.02, 1.35);
  root.add(techShadow);

  // CENTER: Shared Workshop X-Ray Scanner Cabinet & Stamped Brass Serial Plaque (amsi.dll)
  const cabinetGroup = new THREE.Group();
  cabinetGroup.position.set(-0.25, 0, 0.2);
  cabinetGroup.add(createContactShadow(2.75, 1.65, textures, 0.48));

  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(4.5, 0.92, 2.12),
    palette.gunmetalMat
  );
  benchBase.position.y = 0.46;
  cabinetGroup.add(benchBase);

  const benchTrim = new THREE.Mesh(
    new THREE.BoxGeometry(4.62, 0.1, 2.22),
    palette.hazardStripeMat
  );
  benchTrim.position.y = 0.06;
  cabinetGroup.add(benchTrim);

  // Mini X-Ray conveyor lip protruding left & right so the cabinet reads as the scanner unit
  const beltStub = new THREE.Mesh(
    new THREE.BoxGeometry(5.1, 0.18, 1.44),
    palette.conveyorBeltMat
  );
  beltStub.position.set(0, 0.98, 0);
  cabinetGroup.add(beltStub);

  const cabinetBody = new THREE.Mesh(
    new THREE.BoxGeometry(4.05, 1.72, 1.82),
    palette.anodizedSteelMat
  );
  cabinetBody.position.y = 1.84;
  cabinetGroup.add(cabinetBody);

  // Glowing cyan X-Ray trim strips framing the scanner housing
  for (const sx of [-1.94, 1.94]) {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 1.48, 1.88),
      palette.cyanXrayMat
    );
    strip.position.set(sx, 1.84, 0);
    cabinetGroup.add(strip);
  }

  // Liftable top hood for cutaway mode
  const cabinetHood = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.26, 1.94),
    palette.gunmetalMat
  );
  cabinetHood.position.y = 2.8;
  cabinetGroup.add(cabinetHood);

  // Stamped Brass Serial Plaque mounted flush on front of cabinet
  const brassFrame = new THREE.Mesh(
    new THREE.BoxGeometry(3.26, 1.02, 0.14),
    palette.brassJumperMat
  );
  brassFrame.position.set(0, 1.84, 0.92);
  cabinetGroup.add(brassFrame);

  const serialPlaque = createWorkshopPlaque(
    'amsi.dll!AmsiScanBuffer',
    'LIVE VA: 0x7FF9C2142840 · PAGE_EXECUTE_READ',
    '#f59e0b',
    textures,
    3.08,
    0.84
  );
  serialPlaque.position.set(0, 1.84, 1.0);
  cabinetGroup.add(serialPlaque);

  // Chrome guide rail mounted in front of plaque for the brass optical magnifier
  const guideRail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 3.85, 10),
    palette.brushedChromeMat
  );
  guideRail.rotation.z = Math.PI / 2;
  guideRail.position.set(0, 1.06, 1.38);
  cabinetGroup.add(guideRail);

  // Glowing export lock reticle ring around resolved address
  const lockRingMat = palette.amberRwxMat.clone();
  const lockRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.06, 12, 30),
    lockRingMat
  );
  lockRing.position.set(0.32, 1.84, 1.08);
  cabinetGroup.add(lockRing);
  root.add(cabinetGroup);

  // Rear P/Invoke telemetry screen positioned clear of top-left Storyboard HUD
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
    3.25,
    1.6
  );
  exportScreen.position.set(0.55, 3.68, -2.55);
  root.add(exportScreen);

  // Articulated Brass Optical Magnifier gliding along the front rail
  const magnifier = new THREE.Group();
  magnifier.position.set(-1.9, 1.84, 1.62);
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.6, 0.09, 12, 28),
    palette.brassJumperMat
  );
  magnifier.add(rim);
  const lens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.52, 0.52, 0.08, 22),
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
  printer.group.position.set(4.05, 0, -0.15);
  printer.group.rotation.y = -0.22;
  root.add(printer.group);
  const printerShadow = createContactShadow(1.75, 1.35, textures, 0.44);
  printerShadow.position.set(4.05, 0.02, -0.15);
  root.add(printerShadow);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.25, 1.88, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.05, 2.75, -0.15);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.6, 13.5),
    defaultCameraTarget: new THREE.Vector3(0.2, 1.95, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 1.95, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const s = evaluateAmsiStep1State(t, cutawayMode);

      // Encoded macro document glides forward out of Word mail chute
      macroSlip.position.x = 0.28 + s.scrollUnroll * 0.72;
      macroSlip.position.y = 1.04 + Math.sin(s.scrollUnroll * Math.PI) * 0.22;

      // Brass magnifier glides right and snaps onto AmsiScanBuffer plaque
      magnifier.position.x = -1.9 + (s.magnifierX + 2.4) * 0.78;
      magnifier.scale.setScalar(0.92 + s.addressLocked * 0.16);
      lockRingMat.emissiveIntensity = 0.2 + s.addressLocked * 1.15;
      lockRing.scale.setScalar(0.88 + s.addressLocked * 0.18);

      // Paper tape reels out permanently capturing pre-bypass EID 4104
      printer.ribbon.scale.set(1, Math.max(0.14, s.paperTapeProgress), 1);
      printer.ribbon.position.y = 2.12 + s.paperTapeProgress * 0.78;
      printer.statusLedMat.emissiveIntensity = 0.4 + s.paperTapeProgress * 0.9;

      cabinetHood.position.y = 2.8 + s.cutawayLift * 0.45;

      return {
        glitchIntensity: s.addressLocked * 0.25,
        magicDustIntensity: 0.22 + s.paperTapeProgress * 0.34,
        stasisIntensity: s.paperTapeProgress * 0.36,
        brakeReleaseBoost: s.addressLocked * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
