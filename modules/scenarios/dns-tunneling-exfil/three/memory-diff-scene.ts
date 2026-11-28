import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  DNSTUN_STEP_DURATION_SEC,
  evaluateDnstunMemoryDiffState,
} from '../choreography';
import {
  buildCoastalHarborWorld,
  buildHarborDispatchDesk,
  buildOffshoreLighthouseAssembly,
  createBrassPlaqueTexture,
  createHarborPbrPalette,
  disposeStepScene,
} from './pbr-harbor-assets';

export function buildDnstunMemoryDiffScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHarborPbrPalette(textures, isSoftwareGl);

  // Split Open-Harbor Forensic Diorama (stone quay on left, open sea on right)
  const world = buildCoastalHarborWorld(palette, {
    quayLeftX: -9.5,
    quayRightX: 0.0,
    quayDepth: 6.2,
    includeStreetlamps: false,
    includeCargoProps: true,
    includeHeadlands: true,
  });
  root.add(world.group);

  // Left Station: Live In-Memory Scrambled Hex Staging Buffer & Zero-TTL Dnscache Churn (0x1D840100000)
  const leftDesk = buildHarborDispatchDesk(palette, {
    includeSkylight: false,
    includeClerk: true,
  });
  leftDesk.group.position.set(-3.2, 0.28, 0.2);
  leftDesk.group.scale.setScalar(1.0);
  root.add(leftDesk.group);

  // 4 Orbiting TTL=0 Crimson/Amber Dnscache Envelope Slips swirling over the left staging desk!
  const churnSlipMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: palette.hexSlipTexture,
    emissive: 0xe11d48,
    emissiveIntensity: 0.45,
    roughness: 0.38,
  });
  const churnEnvelopes: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const env = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.34, 0.04),
      churnSlipMat
    );
    root.add(env);
    churnEnvelopes.push(env);
  }

  // Left Brass Forensic Plaque
  const leftPlaqueTex = createBrassPlaqueTexture(
    '0x1D840100000 · LIVE BUFFER',
    '56-CHAR HEX SLIPS + TTL=0 CHURN',
    '#F43F5E',
    textures
  );
  const leftPlaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.58, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: leftPlaqueTex,
      roughness: 0.36,
      metalness: 0.35,
    })
  );
  leftPlaque.position.set(-3.0, 0.68, 2.55);
  leftPlaque.rotation.x = -0.26;
  root.add(leftPlaque);

  // Right Station: Hardened RPZ Sinkhole State — Emerald-Netted Dark Offshore Lighthouse (0x1D840220000)
  const rightLighthouse = buildOffshoreLighthouseAssembly(palette);
  rightLighthouse.group.position.set(3.2, 0, 0.2);
  rightLighthouse.sinkholeNet.visible = true;
  rightLighthouse.sinkholeNet.position.y = 0.16;
  rightLighthouse.beaconBeamA.visible = false;
  rightLighthouse.beaconBeamB.visible = false;
  (
    rightLighthouse.lanternCore.material as THREE.MeshStandardMaterial
  ).emissiveIntensity = 0.05;
  root.add(rightLighthouse.group);

  // Right Brass Forensic Plaque mounted in the foreground water
  const rightPlaqueTex = createBrassPlaqueTexture(
    '0x1D840220000 · RPZ SEALED',
    'SINKHOLE 10.255.255.53 · PORT 53 DENY',
    '#10B981',
    textures
  );
  const rightPlaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.58, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: rightPlaqueTex,
      roughness: 0.36,
      metalness: 0.35,
    })
  );
  rightPlaque.position.set(3.0, 0.68, 2.55);
  rightPlaque.rotation.x = -0.26;
  root.add(rightPlaque);

  // Overhead Twin-Rail Steel & Brass Forensic Audit Gantry Spanning Both Stations
  for (const gx of [-4.75, 4.75]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.11, 5.45, 10),
      palette.wroughtIronMat
    );
    leg.position.set(gx, 2.72, -1.65);
    root.add(leg);
  }
  const gantryRail = new THREE.Mesh(
    new THREE.BoxGeometry(9.8, 0.18, 0.24),
    palette.galvanizedSteelMat
  );
  gantryRail.position.set(0, 5.42, -1.65);
  root.add(gantryRail);

  const gantryFrontRail = new THREE.Mesh(
    new THREE.BoxGeometry(9.8, 0.1, 0.1),
    palette.brushedBrassMat
  );
  gantryFrontRail.position.set(0, 5.38, 0.25);
  root.add(gantryFrontRail);

  // Sliding Sky-Blue Forensic Scan Curtain (strictly centered at x = 0 when forensicBeamSweep === 0!)
  const scanCarriage = new THREE.Group();
  scanCarriage.position.set(0, 0, 0.2);

  const carriageHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.28, 2.25),
    palette.brushedBrassMat
  );
  carriageHead.position.set(0, 5.35, -0.7);
  scanCarriage.add(carriageHead);

  const scanBeamMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 1.35,
    transparent: true,
    opacity: 0.32,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const scanCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 5.05),
    scanBeamMat
  );
  scanCurtain.rotation.y = Math.PI / 2;
  scanCurtain.position.set(0, 2.75, 0);
  scanCarriage.add(scanCurtain);

  const scanSpine = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 5.15, 8),
    palette.skySensorMat
  );
  scanSpine.position.set(0, 2.75, 0);
  scanCarriage.add(scanSpine);

  const scanFloorGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.05, 4.4),
    palette.skySensorMat
  );
  scanFloorGlow.position.set(0, 0.34, 0);
  scanCarriage.add(scanFloorGlow);

  root.add(scanCarriage);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.2, 3.35, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.2, 4.95, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.2, 15.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.55, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.6, 0.2),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % DNSTUN_STEP_DURATION_SEC) + DNSTUN_STEP_DURATION_SEC) %
        DNSTUN_STEP_DURATION_SEC /
        DNSTUN_STEP_DURATION_SEC;
      const st = evaluateDnstunMemoryDiffState(tNorm, cutawayMode);

      // Animated open sea & reef surf
      palette.waterTexture.offset.set(timeSec * 0.025, timeSec * 0.015);
      world.buoyGroup.position.y = 0.05 + Math.sin(timeSec * 2.0) * 0.06;
      const foamScale = 1 + Math.sin(timeSec * 2.4) * 0.045;
      rightLighthouse.surfFoamRing.scale.set(foamScale, foamScale, 1);

      // Left Staging Desk: Open cutaway hood, active clerk slicing hex slips & orbiting TTL=0 Dnscache envelopes
      leftDesk.cutawayRoof.rotation.x = -st.cutawayOpen * 1.18;
      const chop = Math.sin(timeSec * 4.4) * 0.5 + 0.5;
      leftDesk.guillotineArm.rotation.x = -0.06 - chop * 0.52;
      leftDesk.clerkRightArm.rotation.x = -chop * 0.28;
      leftDesk.ledgerSlips.forEach((slip, i) => {
        slip.position.y =
          1.28 +
          st.stagingChurnPulse * (0.38 + i * 0.22) +
          Math.sin(timeSec * 3.4 + i) * 0.08;
      });

      churnEnvelopes.forEach((env, i) => {
        const a = timeSec * 1.55 + (i / 4) * Math.PI * 2;
        env.position.set(
          -3.55 + Math.cos(a) * 1.68,
          2.65 + Math.sin(a * 2 + i) * 0.28,
          0.2 + Math.sin(a) * 0.85
        );
        env.rotation.y = -a + Math.PI * 0.5;
      });

      // Forensic Scan Beam: strictly centered at x = 0 at t = 0 (forensicBeamSweep === 0), sweeps smoothly across both stations
      const sweepX =
        st.forensicBeamSweep <= 0.001
          ? 0
          : Math.sin(st.forensicBeamSweep * Math.PI * 2) * 3.85;
      scanCarriage.position.x = sweepX;
      scanBeamMat.opacity = 0.24 + st.forensicBeamSweep * 0.24;

      // Right RPZ Sinkhole State: Rotating woven emerald harbor net keeps offshore lighthouse permanently dark
      rightLighthouse.sinkholeNet.rotation.y = timeSec * 0.48;
      const glowPulse = 0.85 + st.rpzSinkholeGlow * 0.75;
      palette.emeraldRpzMat.emissiveIntensity = glowPulse;

      return {
        glitchIntensity: st.stagingChurnPulse * 0.34,
        magicDustIntensity: 0.26 + st.forensicBeamSweep * 0.45,
        stasisIntensity: 0.35 + st.rpzSinkholeGlow * 0.55,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
