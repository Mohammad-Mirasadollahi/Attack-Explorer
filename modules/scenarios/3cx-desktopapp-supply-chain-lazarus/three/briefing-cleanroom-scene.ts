import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  THREECX_TIMELINE_DURATION_SEC,
  evaluateThreeCxChoreography,
} from '../choreography';
import {
  buildCleanroomEnvironment,
  buildHologramPressMachine,
  buildIconGalleryWall,
  buildVoipPhoneUnit,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  createContactShadow,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxBriefingPbrScene(
  _isSoftwareGl: boolean
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCleanroomPbrPalette(textures);

  root.add(buildCleanroomEnvironment(palette, textures, 19.0, 12.0));

  // Conveyor rail spanning tamper zone -> EV hologram press -> trader desk
  const conveyor = new THREE.Mesh(
    new THREE.BoxGeometry(11.6, 0.72, 1.9),
    palette.conveyorSteelMat
  );
  conveyor.position.set(-1.6, 0.36, 0.2);
  conveyor.castShadow = true;
  conveyor.receiveShadow = true;
  root.add(conveyor);
  root.add(createContactShadow(6.0, 1.2, textures, 0.36));

  // Left: Covert upstream robotic sabotage arm (X_TRADER pivot)
  const armPivot = new THREE.Group();
  armPivot.position.set(-5.8, 4.7, 0.2);
  const armMast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.18, 2.2, 14),
    palette.darkChassisMat
  );
  armMast.position.y = -1.1;
  armPivot.add(armMast);
  const armClaw = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.24, 0.44),
    palette.crimsonMetalMat
  );
  armClaw.position.y = -2.25;
  armPivot.add(armClaw);
  root.add(armPivot);

  // Center-Left: Official EV Hologram Press
  const press = buildHologramPressMachine(palette, textures);
  press.group.position.set(-1.6, 0.72, 0.15);
  root.add(press.group);

  // Right: Walnut Trader Desk (WKS-TRD-14)
  const deskGroup = new THREE.Group();
  deskGroup.position.set(3.2, 0, 0.35);
  deskGroup.add(createContactShadow(2.2, 1.3, textures, 0.4));
  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.22, 2.2),
    palette.walnutDeskMat
  );
  deskTop.position.y = 0.86;
  deskGroup.add(deskTop);
  for (const sx of [-1.65, 1.65]) {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.84, 1.9),
      palette.trimMat
    );
    leg.position.set(sx, 0.42, 0);
    deskGroup.add(leg);
  }
  root.add(deskGroup);

  // Hero VoIP phone travelling along conveyor onto trader desk
  const phone = buildVoipPhoneUnit(palette, textures);
  phone.group.position.set(-5.8, 0.74, 0.2);
  root.add(phone.group);

  // Rear-Right: Public Icon Gallery Wall
  const gallery = buildIconGalleryWall(palette, textures);
  gallery.group.position.set(5.4, 0, -3.4);
  root.add(gallery.group);

  // Cyan scan beam from phone radio to gallery tile #4
  const scanBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.08, 4.4, 10),
    palette.cyanBeaconMat
  );
  scanBeam.position.set(3.9, 2.2, -1.6);
  scanBeam.rotation.set(0.85, 0.45, -0.55);
  root.add(scanBeam);

  // Siphoned browser keycards (Chrome Login Data)
  const keycards: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const kc = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.06, 0.3),
      palette.cyanBeaconMat
    );
    kc.position.set(4.35 + i * 0.14, 1.05, 0.65 - i * 0.22);
    root.add(kc);
    keycards.push(kc);
  }

  // Elevated selective crimson VIP Vault (Gopuram) & Behavioral EDR Watch
  const vipVault = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.68, 0),
    palette.crimsonMetalMat
  );
  vipVault.position.set(3.4, 4.35, 0.2);
  root.add(vipVault);

  const edrBeacon = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 0.62, 0.26),
    palette.violetWatchMat
  );
  edrBeacon.position.set(0.6, 4.45, -3.6);
  root.add(edrBeacon);

  const edrPlaque = createCleanroomPlaque('BEHAVIORAL EDR WATCH', 'VOIP -> CHROME LOGIN DATA', '#8b5cf6', textures, 2.3, 0.52);
  edrPlaque.position.set(0.6, 4.45, -3.44);
  root.add(edrPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.6, 3.2, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.8, 2.9, -2.6);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.4, 14.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.2, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.2, 0.0),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const norm = ((elapsedSec % THREECX_TIMELINE_DURATION_SEC) + THREECX_TIMELINE_DURATION_SEC) % THREECX_TIMELINE_DURATION_SEC / THREECX_TIMELINE_DURATION_SEC;
      const f = evaluateThreeCxChoreography(norm, cutawayMode);

      armPivot.position.y = 4.7 - f.sabotageArmExtend * 1.4;
      phone.group.position.x = -5.8 + f.phoneConveyorProgress * 8.4;
      phone.group.position.y = f.phoneConveyorProgress > 0.72 ? 0.98 : 0.74;
      phone.lidPivot.rotation.x = -f.cutawayOpen * 1.15;
      phone.hologramSeal.visible = f.hologramAuthentic;
      phone.riggedGear.visible = f.riggedPartsSeated > 0.2;
      phone.riggedGear.rotation.y = f.riggedGearSpin;
      phone.prismTop.position.y = 0.88 + f.prismCoreCracked * 0.42;
      phone.amberCore.scale.setScalar(0.75 + f.prismCoreCracked * 0.45);
      phone.cipherRibbon.visible = f.cipherSpoolUnwound > 0.05;
      phone.cipherRibbon.scale.setScalar(0.3 + f.cipherSpoolUnwound * 0.9);
      phone.cipherRibbon.rotation.z = elapsedSec * 2.4;
      phone.hoverRadio.visible = f.cipherSpoolUnwound > 0.35;
      phone.hoverRadio.scale.setScalar(Math.max(0.01, f.cipherSpoolUnwound));
      phone.hoverRadio.position.y = 1.65 + Math.sin(elapsedSec * 3) * 0.08;

      press.ramGroup.position.y = 2.45 - f.hologramPressDown * 1.05;
      palette.emeraldSealMat.emissiveIntensity = 0.45 + f.inspectorGreenPass * 0.65;

      scanBeam.visible = f.galleryScanBeam > 0.06;
      scanBeam.scale.set(1, Math.max(0.05, f.galleryScanBeam), 1);
      gallery.tile4Pivot.rotation.x = -f.hiddenStripPeeled * 0.25;
      gallery.crimsonStrip.position.y = -0.42 - f.hiddenStripPeeled * 0.55;
      gallery.crimsonStrip.position.z = 0.07 + f.hiddenStripPeeled * 0.35;

      keycards.forEach((kc, idx) => {
        const s = f.keycardSiphon;
        kc.position.x = 4.35 + idx * 0.14 - s * (1.7 + idx * 0.14);
        kc.position.y = 1.05 + Math.sin(s * Math.PI) * 1.2 + s * 0.55;
      });

      vipVault.visible = f.vipVaultTether > 0.05;
      vipVault.rotation.y = elapsedSec * 1.5;
      vipVault.scale.setScalar(Math.max(0.01, f.vipVaultTether));

      palette.violetWatchMat.emissiveIntensity = 0.3 + f.edrBehavioralAlert * (0.65 + 0.35 * Math.sin(elapsedSec * 7));

      return {
        glitchIntensity: f.edrBehavioralAlert * 0.32,
        magicDustIntensity: 0.22 + f.cipherSpoolUnwound * 0.38,
        stasisIntensity: f.inspectorGreenPass * 0.25,
        brakeReleaseBoost: f.hiddenStripPeeled * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
