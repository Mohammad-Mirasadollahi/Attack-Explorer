import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstStep2State,
} from '../choreography';
import {
  animateConveyorSlats,
  buildCityGateCheckpoint,
  buildConveyorAssembly,
  buildFoundryEnvironment,
  buildGoldWaxCrest,
  buildNavigationClockCrate,
  buildWaxSealPressMachine,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstStep2Scene(
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createFoundryPbrPalette(textures, isSoftwareGl);

  root.add(
    buildFoundryEnvironment(
      palette,
      textures,
      16.4,
      10.8,
      'STEP #2 · ROYAL WAX-SEAL SIGNING & TRUSTED LOAD',
      'SOLARWINDS WORLDWIDE LLC CERT · SYSMON EID 7 · ~18,000 FLEETS'
    )
  );

  // Left-Center: Royal Mint Golden Wax-Seal Press
  const press = buildWaxSealPressMachine(palette, textures, {
    headerTitle: 'ROYAL WAX-SEAL PRESS',
    headerSub: 'VALID AUTHENTICODE CERT',
  });
  press.group.position.set(-2.35, 0, 0.2);
  root.add(press.group);

  // Dispatch Conveyor running from Mint Press through City Gate Checkpoint
  const dispatchBelt = buildConveyorAssembly(palette, textures, 6.2, 1.85);
  dispatchBelt.group.position.set(2.3, 0, 0.2);
  root.add(dispatchBelt.group);

  // Hero Prop: Cutaway Walnut Navigation Clock Crate (SolarWinds.Orion.Core.BusinessLayer.dll)
  const heroCrate = buildNavigationClockCrate(palette, textures);
  heroCrate.group.scale.setScalar(0.86);
  heroCrate.group.position.set(-2.35, 0.78, 0.24);
  root.add(heroCrate.group);

  // Right: Enterprise City Gate Checkpoint (Sysmon EID 7 Valid Signature -> Barrier Lifts)
  const gateRig = buildCityGateCheckpoint(palette, textures);
  gateRig.group.position.set(3.45, 0, 0.2);
  root.add(gateRig.group);

  // Trailing signed shipping crates representing ~18,000 enterprise shipments
  const trailingCrates: THREE.Group[] = [];
  for (let i = 0; i < 2; i++) {
    const miniCrate = new THREE.Group();
    miniCrate.position.set(1.65 + i * 2.9, 1.24, 0.2);
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.96, 0.76, 0.96),
      palette.walnutCrateMat
    );
    box.castShadow = true;
    miniCrate.add(box);
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 0.12, 1.0),
      palette.goldBrassMat
    );
    miniCrate.add(band);
    const wax = buildGoldWaxCrest(palette, 0.22);
    wax.position.y = 0.41;
    miniCrate.add(wax);
    trailingCrates.push(miniCrate);
    root.add(miniCrate);
  }

  // Front Floor Plaques (proud of benches, clear of bottom playback bar)
  const signPlaque = createFoundryPlaque(
    'AUTHENTICODE SIGNING',
    'SOLARWINDS WORLDWIDE, LLC',
    '#f59e0b',
    textures,
    2.8,
    0.56
  );
  signPlaque.position.set(-2.35, 0.44, 1.62);
  signPlaque.rotation.x = -0.22;
  root.add(signPlaque);

  const gatePlaque = createFoundryPlaque(
    'CITY GATE · SYSMON EID 7',
    'VALID SEAL -> ORION PID 4120',
    '#10b981',
    textures,
    3.0,
    0.56
  );
  gatePlaque.position.set(3.25, 0.44, 1.62);
  gatePlaque.rotation.x = -0.22;
  root.add(gatePlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.35, 3.15, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-1.3, 1.45, 0.55);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.9, 11.4),
    defaultCameraTarget: new THREE.Vector3(0.3, 1.85, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % SUNBURST_STEP_DURATION_SEC) + SUNBURST_STEP_DURATION_SEC) %
          SUNBURST_STEP_DURATION_SEC) /
        SUNBURST_STEP_DURATION_SEC;
      const s = evaluateSunburstStep2State(t, cutawayMode);

      animateConveyorSlats(dispatchBelt, 0.16 + s.crateRollOut * 0.22, elapsedSec);

      // Phase 1: Golden Wax-Seal Ram stamps down onto Navigation Clock Crate
      press.ramGroup.position.y = 2.75 - Math.sin(s.stampDescend * Math.PI) * 0.92;
      press.waxDisc.scale.setScalar(0.85 + s.waxGlowIntensity * 0.35);
      press.pressGaugeNeedle.rotation.z = -s.stampDescend * 2.4;
      palette.amberWaxMat.emissiveIntensity = 0.35 + s.waxGlowIntensity * 0.92;

      // Phase 2: Cutaway front wall slides open exposing the glowing crimson gear beneath the gold wax crest
      heroCrate.group.position.x = -2.35 + s.crateRollOut * 3.25;
      secondaryAnchor.position.set(heroCrate.group.position.x + 1.05, 1.5, 0.55);
      heroCrate.cutawayDoor.position.x = s.cutawayOpen * 1.15;
      heroCrate.hiddenGear.rotation.z = elapsedSec * 2.6;
      heroCrate.waxCrest.scale.setScalar(0.88 + s.waxGlowIntensity * 0.24);
      palette.crimsonHookMat.emissiveIntensity = 0.38 + s.cutawayOpen * 0.85;

      // Phase 3: City Gate Checkpoint raises its barrier arm to wave the sealed crates inside
      gateRig.barrierPivot.rotation.x = s.crateRollOut * 1.18;
      palette.emeraldCaliperMat.emissiveIntensity = 0.4 + s.crateRollOut * 0.85;

      trailingCrates.forEach((c, idx) => {
        c.position.x = 1.65 + idx * 2.6 + s.crateRollOut * 0.95;
        c.position.y = 1.24 + Math.sin(elapsedSec * 2.8 + idx) * 0.03 * s.crateRollOut;
      });

      return {
        glitchIntensity: s.waxGlowIntensity * 0.26,
        magicDustIntensity: 0.22 + s.waxGlowIntensity * 0.36,
        stasisIntensity: 0.18,
        brakeReleaseBoost: s.crateRollOut * 0.36,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
