import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstStep3State,
} from '../choreography';
import {
  alignBeamBetween,
  buildDgaRelayDish,
  buildFoundryEnvironment,
  buildFourteenDaySandTimer,
  buildRooftopRadioSpire,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstStep3Scene(
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createFoundryPbrPalette(textures, isSoftwareGl);

  root.add(
    buildFoundryEnvironment(
      palette,
      textures,
      16.6,
      10.8,
      'STEP #3 · 14-DAY SAND TIMER & DGA DNS BEACON',
      'FNV-1A BLOCKLIST · *.AVSVMCLOUD.COM · CNAME ACTIVATION'
    )
  );

  // Left: 14-Day Brass Sand Timer + Retracting Frosted Shutter + FNV-1a Watchman Dial
  const timerRig = buildFourteenDaySandTimer(palette, textures);
  timerRig.group.position.set(-3.7, 0, 0.2);
  root.add(timerRig.group);

  const timerPlaque = createFoundryPlaque(
    '14-DAY SLEEP & FNV-1A',
    'SANDBOX & EDR GATE PASSED',
    '#f59e0b',
    textures,
    2.65,
    0.56
  );
  timerPlaque.position.set(-3.7, 0.44, 1.56);
  timerPlaque.rotation.x = -0.22;
  root.add(timerPlaque);

  // Center: Customer Hall Orion Monitoring Server + Rooftop Radio Dispatch Spire
  const spireRig = buildRooftopRadioSpire(palette, textures);
  spireRig.group.position.set(0.2, 0, 0.2);
  root.add(spireRig.group);

  const spirePlaque = createFoundryPlaque(
    'ORION-MON-01 · EID 22',
    'BASE32 DGA SUBDOMAIN PULSE',
    '#38bdf8',
    textures,
    2.75,
    0.56
  );
  spirePlaque.position.set(0.2, 0.44, 1.56);
  spirePlaque.rotation.x = -0.22;
  root.add(spirePlaque);

  // Right: Authoritative DGA Relay Parabolic Dish (*.avsvmcloud.com)
  const dishRig = buildDgaRelayDish(palette, textures);
  dishRig.group.position.set(4.1, 0, 0.2);
  root.add(dishRig.group);

  const dishPlaque = createFoundryPlaque(
    'AVSVMCLOUD.COM RELAY',
    'CNAME -> FREESCANONLINE.COM',
    '#e11d48',
    textures,
    2.8,
    0.56
  );
  dishPlaque.position.set(4.1, 0.44, 1.56);
  dishPlaque.rotation.x = -0.22;
  root.add(dishPlaque);

  // Exact point-to-point Outbound Base32 DNS Query Beam (Spire -> Dish)
  const spireTip = new THREE.Vector3(0.2, 4.02, 0.2);
  const dishFeedTip = new THREE.Vector3(4.1 - 0.78, 2.98, 0.2);

  const outboundDgaBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 1, 12),
    palette.cyanBeaconMat
  );
  alignBeamBetween(outboundDgaBeam, spireTip, dishFeedTip);
  root.add(outboundDgaBeam);

  // Exact point-to-point Selective Crimson CNAME Return Beam (Dish -> Spire)
  const cnameReturnBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 1, 12),
    palette.crimsonHookMat
  );
  alignBeamBetween(cnameReturnBeam, dishFeedTip, spireTip);
  root.add(cnameReturnBeam);

  // Traveling CNAME Activation Packet Orb along return beam
  const cnamePulseOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 16, 16),
    palette.crimsonHookMat
  );
  root.add(cnamePulseOrb);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.7, 2.2, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.2, 3.25, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.1, 5.1, 11.8),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.0, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.6, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % SUNBURST_STEP_DURATION_SEC) + SUNBURST_STEP_DURATION_SEC) %
          SUNBURST_STEP_DURATION_SEC) /
        SUNBURST_STEP_DURATION_SEC;
      const s = evaluateSunburstStep3State(t, cutawayMode);

      // Phase 1: 14-day brass sand timer drains upper sand, fills lower mound, sweeps FNV-1a dial, lifts frosted shutter
      const upperScale = Math.max(0.15, 1 - s.timerTickProgress * 0.85);
      timerRig.upperSand.scale.set(upperScale, upperScale, upperScale);
      const lowerScale = 0.25 + s.timerTickProgress * 0.8;
      timerRig.lowerSand.scale.set(lowerScale, lowerScale, lowerScale);
      timerRig.watchmanNeedle.rotation.z = -s.timerTickProgress * Math.PI * 2;
      timerRig.shutterDoor.position.y = 2.02 + s.cutawayOpen * 1.15;

      // Phase 2: Spire shutter lifts & concentric Base32 DGA waves expand skyward
      spireRig.shutterDoor.position.y = 0.98 + s.cutawayOpen * 0.88;
      spireRig.waveRings.forEach((ring, idx) => {
        const wave = (elapsedSec * 0.9 + idx * 0.33) % 1;
        const sc = 0.55 + wave * (0.45 + s.beaconWaveExpand * 1.25);
        ring.scale.set(sc, sc, 1);
        ring.rotation.z = elapsedSec * (1.2 + idx * 0.4);
        ring.visible = s.beaconWaveExpand > 0.05;
      });
      outboundDgaBeam.visible = s.beaconWaveExpand > 0.15;
      palette.cyanBeaconMat.emissiveIntensity = 0.3 + s.beaconWaveExpand * 0.88;

      // Phase 3: Authoritative avsvmcloud.com dish fires selective crimson CNAME reply beam back to spire
      cnameReturnBeam.visible = s.cnameReplyBeam > 0.08;
      cnamePulseOrb.visible = s.cnameReplyBeam > 0.08;
      const travel = (elapsedSec * 1.1) % 1;
      cnamePulseOrb.position.lerpVectors(dishFeedTip, spireTip, travel);
      palette.crimsonHookMat.emissiveIntensity = 0.35 + s.cnameReplyBeam * 0.95;

      return {
        glitchIntensity: s.cnameReplyBeam * 0.34,
        magicDustIntensity: 0.22 + s.beaconWaveExpand * 0.36,
        stasisIntensity: (1 - s.beaconWaveExpand) * 0.45,
        brakeReleaseBoost: s.cnameReplyBeam * 0.32,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
