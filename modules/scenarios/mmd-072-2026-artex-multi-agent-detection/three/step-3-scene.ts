import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  ARTEX_STEP_DURATION_SEC,
  evaluateArtexStep3State,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildDispatchHubEnvironment,
  createContactShadow,
  createDispatchPbrPalette,
  createDispatchPlaque,
  createDispatchTelemetryScreen,
  disposeStepScene,
} from './pbr-dispatch-assets';

export function buildArtexStep3Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createDispatchPbrPalette(textures, isSoftwareGl);

  root.add(
    buildDispatchHubEnvironment(
      palette,
      textures,
      23.6,
      13.6,
      'STEP #3 · B5 WEBSHELL, HOST WORKSPACE & CI/CD / K8S PIVOT',
      'zzartx01.php (?k=x9f3c2b7e) · ProgramData\\artx5v · .claude/.codex · K8s hostPath',
      '#a855f7'
    )
  );

  // LEFT: Loose Floorboard Tile & Basement Relay Hatch (Rule B5 Webshell)
  const hatch = new THREE.Group();
  hatch.position.set(-4.1, 0, 0.65);
  hatch.add(createContactShadow(1.65, 1.25, textures, 0.42));

  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.35, 1.85), palette.slateChassisMat);
  frame.position.y = 0.175;
  hatch.add(frame);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.36, -0.85);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.65), palette.brassMat);
  lid.position.set(0, 0, 0.82);
  lidPivot.add(lid);
  hatch.add(lidPivot);

  const relayCore = new THREE.Group();
  relayCore.position.set(0, 0.45, 0);
  const relayBody = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 0.78), palette.crimsonGlowMat);
  relayCore.add(relayBody);
  const relayAntenna = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.75, 10), palette.brassMat);
  relayAntenna.position.y = 0.72;
  relayCore.add(relayAntenna);
  hatch.add(relayCore);

  const hatchPlaque = createDispatchPlaque('BASEMENT RELAY', 'B5 · zzartx01.php', '#f43f5e', textures, 2.0, 0.44);
  hatchPlaque.position.set(0, 0.2, 1.0);
  hatch.add(hatchPlaque);
  root.add(hatch);

  // CENTER: Utility Closet & Operator Toolkit Cabinet (Sophos artx5v + .claude/.codex)
  const closet = new THREE.Group();
  closet.position.set(0.15, 0, 0.45);
  closet.add(createContactShadow(1.5, 1.15, textures, 0.42));
  const cabBody = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.45, 1.35), palette.indigoEnamelMat);
  cabBody.position.y = 1.225;
  closet.add(cabBody);
  const cabDoor = new THREE.Mesh(new THREE.BoxGeometry(2.05, 2.1, 0.1), palette.steelMat);
  cabDoor.position.set(0, 1.24, 0.7);
  closet.add(cabDoor);
  for (let i = 0; i < 3; i++) {
    const kit = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.36, 0.65), i === 1 ? palette.amberGlowMat : palette.brassMat);
    kit.position.set(0, 0.7 + i * 0.58, 0.05);
    closet.add(kit);
  }
  const cabPlaque = createDispatchPlaque('UTILITY CLOSET', 'artx5v + 8787/5435', '#f59e0b', textures, 2.1, 0.44);
  cabPlaque.position.set(0, 0.36, 0.78);
  closet.add(cabPlaque);
  root.add(closet);

  // RIGHT: Maintenance Crawlspace Tunnel into Workshop Annex (B7-B10 CI/CD + K8s hostPath)
  const annex = new THREE.Group();
  annex.position.set(4.35, 0, 0.45);
  annex.add(createContactShadow(1.65, 1.2, textures, 0.42));
  const tunnel = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 2.1, 18), palette.bronzeMat);
  tunnel.rotation.z = Math.PI / 2;
  tunnel.position.set(-0.75, 1.2, 0);
  annex.add(tunnel);
  const workshop = new THREE.Mesh(new THREE.BoxGeometry(1.95, 2.55, 1.55), palette.slateChassisMat);
  workshop.position.set(0.65, 1.275, 0);
  annex.add(workshop);
  const pivotBeaconMat = palette.violetGlowMat.clone();
  const pivotBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), pivotBeaconMat);
  pivotBeacon.position.set(0.65, 2.95, 0);
  annex.add(pivotBeacon);
  const annexPlaque = createDispatchPlaque('WORKSHOP ANNEX', 'B7-B10 · CI/CD & K8s', '#a855f7', textures, 2.2, 0.44);
  annexPlaque.position.set(0.65, 0.38, 0.84);
  annex.add(annexPlaque);
  root.add(annex);

  // Moving courier capsule sliding through crawlspace
  const capsule = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), palette.crimsonGlowMat);
  capsule.position.set(1.6, 1.2, 0.45);
  root.add(capsule);

  const screen = createDispatchTelemetryScreen(
    'YARA + OSQUERY + AUDITD · B5 & B7-B10',
    [
      'B5: SQL INTO OUTFILE zzartx01.php (### ARTX-AGENT)',
      'WIN: C:\\ProgramData\\artx5v\\i402_enum.ps1 (MARKER123)',
      'OPS: Ports 8787/8790/8890/5435 + .claude/.codex/.qwen',
      'B7-B10: sink-* Runner + K8s hostPath / nsenter Escape',
    ],
    '#a855f7',
    textures,
    4.6,
    1.85
  );
  screen.position.set(0.15, 4.4, -6.35);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.15, 2.1, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.35, 2.1, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.85, 15.6),
    defaultCameraTarget: new THREE.Vector3(0.1, 2.0, 0.4),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.15, 2.0, 0.45),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % ARTEX_STEP_DURATION_SEC) + ARTEX_STEP_DURATION_SEC) %
          ARTEX_STEP_DURATION_SEC) /
        ARTEX_STEP_DURATION_SEC;
      const mode: ArtexCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateArtexStep3State(tNorm, mode);

      lidPivot.rotation.x = -st.hatchOpenProgress * 1.55;
      relayCore.position.y = 0.4 + st.relayDropProgress * 1.25 + Math.sin(timeSec * 3.1) * 0.06;
      relayCore.rotation.y = timeSec * 1.3;

      cabDoor.rotation.y = -st.cutawayOpen * 1.32;

      capsule.position.x = 1.6 + st.crawlspacePivotProgress * 3.1;
      capsule.position.y = 1.2 + Math.sin(timeSec * 5) * 0.06;
      pivotBeacon.rotation.y = timeSec * 2.2;
      pivotBeaconMat.emissiveIntensity = 0.35 + st.crawlspacePivotProgress * 1.1;

      return {
        glitchIntensity: st.relayDropProgress * 0.24,
        magicDustIntensity: 0.2 + st.crawlspacePivotProgress * 0.32,
        stasisIntensity: 0.12,
        brakeReleaseBoost: st.hatchOpenProgress * 0.22,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
