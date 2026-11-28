import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateAukillChoreography } from '../choreography';
import {
  buildBrassEmergencyWrench,
  buildReactorEnvironment,
  buildSapphireWatchtower,
  createContactShadow,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
  type WatchtowerRig,
} from './pbr-reactor-assets';

export function buildAukillBriefingPbrScene(
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createReactorPbrPalette(textures);

  root.add(buildReactorEnvironment(palette, textures, 18.0, 11.5));

  // Left: Tool Locker & Signed Driver Gate
  const lockerGroup = new THREE.Group();
  lockerGroup.position.set(-5.0, 0, 0.2);
  lockerGroup.add(createContactShadow(1.6, 1.2, textures, 0.4));
  const lockerBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 2.2, 1.5),
    palette.gunmetalMat
  );
  lockerBody.position.y = 1.1;
  lockerGroup.add(lockerBody);
  const lockerPlaque = createReactorPlaque(
    'TOOL LOCKER GATE',
    'PROCEXP152.SYS · VALID SIG',
    '#f59e0b',
    textures,
    2.6,
    0.54
  );
  lockerPlaque.position.set(0, 3.45, -1.5);
  lockerGroup.add(lockerPlaque);
  root.add(lockerGroup);

  const wrench = buildBrassEmergencyWrench(palette);
  wrench.position.set(-4.6, 1.6, 0.7);
  root.add(wrench);

  // Center: Deep Ring 0 Reactor Control Pit + Master Shutoff Dial + Emerald Recall Shutter
  const pitGroup = new THREE.Group();
  pitGroup.position.set(0, 0, 0.2);
  pitGroup.add(createContactShadow(2.4, 2.0, textures, 0.46));

  const pitRim = new THREE.Mesh(
    new THREE.CylinderGeometry(2.1, 2.35, 0.85, 24),
    palette.gunmetalMat
  );
  pitRim.position.y = 0.42;
  pitGroup.add(pitRim);

  const hazardCollar = new THREE.Mesh(
    new THREE.TorusGeometry(2.02, 0.12, 10, 32),
    palette.hazardStripeMat
  );
  hazardCollar.rotation.x = Math.PI / 2;
  hazardCollar.position.y = 0.88;
  pitGroup.add(hazardCollar);

  const masterDial = new THREE.Group();
  masterDial.position.set(0, 1.15, 0);
  const dialWheel = new THREE.Mesh(
    new THREE.TorusGeometry(0.75, 0.1, 12, 24),
    palette.brassWrenchMat
  );
  dialWheel.rotation.x = Math.PI / 2;
  masterDial.add(dialWheel);
  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.1, 0.12),
      palette.brassWrenchMat
    );
    spoke.rotation.y = (i * Math.PI) / 4;
    masterDial.add(spoke);
  }
  pitGroup.add(masterDial);

  const pitDome = new THREE.Mesh(
    new THREE.CylinderGeometry(1.85, 1.85, 0.85, 24, 1, false),
    palette.frostedGlassMat
  );
  pitDome.position.y = 1.35;
  pitGroup.add(pitDome);

  // Emerald HVCI Recall Shutter descending in Act 5
  const recallShutter = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.28, 3.2),
    palette.emeraldShutterMat
  );
  recallShutter.position.set(0, 4.1, 0);
  pitGroup.add(recallShutter);

  const pitPlaque = createReactorPlaque(
    'RING 0 REACTOR PIT',
    'IOCTL 0x8335003C · 0x83350004',
    '#38bdf8',
    textures,
    2.9,
    0.54
  );
  pitPlaque.position.set(0, 3.65, -2.0);
  pitGroup.add(pitPlaque);
  root.add(pitGroup);

  // Right: Three Sapphire Security Watchtowers + Crimson Vault Surge Conduit
  const towers: WatchtowerRig[] = [];
  const towerPositions: [number, number][] = [
    [3.8, -0.9],
    [5.2, 0.2],
    [6.6, 1.3],
  ];
  for (const [tx, tz] of towerPositions) {
    const t = buildSapphireWatchtower(palette, textures);
    t.group.position.set(tx, 0, tz);
    towers.push(t);
    root.add(t.group);
  }

  const surgeBeam = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.26, 0.42),
    palette.crimsonSurgeMat
  );
  surgeBeam.position.set(3.4, 0.35, 1.55);
  root.add(surgeBeam);

  const watchPlaque = createReactorPlaque(
    'SAPPHIRE WATCHTOWERS',
    'PPL EDR SENSORS · BLINDED',
    '#e11d48',
    textures,
    2.7,
    0.54
  );
  watchPlaque.position.set(5.2, 3.85, -1.5);
  root.add(watchPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 1.9, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(5.2, 2.3, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 6.4, 15.8),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.0, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.1, 0.2),
    update: (elapsedSec) => {
      const s = evaluateAukillChoreography(elapsedSec);

      // Act 1: Brass wrench flies from tool locker into Ring 0 Reactor Pit
      const wrenchTargetX = s.hvciBlocked ? -3.4 : -4.6 + s.wrenchDropProgress * 4.6;
      wrench.position.x = wrenchTargetX;
      wrench.position.y = 1.6 + Math.sin(s.wrenchDropProgress * Math.PI) * 1.15 - s.pitDomeOpen * 0.2;
      wrench.rotation.z = s.dialTurnProgress * Math.PI;

      // Act 2: Glass pit dome lifts and master breaker dial rotates
      pitDome.position.y = 1.35 + s.pitDomeOpen * 1.45;
      masterDial.rotation.y = s.dialTurnProgress * Math.PI * 1.5;

      // Act 3: Three sapphire watchtowers flip dark sequentially, then re-light in Act 5
      towers.forEach((tw, idx) => {
        const threshold = idx * 0.32;
        const offProgress = s.hvciBlocked
          ? 0
          : Math.max(0, Math.min(1, (s.towerShutdownProgress - threshold) / 0.34));
        tw.breakerLever.rotation.x = offProgress * 1.45;
        tw.orbMat.emissiveIntensity = 0.85 * (1 - offProgress) + 0.05;
        tw.orbMat.color.setHex(offProgress > 0.65 ? 0x1e293b : 0x38bdf8);
      });

      // Act 4: Crimson ransomware surge pulses through darkened turbine hall
      surgeBeam.visible = s.surgePulseIntensity > 0.05 && !s.hvciBlocked;
      surgeBeam.scale.set(0.3 + s.surgePulseIntensity * 0.9, 1, 1);
      palette.crimsonSurgeMat.emissiveIntensity = 0.35 + s.surgePulseIntensity * 0.95;

      // Act 5: Emerald Factory-Recall Shutter slams over the reactor pit
      recallShutter.position.y = 4.25 - s.recallShutterDrop * 2.95;
      palette.emeraldShutterMat.emissiveIntensity = 0.35 + s.recallShutterDrop * 0.85;

      return {
        glitchIntensity: s.towerShutdownProgress * (1 - s.recallShutterDrop) * 0.4,
        magicDustIntensity: 0.22 + s.surgePulseIntensity * 0.38,
        stasisIntensity: s.hvciBlocked ? 0.65 : 0.18,
        brakeReleaseBoost: s.dialTurnProgress * 0.32,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
