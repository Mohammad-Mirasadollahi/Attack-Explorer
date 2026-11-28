import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LSASS_TIMELINE_DURATION_SEC,
  evaluateLsassChoreography,
  type LsassCutawayMode,
} from '../choreography';
import {
  buildPhotographerCart,
  buildSafeDepositVault,
  buildVaultHallEnvironment,
  createContactShadow,
  createVaultPbrPalette,
  createVaultPlaque,
  disposeStepScene,
} from './pbr-vault-assets';

export function buildLsassBriefingPbrScene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createVaultPbrPalette(textures);

  root.add(buildVaultHallEnvironment(palette, textures));

  // Left: Mahogany Reception Desk + Golden Inspector Badge (SeDebugPrivilege)
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 1.25, 1.8),
    palette.mahoganyWoodMat
  );
  desk.position.set(-5.8, 0.625, 0.2);
  desk.castShadow = true;
  desk.receiveShadow = true;
  root.add(desk);

  const deskShadow = createContactShadow(1.65, 1.25, textures, 0.42);
  deskShadow.position.set(-5.8, 0.022, 0.2);
  root.add(deskShadow);

  const badgeMat = palette.brushedBrassMat.clone();
  const badge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.14, 6),
    badgeMat
  );
  badge.position.set(-5.8, 1.46, 0.2);
  root.add(badge);

  const deskPlaque = createVaultPlaque(
    'INSPECTOR BADGE · PID 684',
    'SEDEBUGPRIVILEGE + TASKLIST',
    '#f59e0b',
    textures,
    2.6,
    0.68
  );
  deskPlaque.position.set(-5.8, 2.75, -1.6);
  root.add(deskPlaque);

  // Center-left to center: Certified Brass Vault Photographer Cart
  const cartRig = buildPhotographerCart(palette);
  cartRig.group.position.set(-2.6, 0, 0.2);
  root.add(cartRig.group);

  const cartShadow = createContactShadow(1.1, 0.9, textures, 0.4);
  cartShadow.position.set(-2.6, 0.022, 0.2);
  root.add(cartShadow);

  // Packing table behind camera for instant MDMP negative + kraft sleeve
  const packTable = new THREE.Mesh(
    new THREE.BoxGeometry(2.0, 1.05, 1.35),
    palette.mahoganyWoodMat
  );
  packTable.position.set(-2.2, 0.525, 2.45);
  packTable.castShadow = true;
  root.add(packTable);

  const negativeSheet = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, 0.06, 0.66),
    palette.paperNegativeMat
  );
  negativeSheet.position.set(-1.3, 1.15, 2.45);
  root.add(negativeSheet);

  const kraftEnvelope = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.12, 0.78),
    palette.kraftSleeveMat
  );
  kraftEnvelope.position.set(-2.65, 1.12, 2.45);
  root.add(kraftEnvelope);

  // Right: Circular Safe-Deposit Vault (lsass.exe PID 684)
  const vaultRig = buildSafeDepositVault(palette);
  vaultRig.group.position.set(4.8, 0, 0.2);
  vaultRig.group.rotation.y = -Math.PI / 2;
  root.add(vaultRig.group);

  const vaultShadow = createContactShadow(2.1, 2.2, textures, 0.46);
  vaultShadow.position.set(4.8, 0.022, 0.2);
  root.add(vaultShadow);

  const vaultPlaque = createVaultPlaque(
    'CREDENTIAL VAULT · PID 684',
    'NTLM + KERBEROS TICKETS',
    '#e11d48',
    textures,
    2.8,
    0.68
  );
  vaultPlaque.position.set(4.8, 4.3, -1.6);
  root.add(vaultPlaque);

  // Overhead Rear Glass Security Guard Booth (Sysmon EID 10)
  const boothGroup = new THREE.Group();
  boothGroup.position.set(0.4, 3.6, -3.55);

  const boothDeck = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.28, 1.8),
    palette.vaultSteelMat
  );
  boothGroup.add(boothDeck);

  const boothGlass = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 1.5, 1.45),
    palette.frostedGlassMat
  );
  boothGlass.position.y = 0.88;
  boothGroup.add(boothGlass);

  const boothLampMat = palette.violetBoothMat.clone();
  const boothBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 16, 12),
    boothLampMat
  );
  boothBeacon.position.set(0, 1.85, 0);
  boothGroup.add(boothBeacon);

  const traceBeamMat = new THREE.MeshStandardMaterial({
    color: 0x7c3aed,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.9,
    transparent: true,
    opacity: 0.0,
    roughness: 0.2,
  });
  const traceBeam = new THREE.Mesh(
    new THREE.ConeGeometry(1.25, 4.4, 20, 1, true),
    traceBeamMat
  );
  traceBeam.position.set(0.1, -1.5, 2.0);
  traceBeam.rotation.x = 0.62;
  boothGroup.add(traceBeam);
  root.add(boothGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.0, 2.0, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.8, 2.2, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.4, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.1, -0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.2, 0.2),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % LSASS_TIMELINE_DURATION_SEC) + LSASS_TIMELINE_DURATION_SEC) %
          LSASS_TIMELINE_DURATION_SEC) /
        LSASS_TIMELINE_DURATION_SEC;
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassChoreography(tNorm, mode);

      badge.position.y = 1.46 + st.badgeGlow * 0.42;
      badge.rotation.y = timeSec * 1.4;
      badgeMat.emissiveIntensity = 0.25 + st.badgeGlow * 0.85;

      const cartX = -2.6 + st.photographerAdvance * 3.1;
      cartRig.group.position.x = cartX;
      cartShadow.position.x = cartX;

      cartRig.irisRing.scale.setScalar(1 + st.lensApertureOpen * 0.35);
      cartRig.xrayConeMat.opacity = st.xrayFlashBeam * 0.38;
      cartRig.xrayCone.visible = st.xrayFlashBeam > 0.04;

      vaultRig.cutawayCover.rotation.x = -st.cutawayOpen * 1.25;
      vaultRig.wheel.rotation.z = st.vaultWheelAngle;
      vaultRig.drawerMat.emissiveIntensity = 0.2 + st.xrayFlashBeam * 0.9;

      // Negative ejects toward kraft sleeve
      negativeSheet.visible = st.polaroidEject > 0.03;
      negativeSheet.position.x = -1.2 - st.polaroidEject * 0.7 - st.envelopeSealed * 0.72;
      negativeSheet.position.y = 1.15 + (1 - st.envelopeSealed) * 0.08;

      boothLampMat.emissiveIntensity = 0.25 + st.boothAlarmActive * 1.1;
      traceBeamMat.opacity = st.callTraceBeam * 0.35;
      traceBeam.visible = st.callTraceBeam > 0.04;

      return {
        glitchIntensity: st.xrayFlashBeam * 0.42,
        magicDustIntensity: 0.2 + st.callTraceBeam * 0.42,
        stasisIntensity: st.envelopeSealed * 0.35,
        brakeReleaseBoost: st.boothAlarmActive * 0.32,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
