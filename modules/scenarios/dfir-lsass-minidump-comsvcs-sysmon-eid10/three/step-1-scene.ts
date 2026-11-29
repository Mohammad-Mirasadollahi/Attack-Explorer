import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateLsassStep1State,
  type LsassCutawayMode,
} from '../choreography';
import {
  addContactShadow,
  buildInsiderFigure,
  buildMahoganyDesk,
  buildVaultHallEnvironment,
  createPlaqueCanvasMesh,
  createVaultPbrPalette,
  createVaultPbrTextures,
  disposeStepScene,
} from './pbr-vault-assets';

export function buildLsassStep1Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures = createVaultPbrTextures();
  const palette = createVaultPbrPalette(textures, isSoftwareGl);
  const extraDisposables: (THREE.CanvasTexture | THREE.Material)[] = [];

  const env = buildVaultHallEnvironment(
    root,
    palette,
    'STEP #1 · SeDebugPrivilege & VAULT DIRECTORY #684',
    'CORP\\adm_jchen · SECURITY EID 4672 · tasklist -> lsass.exe PID 684'
  );

  // Left: Executive Mahogany Reception Desk with Hinged Glass Velvet Case & Rising Hexagonal Golden Inspector Badge
  const deskRig = buildMahoganyDesk(palette, {
    scale: 1.05,
    plaqueText: 'GOLDEN INSPECTOR BADGE',
    plaqueSub: 'SeDebugPrivilege · Security EID 4672',
  });
  deskRig.group.position.set(-2.35, 0, 0.35);
  deskRig.group.rotation.y = 0.14;
  root.add(deskRig.group);

  // Floating Golden Aura Ring Around Elevated Inspector Badge
  const badgeAuraMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
  });
  extraDisposables.push(badgeAuraMat);
  const badgeAuraRing = new THREE.Mesh(
    new THREE.RingGeometry(0.46, 0.58, 28),
    badgeAuraMat
  );
  badgeAuraRing.position.set(0, 1.56, 0.04);
  deskRig.group.add(badgeAuraRing);

  // Insider Figure Behind Desk Presenting Clearance
  const insider = buildInsiderFigure(palette);
  insider.position.set(-3.75, 0, -0.55);
  insider.rotation.y = 0.55;
  root.add(insider);

  // Right: Architectural Brass-Framed Bank Vault Room Directory Kiosk
  const kioskGroup = new THREE.Group();
  kioskGroup.position.set(2.35, 0, 0.1);
  kioskGroup.rotation.y = -0.18;
  root.add(kioskGroup);

  addContactShadow(kioskGroup, palette, 3.6, 1.6, 0, 0);

  const kioskPedestal = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.92, 0.85),
    palette.mahoganyMat
  );
  kioskPedestal.position.y = 0.46;
  kioskPedestal.castShadow = true;
  kioskGroup.add(kioskPedestal);

  const pedBrass = new THREE.Mesh(
    new THREE.BoxGeometry(3.28, 0.08, 0.92),
    palette.brushedBrassMat
  );
  pedBrass.position.y = 0.94;
  kioskGroup.add(pedBrass);

  const kioskBody = new THREE.Mesh(
    new THREE.BoxGeometry(3.38, 2.42, 0.34),
    palette.darkSteelMat
  );
  kioskBody.position.set(0, 2.2, 0);
  kioskBody.castShadow = true;
  kioskGroup.add(kioskBody);

  const kioskBrassFrame = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 2.54, 0.24),
    palette.brushedBrassMat
  );
  kioskBrassFrame.position.set(0, 2.2, -0.02);
  kioskGroup.add(kioskBrassFrame);

  // High-Contrast Glowing Cyan Bank Directory Screen (tasklist -> PID 684)
  const dirScreenMat = new THREE.MeshStandardMaterial({
    map: textures.directoryScreenMap,
    emissive: 0x38bdf8,
    emissiveMap: textures.directoryScreenMap,
    emissiveIntensity: 0.42,
    roughness: 0.22,
    metalness: 0.1,
  });
  extraDisposables.push(dirScreenMat);

  const dirScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(3.16, 2.12),
    dirScreenMat
  );
  dirScreen.position.set(0, 2.2, 0.185);
  kioskGroup.add(dirScreen);

  // Sweeping Cyan Laser Scan Bar Across Directory Entries
  const scanBarMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.78,
  });
  extraDisposables.push(scanBarMat);
  const scanBar = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 0.065, 0.04),
    scanBarMat
  );
  scanBar.position.set(0, 3.05, 0.21);
  kioskGroup.add(scanBar);

  // Golden Target-Lock Highlight Frame Over VAULT #684 Row
  const lockHighlightMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.0,
  });
  extraDisposables.push(lockHighlightMat);
  const lockHighlight = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 0.32, 0.05),
    lockHighlightMat
  );
  lockHighlight.position.set(0, 1.98, 0.205);
  kioskGroup.add(lockHighlight);

  // Overhead Vault Target Pill Plaque Mounted Above Kiosk
  const lockPlaque = createPlaqueCanvasMesh(
    'LOCKED TARGET · VAULT #684',
    'lsass.exe (PID 684 · SYSTEM · PPL = 0)',
    2.9,
    0.48,
    '#38BDF8',
    '#071426'
  );
  lockPlaque.mesh.position.set(0, 3.84, 0.08);
  kioskGroup.add(lockPlaque.mesh);
  extraDisposables.push(lockPlaque.texture);

  // Golden Link Beam From Elevated Badge to Vault Directory #684
  const linkMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.0,
  });
  extraDisposables.push(linkMat);
  const linkBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 4.35, 10),
    linkMat
  );
  linkBeam.rotation.z = Math.PI / 2;
  linkBeam.position.set(0.0, 2.15, 0.25);
  root.add(linkBeam);

  // Callout Anchors matching lsass-section-3d-descriptors.ts
  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.35, 2.35, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.35, 3.65, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.2, 12.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.45, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.2, 0.2),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassStep1State(timeSec, mode);

      // Phase 1: Hinged glass case opens and hexagonal golden inspector badge rises
      deskRig.lidPivot.rotation.x = -st.cutawayOpen * 1.28;
      deskRig.badgeGroup.position.y = 1.56 + st.badgeRise * 0.72;
      deskRig.badgeGroup.rotation.y = timeSec * 1.45;
      deskRig.badgeGlowMat.emissiveIntensity = 0.4 + st.badgeRise * 1.15;

      badgeAuraRing.position.y = deskRig.badgeGroup.position.y;
      badgeAuraRing.rotation.z = timeSec * 1.2;
      badgeAuraRing.scale.setScalar(0.85 + st.badgeRise * 0.35);
      badgeAuraMat.opacity = 0.18 + st.badgeRise * 0.45;

      // Phase 2: Cyan directory scan bar sweeps down to VAULT #684 row
      scanBar.position.y = 3.05 - st.directoryScan * 1.08;
      scanBarMat.opacity = st.pidLocked ? 0.22 : 0.82;
      dirScreenMat.emissiveIntensity = 0.35 + st.directoryScan * 0.32;

      // Phase 3: Target PID 684 locks in with warm amber confirmation pulse
      const lockPulse = st.pidLocked ? 0.32 + 0.16 * Math.sin(timeSec * 6.5) : 0;
      lockHighlightMat.opacity = lockPulse;
      linkMat.opacity = st.pidLocked ? 0.55 : st.directoryScan * 0.25;

      return {
        glitchIntensity: st.pidLocked ? 0.16 : 0.05,
        magicDustIntensity: 0.25 + st.badgeRise * 0.35,
        stasisIntensity: st.pidLocked ? 0.25 : 0.08,
        brakeReleaseBoost: st.directoryScan * 0.28,
      };
    },
    dispose() {
      env.dispose();
      deskRig.dispose();
      extraDisposables.forEach((d) => d.dispose());
      disposeStepScene(root, textures, palette);
    },
  };
}
