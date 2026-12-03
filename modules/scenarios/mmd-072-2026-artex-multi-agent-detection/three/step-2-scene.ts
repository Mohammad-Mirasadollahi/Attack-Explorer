import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  ARTEX_STEP_DURATION_SEC,
  evaluateArtexStep2State,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildDispatchHubEnvironment,
  buildSelfCorrectingVaultArm,
  createContactShadow,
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

  // LEFT: Self-Correcting Mechanical Vault Arm (Rule B4)
  const vaultArm = buildSelfCorrectingVaultArm(palette, textures);
  vaultArm.group.position.set(-3.4, 0, 0.45);
  root.add(vaultArm.group);

  // RIGHT: Inner Glass Corridor & Master Badge Printer (Rule B6 Storm-0940)
  const corridor = new THREE.Group();
  corridor.position.set(3.25, 0, 0.45);
  corridor.add(createContactShadow(2.2, 1.35, textures, 0.42));

  const base = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.85, 1.75), palette.slateChassisMat);
  base.position.y = 0.425;
  corridor.add(base);

  // Glass corridor arch bypassing outer IP gate
  const glassTunnel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 1.35), palette.glassMat);
  glassTunnel.position.y = 1.98;
  corridor.add(glassTunnel);
  [-1.55, 1.55].forEach((x) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.3, 1.42), palette.brassMat);
    frame.position.set(x, 2.0, 0);
    corridor.add(frame);
  });

  // Promoting contractor-to-director gold badge plate
  const badgeMat = palette.amberGlowMat.clone();
  const badgePlate = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.25, 0.12), badgeMat);
  badgePlate.position.set(-0.65, 1.85, 0);
  corridor.add(badgePlate);

  // Multi-year spare keys minted in dispenser chute
  const spareKeys: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const key = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.34, 0.08), palette.crimsonGlowMat);
    key.position.set(0.85, 1.25 + i * 0.46, 0.1);
    corridor.add(key);
    spareKeys.push(key);
  }

  const corrPlaque = createDispatchPlaque('MASTER BADGE HUB', 'B6 · INTERNAL IPv6', '#f43f5e', textures, 2.35, 0.46);
  corrPlaque.position.set(0, 0.44, 0.92);
  corridor.add(corrPlaque);
  root.add(corridor);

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
    4.6,
    1.85
  );
  screen.position.set(0.0, 4.4, -6.35);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(3.25, 2.1, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-3.4, 2.0, 0.45);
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

      // Phase 1: Vault arm hits red reject, pauses, self-corrects, opens safe
      vaultArm.armShoulder.rotation.z = -0.45 + st.armRetryProgress * 0.65;
      vaultArm.armElbow.rotation.z = -0.35 + st.armRetryProgress * 0.5;
      vaultArm.vaultDoor.rotation.y = Math.max(0, (st.armRetryProgress - 0.55) / 0.45) * 1.25;
      vaultArm.statusMat.color.setHex(st.armRetryProgress > 0.62 ? 0x10b981 : 0xf43f5e);

      // Phase 2: Contractor badge elevates to Chief Director inside glass corridor
      badgePlate.position.y = 1.55 + st.badgePromoteProgress * 0.85;
      badgePlate.rotation.y = timeSec * 1.6;
      badgeMat.color.setHex(st.badgePromoteProgress > 0.5 ? 0xf43f5e : 0xf59e0b);
      badgeMat.emissiveIntensity = 0.4 + st.badgePromoteProgress * 0.95;

      // Phase 3: Multi-year spare vault keys slide outward
      spareKeys.forEach((k, idx) => {
        const p = Math.max(0, Math.min(1, st.secretKeyMintProgress * 1.4 - idx * 0.2));
        k.visible = p > 0.05;
        k.position.x = 0.65 + p * 0.55;
        k.rotation.y = Math.sin(timeSec * 2.4 + idx) * 0.3;
      });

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
