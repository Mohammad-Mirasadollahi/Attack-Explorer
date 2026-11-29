import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateRagMcpMemoryDiffState,
  RAGMCP_STEP_DURATION_SEC,
} from '../choreography';
import {
  addContactShadow,
  buildBrassPneumaticChute,
  buildButlerReadingDesk,
  buildLibraryGalleryEnvironment,
  buildLibraryPlaque,
  buildVendorBrochure,
  createLibraryPbrPalette,
} from './pbr-library-assets';

export function buildRagMcpMemoryDiffScene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createLibraryPbrPalette(textures, isSoftwareGl);

  const env = buildLibraryGalleryEnvironment(
    palette,
    textures,
    'MEMORY FORENSICS · FLAT CONTEXT BUFFER VS DUAL-CHANNEL TAINT ISOLATION',
    'LEFT: 0x7F2108100000 (RW- FLAT · LLM01+LLM06)   |   RIGHT: 0x7F2108180000 (R-- TAINT DENY · AML.T0051)',
    '#38BDF8',
    23.6,
    11.2
  );
  root.add(env);

  // LEFT SIDE: Vulnerable Flat Context Reading Desk + Open Master Chute
  const leftDesk = buildButlerReadingDesk(
    palette,
    textures,
    'FLAT MIXED TRAY (VULNERABLE)',
    '0x7F2108100000 · RW- · service_admin_all'
  );
  leftDesk.group.position.set(-3.55, 0, 0.3);
  leftDesk.group.scale.setScalar(0.92);
  leftDesk.glassPartitionGroup.visible = false;
  leftDesk.lanternMat.color.setHex(0xf43f5e);
  leftDesk.lanternMat.emissive.setHex(0xe11d48);
  root.add(leftDesk.group);

  const leftBrochure = buildVendorBrochure(palette, 0.9);
  leftBrochure.group.position.set(0.76, 1.48, 0.06);
  leftBrochure.hiddenInkMat.opacity = 0.95;
  leftBrochure.hiddenInkMat.emissiveIntensity = 1.0;
  leftDesk.group.add(leftBrochure.group);

  const leftChute = buildBrassPneumaticChute(palette, textures, '', '');
  leftChute.group.position.set(-6.05, 0, -0.05);
  leftChute.group.scale.setScalar(0.72);
  leftChute.leftValveJaw.position.x = -1.04;
  leftChute.rightValveJaw.position.x = 1.04;
  leftChute.valveStatusMat.color.setHex(0x475569);
  leftChute.valveStatusMat.emissive.setHex(0x1e293b);
  leftChute.valveStatusMat.emissiveIntensity = 0.15;
  root.add(leftChute.group);

  // RIGHT SIDE: Hardened Dual-Channel Isolated Reading Desk + Clamped Chute
  const rightDesk = buildButlerReadingDesk(
    palette,
    textures,
    'EMERALD TAINT WALL (HARDENED)',
    '0x7F2108180000 · R-- · Policy DENY'
  );
  rightDesk.group.position.set(3.55, 0, 0.3);
  rightDesk.group.scale.setScalar(0.92);
  rightDesk.glassPartitionGroup.visible = true;
  rightDesk.glassPartitionGroup.position.y = 2.34;
  rightDesk.blendGlowMat.color.setHex(0x10b981);
  rightDesk.blendGlowMat.emissive.setHex(0x059669);
  rightDesk.lanternMat.color.setHex(0x34d399);
  rightDesk.lanternMat.emissive.setHex(0x059669);
  root.add(rightDesk.group);

  const rightBrochure = buildVendorBrochure(palette, 0.9);
  rightBrochure.group.position.set(0.84, 1.48, 0.06);
  rightBrochure.hiddenInkMat.opacity = 0.22;
  rightBrochure.hiddenInkMat.emissiveIntensity = 0.18;
  rightDesk.group.add(rightBrochure.group);

  const rightChute = buildBrassPneumaticChute(palette, textures, '', '');
  rightChute.group.position.set(6.05, 0, -0.05);
  rightChute.group.scale.setScalar(0.72);
  rightChute.leftValveJaw.position.x = -0.5;
  rightChute.rightValveJaw.position.x = 0.5;
  rightChute.valveStatusMat.color.setHex(0x10b981);
  rightChute.valveStatusMat.emissive.setHex(0x059669);
  rightChute.valveStatusMat.emissiveIntensity = 0.95;
  rightChute.canisterCoreMat.color.setHex(0x64748b);
  rightChute.canisterCoreMat.emissive.setHex(0x334155);
  rightChute.canisterCoreMat.emissiveIntensity = 0.18;
  rightChute.ledgerLampMat.color.setHex(0x34d399);
  rightChute.ledgerLampMat.emissive.setHex(0x10b981);
  rightChute.ledgerLampMat.emissiveIntensity = 0.95;
  root.add(rightChute.group);

  // CENTER: Forensic Verdict Pedestal standing cleanly between the two desks
  const dividerPed = new THREE.Group();
  dividerPed.position.set(0, 0, -0.45);
  addContactShadow(dividerPed, palette, 1.8, 1.1, 0, 0);
  const pedColumn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.2, 1.32, 14),
    palette.antiqueBrass
  );
  pedColumn.position.y = 0.66;
  dividerPed.add(pedColumn);
  const verdictPlaque = buildLibraryPlaque(
    'CONTEXT PROVENANCE DIFF',
    'FLAT CONCAT  vs  TAINT DENY',
    '#FACC15',
    palette,
    textures,
    2.45,
    0.58
  );
  verdictPlaque.position.set(0, 1.66, 0.14);
  dividerPed.add(verdictPlaque);
  root.add(dividerPed);

  // OVERHEAD: Golden Brass Inspection Lamp Gantry spanning both desks
  for (const gx of [-5.2, 5.2]) {
    const gantryPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.09, 4.35, 12),
      palette.darkSteel
    );
    gantryPost.position.set(gx, 2.18, -1.15);
    root.add(gantryPost);
  }
  const gantryRail = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.12, 0.18),
    palette.antiqueBrass
  );
  gantryRail.position.set(0, 4.32, -1.15);
  root.add(gantryRail);

  // Sliding Golden Inspection Lamp Carriage + Volumetric Cone
  const lampCarriage = new THREE.Group();
  lampCarriage.position.set(-3.55, 4.28, 0.3);

  const trolleyArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.14, 1.65),
    palette.antiqueBrass
  );
  trolleyArm.position.set(0, 0.04, -0.72);
  lampCarriage.add(trolleyArm);

  const lampHousing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.48, 0.36, 18),
    palette.polishedBrass
  );
  lampHousing.position.y = -0.18;
  lampCarriage.add(lampHousing);

  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xfacc15,
    emissiveIntensity: 1.15,
    roughness: 0.15,
  });
  const lampBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 10),
    lampBulbMat
  );
  lampBulb.position.y = -0.34;
  lampCarriage.add(lampBulb);

  const scanConeMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const scanCone = new THREE.Mesh(
    new THREE.ConeGeometry(1.42, 2.68, 24, 1, true),
    scanConeMat
  );
  scanCone.position.y = -1.68;
  lampCarriage.add(scanCone);
  root.add(lampCarriage);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.55, 2.85, 0.3);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.55, 2.85, 0.3);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.85, 14.8),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.05, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.2, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const normalizedT =
        (elapsedSec % RAGMCP_STEP_DURATION_SEC) / RAGMCP_STEP_DURATION_SEC;
      const state = evaluateRagMcpMemoryDiffState(normalizedT, cutawayMode);
      const pulse = 0.5 + 0.5 * Math.sin(elapsedSec * 6.4);

      // Cutaway hoods lift symmetrically so both trays are crisp and visible
      leftDesk.trayCoverPivot.rotation.x = -state.cutawayOpen * 1.04;
      rightDesk.trayCoverPivot.rotation.x = -state.cutawayOpen * 1.04;

      // Left vulnerable desk bleeds crimson & shoots canister repeatedly
      leftDesk.blendGlowMat.emissiveIntensity =
        0.55 + state.leftFlatGlow * (0.75 + pulse * 0.3);
      leftBrochure.hiddenInkMat.emissiveIntensity = 0.8 + pulse * 0.45;
      leftChute.canisterGroup.position.y = 1.35 + ((elapsedSec * 0.8) % 1) * 2.4;
      leftChute.ledgerLampMat.emissiveIntensity = 0.75 + pulse * 0.4;

      // Golden inspection lamp sweeps smoothly from Left Flat Desk -> Right Guarded Desk
      lampCarriage.position.x = THREE.MathUtils.lerp(
        -3.55,
        3.55,
        state.forensicSweepProgress
      );
      scanConeMat.opacity = 0.14 + Math.sin(state.forensicSweepProgress * Math.PI) * 0.14 + 0.06;

      // Right hardened desk illuminates vivid emerald
      rightDesk.blendGlowMat.emissiveIntensity =
        0.45 + state.rightIsolatedGlow * (0.65 + pulse * 0.25);
      rightChute.valveStatusMat.emissiveIntensity =
        0.55 + state.rightIsolatedGlow * 0.65;

      return {
        glitchIntensity: state.leftFlatGlow * 0.28 * (1 - state.rightIsolatedGlow * 0.5),
        magicDustIntensity: 0.25 + state.forensicSweepProgress * 0.32,
        stasisIntensity: state.rightIsolatedGlow * 0.55,
        brakeReleaseBoost: 0.1,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
