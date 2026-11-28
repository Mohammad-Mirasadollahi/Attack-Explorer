import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  DNSTUN_STEP_DURATION_SEC,
  evaluateDnstunStep1State,
} from '../choreography';
import {
  animateCarrierPigeon,
  buildCarrierPigeon,
  buildCountingHouseInterior,
  buildHarborDispatchDesk,
  createHarborPbrPalette,
  disposeStepScene,
} from './pbr-harbor-assets';

export function buildDnstunStep1Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHarborPbrPalette(textures, isSoftwareGl);

  // Authentic Indoor Harbor Counting-House with Arched Harbor Window showing Blocked Ship & Seawall!
  const room = buildCountingHouseInterior(palette, textures);
  root.add(room.group);

  // Centerpiece: Rogue Clerk Slicing Ledger Sheets Into Tiny 56-Char Hex Pigeon Slips Under Blue Skylight Lens
  const desk = buildHarborDispatchDesk(palette, {
    includeSkylight: true,
    includeClerk: true,
  });
  desk.group.position.set(0, 0.28, 0.32);
  desk.group.scale.setScalar(1.16);
  root.add(desk.group);

  // Eager Carrier Pigeon perched right beside the brass dispatch basket ready to receive a crimson leg slip!
  const perchedPigeon = buildCarrierPigeon(palette, { hasCrimsonScroll: true });
  perchedPigeon.group.position.set(1.36, 1.98, -0.05);
  perchedPigeon.group.rotation.y = -2.35;
  perchedPigeon.group.scale.setScalar(0.95);
  root.add(perchedPigeon.group);

  // Warm interior point glow from the brass banker's lamp onto the open harbor ledger
  const deskWarmLight = new THREE.PointLight(0xfde68a, 1.4, 7.5, 1.6);
  deskWarmLight.position.set(-1.1, 2.1, 0.35);
  root.add(deskWarmLight);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.0, 1.85, 0.55);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(1.65, 4.45, 0.32);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.3, 12.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.45, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.35, 0.32),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % DNSTUN_STEP_DURATION_SEC) + DNSTUN_STEP_DURATION_SEC) %
        DNSTUN_STEP_DURATION_SEC /
        DNSTUN_STEP_DURATION_SEC;
      const st = evaluateDnstunStep1State(tNorm, cutawayMode);

      // Gentle ocean ripples & blocked cargo ship bobbing outside the counting-house window
      palette.waterTexture.offset.set(timeSec * 0.02, timeSec * 0.012);
      room.blockedShip.position.y = 1.24 + Math.sin(timeSec * 1.7) * 0.05;
      room.blockedShip.rotation.z = Math.sin(timeSec * 1.3) * 0.04;

      // Phase 1: Clerk chops open harbor ledger with brass guillotine
      const sliceMotion = Math.sin(st.guillotineSlice * Math.PI * 2.5);
      desk.guillotineArm.rotation.x = -0.06 - Math.abs(sliceMotion) * 0.62;
      desk.clerkRightArm.rotation.x = -Math.abs(sliceMotion) * 0.34;
      desk.clerkHead.rotation.y = Math.sin(timeSec * 1.5) * 0.2;

      // Three crisp hex-inscribed crimson slips lift cleanly from the desk toward the waiting pigeon!
      desk.ledgerSlips.forEach((slip, i) => {
        const lift = st.stripLiftProgress * (0.48 + i * 0.34);
        slip.position.y = 1.2 + lift + Math.sin(timeSec * 2.8 + i * 1.1) * 0.05;
        slip.position.x = 0.55 + (i - 1) * 0.16 + st.stripLiftProgress * 0.18;
        slip.rotation.z =
          Math.sin(timeSec * 2.2 + i) * 0.08 * (0.3 + st.stripLiftProgress);
      });

      // Perched pigeon hops slightly & flutters wings when slips rise
      perchedPigeon.group.position.y =
        1.98 + st.stripLiftProgress * 0.14 + Math.sin(timeSec * 4.2) * 0.03;
      animateCarrierPigeon(
        perchedPigeon,
        timeSec,
        4.5 + st.stripLiftProgress * 5.5,
        0.18 + st.stripLiftProgress * 0.28,
        0
      );

      // Phase 2: Cutaway glass hood opens cleanly so inspectors see inside the counting house
      desk.cutawayRoof.rotation.x = -st.cutawayOpen * 1.22;

      // Phase 3: Cobalt-Blue Sysmon EID 22 Skylight Lens locks onto the clerk's desk!
      const lockStrength = st.skylightLockBeam;
      desk.skylightIris.rotation.y = timeSec * (0.65 + lockStrength * 1.4);
      desk.skylightBeam.visible = lockStrength > 0.04;
      desk.reticleRing.visible = lockStrength > 0.04;
      if (lockStrength > 0.04) {
        const beamMat = desk.skylightBeam.material as THREE.MeshBasicMaterial;
        beamMat.opacity = 0.08 + lockStrength * 0.22;
        desk.reticleRing.rotation.z = -timeSec * 1.5;
        const rScale = 1.18 - lockStrength * 0.18;
        desk.reticleRing.scale.set(rScale, rScale, 1);
      }

      return {
        glitchIntensity: st.stripLiftProgress * 0.26,
        magicDustIntensity: 0.22 + st.skylightLockBeam * 0.55,
        stasisIntensity: st.skylightLockBeam * 0.5,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
