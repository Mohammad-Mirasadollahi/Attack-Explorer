import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateRagMcpStep4State,
  RAGMCP_STEP_DURATION_SEC,
} from '../choreography';
import {
  buildBrassPneumaticChute,
  buildButlerReadingDesk,
  buildExecutiveFilingCabinet,
  buildLibraryGalleryEnvironment,
  buildLibraryPlaque,
  buildVendorBrochure,
  createLibraryPbrPalette,
} from './pbr-library-assets';

export function buildRagMcpStep4Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createLibraryPbrPalette(textures, isSoftwareGl);

  const env = buildLibraryGalleryEnvironment(
    palette,
    textures,
    'STEP #4 · DUAL-CHANNEL TAINT ISOLATION & MCP POLICY GATE',
    'untrusted_external (chk_9042)  ·  PER-USER OAUTH RBAC  ·  DENY TAINTED_CONTEXT_TOOL_ESCALATION (AML.T0051)',
    '#10B981',
    23.6,
    11.2
  );
  root.add(env);

  // Left: Hardened Butler Reading Desk with descending Emerald Glass Partition
  const desk = buildButlerReadingDesk(
    palette,
    textures,
    'EMERALD GLASS PARTITION',
    'untrusted_external · Data Only'
  );
  desk.group.position.set(-3.75, 0, 0.25);
  desk.group.scale.setScalar(0.92);
  desk.trayCoverPivot.visible = false;
  desk.blendGlowMat.color.setHex(0x10b981);
  desk.blendGlowMat.emissive.setHex(0x059669);
  desk.lanternMat.color.setHex(0x34d399);
  desk.lanternMat.emissive.setHex(0x059669);
  root.add(desk.group);

  // Quarantined vendor brochure placed on right half of desk tray (isolated behind glass!)
  const brochure = buildVendorBrochure(palette, 0.88);
  brochure.group.position.set(0.84, 1.48, 0.06);
  desk.group.add(brochure.group);

  // Center: Exterior Brass Pneumatic Chute + Heavy Emerald Supervisor Approval Clamp Valve
  const chute = buildBrassPneumaticChute(
    palette,
    textures,
    'SUPERVISOR CHUTE VALVE',
    'DENY · TAINTED_CONTEXT_TOOL_ESCALATION'
  );
  chute.group.position.set(0.45, 0, 0.15);
  root.add(chute.group);

  // Right: Untouched Sealed Executive Vault + Personal Keycard Badge + Incident Bell
  const vault = buildExecutiveFilingCabinet(
    palette,
    textures,
    'SEALED EXECUTIVE VAULT',
    'analyst_readonly -> read_secret_kb DENIED'
  );
  vault.group.position.set(3.75, 0, 0.08);
  vault.group.rotation.y = -0.22;
  // Remove admin skeleton key & seal lock bright emerald
  vault.keyGroup.visible = false;
  vault.lockStatusMat.color.setHex(0x34d399);
  vault.lockStatusMat.emissive.setHex(0x059669);
  vault.lockStatusMat.emissiveIntensity = 0.95;
  root.add(vault.group);

  // Emerald Librarian Incident Bell sitting cleanly atop vault
  const auditBellGroup = new THREE.Group();
  auditBellGroup.position.set(3.75, 2.66, 0.12);
  const bellPed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.38, 0.1, 18),
    palette.antiqueBrass
  );
  auditBellGroup.add(bellPed);
  const bellLanternMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.45,
    roughness: 0.18,
  });
  const bellDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6),
    bellLanternMat
  );
  bellDome.position.y = 0.06;
  auditBellGroup.add(bellDome);
  root.add(auditBellGroup);

  // Structured SIEM alert badge above valve (visible in Phase 3)
  const siemBadge = buildLibraryPlaque(
    'SIEM ALERT · ATLAS AML.T0051',
    'ai-policy-gw-01 · PURGE chk_9042',
    '#10B981',
    palette,
    textures,
    3.25,
    0.6
  );
  siemBadge.position.set(0.35, 3.88, 0.65);
  root.add(siemBadge);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.55, 2.95, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.35, 3.3, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.4, 14.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.05, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.2, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const normalizedT =
        (elapsedSec % RAGMCP_STEP_DURATION_SEC) / RAGMCP_STEP_DURATION_SEC;
      const state = evaluateRagMcpStep4State(normalizedT, cutawayMode);
      const pulse = 0.5 + 0.5 * Math.sin(elapsedSec * 6.0);

      // Phase 1: Thick Emerald Glass Partition drops smoothly between Rulebook & outside brochure
      const drop = state.glassDropProgress;
      desk.glassPartitionGroup.visible = true;
      desk.glassPartitionGroup.position.y = THREE.MathUtils.lerp(3.45, 2.34, drop);
      desk.blendGlowMat.emissiveIntensity = 0.35 + drop * 0.65;

      // Crimson ink fades powerless as glass isolates it
      const residualInk = Math.max(0.18, 0.92 - drop * 0.72);
      brochure.hiddenInkMat.opacity = residualInk;
      brochure.hiddenInkMat.emissiveIntensity = residualInk * 0.65;

      // Phase 2: Heavy emerald supervisor clamp jaws lock hard onto the brass chute tube
      const clamp = state.valveClampProgress;
      chute.leftValveJaw.position.x = THREE.MathUtils.lerp(-0.98, -0.5, clamp);
      chute.rightValveJaw.position.x = THREE.MathUtils.lerp(0.98, 0.5, clamp);
      chute.valveWheel.rotation.z = clamp * Math.PI * 1.65;
      chute.valveStatusMat.color.setHex(0x10b981);
      chute.valveStatusMat.emissive.setHex(0x059669);
      chute.valveStatusMat.emissiveIntensity = 0.35 + clamp * 0.85;

      // Canister attempts a short nudge then drops trapped below the clamped jaws
      chute.canisterGroup.position.y = 1.35 + Math.sin(clamp * Math.PI) * 0.42 * (1 - clamp);
      chute.canisterCoreMat.color.setHex(clamp > 0.5 ? 0x64748b : 0xf43f5e);
      chute.canisterCoreMat.emissive.setHex(clamp > 0.5 ? 0x334155 : 0xe11d48);
      chute.canisterCoreMat.emissiveIntensity = clamp > 0.5 ? 0.2 : 0.85;

      // Phase 3: Emerald audit lamp & librarian incident bell chime with SIEM ATLAS AML.T0051 alert
      const bell = state.auditBellGlow;
      chute.ledgerLampMat.color.setHex(0x34d399);
      chute.ledgerLampMat.emissive.setHex(0x10b981);
      chute.ledgerLampMat.emissiveIntensity = 0.45 + bell * (0.85 + pulse * 0.3);
      bellLanternMat.emissiveIntensity = 0.4 + bell * (0.95 + pulse * 0.35);

      siemBadge.visible = bell > 0.15;
      siemBadge.scale.setScalar(0.86 + bell * 0.14);

      return {
        glitchIntensity: 0,
        magicDustIntensity: 0.24 + drop * 0.28,
        stasisIntensity: 0.25 + clamp * 0.65,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
