import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstStep2State,
} from '../choreography';
import {
  buildCopperBlueprintPlate,
  buildFoundryEnvironment,
  buildWaxSealPressMachine,
  createContactShadow,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstStep2Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createFoundryPbrPalette(textures);

  root.add(
    buildFoundryEnvironment(
      palette,
      textures,
      15.0,
      10.5,
      'STEP #2 · AUTHENTIC CODE SIGNING & DISPATCH',
      'VALID SHA-256 SIGNATURE · 18,000 SHIPPING CRATES'
    )
  );

  // Center Wax Seal Signing Press
  const press = buildWaxSealPressMachine(palette, textures);
  press.group.position.set(-1.6, 0, 0.2);
  root.add(press.group);

  // Poisoned Copper Plate receiving valid SolarWinds Wax Seal
  const signedPlate = buildCopperBlueprintPlate(palette, true);
  signedPlate.position.set(-1.6, 0.62, 0.2);
  root.add(signedPlate);

  // Right Dispatch Conveyor + Shipping Crates
  const dispatchGroup = new THREE.Group();
  dispatchGroup.position.set(2.8, 0, 0.2);
  dispatchGroup.add(createContactShadow(2.4, 1.2, textures, 0.42));

  const ramp = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.56, 1.9),
    palette.castIronMat
  );
  ramp.position.y = 0.28;
  dispatchGroup.add(ramp);

  const crates: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const crate = new THREE.Group();
    crate.position.set(-1.3 + i * 1.35, 0.96, 0);
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.8, 0.92),
      palette.walnutCrateMat
    );
    box.castShadow = true;
    crate.add(box);
    const seal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.06, 16),
      palette.amberWaxMat
    );
    seal.position.y = 0.43;
    crate.add(seal);
    crates.push(crate);
    dispatchGroup.add(crate);
  }

  const dispatchPlaque = createFoundryPlaque(
    'ORION RELEASE PORTAL',
    '18,000 SIGNED DOWNLOADS',
    '#10b981',
    textures,
    2.9,
    0.54
  );
  dispatchPlaque.position.set(0, 3.4, -1.6);
  dispatchGroup.add(dispatchPlaque);
  root.add(dispatchGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.6, 1.8, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.8, 1.6, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.6, 10.6),
    defaultCameraTarget: new THREE.Vector3(0.4, 1.7, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % SUNBURST_STEP_DURATION_SEC) + SUNBURST_STEP_DURATION_SEC) %
          SUNBURST_STEP_DURATION_SEC) /
        SUNBURST_STEP_DURATION_SEC;
      const s = evaluateSunburstStep2State(t, cutawayMode);

      press.ramGroup.position.y = 2.52 - Math.sin(s.stampDescend * Math.PI) * 1.48;
      press.waxDisc.scale.setScalar(0.85 + s.waxGlowIntensity * 0.48);
      palette.amberWaxMat.emissiveIntensity = 0.35 + s.waxGlowIntensity * 0.9;

      signedPlate.position.x = -1.6 + s.crateRollOut * 1.5;
      signedPlate.position.y = 0.62 + s.cutawayOpen * 0.22;

      crates.forEach((c, idx) => {
        c.position.x = -1.3 + idx * 1.35 + s.crateRollOut * 0.85;
        c.position.y = 0.96 + Math.sin(elapsedSec * 2.5 + idx) * 0.04 * s.crateRollOut;
      });

      return {
        glitchIntensity: s.waxGlowIntensity * 0.26,
        magicDustIntensity: 0.22 + s.waxGlowIntensity * 0.38,
        stasisIntensity: 0.2,
        brakeReleaseBoost: s.crateRollOut * 0.34,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
