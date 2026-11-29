import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiStep2State,
} from '../choreography';
import {
  buildBrassMasterWrench,
  buildSixPinFuseBlock,
  buildWorkshopEnvironment,
  createContactShadow,
  createTelemetryScreen,
  createWorkshopPbrPalette,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiStep2Scene(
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
      'STEP #2 · VIRTUALPROTECT PAGE UNLOCK (0x20 RX -> 0x40 RWX)',
      '0x7FF9C2142840 COPY-ON-WRITE PRIVATE FORK · KERNEL ETWTILOGPROTECTVM',
      '#f59e0b'
    )
  );

  // CENTER-LEFT: Open-Cavity X-Ray Side Circuit Cabinet
  const cabinetGroup = new THREE.Group();
  cabinetGroup.position.set(-0.75, 0, 0.25);
  cabinetGroup.add(createContactShadow(2.75, 1.65, textures, 0.48));

  const basePedestal = new THREE.Mesh(
    new THREE.BoxGeometry(4.05, 1.08, 1.96),
    palette.gunmetalMat
  );
  basePedestal.position.y = 0.54;
  cabinetGroup.add(basePedestal);

  const baseCurb = new THREE.Mesh(
    new THREE.BoxGeometry(4.18, 0.1, 2.08),
    palette.hazardStripeMat
  );
  baseCurb.position.y = 0.05;
  cabinetGroup.add(baseCurb);

  const backPanel = new THREE.Mesh(
    new THREE.BoxGeometry(4.05, 2.08, 0.22),
    palette.anodizedSteelMat
  );
  backPanel.position.set(0, 2.1, -0.84);
  cabinetGroup.add(backPanel);

  for (const sx of [-1.92, 1.92]) {
    const sideWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 2.08, 1.92),
      palette.anodizedSteelMat
    );
    sideWall.position.set(sx, 2.1, 0);
    cabinetGroup.add(sideWall);
  }

  const topRoof = new THREE.Mesh(
    new THREE.BoxGeometry(4.18, 0.26, 2.02),
    palette.gunmetalMat
  );
  topRoof.position.set(0, 3.24, 0);
  cabinetGroup.add(topRoof);

  // 6 Live Copper Inspection Fuses with silkscreened 4C 8B DC 49 89 5B bed
  const fuseRig = buildSixPinFuseBlock(palette, false, textures);
  fuseRig.group.position.set(0, 1.28, 0.08);
  fuseRig.group.scale.setScalar(1.1);
  cabinetGroup.add(fuseRig.group);

  // Amber unlocked 0x40 RWX cavity illumination bar
  const rwxGlowMat = palette.amberRwxMat.clone();
  const rwxLightBar = new THREE.Mesh(
    new THREE.BoxGeometry(3.45, 0.14, 0.2),
    rwxGlowMat
  );
  rwxLightBar.position.set(0, 2.94, 0.48);
  cabinetGroup.add(rwxLightBar);

  // Hinged Bolted Blue Glass Safety Hatch (swings outward on left hinge)
  const hatchPivot = new THREE.Group();
  hatchPivot.position.set(-1.78, 2.1, 0.98);

  const glassPane = new THREE.Mesh(
    new THREE.BoxGeometry(3.56, 1.88, 0.1),
    palette.blueSafetyGlassMat
  );
  glassPane.position.x = 1.78;
  hatchPivot.add(glassPane);

  for (const fy of [-0.9, 0.9]) {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(3.62, 0.1, 0.14),
      palette.brushedChromeMat
    );
    bar.position.set(1.78, fy, 0);
    hatchPivot.add(bar);
  }

  // Right-side brass hex bolt
  const hexBolt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.19, 0.26, 6),
    palette.brassJumperMat
  );
  hexBolt.rotation.x = Math.PI / 2;
  hexBolt.position.set(3.34, 0, 0.1);
  hatchPivot.add(hexBolt);

  // Two-piece fracturing blue security tamper seal across hatch seam
  const sealLeft = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.16, 0.15),
    palette.cyanXrayMat
  );
  sealLeft.position.set(3.26, -0.44, 0.1);
  hatchPivot.add(sealLeft);

  const sealRight = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.16, 0.15),
    palette.cyanXrayMat
  );
  sealRight.position.set(3.52, -0.44, 0.1);
  hatchPivot.add(sealRight);
  cabinetGroup.add(hatchPivot);

  // Forged Brass Master Wrench engaged on the hex bolt
  const wrench = buildBrassMasterWrench(palette);
  wrench.position.set(1.56, 2.1, 1.28);
  cabinetGroup.add(wrench);

  // Violet UV Hinge Sensor Beacon + upward laser beam to Ring 0 ETW-Ti monitor
  const uvMat = palette.violetUvMat.clone();
  const uvBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 18, 16),
    uvMat
  );
  uvBeacon.position.set(-1.92, 3.5, 0.92);
  cabinetGroup.add(uvBeacon);

  const uvBeamMat = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const uvBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.24, 2.9, 14),
    uvBeamMat
  );
  uvBeam.position.set(-2.95, 3.35, -0.85);
  uvBeam.rotation.z = 0.56;
  uvBeam.rotation.x = -0.58;
  cabinetGroup.add(uvBeam);
  root.add(cabinetGroup);

  // LEFT-BACK TELEMETRY: Ring 0 ETW-Ti Witness Monitor (positioned low enough to clear top-left HUD)
  const etwScreen = createTelemetryScreen(
    'RING 0 :: ETW-TI WITNESS',
    [
      'EVENT: EtwTiLogProtectVM',
      'TARGET: amsi.dll (PID 5412)',
      'VA: 0x7FF9C2142840',
      'PROT: 0x20 RX -> 0x40 RWX',
    ],
    '#a855f7',
    textures,
    3.1,
    1.62
  );
  etwScreen.position.set(-4.95, 2.6, -2.55);
  etwScreen.rotation.y = 0.24;
  root.add(etwScreen);

  // RIGHT: Dual-Layer Copy-on-Write 4 KB RAM Fork Station
  // Stationary emerald shared System32\amsi.dll plate (untouched for all other processes)
  const sharedPlate = new THREE.Group();
  sharedPlate.position.set(3.95, 0.44, -0.88);
  const sharedBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.52, 0.92),
    palette.emeraldSafeMat
  );
  sharedPlate.add(sharedBody);
  const sharedPlaque = createWorkshopPlaque(
    'SHARED SEC_IMAGE (RX)',
    'OTHER PROCS · CLEAN 0x20',
    '#10b981',
    textures,
    2.36,
    0.42
  );
  sharedPlaque.position.set(0, 0.02, 0.48);
  sharedPlate.add(sharedPlaque);
  root.add(sharedPlate);

  // Twin chrome guide rails for the private Copy-on-Write 4 KB cartridge
  const cowRailBase = new THREE.Mesh(
    new THREE.BoxGeometry(4.1, 0.14, 1.48),
    palette.gunmetalMat
  );
  cowRailBase.position.set(3.75, 0.08, 0.45);
  root.add(cowRailBase);

  for (const rz of [0.05, 0.85]) {
    const rail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 3.9, 10),
      palette.brushedChromeMat
    );
    rail.rotation.z = Math.PI / 2;
    rail.position.set(3.75, 0.2, rz);
    root.add(rail);
  }

  const cowSlab = new THREE.Group();
  cowSlab.position.set(2.0, 0.54, 0.45);
  const slabBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.62, 1.38),
    palette.amberRwxMat
  );
  cowSlab.add(slabBody);
  const slabPlaque = createWorkshopPlaque(
    'PRIVATE CoW PAGE (4 KB)',
    'PID 5412 ONLY · 0x40 RWX',
    '#f59e0b',
    textures,
    2.36,
    0.48
  );
  slabPlaque.position.set(0, 0.02, 0.71);
  cowSlab.add(slabPlaque);
  root.add(cowSlab);

  // Right-back plaque explaining Copy-on-Write isolation
  const cowScreen = createTelemetryScreen(
    'COPY-ON-WRITE FORK',
    [
      'Shared SEC_IMAGE Split',
      'PID 5412: Private RWX 0x40',
      'Other Procs: Clean RX 0x20',
      'Disk System32: Untouched',
    ],
    '#f59e0b',
    textures,
    3.1,
    1.62
  );
  cowScreen.position.set(4.55, 3.18, -2.55);
  cowScreen.rotation.y = -0.22;
  root.add(cowScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.75, 2.1, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-2.65, 3.75, 0.9);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.6, 4.4, 12.6),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.1, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.05, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const s = evaluateAmsiStep2State(t, cutawayMode);

      wrench.rotation.z = s.wrenchAngle;
      wrench.position.z = 1.28 + s.hatchOpenRad * 0.25;
      wrench.visible = s.hatchOpenRad < 1.35;

      // Two-piece tamper seal snaps apart cleanly once bolt twists past threshold
      const crack = Math.max(0, Math.min(1, (s.hatchOpenRad - 0.1) * 3.5));
      sealLeft.position.x = 3.26 - crack * 0.18;
      sealLeft.position.y = -0.44 - crack * 0.45;
      sealLeft.rotation.z = crack * 0.65;
      sealRight.position.x = 3.52 + crack * 0.2;
      sealRight.position.y = -0.44 - crack * 0.45;
      sealRight.rotation.z = -crack * 0.65;
      sealLeft.visible = crack < 0.95;
      sealRight.visible = crack < 0.95;

      hatchPivot.rotation.y = -s.hatchOpenRad;

      // Private Copy-on-Write 4 KB page slides cleanly out along chrome rails
      cowSlab.position.x = 2.0 + s.cowForkSlide * 2.25;
      rwxGlowMat.emissiveIntensity = 0.15 + s.rwxGlow * 1.15;

      // Violet UV Hinge Sensor flashes Ring 0 EtwTiLogProtectVM beacon
      uvMat.emissiveIntensity = 0.22 + s.ring0Beacon * 1.2;
      uvBeacon.scale.setScalar(0.85 + s.ring0Beacon * 0.45);
      uvBeamMat.opacity = s.ring0Beacon * 0.42;

      topRoof.position.y = 3.24 + s.cutawayLift * 0.45;

      return {
        glitchIntensity: s.rwxGlow * 0.36,
        magicDustIntensity: 0.22 + s.ring0Beacon * 0.38,
        stasisIntensity: s.ring0Beacon * 0.42,
        brakeReleaseBoost: s.cowForkSlide * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
