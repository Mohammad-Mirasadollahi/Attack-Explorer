import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateLsassMemoryPplDiffState,
  type LsassCutawayMode,
} from '../choreography';
import {
  buildPhotographerCart,
  buildSafeDepositVault,
  buildVaultHallEnvironment,
  createPlaqueCanvasMesh,
  createVaultPbrPalette,
  createVaultPbrTextures,
  disposeStepScene,
} from './pbr-vault-assets';

export function buildLsassMemoryDiffScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures = createVaultPbrTextures();
  const palette = createVaultPbrPalette(textures, isSoftwareGl);
  const extraDisposables: (THREE.CanvasTexture | THREE.Material)[] = [];

  const env = buildVaultHallEnvironment(
    root,
    palette,
    'MEMORY FORENSICS · PPL = 0 EXPOSED VS. RUNASPPL = 1 + VBS',
    '0x00007FF7A8100000 LogonSessionList · PsProtectedSignerLsa-Light + LsaIso.exe'
  );

  // LEFT SIDE: Unshielded Safe-Deposit Vault (PPL = 0) Penetrated by OpenProcess(0x1010)
  const leftVault = buildSafeDepositVault(palette, {
    label: 'UNSHIELDED · PPL = 0',
    subtitle: 'OpenProcess(0x1010) -> 48.2 MB MDMP',
    accentHex: '#F43F5E',
    includePplShield: false,
    scale: 0.94,
  });
  leftVault.group.position.set(-3.35, 0, 0.15);
  leftVault.group.rotation.y = 0.24;
  root.add(leftVault.group);

  // Left Brass X-Ray Photographer Cart Aiming Straight Into Exposed Vault
  const leftCart = buildPhotographerCart(palette, {
    scale: 0.72,
    coneLength: 2.35,
  });
  leftCart.group.position.set(-5.75, 0, 2.25);
  leftCart.group.rotation.y = 0.62;
  root.add(leftCart.group);

  // Left Memory Address Plaque on Front Plinth
  const leftAddr = createPlaqueCanvasMesh(
    '0x00007FF7A8100000 (RW-)',
    'lsasrv!LogonSessionList + msv1_0 + kerberos',
    3.2,
    0.56,
    '#F43F5E',
    '#1A0A12'
  );
  leftAddr.mesh.position.set(-3.35, 0.34, 2.18);
  leftAddr.mesh.rotation.x = -0.35;
  root.add(leftAddr.mesh);
  extraDisposables.push(leftAddr.texture);

  // RIGHT SIDE: Hardened Vault (RunAsPPL = 1 · PsProtectedSignerLsa-Light + VBS Credential Guard LsaIso.exe)
  const rightVault = buildSafeDepositVault(palette, {
    label: 'HARDENED · RUNASPPL = 1',
    subtitle: 'Lsa-Light + VBS LsaIso.exe · DENIED',
    accentHex: '#38BDF8',
    includePplShield: true,
    scale: 0.94,
  });
  rightVault.group.position.set(3.35, 0, 0.15);
  rightVault.group.rotation.y = -0.24;
  root.add(rightVault.group);

  // Right Brass X-Ray Photographer Cart Blocked at the Cyan Blast Shield
  const rightCart = buildPhotographerCart(palette, {
    scale: 0.72,
    coneLength: 1.55,
  });
  rightCart.group.position.set(5.75, 0, 2.25);
  rightCart.group.rotation.y = Math.PI - 0.62;
  root.add(rightCart.group);

  // Emerald Deflection Repel Ring Mounted at Cyan Blast Shield Impact Face
  const repelMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide,
  });
  extraDisposables.push(repelMat);
  const repelRing = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.68, 32),
    repelMat
  );
  repelRing.position.set(3.72, 1.88, 1.72);
  repelRing.rotation.y = -0.24;
  root.add(repelRing);

  // Right Hardened Status Plaque on Front Plinth
  const rightAddr = createPlaqueCanvasMesh(
    'STATUS_ACCESS_DENIED (0xC0000022)',
    'PsProtectedSignerLsa-Light + VTL1 LsaIso.exe',
    3.2,
    0.56,
    '#10B981',
    '#061A16'
  );
  rightAddr.mesh.position.set(3.35, 0.34, 2.18);
  rightAddr.mesh.rotation.x = -0.35;
  root.add(rightAddr.mesh);
  extraDisposables.push(rightAddr.texture);

  // Rear Overhead Brass Audit Gantry Rail & Sweeping Golden Comparison Beam (starts centered at x=0 at t=0!)
  const gantryRail = new THREE.Mesh(
    new THREE.BoxGeometry(9.2, 0.14, 0.18),
    palette.brushedBrassMat
  );
  gantryRail.position.set(0, 4.95, -1.45);
  root.add(gantryRail);

  const auditCarriage = new THREE.Group();
  auditCarriage.position.set(0, 4.95, -1.45);
  root.add(auditCarriage);

  const carriageBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.34, 0.42),
    palette.darkSteelMat
  );
  auditCarriage.add(carriageBox);

  const auditBeacon = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.12, 0.3),
    palette.goldGlowMat
  );
  auditBeacon.position.y = -0.2;
  auditCarriage.add(auditBeacon);

  const auditBeamMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  extraDisposables.push(auditBeamMat);

  const auditBeam = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 4.85),
    auditBeamMat
  );
  auditBeam.position.set(0, -2.5, 0.45);
  auditCarriage.add(auditBeam);

  // Callout Anchors matching lsass-section-3d-descriptors.ts
  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.35, 2.3, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.35, 2.3, 0.35);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.2, 15.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.55, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.2, 0.3),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassMemoryPplDiffState(timeSec, mode);

      // Sweeping golden audit gantry (guaranteed x=0 at t=0 via choreography)
      auditCarriage.position.x = st.auditSweepX;
      auditBeamMat.opacity = 0.16 + 0.08 * Math.sin(timeSec * 3.5);

      // Left unshielded vault swings open & crimson X-ray penetrates all 6 drawers
      leftVault.doorPivot.rotation.y = st.cutawayOpen * 1.85;
      leftVault.wheelGroup.rotation.z = timeSec * 0.7;
      leftCart.irisRing.scale.setScalar(1.38);
      leftCart.xrayCone.visible = true;
      leftCart.xrayCoreMat.opacity = 0.4 + 0.12 * Math.sin(timeSec * 5);
      leftCart.xrayHaloMat.opacity = 0.22;

      leftVault.drawerGlowMats.forEach((m, idx) => {
        const p = 0.5 + 0.5 * Math.sin(timeSec * 4.5 + idx * 0.6);
        m.emissiveIntensity = 0.55 + p * 0.6;
      });

      // Right hardened vault stays sealed behind glowing cyan RunAsPPL blast shield
      rightVault.doorPivot.rotation.y = 0;
      rightVault.wheelGroup.rotation.z = 0;
      rightCart.irisRing.scale.setScalar(1.22);
      rightCart.xrayCone.visible = true;
      rightCart.xrayCoreMat.opacity = 0.28;
      rightCart.xrayHaloMat.opacity = 0.14;

      // Emerald deflection repel ring pulses vigorously when RunAsPPL rejects OpenProcess
      const repelScale =
        0.85 + st.shieldRepelPulse * 0.65 + 0.12 * Math.sin(timeSec * 7);
      repelRing.scale.setScalar(repelScale);
      repelMat.opacity = 0.35 + st.shieldRepelPulse * 0.52;

      rightVault.drawerGlowMats.forEach((m) => {
        m.emissiveIntensity = 0.18;
      });

      return {
        glitchIntensity: 0.22,
        magicDustIntensity: 0.24 + st.shieldRepelPulse * 0.34,
        stasisIntensity: 0.35 + st.shieldRepelPulse * 0.3,
        brakeReleaseBoost: st.shieldRepelPulse * 0.38,
      };
    },
    dispose() {
      env.dispose();
      leftVault.dispose();
      leftCart.dispose();
      rightVault.dispose();
      rightCart.dispose();
      extraDisposables.forEach((d) => d.dispose());
      disposeStepScene(root, textures, palette);
    },
  };
}
