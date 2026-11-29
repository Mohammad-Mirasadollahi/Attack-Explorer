import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AUKILL_STEP_DURATION_SEC,
  evaluateAukillStep4State,
} from '../choreography';
import {
  buildBrassEmergencyWrench,
  buildPlantVaultBank,
  buildReactorEnvironment,
  buildSapphireWatchtower,
  createContactShadow,
  createMonitorDisplay,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
} from './pbr-reactor-assets';

export function buildAukillStep4Scene(
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createReactorPbrPalette(textures, isSoftwareGl);

  root.add(
    buildReactorEnvironment(
      palette,
      textures,
      15.5,
      10.8,
      'STEP #4 · HVCI & VULNERABLE DRIVER BLOCKLIST GATE',
      'CI.DLL · STATUS_INVALID_IMAGE_HASH (0xC0000428) · EID 3077'
    )
  );

  // Left: Blocked Brass Emergency Wrench bouncing off HVCI Recall Shutter
  const wrench = buildBrassEmergencyWrench(palette);
  wrench.scale.setScalar(1.18);
  wrench.position.set(-3.75, 1.18, 0.35);
  root.add(wrench);

  // Wall-mounted CI.dll rejection telemetry monitor positioned cleanly above the wrench
  const rejectMonitor = createMonitorDisplay(
    'CI.DLL BLOCKLIST',
    ['FILE: PROCEXP152.SYS', 'ERR: 0xC0000428', 'EID 3077: BLOCKED', 'RING 0 LOAD: DENIED'],
    '#e11d48',
    textures,
    2.1,
    1.15
  );
  rejectMonitor.position.set(-4.05, 2.55, -1.75);
  rejectMonitor.rotation.y = 0.22;
  root.add(rejectMonitor);

  const rejectPlaque = createReactorPlaque(
    'BANNED WRENCH HASH',
    'STATUS_INVALID_IMAGE_HASH',
    '#e11d48',
    textures,
    2.75,
    0.54
  );
  rejectPlaque.position.set(-4.05, 3.65, -1.65);
  root.add(rejectPlaque);

  // Center: Heavy Emerald HVCI Factory-Recall Blast Shutter Gate (solid twin hydraulic guide piers)
  const gateGroup = new THREE.Group();
  gateGroup.position.set(-0.25, 0, 0.2);
  gateGroup.add(createContactShadow(2.05, 1.35, textures, 0.46));

  for (const sx of [-1.52, 1.52]) {
    const foot = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.28, 1.05),
      palette.hazardStripeMat
    );
    foot.position.set(sx, 0.14, 0);
    gateGroup.add(foot);

    const pier = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 3.6, 0.72),
      palette.gunmetalMat
    );
    pier.position.set(sx, 2.08, 0);
    pier.castShadow = true;
    gateGroup.add(pier);

    // Emerald laser emitter bar inside each pier
    const emitter = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 2.5, 0.18),
      palette.emeraldShutterMat
    );
    emitter.position.set(sx > 0 ? sx - 0.22 : sx + 0.22, 1.85, 0.12);
    gateGroup.add(emitter);
  }

  // Heavy top hydraulic roller hood lintel
  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(3.62, 0.64, 1.18),
    palette.darkChassisMat
  );
  crown.position.set(0, 3.94, 0);
  gateGroup.add(crown);

  // Emerald recall scanner laser curtain (pre-slam)
  const recallLaser = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 3.32),
    palette.emeraldLaserMat
  );
  recallLaser.position.set(0, 1.94, 0.16);
  recallLaser.renderOrder = 3;
  gateGroup.add(recallLaser);

  // Top-pivoted rolling armored emerald shutter unrolling cleanly downward from under the lintel
  const shutterPivot = new THREE.Group();
  shutterPivot.position.set(0, 3.62, 0.02);
  const shutterSlab = new THREE.Mesh(
    new THREE.BoxGeometry(2.68, 3.36, 0.26),
    palette.emeraldShutterMat
  );
  shutterSlab.position.y = -1.68;
  shutterSlab.castShadow = true;
  shutterPivot.add(shutterSlab);
  gateGroup.add(shutterPivot);

  const bottomLip = new THREE.Mesh(
    new THREE.BoxGeometry(2.74, 0.18, 0.34),
    palette.hazardStripeMat
  );
  bottomLip.position.set(0, 3.12, 0.02);
  gateGroup.add(bottomLip);

  const gatePlaque = createReactorPlaque(
    'HVCI RECALL SHUTTER',
    'DRIVERSIPOLICY.P7B · EID 3077',
    '#10b981',
    textures,
    3.0,
    0.52
  );
  gatePlaque.position.set(0, 3.94, 0.62);
  gateGroup.add(gatePlaque);
  root.add(gateGroup);

  // Right: Fully Lit Armored Sapphire Watchtower + Protected Plant Data Vault cleanly side by side
  const watchtower = buildSapphireWatchtower(palette, textures);
  watchtower.group.position.set(2.85, 0, 0.45);
  const safePlaque = createReactorPlaque(
    'PPL EDR ARMED',
    'RANSOMWARE STAGING BLOCKED',
    '#38bdf8',
    textures,
    2.7,
    0.54
  );
  safePlaque.position.set(0.55, 3.82, -1.35);
  watchtower.group.add(safePlaque);
  root.add(watchtower.group);

  const vault = buildPlantVaultBank(palette, textures);
  vault.scale.setScalar(0.8);
  vault.position.set(5.25, 0, -0.35);
  vault.rotation.y = -0.22;
  root.add(vault);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.25, 1.9, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.85, 2.2, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.8, 11.4),
    defaultCameraTarget: new THREE.Vector3(0.2, 1.85, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AUKILL_STEP_DURATION_SEC) + AUKILL_STEP_DURATION_SEC) %
          AUKILL_STEP_DURATION_SEC) /
        AUKILL_STEP_DURATION_SEC;
      const s = evaluateAukillStep4State(t, cutawayMode);

      const shutterExtent = 0.16 + s.shutterSlamDrop * 0.84;
      shutterPivot.scale.y = shutterExtent;
      bottomLip.position.y = 3.62 - shutterExtent * 3.36;
      recallLaser.visible = s.shutterSlamDrop < 0.72;
      wrench.position.x =
        -3.75 + s.hashCheckProgress * 1.9 - s.shutterSlamDrop * 1.45;
      wrench.rotation.z = -s.shutterSlamDrop * 0.65;

      watchtower.orbMat.emissiveIntensity = 0.72 + s.watchtowerSafeGlow * 0.65;
      watchtower.glassMat.emissiveIntensity = 0.45 + s.watchtowerSafeGlow * 0.35;
      watchtower.radarHead.rotation.y = elapsedSec * 1.4;
      palette.emeraldShutterMat.emissiveIntensity = 0.3 + s.shutterSlamDrop * 0.75;

      return {
        glitchIntensity: s.hashCheckProgress * (1 - s.shutterSlamDrop) * 0.28,
        magicDustIntensity: 0.22 + s.watchtowerSafeGlow * 0.34,
        stasisIntensity: 0.25 + s.shutterSlamDrop * 0.45 + s.cutawayOpen * 0.1,
        brakeReleaseBoost: s.shutterSlamDrop * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
