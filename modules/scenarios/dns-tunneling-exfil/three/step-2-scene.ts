import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  DNSTUN_STEP_DURATION_SEC,
  evaluateDnstunStep2State,
} from '../choreography';
import {
  animateCarrierPigeon,
  buildCarrierPigeon,
  buildCoastalHarborWorld,
  buildFortressSeawallWithBlockedShip,
  buildOffshoreLighthouseAssembly,
  buildPostmasterTower,
  createBrassPlaqueTexture,
  createHarborPbrPalette,
  disposeStepScene,
  type CarrierPigeonAssembly,
} from './pbr-harbor-assets';

function evaluateRelayFlight(
  u: number,
  outPos: THREE.Vector3,
  outTan: THREE.Vector3
): void {
  const c = Math.max(0, Math.min(1, u));
  const x = -2.45 + c * 5.65;
  const y = 2.68 + Math.sin(c * Math.PI) * 2.35 + c * 0.72;
  const z = 0.25 + Math.sin(c * Math.PI * 2) * 0.35;
  outPos.set(x, y, z);

  const c2 = Math.min(1, c + 0.015);
  const x2 = -2.45 + c2 * 5.65;
  const y2 = 2.68 + Math.sin(c2 * Math.PI) * 2.35 + c2 * 0.72;
  const z2 = 0.25 + Math.sin(c2 * Math.PI * 2) * 0.35;
  outTan.set(x2 - x, y2 - y, z2 - z).normalize();
}

export function buildDnstunStep2Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHarborPbrPalette(textures, isSoftwareGl);

  // Open Coastal Harbor-to-Sea Cross-Section (no backwall!)
  const world = buildCoastalHarborWorld(palette, {
    quayLeftX: -9.5,
    quayRightX: 0.05,
    quayDepth: 6.2,
    includeStreetlamps: true,
    includeCargoProps: true,
    includeHeadlands: true,
  });
  root.add(world.group);

  // Left: Central Harbor Postmaster Dovecote Tower (DNS-INT-01)
  const postmaster = buildPostmasterTower(palette);
  postmaster.group.position.set(-2.9, 0.28, 0.15);
  root.add(postmaster.group);

  // Center: Crenellated Stone Seawall + Barred Iron Portcullis + Blocked Cargo Ship
  const seawall = buildFortressSeawallWithBlockedShip(palette, {
    includeBlockedShip: true,
    height: 2.15,
  });
  seawall.group.position.set(0.15, 0, 0.15);
  root.add(seawall.group);

  // Right: Offshore Rocky Island & Striped Brass-Lantern Lighthouse (Rogue Authoritative NS)
  const lighthouse = buildOffshoreLighthouseAssembly(palette);
  lighthouse.group.position.set(3.1, 0, 0.2);
  root.add(lighthouse.group);

  // Brass Harbor Plaque on Quay Edge
  const plaqueTex = createBrassPlaqueTexture(
    'DNS-INT-01 POSTMASTER',
    'UNCACHED PORT 53 RELAY OVER SEAWALL',
    '#38BDF8',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.25, 0.58, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: plaqueTex,
      roughness: 0.36,
      metalness: 0.35,
    })
  );
  plaque.position.set(-2.65, 0.68, 2.75);
  plaque.rotation.x = -0.26;
  root.add(plaque);

  // 3 Flapping Carrier Pigeons flying staggered outbound relay arcs over the seawall
  const pigeons: CarrierPigeonAssembly[] = [];
  for (let i = 0; i < 3; i++) {
    const bird = buildCarrierPigeon(palette, { hasCrimsonScroll: true });
    bird.group.scale.setScalar(i === 0 ? 1.08 : 0.88);
    root.add(bird.group);
    pigeons.push(bird);
  }

  // 3 Golden Coded TXT Return Signal Orbs streaming from the Lighthouse Lantern back to Postmaster!
  const replyPulses: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.18, 1),
      palette.amberLanternMat.clone()
    );
    orb.visible = false;
    root.add(orb);
    replyPulses.push(orb);
  }

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.9, 3.15, 0.15);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.1, 4.95, 0.2);
  root.add(secondaryAnchor);

  const tmpPos = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.5, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.3, 2.5, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.3, 2.6, 0.15),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % DNSTUN_STEP_DURATION_SEC) + DNSTUN_STEP_DURATION_SEC) %
        DNSTUN_STEP_DURATION_SEC /
        DNSTUN_STEP_DURATION_SEC;
      const st = evaluateDnstunStep2State(tNorm, cutawayMode);

      // Animated open sea, buoy, blocked ship & reef surf
      palette.waterTexture.offset.set(timeSec * 0.028, timeSec * 0.016);
      world.buoyGroup.position.y = 0.05 + Math.sin(timeSec * 2.0) * 0.06;
      seawall.blockedShip.position.y = 0.04 + Math.sin(timeSec * 1.8) * 0.05;
      seawall.blockedShip.rotation.z = Math.sin(timeSec * 1.5) * 0.04;
      const foamScale = 1 + Math.sin(timeSec * 2.5) * 0.045;
      lighthouse.surfFoamRing.scale.set(foamScale, foamScale, 1);

      // Postmaster recursive carousel spins continuously as uncached slips arrive
      postmaster.sortingWheel.rotation.z -= 0.045;
      postmaster.weathervane.rotation.y = Math.sin(timeSec * 1.0) * 0.55;

      // Phase 1+: Staggered Carrier-Pigeon Flock clears the stone seawall!
      pigeons.forEach((bird, idx) => {
        const u = ((st.pigeonArcProgress * 1.25 + idx * 0.31) % 1.0);
        evaluateRelayFlight(u, tmpPos, tmpTan);
        bird.group.position.copy(tmpPos);
        bird.group.position.z += (idx - 1) * 0.38;
        const pitch = Math.atan2(tmpTan.y, Math.hypot(tmpTan.x, tmpTan.z));
        const yaw = Math.atan2(-tmpTan.z, tmpTan.x);
        bird.group.rotation.set(0, yaw, pitch * 0.55);
        animateCarrierPigeon(bird, timeSec, 13.0, 0.65, idx * 1.9);
      });

      // Phase 2+: Lighthouse Brass Fresnel Lantern Flashes Coded TXT Replies Back Across the Waves!
      const lanternMat = lighthouse.lanternCore.material as THREE.MeshStandardMaterial;
      const beamMat = lighthouse.beaconBeamA.material as THREE.MeshBasicMaterial;
      const flash = Math.abs(Math.sin(timeSec * 5.2));
      lanternMat.emissiveIntensity =
        0.55 + st.lanternReplyPulse * (1.2 + flash * 1.15);
      // Aim Fresnel sweeping beams back toward the harbor postmaster during reply pulses
      lighthouse.fresnelRig.rotation.y =
        st.lanternReplyPulse > 0.25
          ? Math.sin(timeSec * 2.2) * 0.42
          : timeSec * 1.4;
      beamMat.opacity = 0.12 + st.lanternReplyPulse * (0.18 + flash * 0.16);

      replyPulses.forEach((orb, idx) => {
        const active = st.lanternReplyPulse > 0.08;
        orb.visible = active;
        if (active) {
          const u = ((timeSec * 0.42 + idx * 0.33) % 1.0);
          // Fly from Lighthouse (3.2) back to Postmaster (-2.5) along lower glittering path
          orb.position.set(
            THREE.MathUtils.lerp(3.2, -2.55, u),
            3.85 - Math.sin(u * Math.PI) * 0.45 - u * 0.9,
            0.35 + Math.cos(u * Math.PI * 2 + idx) * 0.2
          );
          orb.rotation.y = timeSec * 4.0;
          orb.rotation.x = timeSec * 3.0;
          const s = 0.75 + 0.4 * Math.sin(timeSec * 7 + idx);
          orb.scale.setScalar(s);
        }
      });

      // Phase 3: Watchtower Guards Illuminate Zeek Inspection Audit Ring Around the Postmaster Hub
      postmaster.auditRing.visible = st.zeekHubMonitor > 0.08;
      if (st.zeekHubMonitor > 0.08) {
        postmaster.auditRing.rotation.z = timeSec * 1.6;
        postmaster.auditRing.position.y =
          2.05 + Math.sin(timeSec * 2.6) * 0.55;
        const am = postmaster.auditRing.material as THREE.MeshStandardMaterial;
        am.color.setHex(0x10b981);
        am.emissive.setHex(0x059669);
        am.emissiveIntensity = 0.7 + st.zeekHubMonitor * 1.1;
      }

      const pmBeacon = postmaster.beacon.material as THREE.MeshStandardMaterial;
      pmBeacon.color.setHex(st.zeekHubMonitor > 0.5 ? 0x10b981 : 0x38bdf8);
      pmBeacon.emissive.setHex(st.zeekHubMonitor > 0.5 ? 0x059669 : 0x0284c7);
      pmBeacon.emissiveIntensity = 0.9 + st.zeekHubMonitor * 0.8;

      return {
        glitchIntensity: st.lanternReplyPulse * 0.24,
        magicDustIntensity: 0.28 + st.lanternReplyPulse * 0.45,
        stasisIntensity: st.zeekHubMonitor * 0.45,
        brakeReleaseBoost: st.pigeonArcProgress * 0.35,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
