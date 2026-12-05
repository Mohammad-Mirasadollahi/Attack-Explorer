import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  ARTEX_STEP_DURATION_SEC,
  evaluateArtexStep3State,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildBasementRelayHatch,
  buildDirectionalBeamRig,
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

  // LEFT: Recessed Floorboard Hatch & Marked Crimson Relay (Rule B5 zzartx01.php)
  const hatch = buildBasementRelayHatch(palette, textures);
  hatch.group.position.set(-4.2, 0, 0.65);
  root.add(hatch.group);

  // CENTER: Hollow Cutaway Utility Closet with Left-Hinged Door & Labeled Staging Kits
  const closet = new THREE.Group();
  closet.position.set(0.05, 0, 0.45);
  closet.add(createContactShadow(1.55, 1.15, textures, 0.42));

  // Hollow cabinet shell so opening the left-hinged door cleanly exposes interior shelves!
  const cabBack = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.45, 0.16), palette.indigoEnamelMat);
  cabBack.position.set(0, 1.225, -0.6);
  closet.add(cabBack);
  [-1.1, 1.1].forEach((sx) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.45, 1.36), palette.indigoEnamelMat);
    wall.position.set(sx, 1.225, 0);
    closet.add(wall);
  });
  const cabTop = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.14, 1.44), palette.brassMat);
  cabTop.position.set(0, 2.5, 0);
  closet.add(cabTop);
  const cabFloor = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.24, 1.36), palette.slateChassisMat);
  cabFloor.position.set(0, 0.12, 0);
  closet.add(cabFloor);

  // 3 illuminated internal shelves holding labeled numbered staging toolkits
  const kitSpecs = [
    { label: 'ProgramData\\artx5v', sub: 'i402_enum.ps1', hex: '#f59e0b', mat: palette.amberGlowMat },
    { label: 'MARKER123 / ARTX123', sub: 'C:\\Windows\\Temp', hex: '#f43f5e', mat: palette.crimsonGlowMat },
    { label: '.claude / .codex', sub: 'Ports 8787 / 5435', hex: '#38bdf8', mat: palette.skyGlowMat },
  ];
  kitSpecs.forEach((spec, i) => {
    const shelfY = 0.56 + i * 0.62;
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.06, 1.16), palette.slateChassisMat);
    shelf.position.set(0, shelfY, -0.02);
    closet.add(shelf);
    const kit = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.36, 0.72), i === 0 ? palette.brassMat : palette.bronzeMat);
    kit.position.set(0, shelfY + 0.21, 0.04);
    closet.add(kit);
    const badge = createDispatchPlaque(spec.label, spec.sub, spec.hex, textures, 1.42, 0.28);
    badge.position.set(0, shelfY + 0.21, 0.415);
    closet.add(badge);
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), spec.mat);
    led.position.set(0.84, shelfY + 0.22, 0.32);
    closet.add(led);
  });

  // Left-hinged steel closet door (pivots cleanly outward without clipping!)
  const cabDoorPivot = new THREE.Group();
  cabDoorPivot.position.set(-1.02, 1.32, 0.68);
  const cabDoor = new THREE.Mesh(new THREE.BoxGeometry(2.04, 2.08, 0.08), palette.steelMat);
  cabDoor.position.set(1.02, 0, 0);
  cabDoorPivot.add(cabDoor);
  const doorHandle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.1), palette.brassMat);
  doorHandle.position.set(1.88, 0, 0.06);
  cabDoorPivot.add(doorHandle);
  const doorPlaque = createDispatchPlaque('UTILITY CLOSET', 'artx5v + 8787/5435', '#f59e0b', textures, 1.72, 0.4);
  doorPlaque.position.set(1.02, -0.58, 0.05);
  cabDoorPivot.add(doorPlaque);
  closet.add(cabDoorPivot);
  root.add(closet);

  // RIGHT: Transparent Ribbed Bronze Maintenance Crawlspace Tunnel -> Workshop Annex (B7-B10)
  const annex = new THREE.Group();
  annex.position.set(4.55, 0, 0.45);
  annex.add(createContactShadow(1.85, 1.25, textures, 0.42));

  // Translucent glass-walled crawlspace tube with bronze circular flange rings so moving capsule stays 100% visible!
  const tunnelGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.66, 0.66, 2.55, 20, 1, true),
    palette.glassMat
  );
  tunnelGlass.rotation.z = Math.PI / 2;
  tunnelGlass.position.set(-1.95, 1.22, 0);
  annex.add(tunnelGlass);

  // Interior brass guide track inside the crawlspace
  const ductRail = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.07, 0.28), palette.brassMat);
  ductRail.position.set(-1.95, 0.82, 0);
  annex.add(ductRail);

  [-3.15, -2.35, -1.55, -0.75].forEach((fx) => {
    const flange = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.055, 10, 24), palette.bronzeMat);
    flange.rotation.y = Math.PI / 2;
    flange.position.set(fx, 1.22, 0);
    annex.add(flange);
  });

  // Factory Workshop Annex (CI/CD sink-* Runner + K8s hostPath Pod)
  const workshop = new THREE.Mesh(new THREE.BoxGeometry(2.25, 2.6, 1.65), palette.slateChassisMat);
  workshop.position.set(0.45, 1.3, 0);
  annex.add(workshop);
  const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.14, 1.76), palette.brassMat);
  roofTrim.position.set(0.45, 2.65, 0);
  annex.add(roofTrim);

  // Embedded Kubernetes pod cage & CI/CD runner rack on front face of workshop annex
  const k8sPod = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.84, 0.24), palette.indigoEnamelMat);
  k8sPod.position.set(-0.08, 1.68, 0.84);
  annex.add(k8sPod);
  const runnerRack = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.84, 0.24), palette.bronzeMat);
  runnerRack.position.set(0.92, 1.68, 0.84);
  annex.add(runnerRack);

  const pivotBeaconMat = palette.violetGlowMat.clone();
  const pivotBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), pivotBeaconMat);
  pivotBeacon.position.set(0.45, 3.16, 0);
  annex.add(pivotBeacon);
  const beaconHalo = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.036, 8, 22), palette.violetGlowMat);
  beaconHalo.rotation.x = Math.PI / 2;
  beaconHalo.position.set(0.45, 3.16, 0);
  annex.add(beaconHalo);

  const annexPlaque = createDispatchPlaque('WORKSHOP ANNEX', 'B7-B10 · CI/CD & K8s', '#a855f7', textures, 2.15, 0.44);
  annexPlaque.position.set(0.45, 0.42, 0.86);
  annex.add(annexPlaque);
  root.add(annex);

  // Moving courier capsule (brass nosecone + crimson payload core) sliding visibly through transparent crawlspace
  const capsule = new THREE.Group();
  capsule.position.set(1.35, 1.22, 0.45);
  const capBody = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.46, 14), palette.crimsonGlowMat);
  capBody.rotation.z = Math.PI / 2;
  capsule.add(capBody);
  const capNose = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.24, 14), palette.brassMat);
  capNose.rotation.z = -Math.PI / 2;
  capNose.position.x = 0.34;
  capsule.add(capNose);
  root.add(capsule);

  // Directional beams linking Hatch -> Utility Closet -> Crawlspace -> Workshop Annex
  const beamHatchToCloset = buildDirectionalBeamRig(
    new THREE.Vector3(-3.05, 1.45, 0.6),
    new THREE.Vector3(-1.25, 1.5, 0.48),
    0xf43f5e,
    3,
    0.042
  );
  root.add(beamHatchToCloset.group);

  const beamDuct = buildDirectionalBeamRig(
    new THREE.Vector3(1.35, 1.22, 0.45),
    new THREE.Vector3(3.75, 1.22, 0.45),
    0xa855f7,
    4,
    0.036
  );
  root.add(beamDuct.group);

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
    4.8,
    1.9
  );
  screen.position.set(0.15, 4.4, -6.35);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-4.5, 2.0, 0.7);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.2, 2.25, 0.45);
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

      // Phase 1: Rear-hinged floorboard hatch lifts cleanly & crimson relay rises
      hatch.lidPivot.rotation.x = -st.hatchOpenProgress * 1.55;
      hatch.relayCore.position.y = 0.4 + st.relayDropProgress * 1.2 + Math.sin(timeSec * 3.1) * 0.05;
      hatch.ledMat.emissiveIntensity = 0.4 + st.relayDropProgress * 1.1;

      // Phase 2: Left-hinged steel closet door swings cleanly open exposing 3 labeled staging kits
      cabDoorPivot.rotation.y = -st.cutawayOpen * 1.55;

      // Phase 3: Courier capsule races visibly through transparent crawlspace into Workshop Annex
      capsule.position.x = 1.45 + st.crawlspacePivotProgress * 2.3;
      capsule.position.y = 1.22 + Math.sin(timeSec * 5) * 0.04;
      pivotBeacon.rotation.y = timeSec * 2.2;
      beaconHalo.rotation.z = timeSec * 1.5;
      pivotBeaconMat.emissiveIntensity = 0.35 + st.crawlspacePivotProgress * 1.2;

      beamHatchToCloset.update(timeSec, 0.25 + st.relayDropProgress * 0.75, 0.72);
      beamDuct.update(timeSec, 0.2 + st.crawlspacePivotProgress * 0.8, 0.92);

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
