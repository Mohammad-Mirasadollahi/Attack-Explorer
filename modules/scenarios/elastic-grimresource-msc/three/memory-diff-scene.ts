import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateGrimMemoryDiffState,
  GRIM_STEP_DURATION_SEC,
  type GrimCutawayMode,
} from '../choreography';
import {
  buildSwitchboardHallEnvironment,
  createContactShadow,
  createSwitchboardPbrPalette,
  createSwitchboardPlaque,
  createSwitchboardTelemetryScreen,
  disposeStepScene,
  type SwitchboardPbrPalette,
} from './pbr-switchboard-assets';

function buildVitrineChamber(
  palette: SwitchboardPbrPalette,
  textures: THREE.Texture[],
  width: number,
  ringHex: number,
  title: string,
  subtitle: string,
  accentHex: string
): THREE.Group {
  const ped = new THREE.Group();
  ped.add(createContactShadow(width * 0.6, 1.2, textures, 0.46));

  const foot = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.18, 0.16, 1.94),
    palette.castIronMat
  );
  foot.position.y = 0.08;
  ped.add(foot);

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(width, 1.0, 1.8),
    palette.slateChassisMat
  );
  base.position.y = 0.66;
  base.castShadow = true;
  base.receiveShadow = true;
  ped.add(base);

  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.08, 0.08, 1.86),
    palette.polishedBrassMat
  );
  deck.position.y = 1.2;
  ped.add(deck);

  // Luminous base ring inside glass display chamber
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.032, 10, 28),
    new THREE.MeshStandardMaterial({
      color: ringHex,
      emissive: ringHex,
      emissiveIntensity: 0.9,
      roughness: 0.25,
    })
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 1.26;
  ped.add(ring);

  // Brass vitrine corner posts + glass hood
  const cw = width * 0.62;
  const cd = 1.12;
  const ch = 1.72;
  for (const [px, pz] of [
    [-cw / 2, -cd / 2],
    [cw / 2, -cd / 2],
    [-cw / 2, cd / 2],
    [cw / 2, cd / 2],
  ]) {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, ch, 10),
      palette.polishedBrassMat
    );
    post.position.set(px, 1.24 + ch / 2, pz);
    ped.add(post);
  }

  const topFrame = new THREE.Mesh(
    new THREE.BoxGeometry(cw + 0.08, 0.08, cd + 0.08),
    palette.agedBronzeMat
  );
  topFrame.position.y = 1.24 + ch;
  ped.add(topFrame);

  const glassHood = new THREE.Mesh(
    new THREE.BoxGeometry(cw - 0.02, ch - 0.04, cd - 0.02),
    palette.cabinetGlassMat
  );
  glassHood.position.y = 1.24 + ch / 2;
  glassHood.renderOrder = 3;
  ped.add(glassHood);

  const plaque = createSwitchboardPlaque(
    title,
    subtitle,
    accentHex,
    textures,
    width - 0.2,
    0.5
  );
  plaque.position.set(0, 0.64, 0.94);
  ped.add(plaque);

  return ped;
}

export function buildGrimMemoryDiffScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createSwitchboardPbrPalette(textures, isSoftwareGl);

  root.add(
    buildSwitchboardHallEnvironment(
      palette,
      textures,
      25.2,
      13.8,
      'MEMORY FORENSICS · CLEAN MMC vs DYNAMIC CLR & DLLHOST RWSECTION',
      'SIGNED SEC_IMAGE (R-X) vs UNBACKED PASTELOADER (256 KB) & RWSECTION (312 KB)',
      '#a855f7'
    )
  );

  // CHAMBER 1 (LEFT): Spotless Sealed Emerald Factory Block (Clean Signed mmc.exe SEC_IMAGE)
  const leftPedestal = buildVitrineChamber(
    palette,
    textures,
    2.74,
    0x10b981,
    'CLEAN MMC BASELINE',
    'SIGNED SEC_IMAGE · 0x7FF7A4100000',
    '#10b981'
  );
  leftPedestal.position.set(-4.0, 0, 0.45);

  const cleanBlock = new THREE.Group();
  cleanBlock.position.set(0, 1.32, 0);
  // Layered signed factory plates with brass security bands
  for (let i = 0; i < 3; i++) {
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 0.34, 0.66),
      i === 1 ? palette.emeraldLensMat : palette.slateChassisMat
    );
    slab.position.y = 0.22 + i * 0.38;
    cleanBlock.add(slab);
  }
  for (const bx of [-0.36, 0.36]) {
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 1.18, 0.72),
      palette.polishedBrassMat
    );
    band.position.set(bx, 0.6, 0);
    cleanBlock.add(band);
  }
  const cleanHexBadge = createSwitchboardPlaque(
    'SEC_IMAGE R-X',
    '4D 5A 90 00 · 1,920 KB',
    '#10b981',
    textures,
    0.96,
    0.28
  );
  cleanHexBadge.position.set(0, 0.6, 0.37);
  cleanBlock.add(cleanHexBadge);
  leftPedestal.add(cleanBlock);
  root.add(leftPedestal);

  // CHAMBER 2 (CENTER): Hovering Unlisted Crimson Core (PASTELOADER Unbacked MEM_PRIVATE CLR)
  const centerPedestal = buildVitrineChamber(
    palette,
    textures,
    2.96,
    0xf43f5e,
    'UNBACKED CLR IN MMC',
    'PASTELOADER · 0x1E422010000',
    '#e11d48'
  );
  centerPedestal.position.set(0.0, 0, 0.45);

  const clrCoreGroup = new THREE.Group();
  clrCoreGroup.position.set(0, 2.08, 0);

  const clrMat = palette.crimsonCoreMat.clone();
  const clrOcta = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), clrMat);
  clrCoreGroup.add(clrOcta);

  const clrRotor = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.036, 10, 24),
    palette.polishedBrassMat
  );
  clrRotor.rotation.x = Math.PI / 2;
  clrCoreGroup.add(clrRotor);

  const clrHaloA = new THREE.Mesh(
    new THREE.TorusGeometry(0.64, 0.032, 10, 28),
    palette.amberGlowMat
  );
  clrHaloA.rotation.x = Math.PI / 3;
  clrCoreGroup.add(clrHaloA);

  const clrHaloB = new THREE.Mesh(
    new THREE.TorusGeometry(0.7, 0.028, 10, 28),
    palette.skySignalMat
  );
  clrHaloB.rotation.y = Math.PI / 3;
  clrCoreGroup.add(clrHaloB);

  centerPedestal.add(clrCoreGroup);
  root.add(centerPedestal);

  // CHAMBER 3 (RIGHT): Glowing Amber Twin Storage Locker (dllhost.exe Shared RwSection Beacon)
  const rightPedestal = buildVitrineChamber(
    palette,
    textures,
    2.74,
    0xf59e0b,
    'DLLHOST RWSECTION',
    'BEACON 312 KB · 0x21908400000',
    '#f59e0b'
  );
  rightPedestal.position.set(4.0, 0, 0.45);

  const twinLocker = new THREE.Group();
  twinLocker.position.set(0, 1.32, 0);

  const lockerBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 1.24, 0.72),
    palette.slateChassisMat
  );
  lockerBody.position.y = 0.64;
  twinLocker.add(lockerBody);

  const secMat = palette.amberGlowMat.clone();
  for (const lx of [-0.27, 0.27]) {
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 1.1, 0.06),
      secMat
    );
    door.position.set(lx, 0.64, 0.36);
    twinLocker.add(door);

    for (let v = 0; v < 3; v++) {
      const slit = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.035, 0.08),
        palette.castIronMat
      );
      slit.position.set(lx, 0.98 - v * 0.1, 0.38);
      twinLocker.add(slit);
    }

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.16, 0.08),
      palette.polishedBrassMat
    );
    handle.position.set(lx + (lx < 0 ? 0.16 : -0.16), 0.62, 0.39);
    twinLocker.add(handle);
  }
  rightPedestal.add(twinLocker);
  root.add(rightPedestal);

  // Overhead Brass Dual-Rail Forensic Laser Scanner Carriage (starts centered at x = 0)
  for (const rz of [0.3, 0.6]) {
    const rail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 11.2, 14),
      palette.polishedBrassMat
    );
    rail.rotation.z = Math.PI / 2;
    rail.position.set(0, 3.74, rz);
    root.add(rail);
  }
  for (const sx of [-5.5, 5.5]) {
    const stanchion = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.085, 3.74, 12),
      palette.agedBronzeMat
    );
    stanchion.position.set(sx, 1.87, 0.3);
    root.add(stanchion);
  }

  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 3.66, 0.45);

  const carriageChassis = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.32, 0.56),
    palette.agedBronzeMat
  );
  scannerCarriage.add(carriageChassis);

  const carriageCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.22, 0.62),
    palette.violetScanMat
  );
  scannerCarriage.add(carriageCore);

  // Twin brass optical laser emitters underneath carriage
  for (const nx of [-0.18, 0.18]) {
    const nozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.08, 0.16, 14),
      palette.polishedBrassMat
    );
    nozzle.position.set(nx, -0.22, 0);
    scannerCarriage.add(nozzle);
  }

  const laserMat = new THREE.MeshBasicMaterial({
    color: 0xf43f5e,
    transparent: true,
    opacity: 0.48,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const laserCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(0.28, 2.45),
    laserMat
  );
  laserCurtain.position.y = -1.46;
  scannerCarriage.add(laserCurtain);

  const laserCross = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 2.45),
    laserMat
  );
  laserCross.rotation.y = Math.PI / 2;
  laserCross.position.y = -1.46;
  scannerCarriage.add(laserCross);
  root.add(scannerCarriage);

  // Rear Forensic Diff Telemetry Wall
  const diffScreen = createSwitchboardTelemetryScreen(
    'MEMORY DIFF · PE-SIEVE & ETW 152',
    [
      'CLEAN:  mmc.exe SEC_IMAGE (R-X / 1,920 KB)',
      'MMC:    0x1E422010000 PASTELOADER (256 KB)',
      'DLLHST: 0x21908400000 RWSECTION (312 KB)',
      'PROOF:  apds.dll + jscript.dll + clr.dll',
    ],
    '#a855f7',
    textures,
    4.35,
    1.84
  );
  diffScreen.position.set(1.65, 4.42, -6.52);
  root.add(diffScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 2.38, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.0, 2.25, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.65, 16.0),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.05, 0.35),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.1, 0.4),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % GRIM_STEP_DURATION_SEC) + GRIM_STEP_DURATION_SEC) %
          GRIM_STEP_DURATION_SEC) /
        GRIM_STEP_DURATION_SEC;
      const mode: GrimCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateGrimMemoryDiffState(tNorm, mode);

      scannerCarriage.position.x = st.scannerX;

      // Adapt laser curtain hue to whichever chamber is currently under inspection
      if (st.scannerX < -1.8) {
        laserMat.color.setHex(0x10b981);
      } else if (st.scannerX > 1.8) {
        laserMat.color.setHex(0xf59e0b);
      } else {
        laserMat.color.setHex(0xf43f5e);
      }
      laserMat.opacity = 0.34 + Math.sin(timeSec * 8) * 0.08;

      // Center chamber: hovering crimson PASTELOADER engine spins with zero pedestal contact
      clrCoreGroup.rotation.y = timeSec * 1.45;
      clrHaloA.rotation.z = timeSec * 1.9;
      clrHaloB.rotation.x = -timeSec * 1.4;
      clrCoreGroup.position.y =
        2.08 + st.cutawayOpen * 0.18 + Math.sin(timeSec * 2.5) * 0.08;
      clrMat.emissiveIntensity = 0.45 + st.clrMismatchGlow * 1.1;

      // Right chamber: shared twin storage locker subtly pivots and pulses amber-crimson
      twinLocker.rotation.y = Math.sin(timeSec * 0.85) * 0.22;
      twinLocker.position.y = 1.32 + st.cutawayOpen * 0.14;
      secMat.emissiveIntensity = 0.42 + st.sectionMismatchGlow * 1.0;

      return {
        glitchIntensity: st.clrMismatchGlow * 0.34,
        magicDustIntensity: 0.22 + st.sectionMismatchGlow * 0.35,
        stasisIntensity: 0.16,
        brakeReleaseBoost: st.sectionMismatchGlow * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
