import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  ARTEX_STEP_DURATION_SEC,
  evaluateArtexStep2State,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildDirectionalBeamRig,
  buildDispatchHubEnvironment,
  buildMasterBadgeCorridor,
  buildSelfCorrectingVaultArm,
  createDispatchPbrPalette,
  createDispatchPlaque,
  createDispatchTelemetryScreen,
  disposeStepScene,
} from './pbr-dispatch-assets';

export function buildArtexStep2Scene(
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
      'STEP #2 · B4 AGENTIC CLOUD RETRY & B6 VENDOR SP ROLE ESCALATION',
      'ARM 4xx -> 42s Self-Correction | Vendor SP Global Admin (Internal IPv6) + 2028 Secret',
      '#f43f5e'
    )
  );

  // LEFT: Self-Correcting Mechanical Vault Arm (Rule B4 — hinged door + Key Vault interior)
  const vaultArm = buildSelfCorrectingVaultArm(palette, textures);
  vaultArm.group.position.set(-3.45, 0, 0.45);
  root.add(vaultArm.group);

  // RIGHT: Inner Glass Corridor & Master Badge Hub (Rule B6 Storm-0940)
  const badgeHub = buildMasterBadgeCorridor(palette, textures);
  badgeHub.group.position.set(3.25, 0, 0.45);
  root.add(badgeHub.group);

  // Exterior bypassed IP allow-list bollard standing idle outside the inner glass corridor
  const ipBollard = new THREE.Group();
  ipBollard.position.set(1.02, 0, 1.55);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 1.15, 14), palette.bronzeMat);
  post.position.y = 0.575;
  ipBollard.add(post);
  const ipPlaque = createDispatchPlaque('IP ALLOW-LIST', 'BYPASSED (IPv6)', '#64748b', textures, 1.45, 0.34);
  ipPlaque.position.set(0, 1.3, 0.08);
  ipBollard.add(ipPlaque);
  root.add(ipBollard);

  // Directional telemetry beams connecting B4 Vault Arm & B6 Master Badge Hub into Sentinel KQL Audit Screen
  const beamB4ToAudit = buildDirectionalBeamRig(
    new THREE.Vector3(-2.3, 2.75, 0.45),
    new THREE.Vector3(-1.3, 3.85, -5.8),
    0xf59e0b,
    4,
    0.042
  );
  root.add(beamB4ToAudit.group);

  const beamB6ToAudit = buildDirectionalBeamRig(
    new THREE.Vector3(3.15, 3.05, 0.45),
    new THREE.Vector3(1.3, 3.85, -5.8),
    0xf43f5e,
    4,
    0.045
  );
  root.add(beamB6ToAudit.group);

  const screen = createDispatchTelemetryScreen(
    'ENTRA ID AUDITLOGS + SENTINEL KQL · B4 & B6',
    [
      'B4: ARM 400 InvalidApiVersion -> +42s KeyVault 200 OK',
      'B6: VendorSP -> Global Administrator (~50 Tenants)',
      'SRC: Internal MSFT Private IPv6 (IP Allow-List Bypass)',
      'PERSIST: Python-urllib/3.12 -> 2028 Client Secret Add',
    ],
    '#f43f5e',
    textures,
    4.8,
    1.9
  );
  screen.position.set(0.0, 4.4, -6.35);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.45, 2.5, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.25, 2.55, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.9, 15.8),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.0, 0.35),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.1, 0.45),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % ARTEX_STEP_DURATION_SEC) + ARTEX_STEP_DURATION_SEC) %
          ARTEX_STEP_DURATION_SEC) /
        ARTEX_STEP_DURATION_SEC;
      const mode: ArtexCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateArtexStep2State(tNorm, mode);

      // Phase 1: Authentic 3-beat B4 retry — red reject recoil -> 40s amber recalibration -> open safe
      const ap = st.armRetryProgress;
      const openSafe = Math.max(0, (ap - 0.56) / 0.44);
      const isRecal = ap > 0.26 && ap <= 0.56;
      const recoil = ap <= 0.26 ? Math.sin(ap * Math.PI * 3.8) * 0.12 : 0;
      vaultArm.armShoulder.rotation.z = -0.42 + ap * 0.62 - recoil;
      vaultArm.armElbow.rotation.z = -0.35 + ap * 0.5 + (isRecal ? Math.sin(timeSec * 6.5) * 0.08 : 0);
      vaultArm.dialWheel.rotation.z = -ap * Math.PI * 3.5;
      vaultArm.vaultDoorPivot.rotation.y = openSafe * 1.38;
      vaultArm.statusMat.color.setHex(
        openSafe > 0.15 ? 0x10b981 : isRecal ? 0xf59e0b : 0xf43f5e
      );
      vaultArm.secretCoreMat.emissiveIntensity = 0.4 + openSafe * 1.2;

      // Phase 2: Contractor badge promotes to Chief Director inside internal glass corridor
      badgeHub.badgeGroup.position.y = 1.56 + st.badgePromoteProgress * 0.82;
      badgeHub.badgeGroup.rotation.y = timeSec * 1.6;
      badgeHub.badgeMat.color.setHex(st.badgePromoteProgress > 0.5 ? 0xf43f5e : 0xf59e0b);
      badgeHub.badgeMat.emissiveIntensity = 0.4 + st.badgePromoteProgress * 0.95;
      badgeHub.directorCrown.visible = st.badgePromoteProgress > 0.45;
      badgeHub.directorCrown.rotation.y = -timeSec * 2.2;

      // Phase 3: Three molded 2028 crimson spare keys emerge from the dispenser chute
      badgeHub.spareKeys.forEach((k, idx) => {
        const p = Math.max(0, Math.min(1, st.secretKeyMintProgress * 1.45 - idx * 0.22));
        k.visible = p > 0.05;
        k.position.x = 0.72 + p * 0.62;
        k.rotation.y = Math.sin(timeSec * 2.4 + idx) * 0.28;
      });

      beamB4ToAudit.update(timeSec, 0.25 + st.armRetryProgress * 0.75, 0.72);
      beamB6ToAudit.update(timeSec, 0.2 + st.badgePromoteProgress * 0.55 + st.secretKeyMintProgress * 0.25, 0.8);

      return {
        glitchIntensity: st.badgePromoteProgress * 0.28,
        magicDustIntensity: 0.2 + st.secretKeyMintProgress * 0.32,
        stasisIntensity: 0.12,
        brakeReleaseBoost: st.armRetryProgress * 0.25,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
