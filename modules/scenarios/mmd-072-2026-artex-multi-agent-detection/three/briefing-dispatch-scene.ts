import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateArtexBriefingState,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildClockworkScoutDrone,
  buildDispatchHubEnvironment,
  buildEightGateSortingTower,
  buildRevolvingGateDialer,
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
      25.2,
      14.2,
      'ARTEX MULTI-AGENT DISPATCH EXCHANGE · MMD-072-2026',
      'B1-B3 Recon/Spray -> B4/B6 Cloud SP -> B5 Webshell/Pivot -> 8-Gate T1-T4 Lock',
      '#f59e0b'
    )
  );

  // Act 1 station (Left): Revolving Gate Dialer + Scout Drone
  const dialer = buildRevolvingGateDialer(palette, textures);
  dialer.group.position.set(-6.1, 0, 0.65);
  dialer.group.scale.setScalar(0.86);
  root.add(dialer.group);

  const scout = buildClockworkScoutDrone(palette, palette.amberGlowMat);
  scout.group.position.set(-6.1, 3.3, 0.65);
  root.add(scout.group);

  // Act 2 station (Center-Left): Self-Correcting Vault Arm + Master Badge
  const vaultArm = buildSelfCorrectingVaultArm(palette, textures);
  vaultArm.group.position.set(-1.35, 0, 0.45);
  vaultArm.group.scale.setScalar(0.82);
  root.add(vaultArm.group);

  // Act 3 station (Center-Right): Basement Relay Hatch & Signal Link
  const hatchGroup = new THREE.Group();
  hatchGroup.position.set(2.55, 0.04, 1.35);
  const hatchFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 1.4), palette.bronzeMat);
  hatchGroup.add(hatchFrame);
  const hatchLid = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.08, 1.2), palette.brassMat);
  hatchLid.position.set(0, 0.1, 0);
  hatchGroup.add(hatchLid);
  const relayBox = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.52, 0.62), palette.crimsonGlowMat);
  relayBox.position.set(0, 0.36, 0);
  hatchGroup.add(relayBox);
  root.add(hatchGroup);

  // Act 4 & 5 station (Right): Illuminated 8-Gate Sorting Tower
  const tower = buildEightGateSortingTower(palette, textures);
  tower.group.position.set(5.9, 0, 0.35);
  tower.group.scale.setScalar(0.86);
  root.add(tower.group);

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
    4.9,
    1.9
  );
  screen.position.set(0.15, 4.15, -6.55);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.2, 2.25, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(5.9, 2.6, 0.35);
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

      // Act 1: Scout drone sweeps & dialer wheel spins rapidly
      scout.group.position.x = -6.1 + st.swarmDeployProgress * 4.4;
      scout.group.position.y = 3.1 + Math.sin(timeSec * 3.2) * 0.24;
      scout.rotorLeft.rotation.y = timeSec * 18;
      scout.rotorRight.rotation.y = -timeSec * 18;
      dialer.drum.rotation.z = -timeSec * (1.8 + st.swarmDeployProgress * 4.5);
      dialer.cutawayDoor.rotation.y = -st.cutawayOpen * 1.25;
      dialer.alarmMat.emissiveIntensity = 0.4 + st.swarmDeployProgress * 0.9;

      // Act 2: Vault arm self-corrects and opens vault door
      vaultArm.armShoulder.rotation.z = -0.35 + st.vaultRetryProgress * 0.55;
      vaultArm.armElbow.rotation.z = -0.4 + st.vaultRetryProgress * 0.45;
      vaultArm.vaultDoor.rotation.y = st.vaultRetryProgress * 1.1;
      vaultArm.statusMat.color.setHex(st.vaultRetryProgress > 0.6 ? 0x10b981 : 0xf43f5e);

      // Act 3: Basement hatch opens and crimson relay rises
      hatchLid.rotation.x = -st.hatchRelayProgress * 1.45;
      relayBox.position.y = 0.25 + st.hatchRelayProgress * 0.95 + Math.sin(timeSec * 2.8) * 0.05;
      relayBox.rotation.y = timeSec * 1.4;

      // Act 4-5: 8-Gate Tower illuminates G1..G8 and snaps T1 lockdown shutter
      tower.gateLamps.forEach((mat, idx) => {
        const active = st.towerLockProgress > idx / 9 || st.egressFlashProgress > 0.4;
        mat.emissiveIntensity = active ? 0.95 + Math.sin(timeSec * 5 + idx) * 0.2 : 0.2;
      });
      tower.shutterBar.position.y = 2.55 - st.towerLockProgress * 1.05;
      tower.crownLensMat.emissiveIntensity = 0.45 + st.towerLockProgress * 1.15;

      return {
        glitchIntensity: st.vaultRetryProgress * 0.25,
        magicDustIntensity: 0.22 + st.egressFlashProgress * 0.35,
        stasisIntensity: 0.14 + st.towerLockProgress * 0.28,
        brakeReleaseBoost: st.swarmDeployProgress * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
