import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LSASS_TIMELINE_DURATION_SEC,
  evaluateLsassChoreography,
  type LsassCutawayMode,
} from '../choreography';
import {
  aimSpotlightBeam,
  buildGlassGuardBooth,
  buildInsiderFigure,
  buildMahoganyDesk,
  buildPackingTableAndEnvelope,
  buildPhotographerCart,
  buildSafeDepositVault,
  buildVaultHallEnvironment,
  createVaultPbrPalette,
  createVaultPbrTextures,
  disposeStepScene,
} from './pbr-vault-assets';

export function buildLsassBriefingVaultScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures = createVaultPbrTextures();
  const palette = createVaultPbrPalette(textures, isSoftwareGl);

  const env = buildVaultHallEnvironment(
    root,
    palette,
    'LSASS MINIDUMP · COMSVCS.DLL (#24) & SYSMON EID 10',
    'WKS-ADM-07 · ARMORED BANK SAFE-DEPOSIT VAULT HALL'
  );

  // Brass Floor Trolley Rails for Certified Vault Photographer Cart
  for (const rz of [-0.08, 0.78]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 0.035, 0.06),
      palette.brushedBrassMat
    );
    rail.position.set(0.3, 0.03, rz);
    root.add(rail);
  }

  // Far-Left: Executive Mahogany Reception Desk + Elevated Golden Inspector Badge (SeDebugPrivilege)
  const deskRig = buildMahoganyDesk(palette, {
    scale: 0.88,
    plaqueText: 'ADMIN DESK · SeDebugPrivilege',
    plaqueSub: 'Security EID 4672 · cmd.exe PID 4920',
  });
  deskRig.group.position.set(-5.15, 0, -0.05);
  deskRig.group.rotation.y = 0.22;
  root.add(deskRig.group);

  // Covert Insider Standing Behind Admin Desk
  const insider = buildInsiderFigure(palette);
  insider.position.set(-5.9, 0, -1.0);
  insider.rotation.y = 0.45;
  root.add(insider);

  // Front-Center-Left: Corridor Packing Table + Instant X-Ray Photo Negative + Unlabeled Kraft Sleeve
  const packingRig = buildPackingTableAndEnvelope(palette, textures, {
    scale: 0.82,
  });
  packingRig.group.position.set(-1.75, 0, 2.72);
  packingRig.group.rotation.y = 0.08;
  root.add(packingRig.group);

  // Center Aisle: Bank-Certified Brass Vault Photographer Cart (rundll32.exe PID 5412 + comsvcs.dll,#24)
  const cartRig = buildPhotographerCart(palette, {
    scale: 0.96,
    coneLength: 3.15,
  });
  cartRig.group.position.set(-1.6, 0, 0.35);
  root.add(cartRig.group);

  // Right: Armored Circular Steel Safe-Deposit Vault (lsass.exe PID 684 · PPL=0)
  // Oriented to face -X and slightly angled toward the viewer so both door wheel & interior golden boxes shine
  const vaultRig = buildSafeDepositVault(palette, {
    label: 'VAULT #684 · lsass.exe',
    subtitle: 'SYSTEM · PPL = 0 · NTLM & KERBEROS',
    accentHex: '#F59E0B',
    scale: 1.0,
  });
  vaultRig.group.position.set(4.55, 0, 0.15);
  vaultRig.group.rotation.y = -Math.PI / 2 + 0.38;
  root.add(vaultRig.group);

  // Center-Back Elevated: Glass Security Guard Booth (Sysmon EID 10 + CallTrace Spotlight)
  const boothRig = buildGlassGuardBooth(palette, textures, {
    elevationY: 2.35,
    scale: 0.94,
  });
  boothRig.group.position.set(0.15, 0, -2.55);
  root.add(boothRig.group);

  // Callout Anchors matching lsass-section-3d-descriptors.ts
  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.2, 2.5, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.45, 2.3, 0.15);
  root.add(secondaryAnchor);

  const beamOrigin = new THREE.Vector3();
  const beamTarget = new THREE.Vector3();

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.2, 16.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.55, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.5, 2.2, 0.2),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % LSASS_TIMELINE_DURATION_SEC) + LSASS_TIMELINE_DURATION_SEC) %
          LSASS_TIMELINE_DURATION_SEC) /
        LSASS_TIMELINE_DURATION_SEC;
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassChoreography(tNorm, mode);

      // Act 1: Hinged glass lid opens and hexagonal golden inspector badge rises & glows
      deskRig.lidPivot.rotation.x = -st.badgeGlow * 1.15;
      deskRig.badgeGroup.position.y = 1.56 + st.badgeGlow * 0.56;
      deskRig.badgeGroup.rotation.y = timeSec * 1.35;
      deskRig.badgeGlowMat.emissiveIntensity = 0.35 + st.badgeGlow * 1.1;

      // Act 2: Certified photographer cart glides smoothly along brass floor rails toward Vault #684
      const cartX = -1.75 + st.photographerAdvance * 2.55;
      cartRig.group.position.x = cartX;
      primaryAnchor.position.set(cartX + 0.15, 2.6, 0.35);
      cartRig.wheels.forEach((w) => {
        w.rotation.z = -st.photographerAdvance * Math.PI * 5;
      });

      // Act 3: Vault door swings open in cutaway, brass iris opens wide (0x1010), crimson X-ray cone floods boxes
      vaultRig.doorPivot.rotation.y = st.cutawayOpen * 1.85;
      vaultRig.wheelGroup.rotation.z = st.vaultWheelAngle;

      cartRig.irisRing.scale.setScalar(1 + st.lensApertureOpen * 0.42);
      cartRig.irisRing.rotation.x = st.lensApertureOpen * Math.PI * 0.75;
      cartRig.xrayCone.visible = st.xrayFlashBeam > 0.03;
      cartRig.xrayCoreMat.opacity = st.xrayFlashBeam * 0.44;
      cartRig.xrayHaloMat.opacity = st.xrayFlashBeam * 0.22;

      const flashMat = cartRig.flashLamp.material as THREE.MeshStandardMaterial;
      flashMat.emissiveIntensity = 0.35 + st.xrayFlashBeam * 1.8;

      vaultRig.drawerGlowMats.forEach((m, idx) => {
        const pulse = 0.5 + 0.5 * Math.sin(timeSec * 3.8 + idx * 0.7);
        m.emissiveIntensity = 0.32 + st.xrayFlashBeam * (0.65 + pulse * 0.45);
      });

      // Act 4: Instant white-bordered X-ray negative ejects onto packing table & slips into unlabeled kraft sleeve
      packingRig.negativeGroup.visible = st.polaroidEject > 0.03;
      packingRig.negativeGroup.position.x =
        0.58 - st.polaroidEject * 0.22 - st.envelopeSealed * 0.84;
      packingRig.negativeGroup.position.y =
        1.19 + (1 - st.envelopeSealed) * 0.06;
      packingRig.envelopeFlap.rotation.z = (1 - st.envelopeSealed) * 1.35;

      // Act 5: Elevated glass security guard booth flashes violet beacon & locks CallTrace spotlight onto camera cart
      boothRig.beaconGroup.rotation.y = timeSec * (2.2 + st.boothAlarmActive * 5.0);
      boothRig.beaconMat.emissiveIntensity =
        0.3 + st.boothAlarmActive * (1.25 + 0.55 * Math.sin(timeSec * 8));

      const showBeam = st.callTraceBeam > 0.03;
      boothRig.callTraceBeam.visible = showBeam;
      boothRig.spotlightTargetRing.visible = showBeam;
      boothRig.callTraceMat.opacity = st.callTraceBeam * 0.32;
      if (showBeam) {
        // Compute local-space beam origin & target relative to boothRig.group
        beamOrigin.set(0, 2.45, 0.72);
        beamTarget.set(
          (cartX - boothRig.group.position.x) / 0.94,
          0.1,
          (0.35 - boothRig.group.position.z) / 0.94
        );
        aimSpotlightBeam(boothRig.callTraceBeam, beamOrigin, beamTarget);
        boothRig.spotlightTargetRing.position.set(beamTarget.x, 0.04, beamTarget.z);
        const ringScale = 0.85 + 0.2 * Math.sin(timeSec * 6);
        boothRig.spotlightTargetRing.scale.setScalar(ringScale);
      }

      return {
        glitchIntensity: st.xrayFlashBeam * 0.42,
        magicDustIntensity: 0.22 + st.callTraceBeam * 0.42,
        stasisIntensity: st.envelopeSealed * 0.34,
        brakeReleaseBoost: st.boothAlarmActive * 0.32,
      };
    },
    dispose() {
      env.dispose();
      deskRig.dispose();
      packingRig.dispose();
      cartRig.dispose();
      vaultRig.dispose();
      boothRig.dispose();
      disposeStepScene(root, textures, palette);
    },
  };
}
