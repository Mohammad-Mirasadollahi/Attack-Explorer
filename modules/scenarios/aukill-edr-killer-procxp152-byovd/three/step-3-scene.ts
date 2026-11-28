import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AUKILL_STEP_DURATION_SEC,
  evaluateAukillStep3State,
} from '../choreography';
import {
  buildReactorEnvironment,
  buildSapphireWatchtower,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
  type WatchtowerRig,
} from './pbr-reactor-assets';

export function buildAukillStep3Scene(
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
      'STEP #3 · IOCTL 0x83350004 EDR KILL LOOP',
      'MSMPENG · FALCON · SENTINELONE -> EID 7031'
    )
  );

  // Three Sapphire Security Watchtowers across the turbine deck
  const labels = [
    { title: 'MSMPENG.EXE', sub: 'DEFENDER PPL · PID 2188', x: -3.4 },
    { title: 'CSFALCON.EXE', sub: 'CROWDSTRIKE SENSOR', x: 0 },
    { title: 'SENTINELAGENT', sub: 'ENDPOINT TELEMETRY', x: 3.4 },
  ];

  const towers: WatchtowerRig[] = [];
  for (const item of labels) {
    const tw = buildSapphireWatchtower(palette, textures);
    tw.group.position.set(item.x, 0, 0.2);
    const p = createReactorPlaque(item.title, item.sub, '#38bdf8', textures, 2.35, 0.5);
    p.position.set(0, 3.6, -1.4);
    tw.group.add(p);
    towers.push(tw);
    root.add(tw.group);
  }

  // Crimson Continuous Kill-Loop Relay Busbar connecting all three breakers
  const busbar = new THREE.Mesh(
    new THREE.BoxGeometry(8.4, 0.22, 0.28),
    palette.crimsonSurgeMat
  );
  busbar.position.set(0, 0.42, 1.18);
  root.add(busbar);

  const pulseSlider = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.36, 0.42),
    palette.amberIndicatorMat
  );
  pulseSlider.position.set(-3.4, 0.42, 1.18);
  root.add(pulseSlider);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 2.0, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.4, 2.0, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.7, 10.8),
    defaultCameraTarget: new THREE.Vector3(0, 1.9, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AUKILL_STEP_DURATION_SEC) + AUKILL_STEP_DURATION_SEC) %
          AUKILL_STEP_DURATION_SEC) /
        AUKILL_STEP_DURATION_SEC;
      const s = evaluateAukillStep3State(t, cutawayMode);

      const flips = [s.breakerFlip1, s.breakerFlip2, s.breakerFlip3];
      towers.forEach((tw, idx) => {
        const f = flips[idx];
        tw.breakerLever.rotation.x = f * 1.5;
        tw.orbMat.emissiveIntensity = 0.85 * (1 - f) + 0.04;
        tw.orbMat.color.setHex(f > 0.65 ? 0x1e293b : 0x38bdf8);
      });

      const sweep = (s.breakerFlip1 + s.breakerFlip2 + s.breakerFlip3) / 3;
      pulseSlider.position.x = -3.4 + sweep * 6.8;
      palette.crimsonSurgeMat.emissiveIntensity = 0.35 + sweep * 0.9;

      return {
        glitchIntensity: sweep * 0.42,
        magicDustIntensity: 0.2 + sweep * 0.36,
        stasisIntensity: s.cutawayOpen * 0.25,
        brakeReleaseBoost: sweep * 0.34,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
