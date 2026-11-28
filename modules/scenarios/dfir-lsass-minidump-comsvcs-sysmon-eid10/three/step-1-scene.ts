import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateLsassStep1State,
  type LsassCutawayMode,
} from '../choreography';
import {
  buildVaultHallEnvironment,
  createContactShadow,
  createVaultPbrPalette,
  createVaultPlaque,
  disposeStepScene,
} from './pbr-vault-assets';

export function buildLsassStep1Scene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createVaultPbrPalette(textures);

  root.add(
    buildVaultHallEnvironment(
      palette,
      textures,
      16,
      10.5,
      'STEP 01 · ELEVATED INSPECTOR BADGE & VAULT DIRECTORY',
      'SEDEBUGPRIVILEGE (EID 4672) + TASKLIST -> PID 684'
    )
  );

  // Reception desk centerpiece
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 1.32, 3.0),
    palette.mahoganyWoodMat
  );
  desk.position.set(0, 0.66, 0);
  desk.castShadow = true;
  desk.receiveShadow = true;
  root.add(desk);

  const deskShadow = createContactShadow(3.9, 1.85, textures, 0.44);
  root.add(deskShadow);

  // Velvet tray + Hexagonal Golden Inspector Badge
  const tray = new THREE.Mesh(
    new THREE.BoxGeometry(2.0, 0.16, 1.6),
    palette.darkChassisMat
  );
  tray.position.set(-1.65, 1.4, 0.15);
  root.add(tray);

  const badgeMat = palette.brushedBrassMat.clone();
  const badge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.62, 0.18, 6),
    badgeMat
  );
  badge.position.set(-1.65, 1.62, 0.15);
  badge.castShadow = true;
  root.add(badge);

  // Cutaway glass hood over badge case
  const glassPivot = new THREE.Group();
  glassPivot.position.set(-1.65, 1.48, -0.75);
  const glassLid = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.95, 1.7),
    palette.frostedGlassMat
  );
  glassLid.position.set(0, 0.5, 0.9);
  glassPivot.add(glassLid);
  root.add(glassPivot);

  // Right: Vault Directory Console displaying PID 684
  const directoryFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 1.8, 0.34),
    palette.vaultSteelMat
  );
  directoryFrame.position.set(1.65, 2.25, -0.2);
  directoryFrame.castShadow = true;
  root.add(directoryFrame);

  const dirPlaque = createVaultPlaque(
    'VAULT ROOM #684 · ACTIVE',
    'LSASS.EXE · CREDENTIAL STORE',
    '#38bdf8',
    textures,
    2.55,
    1.15
  );
  dirPlaque.position.set(1.65, 2.25, -0.01);
  root.add(dirPlaque);

  const scanBarMat = palette.cyanPplMat.clone();
  const scanBar = new THREE.Mesh(
    new THREE.BoxGeometry(2.58, 0.08, 0.08),
    scanBarMat
  );
  scanBar.position.set(1.65, 2.75, 0.04);
  root.add(scanBar);

  // Lock beacon on top of directory
  const lockOrbMat = palette.emeraldSecureMat.clone();
  const lockOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 16, 12),
    lockOrbMat
  );
  lockOrb.position.set(1.65, 3.4, -0.2);
  root.add(lockOrb);

  const badgePlaque = createVaultPlaque(
    'SECURITY EID 4672',
    'SEDEBUGPRIVILEGE ASSIGNED',
    '#f59e0b',
    textures,
    2.7,
    0.7
  );
  badgePlaque.position.set(-3.4, 3.65, -2.4);
  root.add(badgePlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.65, 1.9, 0.15);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(1.65, 2.25, -0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.4, 10.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 1.85, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.0, 0.0),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassStep1State(timeSec, mode);

      glassPivot.rotation.x = -st.cutawayOpen * 1.1;
      badge.position.y = 1.62 + st.badgeRise * 0.72;
      badge.rotation.y = timeSec * 1.3;
      badgeMat.emissiveIntensity = 0.25 + st.badgeRise * 0.85;

      scanBar.position.y = 2.78 - st.directoryScan * 1.04;
      scanBarMat.emissiveIntensity = 0.35 + st.directoryScan * 0.85;

      lockOrbMat.emissiveIntensity = st.pidLocked ? 1.15 : 0.15;

      return {
        glitchIntensity: st.pidLocked ? 0.25 : 0.08,
        magicDustIntensity: 0.2 + st.badgeRise * 0.32,
        stasisIntensity: st.directoryScan * 0.32,
        brakeReleaseBoost: st.pidLocked ? 0.28 : 0.05,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
