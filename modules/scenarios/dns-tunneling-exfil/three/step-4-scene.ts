import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  DNSTUN_STEP_DURATION_SEC,
  evaluateDnstunStep4State,
} from '../choreography';
import {
  animateCarrierPigeon,
  buildCarrierPigeon,
  buildCoastalHarborWorld,
  buildFortressSeawallWithBlockedShip,
  buildHarborDispatchDesk,
  buildOffshoreLighthouseAssembly,
  createBrassPlaqueTexture,
  createHarborPbrPalette,
  disposeStepScene,
} from './pbr-harbor-assets';

export function buildDnstunStep4Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHarborPbrPalette(textures, isSoftwareGl);

  // Open Coastal Harbor Perimeter
  const world = buildCoastalHarborWorld(palette, {
    quayLeftX: -9.5,
    quayRightX: 0.05,
    quayDepth: 6.2,
    includeStreetlamps: true,
    includeCargoProps: true,
    includeHeadlands: true,
  });
  root.add(world.group);

  // Left: Compromised Clerk Desk — enclosed by dropping Emerald Quarantine Canopy in Phase 3!
  const desk = buildHarborDispatchDesk(palette, {
    includeSkylight: false,
    includeClerk: true,
  });
  desk.group.position.set(-3.2, 0.28, 0.2);
  desk.group.scale.setScalar(0.92);
  root.add(desk.group);

  // Center: Crenellated Stone Seawall + Blocked Ship + Rising Emerald Egress Lock Shield (DENY 53/853)!
  const seawall = buildFortressSeawallWithBlockedShip(palette, {
    includeBlockedShip: true,
    height: 2.05,
  });
  seawall.group.position.set(0.0, 0, 0.15);
  root.add(seawall.group);

  // Right: Offshore Lighthouse enveloped by Descending Woven Emerald Harbor Sinkhole Net!
  const lighthouse = buildOffshoreLighthouseAssembly(palette);
  lighthouse.group.position.set(3.05, 0, 0.2);
  lighthouse.sinkholeNet.visible = true;
  lighthouse.sinkholeNet.position.y = 3.65;
  root.add(lighthouse.group);

  // Intercepted Carrier Pigeon hovering & turning back at the Emerald Seawall Shield!
  const blockedPigeon = buildCarrierPigeon(palette, { hasCrimsonScroll: true });
  blockedPigeon.group.position.set(-1.35, 3.25, 0.35);
  root.add(blockedPigeon.group);

  // Brass Harbor Containment Plaque (framed cleanly inside bottom-left margin)
  const plaqueTex = createBrassPlaqueTexture(
    'RPZ SINKHOLE + EGRESS LOCK',
    '10.255.255.53 · DENY DIRECT 53 / 853',
    '#10B981',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.56, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: plaqueTex,
      roughness: 0.36,
      metalness: 0.35,
    })
  );
  plaque.position.set(-2.6, 0.68, 2.45);
  plaque.rotation.x = -0.26;
  root.add(plaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.0, 2.95, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.05, 4.95, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.1, 4.6, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.5, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.6, 0.2),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % DNSTUN_STEP_DURATION_SEC) + DNSTUN_STEP_DURATION_SEC) %
        DNSTUN_STEP_DURATION_SEC /
        DNSTUN_STEP_DURATION_SEC;
      const st = evaluateDnstunStep4State(tNorm, cutawayMode);

      // Animated open sea, buoy, blocked ship & reef surf
      palette.waterTexture.offset.set(timeSec * 0.025, timeSec * 0.015);
      world.buoyGroup.position.y = 0.05 + Math.sin(timeSec * 2.0) * 0.06;
      seawall.blockedShip.position.y = 0.04 + Math.sin(timeSec * 1.7) * 0.05;
      seawall.blockedShip.rotation.z = Math.sin(timeSec * 1.4) * 0.04;
      const foamScale = 1 + Math.sin(timeSec * 2.4) * 0.04;
      lighthouse.surfFoamRing.scale.set(foamScale, foamScale, 1);

      // Phase 1: Woven Emerald Harbor Sinkhole Net lowers over the offshore lighthouse & dims its lantern!
      lighthouse.sinkholeNet.visible = true;
      lighthouse.sinkholeNet.position.y = THREE.MathUtils.lerp(
        3.65,
        0.16,
        st.rpzNetDrop
      );
      lighthouse.sinkholeNet.rotation.y = timeSec * 0.42;

      const lanternMat = lighthouse.lanternCore.material as THREE.MeshStandardMaterial;
      const beamMat = lighthouse.beaconBeamA.material as THREE.MeshBasicMaterial;
      const remainingLantern = Math.max(0.02, 1 - st.rpzNetDrop * 1.15);
      lanternMat.emissiveIntensity = remainingLantern * 1.45;
      beamMat.opacity = remainingLantern * 0.22;
      lighthouse.beaconBeamA.visible = remainingLantern > 0.08;
      lighthouse.beaconBeamB.visible = remainingLantern > 0.08;
      if (remainingLantern > 0.08) {
        lighthouse.fresnelRig.rotation.y = timeSec * 1.2 * remainingLantern;
      }

      // Phase 2: Tall Emerald Armored Egress Shield Wall & Energy Pillars rise along the Stone Seawall!
      const shieldProg = st.seawallShutterRaise;
      seawall.shieldWall.visible = shieldProg > 0.02;
      seawall.shieldBars.visible = shieldProg > 0.02;
      if (shieldProg > 0.02) {
        const sy = Math.max(0.05, shieldProg);
        seawall.shieldWall.scale.y = sy;
        seawall.shieldWall.position.y = 2.05 + 1.5 * sy;
        seawall.shieldBars.scale.y = sy;
      }

      // Carrier pigeon tries to approach seawall, gets blocked & banks back inside!
      const blocked = shieldProg > 0.32;
      if (blocked) {
        blockedPigeon.group.position.set(
          -1.45 - Math.sin(timeSec * 2.1) * 0.35,
          3.15 + Math.sin(timeSec * 3.8) * 0.16,
          0.35 + Math.cos(timeSec * 2.1) * 0.35
        );
        blockedPigeon.group.rotation.set(0, Math.PI * 0.85, 0.08);
      } else {
        blockedPigeon.group.position.set(
          -1.85 + Math.sin(timeSec * 2.4) * 0.55,
          3.25 + Math.sin(timeSec * 3.4) * 0.18,
          0.35
        );
        blockedPigeon.group.rotation.set(0, 0.1, 0.06);
      }
      animateCarrierPigeon(blockedPigeon, timeSec, 11.5, 0.58, 0.5);

      // Phase 3: Emerald Quarantine Glass Canopy lowers over WKSTN-FIN-14 Clerk Desk, halting slicing!
      const qProg = st.workstationQuarantine;
      desk.quarantineCanopy.visible = qProg > 0.02;
      desk.quarantineCanopy.position.y = THREE.MathUtils.lerp(4.8, 0.02, qProg);

      const activeWork = Math.max(0, 1 - qProg * 1.4);
      const chop = Math.sin(timeSec * 4.5) * 0.5 + 0.5;
      desk.guillotineArm.rotation.x = -0.06 - chop * 0.52 * activeWork;
      desk.clerkRightArm.rotation.x = -chop * 0.28 * activeWork;
      desk.cutawayRoof.rotation.x = -st.cutawayOpen * 0.9 * activeWork;
      desk.ledgerSlips.forEach((slip, i) => {
        slip.position.y =
          1.2 +
          (0.22 + i * 0.14) * activeWork +
          Math.sin(timeSec * 2.5 + i) * 0.04 * activeWork;
      });

      return {
        glitchIntensity: Math.max(0, 0.22 - st.rpzNetDrop * 0.2),
        magicDustIntensity: 0.25 + st.rpzNetDrop * 0.5,
        stasisIntensity:
          0.25 + st.seawallShutterRaise * 0.45 + st.workstationQuarantine * 0.3,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
