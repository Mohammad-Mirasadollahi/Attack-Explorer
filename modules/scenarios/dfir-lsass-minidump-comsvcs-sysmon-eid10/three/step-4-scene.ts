import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateLsassStep4State,
  type LsassCutawayMode,
} from '../choreography';
import {
  aimSpotlightBeam,
  buildGlassGuardBooth,
  buildPackingTableAndEnvelope,
  buildPhotographerCart,
  buildSafeDepositVault,
  buildVaultHallEnvironment,
  createVaultPbrPalette,
  createVaultPbrTextures,
  disposeStepScene,
} from './pbr-vault-assets';

export function buildLsassStep4Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures = createVaultPbrTextures();
  const palette = createVaultPbrPalette(textures, isSoftwareGl);
  const extraDisposables: THREE.Material[] = [];

  const env = buildVaultHallEnvironment(
    root,
    palette,
    'STEP #4 · SYSMON EID 10 CALLTRACE & RUNASPPL BLAST SHIELD',
    'ntdll -> KERNELBASE -> comsvcs.dll -> dbgcore.dll · RunAsPPL = 1 + VBS'
  );

  // Left: Caught Certified Photographer Cart + Staged Kraft Courier Sleeve (Offline pypykatz risk)
  const cartRig = buildPhotographerCart(palette, {
    scale: 0.96,
    coneLength: 2.3,
  });
  cartRig.group.position.set(-2.55, 0, 0.55);
  cartRig.xrayCone.visible = false;
  root.add(cartRig.group);

  const packingRig = buildPackingTableAndEnvelope(palette, textures, {
    scale: 0.78,
  });
  packingRig.group.position.set(-4.65, 0, 1.35);
  packingRig.group.rotation.y = 0.28;
  packingRig.negativeGroup.visible = false;
  packingRig.envelopeFlap.rotation.z = 0;
  root.add(packingRig.group);

  // Center-Back Elevated: Glass Security Guard Booth (Sysmon EID 10 + Violet CallTrace Spotlight)
  const boothRig = buildGlassGuardBooth(palette, textures, {
    elevationY: 2.25,
    scale: 1.0,
  });
  boothRig.group.position.set(0.35, 0, -1.75);
  root.add(boothRig.group);

  // Dynamic Violet Alert PointLight Above Booth
  const boothLight = new THREE.PointLight(0xa855f7, 1.2, 14, 1.5);
  boothLight.position.set(0.35, 4.95, -1.35);
  root.add(boothLight);

  // Right: Armored Safe-Deposit Vault Fitting Permanent Cyan RunAsPPL + VBS Blast Shield
  const vaultRig = buildSafeDepositVault(palette, {
    label: 'VAULT #684 · CONTAINED',
    subtitle: 'RunAsPPL = 1 · VBS CREDENTIAL GUARD',
    accentHex: '#38BDF8',
    includePplShield: true,
    scale: 1.0,
  });
  vaultRig.group.position.set(3.65, 0, 0.25);
  vaultRig.group.rotation.y = -Math.PI / 2 + 0.38;
  root.add(vaultRig.group);

  // Emerald Containment Seal Ring Around Hardened Vault Base
  const sealRingMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
  });
  extraDisposables.push(sealRingMat);
  const sealRing = new THREE.Mesh(
    new THREE.RingGeometry(1.75, 2.02, 36),
    sealRingMat
  );
  sealRing.rotation.x = -Math.PI / 2;
  sealRing.position.set(3.65, 0.045, 0.25);
  root.add(sealRing);

  // Callout Anchors matching lsass-section-3d-descriptors.ts
  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.35, 3.6, -1.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-2.55, 2.35, 0.55);
  root.add(secondaryAnchor);

  const beamOrigin = new THREE.Vector3();
  const beamTarget = new THREE.Vector3();

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.6, 13.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.6, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(-0.4, 2.5, 0.1),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassStep4State(timeSec, mode);

      // Phase 1: Glass guard booth violet beacon flashes urgently
      boothRig.beaconGroup.rotation.y = timeSec * (2.5 + st.boothAlarm * 5.8);
      const pulse = 0.5 + 0.5 * Math.sin(timeSec * 8.5);
      boothRig.beaconMat.emissiveIntensity =
        0.35 + st.boothAlarm * (1.2 + pulse * 0.7);
      boothLight.intensity = 0.6 + st.boothAlarm * (1.8 + pulse * 1.1);

      // Phase 2: Violet CallTrace spotlight locks straight from guard booth onto caught photographer cart
      const showBeam = st.callTraceBeam > 0.03;
      boothRig.callTraceBeam.visible = showBeam;
      boothRig.spotlightTargetRing.visible = showBeam;
      boothRig.callTraceMat.opacity = st.callTraceBeam * 0.36;
      if (showBeam) {
        beamOrigin.set(0, 2.35, 0.72);
        beamTarget.set(
          -2.55 - boothRig.group.position.x,
          0.1,
          0.55 - boothRig.group.position.z
        );
        aimSpotlightBeam(boothRig.callTraceBeam, beamOrigin, beamTarget);
        boothRig.spotlightTargetRing.position.set(
          beamTarget.x,
          0.04,
          beamTarget.z
        );
        boothRig.spotlightTargetRing.scale.setScalar(
          0.95 + 0.18 * Math.sin(timeSec * 6)
        );
      }

      // Phase 3: Glowing cyan RunAsPPL armored blast shield slams down in front of Vault #684
      vaultRig.doorPivot.rotation.y = st.cutawayOpen * (1 - st.pplShieldDrop * 0.75) * 1.4;
      vaultRig.wheelGroup.rotation.z = timeSec * 0.45;
      if (vaultRig.pplShieldGroup) {
        vaultRig.pplShieldGroup.position.y = 4.95 - st.pplShieldDrop * 2.98;
        vaultRig.pplShieldGroup.visible = st.pplShieldDrop > 0.02;
      }

      sealRingMat.opacity = st.isolated ? 0.48 + 0.18 * Math.sin(timeSec * 5) : 0;

      return {
        glitchIntensity: st.boothAlarm * 0.28,
        magicDustIntensity: 0.25 + st.callTraceBeam * 0.48,
        stasisIntensity: st.pplShieldDrop * 0.42,
        brakeReleaseBoost: st.isolated ? 0.4 : 0.18,
      };
    },
    dispose() {
      env.dispose();
      cartRig.dispose();
      packingRig.dispose();
      boothRig.dispose();
      vaultRig.dispose();
      extraDisposables.forEach((d) => d.dispose());
      disposeStepScene(root, textures, palette);
    },
  };
}
