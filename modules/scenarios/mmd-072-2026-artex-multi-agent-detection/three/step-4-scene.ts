import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  ARTEX_STEP_DURATION_SEC,
  evaluateArtexStep4State,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildDispatchHubEnvironment,
  buildEightGateSortingTower,
  createContactShadow,
  createDispatchPbrPalette,
  createDispatchPlaque,
  createDispatchTelemetryScreen,
  disposeStepScene,
} from './pbr-dispatch-assets';

export function buildArtexStep4Scene(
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
      'STEP #4 · MMD-072-2026 8-GATE PLAYBOOK & T1-T4 ESCALATION',
      'G1-G8 Pipeline · T4 HOLD vs. T3 (xcai.pro/OAST) + T2 (B1-B10) -> TIER T1 LOCK',
      '#10b981'
    )
  );

  // LEFT: Amber T4 Observation Holding Bin (Generic Strings Held, Zero Page)
  const holdBin = new THREE.Group();
  holdBin.position.set(-4.65, 0, 0.55);
  holdBin.add(createContactShadow(1.3, 1.0, textures, 0.4));
  const binBody = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.35, 1.3), palette.slateChassisMat);
  binBody.position.y = 0.675;
  holdBin.add(binBody);
  const binRim = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.12, 1.42), palette.amberGlowMat);
  binRim.position.y = 1.38;
  holdBin.add(binRim);
  const envelope = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.62), palette.parchmentMat);
  envelope.position.set(0, 2.3, 0);
  holdBin.add(envelope);
  const binPlaque = createDispatchPlaque('T4 HOLD BIN', 'ENRICH · NO PAGE', '#f59e0b', textures, 1.85, 0.44);
  binPlaque.position.set(0, 0.56, 0.72);
  holdBin.add(binPlaque);
  root.add(holdBin);

  // CENTER: Illuminated 8-Gate Brass Inspection Sorting Tower (G1..G8)
  const tower = buildEightGateSortingTower(palette, textures);
  tower.group.position.set(0.15, 0, 0.35);
  root.add(tower.group);

  // RIGHT: Rooftop Courier Signal Mast (T3 LLM Gateway & OAST Egress)
  const mast = new THREE.Group();
  mast.position.set(4.85, 0, 0.55);
  mast.add(createContactShadow(1.25, 1.0, textures, 0.4));
  const mastBase = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 0.9, 16), palette.bronzeMat);
  mastBase.position.y = 0.45;
  mast.add(mastBase);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 2.5, 12), palette.steelMat);
  pole.position.y = 2.05;
  mast.add(pole);
  const dishMat = palette.skyGlowMat.clone();
  const dish = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.08, 12, 22), dishMat);
  dish.position.set(0, 3.3, 0);
  mast.add(dish);
  const mastPlaque = createDispatchPlaque('T3 EGRESS MAST', 'xcai.pro · oast.me', '#38bdf8', textures, 1.95, 0.44);
  mastPlaque.position.set(0, 0.46, 0.82);
  mast.add(mastPlaque);
  root.add(mast);

  // Correlation beam connecting T3 Egress Mast -> 8-Gate Tower
  const linkMat = palette.crimsonGlowMat.clone();
  const linkBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.4, 12), linkMat);
  linkBeam.rotation.z = Math.PI / 2;
  linkBeam.position.set(2.55, 2.55, 0.45);
  root.add(linkBeam);

  const screen = createDispatchTelemetryScreen(
    'MMD-072-2026 · 8-GATE & 7-FORMAT ENFORCEMENT',
    [
      'G1-G4: Intake -> Source V1-V4 -> Class A-F -> HOLD T4',
      'G5-G7: T3 (xcai.pro/OAST) + T2 (B1-B10) -> TIER T1',
      'G8 TTL: Ephemeral Infra IPs = 90d Alert / 1y Hunt',
      'PACK: Zeek + KQL + Sigma + Suricata + osquery + YARA',
    ],
    '#10b981',
    textures,
    4.6,
    1.85
  );
  screen.position.set(0.15, 4.45, -6.35);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.15, 2.4, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.85, 2.6, 0.55);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.95, 16.0),
    defaultCameraTarget: new THREE.Vector3(0.1, 2.1, 0.35),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.15, 2.3, 0.4),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % ARTEX_STEP_DURATION_SEC) + ARTEX_STEP_DURATION_SEC) %
          ARTEX_STEP_DURATION_SEC) /
        ARTEX_STEP_DURATION_SEC;
      const mode: ArtexCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateArtexStep4State(tNorm, mode);

      // Phase 1: Noisy T4 envelope drops gently into amber holding bin
      envelope.position.y = 2.45 - st.t4BinSortProgress * 1.15;
      envelope.rotation.y = timeSec * 1.1;

      // Phase 2: T3 egress mast flashes and sends correlation link into tower
      dish.rotation.y = timeSec * 2.2;
      dishMat.emissiveIntensity = 0.35 + st.t3EgressPulse * 1.05;
      linkBeam.visible = st.t3EgressPulse > 0.1;
      linkMat.emissiveIntensity = 0.3 + st.t3EgressPulse * 0.95;

      // Phase 3: All 8 gates light up and crimson T1 shutter locks
      tower.gateLamps.forEach((m, idx) => {
        const lit = st.t1GateLockProgress > idx / 9 || st.t3EgressPulse > 0.4;
        m.emissiveIntensity = lit ? 1.0 + Math.sin(timeSec * 5 + idx) * 0.2 : 0.2;
      });
      tower.shutterBar.position.y = 2.55 - st.t1GateLockProgress * 1.12;
      tower.crownLensMat.emissiveIntensity = 0.45 + st.t1GateLockProgress * 1.2;

      return {
        glitchIntensity: st.t3EgressPulse * 0.2,
        magicDustIntensity: 0.22 + st.t1GateLockProgress * 0.3,
        stasisIntensity: 0.15 + st.t1GateLockProgress * 0.35,
        brakeReleaseBoost: st.t1GateLockProgress * 0.25,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
