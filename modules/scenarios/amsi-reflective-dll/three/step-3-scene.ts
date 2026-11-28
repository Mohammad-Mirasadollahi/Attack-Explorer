import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiStep3State,
  type AmsiCutawayMode,
} from '../choreography';
import {
  buildSixPinFuseBlock,
  buildWorkshopEnvironment,
  createContactShadow,
  createWorkshopPbrPalette,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiStep3Scene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures);

  root.add(
    buildWorkshopEnvironment(
      palette,
      textures,
      16,
      10.5,
      'STEP 03 · 6-PIN COPPER FUSE SWAP',
      'B8 57 00 07 80 C3 -> E_INVALIDARG RETURN'
    )
  );

  // Workbench stage for close-up circuit chamber
  const bench = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 1.35, 3.4),
    palette.anodizedSteelMat
  );
  bench.position.set(0, 0.675, 0);
  bench.castShadow = true;
  bench.receiveShadow = true;
  root.add(bench);

  const benchShadow = createContactShadow(4.1, 2.0, textures, 0.44);
  root.add(benchShadow);

  // Circuit chamber housing
  const chamberBase = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.45, 2.2),
    palette.darkChassisMat
  );
  chamberBase.position.set(0, 1.57, 0);
  root.add(chamberBase);

  const fuseRig = buildSixPinFuseBlock(palette, false);
  fuseRig.group.position.set(0, 1.88, 0);
  fuseRig.jumper.visible = true;
  fuseRig.jumper.position.y = 2.1;
  root.add(fuseRig.group);

  // Hinged side/top protective hatch
  const hatchPivot = new THREE.Group();
  hatchPivot.position.set(-2.2, 2.1, -1.1);
  const hatchPlate = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.16, 2.2),
    palette.frostedGlassMat
  );
  hatchPlate.position.set(2.2, 0.72, 1.1);
  hatchPivot.add(hatchPlate);
  root.add(hatchPivot);

  // Watchtower power conduit running right
  const wireMat = palette.cyanXrayMat.clone();
  const conduit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 3.8, 12),
    wireMat
  );
  conduit.rotation.z = Math.PI / 2;
  conduit.position.set(4.1, 2.1, 0);
  root.add(conduit);

  // Right-side Watchtower status indicator plinth
  const towerPost = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 3.1, 1.1),
    palette.anodizedSteelMat
  );
  towerPost.position.set(6.0, 1.55, 0);
  towerPost.castShadow = true;
  root.add(towerPost);

  const towerShadow = createContactShadow(0.95, 0.95, textures, 0.36);
  towerShadow.position.set(6.0, 0.022, 0);
  root.add(towerShadow);

  const lampMat = palette.emeraldSafeMat.clone();
  const towerLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 18, 14),
    lampMat
  );
  towerLamp.position.set(6.0, 3.42, 0);
  root.add(towerLamp);

  // Incoming test pulse puck that bounces off the brass jumper
  const pulsePuck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.24, 18),
    palette.crimsonThreatMat
  );
  pulsePuck.position.set(-4.6, 2.25, 0.45);
  root.add(pulsePuck);

  // Left-side origin pad
  const padMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.22, 1.5),
    palette.darkChassisMat
  );
  padMesh.position.set(-4.6, 1.46, 0.45);
  root.add(padMesh);

  const patchPlaque = createWorkshopPlaque(
    '6-PIN BRASS JUMPER BRIDGE',
    'REPLACES 6 COPPER FUSES · LOCKS RX',
    '#e11d48',
    textures,
    2.9,
    0.72
  );
  patchPlaque.position.set(-3.8, 3.65, -2.5);
  root.add(patchPlaque);

  const watchPlaque = createWorkshopPlaque(
    'WATCHTOWER CIRCUIT',
    'SILENCED BY EARLY EXIT RETURN',
    '#10b981',
    textures,
    2.7,
    0.72
  );
  watchPlaque.position.set(4.5, 3.65, -2.5);
  root.add(watchPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 1.9, 0);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(6.0, 2.4, 0);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 4.5, 10.6),
    defaultCameraTarget: new THREE.Vector3(0.4, 1.9, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.0, 0.0),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const mode: AmsiCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateAmsiStep3State(tNorm, mode);

      // Extract 6 copper fuses upward staggered
      fuseRig.fuses.forEach((f, idx) => {
        const localExtract = Math.max(0, Math.min(1, st.fusesExtracted * 1.4 - idx * 0.08));
        f.position.y = 0.36 + localExtract * 1.75;
        f.position.z = -localExtract * 0.65;
        f.rotation.x = localExtract * 0.55;
        f.visible = localExtract < 0.96;
      });

      // Seat brass jumper downward
      fuseRig.jumper.position.y = 2.0 - st.jumperSeated * 2.0;
      fuseRig.jumper.visible = st.jumperSeated > 0.02;

      // Hatch cutaway & relock
      const openAngle = Math.max(st.cutawayLift * 0.85, (1 - st.hatchRelocked) * 0.72);
      hatchPivot.rotation.x = -openAngle;

      // Conduit power fades as jumper shorts circuit
      wireMat.emissiveIntensity = 0.1 + st.wirePower * 0.85;
      wireMat.color.setHex(st.wirePower > 0.4 ? 0x06b6d4 : 0x475569);
      lampMat.emissiveIntensity = 0.25 + (1 - st.wirePower) * 0.65;

      // Incoming contraband pulse bounces harmlessly back off brass jumper
      if (st.bounceProgress > 0.01) {
        const arc =
          st.bounceProgress < 0.5 ? st.bounceProgress * 2 : (1 - st.bounceProgress) * 2;
        pulsePuck.position.x = -4.6 + arc * 3.6;
        pulsePuck.position.y = 2.25 + Math.sin(st.bounceProgress * Math.PI) * 0.55;
        pulsePuck.visible = true;
      } else {
        pulsePuck.position.set(-4.6, 2.25, 0.45);
        pulsePuck.visible = false;
      }

      return {
        glitchIntensity: st.jumperSeated * 0.35,
        magicDustIntensity: 0.2 + st.bounceProgress * 0.4,
        stasisIntensity: (1 - st.wirePower) * 0.45,
        brakeReleaseBoost: st.hatchRelocked * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
