import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstStep3State,
} from '../choreography';
import {
  buildFoundryEnvironment,
  createContactShadow,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstStep3Scene(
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
      'STEP #3 · 14-DAY DORMANT TIMER & DGA BEACON',
      'AVSVMCLOUD.COM · CNAME STAGE-2 SIGNAL'
    )
  );

  // Left: Brass 14-Day Dormancy Chronometer Pedestal
  const timerGroup = new THREE.Group();
  timerGroup.position.set(-3.1, 0, 0.2);
  timerGroup.add(createContactShadow(1.6, 1.3, textures, 0.42));

  const pedestal = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 1.15, 1.9),
    palette.castIronMat
  );
  pedestal.position.y = 0.58;
  timerGroup.add(pedestal);

  const dialRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.96, 0.24, 24),
    palette.goldBrassMat
  );
  dialRim.rotation.x = Math.PI / 2;
  dialRim.position.set(0, 2.25, 0.15);
  timerGroup.add(dialRim);

  const dialFace = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.76, 0.28, 24),
    palette.darkChassisMat
  );
  dialFace.rotation.x = Math.PI / 2;
  dialFace.position.set(0, 2.25, 0.16);
  timerGroup.add(dialFace);

  const timerHand = new THREE.Group();
  timerHand.position.set(0, 2.25, 0.34);
  const needle = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.68, 0.06),
    palette.amberWaxMat
  );
  needle.position.y = 0.28;
  timerHand.add(needle);
  timerGroup.add(timerHand);

  const timerPlaque = createFoundryPlaque(
    '14-DAY SLEEP CLOCK',
    'SANDBOX EVASION WAIT',
    '#f59e0b',
    textures,
    2.5,
    0.54
  );
  timerPlaque.position.set(0, 3.6, -1.4);
  timerGroup.add(timerPlaque);
  root.add(timerGroup);

  // Center: Dormant Radio Beacon Mast
  const beaconGroup = new THREE.Group();
  beaconGroup.position.set(0.2, 0, 0.2);
  beaconGroup.add(createContactShadow(1.5, 1.2, textures, 0.4));

  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 1.8, 1.6),
    palette.slateSteelMat
  );
  chassis.position.y = 0.9;
  beaconGroup.add(chassis);

  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 1.05, 0.12),
    palette.frostedGlassMat
  );
  visor.position.set(0, 1.05, 0.84);
  beaconGroup.add(visor);

  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.14, 1.55, 14),
    palette.castIronMat
  );
  mast.position.set(0, 2.55, 0);
  beaconGroup.add(mast);

  const emitterOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 16, 16),
    palette.cyanBeaconMat
  );
  emitterOrb.position.set(0, 3.38, 0);
  beaconGroup.add(emitterOrb);

  const waveRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.65, 0.04, 12, 28),
    palette.cyanBeaconMat
  );
  waveRing1.rotation.x = Math.PI / 2;
  waveRing1.position.set(0, 3.38, 0);
  beaconGroup.add(waveRing1);

  const waveRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.05, 0.035, 12, 28),
    palette.crimsonHookMat
  );
  waveRing2.rotation.x = Math.PI / 2;
  waveRing2.position.set(0, 3.38, 0);
  beaconGroup.add(waveRing2);
  root.add(beaconGroup);

  // Right: External CNAME Relay Dish (avsvmcloud.com)
  const dishGroup = new THREE.Group();
  dishGroup.position.set(3.6, 0, 0.2);
  dishGroup.add(createContactShadow(1.5, 1.2, textures, 0.4));

  const dishPillar = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 1.4, 1.5),
    palette.castIronMat
  );
  dishPillar.position.y = 0.7;
  dishGroup.add(dishPillar);

  const dishBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.24, 0.45, 20),
    palette.slateSteelMat
  );
  dishBowl.rotation.z = Math.PI / 3;
  dishBowl.position.set(-0.2, 2.35, 0);
  dishGroup.add(dishBowl);

  const replyBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 3.1, 12),
    palette.crimsonHookMat
  );
  replyBeam.rotation.z = Math.PI / 2;
  replyBeam.position.set(-1.75, 2.85, 0);
  dishGroup.add(replyBeam);

  const dishPlaque = createFoundryPlaque(
    'AVSVMCLOUD RELAY',
    'DGA SUBDOMAIN · CNAME',
    '#e11d48',
    textures,
    2.5,
    0.54
  );
  dishPlaque.position.set(0, 3.6, -1.4);
  dishGroup.add(dishPlaque);
  root.add(dishGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.2, 2.4, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.6, 2.2, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.1, 4.7, 10.8),
    defaultCameraTarget: new THREE.Vector3(0.2, 1.9, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.5, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % SUNBURST_STEP_DURATION_SEC) + SUNBURST_STEP_DURATION_SEC) %
          SUNBURST_STEP_DURATION_SEC) /
        SUNBURST_STEP_DURATION_SEC;
      const s = evaluateSunburstStep3State(t, cutawayMode);

      timerHand.rotation.z = -s.timerTickProgress * Math.PI * 2;
      visor.position.y = 1.05 + s.cutawayOpen * 0.72;

      const s1 = 0.55 + s.beaconWaveExpand * 1.25;
      waveRing1.scale.set(s1, s1, 1);
      waveRing1.rotation.z = elapsedSec * 1.5;

      const s2 = 0.5 + s.cnameReplyBeam * 1.1;
      waveRing2.scale.set(s2, s2, 1);
      waveRing2.visible = s.cnameReplyBeam > 0.05;

      replyBeam.scale.set(1, Math.max(0.05, s.cnameReplyBeam), 1);
      replyBeam.visible = s.cnameReplyBeam > 0.05;
      palette.cyanBeaconMat.emissiveIntensity = 0.3 + s.beaconWaveExpand * 0.85;

      return {
        glitchIntensity: s.cnameReplyBeam * 0.34,
        magicDustIntensity: 0.22 + s.beaconWaveExpand * 0.36,
        stasisIntensity: (1 - s.beaconWaveExpand) * 0.45,
        brakeReleaseBoost: s.cnameReplyBeam * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
