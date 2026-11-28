import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  DNSTUN_STEP_DURATION_SEC,
  evaluateDnstunStep3State,
} from '../choreography';
import {
  buildCoastguardWatchtower,
  buildCoastalHarborWorld,
  buildOffshoreLighthouseAssembly,
  createBrassPlaqueTexture,
  createHarborPbrPalette,
  disposeStepScene,
} from './pbr-harbor-assets';

export function buildDnstunStep3Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHarborPbrPalette(textures, isSoftwareGl);

  // Open Coastal Watchtower Promontory overlooking the bay
  const world = buildCoastalHarborWorld(palette, {
    quayLeftX: -8.2,
    quayRightX: 8.2,
    quayDepth: 5.8,
    includeStreetlamps: false,
    includeCargoProps: false,
    includeHeadlands: true,
  });
  root.add(world.group);

  // Centerpiece: Coastguard Watchtower with Brass Spyglass & Tipping Maritime Balance Scale
  const watchtower = buildCoastguardWatchtower(palette, {
    includeBalanceScale: true,
  });
  watchtower.group.position.set(0, 0.28, -0.65);
  root.add(watchtower.group);

  // Distant 4-Day-Old Offshore Rogue Island silhouette sitting out in the bay behind the right gauge!
  const distantIsland = buildOffshoreLighthouseAssembly(palette);
  distantIsland.group.position.set(2.3, 0, -6.5);
  distantIsland.group.scale.setScalar(0.54);
  distantIsland.beaconBeamA.visible = false;
  distantIsland.beaconBeamB.visible = false;
  root.add(distantIsland.group);

  // Left Plinth: Calm Readable Harbor Names (Emerald Glass Manometer Columns + Readable Address Tags)
  const leftBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 0.26, 2.0),
    palette.graniteCopingMat
  );
  leftBase.position.set(-2.95, 0.41, 0.45);
  leftBase.receiveShadow = true;
  root.add(leftBase);

  const calmLiquids: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const gx = -3.76 + i * 0.54;
    const socket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.23, 0.14, 14),
      palette.brushedBrassMat
    );
    socket.position.set(gx, 0.6, 0.45);
    root.add(socket);

    const glassTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 1.38, 14),
      palette.frostedGlassMat
    );
    glassTube.position.set(gx, 1.34, 0.45);
    root.add(glassTube);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.19, 0.08, 14),
      palette.brushedBrassMat
    );
    cap.position.set(gx, 2.06, 0.45);
    root.add(cap);

    const liq = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 1.0, 12),
      palette.emeraldRpzMat
    );
    liq.position.set(gx, 1.05, 0.45);
    root.add(liq);
    calmLiquids.push(liq);
  }

  // Readable Normal Harbor Mail Tags floating neatly above left emerald baseline without overlap
  const normalTagMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: palette.normalTagTexture,
    roughness: 0.42,
    metalness: 0.05,
  });
  const normalTags: THREE.Mesh[] = [];
  for (let i = 0; i < 2; i++) {
    const tag = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.44, 0.05),
      normalTagMat
    );
    tag.position.set(-3.55 + i * 1.28, 2.52 + i * 0.18, 0.62);
    root.add(tag);
    normalTags.push(tag);
  }

  // Left Brass Plaque (comfortably inside left Director margin)
  const leftPlaqueTex = createBrassPlaqueTexture(
    'NORMAL HARBOR NAMES',
    'ENTROPY ~2.9 · HIGH CACHE HIT',
    '#10B981',
    textures
  );
  const leftPlaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.32, 0.56, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: leftPlaqueTex,
      roughness: 0.36,
      metalness: 0.35,
    })
  );
  leftPlaque.position.set(-2.95, 0.76, 1.62);
  leftPlaque.rotation.x = -0.28;
  root.add(leftPlaque);

  // Right Plinth: Towering Pulsing Crimson Gibberish Columns + Swirling Hex Slips + NOD 4-Day Alarm
  const rightBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.85, 0.26, 2.0),
    palette.graniteCopingMat
  );
  rightBase.position.set(2.95, 0.41, 0.45);
  rightBase.receiveShadow = true;
  root.add(rightBase);

  const spikeLiquids: THREE.Mesh[] = [];
  const spikeCapHeights = [2.45, 2.9, 3.32, 2.98, 2.55];
  for (let i = 0; i < 5; i++) {
    const gx = 1.91 + i * 0.52;
    const h = spikeCapHeights[i];
    const socket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.22, 0.14, 14),
      palette.brushedBrassMat
    );
    socket.position.set(gx, 0.6, 0.45);
    root.add(socket);

    const glassTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.17, 0.17, h, 14),
      palette.frostedGlassMat
    );
    glassTube.position.set(gx, 0.66 + h * 0.5, 0.45);
    root.add(glassTube);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.18, 0.08, 14),
      palette.brushedBrassMat
    );
    cap.position.set(gx, 0.66 + h + 0.04, 0.45);
    root.add(cap);

    const liq = new THREE.Mesh(
      new THREE.CylinderGeometry(0.125, 0.125, 1.0, 12),
      palette.crimsonExfilMat.clone()
    );
    liq.position.set(gx, 1.1, 0.45);
    root.add(liq);
    spikeLiquids.push(liq);
  }

  // Swirling Scrambled Crimson Hex Paper Slips orbiting the towering entropy gauges!
  const hexSlipMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: palette.hexSlipTexture,
    emissive: 0xe11d48,
    emissiveIntensity: 0.35,
    roughness: 0.42,
  });
  const gibberishSlips: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const slip = new THREE.Mesh(
      new THREE.BoxGeometry(0.96, 0.34, 0.04),
      hexSlipMat
    );
    root.add(slip);
    gibberishSlips.push(slip);
  }

  // Right Brass Plaque: GIBBERISH FLOOD · NOD 4 DAYS (100% unclipped inside right Director margin!)
  const rightPlaqueTex = createBrassPlaqueTexture(
    'GIBBERISH FLOOD · NOD 4d',
    'ENTROPY 4.41 · 412 UNIQUE / MIN',
    '#F43F5E',
    textures
  );
  const rightPlaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.45, 0.56, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: rightPlaqueTex,
      roughness: 0.36,
      metalness: 0.35,
    })
  );
  rightPlaque.position.set(2.95, 0.76, 1.62);
  rightPlaque.rotation.x = -0.28;
  root.add(rightPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.95, 3.15, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.85, 4.15, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.5, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.5, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.6, 0.3),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % DNSTUN_STEP_DURATION_SEC) + DNSTUN_STEP_DURATION_SEC) %
        DNSTUN_STEP_DURATION_SEC /
        DNSTUN_STEP_DURATION_SEC;
      const st = evaluateDnstunStep3State(tNorm, cutawayMode);

      // Animated open sea & distant 4-day-old island surf
      palette.waterTexture.offset.set(timeSec * 0.024, timeSec * 0.014);
      world.buoyGroup.position.y = 0.05 + Math.sin(timeSec * 2.1) * 0.06;
      const foamScale = 1 + Math.sin(timeSec * 2.2) * 0.05;
      distantIsland.surfFoamRing.scale.set(foamScale, foamScale, 1);

      // Phase 1: Calm Low Emerald Liquid Columns & Steady Normal Harbor Tags
      calmLiquids.forEach((liq, idx) => {
        const h =
          0.32 +
          st.baselineCalmLevel * (0.42 + (idx % 2) * 0.16) +
          Math.sin(timeSec * 1.8 + idx) * 0.05;
        liq.scale.y = h;
        liq.position.y = 0.66 + h * 0.5;
      });
      normalTags.forEach((tag, idx) => {
        tag.position.y = 2.52 + idx * 0.18 + Math.sin(timeSec * 1.6 + idx) * 0.05;
        tag.rotation.y = Math.sin(timeSec * 0.9 + idx) * 0.1;
      });

      // Phase 2: Towering Crimson Entropy Columns Surge Sky-High + Brass Balance Scale Tips Hard Right!
      spikeLiquids.forEach((liq, idx) => {
        const maxH = spikeCapHeights[idx] - 0.16;
        const h =
          0.38 +
          st.entropySpikeHeight * (maxH - 0.42) +
          Math.sin(timeSec * 4.4 + idx * 1.1) * 0.14 * (0.3 + st.entropySpikeHeight);
        liq.scale.y = Math.max(0.2, Math.min(maxH, h));
        liq.position.y = 0.66 + liq.scale.y * 0.5;
        const m = liq.material as THREE.MeshStandardMaterial;
        m.emissiveIntensity =
          0.65 + st.entropySpikeHeight * 1.2 + Math.abs(Math.sin(timeSec * 5 + idx)) * 0.4;
      });

      // Swirling gibberish slips orbit the crimson cylinders
      gibberishSlips.forEach((slip, idx) => {
        const angle =
          timeSec * (1.1 + st.entropySpikeHeight * 0.8) + (idx / 4) * Math.PI * 2;
        const rad = 1.38 + Math.sin(timeSec * 2 + idx) * 0.12;
        slip.position.set(
          2.95 + Math.cos(angle) * rad,
          1.75 + st.entropySpikeHeight * 1.25 + Math.sin(angle * 2) * 0.22,
          0.45 + Math.sin(angle) * 0.65
        );
        slip.rotation.y = -angle + Math.PI * 0.5;
        slip.visible = st.entropySpikeHeight > 0.05;
      });

      // Tipping Brass Balance Scale tilts heavily toward the right gibberish overload!
      watchtower.balanceBeam.rotation.z =
        -st.entropySpikeHeight * 0.25 -
        Math.sin(timeSec * 3.0) * 0.02 * st.entropySpikeHeight;

      // Brass Tripod Spyglass tracks right toward the 4-day-old offshore island
      watchtower.spyglass.rotation.y = -0.35 - st.nodAlarmFlare * 0.45;

      // Phase 3: Coastguard Watchtower Beacon Flares Pulsing Crimson & Sweeps Alarm Cone!
      const beaconMat = watchtower.beacon.material as THREE.MeshStandardMaterial;
      const alarmActive = st.nodAlarmFlare > 0.12;
      watchtower.beaconSpinRig.visible = alarmActive;
      if (alarmActive) {
        beaconMat.color.setHex(0xf43f5e);
        beaconMat.emissive.setHex(0xe11d48);
        beaconMat.emissiveIntensity =
          1.15 + Math.abs(Math.sin(timeSec * 7.2)) * 1.25;
        watchtower.beaconSpinRig.rotation.y = timeSec * 2.6;
      } else {
        beaconMat.color.setHex(0x38bdf8);
        beaconMat.emissive.setHex(0x0284c7);
        beaconMat.emissiveIntensity = 0.85;
      }

      return {
        glitchIntensity: st.entropySpikeHeight * 0.45 + st.nodAlarmFlare * 0.25,
        magicDustIntensity: 0.24 + st.nodAlarmFlare * 0.55,
        stasisIntensity: st.baselineCalmLevel * 0.22,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
