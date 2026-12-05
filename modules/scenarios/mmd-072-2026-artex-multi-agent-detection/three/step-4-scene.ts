import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  ARTEX_STEP_DURATION_SEC,
  evaluateArtexStep4State,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildDirectionalBeamRig,
  buildDispatchHubEnvironment,
  buildEightGateSortingTower,
  buildRooftopCourierMast,
  createContactShadow,
  createDispatchPbrPalette,
  createDispatchPlaque,
  createDispatchTelemetryScreen,
  createEnvelopeTexture,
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

  // LEFT: Open-Top Beveled Amber T4 Observation Holding Hopper (Enrich Only, Zero Page)
  const holdBin = new THREE.Group();
  holdBin.position.set(-4.75, 0, 0.55);
  holdBin.add(createContactShadow(1.38, 1.05, textures, 0.4));

  // Hollow hopper walls with translucent amber glass front so quiet envelopes inside are visible
  const binFloor = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.22, 1.38), palette.slateChassisMat);
  binFloor.position.y = 0.11;
  holdBin.add(binFloor);
  const binBack = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.24, 0.14), palette.slateChassisMat);
  binBack.position.set(0, 0.78, -0.62);
  holdBin.add(binBack);
  [-0.93, 0.93].forEach((sx) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.24, 1.38), palette.slateChassisMat);
    side.position.set(sx, 0.78, 0);
    holdBin.add(side);
  });
  const binGlassFront = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.84, 0.06), palette.glassMat);
  binGlassFront.position.set(0, 0.92, 0.64);
  holdBin.add(binGlassFront);
  const binRim = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.12, 1.48), palette.amberGlowMat);
  binRim.position.y = 1.44;
  holdBin.add(binRim);

  // Stacked quiet generic envelopes resting inside hopper
  const envTex = createEnvelopeTexture('T4 · GENERIC', '"claude" / HOLD', '#fbbf24', textures);
  const envMat = new THREE.MeshStandardMaterial({ map: envTex, roughness: 0.72, metalness: 0.04 });
  for (let i = 0; i < 3; i++) {
    const stacked = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.1, 0.72), envMat);
    stacked.position.set((i - 1) * 0.1, 0.3 + i * 0.12, 0);
    stacked.rotation.y = (i - 1) * 0.12;
    holdBin.add(stacked);
  }
  // Descending incoming generic envelope
  const envelope = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.1, 0.74), envMat);
  envelope.position.set(0, 2.45, 0);
  holdBin.add(envelope);

  const binPlaque = createDispatchPlaque('T4 HOLD BIN', 'ENRICH · NO PAGE', '#f59e0b', textures, 1.9, 0.42);
  binPlaque.position.set(0, 0.36, 0.72);
  holdBin.add(binPlaque);
  root.add(holdBin);

  // CENTER: Illuminated 8-Gate Brass Inspection Sorting Tower (Hollow Arches G1..G8)
  const tower = buildEightGateSortingTower(palette, textures);
  tower.group.position.set(0.15, 0, 0.35);
  root.add(tower.group);

  // RIGHT: Parabolic Rooftop Courier Signal Mast (T3 xcai.pro / *.oast.me / webhook.site)
  const mast = buildRooftopCourierMast(palette, textures);
  mast.group.position.set(4.95, 0, 0.55);
  root.add(mast.group);

  // Directional correlation beams with forward-moving photon orbs:
  // 1) Soft amber enrichment feed from T4 Holding Bin -> Gate G4
  const beamT4ToTower = buildDirectionalBeamRig(
    new THREE.Vector3(-3.65, 1.55, 0.55),
    new THREE.Vector3(-2.1, 1.65, 0.4),
    0xf59e0b,
    3,
    0.036
  );
  root.add(beamT4ToTower.group);

  // 2) Blazing crimson/sky correlation beam strictly FROM T3 Egress Mast -> INTO 8-Gate Tower!
  const beamT3ToTower = buildDirectionalBeamRig(
    new THREE.Vector3(4.45, 3.15, 0.55),
    new THREE.Vector3(2.38, 2.58, 0.42),
    0xf43f5e,
    4,
    0.048
  );
  root.add(beamT3ToTower.group);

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
    4.8,
    1.9
  );
  screen.position.set(0.15, 4.45, -6.35);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-4.75, 2.35, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.15, 2.95, 0.35);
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

      // Phase 1: Textured generic T4 envelope glides quietly down into open amber hopper
      envelope.position.y = 2.5 - st.t4BinSortProgress * 1.62;
      envelope.rotation.y = Math.sin(timeSec * 1.4) * 0.25;

      // Phase 2: Parabolic T3 mast sweeps & pulses expanding RF rings + fires beam INTO 8-gate tower
      mast.dishHead.rotation.y = Math.sin(timeSec * 1.1) * 0.28;
      mast.emitterMat.emissiveIntensity = 0.38 + st.t3EgressPulse * 1.15;
      mast.waveRings.forEach((ring, idx) => {
        const phase = (timeSec * 1.2 + idx / 3) % 1;
        ring.visible = st.t3EgressPulse > 0.08;
        ring.scale.setScalar(0.6 + phase * 1.25);
        ring.position.x = -0.42 - phase * 1.15;
        const m = ring.material as THREE.MeshBasicMaterial;
        m.opacity = (1 - phase) * 0.85 * st.t3EgressPulse;
      });

      beamT4ToTower.update(timeSec, 0.25 + st.t4BinSortProgress * 0.45, 0.55);
      beamT3ToTower.update(timeSec, st.t3EgressPulse, 0.92);

      // Phase 3: All 8 arches ignite in sequence & guided crimson T1 shutter locks down
      tower.gateLamps.forEach((m, idx) => {
        const lit = st.t1GateLockProgress > idx / 9 || st.t3EgressPulse > 0.4;
        m.emissiveIntensity = lit ? 1.0 + Math.sin(timeSec * 5 + idx) * 0.2 : 0.2;
      });
      tower.shutterBar.position.y = 2.62 - st.t1GateLockProgress * 1.14;
      tower.crownLensMat.emissiveIntensity = 0.45 + st.t1GateLockProgress * 1.25;
      tower.crownCrystal.rotation.y = timeSec * 1.6;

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
