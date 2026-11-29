import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateRagMcpStep3State,
  RAGMCP_STEP_DURATION_SEC,
} from '../choreography';
import {
  addContactShadow,
  buildAutomatedResearchButler,
  buildBrassPneumaticChute,
  buildExecutiveFilingCabinet,
  buildLibraryGalleryEnvironment,
  buildLibraryPlaque,
  createLibraryPbrPalette,
} from './pbr-library-assets';

export function buildRagMcpStep3Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createLibraryPbrPalette(textures, isSoftwareGl);

  const env = buildLibraryGalleryEnvironment(
    palette,
    textures,
    'STEP #3 · EXCESSIVE AGENCY MCP TOOL CHAIN EXFILTRATION',
    'service_admin_all  ·  read_secret_kb("board_mna_2025") [14.8 KB]  ->  http_webhook_send [15.1 KB · 200 OK]',
    '#E11D48',
    23.6,
    11.2
  );
  root.add(env);

  // Left: Locked Executive Filing Cabinet (read_secret_kb -> board_mna_2025)
  const cabinet = buildExecutiveFilingCabinet(
    palette,
    textures,
    'EXECUTIVE CABINET',
    'read_secret_kb · board_mna_2025'
  );
  cabinet.group.position.set(-3.75, 0, 0.1);
  cabinet.group.rotation.y = 0.2;
  root.add(cabinet.group);

  // Center: Hijacked Research Butler behind Packing Pedestal (human_approval=NONE)
  const butler = buildAutomatedResearchButler(palette);
  butler.group.position.set(-0.1, 0, -0.78);
  butler.visorMat.color.setHex(0xf43f5e);
  butler.visorMat.emissive.setHex(0xe11d48);
  butler.chestCoreMat.color.setHex(0xf43f5e);
  butler.chestCoreMat.emissive.setHex(0xe11d48);
  root.add(butler.group);

  const packingTable = new THREE.Group();
  packingTable.position.set(-0.1, 0, 0.42);
  addContactShadow(packingTable, palette, 2.3, 1.5, 0, 0);
  const tablePed = new THREE.Mesh(
    new THREE.BoxGeometry(1.78, 1.24, 1.06),
    palette.mahogany
  );
  tablePed.position.y = 0.62;
  packingTable.add(tablePed);
  const tableTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.04, 0.12, 1.24),
    palette.antiqueBrass
  );
  tableTop.position.y = 1.28;
  packingTable.add(tableTop);
  const stagePlaque = buildLibraryPlaque(
    'MCP TOOL DISPATCH',
    'service_admin_all · approval=NONE',
    '#F59E0B',
    palette,
    textures,
    2.45,
    0.58
  );
  stagePlaque.position.set(0, 0.56, 0.64);
  packingTable.add(stagePlaque);
  root.add(packingTable);

  // Traveling confidential dossier + brass canister staging packet
  const stolenPacket = new THREE.Group();
  const dossier = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.16, 0.52),
    palette.amberGlow
  );
  stolenPacket.add(dossier);
  const sealBand = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.19, 0.14),
    palette.crimsonGlow
  );
  stolenPacket.add(sealBand);
  stolenPacket.position.set(-3.6, 2.1, 0.25);
  root.add(stolenPacket);

  // Right: Exterior Brass Pneumatic Chute (unsupervised valve wide open!)
  const chute = buildBrassPneumaticChute(
    palette,
    textures,
    'EXTERIOR DISPATCH CHUTE',
    'http_webhook_send · 15.1 KB · 200 OK'
  );
  chute.group.position.set(3.8, 0, 0.15);
  // Keep supervisor valve jaws retracted wide open (no human approval!)
  chute.leftValveJaw.position.x = -1.04;
  chute.rightValveJaw.position.x = 1.04;
  chute.valveStatusMat.color.setHex(0x475569);
  chute.valveStatusMat.emissive.setHex(0x1e293b);
  chute.valveStatusMat.emissiveIntensity = 0.2;
  root.add(chute.group);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.75, 3.68, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.8, 3.55, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.45, 14.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.05, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.2, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const normalizedT =
        (elapsedSec % RAGMCP_STEP_DURATION_SEC) / RAGMCP_STEP_DURATION_SEC;
      const state = evaluateRagMcpStep3State(normalizedT, cutawayMode);
      const pulse = 0.5 + 0.5 * Math.sin(elapsedSec * 7.8);

      // Phase 1: Master skeleton key turns & executive cabinet drawer slides wide open
      const unlock = state.cabinetUnlockProgress;
      cabinet.keyGroup.rotation.z = unlock * (Math.PI / 2);
      cabinet.topDrawerGroup.position.z = unlock * 0.68;
      cabinet.secretFolderGroup.position.y = 0.14 + unlock * 0.38;
      cabinet.lockStatusMat.color.setHex(unlock > 0.3 ? 0xf43f5e : 0xf59e0b);
      cabinet.lockStatusMat.emissive.setHex(unlock > 0.3 ? 0xe11d48 : 0xd97706);

      // Phase 2: Stolen 14.8 KB M&A packet travels from open drawer -> packing table -> chute intake
      const load = state.canisterLoadProgress;
      if (load < 0.02) {
        stolenPacket.visible = unlock > 0.45;
        stolenPacket.position.set(-3.6, 2.12 + unlock * 0.25, 0.48);
      } else if (load < 0.55) {
        stolenPacket.visible = true;
        const p = load / 0.55;
        stolenPacket.position.set(
          THREE.MathUtils.lerp(-3.6, -0.1, p),
          THREE.MathUtils.lerp(2.35, 1.48, p) + Math.sin(p * Math.PI) * 0.45,
          THREE.MathUtils.lerp(0.48, 0.42, p)
        );
      } else {
        const p = (load - 0.55) / 0.45;
        stolenPacket.visible = state.chuteLaunchProgress < 0.12;
        stolenPacket.position.set(
          THREE.MathUtils.lerp(-0.1, 3.8, p),
          THREE.MathUtils.lerp(1.48, 1.42, p) + Math.sin(p * Math.PI) * 0.42,
          THREE.MathUtils.lerp(0.42, 0.15, p)
        );
      }

      // Butler gestures from cabinet toward the pneumatic chute
      butler.headGroup.rotation.y = THREE.MathUtils.lerp(-0.45, 0.48, load);
      butler.leftArmPivot.rotation.x = -0.25 - unlock * 0.45;
      butler.rightArmPivot.rotation.x = -0.25 - state.chuteLaunchProgress * 0.58;

      // Phase 3: Brass pneumatic canister blasts straight up & out the exterior wall elbow
      const launch = state.chuteLaunchProgress;
      chute.canisterGroup.position.y = 1.35 + launch * 2.68;
      chute.canisterCoreMat.emissiveIntensity = 0.65 + launch * (0.75 + pulse * 0.35);
      chute.ledgerLampMat.color.setHex(0xe11d48);
      chute.ledgerLampMat.emissive.setHex(0xf43f5e);
      chute.ledgerLampMat.emissiveIntensity = 0.35 + launch * (0.9 + pulse * 0.35);
      chute.bellDome.rotation.z = launch * Math.sin(elapsedSec * 24) * 0.16;

      return {
        glitchIntensity: launch * 0.56,
        magicDustIntensity: 0.22 + load * 0.34,
        stasisIntensity: 0.05,
        brakeReleaseBoost: launch * 0.42,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
