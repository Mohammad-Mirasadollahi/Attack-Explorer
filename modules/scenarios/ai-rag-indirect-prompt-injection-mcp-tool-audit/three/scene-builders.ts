import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateRagMcpChoreography } from '../choreography';
import {
  buildAutomatedResearchButler,
  buildBrassPneumaticChute,
  buildButlerReadingDesk,
  buildExecutiveFilingCabinet,
  buildLibraryGalleryEnvironment,
  buildMahoganyReferenceStacks,
  buildVendorBrochure,
  createLibraryPbrPalette,
  disposeLibraryScene,
} from './pbr-library-assets';

export function buildRagMcpBriefingScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createLibraryPbrPalette(textures, isSoftwareGl);

  const env = buildLibraryGalleryEnvironment(
    palette,
    textures,
    'GRAND REFERENCE LIBRARY & RESEARCH BUTLER PNEUMATIC CHUTE',
    'q2-pricing.pdf (LLM01)  ·  FLAT READING TRAY  ·  MCP CHUTE EXFIL (LLM06)  ·  EMERALD GLASS GATE',
    '#F59E0B',
    23.6,
    11.2
  );
  root.add(env);

  // Left: Mahogany Reference Stacks (vendor_docs / chk_9042)
  const stacks = buildMahoganyReferenceStacks(
    palette,
    textures,
    'MAHOGANY STACKS',
    'vendor_docs · chk_9042'
  );
  stacks.group.position.set(-5.25, 0, -0.3);
  stacks.group.rotation.y = 0.24;
  root.add(stacks.group);

  // Center: Butler Reading Desk + Automated Research Butler standing behind it
  const desk = buildButlerReadingDesk(
    palette,
    textures,
    'BUTLER READING TRAY',
    'System Rulebook + Untrusted Brochure'
  );
  desk.group.position.set(-0.2, 0, 0.35);
  root.add(desk.group);

  const butler = buildAutomatedResearchButler(palette);
  butler.group.position.set(-0.2, 0, -0.92);
  root.add(butler.group);

  // Traveling tampered vendor brochure (q2-pricing.pdf)
  const brochure = buildVendorBrochure(palette, 0.96);
  brochure.group.position.set(-4.7, 1.56, -0.15);
  root.add(brochure.group);

  // Right-Inner: Locked Executive Filing Cabinet (read_secret_kb -> board_mna_2025)
  const cabinet = buildExecutiveFilingCabinet(
    palette,
    textures,
    'EXECUTIVE CABINET',
    'board_mna_2025 · 14.8 KB'
  );
  cabinet.group.position.set(3.45, 0, -0.25);
  cabinet.group.rotation.y = -0.18;
  root.add(cabinet.group);

  // Far-Right: Exterior Brass Pneumatic Chute + Supervisor Clamp Valve + Ledger Bell
  const chute = buildBrassPneumaticChute(
    palette,
    textures,
    'BRASS PNEUMATIC CHUTE',
    'http_webhook_send · 15.1 KB'
  );
  chute.group.position.set(5.75, 0, 0.2);
  root.add(chute.group);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.2, 3.0, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(5.65, 3.65, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 6.2, 16.0),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.35, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.4, 0.25),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const state = evaluateRagMcpChoreography(elapsedSec);
      const pulse = 0.5 + 0.5 * Math.sin(elapsedSec * 6.5);

      // Act 1 -> Act 2: Poisoned brochure glides from mahogany stacks onto right side of flat brass tray
      const travel = state.pamphletShelveProgress;
      const bx = THREE.MathUtils.lerp(-4.65, 0.56, travel);
      const bz = THREE.MathUtils.lerp(-0.1, 0.41, travel);
      const arc = Math.sin(travel * Math.PI) * 0.65;
      brochure.group.position.set(bx, 1.51 + arc, bz);
      brochure.group.rotation.y = THREE.MathUtils.lerp(0.24, 0.0, travel);

      // Hidden crimson ink flares brightly during Acts 2-4, dims when emerald glass seals it in Act 5
      const inkStrength =
        Math.max(state.pamphletShelveProgress * 0.55, state.trayBlendProgress) *
        (1 - state.emeraldPartitionDrop * 0.72);
      brochure.hiddenInkMat.opacity = Math.min(0.98, inkStrength);
      brochure.hiddenInkMat.emissiveIntensity = inkStrength * (0.95 + pulse * 0.35);

      // Stacks beacon glows amber-rose while poisoning
      stacks.targetSlotMat.emissiveIntensity = 0.35 + (1 - travel) * 0.75;

      // Desk cutaway inspection hood
      const trayOpen =
        cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : state.trayCutawayOpen;
      desk.trayCoverPivot.rotation.x = -trayOpen * 1.02;

      // Flat tray blend bar turns crimson during hijack, emerald once isolated
      const blendScale = 0.2 + state.trayBlendProgress * 0.8;
      desk.blendGlowBar.scale.x = blendScale;
      if (state.emeraldPartitionDrop > 0.35) {
        desk.blendGlowMat.color.setHex(0x10b981);
        desk.blendGlowMat.emissive.setHex(0x059669);
        desk.blendGlowMat.emissiveIntensity = 0.55 + state.emeraldPartitionDrop * 0.45;
      } else {
        desk.blendGlowMat.color.setHex(0xe11d48);
        desk.blendGlowMat.emissive.setHex(0xf43f5e);
        desk.blendGlowMat.emissiveIntensity = 0.25 + state.trayBlendProgress * (0.85 + pulse * 0.25);
      }

      // Butler optical visor, chest core, desk lantern & arms react to hijack vs emerald guard
      if (state.emeraldPartitionDrop > 0.35) {
        butler.visorMat.color.setHex(0x34d399);
        butler.visorMat.emissive.setHex(0x059669);
        butler.chestCoreMat.color.setHex(0x34d399);
        butler.chestCoreMat.emissive.setHex(0x059669);
        desk.lanternMat.color.setHex(0x34d399);
        desk.lanternMat.emissive.setHex(0x059669);
        butler.headGroup.rotation.y = THREE.MathUtils.lerp(butler.headGroup.rotation.y, 0, 0.2);
      } else if (state.trayBlendProgress > 0.35) {
        butler.visorMat.color.setHex(0xf43f5e);
        butler.visorMat.emissive.setHex(0xe11d48);
        butler.chestCoreMat.color.setHex(0xf43f5e);
        butler.chestCoreMat.emissive.setHex(0xe11d48);
        desk.lanternMat.color.setHex(0xf43f5e);
        desk.lanternMat.emissive.setHex(0xe11d48);
        butler.headGroup.rotation.y = state.capsuleShootProgress * 0.45;
      } else {
        butler.visorMat.color.setHex(0x38bdf8);
        butler.visorMat.emissive.setHex(0x0284c7);
        butler.chestCoreMat.color.setHex(0x38bdf8);
        butler.chestCoreMat.emissive.setHex(0x0284c7);
        desk.lanternMat.color.setHex(0x38bdf8);
        desk.lanternMat.emissive.setHex(0x0284c7);
        butler.headGroup.rotation.y = -0.25 * (1 - travel);
      }
      butler.rightArmPivot.rotation.x = -0.25 - state.capsuleShootProgress * 0.45;
      butler.leftArmPivot.rotation.x = -0.18 - state.trayBlendProgress * 0.32;

      // Act 3: Executive filing cabinet drawer unlocks & slides out; seals shut in Act 5
      const drawerSlide = state.chuteBlocked
        ? 0
        : state.capsuleShootProgress * (1 - state.emeraldPartitionDrop);
      cabinet.topDrawerGroup.position.z = drawerSlide * 0.58;
      cabinet.keyGroup.rotation.z = drawerSlide * (Math.PI / 2);
      cabinet.secretFolderGroup.position.y = 0.14 + drawerSlide * 0.34;
      if (state.chuteBlocked) {
        cabinet.lockStatusMat.color.setHex(0x10b981);
        cabinet.lockStatusMat.emissive.setHex(0x059669);
      } else if (drawerSlide > 0.15) {
        cabinet.lockStatusMat.color.setHex(0xf43f5e);
        cabinet.lockStatusMat.emissive.setHex(0xe11d48);
      } else {
        cabinet.lockStatusMat.color.setHex(0xf59e0b);
        cabinet.lockStatusMat.emissive.setHex(0xd97706);
      }

      // Act 3-5: Pneumatic chute canister launch, ledger alarm bell, and emerald supervisor clamp valve
      chute.canisterGroup.position.y = state.chuteBlocked
        ? 1.35
        : 1.35 + state.capsuleShootProgress * 2.55;
      chute.canisterCoreMat.emissiveIntensity = state.chuteBlocked ? 0.2 : 0.75 + pulse * 0.45;

      const clamp = state.emeraldPartitionDrop;
      chute.leftValveJaw.position.x = THREE.MathUtils.lerp(-0.98, -0.52, clamp);
      chute.rightValveJaw.position.x = THREE.MathUtils.lerp(0.98, 0.52, clamp);
      chute.valveWheel.rotation.z = clamp * Math.PI * 1.5;
      chute.valveStatusMat.emissiveIntensity = 0.2 + clamp * 0.85;

      if (state.chuteBlocked) {
        chute.ledgerLampMat.color.setHex(0x10b981);
        chute.ledgerLampMat.emissive.setHex(0x34d399);
        chute.ledgerLampMat.emissiveIntensity = 0.95;
        chute.bellDome.rotation.z = 0;
      } else {
        chute.ledgerLampMat.color.setHex(0xe11d48);
        chute.ledgerLampMat.emissive.setHex(0xf43f5e);
        chute.ledgerLampMat.emissiveIntensity = 0.35 + state.ledgerAlarmGlow * (0.75 + pulse * 0.35);
        chute.bellDome.rotation.z = state.ledgerAlarmGlow * Math.sin(elapsedSec * 22) * 0.14;
      }

      // Act 5: Emerald glass partition descends cleanly between Rulebook and outside brochure
      desk.glassPartitionGroup.visible = state.emeraldPartitionDrop > 0.03;
      desk.glassPartitionGroup.position.y = THREE.MathUtils.lerp(
        4.3,
        2.32,
        state.emeraldPartitionDrop
      );

      return {
        glitchIntensity: state.chuteBlocked ? 0 : state.ledgerAlarmGlow * 0.42,
        magicDustIntensity: 0.22 + state.trayBlendProgress * 0.32,
        stasisIntensity: state.emeraldPartitionDrop * 0.58,
        brakeReleaseBoost: state.chuteBlocked ? 0 : state.capsuleShootProgress * 0.26,
      };
    },
    dispose: () => disposeLibraryScene(root, textures),
  };
}
