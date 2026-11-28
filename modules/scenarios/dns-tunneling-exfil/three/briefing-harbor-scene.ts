import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  DNSTUN_BRIEFING_DURATION_SEC,
  evaluateDnsTunnelChoreography,
} from '../choreography';
import {
  animateCarrierPigeon,
  buildCarrierPigeon,
  buildCoastalHarborWorld,
  buildFortressSeawallWithBlockedShip,
  buildHarborDispatchDesk,
  buildOffshoreLighthouseAssembly,
  buildPostmasterTower,
  createBrassPlaqueTexture,
  createHarborPbrPalette,
  disposeStepScene,
  type CarrierPigeonAssembly,
} from './pbr-harbor-assets';

function evaluatePigeonArc(
  u: number,
  outPos: THREE.Vector3,
  outTan: THREE.Vector3
): void {
  const clamped = Math.max(0, Math.min(1, u));
  // Smooth multi-stage flight: Desk (-4.6) -> Postmaster (-0.5) -> Over Seawall (2.0) -> Lighthouse (4.6)
  const x = -4.55 + clamped * 9.15;
  const arcOverWall = Math.sin(clamped * Math.PI) * 2.85;
  const postmasterDip = Math.exp(-Math.pow((clamped - 0.42) / 0.14, 2)) * 0.42;
  const y = 1.85 + arcOverWall - postmasterDip + clamped * 1.35;
  const z = 0.35 + Math.sin(clamped * Math.PI * 2) * 0.45;
  outPos.set(x, y, z);

  const du = 0.01;
  const u2 = Math.min(1, clamped + du);
  const x2 = -4.55 + u2 * 9.15;
  const y2 =
    1.85 +
    Math.sin(u2 * Math.PI) * 2.85 -
    Math.exp(-Math.pow((u2 - 0.42) / 0.14, 2)) * 0.42 +
    u2 * 1.35;
  const z2 = 0.35 + Math.sin(u2 * Math.PI * 2) * 0.45;
  outTan.set(x2 - x, y2 - y, z2 - z).normalize();
}

export function buildDnsTunnelBriefingPbrScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHarborPbrPalette(textures, isSoftwareGl);

  // Open Coastal Ocean, Quay Pier, Mooring Bollards, Crates, Streetlamps & Distant Headlands
  const world = buildCoastalHarborWorld(palette, {
    quayLeftX: -9.8,
    quayRightX: 1.85,
    quayDepth: 6.4,
    includeStreetlamps: true,
    includeCargoProps: true,
    includeHeadlands: true,
  });
  root.add(world.group);

  // Left Station: Compromised Harbor Clerk Dispatch Desk + Blue Skylight Lens (Sysmon EID 22)
  const desk = buildHarborDispatchDesk(palette, {
    includeSkylight: true,
    includeClerk: true,
  });
  desk.group.position.set(-4.65, 0.28, 0.25);
  root.add(desk.group);

  // Center-Left Station: Central Harbor Postmaster Dovecote Tower (DNS-INT-01)
  const postmaster = buildPostmasterTower(palette);
  postmaster.group.position.set(-0.45, 0.28, -0.35);
  root.add(postmaster.group);

  // Seawall Perimeter: Crenellated Stone Seawall + Barred Iron Portcullis + Blocked Cargo Ship
  const seawall = buildFortressSeawallWithBlockedShip(palette, {
    includeBlockedShip: true,
    height: 2.05,
  });
  seawall.group.position.set(1.85, 0, 0.1);
  root.add(seawall.group);

  // Right Station (Offshore Reef): Striped Coastal Lighthouse + Fresnel Light Cones + Woven Emerald Net
  const lighthouse = buildOffshoreLighthouseAssembly(palette);
  lighthouse.group.position.set(4.65, 0, 0.25);
  root.add(lighthouse.group);

  // Subtle Engraved Brass Harbor Waypoint Plaques on Quay Front Edge
  const plaqueConfigs: [number, string, string, string][] = [
    [-4.65, 'HARBOR DESK', 'WKSTN-FIN-14 · EID 22', '#F59E0B'],
    [-0.45, 'POSTMASTER', 'DNS-INT-01 RELAY', '#38BDF8'],
  ];
  for (const [px, title, sub, accent] of plaqueConfigs) {
    const tex = createBrassPlaqueTexture(title, sub, accent, textures);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.52, 0.07),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: tex,
        roughness: 0.36,
        metalness: 0.35,
      })
    );
    board.position.set(px, 0.66, 2.95);
    board.rotation.x = -0.28;
    root.add(board);
  }

  // Flock of 3 Sculpted Flapping Carrier Pigeons flying staggered relay arcs over the seawall
  const pigeons: CarrierPigeonAssembly[] = [];
  for (let i = 0; i < 3; i++) {
    const bird = buildCarrierPigeon(palette, { hasCrimsonScroll: true });
    bird.group.scale.setScalar(i === 0 ? 1.05 : 0.88);
    bird.group.position.set(-4.0, 1.85, 0.35);
    root.add(bird.group);
    pigeons.push(bird);
  }

  // Subtle dashed flight-arc guide beads faintly visible during active relay
  const arcGuideGroup = new THREE.Group();
  const guideDotGeo = new THREE.SphereGeometry(0.045, 8, 8);
  const guideDotMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.42,
  });
  const tmpPos = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();
  for (let i = 1; i < 16; i++) {
    evaluatePigeonArc(i / 16, tmpPos, tmpTan);
    const dot = new THREE.Mesh(guideDotGeo, guideDotMat);
    dot.position.copy(tmpPos);
    arcGuideGroup.add(dot);
  }
  root.add(arcGuideGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-4.65, 3.15, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.5, 4.95, 0.25);
  root.add(secondaryAnchor);

  const beaconColor = new THREE.Color();
  const pigeonPos = new THREE.Vector3();
  const pigeonTan = new THREE.Vector3();

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.2, 16.4),
    defaultCameraTarget: new THREE.Vector3(0.1, 2.55, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.1, 2.6, 0.0),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const elapsed =
        ((timeSec % DNSTUN_BRIEFING_DURATION_SEC) +
          DNSTUN_BRIEFING_DURATION_SEC) %
        DNSTUN_BRIEFING_DURATION_SEC;
      const st = evaluateDnsTunnelChoreography(elapsed);

      // Animate ocean swells, buoy, surf foam, weathervane & blocked cargo ship bobbing
      palette.waterTexture.offset.set(timeSec * 0.025, timeSec * 0.015);
      world.buoyGroup.position.y = 0.05 + Math.sin(timeSec * 2.1) * 0.06;
      world.buoyGroup.rotation.z = Math.sin(timeSec * 1.6) * 0.1;

      seawall.blockedShip.position.y = 0.04 + Math.sin(timeSec * 1.8) * 0.05;
      seawall.blockedShip.rotation.z = Math.sin(timeSec * 1.4 + 0.5) * 0.04;

      const surfPulse = 1 + Math.sin(timeSec * 2.4) * 0.04;
      lighthouse.surfFoamRing.scale.set(surfPulse, surfPulse, 1);
      postmaster.weathervane.rotation.y = Math.sin(timeSec * 0.9) * 0.65;

      // Desk cutaway hood (honors OPEN/SEALED override cleanly)
      const hoodOpen =
        cutawayMode === 'OPEN'
          ? 1
          : cutawayMode === 'SEALED'
            ? 0
            : st.deskCutawayOpen;
      desk.cutawayRoof.rotation.x = -hoodOpen * 1.18;

      // Act 1-3: Rogue clerk slices ledger & lifts crimson hex slips
      const clerkActive = st.egressLocked ? 0 : 1;
      const chopPhase = Math.sin(timeSec * 4.4) * 0.5 + 0.5;
      desk.guillotineArm.rotation.x =
        -0.08 - chopPhase * 0.58 * clerkActive * Math.max(0.25, st.sliceProgress);
      desk.clerkRightArm.rotation.x = -chopPhase * 0.32 * clerkActive;
      desk.clerkHead.rotation.y = Math.sin(timeSec * 1.2) * 0.22 * clerkActive;

      desk.ledgerSlips.forEach((slip, i) => {
        const lift = st.sliceProgress * (0.36 + i * 0.24) * (1 - (st.egressLocked ? 0.6 : 0));
        slip.position.y =
          1.2 + lift + Math.sin(timeSec * 3.1 + i * 1.3) * 0.06 * clerkActive;
        slip.rotation.z = Math.sin(timeSec * 2.0 + i) * 0.09 * clerkActive;
      });

      // Act 2+: Cobalt-Blue Sysmon EID 22 Skylight Inspection Lens Beam & Reticle
      const lensActive = st.deskCutawayOpen > 0.12 || cutawayMode === 'OPEN';
      desk.skylightBeam.visible = lensActive;
      desk.reticleRing.visible = lensActive;
      if (lensActive) {
        desk.skylightIris.rotation.y = timeSec * 0.9;
        desk.reticleRing.rotation.z = -timeSec * 1.1;
        const bm = desk.skylightBeam.material as THREE.MeshBasicMaterial;
        bm.opacity = 0.12 + Math.max(st.deskCutawayOpen, 0.35) * 0.18;
      }

      // Postmaster recursive sorting carousel spins briskly whenever pigeons route through
      const wheelSpeed = st.egressLocked ? 0.2 : 1.8 + st.pigeonFlightProgress * 2.6;
      postmaster.sortingWheel.rotation.z -= wheelSpeed * 0.016;
      postmaster.auditRing.visible = st.entropyAlarmIntensity > 0.18;
      postmaster.auditRing.rotation.z = timeSec * 1.4;

      // Staggered Carrier-Pigeon Flock arcing over the stone seawall!
      const showFlight = st.pigeonFlightProgress > 0.02 && !st.egressLocked;
      arcGuideGroup.visible = showFlight;
      pigeons.forEach((bird, idx) => {
        if (!showFlight && idx > 0) {
          bird.group.visible = false;
          return;
        }
        bird.group.visible = true;
        if (st.pigeonFlightProgress <= 0.02) {
          // Lead pigeon perched beside the clerk's dispatch basket waiting for its slip
          bird.group.position.set(-3.88, 1.86, -0.08);
          bird.group.rotation.set(0, -0.35, 0);
          animateCarrierPigeon(bird, timeSec, 3.2, 0.12, idx);
        } else if (st.egressLocked) {
          // Turned back inside the harbor wall once emerald net & seawall shield seal egress
          bird.group.position.set(-1.3, 3.0 + Math.sin(timeSec * 3.5) * 0.14, 0.6);
          bird.group.rotation.set(0, Math.PI * 0.85, 0);
          animateCarrierPigeon(bird, timeSec, 9.0, 0.52, idx);
        } else {
          const offset = idx * 0.28;
          const u = ((st.pigeonFlightProgress * 1.35 + offset) % 1.0);
          evaluatePigeonArc(u, pigeonPos, pigeonTan);
          bird.group.position.copy(pigeonPos);
          bird.group.position.z += (idx - 1) * 0.32;
          const pitch = Math.atan2(pigeonTan.y, Math.hypot(pigeonTan.x, pigeonTan.z));
          const yaw = Math.atan2(-pigeonTan.z, pigeonTan.x);
          bird.group.rotation.set(0, yaw, pitch * 0.55);
          animateCarrierPigeon(bird, timeSec, 12.5, 0.64, idx * 1.7);
        }
      });

      // Offshore Lighthouse Rotating Fresnel Lens & Sweeping Golden Light Cones
      const lanternMat = lighthouse.lanternCore.material as THREE.MeshStandardMaterial;
      const beamMat = lighthouse.beaconBeamA.material as THREE.MeshBasicMaterial;
      const beamStrength = st.egressLocked
        ? 0.02
        : 0.25 + st.lighthouseBeaconPulse * 1.45;
      lanternMat.emissiveIntensity = beamStrength;
      lighthouse.fresnelRig.rotation.y =
        st.egressLocked ? lighthouse.fresnelRig.rotation.y : timeSec * 1.65;
      beamMat.opacity = st.egressLocked
        ? 0.0
        : 0.1 + st.lighthouseBeaconPulse * 0.24;
      lighthouse.beaconBeamA.visible = !st.egressLocked;
      lighthouse.beaconBeamB.visible = !st.egressLocked;

      // Postmaster / Coastguard Beacon shifts Sky -> Crimson (Entropy Alarm) -> Emerald (RPZ Sealed)
      const beaconMat = postmaster.beacon.material as THREE.MeshStandardMaterial;
      if (st.egressLocked) {
        beaconColor.setHex(0x10b981);
        beaconMat.emissiveIntensity = 1.25;
      } else if (st.entropyAlarmIntensity > 0.35) {
        beaconColor.setHex(0xf43f5e);
        beaconMat.emissiveIntensity =
          0.95 + Math.abs(Math.sin(timeSec * 6.5)) * 0.9;
      } else {
        beaconColor.setHex(0x38bdf8);
        beaconMat.emissiveIntensity = 0.85;
      }
      beaconMat.color.copy(beaconColor);
      beaconMat.emissive.copy(beaconColor);

      // Act 5: Sculpted Woven Emerald Harbor Sinkhole Net drops over the offshore lighthouse + Seawall Shield rises!
      const netDrop = st.sinkholeNetDrop;
      lighthouse.sinkholeNet.visible = netDrop > 0.02;
      lighthouse.sinkholeNet.position.y = THREE.MathUtils.lerp(5.8, 0.18, netDrop);
      lighthouse.sinkholeNet.rotation.y = timeSec * 0.35;

      const shieldProgress = st.egressLocked ? Math.min(1, (netDrop - 0.3) * 1.6) : 0;
      seawall.shieldWall.visible = shieldProgress > 0.02;
      seawall.shieldBars.visible = shieldProgress > 0.02;
      if (shieldProgress > 0.02) {
        const sy = Math.max(0.05, shieldProgress);
        seawall.shieldWall.scale.y = sy;
        seawall.shieldWall.position.y = 2.05 + 1.5 * sy;
        seawall.shieldBars.scale.y = sy;
      }

      return {
        glitchIntensity: st.entropyAlarmIntensity * (st.egressLocked ? 0.1 : 0.48),
        magicDustIntensity: 0.25 + st.lighthouseBeaconPulse * 0.5,
        stasisIntensity: st.egressLocked ? 0.85 : st.deskCutawayOpen * 0.22,
        brakeReleaseBoost: st.pigeonFlightProgress * (st.egressLocked ? 0 : 0.35),
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
