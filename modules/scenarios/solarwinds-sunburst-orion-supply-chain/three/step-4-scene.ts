import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstStep4State,
} from '../choreography';
import {
  buildFoundryEnvironment,
  createContactShadow,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstStep4Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createFoundryPbrPalette(textures);

  root.add(
    buildFoundryEnvironment(
      palette,
      textures,
      15.0,
      10.5,
      'STEP #4 · ADFS TOKEN SIGNING & GOLDEN SAML',
      'EXPORTED SIGNING KEY · OFFLINE FORGED ASSERTION'
    )
  );

  // Left: On-Prem ADFS Signing Vault
  const adfsGroup = new THREE.Group();
  adfsGroup.position.set(-3.3, 0, 0.2);
  adfsGroup.add(createContactShadow(1.6, 1.3, textures, 0.42));

  const vaultBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 2.5, 1.9),
    palette.castIronMat
  );
  vaultBody.position.y = 1.25;
  adfsGroup.add(vaultBody);

  const vaultDoor = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 1.75, 0.16),
    palette.frostedGlassMat
  );
  vaultDoor.position.set(0, 1.3, 0.98);
  adfsGroup.add(vaultDoor);

  const tokenSigningKey = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.46, 0),
    palette.goldBrassMat
  );
  tokenSigningKey.position.set(0, 1.4, 0.2);
  adfsGroup.add(tokenSigningKey);

  const leftPlaque = createFoundryPlaque(
    'ADFS SIGNING VAULT',
    'TOKEN-SIGNING CERT',
    '#f59e0b',
    textures,
    2.5,
    0.54
  );
  leftPlaque.position.set(0, 3.45, -1.4);
  adfsGroup.add(leftPlaque);
  root.add(adfsGroup);

  // Flying Forged SAML Assertion Pass
  const forgedPass = new THREE.Group();
  forgedPass.position.set(-1.5, 2.0, 0.35);
  const passPlate = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 0.72, 0.12),
    palette.goldBrassMat
  );
  forgedPass.add(passPlate);
  const passSeal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.16, 16),
    palette.crimsonHookMat
  );
  passSeal.rotation.x = Math.PI / 2;
  passSeal.position.set(0.32, 0, 0.05);
  forgedPass.add(passSeal);
  root.add(forgedPass);

  // Right: Cloud Federation Turnstile + Audit Gap Alarm
  const cloudGroup = new THREE.Group();
  cloudGroup.position.set(3.2, 0, 0.2);
  cloudGroup.add(createContactShadow(1.7, 1.3, textures, 0.42));

  const gateBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.7, 2.0),
    palette.slateSteelMat
  );
  gateBase.position.y = 0.35;
  cloudGroup.add(gateBase);

  for (const px of [-1.05, 1.05]) {
    const pillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 2.6, 0.36),
      palette.castIronMat
    );
    pillar.position.set(px, 1.65, -0.55);
    cloudGroup.add(pillar);
  }
  const archTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.34, 0.7),
    palette.cyanBeaconMat
  );
  archTop.position.set(0, 2.95, -0.55);
  cloudGroup.add(archTop);

  const alarmBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 16),
    palette.crimsonHookMat
  );
  alarmBeacon.position.set(0, 3.45, -0.55);
  cloudGroup.add(alarmBeacon);

  const rightPlaque = createFoundryPlaque(
    'CLOUD FEDERATION GATE',
    'ZERO ON-PREM LOGIN LOG',
    '#e11d48',
    textures,
    2.6,
    0.54
  );
  rightPlaque.position.set(0, 4.15, -1.4);
  cloudGroup.add(rightPlaque);
  root.add(cloudGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 2.0, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.2, 2.2, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.6, 10.8),
    defaultCameraTarget: new THREE.Vector3(0, 1.9, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.1, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % SUNBURST_STEP_DURATION_SEC) + SUNBURST_STEP_DURATION_SEC) %
          SUNBURST_STEP_DURATION_SEC) /
        SUNBURST_STEP_DURATION_SEC;
      const s = evaluateSunburstStep4State(t, cutawayMode);

      vaultDoor.position.y = 1.3 + s.cutawayOpen * 0.9;
      tokenSigningKey.position.y = 1.4 + s.keyExportProgress * 1.1;
      tokenSigningKey.rotation.y = elapsedSec * 2.0;

      forgedPass.position.x = -2.4 + s.forgedPassFly * 5.2;
      forgedPass.position.y = 1.9 + Math.sin(s.forgedPassFly * Math.PI) * 0.85;
      forgedPass.rotation.y = Math.sin(elapsedSec * 2.2) * 0.25;

      const pulse = 0.35 + s.auditGapAlarm * (0.65 + Math.sin(elapsedSec * 7.0) * 0.25);
      palette.crimsonHookMat.emissiveIntensity = pulse;
      alarmBeacon.scale.setScalar(0.85 + s.auditGapAlarm * 0.35);

      return {
        glitchIntensity: s.auditGapAlarm * 0.38,
        magicDustIntensity: 0.24 + s.forgedPassFly * 0.36,
        stasisIntensity: 0.2,
        brakeReleaseBoost: s.forgedPassFly * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
