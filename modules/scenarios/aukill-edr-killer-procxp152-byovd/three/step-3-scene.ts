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
  createMonitorDisplay,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
  type WatchtowerRig,
} from './pbr-reactor-assets';

export function buildAukillStep3Scene(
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
      'STEP #3 · CONTINUOUS IOCTL 0x83350004 KILL LOOP',
      'NT!ZWTERMINATEPROCESS · MSMPENG · FALCON · SENTINEL -> EID 7031'
    )
  );

  // Three Armored Sapphire Security Watchtowers across the left & center turbine deck
  const labels = [
    { title: 'MSMPENG.EXE', sub: 'DEFENDER PPL · PID 2188', x: -4.25 },
    { title: 'CSFALCON.EXE', sub: 'CROWDSTRIKE SENSOR', x: -1.1 },
    { title: 'SENTINELAGENT', sub: 'ENDPOINT TELEMETRY', x: 2.05 },
  ];

  const towers: WatchtowerRig[] = [];
  for (const item of labels) {
    const tw = buildSapphireWatchtower(palette, textures);
    tw.group.position.set(item.x, 0, 0.15);
    const p = createReactorPlaque(
      item.title,
      item.sub,
      '#38bdf8',
      textures,
      2.45,
      0.5
    );
    p.position.set(0, 3.85, -1.35);
    tw.group.add(p);
    towers.push(tw);
    root.add(tw.group);
  }

  // Heavy Industrial Kill-Loop Relay Busbar linking all three watchtower breakers
  const conduitBase = new THREE.Mesh(
    new THREE.BoxGeometry(7.7, 0.24, 0.44),
    palette.darkChassisMat
  );
  conduitBase.position.set(-1.1, 0.18, 1.32);
  root.add(conduitBase);

  const busbar = new THREE.Mesh(
    new THREE.BoxGeometry(7.4, 0.14, 0.22),
    palette.crimsonSurgeMat
  );
  busbar.position.set(-1.1, 0.36, 1.32);
  root.add(busbar);

  // Feeder riser conduits into each watchtower breaker box
  for (const x of [-4.25, -1.1, 2.05]) {
    const feeder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.85, 10),
      palette.crimsonSurgeMat
    );
    feeder.position.set(x, 0.72, 1.05);
    feeder.rotation.x = -0.35;
    root.add(feeder);
  }

  // Traveling amber/crimson IOCTL 0x83350004 pulse carriage
  const pulseSlider = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.32, 0.38),
    palette.amberIndicatorMat
  );
  pulseSlider.position.set(-4.25, 0.4, 1.32);
  root.add(pulseSlider);

  // Dedicated Right-Bay SOC Telemetry Blackout Kiosk (100% unobstructed)
  const kioskStand = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 1.25, 0.75),
    palette.darkChassisMat
  );
  kioskStand.position.set(5.15, 0.625, 0.25);
  kioskStand.rotation.y = -0.28;
  root.add(kioskStand);

  const socMonitor = createMonitorDisplay(
    'SOC DEAD-MAN SWITCH',
    ['EID 7031: CRASH BURST', 'SCM RESTART: KILLED', 'HEARTBEATS: 0 / MIN', 'IOCTL: 0x83350004'],
    '#e11d48',
    textures,
    2.25,
    1.3
  );
  socMonitor.position.set(5.15, 1.92, 0.25);
  socMonitor.rotation.y = -0.28;
  root.add(socMonitor);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.1, 2.1, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.05, 2.1, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.25, 4.9, 11.7),
    defaultCameraTarget: new THREE.Vector3(0.2, 1.9, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(-0.6, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AUKILL_STEP_DURATION_SEC) + AUKILL_STEP_DURATION_SEC) %
          AUKILL_STEP_DURATION_SEC) /
        AUKILL_STEP_DURATION_SEC;
      const s = evaluateAukillStep3State(t, cutawayMode);

      const flips = [s.breakerFlip1, s.breakerFlip2, s.breakerFlip3];
      towers.forEach((tw, idx) => {
        const f = flips[idx];
        tw.breakerLever.rotation.x = f * 1.55;
        tw.orbMat.emissiveIntensity = 0.92 * (1 - f) + 0.04;
        tw.orbMat.color.setHex(f > 0.6 ? 0x1e293b : 0x38bdf8);
        tw.glassMat.emissiveIntensity = 0.48 * (1 - f) + 0.03;
        tw.glassMat.color.setHex(f > 0.6 ? 0x0f172a : 0x38bdf8);
        tw.ledMat.color.setHex(f > 0.5 ? 0xe11d48 : 0x38bdf8);
        tw.ledMat.emissive.setHex(f > 0.5 ? 0xbe123c : 0x0284c7);
        tw.radarHead.rotation.y = elapsedSec * (1.25 * (1 - f));
      });

      const sweep = (s.breakerFlip1 + s.breakerFlip2 + s.breakerFlip3) / 3;
      pulseSlider.position.x = -4.25 + sweep * 6.3;
      palette.crimsonSurgeMat.emissiveIntensity = 0.35 + sweep * 0.95;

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
