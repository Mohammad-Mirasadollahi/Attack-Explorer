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
      16.2,
      10.8,
      'STEP #2 · VIRTUALPROTECT PAGE UNLOCK (0x20 RX -> 0x40 RWX)',
      '0x7FF9C2142840 COPY-ON-WRITE PRIVATE FORK · KERNEL ETWTILOGPROTECTVM'
    )
  );

  // CENTER: Open-Cavity X-Ray Side Circuit Cabinet (walls wrap AROUND the fuses cleanly)
  const cabinetGroup = new THREE.Group();
  cabinetGroup.position.set(-0.45, 0, 0.25);
  cabinetGroup.add(createContactShadow(2.55, 1.55, textures, 0.44));

  // Pedestal base
  const basePedestal = new THREE.Mesh(
    new THREE.BoxGeometry(3.85, 1.05, 1.85),
    palette.gunmetalMat
  );
  basePedestal.position.y = 0.525;
  cabinetGroup.add(basePedestal);

  // Recessed interior cavity walls (rear + left + right + liftable top cap)
  const backPanel = new THREE.Mesh(
    new THREE.BoxGeometry(3.85, 2.0, 0.22),
    palette.anodizedSteelMat
  );
  backPanel.position.set(0, 2.02, -0.8);
  cabinetGroup.add(backPanel);

  for (const sx of [-1.82, 1.82]) {
    const sideWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 2.0, 1.82),
      palette.anodizedSteelMat
    );
    sideWall.position.set(sx, 2.02, 0);
    cabinetGroup.add(sideWall);
  }

  const topRoof = new THREE.Mesh(
    new THREE.BoxGeometry(3.96, 0.24, 1.9),
    palette.gunmetalMat
  );
  topRoof.position.set(0, 3.12, 0);
  cabinetGroup.add(topRoof);

  // 6 Live Copper Inspection Fuses inside the cavity
  const fuseRig = buildSixPinFuseBlock(palette, false);
  fuseRig.group.position.set(0, 1.24, 0.08);
  fuseRig.group.scale.setScalar(1.06);
  cabinetGroup.add(fuseRig.group);

  // Amber unlocked RWX cavity illumination bar
  const rwxGlowMat = palette.amberRwxMat.clone();
  const rwxLightBar = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.14, 0.18),
    rwxGlowMat
  );
  rwxLightBar.position.set(0, 2.84, 0.45);
  cabinetGroup.add(rwxLightBar);

  // Hinged Bolted Blue Glass Safety Hatch (swings outward on left hinge)
  const hatchPivot = new THREE.Group();
  hatchPivot.position.set(-1.68, 2.02, 0.94);

  const glassPane = new THREE.Mesh(
    new THREE.BoxGeometry(3.36, 1.82, 0.1),
    palette.blueSafetyGlassMat
  );
  glassPane.position.x = 1.68;
  hatchPivot.add(glassPane);

  // Perimeter steel sash bars
  for (const fy of [-0.88, 0.88]) {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(3.42, 0.1, 0.14),
      palette.brushedChromeMat
    );
    bar.position.set(1.68, fy, 0);
    hatchPivot.add(bar);
  }

  // Right-side brass hex bolt & blue tamper seal strip
  const hexBolt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.24, 6),
    palette.brassJumperMat
  );
  hexBolt.rotation.x = Math.PI / 2;
  hexBolt.position.set(3.16, 0, 0.1);
  hatchPivot.add(hexBolt);

  const sealMat = palette.cyanXrayMat.clone();
  const tamperSeal = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.16, 0.14),
    sealMat
  );
  tamperSeal.position.set(3.22, -0.42, 0.1);
  hatchPivot.add(tamperSeal);
  cabinetGroup.add(hatchPivot);

  // Forged Brass Master Wrench engaged on the hex bolt
  const wrench = buildBrassMasterWrench(palette);
  wrench.position.set(1.52, 2.02, 1.24);
  cabinetGroup.add(wrench);

  // Violet UV Hinge Sensor Beacon + upward laser beam to Ring 0 monitor
  const uvMat = palette.violetUvMat.clone();
  const uvBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 16),
    uvMat
  );
  uvBeacon.position.set(-1.82, 3.36, 0.88);
  cabinetGroup.add(uvBeacon);

  const uvBeamMat = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const uvBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.22, 2.4, 14),
    uvBeamMat
  );
  uvBeam.position.set(-2.55, 3.3, -0.4);
  uvBeam.rotation.z = 0.55;
  uvBeam.rotation.x = -0.45;
  cabinetGroup.add(uvBeam);

  root.add(cabinetGroup);

  // LEFT-BACK TELEMETRY: Ring 0 ETW-Ti Witness Monitor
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
    2.9,
    1.55
  );
  etwScreen.position.set(-4.35, 2.95, -2.05);
  etwScreen.rotation.y = 0.24;
  root.add(etwScreen);

  // RIGHT: Private Copy-on-Write 4 KB RAM Fork Tray sliding out on steel rails
  const cowRail = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 0.14, 1.35),
    palette.gunmetalMat
  );
  cowRail.position.set(3.45, 0.08, 0.25);
  root.add(cowRail);

  const cowSlab = new THREE.Group();
  cowSlab.position.set(1.6, 0.52, 0.25);
  const slabBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.58, 1.32),
    palette.amberRwxMat
  );
  cowSlab.add(slabBody);
  const slabPlaque = createWorkshopPlaque(
    'PRIVATE CoW PAGE (4 KB)',
    'PID 5412 ONLY · 0x40 RWX',
    '#f59e0b',
    textures,
    2.12,
    0.46
  );
  slabPlaque.position.set(0, 0.02, 0.68);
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
    2.8,
    1.5
  );
  cowScreen.position.set(4.15, 2.95, -2.05);
  cowScreen.rotation.y = -0.22;
  root.add(cowScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.45, 2.05, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-2.25, 3.36, 0.9);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(1.4, 3.9, 8.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.2, 0.3),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.0, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const s = evaluateAmsiStep2State(t, cutawayMode);

      wrench.rotation.z = s.wrenchAngle;
      wrench.position.z = 1.24 + s.hatchOpenRad * 0.25;
      wrench.visible = s.hatchOpenRad < 1.35;

      // Tamper seal fractures and dims once bolt twists past threshold
      tamperSeal.visible = s.hatchOpenRad < 0.28;
      hatchPivot.rotation.y = -s.hatchOpenRad;

      // Private Copy-on-Write 4 KB page slides cleanly out to the right
      cowSlab.position.x = 1.75 + s.cowForkSlide * 2.25;
      rwxGlowMat.emissiveIntensity = 0.15 + s.rwxGlow * 1.15;

      // Violet UV Hinge Sensor flashes Ring 0 EtwTiLogProtectVM beacon
      uvMat.emissiveIntensity = 0.22 + s.ring0Beacon * 1.2;
      uvBeacon.scale.setScalar(0.85 + s.ring0Beacon * 0.45);
      uvBeamMat.opacity = s.ring0Beacon * 0.42;

      topRoof.position.y = 3.12 + s.cutawayLift * 0.42;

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
