import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateArtexBriefingState,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildBasementRelayHatch,
  buildBlueprintScrollRack,
  buildClockworkScoutDrone,
  buildDirectionalBeamRig,
  buildDispatchHubEnvironment,
  buildEightGateSortingTower,
  buildMasterBadgeCorridor,
  buildRevolvingGateDialer,
  buildRooftopCourierMast,
  buildSelfCorrectingVaultArm,
  createDispatchPbrPalette,
  createDispatchTelemetryScreen,
  disposeStepScene,
} from './pbr-dispatch-assets';

export function buildArtexBriefingPbrScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createDispatchPbrPalette(textures, isSoftwareGl);

  root.add(
    buildDispatchHubEnvironment(
      palette,
      textures,
      26.4,
      14.6,
      'ARTEX MULTI-AGENT DISPATCH EXCHANGE · MMD-072-2026',
      'B1-B3 Recon/Spray -> B4/B6 Cloud SP -> B5 Webshell/Pivot -> T3 Mast & 8-Gate Lock',
      '#f59e0b'
    )
  );

  // ACT 1 (Left): Blueprint Scroll Rack + Revolving Keycard Dialer + Twin Scout Drones
  const rack = buildBlueprintScrollRack(palette, textures);
  rack.group.position.set(-8.6, 0, 0.8);
  rack.group.scale.setScalar(0.76);
  root.add(rack.group);

  const dialer = buildRevolvingGateDialer(palette, textures);
  dialer.group.position.set(-5.7, 0, 0.7);
  dialer.group.scale.setScalar(0.8);
  root.add(dialer.group);

  const scoutA = buildClockworkScoutDrone(palette, palette.amberGlowMat);
  scoutA.group.position.set(-8.4, 3.35, 0.85);
  scoutA.group.scale.setScalar(0.88);
  root.add(scoutA.group);

  const scoutB = buildClockworkScoutDrone(palette, palette.crimsonGlowMat);
  scoutB.group.position.set(-6.9, 3.9, 1.15);
  scoutB.group.scale.setScalar(0.76);
  root.add(scoutB.group);

  // ACT 2 (Center-Left): Self-Correcting Vault Arm + Inner Glass Master Badge Corridor
  const vaultArm = buildSelfCorrectingVaultArm(palette, textures);
  vaultArm.group.position.set(-2.2, 0, 0.45);
  vaultArm.group.scale.setScalar(0.76);
  root.add(vaultArm.group);

  const badgeHub = buildMasterBadgeCorridor(palette, textures);
  badgeHub.group.position.set(1.25, 0, -0.55);
  badgeHub.group.scale.setScalar(0.68);
  root.add(badgeHub.group);

  // ACT 3 (Center-Right Foreground): Hinged Basement Relay Hatch (zzartx01.php)
  const hatch = buildBasementRelayHatch(palette, textures);
  hatch.group.position.set(1.9, 0, 2.2);
  hatch.group.scale.setScalar(0.78);
  root.add(hatch.group);

  // ACT 4 (Far Right Rear): Rooftop Courier Signal Mast (T3 xcai.pro / *.oast.me)
  const mast = buildRooftopCourierMast(palette, textures);
  mast.group.position.set(8.65, 0, -0.35);
  mast.group.scale.setScalar(0.84);
  root.add(mast.group);

  // ACT 5 (Right): Illuminated 8-Gate Brass Sorting Tower (G1..G8)
  const tower = buildEightGateSortingTower(palette, textures);
  tower.group.position.set(5.55, 0, 0.55);
  tower.group.scale.setScalar(0.84);
  root.add(tower.group);

  // Exact point-to-point directional beams with forward-moving photon orbs
  const beamReconToVault = buildDirectionalBeamRig(
    new THREE.Vector3(-4.65, 1.85, 0.7),
    new THREE.Vector3(-3.35, 1.55, 0.45),
    0xf59e0b,
    3,
    0.042
  );
  root.add(beamReconToVault.group);

  const beamVaultToHatch = buildDirectionalBeamRig(
    new THREE.Vector3(-0.7, 1.4, 0.65),
    new THREE.Vector3(1.1, 1.15, 1.85),
    0xa855f7,
    3,
    0.042
  );
  root.add(beamVaultToHatch.group);

  const beamHatchToTower = buildDirectionalBeamRig(
    new THREE.Vector3(2.8, 1.3, 2.0),
    new THREE.Vector3(4.0, 1.75, 0.85),
    0xf43f5e,
    3,
    0.045
  );
  root.add(beamHatchToTower.group);

  const beamMastToTower = buildDirectionalBeamRig(
    new THREE.Vector3(8.25, 2.75, -0.25),
    new THREE.Vector3(6.85, 2.55, 0.4),
    0x38bdf8,
    4,
    0.046
  );
  root.add(beamMastToTower.group);

  // Rear Telemetry Monitor
  const screen = createDispatchTelemetryScreen(
    'MMD-072-2026 · BEHAVIOR-FIRST CORRELATION',
    [
      'B1-B3: .js.map -> 60+ SSO -> ~1s Spray',
      'B4/B6: 42s ARM Retry + Vendor SP Global Admin',
      'B5/B8: zzartx01.php + artx5v + K8s hostPath',
      'G1-G8: T3 (xcai.pro/OAST) + T2 -> TIER T1 LOCK',
    ],
    '#10b981',
    textures,
    5.1,
    1.95
  );
  screen.position.set(0.15, 4.25, -6.75);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-5.65, 2.55, 0.7);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(5.55, 2.7, 0.55);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 5.4, 16.8),
    defaultCameraTarget: new THREE.Vector3(0.25, 2.05, 0.3),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.2, 0.4),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: ArtexCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateArtexBriefingState(timeSec, mode);

      // Act 1: Twin scout drones sweep blueprint rack -> dialer -> vault wing
      scoutA.group.position.x = -8.4 + st.swarmDeployProgress * 4.9;
      scoutA.group.position.y = 3.25 + Math.sin(timeSec * 3.2) * 0.2;
      scoutA.rotorLeft.rotation.y = timeSec * 18;
      scoutA.rotorRight.rotation.y = -timeSec * 18;

      scoutB.group.position.x = -6.9 + st.swarmDeployProgress * 4.1;
      scoutB.group.position.y = 3.85 + Math.cos(timeSec * 2.9) * 0.18;
      scoutB.rotorLeft.rotation.y = -timeSec * 17;
      scoutB.rotorRight.rotation.y = timeSec * 17;

      dialer.drum.rotation.z = -timeSec * (1.8 + st.swarmDeployProgress * 4.6);
      dialer.innerGearA.rotation.z = timeSec * (2.2 + st.swarmDeployProgress * 4.0);
      dialer.innerGearB.rotation.z = -timeSec * (2.6 + st.swarmDeployProgress * 4.8);
      dialer.cutawayDoorPivot.rotation.y = -st.cutawayOpen * 1.45;
      dialer.alarmMat.emissiveIntensity = 0.4 + st.swarmDeployProgress * 0.95;

      // Act 2: Vault arm self-corrects (reject -> pause -> open) & contractor badge mints 2028 keys
      const vp = st.vaultRetryProgress;
      const openPhase = Math.max(0, (vp - 0.52) / 0.48);
      const isRecalibrating = vp > 0.25 && vp <= 0.55;
      vaultArm.armShoulder.rotation.z = -0.4 + vp * 0.58 + (isRecalibrating ? Math.sin(timeSec * 6) * 0.05 : 0);
      vaultArm.armElbow.rotation.z = -0.35 + vp * 0.48;
      vaultArm.dialWheel.rotation.z = -vp * Math.PI * 3;
      vaultArm.vaultDoorPivot.rotation.y = openPhase * 1.35;
      vaultArm.statusMat.color.setHex(
        openPhase > 0.2 ? 0x10b981 : isRecalibrating ? 0xf59e0b : 0xf43f5e
      );
      vaultArm.secretCoreMat.emissiveIntensity = 0.45 + openPhase * 1.1;

      badgeHub.badgeGroup.position.y = 1.62 + vp * 0.72;
      badgeHub.badgeGroup.rotation.y = timeSec * 1.5;
      badgeHub.badgeMat.color.setHex(vp > 0.5 ? 0xf43f5e : 0xf59e0b);
      badgeHub.directorCrown.visible = vp > 0.42;
      badgeHub.spareKeys.forEach((k, idx) => {
        const kp = Math.max(0, Math.min(1, vp * 1.5 - idx * 0.25));
        k.visible = kp > 0.08;
        k.position.x = 0.8 + kp * 0.42;
      });

      // Act 3: Rear-hinged floorboard hatch lifts & marked crimson relay rises cleanly
      hatch.lidPivot.rotation.x = -st.hatchRelayProgress * 1.52;
      hatch.relayCore.position.y = 0.36 + st.hatchRelayProgress * 0.95 + Math.sin(timeSec * 2.8) * 0.04;
      hatch.ledMat.emissiveIntensity = 0.45 + st.hatchRelayProgress * 1.1;

      // Act 4: Rooftop courier signal mast rotates & pulses expanding cyan RF waves
      mast.dishHead.rotation.y = Math.sin(timeSec * 0.9) * 0.32;
      mast.emitterMat.emissiveIntensity = 0.4 + st.egressFlashProgress * 1.15;
      mast.waveRings.forEach((ring, idx) => {
        const phase = (timeSec * 1.15 + idx / 3) % 1;
        ring.visible = st.egressFlashProgress > 0.08;
        ring.scale.setScalar(0.6 + phase * 1.25);
        ring.position.x = -0.4 - phase * 1.1;
        const m = ring.material as THREE.MeshBasicMaterial;
        m.opacity = (1 - phase) * 0.85 * st.egressFlashProgress;
      });

      // Act 5: 8-Gate Tower illuminates G1..G8 in sequence & snaps crimson T1 shutter
      tower.gateLamps.forEach((mat, idx) => {
        const active = st.towerLockProgress > idx / 9 || st.egressFlashProgress > 0.45;
        mat.emissiveIntensity = active ? 0.95 + Math.sin(timeSec * 5 + idx) * 0.2 : 0.2;
      });
      tower.shutterBar.position.y = 2.62 - st.towerLockProgress * 1.12;
      tower.crownLensMat.emissiveIntensity = 0.45 + st.towerLockProgress * 1.25;
      tower.crownCrystal.rotation.y = timeSec * 1.4;

      // Update directional signal beams strictly along attack -> detection flow
      beamReconToVault.update(timeSec, st.swarmDeployProgress, 0.72);
      beamVaultToHatch.update(timeSec, st.vaultRetryProgress, 0.68);
      beamHatchToTower.update(timeSec, st.hatchRelayProgress, 0.72);
      beamMastToTower.update(timeSec, st.egressFlashProgress, 0.85);

      return {
        glitchIntensity: st.vaultRetryProgress * 0.24,
        magicDustIntensity: 0.22 + st.egressFlashProgress * 0.35,
        stasisIntensity: 0.14 + st.towerLockProgress * 0.3,
        brakeReleaseBoost: st.swarmDeployProgress * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
