import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  THREECX_TIMELINE_DURATION_SEC,
  evaluateThreeCxChoreography,
} from '../choreography';
import {
  alignBeamBetween,
  animateConveyorSlats,
  buildBrowserKeycard,
  buildCleanroomEnvironment,
  buildConveyorAssembly,
  buildEdrWatchConsole,
  buildGopuramVipVault,
  buildHologramPressMachine,
  buildIconGalleryWall,
  buildQualityInspectorStation,
  buildSabotageArmAssembly,
  buildTraderDeskAssembly,
  buildVoipPhoneUnit,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxBriefingPbrScene(
  isSoftwareGl: boolean
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCleanroomPbrPalette(textures, isSoftwareGl);

  root.add(
    buildCleanroomEnvironment(
      palette,
      textures,
      19.6,
      12.4,
      '3CX TELECOM CLEANROOM & TRADER DESK',
      'PRE-SIGNING TAMPER · VALID EV SEAL · ICON GALLERY',
      '#10b981'
    )
  );

  // Left-to-center motorized cleanroom conveyor spanning tamper zone -> EV hologram press -> inspector gate
  const conveyor = buildConveyorAssembly(palette, textures, 9.8, -2.55, 0.25);
  root.add(conveyor.group);

  // Left: Upstream X_TRADER cascading sabotage chute & articulated robotic arm
  const sabotageArm = buildSabotageArmAssembly(palette, textures);
  sabotageArm.group.position.set(-5.8, 4.7, 0.25);
  root.add(sabotageArm.group);

  // Center-Left: Official EV Authenticode Gold Hologram Signing Press (exact phone stop at x = -2.02)
  const press = buildHologramPressMachine(palette, textures);
  press.group.position.set(-2.02, 0.74, 0.22);
  root.add(press.group);

  // Center: Cleanroom Quality Inspector with green handheld laser scanner wand
  const inspector = buildQualityInspectorStation(palette, textures);
  inspector.group.position.set(0.05, 0.0, -1.55);
  inspector.group.rotation.y = 0.28;
  root.add(inspector.group);

  // Right: Walnut Trader Workstation Desk (WKS-TRD-14) with monitor pushed right for clear gallery sightline
  const desk = buildTraderDeskAssembly(palette, textures, 4.5, 2.55, true, 1.48);
  desk.position.set(3.85, 0.0, 0.25);
  root.add(desk);

  // Hero Desktop VoIP Telephone traveling from sabotage chute -> gold press -> inspector -> trader desk
  const phone = buildVoipPhoneUnit(palette, textures);
  phone.group.position.set(-5.8, 0.74, 0.25);
  root.add(phone.group);

  // Right-Back: Elevated Public Art-Gallery Wall with 6 illustrated framed .ico portrait tiles (clear sightline above desk!)
  const gallery = buildIconGalleryWall(palette, textures);
  gallery.group.position.set(5.25, 0.42, -3.55);
  gallery.group.rotation.y = -0.24;
  root.add(gallery.group);

  // Dynamic cyan scan beam (exact point-to-point alignment from phone's hovering radio to Tile #4)
  const scanBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.048, 1, 10),
    palette.laserCyanMat
  );
  scanBeam.visible = false;
  root.add(scanBeam);

  // Browser credential keycard tray on right front of trader desk
  const trayGroup = new THREE.Group();
  trayGroup.position.set(4.65, 0.98, 0.78);
  const trayBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.07, 0.64),
    palette.anodizedDarkMat
  );
  trayGroup.add(trayBase);
  const trayPlaque = createCleanroomPlaque(
    'LOGIN DATA',
    'CHROME / EDGE',
    '#38bdf8',
    textures,
    1.18,
    0.34
  );
  trayPlaque.position.set(0.0, 0.16, 0.44);
  trayPlaque.rotation.x = -0.28;
  trayGroup.add(trayPlaque);
  root.add(trayGroup);

  const keycards: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const kc = buildBrowserKeycard(palette, textures);
    kc.position.set(4.65 + (i - 1) * 0.14, 1.05 + i * 0.055, 0.76);
    root.add(kc);
    keycards.push(kc);
  }

  // Elevated Crimson-and-Gold Selective VIP Vault (Gopuram)
  const vipVault = buildGopuramVipVault(palette, textures);
  vipVault.group.position.set(4.15, 4.25, -0.35);
  vipVault.group.visible = false;
  root.add(vipVault.group);

  // Dynamic crimson VIP tether beam from Gopuram vault aperture directly to phone radio
  const vipBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.06, 1, 12),
    palette.laserCrimsonMat
  );
  vipBeam.visible = false;
  root.add(vipBeam);

  // Rear-Wall Behavioral EDR Watch Console (CrowdStrike Falcon OverWatch — positioned clear of left callout)
  const edrWatch = buildEdrWatchConsole(
    palette,
    textures,
    'CROWDSTRIKE BEHAVIORAL EDR',
    'VOIP -> CHROME LOGIN DATA'
  );
  edrWatch.group.position.set(0.55, 4.08, -5.75);
  root.add(edrWatch.group);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.02, 4.82, 0.22);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(5.25, 5.25, -3.55);
  root.add(secondaryAnchor);

  // Reusable vectors for zero-GC exact beam alignment
  const radioWorld = new THREE.Vector3();
  const tile4World = new THREE.Vector3();
  const vaultWorld = new THREE.Vector3();

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.3, 14.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.2, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.2, 0.0),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const norm =
        (((elapsedSec % THREECX_TIMELINE_DURATION_SEC) +
          THREECX_TIMELINE_DURATION_SEC) %
          THREECX_TIMELINE_DURATION_SEC) /
        THREECX_TIMELINE_DURATION_SEC;
      const f = evaluateThreeCxChoreography(norm, cutawayMode);

      // Animate conveyor belt slats & rollers smoothly with phone movement
      animateConveyorSlats(conveyor, f.phoneConveyorProgress);

      // Act 1: Sabotage arm lowers from upstream X_TRADER vent and plants rigged parts
      sabotageArm.telescopingBoom.position.y = -0.36 - f.sabotageArmExtend * 1.15;
      const pincerSpread = f.riggedPartsSeated > 0.35 ? 0.14 : 0;
      sabotageArm.pincerLeft.position.x = -0.24 - pincerSpread;
      sabotageArm.pincerRight.position.x = 0.24 + pincerSpread;
      sabotageArm.carriedPayload.visible =
        f.sabotageArmExtend > 0.05 && f.riggedPartsSeated < 0.45;

      // Phone position glides from chute (-5.8) -> EV press (-2.02) -> trader desk (+2.6)
      phone.group.position.x = -5.8 + f.phoneConveyorProgress * 8.4;
      const deskStep = Math.max(
        0,
        Math.min(1, (f.phoneConveyorProgress - 0.68) / 0.16)
      );
      phone.group.position.y = 0.74 + deskStep * 0.22;

      // Cutaway shell lid, genuine EV hologram seal, and internal gear/prism activation
      phone.lidPivot.rotation.x = -f.cutawayOpen * 1.18;
      phone.interiorBay.visible = f.cutawayOpen > 0.06;
      phone.hologramSeal.visible = f.hologramAuthentic;
      phone.sealFlashRing.visible = f.hologramPressDown > 0.2 || (f.hologramAuthentic && f.inspectorGreenPass < 0.85);
      phone.sealFlashRing.scale.setScalar(
        1 + Math.sin(elapsedSec * 6) * 0.12 + f.hologramPressDown * 0.35
      );
      phone.riggedGear.visible = f.riggedPartsSeated > 0.18;
      phone.riggedGear.rotation.y = f.riggedGearSpin;

      // Extractor fork slides toward frosted prism to crack its hidden amber core
      phone.extractorFork.position.x = 0.05 + f.prismCoreCracked * 0.22;
      phone.prismTop.position.y = 0.94 + f.prismCoreCracked * 0.44;
      phone.amberCore.position.y = 0.76 + f.prismCoreCracked * 0.1;
      phone.amberCore.scale.setScalar(0.8 + f.prismCoreCracked * 0.38);

      // Golden RC4 cipher ribbon unwinds upward into hovering holographic micro-radio
      phone.cipherRibbon.visible = f.cipherSpoolUnwound > 0.05;
      phone.cipherRibbon.scale.setScalar(0.32 + f.cipherSpoolUnwound * 0.86);
      phone.cipherRibbon.rotation.y = elapsedSec * 2.8;
      phone.hoverRadio.visible = f.cipherSpoolUnwound > 0.3;
      phone.hoverRadio.scale.setScalar(Math.max(0.01, f.cipherSpoolUnwound));
      phone.hoverRadio.position.y = 1.72 + Math.sin(elapsedSec * 3.1) * 0.07;

      // Act 2: Official EV Hologram Press stamps down + Quality Inspector scans with green laser
      press.ramGroup.position.y = 2.48 - f.hologramPressDown * 1.12;
      palette.emeraldSealMat.emissiveIntensity =
        0.45 + f.inspectorGreenPass * 0.65;

      inspector.laserFan.visible =
        f.inspectorGreenPass > 0.08 && f.inspectorGreenPass < 0.96;
      inspector.scannerArmPivot.rotation.x = -f.inspectorGreenPass * 0.18;
      inspector.waveArmPivot.rotation.z =
        f.inspectorGreenPass > 0.25
          ? Math.sin(elapsedSec * 6.5) * 0.38 + 0.55
          : 0;
      inspector.passLight.scale.setScalar(
        0.95 + f.inspectorGreenPass * 0.32
      );

      // Update world matrices once before computing exact beam endpoints
      root.updateMatrixWorld(true);
      radioWorld.copy(phone.radioEmitLocal).applyMatrix4(phone.group.matrixWorld);
      root.worldToLocal(radioWorld);

      // Act 4: Exact cyan scan beam hits framed portrait Tile #4 (icon12.ico) & peels Base64 strip
      if (f.galleryScanBeam > 0.06) {
        tile4World
          .copy(gallery.tile4TargetLocal)
          .applyMatrix4(gallery.group.matrixWorld);
        root.worldToLocal(tile4World);
        scanBeam.visible = true;
        alignBeamBetween(scanBeam, radioWorld, tile4World, 0.75 + f.galleryScanBeam * 0.45);
      } else {
        scanBeam.visible = false;
      }

      gallery.tile4Pivot.rotation.x = -f.hiddenStripPeeled * 0.28;
      gallery.crimsonStrip.position.y = -0.44 - f.hiddenStripPeeled * 0.48;
      gallery.crimsonStrip.position.z = 0.04 + f.hiddenStripPeeled * 0.38;
      gallery.crimsonStrip.rotation.x = f.hiddenStripPeeled * 0.34;

      // Act 5: Three sculpted browser keycards arc smoothly from desk tray into phone bay
      keycards.forEach((kc, idx) => {
        const s = Math.max(0, Math.min(1, f.keycardSiphon * 1.15 - idx * 0.1));
        const startX = 4.65 + (idx - 1) * 0.14;
        const startZ = 0.76;
        kc.position.x = startX + (phone.group.position.x + 0.18 - startX) * s;
        kc.position.z = startZ + (phone.group.position.z - startZ) * s;
        kc.position.y = 1.05 + idx * 0.055 + Math.sin(s * Math.PI) * 1.18 + s * 0.55;
        kc.rotation.z = s * Math.PI * 0.6;
        kc.rotation.y = s * Math.PI * 0.5;
      });

      // Elevated Crimson VIP Vault & exact crimson tether beam to phone radio
      vipVault.group.visible = f.vipVaultTether > 0.04;
      vipVault.group.scale.setScalar(Math.max(0.01, f.vipVaultTether));
      vipVault.crownRing.rotation.z = elapsedSec * 1.8;
      if (f.vipVaultTether > 0.12) {
        vaultWorld
          .copy(vipVault.apertureLocal)
          .applyMatrix4(vipVault.group.matrixWorld);
        root.worldToLocal(vaultWorld);
        vipBeam.visible = true;
        alignBeamBetween(vipBeam, vaultWorld, radioWorld, 0.8 + f.vipVaultTether * 0.5);
      } else {
        vipBeam.visible = false;
      }

      // CrowdStrike Behavioral EDR Watch flashes violet-crimson alert
      const alertPulse = 0.55 + 0.45 * Math.sin(elapsedSec * 7.5);
      edrWatch.frameMat.emissiveIntensity =
        0.28 + f.edrBehavioralAlert * (0.75 + 0.55 * alertPulse);
      edrWatch.frameMat.color.setHex(
        f.edrBehavioralAlert > 0.45 && alertPulse > 0.5 ? 0xe11d48 : 0x7c3aed
      );
      edrWatch.alertBeacons.forEach((pod) => {
        pod.scale.setScalar(1 + f.edrBehavioralAlert * alertPulse * 0.25);
      });

      return {
        glitchIntensity: f.edrBehavioralAlert * 0.3,
        magicDustIntensity: 0.2 + f.cipherSpoolUnwound * 0.36,
        stasisIntensity: f.inspectorGreenPass * 0.22,
        brakeReleaseBoost: f.hiddenStripPeeled * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
