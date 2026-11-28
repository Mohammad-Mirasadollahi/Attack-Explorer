import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AUKILL_STEP_DURATION_SEC,
  evaluateAukillStep4State,
} from '../choreography';
import {
  buildBrassEmergencyWrench,
  buildReactorEnvironment,
  buildSapphireWatchtower,
  createContactShadow,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
} from './pbr-reactor-assets';

export function buildAukillStep4Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createReactorPbrPalette(textures);

  root.add(
    buildReactorEnvironment(
      palette,
      textures,
      15.0,
      10.5,
      'STEP #4 · HVCI & DRIVER BLOCKLIST GATE',
      'CI.DLL · 0xC0000428 · CODEINTEGRITY EID 3077'
    )
  );

  // Left: Blocked Brass Emergency Wrench bouncing off HVCI gate
  const wrench = buildBrassEmergencyWrench(palette);
  wrench.scale.setScalar(1.2);
  wrench.position.set(-3.4, 1.75, 0.2);
  root.add(wrench);

  const rejectPlaque = createReactorPlaque(
    'BANNED DRIVER HASH',
    'STATUS_INVALID_IMAGE_HASH',
    '#e11d48',
    textures,
    2.7,
    0.54
  );
  rejectPlaque.position.set(-3.4, 3.45, -1.4);
  root.add(rejectPlaque);

  // Center: Heavy Emerald HVCI Recall Shutter Gate (rear columns)
  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, 0, 0.2);
  gateGroup.add(createContactShadow(1.8, 1.3, textures, 0.44));

  for (const sx of [-1.4, 1.4]) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 3.5, 0.38),
      palette.gunmetalMat
    );
    col.position.set(sx, 1.75, -0.58);
    gateGroup.add(col);
  }
  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.42, 1.25),
    palette.gunmetalMat
  );
  crown.position.set(0, 3.48, -0.15);
  gateGroup.add(crown);

  const shutterDoor = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 2.7, 0.24),
    palette.emeraldShutterMat
  );
  shutterDoor.position.set(0, 3.4, 0.05);
  gateGroup.add(shutterDoor);

  const gatePlaque = createReactorPlaque(
    'HVCI RECALL SHUTTER',
    'DRIVERSIPOLICY.P7B · EID 3077',
    '#10b981',
    textures,
    2.9,
    0.52
  );
  gatePlaque.position.set(0, 3.48, 0.52);
  gateGroup.add(gatePlaque);
  root.add(gateGroup);

  // Right: Fully Lit Sapphire Watchtower (Sensors Stay Armed)
  const watchtower = buildSapphireWatchtower(palette, textures);
  watchtower.group.position.set(3.5, 0, 0.2);
  const safePlaque = createReactorPlaque(
    'PPL EDR ARMED',
    'RANSOMWARE BLOCKED',
    '#38bdf8',
    textures,
    2.4,
    0.54
  );
  safePlaque.position.set(0, 3.6, -1.4);
  watchtower.group.add(safePlaque);
  root.add(watchtower.group);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 1.9, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.5, 2.1, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.6, 10.6),
    defaultCameraTarget: new THREE.Vector3(0, 1.8, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AUKILL_STEP_DURATION_SEC) + AUKILL_STEP_DURATION_SEC) %
          AUKILL_STEP_DURATION_SEC) /
        AUKILL_STEP_DURATION_SEC;
      const s = evaluateAukillStep4State(t, cutawayMode);

      shutterDoor.position.y = 3.6 - s.shutterSlamDrop * 2.15;
      wrench.position.x = -3.4 + s.hashCheckProgress * 2.1 - s.shutterSlamDrop * 1.45;
      wrench.rotation.z = -s.shutterSlamDrop * 0.6;

      watchtower.orbMat.emissiveIntensity = 0.65 + s.watchtowerSafeGlow * 0.65;
      palette.emeraldShutterMat.emissiveIntensity = 0.35 + s.shutterSlamDrop * 0.85;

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
